/**
 * Visible copy for the website maintenance page (/administrare-site/), RO source -> British English.
 * Strings are anchored on their surrounding HTML delimiters so short global dictionary entries
 * never corrupt attributes, markup or partial words.
 */
const t = (ro, en) => [`>${ro}<`, `>${en}<`];
const ts = (ro, en) => [`>${ro} <`, `>${en} <`];
const tp = (ro, en) => [`> ${ro}<`, `> ${en}<`];
const attr = (name, ro, en) => [`${name}="${ro}"`, `${name}="${en}"`];

export const maintenanceDictionary = [
  // Hero
  ts('Mentenanță și administrare', 'Website maintenance and'),
  t('site web', 'management'),
  ts(
    'Mentenanța ține site-ul la zi fără să ceri tu nimic. Administrarea înseamnă modificările pe care ni le ceri. Abonamentul le cuprinde pe amândouă,',
    'Maintenance keeps your website up to date without you having to ask. Management covers the changes you request. Every monthly plan includes both,',
  ),
  t('de la 50&nbsp;€ pe lună', 'from €50 a month'),
  ts('Participă la o consultație', 'Book a'),
  t('GRATUITĂ', 'FREE'),
  tp('de 30 de minute', '30-minute consultation'),
  t('Vezi cât costă ↓', 'See pricing ↓'),
  t('Raport lunar din prima lună', 'Monthly report from month one'),
  t('Conturile rămân pe numele tău', 'Accounts stay in your name'),
  t('Verificare inițială gratuită', 'Free initial check-up'),
  attr(
    'alt',
    'Specialist Echipa de Tocilari care verifică și administrează un site web',
    'Echipa de Tocilari specialist checking and managing a website',
  ),
  attr(
    'aria-label',
    'Rezumat ilustrativ al unui site aflat în mentenanță',
    'Illustrative status summary of a maintained website',
  ),
  t('siteul-tau.ro', 'your-site.com'),
  t('Exemplu ilustrativ', 'Illustrative example'),
  t('Site activ, certificat SSL valid', 'Site online, valid SSL certificate'),
  t('Modificări testate înainte de publicare', 'Updates tested before going live'),
  t('Formular de contact și pagini verificate', 'Contact form and key pages verified'),
  t('Tu te ocupi de firmă, noi de site', 'You run the business, we run the site'),

  // Section 2: What we do every month
  t('Ce facem pentru site&#8209;ul tău în fiecare lună', 'What we do for your website every month'),
  t(
    'Sarcinile tehnice diferă de la o platformă la alta. Alege ce fel de site ai ca să vezi exact ce facem noi, ce face platforma singură și ce poți edita tu.',
    'Technical tasks differ from one platform to another. Pick your site type to see exactly what we handle, what the platform handles itself and what you can edit directly.',
  ),
  attr('aria-label', 'Tipuri de site pentru mentenanță', 'Website types for maintenance'),
  t('WordPress (fără magazin)', 'WordPress (no shop)'),
  t('Site făcut de noi', 'Site built by us'),
  t('Magazin Shopify', 'Shopify store'),
  t('Altceva', 'Other platforms'),
  t('Mentenanță: fără să ceri', 'Maintenance: without you asking'),
  t('Administrare: când ceri', 'Management: when you ask'),
  t('Mentenanță WordPress · site de prezentare sau blog', 'WordPress maintenance · business website or blog'),
  t('Site scris în cod (Next.js sau Astro), creat de noi', 'Custom-coded site (Next.js or Astro), built by us'),
  t('Administrare magazin online Shopify · făcut de noi sau de altcineva', 'Shopify online store management · built by us or another agency'),
  t('Actualizări', 'Updates'),
  t('Copii de siguranță', 'Backups'),
  t('Monitorizare și securitate', 'Monitoring and security'),
  t('Monitorizare', 'Monitoring'),

  // WordPress panel
  t('Săptămânal', 'Weekly'),
  ts(
    ' pentru nucleul WordPress, temă și pluginuri, cu o copie de siguranță înainte și verificarea paginilor principale după. Versiunile mari le încercăm întâi pe o copie a site-ului; pentru cele de securitate vezi',
    ' for WordPress core, theme and plugins, with a backup beforehand and a check of key pages afterwards. Major releases are tested on a staging copy first; for security updates see the',
  ),
  t('tabelul de termene', 'response times table'),
  ts(
    '. Așa previi erorile de compatibilitate și atacurile prin pluginuri vechi (raportul Patchstack 2025 a numărat 11.334 de vulnerabilități noi în WordPress, 91% în pluginuri). Vezi și ghidul de',
    '. This prevents compatibility errors and attacks through outdated plugins (the 2025 Patchstack report counted 11,334 new WordPress vulnerabilities, 91% in plugins). See also our guide on',
  ),
  t('optimizare site WordPress', 'WordPress site optimisation'),
  t('Zilnic', 'Daily'),
  ts(', fișierele și baza de date, păstrate', ', files and database, kept for'),
  t('30 de zile', '30 days'),
  tp(
    'în alt loc decât serverul site-ului. Facem o restaurare de probă în prima lună de abonament, apoi o dată pe trimestru, ca să știm sigur că arhivele se pot recupera.',
    'off-site away from the website server. We run a test restore in the first month of your plan and once a quarter after that, so we know the backups actually work.',
  ),
  ts('Disponibilitatea verificată automat la', 'Uptime checked automatically every'),
  t('5 minute', '5 minutes'),
  ts(', certificatul SSL verificat automat și', ', SSL certificate checked automatically and a'),
  t('scanare săptămânală de securitate', 'weekly security scan'),
  tp('pentru fișiere modificate sau cod străin.', 'for modified files or injected code.'),
  ts('Preluăm și site-uri WordPress făcute de alte firme.', 'We also take over WordPress websites built by other agencies.'),
  t('Vezi cum le preluăm →', 'See how takeover works →'),
  ts(
    'Modificări obișnuite de conținut (un text, o poză, un preț, programul, un articol sau o pagină nouă după un model existent, fără design și fără cod nou) făcute din',
    'Routine content changes (text, photos, prices, opening hours, an article or a new page using an existing layout, without new design or custom code) handled from your',
  ),
  t('orele pachetului tău', 'plan hours'),
  ts(
    '. Din panoul WordPress poți schimba oricând și singur texte, poze sau articole; când nu ai timp sau nu vrei să strici așezarea, le facem noi. Modificările de design și optimizarea de viteză',
    '. You can also edit text, photos or posts yourself in WordPress whenever you like; when you are short on time or do not want to break the layout, we do it for you. Design changes and speed optimisation',
  ),
  t('depind de pachet', 'depend on the plan'),

  // Custom-coded panel
  ts('Nu există pluginuri care să se strice între ele. Actualizăm', 'There are no plugins to break each other. We update'),
  t('lunar', 'monthly'),
  ts(
    ' dependențele din cod și le verificăm pe o versiune de previzualizare înainte de publicare. Next.js, Astro și Node.js trec la fiecare versiune mare cel târziu la un an; actualizările de securitate urmează',
    ' code dependencies and verify them on a preview deployment before publishing. Next.js, Astro and Node.js move to each major release within a year at most; security updates follow the',
  ),
  t(
    'Codul stă într-un depozit Git pe numele tău, iar platforma de găzduire păstrează fiecare versiune publicată. Conținutul stă direct în cod, deci nu există o bază de date separată de salvat.',
    'The code lives in a Git repository in your name, and the hosting platform keeps every published deployment. Content lives directly in code, so there is no separate database to back up.',
  ),
  t(
    ', cu alertă la noi, și certificatul SSL urmărit automat (reînnoit de platforma de găzduire).',
    ', alerting us directly, and SSL certificate status tracked automatically (renewed by the hosting platform).',
  ),
  ts(
    'Site-ul scris în cod nu are panou de editare, așa că modificările obișnuite (texte, poze, prețuri, program, articole sau pagini noi după un model existent) le facem noi direct în cod, din',
    'A custom-coded website has no editing dashboard, so we handle routine updates (text, photos, prices, opening hours, articles or new pages based on an existing layout) directly in code from your',
  ),
  ts('. Modificările de design și optimizarea de viteză', '. Design changes and speed optimisation'),

  // Shopify panel
  ts(
    'Platforma Shopify se actualizează singură. Noi lucrăm pe temă doar într-o copie verificată înainte de publicare și verificăm',
    'Shopify updates its own platform automatically. We edit your theme only on a duplicate verified before publishing, and we check',
  ),
  tp(
    'aplicațiile instalate, precum și compatibilitatea lor după fiecare schimbare de temă.',
    'installed apps and their compatibility after every theme update.',
  ),
  ts(
    'Shopify își păstrează singur datele platformei. Noi facem o copie a temei înainte de orice modificare și un',
    'Shopify retains its own platform data. We save a theme copy before any change and run a',
  ),
  t('export lunar al produselor', 'monthly product export'),
  t(', păstrat separat.', ', stored off-platform.'),
  ts(', certificatul SSL verificat automat și', ', SSL certificate checked automatically and the'),
  t('fluxul de comandă parcurs lunar', 'checkout flow tested monthly'),
  tp('până la pasul de plată, fără să plasăm o comandă.', 'up to the payment step, without placing a real order.'),
  ts(
    'Din panoul Shopify gestionezi direct comenzile, stocurile, produsele, prețurile și promoțiile zilnice. Noi ne ocupăm, din',
    'You manage orders, stock, products, prices and daily promotions directly in Shopify. We handle, from your',
  ),
  ts(
    ', de modificări obișnuite de conținut: texte, poze, bannere, pagini informative sau secțiuni după un model existent. Modificările de design și optimizarea de viteză',
    ', routine content updates: text, images, banners, info pages or sections using an existing layout. Design changes and speed optimisation',
  ),

  // Other platforms panel
  t('Site Custom, magazin pe Medusa, magazin WordPress sau aplicație?', 'Custom site, Medusa store, WordPress shop or web app?'),
  ts(
    'Site-urile din pachetul Custom (chiar dacă le-am construit noi), magazinele pe Medusa, magazinele construite pe WordPress,',
    'Custom-tier websites (even those built by us), Medusa stores, WordPress-based shops,',
  ),
  t('aplicațiile web și mobile', 'web and mobile apps'),
  ts(' și orice altă platformă primesc o', ' and any other platform receive a'),
  t('ofertă dedicată de mentenanță', 'dedicated maintenance quote'),
  t(', stabilită după verificarea tehnică inițială.', ', confirmed after an initial technical review.'),
  t(
    'Motivul este simplu: un server propriu, migrările de bază de date, procesele de fundal sau fluxurile complexe de comerț cer altă muncă lunară decât listele de mai sus.',
    'The reason is simple: self-hosted servers, database migrations, background workers or complex commerce flows require different monthly work than the lists above.',
  ),
  t('Cere o ofertă dedicată', 'Request a dedicated quote'),

  // Shared monthly baseline
  t('Comun tuturor tipurilor de site din abonament, în fiecare lună:', 'Included for every site type on a monthly plan:'),
  t('Formularul de contact testat cap-coadă', 'Contact form tested end to end'),
  t('Viteza de încărcare măsurată (', 'Page load speed measured ('),
  t('ghidul de viteză', 'speed guide'),
  t('Linkurile principale verificate', 'Key links verified'),
  t('Lista conturilor cu acces revăzută', 'Admin access accounts reviewed'),
  t('Reînnoirea domeniului urmărită (', 'Domain renewal tracked ('),
  t('anunț din timp', 'advance reminder'),

  // Section 3: How we work month to month
  t('Cum lucrăm lună de lună: cereri, termene, raport', 'How we work month to month: requests, response times, report'),
  ts('Cererile obișnuite le trimiți pe', 'Send routine requests by'),
  t('e-mail', 'email'),
  ts(', ca să rămână scrise și clare. Pentru urgențe (site picat sau spart) ne suni la', ', so everything stays documented and clear. For emergencies (site down or hacked), call us by'),
  t('telefon', 'phone'),
  t(
    '. Vorbești direct cu omul care lucrează pe site-ul tău; când lipsește, preia un coleg cu aceleași accese și istoric.',
    '. You speak directly with the person working on your website; when they are away, a colleague with the same access and history steps in.',
  ),
  t(
    'Program de lucru: Luni-Duminică, 09:00-20:00. Termenele de mai jos sunt aceleași în toate pachetele.',
    'Working hours: Monday-Sunday, 09:00-20:00. The response times below apply equally to every plan.',
  ),
  t('Situație', 'Situation'),
  t('Termen promis', 'Committed timeframe'),
  t('Răspuns la o cerere', 'Reply to a request'),
  t('În cel mult 24 de ore', 'Within 24 hours'),
  t(', în orice zi a săptămânii', ', any day of the week'),
  t('Modificare obișnuită (', 'Routine update ('),
  t('conținut existent', 'existing content'),
  t('), gata', '), completed'),
  t('În cel mult 2 zile lucrătoare', 'Within 2 working days'),
  tp('de când avem textele și imaginile', 'once we have the copy and images'),
  t('Estimare pentru o lucrare mai mare, ofertă de proiect sau ofertă dedicată (', 'Estimate for larger work, project quote or dedicated quote ('),
  t('vezi regulile', 'see rules'),
  tp('de când avem detaliile', 'once we have the details'),
  t('Site picat (alertă în program) sau site spart anunțat la telefon', 'Site down (alert during hours) or hacked site reported by phone'),
  ts('Diagnosticul începe', 'Diagnosis starts'),
  t('în cel mult 4 ore', 'within 4 hours'),
  t(', chiar dacă trecem de ora 20:00', ', even if that runs past 20:00'),
  t('Site picat (alertă primită în afara programului)', 'Site down (alert received outside working hours)'),
  ts('Alerta ajunge la noi la orice oră; diagnosticul începe', 'Alerts reach us at any hour; diagnosis starts'),
  t('cel târziu la 09:00', 'by 09:00 at the latest'),
  t('Estimarea unei reparații plătite, la un site picat sau spart', 'Estimate for a paid fix on a down or hacked site'),
  t('Odată cu rezultatul diagnosticului', 'Alongside the diagnosis result'),
  t(', în orice zi; reparația începe după acordul tău', ', any day; repair starts only after your approval'),
  t('Actualizare de securitate', 'Security update'),
  tp('de la apariție', 'of release'),
  t('Anunț înainte să expire domeniul sau certificatul SSL', 'Reminder before domain or SSL certificate expiry'),
  t('Cu 30 de zile înainte', '30 days in advance'),
  tp('(cu data expirării notată la început sau acces de citire)', '(with expiry date logged at onboarding or read-only access)'),

  t('Ce facem când ceva se strică', 'What we do when something breaks'),
  ts('Fie că site-ul pică, fie că este spart sau o actualizare strică o pagină,', 'Whether your site goes down, gets hacked or an update breaks a page,'),
  t('monitorizarea', 'monitoring'),
  ts(' trimite alerta direct la noi la orice oră. Verificăm cauza și revenim la ultima versiune bună (din', ' alerts us directly at any hour. We diagnose the cause and restore the last working version (from the'),
  t('copia de siguranță', 'backup'),
  tp('pe WordPress, versiunea anterioară pe cod sau copia temei pe Shopify).', 'on WordPress, the previous deployment on code or the theme copy on Shopify).'),
  ts(
    'Îți trimitem un singur mesaj clar imediat ce site-ul merge din nou, cu ce s-a întâmplat și ce am făcut. Pentru situațiile care consumă sau nu ore, vezi',
    'We send you one clear message as soon as the site is back up, explaining what happened and what we did. For what uses plan hours and what does not, see',
  ),
  t('regulile orelor', 'the hours rules'),

  t('Raportul lunar', 'The monthly report'),
  ts('Îl primești pe e-mail în', 'You receive it by email within the'),
  t('primele 5 zile lucrătoare ale lunii', 'first 5 working days of the month'),
  t(
    ', inclusiv după luna pornirii chiar dacă n-a fost întreagă. Conține patru rubrici fixe:',
    ', including after your first month even if it was partial. It has four fixed sections:',
  ),
  t('Ce am actualizat tehnic', 'Technical updates completed'),
  t('Ce am modificat la cererea ta și câte ore din pachet s-au folosit', 'Changes made at your request and how many plan hours were used'),
  t('Ce s-a întâmplat cu site-ul (căderi, alerte, viteză)', 'Site health summary (downtime, alerts, speed checks)'),
  t('Ce recomandăm mai departe', 'Recommended next steps'),

  // Section 4: Pricing
  t('Cât costă mentenanța unui site', 'How much website maintenance costs'),
  ts('Toate cele trei pachete includ', 'All three plans include'),
  t('mentenanța lunară pentru tipul tău de site', 'monthly maintenance for your site type'),
  t(
    '. Mai jos vezi doar ce diferă: câte ore ai incluse și pe ce le poți folosi.',
    '. Below you see only what differs: how many hours are included and what you can spend them on.',
  ),
  t('Start', 'Start'),
  t('Business', 'Business'),
  t('Avansat', 'Advanced'),
  t('Recomandat', 'Recommended'),
  ['>50&nbsp;€<small>/ lună</small><', '>€50<small>/ month</small><'],
  ['>75&nbsp;€<small>/ lună</small><', '>€75<small>/ month</small><'],
  ['>100&nbsp;€<small>/ lună</small><', '>€100<small>/ month</small><'],
  t('2 ore incluse / lună', '2 hours included / month'),
  t('4 ore incluse / lună', '4 hours included / month'),
  t('6 ore incluse / lună', '6 hours included / month'),
  t(
    'Potrivit dacă site-ul se schimbă rar și vrei să stea la zi, cu suport pentru ajustări ocazionale.',
    'Best if your website rarely changes and you want it kept current with support for occasional edits.',
  ),
  t(
    'Potrivit dacă site-ul se schimbă în fiecare lună și ajustezi periodic secțiuni sau aspectul paginilor.',
    'Best if your website changes every month and you regularly adjust sections or page layouts.',
  ),
  t(
    'Potrivit dacă ai pagini multe, imagini grele sau modificări frecvente și vrei lucru constant pe viteză.',
    'Best if you have many pages, heavy media or frequent edits and want ongoing speed work.',
  ),
  t(
    'Modificări obișnuite de conținut: texte, poze, prețuri, articole, pagini pe model existent',
    'Routine content updates: copy, photos, prices, articles, pages built on an existing layout',
  ),
  t(
    'Reparații plătite, dacă apar după intervenții externe',
    'Paid repairs, if issues arise after external changes',
  ),
  t('Tot ce include Start, cu buget dublu de timp lunar', 'Everything in Start, with double the monthly hours'),
  t(
    'Modificări de design: schimbi așezarea, o secțiune nouă, culorile, butoanele sau meniul pe pagini existente (fără funcții noi)',
    'Design tweaks: layout changes, a new section, colours, buttons or navigation on existing pages (no new custom features)',
  ),
  t('Tot ce include Business, cu timp lunar extins', 'Everything in Business, with extended monthly time'),
  t(
    'Optimizare de viteză: imagini, cache, scripturi și fonturi pe paginile existente (schimbarea temei sau a găzduirii este proiect separat)',
    'Speed optimisation: images, caching, scripts and fonts on existing pages (theme or host migration is a separate project)',
  ),
  t('Discută pachetul Start', 'Discuss the Start plan'),
  t('Discută pachetul Business', 'Discuss the Business plan'),
  t('Discută pachetul Avansat', 'Discuss the Advanced plan'),
  attr('data-plan-label', 'Pachet Start · 50 € / lună', 'Start plan · €50 / month'),
  attr('data-plan-label', 'Pachet Business · 75 € / lună', 'Business plan · €75 / month'),
  attr('data-plan-label', 'Pachet Avansat · 100 € / lună', 'Advanced plan · €100 / month'),
  attr(
    'data-prefill',
    'Bună! Mă interesează pachetul Start de mentenanță (50 € / lună). Site-ul meu este: ',
    'Hi! I am interested in the Start maintenance plan (€50 / month). My website is: ',
  ),
  attr(
    'data-prefill',
    'Bună! Mă interesează pachetul Business de mentenanță (75 € / lună). Site-ul meu este: ',
    'Hi! I am interested in the Business maintenance plan (€75 / month). My website is: ',
  ),
  attr(
    'data-prefill',
    'Bună! Mă interesează pachetul Avansat de mentenanță (100 € / lună). Site-ul meu este: ',
    'Hi! I am interested in the Advanced maintenance plan (€100 / month). My website is: ',
  ),

  // VAT line, hour rules, hourly work, scope
  t('Prețurile afișate sunt finale', 'Shown prices are final'),
  ts(
    ' (Echipa de Tocilari SRL nu este plătitoare de TVA) și nu depind de numărul de pagini sau de produse. Dacă ai mai multe site-uri, fiecare are propriul abonament, la același preț. Verificarea inițială pentru un site făcut de altcineva este',
    ' (Echipa de Tocilari SRL is not VAT-registered) and do not depend on page or product count. If you run several sites, each has its own plan at the same price. The initial check-up for a site built elsewhere is',
  ),
  t('gratuită', 'free'),
  t(', chiar dacă alegi să nu pornești abonamentul.', ', even if you choose not to start a plan.'),

  t('Ce consumă ore și ce nu', 'What uses plan hours and what does not'),
  t('Mentenanța lunară nu consumă ore.', 'Monthly maintenance does not use your hours.'),
  ts(' Orele incluse sunt doar pentru cererile tale, notate în', ' Included hours are solely for your requests, logged in'),
  t('pași de 15 minute', '15-minute increments'),
  t('Orele nefolosite nu se reportează', 'Unused hours do not roll over'),
  tp('de la o lună la alta.', 'from one month to the next.'),
  t('Nu consumă ore:', 'Does not use hours:'),
  tp(
    'ce stricăm noi printr-o actualizare sau intervenție, repunerea și curățarea unui site spart aflat în mentenanța noastră (dacă atacul nu a intrat printr-o problemă veche lăsată nereparată), diagnosticul unui site picat sau spart și urmărirea unei căderi de găzduire, platformă ori aplicație terță.',
    'anything broken by our own update or change, restoring and cleaning a hacked site under our maintenance (unless the breach came through an old unfixed issue), diagnosing a down or hacked site and tracking a hosting, platform or third-party app outage.',
  ),
  t('Consumă ore:', 'Uses hours:'),
  tp(
    'reparația după o modificare făcută de tine sau de altcineva, problemele vechi pe care ai ales să nu le reparăm la început (inclusiv un atac intrat pe acolo) și schimbările cerute după o cădere de furnizor (de pildă mutarea pe altă găzduire).',
    'fixing issues caused by edits made by you or someone else, pre-existing problems you chose to leave unfixed at onboarding (including a breach through them) and changes requested after a provider outage (such as moving hosts).',
  ),

  t('Lucrul plătit cu ora', 'Hourly work'),
  t('30&nbsp;€ / oră', '€30 / hour'),
  t(
    'cu abonament (peste orele incluse, reparații vechi peste pachet sau lucrări din alt nivel)',
    'with a plan (beyond included hours, pre-existing fixes over allowance or work from another tier)',
  ),
  t('45&nbsp;€ / oră', '€45 / hour'),
  t(
    'fără abonament (modificări punctuale sau intervenții unice, inclusiv pe un site spart)',
    'without a plan (one-off edits or emergency cleanups, including on a hacked site)',
  ),
  ts('De fiecare dată primești o', 'Every time you receive an'),
  t('estimare', 'estimate'),
  ts(
    ' și începem abia după acordul tău (singura excepție este diagnosticul unui site picat sau spart, care începe imediat și nu consumă ore). Lucrările estimate la',
    ' and we start only after your approval (the sole exception is diagnosing a down or hacked site, which starts right away at no hour cost). Tasks estimated at',
  ),
  t('peste 8 ore', 'over 8 hours'),
  ts(' (cu cererile cu același scop adunate) primesc', ' (with requests sharing one goal counted together) receive a fixed-price'),
  t('ofertă de proiect', 'project quote'),
  t(
    ' cu preț fix. Plata punctuală are sens dacă schimbi ceva de două-trei ori pe an și îți gestionezi singur partea tehnică.',
    '. Paying hourly makes sense if you only need changes two or three times a year and handle technical upkeep yourself.',
  ),

  t('Ce nu intră în abonament', 'What is not included in the plan'),
  t('Găzduirea, domeniul și licențele terțe', 'Hosting, domain and third-party licences'),
  tp(
    '(inclusiv aplicațiile plătite ale unui magazin) se plătesc separat, direct către furnizori, pe numele firmei tale.',
    '(including paid store apps) are paid separately, directly to providers, in your company name.',
  ),
  t('Redesignul complet și funcțiile noi mari', 'Full redesigns and large new features'),
  ts(' (peste pragul de proiect) nu țin de mentenanță; le facem prin', ' (above the project threshold) sit outside maintenance; we build them via'),
  t('creare site web', 'website design'),
  t(' sau ', ' or '),
  t('creare magazin online', 'online store development'),
  t('Optimizarea pentru Google și AI', 'Google and AI search optimisation'),
  ts(' se lucrează separat, prin', ' is handled separately through'),
  t('servicii SEO și vizibilitate în AI', 'SEO and AI visibility services'),
  t('Campaniile de promovare plătită', 'Paid advertising campaigns'),
  ts(' intră la', ' are covered under'),
  t('Google Ads', 'Google Ads'),
  t(' și ', ' and '),
  t('Facebook Ads', 'Facebook Ads'),

  // Section 5: Contract, payment and ownership
  t('Contract, plată și ce rămâne al tău', 'Contract, billing and what stays yours'),
  t('Contract și schimbarea pachetului', 'Contract and changing plans'),
  ts('Lucrăm pe contract scris, cu o', 'We work under a written contract with a'),
  t('perioadă minimă de 3 luni', '3-month minimum term'),
  ts(' din ziua pornirii; apoi abonamentul continuă de la lună la lună. Îl oprești cu un', ' from the start date; afterwards it rolls month to month. Cancel with'),
  t('preaviz de 30 de zile', '30 days notice'),
  ts(
    ' din ziua în care ne scrii (ultima factură acoperă doar zilele din preaviz; dacă anunți în perioada minimă, se oprește la finalul celor 3 luni sau al preavizului, oricare vine mai târziu).',
    ' from the day you email us (the final invoice covers only the notice days; if given during the minimum term, service ends after the 3 months or the notice period, whichever comes later).',
  ),
  t('Plecarea nu are nicio taxă.', 'There is no exit fee.'),
  tp(
    'Poți urca de pachet oricând de la luna următoare și poți coborî după cel puțin 3 luni la pachetul curent.',
    'You can upgrade from the next month at any time and downgrade after at least 3 months on your current tier.',
  ),
  t('Factură și plată', 'Invoicing and payment'),
  t(
    'Factura se emite la începutul fiecărei luni, pentru luna care începe. Prețurile sunt stabilite în euro, iar factura se emite în lei, la cursul BNR din ziua emiterii.',
    'Invoices are issued at the start of each month for the upcoming month. Prices are set in euros and invoiced in RON at the National Bank of Romania exchange rate on the issue date.',
  ),
  t('Totul rămâne pe numele tău', 'Everything stays in your name'),
  ts(
    'Domeniul, găzduirea, conturile de magazin, conturile de analytics și codul (depozitul Git la site-urile făcute de noi) stau din prima zi pe numele firmei tale. Site-ul merge mai departe și fără noi, iar accesul nostru îl poți închide oricând. Dacă renunți, îți predăm accesele folosite și ultima',
    'Your domain, hosting, store accounts, analytics and source code (the Git repository on sites we built) stay in your company name from day one. Your site keeps running without us and you can revoke our access at any time. If you leave, we hand over the credentials we used and the latest',
  ),
  t('copie de siguranță', 'backup'),

  // Section 6: How we start
  t('Cum începem, și dacă site&#8209;ul l-a făcut altcineva', 'How we start, including sites built elsewhere'),
  t('Consultația inițială', 'Initial consultation'),
  t('Vorbim pe scurt despre site-ul tău și ce ai nevoie, fără obligații (', 'We briefly discuss your site and what you need, with no obligation ('),
  t('scrie-ne mai jos', 'write to us below'),
  t('Ne dai acces separat', 'Grant separate access'),
  t('Un cont pe numele nostru, fără să ne dai parola ta personală.', 'An account in our name, without sharing your personal password.'),
  t('Verificarea inițială', 'Initial check-up'),
  ts('Durează cel mult', 'Takes up to'),
  t('5 zile lucrătoare', '5 working days'),
  t(' de la acces și este gratuită (', ' from receiving access and is free ('),
  t('vezi condițiile', 'see terms'),
  t('Confirmarea și pornirea', 'Confirmation and kickoff'),
  t(
    'Abonamentul pornește din ziua în care confirmi lista. La un site făcut de noi nu e nevoie de verificare: pornește când alegi tu, chiar din ziua lansării.',
    'Your plan starts the day you confirm the checklist. For a site we built, no check-up is needed: it starts whenever you choose, even on launch day.',
  ),
  t('Ce acces ne trebuie', 'What access we need'),
  t(
    'La WordPress, un cont de administrator separat pe numele nostru și acces la panoul de găzduire pentru copii. La Shopify, un cont de colaborator cu permisiunile necesare. La un site făcut de noi avem deja accesul.',
    'On WordPress, a separate administrator account in our name plus hosting panel access for backups. On Shopify, a collaborator account with the needed permissions. On a site built by us, we already have access.',
  ),
  t('Ce verificăm fără să modificăm site-ul', 'What we check without changing your site'),
  t(
    'Versiunile și actualizările rămase în urmă, copiile de siguranță existente și locul lor, semnele unui atac și conturile de administrator, viteza, formularele, certificatul SSL, data de expirare a domeniului și ce accese lipsesc. Primești în scris o listă cu ce e în regulă, ce trebuie reparat înainte să ne asumăm site-ul și pachetul potrivit (sau propunere de ofertă dedicată dacă site-ul cere vizibil mai multă muncă lunară).',
    'Outdated versions and pending updates, existing backups and where they live, signs of malware and admin accounts, speed, forms, SSL certificate, domain expiry date and missing access. You get a written checklist of what looks healthy, what needs fixing before we take responsibility and the right plan (or a dedicated quote if the site clearly requires heavier monthly upkeep).',
  ),
  t('Probleme vechi și acces pierdut', 'Pre-existing issues and lost access'),
  t('Reparațiile vechi din listă se estimează separat, iar tu alegi ce reparăm (', 'Pre-existing repairs from the checklist are estimated separately and you decide what to fix ('),
  t('conform tarifelor de mai sus', 'at the hourly rates above'),
  t(
    '); ce alegi să lași nereparat rămâne notat în listă. Dacă ai pierdut accesul admin dar ai acces la găzduire, îl putem reface de acolo; dacă domeniul e pe numele fostului furnizor, îți spunem exact ce să îi ceri, fiindcă în locul lui nu putem decide.',
    '); anything you leave unfixed stays noted on the list. If you lost admin access but still control hosting, we can restore it from there; if the domain sits in a former vendor account, we tell you exactly what to ask them for, as we cannot act in their place.',
  ),

  // Section 7: FAQ
  t('Întrebări frecvente despre mentenanță', 'Frequently asked questions about maintenance'),
  t(
    'Site-ul meu e spart sau stricat chiar acum. Mă puteți ajuta?',
    'My site is hacked or broken right now. Can you help?',
  ),
  ts(
    'Da, intervenim și fără abonament. Întâi vedem ce s-a întâmplat și ce se poate recupera, apoi primești estimarea și hotărăști înainte să începem reparația (vezi opțiunea fără abonament la',
    'Yes, we step in even without a plan. First we inspect what happened and what can be recovered, then you get an estimate and decide before any repair starts (see the no-plan hourly rate under',
  ),
  t('Cât costă', 'How much it costs'),
  t(
    'Găzduirea face deja copii de siguranță și actualizări automate. Mai am nevoie de mentenanță?',
    'My hosting already runs backups and automatic updates. Do I still need maintenance?',
  ),
  ts(
    'Actualizările automate ale găzduirii rulează fără ca cineva să verifice după ele dacă paginile și formularele mai merg, iar copiile serverului stau adesea pe aceeași infrastructură cu site-ul. În secțiunea',
    'Automatic hosting updates run without anyone checking afterwards whether your pages and forms still work, and server backups often live on the same infrastructure as the site. Under',
  ),
  t('Ce facem lunar', 'What we do monthly'),
  tp('vezi cum testăm actualizările și cum ținem copiile în alt loc.', 'you can see how we test updates and keep backups off-site.'),
  t('Pot să-mi fac singur mentenanța?', 'Can I handle website maintenance myself?'),
  t(
    'Da, dacă ai timp constant, știi să testezi actualizările pe o copie și poți restaura rapid site-ul când un plugin strică o pagină. Merită să delegi atunci când timpul pierdut cu erori sau o zi cu site-ul picat te costă mai mult decât abonamentul.',
    'Yes, if you have regular time, know how to test updates on a staging copy and can restore quickly when a plugin breaks a page. Delegating makes sense once hours lost troubleshooting or a day of downtime cost more than the monthly plan.',
  ),
  t(
    'Mi-ați făcut voi site-ul sau magazinul. Ce acoperă garanția și ce acoperă abonamentul?',
    'You built my website or store. What does the warranty cover vs the maintenance plan?',
  ),
  ts(
    'Garanția de după lansare acoperă corectarea erorilor din ce am livrat inițial (durata ei este trecută pe pagina proiectului tău). Abonamentul de mentenanță acoperă tot restul: actualizări, monitorizare, copii și modificările noi pe care ni le ceri; vezi la',
    'Post-launch warranty covers fixing defects in what we originally delivered (its duration is listed on your project page). The maintenance plan covers everything else: updates, monitoring, backups and new edits you request; see',
  ),
  t('Cum începem', 'How we start'),
  tp('de când îl poți porni.', 'for when you can start it.'),
  t('Ai altă situație?', 'Have a different situation?'),
  t(
    'Trimite-ne adresa site-ului și ce te supără la el. Îți răspundem pe înțeles, fără obligații.',
    'Send us your website URL and what is bothering you about it. We reply in plain language, with no obligation.',
  ),
  t('Scrie-ne', 'Write to us'),

  // Section 8: Contact form wrapper & labels
  t('Spune-ne despre site-ul tău', 'Tell us about your website'),
  t(
    'Lasă-ne adresa site-ului, ce platformă folosești (dacă știi) și ce te supără sau cât de des faci modificări. Îți spunem sincer ce pachet are sens.',
    'Leave your website address, the platform you use (if you know it) and what bothers you or how often you make changes. We will honestly recommend the plan that fits.',
  ),
  t('Nu îți cerem parola ta de administrator', 'We never ask for your admin password'),
  t('Răspuns clar în scris, fără obligații', 'Clear written reply, no obligation'),
  t('Lucrăm remote în toată România', 'We work remotely with clients everywhere'),
  t('Șterge selecția', 'Clear selection'),
  t('Nume companie (opțional)', 'Company name (optional)'),
  attr('placeholder', 'Numele tău', 'Your name'),
  attr('placeholder', 'Nume companie (opțional)', 'Company name (optional)'),
  attr('placeholder', 'adresa@firma.ro', 'you@company.com'),
  attr('placeholder', '07xx xxx xxx', '+40 7xx xxx xxx'),
  attr('placeholder', 'Adresa site-ului și ce ai nevoie', 'Your website URL and what you need'),
];
