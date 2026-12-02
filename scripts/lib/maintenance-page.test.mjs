import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { dictionary, maintenanceDictionary } from '../i18n/dictionary.mjs';
import { roPageMeta } from '../i18n/meta-ro.mjs';
import { extractHomeFaqs } from './faq.mjs';
import { maintenanceOfferCatalog } from './maintenance-seo.mjs';

const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
const page = read('legacy-mirror/administrare-site/index.html');
const css = read('legacy-mirror/wp-content/ect-pages/administrare-site.css');
const js = read('legacy-mirror/wp-content/ect-pages/administrare-site.js');
const main = page.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? '';

const plain = (markup) => markup
  .replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const count = (haystack, pattern) => [...haystack.matchAll(pattern)].length;
const toEnglish = (html) => [...maintenanceDictionary, ...dictionary]
  .filter(([from, to]) => from && from !== to)
  .sort((a, b) => b[0].length - a[0].length)
  .reduce((out, [from, to]) => out.split(from).join(to), html);

test('the page has one H1 in display position and clean heading hierarchy', () => {
  const h1s = [...page.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(h1s.length, 1);
  assert.equal(plain(h1s[0][1]), 'Mentenanță și administrare site web');
  const levels = [...main.matchAll(/<h([1-6])\b/g)].map(([, level]) => Number(level));
  assert.equal(levels[0], 1);
  levels.forEach((level, idx) => {
    if (idx) assert.ok(level <= levels[idx - 1] + 1, `heading ${idx} jumps from h${levels[idx - 1]} to h${level}`);
  });
});

test('the three pricing cards carry approved names, prices, hours and zero duplicated maintenance rows', () => {
  const cards = [...main.matchAll(/<article class="mnt-price\b[^"]*">([\s\S]*?)<\/article>/gi)].map(([, inner]) => inner);
  assert.equal(cards.length, 3);
  assert.deepEqual(
    cards.map((c) => plain(c.match(/<h3 class="mnt-price__name">([\s\S]*?)<\/h3>/)?.[1] ?? '')),
    ['Start', 'Business', 'Avansat'],
  );
  assert.deepEqual(
    cards.map((c) => plain(c.match(/<p class="mnt-price__amt">([\s\S]*?)<\/p>/)?.[1] ?? '')),
    ['50 € / lună', '75 € / lună', '100 € / lună'],
  );
  assert.deepEqual(
    cards.map((c) => plain(c.match(/<span class="mnt-price__hours">([\s\S]*?)<\/span>/)?.[1] ?? '')),
    ['2 ore incluse / lună', '4 ore incluse / lună', '6 ore incluse / lună'],
  );
  assert.equal(count(main, /<span class="mnt-price__badge">Recomandat<\/span>/g), 1);
  for (const card of cards) {
    assert.doesNotMatch(plain(card), /actualizări|backup|monitorizare|copii de siguranță/i);
  }
});

test('zero-duplication rules hold across visible page content', () => {
  const hero = main.match(/<section class="mnt-hero"[\s\S]*?<\/section>/i)?.[0] ?? '';
  const prices = main.match(/<section class="mnt-sec mnt-prices" id="preturi"[\s\S]*?<\/section>/i)?.[0] ?? '';
  const outsideHeroAndPrices = plain(main.replace(hero, '').replace(prices, ''));
  assert.equal(count(outsideHeroAndPrices, /€/g), 0, 'Euro sign appears only in hero and #preturi');
  assert.equal(count(plain(main), /\bTVA\b/g), 1, 'VAT note appears once');
});

test('offer catalog and FAQ schema extract cleanly in both Romanian and English', () => {
  const roCatalog = maintenanceOfferCatalog({
    html: page,
    site: 'https://www.echipadetocilari.ro',
    url: '/administrare-site/',
    serviceName: 'Administrare site',
  });
  assert.equal(roCatalog.itemListElement.length, 3);
  assert.deepEqual(roCatalog.itemListElement.map((o) => o.priceSpecification.price), [50, 75, 100]);

  const roFaqs = extractHomeFaqs(page);
  assert.equal(roFaqs.length, 4);

  const enHtml = toEnglish(page);
  const enMain = enHtml.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? '';
  const enContact = enHtml.match(/<div class="elementor elementor-3381 ect-shared-contact mnt-contact">[\s\S]*?<\/div>\s*<footer/i)?.[0] ?? '';
  assert.doesNotMatch(plain(enMain), /[ăâîșțĂÂÎȘȚ]/, 'no Romanian letters left in EN <main>');
  assert.doesNotMatch(plain(enContact), /[ăâîșțĂÂÎȘȚ]/, 'no Romanian letters left in EN contact');

  const enCatalog = maintenanceOfferCatalog({
    html: enHtml,
    site: 'https://www.echipadetocilari.ro',
    url: '/en/website-maintenance/',
    serviceName: 'Website maintenance',
  });
  assert.deepEqual(enCatalog.itemListElement.map((o) => o.priceSpecification.price), [50, 75, 100]);
  assert.equal(extractHomeFaqs(enHtml).length, 4);
});

test('metadata, contact form, anchors, orange brand token and forbidden characters pass checks', () => {
  const meta = roPageMeta['/administrare-site/'];
  assert.equal(meta.title, 'Mentenanță și administrare site, de la 50 €/lună');
  assert.ok(page.includes(`<title>${meta.title}</title>`));
  assert.ok(!page.includes('astra-portfolio/dist/fscript'));
  assert.ok(!page.includes('elementor-post-4297-css'));

  const mainEnd = page.indexOf('</main>');
  const form = page.indexOf('id="formular_contact_bottom"');
  const footer = page.search(/<footer\b/i);
  assert.ok(mainEnd > 0 && mainEnd < form && form < footer);
  const labels = [...page.matchAll(/<label class="mnt-flabel" for="(form-field-[^"]+)">/g)].map(([, id]) => id);
  assert.equal(labels.length, 5);
  for (const id of labels) assert.ok(page.includes(`id="${id}"`));

  assert.match(css, /#fd8649/i);
  assert.doesNotMatch(css, /#(?:ad420f|ff6c2a|ff9762|ff5600|ff854e|a84515)\b|orange-deep/i, 'exact brand orange only');
  assert.doesNotMatch(css, /--peach|--cream|--line-peach|--line-faq|#fff[01256a][ef][067bd]|#f5ddce|#efd9ce|#ffd9c4|#ffe[68][db][7b]/i, 'no peach or cream tints');
  assert.doesNotMatch(css, /@media\s*\(\s*max-width:/i, 'mobile-first CSS uses only min-width breakpoints');
  assert.doesNotMatch(main, /mnt-stage__blob/, 'no peach hero blob');
  const dictText = maintenanceDictionary.flat().join('\n');
  for (const [label, src] of [['main', main], ['css', css], ['js', js], ['en dict', dictText]]) {
    assert.doesNotMatch(src, /—/, `${label} has no em dash`);
    assert.doesNotMatch(src, /[↖-↙]/, `${label} has no diagonal arrow`);
    assert.doesNotMatch(src, /\p{Extended_Pictographic}/u, `${label} has no emoji`);
  }
});

test('platform tabs switch via click, keyboard and query string, and package CTA prefills message', () => {
  const doc = { activeElement: null };
  class Node {
    constructor(attrs = {}) {
      this.attrs = new Map(Object.entries(attrs));
      this.listeners = new Map();
      this.hidden = false;
      this.tabIndex = 0;
      this.value = '';
      this.textContent = '';
    }
    setAttribute(k, v) { this.attrs.set(k, String(v)); }
    getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null; }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    dispatchEvent() {}
    emit(type, extra = {}) {
      const ev = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...extra };
      for (const fn of this.listeners.get(type) || []) fn(ev);
      return ev;
    }
    focus() { doc.activeElement = this; }
  }

  const tabs = ['wordpress', 'cod', 'shopify', 'altceva'].map((key, i) => new Node({
    role: 'tab',
    'data-platform': key,
    'aria-controls': `p-${key}`,
    'aria-selected': String(i === 0),
  }));
  const panels = new Map(['wordpress', 'cod', 'shopify', 'altceva'].map((key, i) => [
    `p-${key}`,
    Object.assign(new Node({ role: 'tabpanel' }), { hidden: i > 0 }),
  ]));
  const tablist = new Node({ role: 'tablist' });
  tablist.querySelectorAll = (sel) => (sel === '[role="tab"]' ? tabs : []);
  const cta = new Node({
    'data-plan-label': 'Pachet Business · 75 € / lună',
    'data-prefill': 'Bună! Mă interesează pachetul Business.',
  });
  const pickedBox = Object.assign(new Node(), { hidden: true });
  const pickedLabel = new Node();
  const pickedClear = new Node();
  const message = new Node();
  const pageNode = new Node();
  pageNode.querySelector = (sel) => (sel === '[data-mnt-tabs] [role="tablist"]' ? tablist : null);
  pageNode.querySelectorAll = (sel) => (sel === 'a.mnt-price__cta[data-prefill]' ? [cta] : []);

  doc.querySelector = (sel) => ({
    '.ect-page--administrare-site': pageNode,
    '[data-mnt-picked]': pickedBox,
    '[data-mnt-picked-label]': pickedLabel,
    '[data-mnt-picked-clear]': pickedClear,
  }[sel] ?? null);
  doc.getElementById = (id) => (id === 'form-field-message1' ? message : panels.get(id) ?? null);

  vm.runInNewContext(js, {
    document: doc,
    window: { location: { search: '?platforma=shopify' } },
    URLSearchParams,
    Event: class { constructor(type) { this.type = type; } },
  }, { filename: 'administrare-site.js' });

  assert.equal(tabs[2].getAttribute('aria-selected'), 'true', 'query param activates Shopify tab');
  assert.equal(panels.get('p-shopify').hidden, false);
  assert.equal(panels.get('p-wordpress').hidden, true);

  tabs[2].emit('keydown', { key: 'ArrowRight' });
  assert.equal(tabs[3].getAttribute('aria-selected'), 'true');
  assert.equal(doc.activeElement, tabs[3]);

  cta.emit('click');
  assert.equal(pickedBox.hidden, false);
  assert.equal(pickedLabel.textContent, 'Pachet Business · 75 € / lună');
  assert.equal(message.value, 'Bună! Mă interesează pachetul Business.');

  pickedClear.emit('click');
  assert.equal(pickedBox.hidden, true);
  assert.equal(message.value, '');
});
