# ME Design — context de proiect

Site de prezentare pentru **Mario Engineering Design SRL**, firmă de proiectare
infrastructură (drumuri, poduri, consolidări), înființată 12.12.2018, sediu în
București. Astro 4 + Tailwind, găzduit pe Cloudflare Pages.

## Deploy — citește asta întâi

Cloudflare Pages servește **din branch-ul `claude/remove-phone-production-3uuKc`**,
nu din `main`. Convenția stabilită: după fiecare commit se face push în ambele,
ca să rămână identice.

```
git push -u origin claude/remove-phone-production-3uuKc
git push origin HEAD:main
```

Domeniile `me-design.ro` și `www.me-design.ro` sunt amândouă custom domains pe
proiectul Pages `medesign`. Contul Cloudflare: `968493b1cd03d86452b1536d257b0e92`.

## Structura conținutului

| Unde | Ce |
|---|---|
| `src/content/blog/` | Articolele. Schema în `src/content/config.ts`. |
| `src/content/projects/` | Un fișier per proiect din portofoliu. |
| `src/data/services.ts` | Cele 7 servicii. Alimentează paginile, barele laterale și footerul. |
| `src/data/regions.ts` | Cele 5 regiuni pentru paginile `/zone`. |
| `src/utils/img.ts` | `cardSrcset()` pentru imaginile din carduri. |
| `functions/api/contact.js` | Backendul formularului. Vezi `functions/README.md`. |
| `poze/proiecte/<slug>/`, `poze/blog/<slug>/` | Poze urcate de Mario din GitHub. Apar automat în galeria paginii (`src/utils/autoGallery.ts`), redimensionate la build. Vezi `poze/README.md`. |

**Fișa de proiect** începe cu o galerie derulabilă (`PhotoGrid.astro`): coperta
(`image`), apoi imaginile din `gallery` (planșe CAD, randări, afișate întregi),
apoi pozele urcate în `poze/proiecte/<slug>/`. Planșele CAD nu se șterg niciodată
din fișă, chiar dacă nu mai sunt copertă (cerința lui Mario). Când coperta se
face dintr-o poză urcată, numele ei se trece în `coverFrom`, ca să nu apară dublat.

Workflow-ul `.github/workflows/sync-productie.yml` copiază orice push din `main`
în branch-ul de producție, ca pozele urcate din interfața GitHub să ajungă pe site.
La un proiect sau articol nou, creează și folderul lui în `poze/` cu un `.gitkeep`.

**Publicare programată.** Un articol cu `pubDate` în viitor nu apare nicăieri
(pagină, listă, RSS, sitemap), prin `src/utils/published.ts`. Workflow-ul
`.github/workflows/publicare-programata.yml` încearcă de cinci ori pe zi (GitHub întârzie
programările cu ore), recuperează ultimele 3 zile și, dacă are ceva nepublicat, face un commit gol în ambele branch-uri ca să pornească
build-ul. Articolele între ele se programează în ordinea linkurilor interne:
cel care e citat apare primul. Dacă se citează reciproc, nu e nicio problemă:
`integrations/trailing-slash.mjs` lasă ca text simplu linkul spre un articol nepublicat
și îl face link la build-ul din ziua publicării lui.

**Randări 3D (cerința lui Mario, dec. 2026: poze, schițe sau randări la fiecare articol).**
Scene three.js în `scripts/randari/scenes.mjs`, generate cu `scripts/randari/generate.mjs`
(comanda e în fișier) în `public/img/blog/randari/`. Poartă eticheta „randare ilustrativă”.

**Schițe.** Desenele SVG din articole sunt în `public/img/blog/schite/`, în
culorile site-ului, cu legendă numerotată și mențiunea „schiță de principiu”.
Schemele de tip flux/tabel/coloane se generează cu
`node scripts/schite/generate.mjs` din `scripts/schite/data.mjs`; textul din
ele se ia doar din articol. Desenele tehnice (secțiuni, profile) sunt făcute de
mână. Fiecare articol publicat are cel puțin o schiță.

**Poză de copertă obligatorie (cerința lui Mario, nov. 2026).** Orice articol are
`image` și `imageAlt` în frontmatter. Întâi se caută o fotografie potrivită (Commons,
regulile de mai jos); dacă nu există, se generează o ilustrație cu
`node scripts/covers/generate.mjs` (desen per articol în `scripts/covers/scenes.mjs`,
ieșire `public/img/blog/cover-<slug>.webp`, 1200x630, culorile site-ului). Un articol
fără copertă nu se publică.

**Fotografii de pe net.** Doar Wikimedia Commons cu licență liberă (CC0, CC BY,
CC BY-SA), verificată pe pagina fișierului. Sub poză: autorul și licența, cu
link. Când fotografia e copertă, atribuirea merge în `imageCredit` din frontmatter
(apare sub copertă). Se stochează în `public/img/blog/foto/`, webp ~1100px. API-ul Commons
limitează des cererile din container; paginile fișierelor se pot citi cu WebFetch.

Paginile de serviciu și cele de zonă se generează din fișierele de date. Când
adaugi un serviciu, apare automat peste tot.

## Versiunea în engleză

`/en/` acoperă prima pagină, serviciile, portofoliul, „Despre” și contactul.
Blogul, zonele, colaborările și paginile legale rămân doar în română.
Corespondența RO↔EN e în `src/i18n/paths.ts` (folosită de Header, Footer,
Layout pentru `hreflang` și butonul RO/EN). Serviciile EN: `src/data/services.en.ts`.
Proiectele EN: `src/content/projects-en/<slug>.md`, doar textul (titlu,
descriere, fază, localizare, beneficiar); pozele, categoriile și anul vin din
fișierul românesc. **La un proiect nou, adaugă și fișierul EN**, altfel nu apare
în portofoliul englez. Formularul EN trimite `lang=en`; emailul vine cu „[EN]”
în subiect.

## Publicul-țintă al blogului (nov. 2026)

Pe lângă autoritățile publice, articolele noi țintesc: investitori privați care
au nevoie de sistematizare verticală, platforme, curți, parcări și accese la drum;
birouri de arhitectură care au nevoie doar de partea de drumuri; constructori de
lucrări mici care au nevoie de asistență tehnică, optimizare sau reproiectare.
Articolele din seria asta: lucrari-fara-proiect-fara-autorizatie, acces-drum-public, ape-pluviale, sistematizare-verticala,
proiectare-parcare (art. 406 CATUC), specialitatea-drumuri, optimizare-reproiectare.
Articolele NU descriu proiectele firmei (cerința lui Mario, nov. 2026): fără
exemple din portofoliu, ci explicații generale despre utilitatea proiectului
făcut de specialiști și a intrării în legalitate (art. 280, 301 CATUC).
Precizare (24.12.2026): fără nume de proiecte, localități, beneficiari, sau linkuri spre portofoliu, dar se lasă o frază de tipul
„avem experiență în proiectarea unor lucrări similare”, doar unde e adevărat. Pozele din proiecte se pot folosi oriunde
(Mario, 24.12.2026), cu descriere și legendă neutre.
OG 43/1997 art. 46 verificat pe legeaz.net (lege5 nu afișează articolul gratuit).

## Reguli de scriere pentru articole

Stabilite după ce textele inițiale au fost comparate cu ghidul Wikipedia
*Signs of AI writing* și rescrise integral. De respectat:

- **Fără em-dash** (—). Virgulă, punct, sau reformulare.
- **Bold rar.** Maximum câteva per articol, pentru termeni cheie.
- **Fără liste cu etichetă îngroșată** urmată de frază („**Faza.** Explicație...").
  Proză sau listă simplă.
- **Lungimi de frază variate.** Unele foarte scurte.
- **Finaluri diferite** de la articol la articol. Nu același șablon de CTA.
- Fără grupări de câte trei peste tot.
- Ton de inginer care a lucrat pe teren, nu de broșură.

## Reguli pentru afirmații tehnice și legale

Firma e condusă de un inginer atestat, iar cititorii sunt profesioniști. O
eroare se vede.

- **Nicio citare legală din memorie.** Se verifică în textul publicat.
- **Nicio soluție tehnică inventată.** Se scrie doar ce susțin datele proiectului.
- **Linkurile se testează înainte de publicare.** Ce nu răspunde se citează pe
  nume, fără hyperlink.
- Dacă o firmă terță nu se confirmă în surse, se descrie prin rol, nu prin nume.

## Repere legislative verificate

- **CATUC = Legea nr. 169/2026**, M. Of. Partea I nr. 661 din 10.08.2026, în
  vigoare **25.08.2026**. Rectificări în M. Of. nr. 862 din 14.10.2026.
- Stadiile 0–6 înlocuiesc fazele; art. 424 alin. (2) pune proiectantul pe 1–4.
- **PAC** înlocuiește DTAC, **PAD** înlocuiește DTAD.
- Clase de consecințe **CC1–CC4** (art. 370) în locul categoriilor A–D.
  Până la metodologie, încadrarea se face **exclusiv după anexa 6**.
- Anexa 6 CATUC (citită integral dec. 2026), rutier: CC1 poduri mici și podețe; CC2 drumuri, poduri sub 100 m,
  tunele sub 500 m; CC3 autostrăzi, drumuri expres/europene, poduri peste 100 m, infrastructura feroviară (LFI = CC2).
  Art. 370 alin. (14): proiectantul stabilește clasa, una inferioară e interzisă.
- Asistența tehnică: art. 521 (obligatorie + opțională, rămâne la proiectant);
  activitățile obligatorii sunt art. 426 alin. (1) lit. e), h), i), j), k).
  Art. 426 alin. (4): proiectantul nu răspunde de controlul calității execuției.
- Expertiza obligatorie: art. 437 alin. (2); intervenții pe existent doar cu
  expertiză: art. 438. Foraje geotehnice fără AC: art. 299 alin. (9)–(10).
- NP 074-2022 (documentații geotehnice): Ordinul MDLPA nr. 27/2023, M. Of. 56/2023.
- HG 907/2016 (citită dec. 2026): obiectiv mixt = SF completat cu elemente DALI (art. 5, 8), nu două documentații; CU și avizele
  fac parte din SF/DALI (art. 7); PT după aprobarea indicatorilor și emiterea AC (art. 5 alin. (4)). Sub CATUC: SF obligatoriu la
  fonduri publice (art. 492), DALI menționat încă la infrastructura de transport (art. 339–340).
- OG 43/1997 (forma la zi citită pe legislatie.just.ro prin Firecrawl, dec. 2026; pagina gratuită lege5 e forma din 1998, nu o folosi):
  garduri în localități rurale 13/12/10 m din ax DN/DJ/DC (art. 19 alin. (4)); schimbarea categoriei art. 12; preluare temporară art. 22^1.
  Lățimi: Ordinul MT 1296/2017 pct. 2.6 și anexa 1 (platformă/carosabil): 8/6, 7/5,50, 5/4, vicinal 3,50/2,75. Nu se aplică
  străzilor și drumurilor private (pct. 1.3).
- Art. 577 alin. (1) listează cine rămâne sub **HG 907/2016**.
- **Legea 50/1991 abrogată integral** și **Legea 10/1995 abrogată aproape
  integral** (rămân doar art. 10 și 41) de CATUC, la 25.08.2026. Nu le cita ca
  drept în vigoare. Expertiza la intervenții: art. 285 alin. (2), extins la
  lucrări inginerești prin art. 327 alin. (2).
- Verificarea de proiect are 4 niveluri NVP1–NVP4 legate de CC1–CC4
  (art. 440–444). CC1 nu se mai verifică. NVP4: calcul paralel, abatere max 5%.
- Monumente istorice: expert și verificator cu atestare suplimentară MC
  (art. 436 alin. (2), art. 440 alin. (5)); avizul MC 15 zile la lucrări
  inginerești de interes local/județean (art. 316 alin. (3)).
- Termene: CU lucrări inginerești 15 zile lucrătoare (art. 258), AC 30 zile
  (art. 273), 15 zile la infrastructură de transport (art. 334).
- **NP 24-2022** (parcaje), Ordinul MDLPA nr. 172/2023, M. Of. nr. 110 bis din 08.02.2023,
  în vigoare 10.03.2023. A încetat NP 24-1997 și prevederile tehnice din P 132-93 despre
  parcajele de autoturisme. Loc autoturism min. 2,50 m lățime (tabel 6.1); vehicule grele
  pct. 6.3 / tabel 6.5. Text oficial: PDF pe mdlpa.ro (curl eșuează din container, Firecrawl merge).
- STAS 3221-86 (citit integral, încărcat de Mario dec. 2026): clase E, I, II (pct. 3.1, tab. 3):
  E = A30 + V80, I = A13 + S60, II = A10 + S40. SR EN 1991-2/NB:2006 (citit pag. 1–8, poduri
  de șosea și pasarele): α = 1,0 „dacă nu se menționează altfel” (4.3.2(3)), alte valori doar
  cu studii de trafic. Valorile LM1–LM4 sunt în standardul de bază, pe care nu-l avem.
  Normativele încărcate de Mario în conversație se citesc din /root/.claude/uploads/.
- NP 051-2012: Ordinul MDRAP nr. 189/2013, M. Of. nr. 121 bis din 05.03.2013. Parcare: 4% din
  locuri, min. 2, sub 50 m de intrare, loc 3,70 x 5,40 (2,50 + bandă 1,20) (IV.6). Rampe: trotuar max
  5% long. / 2% transv. (IV.2.3), trotuar-carosabil 8% rec., max 15%, max 20 cm (IV.3.1), clădire
  5–8% peste 20 cm, 10 m la 5% / 6 m la 8%, podest 1,50 (V.5.2–V.5.3).
- NP 124:2010 nu se aplică pământului armat (pct. I.3, trimite la GP 093-2006). Ziduri: lunecare,
  răsturnare, capacitate portantă, stabilitate generală (VI.2.2–VI.2.6).
- Pasarele: SR EN 1990/A1:2006, A2.4.3.2 (0,7 / 0,2 / 0,4 m/s²; 5 Hz / 2,5 Hz). Anexa națională
  SR EN 1990/NA:2006 e doar pentru clădiri; pentru poduri există SR EN 1990/A1/NA:2009 (nu o avem).
- PD 177-2001 (Ordinul dir. gen. AND nr. 9/17.01.2001; citit pag. 1–6, cap. 1–4): osie standard
  115 kN (57,5 kN roți duble, 0,625 MPa), pământ P1–P5, regim hidrologic 1/2a/2b, Ep tabel 2,
  îngheț-dezgheț STAS 1709/2. Domeniu: drumuri și străzi clase I–III (platformele nu sunt listate).
  Rigid: NP 081. NP 116-2004 = doar străzi (art. 2).
- Semnalistică și calmarea traficului: CATUC art. 299 alin. (2) lit. b) pct. 7 (fără AC și fără
  notificare: treceri supraînălțate, semnalistică, marcaje, cu avizul Comisiei de circulație, acordul
  brigăzii rutiere și al administratorului, înainte); art. 300 lit. d) (aviz de amplasare); OUG 195/2002
  art. 30 alin. (4), art. 33 alin. (1) (avizul poliției rutiere).
- AND 600-2010 (Decizia CNADNR 898/11.11.2010): minigirație raza interioară 3–6 m, trafic greu max 10%
  (tab. 22); giratoriu 6–20 m, Re 11,50, cale inelară 5,50 (tab. 23); insule 2,00 m (tab. 24). Există și o
  „Revizuire 2” în folderul lui Mario, necitită.
- Ziduri: CATUC art. 289 alin. (2) lit. b) expertiză geotehnică la ziduri peste 3 m, săpături peste 6 m
  sau pante cu potențial de alunecare; art. 299 alin. (2) lit. b) pct. 4 ziduri în interiorul proprietății.
  NP 124: greutate din beton până la 6 m; cornier H/24 (min 25 cm), talpă H/3–H/2 (fig. VI.1); piloți cu
  interdistanțe în consolă sub 5 m, rezemat 4–20 m (tab. VII-2, VII-3), nu sub apa subterană.
- Norme noi (verificate 01.01.2027): RTC 16-2026 și RTC 17-2026 (Ordinul MDLPA 1092/2026, M. Of. 843/06.10.2026, în vigoare la 30 de zile;
  înlocuiesc C 29-1985, C 168-1980, C 169-1988 ș.a.; exceptări la art. 3). P 130-2025 (Ordinul 770/2025, M. Of. 568/19.06.2025).
  P 100-1/2025 (Ordinul 1539/2026, M. Of. 1042 bis/21.12.2026): doar clădiri, obligatoriu după 24 de luni. Ordinul 1668/2023: accese și
  amplasări la drumuri de interes național. AND 616-2022 marcaje, AND 620-2024 gol tehnologic, AND 514-2022, AND 523-2022, ghid 2+1 (M. Of. 482/2024).
  Ordinul 1296/2017 modificat prin 26/2020, 213/2022, 612/2026. SR EN 1991-2:2024 coexistă cu ediția 2004 până la 30.03.2028 (catalog ASRO);
  SR EN 1992-1-1:2024 are NA:2025. Reglementările tehnice sunt obligatorii: CATUC art. 377 alin. (3).
- STAS 3221-86 anulat 31.07.2018. Pentru poduri existente se aplică
  Metodologia din 20.09.2022 (M. Of. nr. 988 bis): convoaie vechi clasa E +
  verificare după Eurocoduri.

## Convenții în date

- `beneficiarPrin` pe un proiect = contractul nu a fost direct cu beneficiarul
  final. Se afișează „Beneficiar final" plus veriga. Folosit la DN7, Pasaj A0,
  Gurasada.
- Imagini: maximum 1600px lățime, variantă de 800px în `sm/` pentru `srcset`.
  Cardurile din portofoliu folosesc varianta de 640px din `card/` (webp): după o
  copertă sau planșă nouă rulează `node scripts/card-images.mjs`. În carusel, pozele
  2, 3... se descarcă doar la interacțiune (`CardSlides.astro`).
  Nu pune planșe CAD ca thumbnail, sunt ilizibile la dimensiunea cardului.

## Vizibilitate în asistenții AI

- `public/robots.txt` are `Content-Signal: search=yes, ai-input=yes, ai-train=no`
  (nu depindem de blocul Cloudflare, care nu-l mai include). Permite explicit boții AI de căutare (OAI-SearchBot,
  ChatGPT-User, PerplexityBot, Claude-SearchBot etc.).
- Datele structurate: AboutPage (Despre), ContactPage, CollectionPage cu ItemList
  (Portofoliu), FAQPage pe servicii, BlogPosting pe articole. Întrebările frecvente
  din `services.ts` apar și în `/llms.txt`.
- `public/_headers` (Cloudflare Pages) pune pe `/` și `/en/` antetul
  `Link: </llms.txt>; rel="describedby"` (RFC 8288), cerut de verificatorul
  isitagentready.com. Nu declarăm api-catalog: nu avem API public.
- **Agenți AI (isitagentready.com).** Implementate doar cele reale: antetul `Link`,
  WebMCP (`src/components/AgentTools.astro`: list_services, search_projects,
  get_contact, open_page; doar citire și navigare; date din `/agents/projects.json`)
  și skill-ul `public/.well-known/agent-skills/me-design-request-quote/SKILL.md`,
  cu `index.json` generat la build de `scripts/agent-skills.mjs` (amprenta SHA-256).
  NU publicăm api-catalog, OAuth/OIDC, A2A, MCP server card, DNS-AID sau ACP:
  ar descrie servicii care nu există (fără API, fără autentificare, fără magazin).
- **Markdown for Agents** (fără plan Pro): la build, `scripts/markdown-pages.mjs`
  scrie `index.md` lângă fiecare `index.html` (fără header/footer/scripturi);
  `functions/_middleware.js` îl servește la `Accept: text/markdown` (noindex, Vary: Accept).
  `public/_routes.json` scoate imaginile, fonturile, scripturile, .txt/.xml din funcții.
  Testat local cu `wrangler pages dev dist`.
- Întrebările frecvente de pe prima pagină și de pe Contact vin din `src/data/faq.ts`
  (componenta `FaqSection.astro`, schema cu `faqLd`).
- Prima pagină are „Întrebări frecvente” vizibile (aceleași texte în FAQPage) și
  „Publicat / Actualizat”: data de actualizare vine din git log
  (`src/utils/pageDates.ts`); pe Cloudflare istoricul e adus de `scripts/git-history.mjs`.
  Fără istoric, pagina nu afișează data, nu una falsă.
- `src/pages/llms.txt.ts` generează `/llms.txt` la fiecare build din servicii,
  proiecte și articolele publicate. Nu se editează de mână.
- Cloudflare (verificat nov. 2026): AI Crawler and Agent access policies = Search
  Allow, Training Disallow, Agents Allow; Bot Fight Mode pornit (protejează formularul).
  PerplexityBot primește 403 din cauza Bot Fight Mode (probabil nu e bot verificat);
  Perplexity-User trece. Decizie: rămâne așa.
- Cloudflare adaugă peste robots.txt un bloc „Cloudflare Managed content” care
  blochează boții de training și poate da 403 boților AI. Se controlează din
  dashboard (AI Crawl Control / Bots), nu din repo.

## Culori și prima pagină

- Varianta C, aleasă de Mario (nov. 2026): grafit (`brand-*`, #121417 etc.) și
  galben de marcaj (`accent-500` #f2c12e). `accent-600/700` sunt auriu închis,
  pentru text pe fundal deschis; pe butoanele galbene textul e închis (`text-brand-800`).
- Fundalul primei pagini: `public/img/hero-noapte.webp` (drum noaptea, din dronă),
  cu zoom lent (CSS). Bara de sus e albă cu text închis la derulare și
  transparentă cu text alb peste fundalul închis (`Header.astro`).
- Fundalul paginilor (varianta 3): `bg-page` #eef0f3 și `bg-page-alt` #e5e8ec în
  loc de alb/gri; cardurile rămân albe. Antetul paginilor interioare: clasa
  `page-hero` (grafit cu lumină galbenă difuză), definită în `Layout.astro`.
- Cifrele de pe prima pagină: pastilă translucidă (2018 / 200+), fără casete.
- Titlul de îndemn: „Ai nevoie de proiectare?” (nu „proiect de infrastructură”).
- Pagina /proba e doar pentru previzualizări (noindex, fără sitemap).

## SEO tehnic

- Audit dec. 2026: Lighthouse mobil 95 performanță, 100 accesibilitate; SEO 92 doar pentru că
  verificatorul nu cunoaște `Content-Signal` din robots.txt (decizie: rămâne).
- `integrations/rehype-imagini.mjs`: dimensiuni și încărcare leneșă la imaginile din articole; schițele
  se derulează lateral pe telefon. Articolele recomandate se aleg după cuvinte comune, nu după dată.
- `public/_headers`: HSTS (fără subdomenii), cache lung pentru `_astro`, 7 zile pentru `/img`. O imagine
  înlocuită sub același nume se vede la vizitatorii vechi după cel mult 7 zile; mai bine nume nou.

- Linkurile interne primesc „/” final la build (`integrations/trailing-slash.mjs`),
  ca să nu treacă prin redirecționarea 308 a Cloudflare. URL-urile din schema
  JSON-LD se scriu tot cu „/” final.
- Proiectele au `seoTitle` (max ~52 caractere) în RO și EN; titlul lung rămâne
  în pagină. Titlurile care depășesc 65 de caractere cu sufix pierd „| ME Design”.
- Autorul: ing. Mario Popa, inginer CFDP, „peste 10 ani de experiență” (cerința lui;
  nu se mai menționează anul absolvirii; fără alte atestări declarate deocamdată). Apare pe „Despre” (#mario-popa), ca autor al articolelor
  și ca Person în schema globală. Nu adăuga atestări sau ani de experiență nedeclarați.
- Schema globală (WebSite, Organization, Person, ProfessionalService) e construită în
  `Layout.astro` din `services.ts`. `sameAs` al firmei e gol până primim profilurile firmei; Person are LinkedIn-ul lui Mario (LinkedIn răspunde 999 la curl, e normal).
- Sitemap cu `<lastmod>` pentru articole (din `astro.config.mjs`).
- IndexNow: `.github/workflows/indexnow.yml` anunță Bing la fiecare push în
  branch-ul de producție; cheia e fișierul din `public/<cheie>.txt`.

- Search Console (export 24.12.2026): 111 clicuri / 28 zile (+63%), poziție medie circa 7. Căutări cu afișări și puține
  clicuri: SF/DALI, clasa de consecințe, podețe, drum comunal, gabioane, as-built, lățime drum servitute.

## Bara cu logouri

`src/components/LogoMarquee.astro` pe „Despre noi” (variant dark) și pe „Portofoliu”
(variant light, sub „Beneficiarii proiectelor noastre”), denumiri oficiale complete în
`src/data/clienti.ts`. Fiecare colaborator are folderul `poze/logouri/<id>/`:
fișierul urcat de Mario are prioritate, altfel `_site-oficial.png` (luat de pe
site-ul oficial sau Commons; stemele sunt simboluri oficiale, art. 9 din Legea
8/1996). Folder gol = apare numele pe card. Lipsesc: Perșinari, Romcargo Maritim, Compania de Apă Oradea, Scobinți, CNI (cni.ro
dă 403 din afara României), Savoy Grup Energy, Holtex Grup Invest, Fisker Copiers
(antreprenori, fără site public; denumiri verificate în registru, nov. 2026).
Terminalul PL6 Constanța e pentru Romcargo Maritim S.A. (nu APM Constanța). Fetești: stema de pe Commons (Free Art License); Hidroelectrica:
logoul trimis de Mario.
Logoul CNAIR e emblema de pe andnet.ro (domeniul cnair.ro e al altei firme!).
„Marian Stanciu Internațional” (uzinator Gurasada) nu s-a confirmat în registre.

## Configurare externă

- `WEB3FORMS_KEY` în Cloudflare Pages → Settings → Variables (Production).
  Formularul e testat și livrează pe office@me-design.ro.
- Google Search Console: proprietate de tip Domeniu, verificată prin DNS,
  sitemap trimis.
- Google Analytics `G-ZYECGEV54N`, încărcat o singură dată din `Layout.astro`.
- Fonturile (Plus Jakarta Sans, Inter) sunt găzduite local prin `@fontsource`
  (importate în `Layout.astro`, licențe OFL în `public/fonts/`). Nu reintroduce
  linkuri către fonts.googleapis.com / fonts.gstatic.com.
- **Consimțământ.** Google Analytics și Clarity se încarcă doar după „Accept”
  (`window.meAnalytics.load()` din `Layout.astro`, apelat din `CookieConsent.astro`).
  Harta de pe prima pagină e afișată mereu (cerința lui Mario): dalele OSM vin
  prin proxy-ul `functions/tiles/[[path]].js`, cu cache, deci vizitatorul nu
  contactează OpenStreetMap. AOS și Leaflet sunt în `public/vendor/` (fără unpkg).
  Orice serviciu terț nou trebuie legat de consimțământ și trecut în cele două politici.

## Rămas de făcut

- Google Business Profile: categorie, website, zone deservite.
- Recomandări de la beneficiari (Lugoj, Craiova, Cozieni) — cel mai mare câștig
  de conversie disponibil.
- Codul poștal al sediului, pentru schema LocalBusiness.
- Articole programate până la 09.01.2027 (09.01: standarde noi în 5 și 10 ani). Seria a doua (27.11–03.12): teren fără acces/servitute,
  ridicare topografică, documentații complementare din CU, expertiza vecinătăților,
  organizarea de șantier, recepția. Seria a treia (04.12–10.12): hale peste 1.000 mp
  (art. 406), branșamente prin drum (art. 267), faze determinante, as-built,
  regularizare pas cu pas, drumuri în ansambluri, contractul de proiectare. Seria a patra
  (11.12–14.12): parc fotovoltaic (drumuri), gardul la stradă, clasa de consecințe pentru
  investiții private, avizul de gospodărire a apelor (Legea 107/1996 art. 30, 48, 50, 53).
  15.12 dimensiuni parcare autoturisme, 16.12 parcare camioane (ambele NP 24-2022),
  17.12 convoaie STAS 3221 vs anexa națională SR EN 1991-2 (pod nou), 18.12 rampe pietonale,
  19.12 locuri de parcare pentru persoane cu handicap (ambele NP 051-2012).
  20.12 structura rutieră pentru platforme cu camioane (PD 177-2001).
  27–30.12: elemente prefabricate pe străzi existente (introducere, sens giratoriu din module,
  separatoare și refugii, stâlpișori flexibili). 04–08.01.2027: ziduri de sprijin (beton, gabioane,
  blocheți, coloane cu grindă de coronament, studiu de caz pe o situație tip, nu pe un proiect al firmei). Folderul „05 MAPA INGINERULUI” nu e oferit sesiunilor cloud
  (Remote Control listează doar „2025” și „07 CLAUDE”, ambele indisponibile).

## Surse online

`legislatie.just.ro` nu răspunde din containerul de lucru. Pentru linkuri se
folosesc paginile lege5.ro, testate cu curl înainte de publicare. Pagina
gratuită lege5 a CATUC conține textul integral în forma din Monitorul Oficial
(fără rectificări): se poate descărca și căuta local pentru verificări.
