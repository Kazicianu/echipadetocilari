import assert from 'node:assert/strict';
import test from 'node:test';
import { maintenanceOfferCatalog } from './maintenance-seo.mjs';

const card = (name, amt, forText, extra = '') => `
  <article class="adm-price${extra}">
    <h3 class="adm-price__name">${name}</h3>
    <p class="adm-price__amt">${amt}</p>
    <p class="adm-price__for">${forText}</p>
    <ul class="adm-price__list"><li>Actualizare platformă</li><li>Backup zilnic</li></ul>
  </article>`;

const page = (cards, title = 'Pachete și prețuri de mentenanță site, de la 50&nbsp;€ pe lună') =>
  `<html><body><section class="adm-sec adm-sec--prices" id="preturi">` +
  `<h2 class="adm-h2 adm-prices__title">${title}</h2>` +
  `<div class="adm-prices">${cards}</div></section></body></html>`;

const roCards = [
  card('Starter', '50&nbsp;€<small>/ lună</small>', 'Pentru site-uri care se schimbă rar.'),
  card('Premium', '75&nbsp;€<small>/ lună</small>', 'Pentru firme active.', ' adm-price--hot'),
  card('Advanced', '100&nbsp;€<small>/ lună</small>', 'Pentru site-uri cu multe pagini.', ' adm-price--adv'),
];

const enCards = [
  card('Starter', '€50<small>/ month</small>', 'For sites that change rarely.'),
  card('Premium', '€75<small>/ month</small>', 'For active businesses.', ' adm-price--hot'),
  card('Advanced', '€100<small>/ month</small>', 'For larger sites.', ' adm-price--adv'),
];

test('builds a monthly OfferCatalog from the three visible Romanian price cards', () => {
  const catalog = maintenanceOfferCatalog({
    html: page(roCards.join('')),
    site: 'https://example.ro',
    url: '/administrare-site/',
    serviceName: 'Mentenanță și administrare site',
    lang: 'ro',
  });
  assert.equal(catalog['@type'], 'OfferCatalog');
  assert.equal(catalog.name, 'Pachete și prețuri de mentenanță site, de la 50 € pe lună');
  assert.equal(catalog.url, 'https://example.ro/administrare-site/#preturi');
  assert.deepEqual(catalog.itemListElement.map((o) => o.name), ['Starter', 'Premium', 'Advanced']);
  assert.deepEqual(catalog.itemListElement.map((o) => o.priceSpecification.price), [50, 75, 100]);
  for (const offer of catalog.itemListElement) {
    assert.equal(offer.priceSpecification.priceCurrency, 'EUR');
    assert.equal(offer.priceSpecification.unitCode, 'MON');
    assert.equal(offer.priceSpecification.unitText, 'lună');
    assert.equal('valueAddedTaxIncluded' in offer.priceSpecification, false);
  }
});

test('builds a monthly OfferCatalog from the three visible English price cards', () => {
  const catalog = maintenanceOfferCatalog({
    html: page(enCards.join(''), 'Website maintenance plans and prices, from €50 a month'),
    site: 'https://example.ro',
    url: '/en/website-maintenance/',
    serviceName: 'Website maintenance and management',
    lang: 'en',
  });
  assert.equal(catalog.url, 'https://example.ro/en/website-maintenance/#preturi');
  assert.deepEqual(catalog.itemListElement.map((o) => o.priceSpecification.price), [50, 75, 100]);
  for (const offer of catalog.itemListElement) {
    assert.equal(offer.priceSpecification.unitText, 'month');
  }
});

test('rejects missing sections, wrong card counts and non-monthly prices', () => {
  assert.throws(
    () => maintenanceOfferCatalog({ html: '<html><body></body></html>', site: 'https://example.ro', url: '/administrare-site/', serviceName: 'x' }),
    /missing its visible #preturi/,
  );
  assert.throws(
    () => maintenanceOfferCatalog({ html: page(roCards.slice(0, 2).join('')), site: 'https://example.ro', url: '/administrare-site/', serviceName: 'x' }),
    /exactly three/,
  );
  const bad = roCards.join('').replace('100&nbsp;€<small>/ lună</small>', '100&nbsp;€<small>/ an</small>');
  assert.throws(
    () => maintenanceOfferCatalog({ html: page(bad), site: 'https://example.ro', url: '/administrare-site/', serviceName: 'x' }),
    /monthly EUR/,
  );
});
