// Academy illustrations — original vector artwork authored for NutriQuest (see ACADEMY-ASSETS.md).
// Inline SVG: no network requests, works offline, tiny, and every label is real text in the reader's language.
// Diagrams are never mirrored for RTL; Arabic labels are centred so direction does not matter.
// Props: L = localized labels for that figure (from src/academy/{en,ar}.js).

const T = ({ x, y, size = 22, w = 700, fill = 'var(--art-ink)', anchor = 'middle', children, ...r }) => (
  <text x={x} y={y} font-size={size} font-weight={w} fill={fill} text-anchor={anchor} {...r}>{children}</text>
);

/* ---------------- shared little objects ---------------- */
const Bread = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 10 C-78 -40 -40 -62 0 -62 C40 -62 78 -40 70 10 L64 48 C62 58 54 62 46 62 L-46 62 C-54 62 -62 58 -64 48 Z" fill="#C98A3E" />
    <path d="M-58 8 C-64 -30 -34 -48 0 -48 C34 -48 64 -30 58 8 L54 42 C52 48 48 50 42 50 L-42 50 C-48 50 -52 48 -54 42 Z" fill="#F1D6A6" />
    {[[-22, -10], [12, 4], [-6, 26], [26, -22], [-30, 30]].map(([a, b]) => <ellipse cx={a} cy={b} rx="5" ry="3" fill="#D9B27A" />)}
  </g>
);
const Bowl = ({ x, y, s = 1, fill = '#F7F4EC', rim = '#7D9FB5', dots }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="34" rx="66" ry="12" fill="#000" opacity=".12" />
    <path d="M-70 -8 Q0 90 70 -8 Z" fill={rim} />
    <ellipse cx="0" cy="-8" rx="70" ry="18" fill={fill} />
    {dots && dots.map(([a, b, c]) => <circle cx={a} cy={b - 8} r="5" fill={c} />)}
  </g>
);
const Egg = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse cx="0" cy="0" rx="30" ry="38" fill="#F6E7D3" /><ellipse cx="-9" cy="-12" rx="8" ry="12" fill="#fff" opacity=".55" />
  </g>
);
const Walker = ({ x, y, s = 1, fill = '#F3C969' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={fill} stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="0" cy="-96" r="15" fill={fill} stroke="none" />
    <path d="M0 -74 L-6 -20" /><path d="M-6 -20 L-30 26" /><path d="M-6 -20 L16 24" /><path d="M-2 -64 L-30 -36" /><path d="M-2 -64 L22 -42" />
  </g>
);
const Cell = ({ x, y, r = 34, c = '#8FD3C1', n = '#3E8E7E' }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} opacity=".85" /><circle cx={x + r * .18} cy={y - r * .1} r={r * .34} fill={n} opacity=".8" /></g>
);
const Heart = ({ x, y, s = 1, c = '#E26D5A' }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 30 C-40 4 -46 -22 -26 -34 C-12 -42 0 -32 0 -22 C0 -32 12 -42 26 -34 C46 -22 40 4 0 30 Z" fill={c} />
);

/* ---------------- landing cover ---------------- */
export function AcademyCover() {
  return (
    <svg viewBox="0 0 1200 560" width="100%" aria-hidden="true" class="art">
      <defs>
        <radialGradient id="cv-bg" cx=".3" cy=".4" r=".9"><stop offset="0" stop-color="#2E5B57" /><stop offset="1" stop-color="#1B3433" /></radialGradient>
        <radialGradient id="cv-cloth" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#EDE3CF" /><stop offset="1" stop-color="#D8CAB0" /></radialGradient>
      </defs>
      <rect width="1200" height="560" fill="url(#cv-bg)" />
      {/* the table seen from above */}
      <circle cx="420" cy="290" r="250" fill="url(#cv-cloth)" />
      <circle cx="420" cy="290" r="250" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-dasharray="3 14" />
      <Bread x={330} y={210} s={1.05} />
      <Bowl x={520} y={190} s={1.05} fill="#C8742E" rim="#4F7A8C" dots={[[-30, 0, '#E39A4C'], [-10, 6, '#B85F22'], [14, -2, '#E39A4C'], [34, 4, '#B85F22'], [0, -10, '#D9853B'], [22, 10, '#E39A4C'], [-22, 10, '#B85F22']]} />
      {/* olive oil, seen from above */}
      <circle cx="560" cy="360" r="38" fill="#7E8C2C" /><circle cx="560" cy="360" r="22" fill="#B7B347" /><circle cx="552" cy="352" r="7" fill="#fff" opacity=".5" />
      {/* tomato halves + cucumber */}
      {[[300, 380], [350, 410]].map(([a, b]) => <g><circle cx={a} cy={b} r="34" fill="#D9473A" /><circle cx={a} cy={b} r="25" fill="#EF7A63" />{[0, 72, 144, 216, 288].map(d => <ellipse cx={a + 13 * Math.cos(d * Math.PI / 180)} cy={b + 13 * Math.sin(d * Math.PI / 180)} rx="5" ry="3" fill="#F9D9A6" />)}</g>)}
      {[[430, 440], [470, 448], [400, 470]].map(([a, b]) => <g><circle cx={a} cy={b} r="19" fill="#4E8A3E" /><circle cx={a} cy={b} r="15" fill="#CFE3A0" /><circle cx={a} cy={b} r="4" fill="#A9C977" /></g>)}
      {/* water glass */}
      <circle cx="430" cy="310" r="40" fill="#BFE3F0" opacity=".9" /><circle cx="430" cy="310" r="30" fill="#E5F6FB" /><circle cx="420" cy="300" r="8" fill="#fff" />
      {/* flow from the table into the body's cells */}
      <path d="M640 250 C 740 200, 800 330, 900 260 S 1060 200, 1130 250" fill="none" stroke="#F3C969" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round" />
      <path d="M640 330 C 760 360, 820 420, 940 380 S 1080 340, 1150 400" fill="none" stroke="#8FD3C1" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round" />
      <Cell x={860} y={170} r={42} /><Cell x={990} y={300} r={56} c="#F3C969" n="#B7862A" /><Cell x={1110} y={150} r={30} c="#E8A39A" n="#B4554A" /><Cell x={1080} y={460} r={40} />
      {/* a small molecule */}
      <g stroke="#EDE3CF" stroke-width="4" fill="#1B3433" opacity=".9"><path d="M790 450 L830 430 L870 450 L870 490 L830 510 L790 490 Z" fill="none" /><circle cx="790" cy="450" r="9" /><circle cx="870" cy="450" r="9" /><circle cx="830" cy="510" r="9" /></g>
    </svg>
  );
}

/* ---------------- energy ---------------- */
export function EnergyHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <defs>
        <linearGradient id="en-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16213E" /><stop offset=".7" stop-color="#2A3A66" /><stop offset="1" stop-color="#3B4A78" /></linearGradient>
        <radialGradient id="en-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE1A1" /><stop offset=".45" stop-color="#F3B640" /><stop offset="1" stop-color="#F3B640" stop-opacity="0" /></radialGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#en-sky)" />
      <circle cx="880" cy="250" r="230" fill="url(#en-sun)" opacity=".9" />
      <circle cx="880" cy="250" r="70" fill="#FFE1A1" />
      {/* heartbeat across the morning */}
      <polyline points="0,330 300,330 340,330 370,270 400,400 430,300 455,330 760,330 790,290 815,360 840,330 1200,330" fill="none" stroke="#F3C969" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" opacity=".95" />
      <Walker x={1040} y={470} s={1.1} fill="#F3C969" />
      {/* table edge with breakfast */}
      <path d="M0 520 L1200 500 L1200 675 L0 675 Z" fill="#8A5A3B" /><path d="M0 520 L1200 500 L1200 515 L0 535 Z" fill="#A9744E" />
      <ellipse cx="360" cy="560" rx="170" ry="34" fill="#F4EBDD" /><Bread x={330} y={505} s={1.1} />
      <Bowl x={600} y={525} s={1.15} fill="#FBF8F1" rim="#5B78A6" />
    </svg>
  );
}

export function EnergyBody({ L }) {
  const P = ({ x, title, children }) => (
    <g><rect x={x} y="10" width="290" height="330" rx="26" fill="var(--art-panel)" />{children}<T x={x + 145} y="310" size={34}>{title}</T></g>
  );
  return (
    <svg viewBox="0 0 910 350" width="100%" role="img" aria-label={L.alt} class="art">
      <P x={0} title={L.rest}>
        <Heart x={100} y={120} s={1.6} />
        <g transform="translate(195 112)" fill="#B9B0F2" stroke="#7C6FD8" stroke-width="7" stroke-linecap="round"><path d="M-30 10 C-40 -30 0 -46 18 -30 C40 -40 52 -6 34 10 C44 30 14 44 0 30 C-18 44 -44 30 -30 10 Z" /><path d="M0 -30 L0 30" fill="none" /></g>
        <polyline points="30,220 95,220 115,188 135,248 152,220 260,220" fill="none" stroke="#E26D5A" stroke-width="6" stroke-linejoin="round" />
      </P>
      <P x={310} title={L.digest}>
        <path d="M405 70 C 465 60, 515 100, 495 160 C 480 210, 415 220, 390 190 C 375 170, 395 150, 415 155" fill="#F2A99B" stroke="#C9665A" stroke-width="6" />
        <path d="M405 70 L399 38" stroke="#C9665A" stroke-width="11" stroke-linecap="round" />
        <path d="M500 140 C 530 140, 540 110, 570 105" fill="none" stroke="#E0A92E" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" />
        {[[530, 110], [552, 150], [540, 195], [572, 128]].map(([a, b], i) => <circle cx={a} cy={b} r={7 + (i % 2) * 3} fill="#E0A92E" />)}
      </P>
      <P x={620} title={L.move}>
        <Walker x={765} y={225} s={1.3} fill="#3E6FB0" />
        <path d="M670 250 L860 250" stroke="var(--art-ink)" stroke-opacity=".25" stroke-width="4" stroke-linecap="round" />
      </P>
    </svg>
  );
}

export function EnergyFactors({ L }) {
  // One gram of each, with the energy it is counted for on EU labels (Annex XIV) — heights to scale.
  const items = [[L.carbs, 4, '#D9A441'], [L.protein, 4, '#3BA57A'], [L.fat, 9, '#4F7FD9'], [L.fibre, 2, '#8BA94A'], [L.polyols, 2.4, '#B784C9']];
  return (
    <svg viewBox="0 0 640 450" width="100%" role="img" aria-label={L.alt} class="art" dir="ltr" style={{ direction: 'ltr' }}>
      <rect width="640" height="450" rx="26" fill="var(--art-panel)" />
      <T x={320} y={46} size={22} w={500} fill="var(--art-mute)">{L.unit}</T>
      {items.map(([name, k, c], i) => {
        const x = 30 + i * 120, h = k * 26, main = i < 3;
        return (
          <g opacity={main ? 1 : .8}>
            <rect x={x + 15} y={360 - h} width="80" height={h} rx="12" fill={c} />
            <T x={x + 55} y={348 - h} size={main ? 38 : 30}>{String(k)}</T>
            <T x={x + 55} y={405} size={main ? 24 : 21} w={main ? 700 : 500}>{name}</T>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- protein ---------------- */
export function ProteinHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#EEF1E4" />
      <circle cx="930" cy="300" r="290" fill="#D9E8D3" />
      {/* the construction pattern: amino-acid blocks assembling into tissue */}
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 }, (_, c) => {
        const x = 760 + c * 70 + (r % 2) * 35, y = 120 + r * 62, lit = (r * 5 + c) % 7 === 0 || (r + c) % 5 === 0;
        return <rect x={x} y={y} width="56" height="48" rx="12" fill={lit ? '#059669' : '#9DC9AE'} opacity={r > 3 && c > 2 ? .35 : .95} />;
      }))}
      {[[700, 520, '#C8742E'], [650, 470, '#059669'], [610, 540, '#9DC9AE']].map(([x, y, c]) => <rect x={x} y={y} width="56" height="48" rx="12" fill={c} transform={`rotate(-12 ${x} ${y})`} />)}
      <path d="M160 560 L1200 560 L1200 675 L0 675 L0 560 Z" fill="#C9A77E" />
      <Bowl x={250} y={500} s={1.5} fill="#C8742E" rim="#6E8C5A" dots={[[-30, 0, '#E39A4C'], [-10, 6, '#B85F22'], [14, -2, '#E39A4C'], [34, 4, '#B85F22'], [0, -10, '#D9853B'], [22, 10, '#E39A4C'], [-22, 10, '#B85F22'], [-40, 6, '#D9853B']]} />
      <Egg x={440} y={520} r={-15} /><Egg x={500} y={540} r={20} />
      {/* yogurt cup */}
      <path d="M560 430 L640 430 L630 560 L570 560 Z" fill="#FBF8F1" stroke="#8AA37A" stroke-width="6" stroke-linejoin="round" /><rect x="555" y="418" width="90" height="18" rx="6" fill="#059669" />
    </svg>
  );
}

export function ProteinAmino({ L }) {
  const C = ['#059669', '#D9A441', '#4F7FD9', '#C8742E', '#B784C9', '#3BA57A', '#E26D5A'];
  const Arrow = ({ y }) => <path d={`M300 ${y} L300 ${y + 34} M286 ${y + 20} L300 ${y + 34} L314 ${y + 20}`} fill="none" stroke="var(--art-mute)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />;
  return (
    <svg viewBox="0 0 600 640" width="100%" role="img" aria-label={L.alt} class="art" dir="ltr" style={{ direction: 'ltr' }}>
      <rect width="600" height="640" rx="26" fill="var(--art-panel)" />
      {/* 1 protein chain */}
      <path d="M150 90 C 190 40, 240 140, 290 80 S 380 50, 450 100" fill="none" stroke="var(--art-mute)" stroke-width="5" />
      {[[150, 90], [195, 62], [240, 98], [290, 80], [335, 64], [390, 72], [450, 100]].map(([x, y], i) => <circle cx={x} cy={y} r="19" fill={C[i]} />)}
      <T x={300} y={160} size={28}>{L.protein}</T>
      <Arrow y={178} />
      {/* 2 building blocks */}
      {[[170, 270], [230, 245], [290, 285], [350, 250], [410, 280], [260, 310], [380, 315]].map(([x, y], i) => <circle cx={x} cy={y} r="17" fill={C[i]} />)}
      <T x={300} y={370} size={28}>{L.amino}</T>
      <Arrow y={388} />
      {/* 3 reused */}
      <g>{[0, 1, 2, 3].map(i => <rect x={55} y={455 + i * 15} width="120" height="10" rx="5" fill={i % 2 ? '#E26D5A' : '#F0A090'} />)}<T x={115} y={555} size={24} w={600}>{L.tissue}</T></g>
      <g><circle cx="300" cy="480" r="40" fill="#D9A441" /><circle cx="338" cy="480" r="15" fill="var(--art-panel)" /><circle cx="362" cy="468" r="12" fill="#4F7FD9" /><T x={305} y={555} size={24} w={600}>{L.enzyme}</T></g>
      <g transform="translate(485 470)" stroke="#4F7FD9" stroke-width="12" stroke-linecap="round" fill="none"><path d="M0 46 L0 6 L-30 -26" /><path d="M0 6 L30 -26" /></g>
      <T x={485} y={555} size={24} w={600}>{L.antibody}</T>
      <T x={300} y={610} size={26}>{L.reuse}</T>
    </svg>
  );
}

export function ProteinFunctions({ L }) {
  const P = ({ x, title, children }) => (<g><rect x={x} y="0" width="290" height="320" rx="26" fill="var(--art-panel)" />{children}<T x={x + 145} y="292" size={31}>{title}</T></g>);
  return (
    <svg viewBox="0 0 910 320" width="100%" role="img" aria-label={L.alt} class="art" dir="ltr" style={{ direction: 'ltr' }}>
      <P x={0} title={L.renew}>
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => <rect x={40 + c * 52 + (r % 2) * 22} y={50 + r * 50} width="46" height="42" rx="12" fill={r === 2 && c === 3 ? '#9DC9AE' : '#059669'} opacity={r === 2 && c === 3 ? 1 : .9 - r * .12} />))}
      </P>
      <P x={310} title={L.enzyme}>
        <circle cx="430" cy="150" r="62" fill="#D9A441" /><circle cx="490" cy="150" r="22" fill="var(--art-panel)" />
        <circle cx="528" cy="132" r="17" fill="#4F7FD9" /><circle cx="548" cy="176" r="11" fill="#4F7FD9" opacity=".6" /><circle cx="520" cy="190" r="9" fill="#4F7FD9" opacity=".45" />
      </P>
      <P x={620} title={L.defence}>
        <g transform="translate(720 150)" stroke="#4F7FD9" stroke-width="13" stroke-linecap="round" fill="none"><path d="M0 60 L0 10 L-36 -32" /><path d="M0 10 L36 -32" /></g>
        <circle cx="820" cy="95" r="28" fill="#E26D5A" opacity=".85" />{[0, 60, 120, 180, 240, 300].map(d => <circle cx={820 + 35 * Math.cos(d * Math.PI / 180)} cy={95 + 35 * Math.sin(d * Math.PI / 180)} r="7" fill="#E26D5A" />)}
      </P>
    </svg>
  );
}

/* ---------------- labels ---------------- */
const Pack = ({ x, y, w = 220, h = 300, c = '#0F766E', lines = 7 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="22" fill="#FDFBF6" stroke={c} stroke-width="6" />
    <rect x="0" y="0" width={w} height="52" rx="22" fill={c} /><rect x="0" y="30" width={w} height="22" fill={c} />
    {Array.from({ length: lines }, (_, i) => <g><rect x="22" y={78 + i * 28} width={w * (.35 + (i % 3) * .1)} height="10" rx="5" fill="#B9C9C5" /><rect x={w - 70} y={78 + i * 28} width="48" height="10" rx="5" fill="#B9C9C5" /></g>)}
  </g>
);
export function LabelsHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#DCEBE7" />
      <rect x="0" y="470" width="1200" height="205" fill="#BFD8D2" />
      {[0, 1, 2, 3].map(i => <rect x="0" y={470 + i * 52} width="1200" height="6" fill="#A8C9C1" />)}
      <g transform="rotate(-6 380 340)"><Pack x={270} y={170} w={250} h={330} c="#0F766E" /></g>
      <g transform="rotate(5 720 340)"><Pack x={640} y={190} w={210} h={290} c="#C8742E" lines={6} /></g>
      {/* magnifying glass */}
      <g transform="translate(470 330)"><circle r="96" fill="#fff" fill-opacity=".35" stroke="#24423F" stroke-width="16" />
        <rect x="-50" y="-30" width="62" height="12" rx="6" fill="#0F766E" /><rect x="26" y="-30" width="30" height="12" rx="6" fill="#0F766E" />
        <rect x="-50" y="2" width="44" height="12" rx="6" fill="#0F766E" opacity=".6" /><rect x="26" y="2" width="30" height="12" rx="6" fill="#0F766E" opacity=".6" />
        <path d="M68 68 L150 150" stroke="#24423F" stroke-width="26" stroke-linecap="round" /></g>
    </svg>
  );
}

export function LabelsCompare({ L }) {
  const Card = ({ x, c, name, size, pack, per100 }) => (
    <g>
      <rect x={x} y="0" width="305" height="420" rx="26" fill="var(--art-panel)" />
      <path d={`M${x + 82} 52 L${x + 223} 52 L${x + 210} 182 L${x + 95} 182 Z`} fill="#FBF8F1" stroke={c} stroke-width="6" stroke-linejoin="round" /><rect x={x + 74} y="40" width="157" height="20" rx="7" fill={c} />
      <text x={x + 152} y="132" font-size="30" font-weight="800" fill={c} text-anchor="middle" direction="ltr" unicode-bidi="embed">{size}</text>
      <T x={x + 152} y={238} size={28}>{name}</T>
      <T x={x + 152} y={300} size={31} fill={c}>{pack}</T>
      <T x={x + 152} y={360} size={23} w={500} fill="var(--art-mute)">{per100}</T>
    </g>
  );
  return (
    <svg viewBox="0 0 640 420" width="100%" role="img" aria-label={L.alt} class="art">
      <Card x={0} c="#0F766E" name={L.a} size="200 g" pack={L.aPack} per100={L.aPer100} />
      <Card x={335} c="#C8742E" name={L.b} size="125 g" pack={L.bPack} per100={L.bPer100} />
    </svg>
  );
}

export function LabelsAnatomy({ L }) {
  // Fictional German label for biscuits; values are internally consistent (EU factors: 4/4/9 kcal, 17/17/37 kJ).
  const rows = [['Brennwert', '1652 kJ / 394 kcal', 1], ['Fett', '18 g', 2], ['davon gesättigte Fettsäuren', '7,5 g', 0], ['Kohlenhydrate', '52 g', 3],
    ['davon Zucker', '30 g', 4], ['Eiweiß', '6,0 g', 5], ['Salz', '0,40 g', 6]];
  const M = ({ y, n }) => (<g><path d={`M486 ${y} L508 ${y}`} stroke="#0F766E" stroke-width="3" /><circle cx="534" cy={y} r="23" fill="#0F766E" /><text x="534" y={y + 8} font-size="23" font-weight="800" fill="#fff" text-anchor="middle">{n}</text></g>);
  return (
    <svg viewBox="0 0 580 560" width="100%" role="img" aria-label={L.alt} class="art" dir="ltr" style={{ direction: 'ltr' }}>
      <rect width="580" height="560" rx="26" fill="var(--art-panel)" />
      <rect x="18" y="24" width="468" height="512" rx="10" fill="#FDFBF6" stroke="#24423F" stroke-width="4" />
      <text x="38" y="68" font-size="26" font-weight="800" fill="#1B2B29">Nährwerte</text>
      <text x="466" y="68" font-size="21" font-weight="700" fill="#1B2B29" text-anchor="end">pro 100 g</text>
      <rect x="32" y="82" width="440" height="5" fill="#24423F" />
      {rows.map(([k, v, n], i) => {
        const y = 128 + i * 52, sub = k.startsWith('davon');
        return (<g>
          <text x={sub ? 56 : 38} y={y} font-size={sub ? 18 : 22} font-weight={sub ? 500 : 700} fill="#1B2B29">{k}</text>
          <text x="466" y={y} font-size="21" font-weight="700" fill="#1B2B29" text-anchor="end">{v}</text>
          <rect x="32" y={y + 17} width="440" height="2" fill="#B9C9C5" />
          {n > 0 && <M y={y - 7} n={n} />}
        </g>);
      })}
      <text x="38" y="496" font-size="17" font-weight="600" fill="#1B2B29">Nettofüllmenge 150 g</text>
      <text x="38" y="520" font-size="17" font-weight="600" fill="#1B2B29">1 Portion (3 Kekse) = 30 g</text>
      <M y={503} n={7} />
    </svg>
  );
}

export const ART = {
  'academy-cover': AcademyCover, 'energy-hero': EnergyHero, 'energy-body': EnergyBody, 'energy-factors': EnergyFactors,
  'protein-hero': ProteinHero, 'protein-amino': ProteinAmino, 'protein-functions': ProteinFunctions,
  'labels-hero': LabelsHero, 'labels-compare': LabelsCompare, 'labels-anatomy': LabelsAnatomy
};
