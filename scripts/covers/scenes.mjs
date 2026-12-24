// Desenele de copertă, câte unul pe articol (slug → SVG interior, pânză 1200x630).
// Linii simple, în culorile site-ului. Fără text, în afară de cifre de cotă.
const Y = '#f2c12e', L = '#cbd5e1', M = '#64748b', W = '#ffffff';
const s = (c = L, w = 3) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

export const scenes = {
  'lucrari-fara-proiect-fara-autorizatie-riscuri': {
    alt: 'Ilustrație: plan de execuție cu soluția bifată, alături de o platformă turnată fără proiect, fisurată',
    svg: `
      <rect x="170" y="150" width="380" height="300" rx="10" ${s(L)}/>
      <path d="M210 210h300M210 250h220M210 290h260M210 330h180" ${s(M, 3)}/>
      <path d="M410 370l40 40 80-90" ${s(Y, 8)}/>
      <path d="M650 430h420" ${s(L, 4)}/>
      <path d="M680 430l30-70h300l30 70" ${s(L, 3)}/>
      <path d="M760 362l25 30-15 20 30 18" ${s(Y, 4)}/>
      <path d="M900 362l-20 28 25 16" ${s(Y, 4)}/>
      <path d="M700 470h360" ${s(M, 2)}/>
      <circle cx="870" cy="250" r="55" ${s(Y, 6)}/><path d="M832 288l76-76" ${s(Y, 6)}/>`,
  },
  'acces-drum-public-aviz-administrator': {
    alt: 'Ilustrație: drum public cu un acces nou spre o proprietate, poartă și podeț sub acces',
    svg: `
      <path d="M100 420h1000M100 520h1000" ${s(L, 4)}/>
      <path d="M100 470h1000" stroke="${W}" stroke-width="3" stroke-dasharray="30 26" fill="none"/>
      <path d="M100 400h1000" ${s(M, 2)} stroke-dasharray="6 8"/>
      <path d="M500 420L540 220M740 420L700 220" ${s(Y, 5)}/>
      <path d="M140 220h400M700 220h360" ${s(L, 4)}/>
      ${[180, 240, 300, 360, 420, 480, 760, 820, 880, 940, 1000].map((x) => `<path d="M${x} 220v-50" ${s(M, 3)}/>`).join('')}
      <path d="M540 220v-90M700 220v-90" ${s(Y, 5)}/>
      <path d="M545 140l70 40M695 140l-70 40" ${s(Y, 3)}/>
      <circle cx="620" cy="405" r="16" ${s(Y, 5)}/>
      <path d="M900 420v-120" ${s(L, 4)}/><path d="M870 300l30-50 30 50z" ${s(Y, 5)}/>`,
  },
  'ape-pluviale-platforme-curti-parcari': {
    alt: 'Ilustrație: platformă cu pantă, ploaie și apa colectată de o rigolă',
    svg: `
      ${[220, 330, 440, 550, 660, 770, 880, 990].map((x, i) => `<path d="M${x} ${120 + (i % 3) * 25}l-18 40" ${s(L, 3)}/>`).join('')}
      <path d="M150 380L950 330" ${s(L, 6)}/>
      <path d="M950 330h40v30h-40" ${s(Y, 5)}/>
      <path d="M300 345l-90 6M600 326l-90 6M880 309l-90 6" ${s(Y, 4)}/>
      <path d="M990 345c40 0 60 30 60 80" ${s(Y, 4)} stroke-dasharray="10 10"/>
      <path d="M150 380v60h800v-110" ${s(M, 2)}/>`,
  },
  'sistematizare-verticala-ce-este': {
    alt: 'Ilustrație: secțiune prin teren cu stradă, platformă în pantă și clădire, cu cote',
    svg: `
      <path d="M100 420h240l60-40 420-30h220" ${s(L, 6)}/>
      <path d="M100 450c200-10 400-80 700-120s250-20 300-20" ${s(M, 3)} stroke-dasharray="12 10"/>
      <rect x="840" y="220" width="200" height="130" ${s(L, 4)}/><path d="M830 220l110-60 110 60" ${s(L, 4)}/>
      <path d="M800 338v24M788 338h24M788 362h24" ${s(Y, 4)}/>
      <path d="M760 300l-300 25" ${s(Y, 4)}/><path d="M470 314l-12 12 16 4" ${s(Y, 4)}/>
      <path d="M420 384v30" ${s(Y, 4)}/><path d="M405 414h30" ${s(Y, 4)}/>`,
  },
  'specialitatea-drumuri-proiect-arhitectura': {
    alt: 'Ilustrație: plan de situație cu clădirea arhitectului și partea de drumuri: acces, platformă, parcare',
    svg: `
      <rect x="160" y="110" width="880" height="420" rx="10" ${s(M, 3)}/>
      <rect x="560" y="170" width="380" height="200" ${s(L, 5)}/>
      <path d="M560 170l380 200M940 170l-380 200" ${s(M, 1.5)}/>
      <path d="M160 460h880" ${s(L, 4)}/>
      <path d="M300 460v-260h220v260" ${s(Y, 5)}/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${320 + i * 50} 230v80" ${s(Y, 3)}/>`).join('')}
      <path d="M520 400h420" ${s(Y, 5)}/>`,
  },
  'optimizare-reproiectare-proiect-existent': {
    alt: 'Ilustrație: planșă de proiect cu revizii marcate și o soluție înlocuită',
    svg: `
      <rect x="200" y="120" width="560" height="400" rx="10" ${s(L, 4)}/>
      <path d="M250 200h300M250 250h420M250 300h360M250 350h260M250 400h380" ${s(M, 3)}/>
      <path d="M240 290c80-30 300-30 400 0" ${s(Y, 5)}/>
      <ellipse cx="560" cy="250" rx="140" ry="40" ${s(Y, 4)}/>
      <path d="M850 160l-160 260-10 50 40-30 160-260z" ${s(Y, 5)}/>
      <path d="M830 190l40 25" ${s(Y, 4)}/>
      <path d="M880 420h160M880 460h120" ${s(L, 3)}/>`,
  },
  'teren-fara-acces-drum-public-servitute': {
    alt: 'Ilustrație: plan de parcele, cu un teren fără ieșire la drum și coridorul servituții de trecere',
    svg: `
      <path d="M120 470h960M120 540h960" ${s(L, 5)}/>
      <path d="M200 470V140h250v330M450 470V140h300v330M750 470V140h260v330" ${s(M, 3)}/>
      <path d="M200 300h810" ${s(M, 3)}/>
      <rect x="460" y="150" width="280" height="140" ${s(Y, 5)}/>
      <path d="M560 290v180M640 290v180" ${s(Y, 4)} stroke-dasharray="14 10"/>
      <path d="M600 450v-120" ${s(Y, 4)}/><path d="M585 345l15-20 15 20" ${s(Y, 4)}/>`,
  },
  'ridicare-topografica-ce-trebuie-sa-contina': {
    alt: 'Ilustrație: stație totală pe trepied și curbe de nivel ale terenului',
    svg: `
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M120 ${360 + i * 40}c200 -${40 - i * 6} 420 ${30 - i * 4} 620 -${20 - i * 2}s260 ${30 - i * 3} 340 -${10 + i * 2}" ${s(i % 2 ? M : L, 3)}/>`).join('')}
      <path d="M760 320l-60 220M760 320l0 220M760 320l60 220" ${s(L, 4)}/>
      <rect x="725" y="240" width="70" height="80" rx="8" ${s(Y, 5)}/>
      <circle cx="760" cy="270" r="14" ${s(Y, 4)}/>
      <path d="M795 270h120" ${s(Y, 3)} stroke-dasharray="10 10"/>
      <path d="M930 200v120M915 200h30" ${s(L, 4)}/>`,
  },
  'certificat-urbanism-documentatii-complementare': {
    alt: 'Ilustrație: certificat de urbanism cu ștampilă și lista documentelor bifate',
    svg: `
      <rect x="300" y="140" width="380" height="400" rx="10" ${s(M, 3)}/>
      <rect x="260" y="110" width="380" height="400" rx="10" fill="#121417" ${s(L, 4)}/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M300 ${190 + i * 60}l14 14 26-30" ${s(Y, 5)}/><path d="M360 ${190 + i * 60}h220" ${s(M, 3)}/>`).join('')}
      <circle cx="820" cy="320" r="90" ${s(Y, 5)}/><circle cx="820" cy="320" r="62" ${s(Y, 3)}/>
      <path d="M790 320l22 22 40-46" ${s(Y, 5)}/>`,
  },
  'constructie-langa-vecin-expertiza-vecinatati': {
    alt: 'Ilustrație: săpătură sprijinită la limita proprietății, lângă fundația unei clădiri vecine',
    svg: `
      <path d="M100 330h480v140h340V330h180" ${s(L, 5)}/>
      <rect x="200" y="170" width="300" height="160" ${s(L, 4)}/><path d="M190 170l160-70 160 70" ${s(L, 4)}/>
      <rect x="200" y="330" width="300" height="40" ${s(M, 3)}/>
      <path d="M560 300v200" ${s(Y, 8)}/>
      <path d="M500 370l60 100V370z" fill="${Y}" fill-opacity="0.18" ${s(Y, 3)} stroke-dasharray="10 8"/>
      <path d="M540 120v380" ${s(M, 2)} stroke-dasharray="12 10"/>`,
  },
  'organizare-de-santier-ce-contine': {
    alt: 'Ilustrație: șantier cu împrejmuire, poartă, rampă de spălare și macara',
    svg: `
      <path d="M120 470h960" ${s(L, 4)}/>
      <path d="M160 470V330M1040 470V330M160 330h340M700 330h340" ${s(M, 3)}/>
      ${[200, 240, 280, 320, 360, 400, 440, 480, 740, 780, 820, 860, 900, 940, 980, 1020].map((x) => `<path d="M${x} 470V330" ${s(M, 2)}/>`).join('')}
      <rect x="520" y="440" width="160" height="30" ${s(Y, 4)}/>
      <path d="M540 430c10-14 20-14 30 0M600 430c10-14 20-14 30 0" ${s(Y, 3)}/>
      <path d="M820 330V110h20v220M840 130h200M840 130l-60 0M1000 130v90" ${s(L, 4)}/>
      <rect x="985" y="220" width="30" height="24" ${s(Y, 3)}/>`,
  },
  'receptia-la-terminarea-lucrarilor': {
    alt: 'Ilustrație: platformă și clădire finalizate, cu procesul-verbal de recepție semnat',
    svg: `
      <path d="M120 450h620" ${s(L, 5)}/>
      <rect x="380" y="250" width="300" height="200" ${s(L, 4)}/><path d="M370 250l160-80 160 80" ${s(L, 4)}/>
      <path d="M140 430h220" ${s(M, 3)}/>
      <rect x="780" y="140" width="280" height="360" rx="12" ${s(Y, 4)}/>
      <rect x="870" y="120" width="100" height="40" rx="8" ${s(Y, 4)}/>
      ${[0, 1, 2].map((i) => `<path d="M820 ${220 + i * 60}h200" ${s(M, 3)}/>`).join('')}
      <path d="M840 430c30-40 50 20 80-10s40-20 60 0" ${s(Y, 4)}/>`,
  },

  'hale-peste-1000-mp-2027-acoperis-verde-parcare': {
    alt: 'Ilustrație: hală cu acoperiș verde și parcare cu arbori și copertine fotovoltaice',
    svg: `
      <rect x="160" y="230" width="460" height="200" ${s(L, 4)}/>
      <path d="M160 230h460" ${s(Y, 10)}/>
      ${[200, 260, 320, 380, 440, 500, 560].map((x) => `<path d="M${x} 222c8-22 16-22 24 0" ${s(Y, 3)}/>`).join('')}
      <rect x="250" y="330" width="90" height="100" ${s(M, 3)}/>
      <path d="M120 430h980" ${s(L, 4)}/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${680 + i * 100} 430v-60" ${s(W, 2)}/>`).join('')}
      <path d="M660 300h360" ${s(Y, 5)}/><path d="M700 300v130M980 300v130" ${s(M, 3)}/>
      ${[690, 760, 830, 900, 970].map((x) => `<path d="M${x} 290l20-30" ${s(Y, 3)}/>`).join('')}
      <circle cx="1060" cy="360" r="34" ${s(Y, 4)}/><path d="M1060 394v36" ${s(L, 4)}/>`,
  },
  'bransamente-traversare-drum-acord-administrator': {
    alt: 'Ilustrație: secțiune prin drum cu un branșament trecut pe sub carosabil până la clădire',
    svg: `
      <path d="M120 300h300M780 300h300" ${s(L, 4)}/>
      <path d="M420 300h360" ${s(L, 8)}/>
      <path d="M560 300h40M650 300h40" stroke="${W}" stroke-width="3" fill="none"/>
      <path d="M120 300v200h960V300" ${s(M, 2)}/>
      <circle cx="220" cy="420" r="26" ${s(L, 4)}/>
      <path d="M246 420h560l60-60v-60" ${s(Y, 6)}/>
      <rect x="840" y="160" width="200" height="140" ${s(L, 4)}/><path d="M830 160l110-60 110 60" ${s(L, 4)}/>
      <rect x="196" y="270" width="48" height="30" ${s(Y, 3)}/>`,
  },
  'faze-determinante-santier-cine-semneaza': {
    alt: 'Ilustrație: straturi ale unei platforme înainte de acoperire și un proces-verbal semnat',
    svg: `
      <path d="M120 470h600" ${s(L, 4)}/>
      <rect x="160" y="400" width="520" height="70" ${s(M, 3)}/>
      <rect x="160" y="350" width="520" height="50" ${s(L, 3)}/>
      <rect x="160" y="320" width="380" height="30" ${s(Y, 4)}/>
      <path d="M560 300l60-40" ${s(Y, 4)}/><path d="M612 250l20 4-8 18" ${s(Y, 4)}/>
      <rect x="800" y="150" width="260" height="340" rx="12" ${s(Y, 4)}/>
      ${[0, 1, 2].map((i) => `<path d="M840 ${210 + i * 50}h180" ${s(M, 3)}/>`).join('')}
      ${[0, 1, 2].map((i) => `<path d="M840 ${380 + i * 30}c20-14 30 8 50-4" ${s(i === 2 ? Y : L, 3)}/>`).join('')}`,
  },
  'proiect-real-executat-as-built': {
    alt: 'Ilustrație: planșa proiectului tehnic suprapusă cu cotele măsurate după execuție',
    svg: `
      <rect x="180" y="120" width="560" height="380" rx="10" ${s(M, 3)}/>
      <path d="M220 400L460 360l220-20" ${s(M, 4)} stroke-dasharray="14 10"/>
      <path d="M220 410L460 375l220-30" ${s(Y, 5)}/>
      ${[[300, 398], [460, 375], [620, 352]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${Y}"/>`).join('')}
      <path d="M230 200h200M230 240h150" ${s(L, 3)}/>
      <path d="M840 360l-50 140M840 360v140M840 360l50 140" ${s(L, 4)}/>
      <rect x="810" y="300" width="60" height="60" rx="8" ${s(Y, 4)}/>`,
  },
  'autorizatia-de-regularizare-pas-cu-pas': {
    alt: 'Ilustrație: platformă existentă, dosar cu pașii de regularizare și un calendar',
    svg: `
      <path d="M120 450h520" ${s(L, 5)}/>
      <path d="M160 450l30-60h360l30 60" ${s(L, 3)}/>
      <rect x="700" y="130" width="300" height="360" rx="12" ${s(L, 4)}/>
      ${[0, 1, 2, 3, 4].map((i) => `<circle cx="745" cy="${190 + i * 60}" r="14" ${s(Y, 4)}/><path d="M775 ${190 + i * 60}h180" ${s(M, 3)}/>`).join('')}
      <path d="M745 204v32M745 264v32M745 324v32M745 384v32" ${s(Y, 2)}/>
      <rect x="250" y="140" width="220" height="190" rx="10" ${s(Y, 4)}/>
      <path d="M250 190h220M300 120v40M420 120v40" ${s(Y, 4)}/>
      <path d="M330 250l30 30 50-60" ${s(L, 5)}/>`,
  },
  'drumuri-ansamblu-locuinte-privat-sau-public': {
    alt: 'Ilustrație: plan al unui ansamblu de case cu drumul privat legat de strada publică',
    svg: `
      <path d="M120 520h960" ${s(L, 6)}/>
      <path d="M560 520V200h80v320" ${s(Y, 5)}/>
      <circle cx="600" cy="170" r="60" ${s(Y, 5)}/>
      ${[[300, 230], [300, 360], [780, 230], [780, 360]].map(([x, y]) => `<rect x="${x}" y="${y}" width="130" height="90" ${s(L, 4)}/><path d="M${x + 130} ${y + 45}h${x < 600 ? 130 : -0}" ${s(M, 2)}/>`).join('')}
      <path d="M430 275h130M430 405h130M640 275h140M640 405h140" ${s(M, 3)} stroke-dasharray="10 8"/>
      <path d="M600 300v160" ${s(W, 2)} stroke-dasharray="18 14"/>`,
  },
  'contract-de-proiectare-ce-sa-cuprinda': {
    alt: 'Ilustrație: contract de proiectare cu lista de clauze bifate și semnătura',
    svg: `
      <rect x="380" y="100" width="440" height="440" rx="12" ${s(L, 4)}/>
      <path d="M430 160h260" ${s(L, 5)}/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M430 ${220 + i * 45}l12 12 22-26" ${s(Y, 4)}/><path d="M480 ${220 + i * 45}h280" ${s(M, 3)}/>`).join('')}
      <path d="M600 500c30-40 50 20 80-10s40-20 60 0" ${s(Y, 4)}/>
      <path d="M900 200l-120 200-8 40 32-24 120-200z" ${s(Y, 4)}/>`,
  },
  'drum-comunal-judetean-national-diferente': {
    alt: 'Ilustrație: trei drumuri de lățimi diferite, marcate DN, DJ și DC',
    svg: `
      <path d="M60 520h1080" ${s(M, 3)}/>
      <path d="M100.0 520L212.2 230M440.0 520L327.8 230" ${s(L, 5)}/><path d="M270 520V230" stroke="${W}" stroke-width="5" stroke-dasharray="34 24" fill="none"/><rect x="208" y="118" width="124" height="70" rx="10" ${s(L, 5)}/><text x="270" y="168" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="700" fill="#ffffff">DN</text>
      <path d="M525.0 520L607.5 230M775.0 520L692.5 230" ${s(L, 5)}/><path d="M650 520V230" stroke="${W}" stroke-width="5" stroke-dasharray="34 24" fill="none"/><rect x="588" y="118" width="124" height="70" rx="10" ${s(L, 5)}/><text x="650" y="168" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="700" fill="#ffffff">DJ</text>
      <path d="M875.0 520L931.1 230M1045.0 520L988.9 230" ${s(L, 5)}/><rect x="898" y="118" width="124" height="70" rx="10" ${s(Y, 5)}/><text x="960" y="168" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="700" fill="#ffffff">DC</text>
`,
  },
  'gard-la-strada-imprejmuire-autorizatie': {
    alt: 'Ilustrație: gard la stradă cu poartă, limita proprietății și marginea drumului public',
    svg: `
      <path d="M80 470h1040M80 560h1040" ${s(L, 4)}/>
      <path d="M80 515h1040" stroke="${W}" stroke-width="3" stroke-dasharray="30 26" fill="none"/>
      <path d="M80 400h1040" ${s(Y, 3)} stroke-dasharray="14 10"/>
      <path d="M120 380h360M720 380h360M120 250h360M720 250h360" ${s(L, 4)}/>
      ${[120, 180, 240, 300, 360, 420, 480, 720, 780, 840, 900, 960, 1020, 1080].map((x) => `<path d="M${x} 390v-160" ${s(L, 4)}/>`).join('')}
      <path d="M480 390v-190M720 390v-190" ${s(Y, 6)}/>
      <path d="M490 380h220v-150h-220z" ${s(M, 3)}/><path d="M490 380l220-150M490 230l220 150" ${s(M, 2)}/>
`,
  },
  'clasa-de-consecinte-investitie-privata-hala-platforma': {
    alt: 'Ilustrație: hală, platformă și drum de acces, cu trei trepte crescătoare de consecințe',
    svg: `
      <path d="M100 480h1000" ${s(L, 4)}/>
      <rect x="160" y="300" width="380" height="180" ${s(L, 5)}/><path d="M150 300l200-70 200 70" ${s(L, 5)}/>
      <path d="M230 480v-90h90v90" ${s(M, 3)}/>
      <path d="M540 480h240" ${s(M, 3)}/>
      <path d="M560 450h200" ${s(M, 2)} stroke-dasharray="12 10"/>
      <rect x="820" y="380" width="70" height="100" ${s(Y, 5)}/>
      <rect x="910" y="300" width="70" height="180" ${s(Y, 5)}/>
      <rect x="1000" y="200" width="70" height="280" ${s(L, 4)} stroke-dasharray="10 8"/>`,
  },
  'aviz-gospodarire-ape-platforma-curs-de-apa': {
    alt: 'Ilustrație: platformă lângă un curs de apă, cu descărcarea apei pluviale în albie',
    svg: `
      <path d="M100 320h520l40 20" ${s(L, 6)}/>
      <path d="M100 320v80h560" ${s(M, 2)}/>
      ${[180, 300, 420, 540, 760, 900, 1020].map((x, i) => `<path d="M${x} ${150 + (i % 3) * 30}l-18 40" ${s(L, 3)}/>`).join('')}
      <path d="M660 340c40 60 60 120 120 140h180c60-20 80-80 120-140" ${s(L, 5)}/>
      <path d="M740 450c50 14 100 14 150 0s80-14 120 0M790 472c40 8 80 8 120 0" ${s(Y, 4)}/>
      <path d="M560 330c40 0 70 30 90 70" ${s(Y, 4)} stroke-dasharray="10 10"/>
      <path d="M640 380l12 22 18-14" ${s(Y, 4)}/>
      <path d="M1080 340l60-20" ${s(L, 6)}/>`,
  },
  'dimensiuni-loc-parcare-alei-np-24-2022': {
    alt: 'Ilustrație: parcare la 90 de grade văzută de sus, cu locuri marcate, alee și cote',
    svg: `
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${260 + i * 110} 110v170M${260 + i * 110} 360v170" ${s(L, 4)}/>`).join('')}
      <path d="M260 110h660M260 530h660" ${s(L, 4)}/>
      <path d="M180 320h840" ${s(W, 2)} stroke-dasharray="18 14"/>
      <path d="M150 290h900M150 350h900" ${s(M, 2)}/>
      <rect x="485" y="140" width="60" height="110" rx="10" ${s(Y, 4)}/>
      <path d="M260 90h110M260 80v20M370 80v20" ${s(Y, 4)}/>
      <path d="M960 110v170M950 110h20M950 280h20" ${s(Y, 4)}/>`,
  },
  'parcare-camioane-autobuze-dimensiuni-np-24-2022': {
    alt: 'Ilustrație: platformă cu camioane articulate parcate oblic și traiectoria de viraj',
    svg: `
      <rect x="120" y="100" width="960" height="440" rx="10" ${s(M, 3)}/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${300 + i * 150} 120l-120 140" ${s(L, 4)}/>`).join('')}
      ${[0, 1, 2].map((i) => `<rect x="0" y="0" width="34" height="150" rx="4" transform="translate(${330 + i * 150} 118) rotate(40)" ${s(L, 3)}/>`).join('')}
      <path d="M180 470h560c140 0 200-60 200-200V180" ${s(Y, 5)} stroke-dasharray="16 12"/>
      <path d="M925 200l15-25 15 25" ${s(Y, 5)}/>
      <path d="M940 470l-80-80" ${s(Y, 3)}/><path d="M850 380h20v20" ${s(Y, 3)}/>`,
  },
  'convoaie-stas-3221-eurocod-pod-nou': {
    alt: 'Ilustrație: pod cu grindă peste o vale, cu un șir de autocamioane și săgeți de încărcare',
    svg: `
      <path d="M100 330h1000" ${s(L, 6)}/><path d="M100 360h1000" ${s(M, 3)}/>
      <path d="M300 360v170M900 360v170M260 530h80M860 530h80" ${s(L, 4)}/>
      <path d="M100 560c150-40 300-60 500-60s350 20 500 60" ${s(M, 2)} stroke-dasharray="12 10"/>
      ${[240, 520, 800].map((x) => `<rect x="${x}" y="240" width="160" height="60" rx="6" ${s(L, 3)}/><circle cx="${x + 30}" cy="315" r="14" ${s(L, 3)}/><circle cx="${x + 110}" cy="315" r="14" ${s(L, 3)}/><circle cx="${x + 140}" cy="315" r="14" ${s(L, 3)}/>`).join('')}
      ${[310, 590, 870].map((x) => `<path d="M${x} 130v80M${x - 14} 194l14 18 14-18" ${s(Y, 5)}/>`).join('')}`,
  },
  'rampe-pietonale-trotuare-pante-np-051': {
    alt: 'Ilustrație: rampă pietonală cu două tronsoane, podest intermediar și mână curentă, urcând spre o intrare',
    svg: `
      <path d="M100 500h200l300-60h150l300-60h50" ${s(L, 6)}/>
      <path d="M300 450l300-60h150l300-60" ${s(Y, 4)}/>
      <path d="M300 450v50M600 390v50M750 390v50M1050 330v50" ${s(M, 3)}/>
      <rect x="1050" y="180" width="120" height="200" ${s(L, 4)}/><path d="M1090 380v-120h40v120" ${s(M, 3)}/>
      <path d="M380 540h140M380 530v20M520 530v20" ${s(Y, 3)}/>
      <path d="M620 470h110" ${s(M, 2)} stroke-dasharray="8 8"/>`,
  },
  'locuri-parcare-persoane-cu-handicap-np-051': {
    alt: 'Ilustrație: două locuri de parcare văzute de sus, cu banda de transfer hașurată între ele și cotele locurilor',
    svg: `
      <path d="M300 130v380M500 130v380M620 130v380M820 130v380M300 130h520" ${s(L, 4)}/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M500 ${170 + i * 50}l120 -40" ${s(Y, 3)}/>`).join('')}
      <rect x="350" y="200" width="100" height="190" rx="14" ${s(M, 3)}/>
      <rect x="670" y="200" width="100" height="190" rx="14" ${s(M, 3)}/>
      <path d="M300 560h200M290 550v20M510 550v20" ${s(Y, 4)}/>
      <path d="M500 590h120M500 580v20M620 580v20" ${s(Y, 4)}/>
      <path d="M200 510h800" ${s(M, 2)}/>`,
  },
  'structura-rutiera-platforma-camioane-pd-177': {
    alt: 'Ilustrație: secțiune prin structura rutieră a unei platforme, cu straturile și o roată dublă deasupra',
    svg: `
      <path d="M120 300h960" ${s(Y, 6)}/>
      <path d="M120 340h960M120 400h960M120 470h960" ${s(L, 3)}/>
      <path d="M120 300v170M1080 300v170" ${s(M, 2)}/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<circle cx="${170 + i * 75}" cy="${370 + (i % 2) * 10}" r="6" ${s(M, 2)}/>`).join('')}
      <path d="M120 520c200 15 400-10 600 5s300 10 360 0" ${s(M, 2)} stroke-dasharray="12 10"/>
      <circle cx="560" cy="245" r="50" ${s(L, 4)}/><circle cx="640" cy="245" r="50" ${s(L, 4)}/>
      <path d="M600 120v70M584 174l16 18 16-18" ${s(Y, 5)}/>`,
  },
  'amenajari-hidrotehnice-poduri-drumuri': {
    alt: 'Ilustrație: secțiune printr-un râu cu maluri apărate și un pod deasupra nivelului de calcul',
    svg: `
      <path d="M80 300h240l110 210h340l110 -210h240" ${s(L, 4)}/><rect x="290" y="240" width="620" height="34" rx="6" ${s(Y, 5)}/><path d="M322 300l110 210M878 300l-110 210" ${s(Y, 8)}/><path d="M400 420q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0" ${s(M, 3)}/><path d="M390 350h420" ${s(M, 3)} stroke-dasharray="14 10"/>`,
  },
  'asistenta-tehnica-proiectant-santier': {
    alt: 'Ilustrație: plan de execuție și o săpătură verificată înainte de betonare',
    svg: `
      <rect x="150" y="170" width="200" height="270" rx="6" ${s(L, 4)}/><path d="M180 220h140M180 256h100M180 292h140" ${s(M, 4)}/><path d="M430 330h100l70 170h280l70 -170h130" ${s(L, 4)}/><path d="M620 478h240M640 460v36M690 460v36M740 460v36M790 460v36M840 460v36" ${s(Y, 5)}/><circle cx="740" cy="270" r="52" ${s(Y, 5)}/><path d="M714 270l18 20l36 -40" ${s(Y, 6)}/>`,
  },
  'cum-alegi-un-proiectant-infrastructura': {
    alt: 'Ilustrație: trei oferte de proiectare comparate după conținut',
    svg: `
      <rect x="200" y="180" width="200" height="270" rx="6" ${s(L, 4)}/><path d="M230 230h140M230 266h100M230 302h140" ${s(M, 4)}/><rect x="500" y="150" width="200" height="330" rx="6" ${s(Y, 4)}/><path d="M530 200h140M530 236h100M530 272h140" ${s(M, 4)}/><rect x="800" y="180" width="200" height="270" rx="6" ${s(L, 4)}/><path d="M830 230h140M830 266h100M830 302h140" ${s(M, 4)}/><path d="M560 420l28 28l56 -62" ${s(Y, 8)}/>`,
  },
  'documentatie-tehnica-cerere-finantare': {
    alt: 'Ilustrație: dosar cu piese desenate, deviz și termen limită',
    svg: `
      <path d="M220 190h150l40 40h290v270h-480z" ${s(L, 4)}/><path d="M290 310h330M290 360h260M290 410h330" ${s(M, 4)}/><circle cx="870" cy="350" r="110" ${s(Y, 6)}/><path d="M870 280v70l50 36" ${s(Y, 6)}/>`,
  },
  'documente-necesare-modernizare-drum-comunal': {
    alt: 'Ilustrație: drum comunal cu șanțuri și lista documentelor necesare',
    svg: `
      <path d="M120 520L330 180M560 520L400 180" ${s(L, 4)}/><path d="M345 520L365 180" stroke="${W}" stroke-width="5" stroke-dasharray="34 24" fill="none"/><path d="M70 520L305 180M610 520L425 180" ${s(M, 3)}/><rect x="720" y="170" width="44" height="44" rx="6" ${s(Y, 5)}/><path d="M730 192l10 12l18 -22" ${s(Y, 5)}/><path d="M800 192h260" ${s(L, 5)}/><rect x="720" y="258" width="44" height="44" rx="6" ${s(Y, 5)}/><path d="M730 280l10 12l18 -22" ${s(Y, 5)}/><path d="M800 280h200" ${s(L, 5)}/><rect x="720" y="346" width="44" height="44" rx="6" ${s(Y, 5)}/><path d="M730 368l10 12l18 -22" ${s(Y, 5)}/><path d="M800 368h260" ${s(L, 5)}/><rect x="720" y="434" width="44" height="44" rx="6" ${s(Y, 5)}/><path d="M730 456l10 12l18 -22" ${s(Y, 5)}/><path d="M800 456h200" ${s(L, 5)}/>`,
  },
  'expertiza-tehnica-pod-cand-este-obligatorie': {
    alt: 'Ilustrație: pod cu fisuri marcate și puncte de investigare',
    svg: `
      <rect x="180" y="270" width="840" height="34" rx="6" ${s(L, 4)}/><path d="M380 304v150M820 304v150M350 454h60M790 454h60M180 270h-90M1020 270h90" ${s(L, 4)}/><path d="M560 272l12 12l-10 10l14 10M690 272l-8 14l12 16M386 350l16 24l-14 26" ${s(Y, 4)}/><circle cx="572" cy="287" r="56" ${s(Y, 5)}/><path d="M612 327l60 70" ${s(Y, 8)}/><path d="M180 500q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0" ${s(M, 3)}/>`,
  },
  'expertiza-tehnica-vs-verificare-proiect': {
    alt: 'Ilustrație: pod existent examinat, alături de o planșă verificată',
    svg: `
      <rect x="110" y="300" width="420" height="28" rx="6" ${s(L, 4)}/><path d="M210 328v130M430 328v130M180 458h60M400 458h60" ${s(L, 4)}/><circle cx="330" cy="314" r="64" ${s(Y, 5)}/><path d="M376 360l56 62" ${s(Y, 8)}/><path d="M600 170v340" ${s(M, 3)} stroke-dasharray="14 10"/><rect x="740" y="160" width="260" height="330" rx="6" ${s(L, 4)}/><path d="M770 210h200M770 246h160M770 282h200" ${s(M, 4)}/><path d="M820 390l34 36l74 -82" ${s(Y, 9)}/>`,
  },
  'poduri-cale-ferata-vs-rutiere': {
    alt: 'Ilustrație: pasaj rutier peste o cale ferată electrificată',
    svg: `
      <rect x="170" y="170" width="860" height="44" rx="6" ${s(Y, 5)}/><path d="M250 214v290M950 214v290M210 504h80M910 504h80" ${s(L, 4)}/><rect x="520" y="330" width="160" height="150" rx="6" ${s(L, 4)}/><rect x="540" y="352" width="120" height="50" rx="6" ${s(M, 3)}/><path d="M530 504h140M500 520h200M555 480v24M645 480v24" ${s(L, 4)}/><path d="M570 330l30 -38l30 38M320 288h560" ${s(L, 3)}/><path d="M480 504V268h240v236" ${s(M, 3)} stroke-dasharray="14 10"/>`,
  },
  'poduri-monument-istoric-interventii': {
    alt: 'Ilustrație: pod metalic vechi, cu grindă cu zăbrele parabolică și nituri',
    svg: `
      <path d="M200 400H1000M200 400Q600 60 1000 400" ${s(Y, 6)}/><path d="M300 400V326M400 400V272M500 400V241M600 400V230M700 400V241M800 400V272M900 400V326" ${s(L, 4)}/><path d="M300 400L400 272M400 400L500 241M500 400L600 230M900 400L800 272M800 400L700 241M700 400L600 230" ${s(M, 3)}/><path d="M120 400h80v110M1080 400h-80v110" ${s(L, 4)}/><path d="M240 530q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0q20 -14 40 0t40 0" ${s(M, 3)}/><circle cx="300" cy="400" r="7" ${s(Y, 4)}/><circle cx="400" cy="400" r="7" ${s(Y, 4)}/><circle cx="500" cy="400" r="7" ${s(Y, 4)}/><circle cx="600" cy="400" r="7" ${s(Y, 4)}/><circle cx="700" cy="400" r="7" ${s(Y, 4)}/><circle cx="800" cy="400" r="7" ${s(Y, 4)}/><circle cx="900" cy="400" r="7" ${s(Y, 4)}/>`,
  },
  'proiectare-parcare-platforma-ce-decide': {
    alt: 'Ilustrație: plan de parcare cu locuri, alee și direcția de scurgere a apei',
    svg: `
      <rect x="160" y="130" width="880" height="390" rx="6" ${s(M, 3)}/><path d="M220 130v120M320 130v120M420 130v120M520 130v120M620 130v120M720 130v120M820 130v120M920 130v120M220 520v-120M320 520v-120M420 520v-120M520 520v-120M620 520v-120M720 520v-120M820 520v-120M920 520v-120" ${s(L, 4)}/><rect x="538" y="150" width="64" height="86" rx="14" ${s(Y, 5)}/><rect x="738" y="412" width="64" height="86" rx="14" ${s(L, 4)}/><path d="M260 325h620M850 305l30 20l-30 20" ${s(Y, 5)}/><rect x="930" y="300" width="56" height="50" rx="6" ${s(Y, 4)}/><path d="M944 300v50M958 300v50M972 300v50" ${s(Y, 3)}/>`,
  },
  'reabilitarea-podurilor-de-ce-conteaza-acum': {
    alt: 'Ilustrație: pod pe grinzi înainte și după reabilitare',
    svg: `
      <rect x="90" y="290" width="440" height="32" rx="6" ${s(M, 4)}/><path d="M190 322v140M430 322v140M160 462h60M400 462h60M280 292l10 12l-10 16M350 292l-8 14l12 14M192 370l14 22l-14 20" ${s(M, 4)}/><path d="M565 375h70M612 352l24 23l-24 23" ${s(Y, 6)}/><rect x="670" y="290" width="440" height="32" rx="6" ${s(Y, 5)}/><path d="M770 322v140M1010 322v140M740 462h60M980 462h60M670 290v-44h440v44M740 246v44M810 246v44M880 246v44M950 246v44M1020 246v44" ${s(L, 4)}/>`,
  },
  'stas-3221-vs-eurocod-incarcari-poduri': {
    alt: 'Ilustrație: convoi de vehicule grele pe un pod pe grinzi',
    svg: `
      <rect x="180" y="330" width="840" height="34" rx="6" ${s(L, 4)}/><path d="M380 364v150M820 364v150M350 514h60M790 514h60M180 330h-90M1020 330h90" ${s(L, 4)}/><rect x="220" y="258" width="150" height="56" rx="6" ${s(Y, 4)}/><path d="M370 314h50v-34l-18 -22h-32" ${s(Y, 4)}/><circle cx="248" cy="320" r="12" ${s(Y, 4)}/><circle cx="278" cy="320" r="12" ${s(Y, 4)}/><circle cx="340" cy="320" r="12" ${s(Y, 4)}/><circle cx="398" cy="320" r="12" ${s(Y, 4)}/><rect x="500" y="258" width="150" height="56" rx="6" ${s(Y, 4)}/><path d="M650 314h50v-34l-18 -22h-32" ${s(Y, 4)}/><circle cx="528" cy="320" r="12" ${s(Y, 4)}/><circle cx="558" cy="320" r="12" ${s(Y, 4)}/><circle cx="620" cy="320" r="12" ${s(Y, 4)}/><circle cx="678" cy="320" r="12" ${s(Y, 4)}/><rect x="780" y="258" width="150" height="56" rx="6" ${s(L, 4)}/><path d="M930 314h50v-34l-18 -22h-32" ${s(L, 4)}/><circle cx="808" cy="320" r="12" ${s(L, 4)}/><circle cx="838" cy="320" r="12" ${s(L, 4)}/><circle cx="900" cy="320" r="12" ${s(L, 4)}/><circle cx="958" cy="320" r="12" ${s(L, 4)}/><path d="M300 420v50M284 452l16 18l16 -18M580 420v50M564 452l16 18l16 -18M740 420v50M724 452l16 18l16 -18" ${s(M, 4)}/>`,
  },
};
