import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { dictionary, enPageMeta } from '../i18n/dictionary.mjs';
import { roPageMeta } from '../i18n/meta-ro.mjs';
import { websiteMaintenanceDictionary } from '../i18n/website-maintenance.mjs';
import { extractHomeFaqs } from './faq.mjs';
import { maintenanceOfferCatalog } from './maintenance-seo.mjs';

const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
const page = read('legacy-mirror/administrare-site/index.html');
const css = read('legacy-mirror/wp-content/ect-pages/administrare-site.css');
const js = read('legacy-mirror/wp-content/ect-pages/administrare-site.js');
const main = page.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? '';
const contact = page.match(/<div class="elementor elementor-3381 ect-shared-contact adm-contact">[\s\S]*?<footer\b/i)?.[0] ?? '';

const text = (markup) => markup
  .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const count = (haystack, pattern) => [...haystack.matchAll(pattern)].length;

const toEnglish = (html) => [...websiteMaintenanceDictionary, ...dictionary]
  .filter(([from, to]) => from && from !== to)
  .sort((a, b) => b[0].length - a[0].length)
  .reduce((out, [from, to]) => out.split(from).join(to), html);

test('the page has one H1 and a clean heading order without skipped levels', () => {
  const h1 = [...page.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(h1.length, 1);
  assert.equal(text(h1[0][1]), 'Mentenanță și administrare site web');
  const levels = [...main.matchAll(/<h([1-6])\b/g)].map(([, level]) => Number(level));
  assert.equal(levels[0], 1);
  levels.forEach((level, i) => {
    if (i) assert.ok(level <= levels[i - 1] + 1, `heading ${i} jumps from h${levels[i - 1]} to h${level}`);
  });
});

test('the sections follow a concise, non-redundant order with valid anchors', () => {
  const ids = [...main.matchAll(/<section\b[^>]*aria-labelledby="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(ids, ['adm-h1', 'adm-ce-t', 'adm-preturi-t', 'adm-proces-t', 'adm-faq-t']);
  for (const id of ['ce-include', 'preturi', 'cum-lucram', 'intrebari', 'formular_contact_bottom']) {
    assert.equal(count(page, new RegExp(`\\sid="${id}"`, 'g')), 1, `#${id} exists once`);
  }
});

test('the three packages, table, schema and metadata agree on prices and hours', () => {
  const catalog = maintenanceOfferCatalog({
    html: page,
    site: 'https://www.echipadetocilari.ro',
    url: '/administrare-site/',
    serviceName: 'Mentenanță și administrare site',
    lang: 'ro',
  });
  assert.deepEqual(catalog.itemListElement.map((o) => [o.name, o.priceSpecification.price]), [
    ['Starter', 50],
    ['Premium', 75],
    ['Advanced', 100],
  ]);
  const heads = [...main.matchAll(/<th scope="col" data-p="[spa]"[^>]*>[^<]*<span>([^<]*)<\/span>/g)].map(([, s]) => text(s));
  assert.deepEqual(heads, ['50 € / lună', '75 € / lună', '100 € / lună']);
  assert.equal(count(main, /<article class="adm-price adm-price--hot">/g), 1);
  assert.ok(text(main).includes('30 € / oră'));
  assert.ok(text(main).includes('45 € / oră'));
  assert.ok(text(main).includes('nu este plătitoare de TVA'));

  const roMeta = roPageMeta['/administrare-site/'];
  const enMeta = enPageMeta['/en/website-maintenance/'];
  assert.ok(roMeta.title.length <= 60, `RO title has ${roMeta.title.length} chars`);
  assert.ok(enMeta.title.length <= 60, `EN title has ${enMeta.title.length} chars`);
  assert.match(roMeta.title, /50 €/);
  assert.match(enMeta.title, /€50/);
  assert.ok(page.includes(`<title>${roMeta.title}</title>`));
  assert.ok(page.includes(`<meta name="description" content="${roMeta.description}">`));
});

test('the comparison table has 8 rows and a CSS-only 3-plan mobile picker', () => {
  const table = main.match(/<table class="adm-cmp__table"[^>]*>([\s\S]*?)<\/table>/)?.[1] ?? '';
  const rows = [...(table.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '').matchAll(/<tr>([\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, 8);
  const radios = [...main.matchAll(/<input class="adm-cmp__r"[^>]*>/g)].map(([tag]) => tag);
  assert.equal(radios.length, 3);
  assert.equal(radios.filter((tag) => /\schecked\b/.test(tag)).length, 1);
  assert.match(radios.find((tag) => /\schecked\b/.test(tag)) ?? '', /id="adm-cmp-p"/);
});

test('the FAQ has 7 native accordions sharing one name and feeds FAQPage schema', () => {
  const items = [...main.matchAll(/<details class="ect-home-faq__item"([^>]*)>/gi)].map(([, attrs]) => attrs);
  assert.equal(items.length, 7);
  assert.equal(items.filter((attrs) => /\sopen\b/.test(attrs)).length, 1);
  assert.match(items[0], /\sopen\b/);
  assert.equal(new Set(items.map((attrs) => attrs.match(/name="([^"]+)"/)?.[1])).size, 1);
  const faqs = extractHomeFaqs(page);
  assert.equal(faqs.length, 7);
  for (const { q, a } of faqs) {
    assert.ok(q.length > 15 && a.length > 60);
  }
});

test('the head loads page assets, drops old post-4297 CSS and keeps contact before footer', () => {
  assert.ok(page.includes('<link rel="stylesheet" href="/wp-content/ect-pages/administrare-site.css">'));
  assert.ok(page.includes('<script defer src="/wp-content/ect-pages/administrare-site.js"></script>'));
  assert.ok(page.includes('id="elementor-post-3381-css"'));
  assert.ok(!page.includes('elementor-post-4297-css'));
  assert.ok(!main.includes('data-elementor-type'));
  assert.doesNotMatch(main, /\sstyle="/);
  assert.equal(count(page, /id="formular_contact_bottom"/g), 1);
  assert.equal(count(page, /<form\b/g), 1);
  const mainEnd = page.indexOf('</main>');
  const form = page.indexOf('id="formular_contact_bottom"');
  const footer = page.search(/<footer\b/i);
  assert.ok(mainEnd > 0 && mainEnd < form && form < footer);
  const labels = [...page.matchAll(/<label class="adm-flabel" for="(form-field-[^"]+)">/g)].map(([, id]) => id);
  assert.equal(labels.length, 5);
  for (const id of labels) assert.ok(page.includes(`id="${id}"`), `${id} matches a field`);
});

test('the page keeps exact #fd8649 orange and avoids forbidden characters and WooCommerce', () => {
  assert.match(css, /#fd8649/i);
  assert.doesNotMatch(css, /#ad420f/i);
  const dictText = websiteMaintenanceDictionary.flat().join('\n');
  for (const [name, source] of [['page content', main + contact], ['stylesheet', css], ['script', js], ['English dictionary', dictText]]) {
    assert.doesNotMatch(source, /\u2014/, `${name} has no em dash`);
    assert.doesNotMatch(source, /[\u2196-\u2199]/, `${name} has no diagonal arrow`);
    assert.doesNotMatch(source, /\p{Extended_Pictographic}/u, `${name} has no emoji`);
    assert.doesNotMatch(source, /woocommerce/i, `${name} avoids WooCommerce`);
  }
});

test('English translation leaves no Romanian letters and produces a valid OfferCatalog', () => {
  const english = toEnglish(main + '\n' + contact);
  const visible = english.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const match = visible.match(/[ăâîșțĂÂÎȘȚ]/);
  assert.equal(match, null, match ? `Romanian letter left near: ${visible.slice(Math.max(0, match.index - 40), match.index + 40)}` : '');
  const catalog = maintenanceOfferCatalog({
    html: english,
    site: 'https://www.echipadetocilari.ro',
    url: '/en/website-maintenance/',
    serviceName: 'Website maintenance and management',
    lang: 'en',
  });
  assert.deepEqual(catalog.itemListElement.map((o) => o.priceSpecification.price), [50, 75, 100]);
  assert.equal(extractHomeFaqs(english).length, 7);
});

test('package CTA buttons prefill an empty message box without overwriting custom input', () => {
  const listeners = new Map();
  const makeBtn = (msg) => ({
    getAttribute: (name) => (name === 'data-adm-msg' ? msg : null),
    addEventListener: (type, fn) => listeners.set(msg, fn),
  });
  const buttons = [makeBtn('Starter msg'), makeBtn('Premium msg')];
  const message = { value: '' };
  const doc = {
    querySelector: (sel) => (sel === '.ect-page--administrare-site' ? { querySelectorAll: () => buttons } : null),
    getElementById: (id) => (id === 'form-field-message1' ? message : null),
  };
  vm.runInNewContext(js, { document: doc }, { filename: 'administrare-site.js' });
  listeners.get('Starter msg')();
  assert.equal(message.value, 'Starter msg');
  listeners.get('Premium msg')();
  assert.equal(message.value, 'Premium msg', 'switching between presets updates the field');
  message.value = 'Mesaj scris de utilizator';
  listeners.get('Starter msg')();
  assert.equal(message.value, 'Mesaj scris de utilizator', 'custom user message is never overwritten');
});
