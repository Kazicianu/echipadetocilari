/**
 * Build the 1:1 static mirror of echipadetocilari.ro (Elementor HTML/CSS/JS/assets)
 * and layer SEO/AEO/GEO + mobile fixes on top — head-only, no visual change.
 *
 *   legacy-mirror/  →  dist/   (+ /en/… twins, robots, llms.txt, sitemap)
 *
 * Indexing is off by default. A production build needs:
 *   PUBLIC_INDEXABLE=true PUBLIC_SITE_URL=https://www.echipadetocilari.ro npm run build
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { minifyAssets } from './lib/minify-assets.mjs';
import { closeMobileBreakpointGap, closeMobileBreakpointGapInAssets } from './lib/breakpoint-gap.mjs';
import { routes, pairedRoutes, isOwnedPage, isSystemPage, routeByPath, routeByRo } from './i18n/routes.mjs';
import { roPageMeta, roOrg } from './i18n/meta-ro.mjs';
import { generateEnglishPages, patchRomanianPages } from './i18n/generate-en.mjs';
import {
  appendToBody,
  appendToHead,
  applyIndexPolicy,
  renderJsonLd,
  setLang,
  stripJsonLd,
  stripCmsMarkers,
  stripWordPressLinks,
  upsertMeta,
  upsertTitle,
} from './lib/html.mjs';
import {
  blog,
  blogPosting,
  breadcrumbList,
  faqPage,
  organization,
  service,
  visibleArticleDates,
  visibleDateModified,
  visibleHeadline,
  webPage,
  website,
} from './lib/schema.mjs';
import { extractFacebookAdsFaqs, extractGoogleAdsFaqs, extractHomeFaqs } from './lib/faq.mjs';
import { storeOfferCatalog } from './lib/store-seo.mjs';
import { appsOfferCatalog } from './lib/apps-seo.mjs';
import { answeredFaqs, websiteOfferCatalog } from './lib/website-seo.mjs';
import { facebookAdsOfferCatalog } from './lib/facebook-ads-seo.mjs';
import { seoServicesOfferCatalog } from './lib/seo-services-seo.mjs';
import { maintenanceOfferCatalog } from './lib/maintenance-seo.mjs';
import { junkRedirects, vercelRedirects } from './lib/junk-redirects.mjs';
import { validateBuild } from './lib/validate.mjs';
import { enhanceContactForms } from './lib/contact-forms.mjs';
import { makeStandaloneAssets, validateStandaloneAssets } from './lib/standalone-assets.mjs';
import { normalizePageLinks } from './lib/navigation.mjs';
import { ensureSharedContact } from './lib/shared-contact.mjs';
import { enhanceMobileMenu } from './lib/mobile-menu.mjs';
import { enhanceDesktopHeader } from './lib/desktop-header.mjs';
import { normalizeSocialMeta } from './lib/social-meta.mjs';
import { pageSources, resolveLastmods } from './lib/lastmod.mjs';
import { addConsentManager } from './lib/privacy.mjs';
import { renderSiteFooter } from './lib/site-footer.mjs';
import { fixSkipLink, validateSkipLink } from './lib/skip-link.mjs';
import { addPreloadHints } from './lib/preload-hints.mjs';
import { optimizeRenderPath, validateRenderPath } from './lib/render-path.mjs';
import { versionAssets } from './lib/asset-versions.mjs';
import { nameFooterIconLinks } from './lib/footer-a11y.mjs';
import { enhanceBackToTop } from './lib/back-to-top.mjs';
import { enhanceFaqPanel } from './lib/faq-panel.mjs';
import { buildNotFoundPage } from './lib/not-found-page.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'legacy-mirror');
const outDir = path.join(root, 'dist');

const INDEXABLE = process.env.PUBLIC_INDEXABLE === 'true';
const SITE = (process.env.PUBLIC_SITE_URL || 'https://www.echipadetocilari.ro').replace(/\/$/, '');
// GA4 property (cookies _ga, _ga_PGM4B3VM9Z). consent.js injects the Google tag
// on every visit (consent denied until the visitor chooses), only on
// echipadetocilari.ro / www.echipadetocilari.ro.
const GA4_MEASUREMENT_ID = 'G-PGM4B3VM9Z';

if (!existsSync(path.join(srcDir, 'index.html'))) {
  console.error('Missing legacy-mirror/index.html — run `npm run mirror` first.');
  process.exit(1);
}

// ─── helpers ────────────────────────────────────────────────────────────────

function walkHtml(dir, list = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walkHtml(full, list);
    else if (name.endsWith('.html')) list.push(full);
  }
  return list;
}

function urlPathOf(file) {
  const rel = path.relative(outDir, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function distPathFromUrl(urlPath) {
  return path.join(outDir, urlPath.replace(/^\//, '').replace(/\/$/, ''));
}

/**
 * Theme-demo / duplicate / attachment HTML must not ship. 301s live in
 * vercel.json; leftover files in dist would still 200 on a static host.
 */
function pruneJunkFromDist() {
  let removed = 0;
  for (const { from } of junkRedirects) {
    const target = distPathFromUrl(from);
    if (existsSync(target)) {
      rmSync(target, { recursive: true, force: true });
      removed += 1;
    }
  }
  const leftoverHtml = walkHtml(outDir).filter((f) => !isOwnedPage(urlPathOf(f)));
  for (const file of leftoverHtml) {
    rmSync(file, { force: true });
    removed += 1;
  }
  console.log(`  pruned ${removed} leftover path(s) (301s are in vercel.json)`);
}

function assertVercelRedirects() {
  const vercel = JSON.parse(readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const expected = vercelRedirects();
  const actual = vercel.redirects || [];
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      'vercel.json redirects do not match scripts/lib/junk-redirects.mjs — update both together.'
    );
  }
}

function schemasFor(urlPath, meta, html) {
  const route = routeByRo(urlPath);
  const articleDates = route?.blogArticle ? visibleArticleDates(html) : undefined;
  const hasBreadcrumb = urlPath === '/blog/' || Boolean(route?.blogArticle);
  const list = [
    organization({ site: SITE, lang: 'ro', ...roOrg }),
    website({ site: SITE, lang: 'ro' }),
    webPage({
      site: SITE, lang: 'ro', url: urlPath, name: meta.title, description: meta.description,
      dateModified: visibleDateModified(html) || articleDates?.dateModified,
      breadcrumb: hasBreadcrumb,
    }),
  ];

  if (urlPath === '/') list.push(faqPage(extractHomeFaqs(html)));
  if (urlPath === '/creare-magazin-online/') list.push(faqPage(extractHomeFaqs(html)));
  if (urlPath === '/dezvoltare-aplicatii/') list.push(faqPage(extractHomeFaqs(html)));
  if (urlPath === '/creare-site-web/') list.push(faqPage(answeredFaqs(extractHomeFaqs(html))));
  if (urlPath === '/servicii-seo/') list.push(faqPage(answeredFaqs(extractHomeFaqs(html))));
  if (urlPath === '/administrare-site/') list.push(faqPage(extractHomeFaqs(html)));
  if (urlPath === '/agentie-google-ads/') list.push(faqPage(extractGoogleAdsFaqs(html)));
  if (urlPath === '/agentie-facebook-ads/') list.push(faqPage(extractFacebookAdsFaqs(html)));
  if (urlPath === '/blog/') {
    list.push(
      blog({ site: SITE, lang: 'ro', url: urlPath, name: meta.title, description: meta.description }),
      breadcrumbList({
        site: SITE,
        url: urlPath,
        items: [
          { name: 'Acasă', url: '/' },
          { name: 'Blog' },
        ],
      })
    );
  }
  if (route?.blogArticle) {
    list.push(
      blogPosting({
        site: SITE,
        lang: 'ro',
        url: urlPath,
        headline: visibleHeadline(html) || meta.title,
        description: meta.description,
        datePublished: articleDates?.datePublished,
        dateModified: articleDates?.dateModified,
        image: `${SITE}/wp-content/ect-pages/og/default.jpg`,
      }),
      breadcrumbList({
        site: SITE,
        url: urlPath,
        items: [
          { name: 'Acasă', url: '/' },
          { name: 'Blog', url: '/blog/' },
          { name: route.labelRo },
        ],
      })
    );
  }
  if (route?.service) {
    const serviceSchema = service({
      site: SITE,
      lang: 'ro',
      name: route.service.ro,
      description: meta.description,
      url: urlPath,
    });
    if (urlPath === '/creare-magazin-online/') {
      serviceSchema.hasOfferCatalog = storeOfferCatalog({
        html, site: SITE, url: urlPath, serviceName: route.service.ro,
      });
    }
    if (urlPath === '/dezvoltare-aplicatii/') {
      serviceSchema.hasOfferCatalog = appsOfferCatalog({
        html, site: SITE, url: urlPath, serviceName: route.service.ro,
      });
    }
    if (urlPath === '/creare-site-web/') {
      serviceSchema.hasOfferCatalog = websiteOfferCatalog({
        html, site: SITE, url: urlPath, serviceName: route.service.ro,
      });
    }
    if (urlPath === '/servicii-seo/') {
      serviceSchema.hasOfferCatalog = seoServicesOfferCatalog({
        html, site: SITE, url: urlPath, serviceName: route.service.ro,
      });
    }
    if (urlPath === '/agentie-facebook-ads/') {
      serviceSchema.hasOfferCatalog = facebookAdsOfferCatalog({
        html, site: SITE, url: urlPath, serviceName: route.service.ro,
      });
    }
    if (urlPath === '/administrare-site/') {
      serviceSchema.hasOfferCatalog = maintenanceOfferCatalog({
        html, site: SITE, url: urlPath, serviceName: route.service.ro,
      });
    }
    list.push(serviceSchema);
  }
  return list;
}

console.log('→ Cleaning dist/');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

console.log('→ Copying 1:1 mirror (HTML/CSS/JS/images/fonts)…');
cpSync(srcDir, outDir, { recursive: true });
pruneJunkFromDist();
writeFileSync(
  path.join(outDir, '404.html'),
  buildNotFoundPage(readFileSync(path.join(srcDir, 'politica-de-confidentialitate', 'index.html'), 'utf8')),
  'utf8'
);
console.log('  wrote 404.html (system page, noindex)');

console.log(`→ Closing the 767/768px breakpoint gap in ${closeMobileBreakpointGapInAssets(outDir)} CSS/JS files…`);

console.log('→ Minifying CSS/JS in dist/ (before asset hashing)…');
{
  const minified = await minifyAssets(outDir);
  const saved = minified.bytesBefore - minified.bytesAfter;
  console.log(
    `  minified ${minified.minified} files (${minified.unchanged} unchanged, ${minified.failed.length} failed): ` +
      `${minified.bytesBefore} → ${minified.bytesAfter} bytes (−${saved})`
  );
  for (const item of minified.failed) console.warn(`  ⚠ minify failed: ${item.file}: ${item.message}`);
  const ownFailures = minified.failed.filter(item => /^wp-content\/ect-/.test(item.file));
  if (ownFailures.length) {
    console.error(`✗ Minification failed for our own assets: ${ownFailures.map(item => item.file).join(', ')}`);
    process.exit(1);
  }
}

// ─── per-page enhancement ───────────────────────────────────────────────────

const A11Y_STYLE =
  '<style>/* ect-mobile-a11y */' +
  'input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=submit]):not([type=button]):not([type=range]),textarea,select{font-size:16px!important}' +
  '@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}</style>';

function enhanceHtml(file) {
  const urlPath = urlPathOf(file);
  const owned = isOwnedPage(urlPath);
  const meta = roPageMeta[urlPath];
  let html = readFileSync(file, 'utf8');
  if (owned) html = ensureSharedContact(html, readFileSync(path.join(srcDir, 'index.html'), 'utf8'));

  // The scraper wrote `?_ver%3D…`; the files on disk (and Vercel) use `_ver=`.
  html = html.replace(/(src|href)="([^"]*?)_ver%3D([^"]*)"/gi, '$1="$2_ver=$3"');

  html = normalizePageLinks(html, { pageUrl: urlPath });

  html = setLang(html, 'ro');

  // Drop the GA4 tag inherited from the WordPress mirror. The Google tag loads only
  // through consent.js, with consent denied by default (see scripts/lib/privacy.mjs).
  html = html.replace(
    /<script\b[^>]*\bid=["']google_gtagjs(?:-inline)?["'][^>]*>[\s\S]*?<\/script>\s*/gi,
    ''
  );

  if (!/name=["']viewport["']/i.test(html)) {
    html = html.replace(
      /<head[^>]*>/i,
      (h) =>
        `${h}\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`
    );
  }
  if (!/name=["']theme-color["']/i.test(html)) {
    html = appendToHead(html, '<meta name="theme-color" content="#fd8649">');
  }

  // Rank Math's scraped graph duplicates entities and describes demo content —
  // drop it wholesale and re-emit only what we mean.
  html = stripJsonLd(html);
  // The scraped feed and shortlink links go nowhere on this host.
  html = stripWordPressLinks(html);
  // Generator tags and plugin comments name the old CMS; the site is built in code.
  html = stripCmsMarkers(html);

  if (owned && meta) {
    const route = routeByRo(urlPath);
    html = upsertTitle(html, meta.title);
    html = upsertMeta(html, 'name="description"', meta.description);
    html = upsertMeta(html, 'property="og:title"', meta.title);
    html = upsertMeta(html, 'property="og:description"', meta.description);
    html = upsertMeta(html, 'property="og:url"', `${SITE}${urlPath}`);
    html = upsertMeta(html, 'name="twitter:title"', meta.title);
    html = upsertMeta(html, 'name="twitter:description"', meta.description);
    html = normalizeSocialMeta(html, {
      site: SITE,
      pageUrl: urlPath,
      locale: 'ro_RO',
      ogType: route?.blogArticle ? 'article' : 'website',
    });
    html = appendToHead(html, renderJsonLd(schemasFor(urlPath, meta, html)));
  }

  html = applyIndexPolicy(html, {
    indexable: owned && INDEXABLE,
    canonical: `${SITE}${urlPath}`,
  });

  // Additive, layout-neutral: 16px text fields stop iOS from zooming on focus.
  // !important because Elementor's .elementor-field-textual (15px) and the page
  // post CSS would otherwise win. Replace any older copy so the rule ships once.
  html = html.replace(/<style>\/\* ect-mobile-a11y \*\/[\s\S]*?<\/style>\s*/g, '');
  html = appendToHead(html, A11Y_STYLE);

  if (owned || isSystemPage(urlPath)) html = fixSkipLink(html);

  // Elementor's entrance animations need its editor runtime; on a static host we
  // reveal `.elementor-invisible` ourselves or the content stays at opacity 0.
  if (!html.includes('/* ect-invis-fallback */')) {
    html = appendToHead(
      html,
      '<style>/* ect-invis-fallback */.elementor-invisible{opacity:0}.elementor-invisible.animated,.elementor-invisible[data-ect-revealed="1"]{opacity:1}@media(prefers-reduced-motion:reduce){.elementor-invisible{opacity:1!important}}</style>'
    );
  }
  if (!html.includes('ect-anim-polyfill.js')) {
    html = appendToBody(html, '<script src="/wp-content/ect-anim-polyfill.js" defer></script>');
  }

  writeFileSync(file, html, 'utf8');
  return { urlPath, owned };
}

const roFiles = walkHtml(outDir);
console.log(`→ Enhancing ${roFiles.length} HTML pages (SEO/AEO/GEO, keep 1:1 visuals)…`);
const enhanced = roFiles.map(enhanceHtml);
const leftoverCount = enhanced.filter((p) => !p.owned && !isSystemPage(p.urlPath)).length;
console.log(`  ${enhanced.filter((p) => p.owned).length} own pages, ${enhanced.length - leftoverCount - enhanced.filter((p) => p.owned).length} system page(s), ${leftoverCount} leftovers`);

console.log('→ Generating English pages (/en/…) with natural-language SEO…');
const enPages = generateEnglishPages({ outDir, site: SITE, indexable: INDEXABLE });
patchRomanianPages({ outDir, site: SITE });
console.log('  EN pages:', enPages.join(', '));

// Run after translation so form field names and runtime settings stay intact.
console.log('→ Preparing standalone forms, privacy links, cookie consent and local presentation assets…');
const assetHashes = new Map();
for (const file of walkHtml(outDir)) {
  const urlPath = urlPathOf(file);
  let html = readFileSync(file, 'utf8');
  html = enhanceMobileMenu(enhanceDesktopHeader(enhanceContactForms(html)), { pageUrl: urlPath });
  html = renderSiteFooter(html);
  html = addConsentManager(html, { gaId: GA4_MEASUREMENT_ID });
  html = nameFooterIconLinks(html);
  html = enhanceBackToTop(html);
  html = enhanceFaqPanel(html);
  html = makeStandaloneAssets(html);
  html = optimizeRenderPath(html);
  // Preloads keep the unversioned URL; only stylesheets and scripts get ?v=.
  const route = routeByPath(urlPath);
  html = addPreloadHints(html, { lcpImages: route?.lcpImages, fonts: route?.preloadFonts });
  html = closeMobileBreakpointGap(html);
  html = versionAssets(html, { outDir, cache: assetHashes });
  writeFileSync(file, html, 'utf8');
}

// ─── site-level files ───────────────────────────────────────────────────────

// Staging keeps Disallow: / so Google never sees the site. Leftover URLs are
// 301'd in vercel.json, not published as noindex HTML.
writeFileSync(
  path.join(outDir, 'robots.txt'),
  INDEXABLE
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n\nUser-agent: Googlebot\nDisallow: /\n\nUser-agent: Bingbot\nDisallow: /\n',
  'utf8'
);

const llmsPages = routes
  .flatMap((r) => [
    `- ${SITE}${r.ro === '/' ? '/' : r.ro} (ro) · ${r.labelRo}`,
    ...(r.en ? [`- ${SITE}${r.en} (en) · ${r.labelEn}`] : []),
  ])
  .join('\n');
writeFileSync(
  path.join(outDir, 'llms.txt'),
  `# Echipa de Tocilari\n\n> Digital marketing agency Romania: website design, online stores (Shopify or Medusa), SEO, Google Ads, maintenance. Multilingual RO/EN.\n\n## Pages\n${llmsPages}\n`,
  'utf8'
);

// Every build refreshes the saved dates when the full git history is present,
// so the shallow Vercel clone can still publish real modification days.
const lastmods = resolveLastmods({
  root,
  pages: routes.flatMap(pageSources),
  manifestFile: path.join(root, 'scripts', 'i18n', 'lastmod.json'),
});
if (lastmods.updated) console.log('  updated scripts/i18n/lastmod.json, commit it with the page changes');
const missingLastmod = Object.keys(lastmods.dates).filter((url) => !lastmods.dates[url]);

if (INDEXABLE) {
  const entry = (loc, alternates) =>
    `  <url><loc>${SITE}${loc}</loc>` +
    (lastmods.dates[loc] ? `<lastmod>${lastmods.dates[loc]}</lastmod>` : '') +
    `<changefreq>weekly</changefreq>${alternates}</url>`;
  const alternatesFor = (r) => !r.en ? '' :
    `<xhtml:link rel="alternate" hreflang="ro" href="${SITE}${r.ro}"/>` +
    `<xhtml:link rel="alternate" hreflang="en" href="${SITE}${r.en}"/>` +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${r.ro}"/>`;

  const urls = routes
    .flatMap((r) => [entry(r.ro, alternatesFor(r)), ...(r.en ? [entry(r.en, alternatesFor(r))] : [])])
    .join('\n');

  writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    'utf8'
  );
}

// ─── verify ─────────────────────────────────────────────────────────────────

console.log('→ Validating output…');
assertVercelRedirects();
const errors = validateBuild({
  outDir,
  files: walkHtml(outDir),
  urlPathOf,
  indexable: INDEXABLE,
});
errors.push(...validateStandaloneAssets({ outDir, files: walkHtml(outDir), urlPathOf }));
for (const file of walkHtml(outDir)) {
  errors.push(...validateSkipLink(readFileSync(file, 'utf8'), urlPathOf(file)));
  errors.push(...validateRenderPath(readFileSync(file, 'utf8'), urlPathOf(file)));
}
if (INDEXABLE) {
  for (const url of missingLastmod) {
    errors.push(`sitemap.xml: no lastmod for ${url}; run a build with the full git history and commit scripts/i18n/lastmod.json`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in dist/:`);
  for (const e of errors) console.error(`   ${e}`);
  process.exit(1);
}

console.log(`✓ Build complete → dist/ (${routes.length} RO + ${pairedRoutes.length} EN own pages, indexable=${INDEXABLE})`);
