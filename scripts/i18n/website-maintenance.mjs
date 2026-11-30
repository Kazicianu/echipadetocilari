/**
 * Visible copy for the website maintenance page (/administrare-site/), RO source -> British English.
 * Replacement runs on the HTML source, so every RO string is copied verbatim from the markup.
 */
const t = (ro, en) => [`>${ro}<`, `>${en}<`];
const ts = (ro, en) => [`>${ro} <`, `>${en} <`];
const tp = (ro, en) => [`> ${ro}<`, `> ${en}<`];
const attr = (name, ro, en) => [`${name}="${ro}"`, `${name}="${en}"`];

export const websiteMaintenanceDictionary = [
  // Hero
  t('Mentenanță și administrare site', 'Website maintenance and management'),
  ts('Mentenanță și administrare', 'Website maintenance and'),
  t('site web', 'management'),
  t(
    'Ne ocupăm de actualizări, backup zilnic, monitorizare și modificări de conținut pentru site-uri WordPress, magazine online și site-uri scrise în cod. Trei pachete lunare clare, de la 50&nbsp;€ pe lună, cu ore de lucru incluse și prețuri finale.',
    'We handle updates, daily backups, uptime monitoring and content changes for WordPress websites, online shops and custom-coded sites. Three clear monthly plans from €50 a month, with support hours included and final prices.',
  ),
  t('Cere verificarea gratuită', 'Request a free site check'),
  t('Vezi pachetele de la 50&nbsp;€', 'See plans from €50'),
  t('Backup zilnic în toate pachetele', 'Daily backup on every plan'),
  t('Prețuri finale, fără TVA', 'Final prices, no VAT added'),
  t('Conturile rămân ale tale', 'All accounts stay in your name'),
  attr('alt', 'Tocilar care administrează și actualizează un site web', 'Nerd maintaining and updating a website'),
  attr('aria-label', 'Panou ilustrativ cu verificările lunare de mentenanță', 'Illustrative panel showing monthly maintenance checks'),
  t('Verificări lunare', 'Monthly checks'),
  t('Exemplu ilustrativ', 'Illustrative example'),
  t('Fișiere și bază de date salvate înainte de modificări', 'Files and database saved before any changes'),
  t('Actualizări verificate', 'Checked updates'),
  t('Platformă, temă și pluginuri testate după update', 'Platform, theme and plugins tested after updating'),
  t('Monitorizare și ore incluse', 'Monitoring and included hours'),
  t('Urmărire activă și 2, 4 sau 6 ore de administrare lunară', 'Active monitoring plus 2, 4 or 6 monthly management hours'),

  // Section 2: Maintenance vs Administration + Platforms
  t('ce primești concret', 'what is included'),
  t('Diferența dintre mentenanță tehnică și administrare site', 'The difference between technical maintenance and site management'),
  t(
    'Serviciile de mentenanță website țin site-ul funcțional, actualizat și protejat. Administrarea acoperă schimbările periodice de conținut și design. Într-un singur abonament le ai pe amândouă, fără să cauți alt specialist la fiecare modificare.',
    'Website maintenance keeps your site running, up to date and protected. Site management covers regular content and design changes. One monthly plan covers both, without needing a separate specialist for every tweak.',
  ),
  t('partea tehnică', 'technical care'),
  t('Mentenanță site și mentenanță web', 'Technical website maintenance'),
  t('Actualizări controlate:', 'Controlled updates:'),
  tp(
    'actualizăm platforma WordPress, tema și pluginurile, apoi verificăm paginile cheie și formularele.',
    'we update WordPress core, the theme and plugins, then check key pages and forms.',
  ),
  t('Backup zilnic:', 'Daily backups:'),
  tp(
    'salvăm zilnic fișierele și baza de date, ca să existe o copie funcțională la care putem reveni.',
    'we save files and the database every day so a working restore point is ready.',
  ),
  t('Monitorizare și securitate:', 'Monitoring and security:'),
  tp(
    'urmărim disponibilitatea site-ului, semnalăm erorile și reducem riscurile cauzate de componente vechi.',
    'we monitor site availability, flag visible errors and reduce risks from outdated components.',
  ),
  t('Optimizare viteză (în Advanced):', 'Speed optimisation (in Advanced):'),
  tp(
    'curățăm resursele care încetinesc încărcarea pe mobil și verificăm indicatorii de performanță.',
    'we trim resources that slow down mobile loading and monitor performance metrics.',
  ),
  t('conținut și design', 'content and design'),
  t('Administrare website și modificări', 'Website management and edits'),
  t('Actualizare conținut:', 'Content updates:'),
  tp(
    'schimbăm texte, prețuri, date de contact, fotografii, articole sau pagini noi, în limita orelor incluse.',
    'we update copy, prices, contact details, photos, articles or new pages within your monthly hours.',
  ),
  t('Modificări de design (din Premium):', 'Design adjustments (from Premium):'),
  tp(
    'ajustăm secțiuni existente, bannere, culori sau aranjarea elementelor pe mobil și desktop.',
    'we adjust existing sections, banners, colours or layout details across mobile and desktop.',
  ),
  t('Verificări după publicare:', 'Post-publish checks:'),
  tp(
    'testăm modificările pe telefon și desktop, inclusiv linkurile și trimiterea formularelor.',
    'we test edits on mobile and desktop, including links and form submissions.',
  ),
  t('Un singur om de contact:', 'One point of contact:'),
  tp(
    'trimiți cererile pe email sau telefon și primești confirmarea când sunt publicate.',
    'you send requests by email or phone and get confirmation once they are live.',
  ),
  t('Platforme pe care lucrăm', 'Platforms we support'),
  t('Mentenanță WordPress', 'WordPress maintenance'),
  t(
    'Site-uri de prezentare și bloguri: actualizări de nucleu, teme, pluginuri, securitate, backup zilnic și optimizare de viteză.',
    'Business websites and blogs: core, theme and plugin updates, security checks, daily backups and speed optimisation.',
  ),
  t('Administrare magazin online', 'Online store management'),
  t(
    'Actualizări de produse, prețuri, oferte și bannere, verificări ale paginilor de comandă și intervenții tehnice lunare.',
    'Product, price, offer and banner updates, checkout page checks and monthly technical care.',
  ),
  t('Site-uri scrise în cod', 'Custom-coded websites'),
  t(
    'Site-uri în Astro, Next.js sau HTML/CSS/JS: modificări rapide de texte, secțiuni și prețuri, fără riscul de a strica layoutul.',
    'Sites built in Astro, Next.js or HTML/CSS/JS: quick text, section and price edits without risking broken layouts.',
  ),
  t('De ce contează întreținerea constantă:', 'Why ongoing maintenance matters:'),
  [
    '> documentația oficială WordPress tratează actualizările și copiile de siguranță drept baza securității (<',
    '> official WordPress documentation treats regular updates and backups as the foundation of site security (<',
  ],
  t('Ghidul WordPress Hardening →', 'WordPress Hardening Guide →'),
  [
    '>), iar viteza și stabilitatea pe mobil influențează direct experiența vizitatorilor (<',
    '>), while mobile loading speed and stability directly shape visitor experience (<',
  ],
  t('Core Web Vitals →', 'Core Web Vitals →'),

  // Section 3: Pricing, Comparison & Conditions
  t('prețuri transparente', 'transparent pricing'),
  t('Pachete și prețuri de mentenanță site, de la 50&nbsp;€ pe lună', 'Website maintenance plans and prices, from €50 a month'),
  t(
    'Toate cele trei pachete includ actualizările, monitorizarea, backup-ul zilnic și actualizarea conținutului. Alegi varianta după orele lunare de administrare și după nevoia de modificări de design sau optimizare de viteză.',
    'All three plans include updates, monitoring, daily backups and content updates. Choose a tier based on how many monthly hours you need and whether you want design changes or speed optimisation.',
  ),
  t('2 ore / lună', '2 hours / month'),
  t('4 ore / lună', '4 hours / month'),
  t('6 ore / lună', '6 hours / month'),
  ['>50&nbsp;€<small>/ lună</small><', '>€50<small>/ month</small><'],
  ['>75&nbsp;€<small>/ lună</small><', '>€75<small>/ month</small><'],
  ['>100&nbsp;€<small>/ lună</small><', '>€100<small>/ month</small><'],
  t('Recomandat', 'Recommended'),
  t(
    'Pentru site-uri care se schimbă rar și au nevoie să rămână actualizate și monitorizate.',
    'For sites that change rarely and simply need to stay up to date, backed up and monitored.',
  ),
  t(
    'Pentru firme active care ajustează periodic paginile, ofertele și elementele vizuale.',
    'For active businesses that regularly adjust pages, offers and visual sections.',
  ),
  t(
    'Pentru site-uri cu multe pagini sau imagini, unde contează și viteza de încărcare pe mobil.',
    'For larger or image-heavy sites where mobile loading speed also needs ongoing attention.',
  ),
  t('Actualizare platformă', 'Platform updates'),
  t('Actualizare pluginuri', 'Plugin updates'),
  t('Monitorizare site', 'Site monitoring'),
  t('Backup zilnic', 'Daily backup'),
  t('Actualizare conținut site', 'Website content updates'),
  t('Modificări design', 'Design changes'),
  t('Optimizare viteză site', 'Site speed optimisation'),
  t('Timp alocat lunar: 2 ore', 'Monthly time included: 2 hours'),
  t('Timp alocat lunar: 4 ore', 'Monthly time included: 4 hours'),
  t('Timp alocat lunar: 6 ore', 'Monthly time included: 6 hours'),
  t('Alege pachetul Starter', 'Choose the Starter plan'),
  t('Alege pachetul Premium', 'Choose the Premium plan'),
  t('Alege pachetul Advanced', 'Choose the Advanced plan'),
  attr('data-adm-msg', 'Bună! Aș vrea mai multe detalii despre pachetul Starter (50 € / lună) pentru site-ul meu: ', 'Hi! I would like more details about the Starter plan (€50 / month) for my website: '),
  attr('data-adm-msg', 'Bună! Aș vrea mai multe detalii despre pachetul Premium (75 € / lună) pentru site-ul meu: ', 'Hi! I would like more details about the Premium plan (€75 / month) for my website: '),
  attr('data-adm-msg', 'Bună! Aș vrea mai multe detalii despre pachetul Advanced (100 € / lună) pentru site-ul meu: ', 'Hi! I would like more details about the Advanced plan (€100 / month) for my website: '),
  t('Compară cele 3 pachete, rând cu rând', 'Compare the 3 plans, row by row'),
  t('Ce include', 'What is included'),
  t('50&nbsp;€ / lună', '€50 / month'),
  t('75&nbsp;€ / lună', '€75 / month'),
  t('100&nbsp;€ / lună', '€100 / month'),
  t('Actualizare platformă și pluginuri', 'Platform and plugin updates'),
  attr('aria-label', 'Inclus', 'Included'),
  t('Nu', 'No'),
  t('Timp alocat lunar', 'Monthly time included'),
  t('2 ore', '2 hours'),
  t('4 ore', '4 hours'),
  t('6 ore', '6 hours'),
  t('Oră suplimentară peste pachet', 'Extra hour beyond the plan'),
  t('30&nbsp;€ / oră', '€30 / hour'),
  t('Ore suplimentare și intervenții punctuale', 'Extra hours and one-off support'),
  [
    '</b>Peste orele incluse în abonament, tariful pentru modificări de conținut sau funcționalități noi este de 30&nbsp;€ / oră. Pentru intervenții punctuale fără abonament, tariful este de 45&nbsp;€ / oră. Confirmăm mereu estimarea înainte să lucrăm.<',
    '</b>Beyond your monthly plan hours, extra content edits or new features are billed at €30 / hour. One-off support without a monthly plan is €45 / hour. We always confirm the estimate before starting work.<',
  ],
  [
    '</b>Prețurile afișate sunt finale, deoarece ECHIPA DE TOCILARI SRL nu este plătitoare de TVA (conform <',
    '</b>Displayed prices are final because ECHIPA DE TOCILARI SRL is not VAT-registered (see <',
  ],
  t('Termeni și condiții', 'Terms and conditions'),
  [
    '>). Verificăm împreună pachetul potrivit și condițiile înainte de comandă.<',
    '>). We review the right plan and terms together before you commit.<',
  ],
  t('Ce nu intră în abonament', 'What is not included'),
  [
    '</b>Domeniul, găzduirea, licențele plătite pentru teme sau pluginuri, refacerea completă a site-ului (<',
    '</b>Domain registration, web hosting, paid theme or plugin licences, a full website rebuild (<',
  ],
  t('creare site web', 'website design'),
  ['>), un <', '>), a new <'],
  t('magazin online', 'online store'),
  ['> nou sau campaniile de <', '> or ongoing <'],
  t('servicii SEO', 'SEO services'),
  ['> și reclame.<', '> and paid ad campaigns.<'],

  // Section 4: Workflow + Honest Callout
  t('cum funcționează colaborarea', 'how we work together'),
  t('Cum preluăm și administrăm site-ul tău, în 3 pași', 'How we onboard and maintain your site, in 3 steps'),
  t(
    'Fără sisteme complicate de tichete și fără să pierzi controlul asupra conturilor. Știi din prima zi ce verificăm și cum trimiți o cerere.',
    'No messy ticketing portals and no handing over ownership of your accounts. From day one you know what we check and how to send requests.',
  ),
  t('Preluare și backup de siguranță', 'Onboarding and safety backup'),
  t(
    'Verificăm platforma, versiunea PHP, pluginurile active și formularele. Salvăm o copie completă înainte de prima intervenție și îți semnalăm orice problemă găsită deja pe site.',
    'We inspect the platform, PHP version, active plugins and contact forms. We save a full backup before touching anything and flag any pre-existing issues.',
  ),
  t('Întreținere lunară controlată', 'Controlled monthly upkeep'),
  t(
    'Aplicăm actualizările, menținem backup-ul zilnic și monitorizarea site-ului, iar după update-uri verificăm paginile cheie ca totul să rămână funcțional pe mobil și desktop.',
    'We apply updates, maintain daily backups and site monitoring, and verify key pages afterwards so everything stays working on mobile and desktop.',
  ),
  t('Modificări rapide la cerere', 'Quick edits on request'),
  t(
    'Ne scrii pe email sau telefon ce texte, imagini sau ajustări vrei. Lucrăm în limita orelor incluse, iar dacă o cerere depășește plafonul lunar, îți spunem înainte.',
    'Send us the texts, images or adjustments you need by email or phone. We work within your included hours and tell you upfront if a request goes beyond the monthly allowance.',
  ),
  t('Când merită mentenanța și când e mai ieftin să refaci site-ul', 'When maintenance makes sense and when a rebuild costs less'),
  [
    '>Mentenanța păstrează în stare bună un site sănătos. Dacă site-ul rulează pe o temă abandonată și se strică la fiecare actualizare, îți spunem sincer de la început, ca să nu plătești peticiri la nesfârșit. Pentru detalii practice, vezi ghidurile noastre despre <',
    '>Maintenance keeps a healthy site in good shape. If your site runs on an abandoned theme and breaks after every update, we tell you honestly from the start so you do not keep paying for patches. For technical details, see our Romanian guides on <',
  ],
  t('optimizare site WordPress', 'WordPress site optimisation'),
  ['> și <', '> and <'],
  t('viteza de încărcare a site-ului', 'website loading speed'),

  // Section 5: FAQ
  t('răspunsuri directe', 'direct answers'),
  t('Întrebări frecvente despre mentenanță și administrare site', 'Frequently asked questions about website maintenance'),
  t('Nu știi ce pachet ți se potrivește?', 'Not sure which plan fits?'),
  t(
    'Trimite-ne adresa site-ului și ce platformă folosești. Ne uităm gratuit și îți răspundem pe înțeles.',
    'Send us your website URL and the platform it runs on. We take a free look and reply in plain English.',
  ),
  t('Cere recomandarea', 'Ask for a recommendation'),
  t(
    'Găzduirea (hostingul) și domeniul sunt incluse în abonamentul de mentenanță?',
    'Are web hosting and domain renewal included in the maintenance plan?',
  ),
  t(
    'Nu. Domeniul și găzduirea rămân direct pe numele firmei tale, plătite către furnizorul ales de tine. Noi lucrăm pe infrastructura ta existentă și îți spunem dacă observăm limitări de server sau de versiune PHP care afectează viteza ori stabilitatea.',
    'No. Your domain and hosting stay directly in your company name with your chosen provider. We work on your existing hosting and let you know if server limits or outdated PHP versions affect speed or stability.',
  ),
  t('Lucrați și pe un site construit de altă firmă?', 'Do you maintain websites built by another agency?'),
  t(
    'Da. Preluăm pentru mentenanță și administrare site-uri WordPress, magazine online și site-uri scrise în cod construite de alte agenții sau freelanceri, cu condiția să avem acces de administrator și acces la panoul de găzduire. Înainte să pornim abonamentul, facem o verificare inițială ca să vedem starea reală a site-ului.',
    'Yes. We take over maintenance and management for WordPress sites, online stores and custom-coded websites built by other agencies or freelancers, provided we receive admin and hosting access. Before starting a plan, we run an initial check to assess the current state of the site.',
  ),
  t(
    'Ce se întâmplă dacă o actualizare WordPress sau un plugin strică ceva pe site?',
    'What happens if a WordPress or plugin update breaks something on the site?',
  ),
  t(
    'Tocmai pentru asta facem actualizările controlat și păstrăm backup zilnic. Verificăm paginile principale și formularele după update, iar dacă apare un conflict între pluginuri sau temă, revenim rapid la copia funcțională și rezolvăm incompatibilitatea fără să rămână site-ul blocat.',
    'That is exactly why we run controlled updates and keep daily backups. We check key pages and forms after updating, and if a theme or plugin conflict appears, we restore the working backup quickly and resolve the compatibility issue without leaving the site broken.',
  ),
  t(
    'Cum se calculează orele incluse și ce fac dacă am nevoie de mai multe într-o lună?',
    'How do the included monthly hours work if I need more in a given month?',
  ),
  t(
    'Fiecare pachet include un plafon lunar clar: 2 ore în Starter, 4 ore în Premium și 6 ore în Advanced. Orele acoperă cererile de administrare și modificările cerute în luna respectivă. Dacă ai nevoie de lucrări suplimentare peste orele incluse, tariful este de 30&nbsp;€ / oră și îl confirmăm cu tine înainte să începem.',
    'Each plan includes a clear monthly allowance: 2 hours in Starter, 4 hours in Premium and 6 hours in Advanced. Those hours cover your management requests and edits for that month. If you need extra work beyond the included hours, the rate is €30 / hour and we confirm it with you before starting.',
  ),
  t(
    'Puteți curăța un site WordPress deja infectat cu malware sau picat?',
    'Can you clean a WordPress site that is already hacked or down?',
  ),
  t(
    'Verificăm mai întâi situația reală a site-ului. Curățarea unui site deja compromis înainte de începerea colaborării sau recuperarea după un incident anterior nu intră în abonamentul lunar obișnuit; îți transmitem o estimare separată înainte de intervenție, iar după curățare îl putem prelua în mentenanță lunară.',
    'We inspect the actual state of the site first. Cleaning a site compromised before our collaboration or recovering from a prior incident is not part of a standard monthly plan; we send a separate estimate beforehand, and once cleaned we can move it onto monthly maintenance.',
  ),
  t(
    'Când am nevoie de mentenanță, când de SEO și când de un site nou?',
    'When do I need maintenance, when do I need SEO and when is a new website better?',
  ),
  [
    '>Mentenanța păstrează site-ul actualizat, sigur, rapid și cu informațiile la zi. Dacă vrei mai mult trafic din Google și vizibilitate în răspunsurile AI, ai nevoie de <',
    '>Maintenance keeps your site updated, secure, fast and current. If you want more organic traffic from Google and visibility in AI answers, you need <',
  ],
  [
    '>. Dacă site-ul actual are o temă abandonată, nu funcționează bine pe mobil sau cere reparații dese, e mai eficient să pornești de la <',
    '>. If your current site runs on an abandoned theme, works poorly on mobile or needs constant repairs, it is more cost-effective to start with <',
  ],
  t(
    'Rămân proprietarul site-ului, al găzduirii și al tuturor conturilor?',
    'Do I keep full ownership of my website, hosting and accounts?',
  ),
  t(
    'Da, 100%. Domeniul, găzduirea, baza de date, fișierele și conturile rămân pe numele firmei tale. Noi lucrăm pe acces dedicat de administrare, așa că ai control deplin oricând și poți continua fără blocaje dacă decizi vreodată să schimbi furnizorul.',
    'Yes, 100%. Your domain, hosting, database, files and accounts stay in your company name. We work using dedicated admin access, so you keep full control at all times and can switch providers cleanly whenever you wish.',
  ),

  // Contact section
  ts('Cere verificarea gratuită a', 'Request a free check of your'),
  t('site-ului', 'website'),
  tp('tău', 'today'),
  t(
    'Scrie-ne adresa site-ului și ce pachet te interesează sau ce vrei să modifici periodic. Îți răspundem în scris, fără obligații.',
    'Send us your website URL and the plan you are considering or what you update regularly. We reply in writing, with no obligation.',
  ),
  t('Ce verificăm înainte de ofertă', 'What we check before sending a quote'),
  t('Platforma și starea actualizărilor vizibile', 'Platform and visible update status'),
  t('Probleme evidente pe mobil sau la formulare', 'Obvious mobile layout or form issues'),
  t('Viteza de bază și eventualele blocaje tehnice', 'Baseline loading speed and technical bottlenecks'),
  t('Recomandarea pachetului potrivit, în scris', 'A written recommendation for the right plan'),
  attr('value', 'Mentenanță site | Echipa de Tocilari', 'Website Maintenance | Echipa de Tocilari'),
];
