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


/* ================= v0.7 chapters ================= */
// Shared panel for teaching figures. Panels are language-neutral; labels are real text from the locale files.
// Numbered marker; its text lives in the figure legend (HTML, full reading size, in the reader's language).
const M = ({ x, y, n }) => (<g><circle cx={x} cy={y} r="27" fill="var(--art-ink)" /><text x={x} y={y + 11} font-size="31" font-weight="800" fill="var(--art-panel)" text-anchor="middle">{n}</text></g>);
const Panel = ({ x = 0, y = 0, w, h }) => <rect x={x} y={y} width={w} height={h} rx="26" fill="var(--art-panel)" />;
const Arr = ({ d, c = 'var(--art-mute)', w = 5 }) => <path d={d} fill="none" stroke={c} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ac-arrow)" />;
const ArrowDef = () => (
  <defs><marker id="ac-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--art-mute)" /></marker></defs>
);
const Apple = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -38 C-30 -60 -70 -40 -66 0 C-62 44 -30 66 0 52 C30 66 62 44 66 0 C70 -40 30 -60 0 -38 Z" fill="#D9473A" />
    <path d="M-40 -20 C-44 -2 -40 14 -30 24" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round" />
    <path d="M0 -40 C2 -56 8 -64 16 -70" stroke="#6B4A2B" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M8 -58 C26 -76 48 -70 52 -60 C34 -50 18 -52 8 -58 Z" fill="#5C9A3C" />
  </g>
);
const Glass = ({ x, y, s = 1, fill = '#F0B44C', level = .7 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-38 ${-90 + 160 * (1 - level)} L38 ${-90 + 160 * (1 - level)} L32 70 L-32 70 Z`} fill={fill} opacity=".9" />
    <path d="M-44 -96 L44 -96 L36 74 L-36 74 Z" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linejoin="round" />
    <path d="M-28 -80 L-22 56" stroke="#fff" stroke-opacity=".6" stroke-width="6" stroke-linecap="round" />
  </g>
);

/* ---------------- carbohydrates ---------------- */
export function CarbohydratesHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#F6E7C8" />
      <circle cx="960" cy="200" r="230" fill="#EFCF94" />
      {/* wheat stalks */}
      {[[900, 1], [980, -1], [1060, 1]].map(([x, f]) => (
        <g transform={`translate(${x} 470) rotate(${f * 8})`}>
          <path d="M0 0 L0 -330" stroke="#B7791F" stroke-width="7" stroke-linecap="round" />
          {Array.from({ length: 7 }, (_, i) => <g><ellipse cx="-16" cy={-310 + i * 34} rx="14" ry="24" fill="#D9A441" transform={`rotate(-28 -16 ${-310 + i * 34})`} /><ellipse cx="16" cy={-296 + i * 34} rx="14" ry="24" fill="#C98A2E" transform={`rotate(28 16 ${-296 + i * 34})`} /></g>)}
        </g>
      ))}
      <path d="M0 520 L1200 520 L1200 675 L0 675 Z" fill="#B86B3C" />
      <path d="M0 520 L1200 520" stroke="#9A5530" stroke-width="6" />
      <Bread x={260} y={430} s={1.5} />
      {/* bowl of oats */}
      <Bowl x={520} y={500} s={1.3} fill="#EADBB8" rim="#B7791F" dots={[[-34, 0, '#D9C18F'], [-12, 6, '#CBB07A'], [12, -2, '#D9C18F'], [34, 4, '#CBB07A'], [0, -10, '#E4CF9F'], [-24, 12, '#CBB07A'], [24, 12, '#D9C18F']]} />
      {/* lentils */}
      <Bowl x={760} y={540} s={1} fill="#C8742E" rim="#8B5A2B" dots={[[-30, 0, '#E39A4C'], [-8, 6, '#B85F22'], [14, -2, '#E39A4C'], [32, 6, '#B85F22'], [0, -10, '#D9853B']]} />
      <Apple x={680} y={410} s={.9} />
      {/* dates */}
      {[[860, 470], [900, 486], [880, 448]].map(([x, y], i) => <ellipse cx={x} cy={y} rx="24" ry="13" fill={i % 2 ? '#6B3A1E' : '#80461F'} transform={`rotate(${-20 + i * 18} ${x} ${y})`} />)}
    </svg>
  );
}
CarbohydratesJourney.legend = ['food', 'glucose', 'blood', 'cells', 'store', 'fibre'];
export function CarbohydratesJourney({ L }) {
  const Box = ({ x, y, w = 250, c, t }) => (<g><rect x={x} y={y} width={w} height="78" rx="18" fill={c} opacity=".22" /><rect x={x} y={y} width={w} height="78" rx="18" fill="none" stroke={c} stroke-width="4" /><M x={x + w / 2} y={y + 39} n={t} /></g>);
  return (
    <svg viewBox="0 0 920 520" width="100%" role="img" aria-label={L.alt} class="art">
      <ArrowDef /><Panel w={920} h={520} />
      <Bread x={95} y={120} s={.55} /><Apple x={95} y={250} s={.55} />
      <Box x={170} y={140} c="#B7791F" t={1} />
      <Arr d="M425 179 L480 179" />
      <g>{[[520, 160], [556, 186], [530, 206], [568, 150]].map(([a, b]) => <circle cx={a} cy={b} r="13" fill="#E0A92E" />)}</g>
      <M x={545} y={250} n={2} />
      <Arr d="M600 179 L650 179" />
      <path d="M660 179 C 700 120, 760 240, 820 160" fill="none" stroke="#C0392B" stroke-opacity=".55" stroke-width="22" stroke-linecap="round" />
      <M x={750} y={250} n={3} />
      <Arr d="M760 280 L700 340" /><Arr d="M800 280 L840 340" />
      <Cell x={665} y={392} r={42} c="#F3C969" n="#B7862A" /><M x={665} y={470} n={4} />
      <g transform="translate(820 392)"><path d="M-48 -18 C-40 -46 30 -50 46 -20 C60 8 30 34 -6 30 C-40 30 -56 8 -48 -18 Z" fill="#9C4A3A" opacity=".85" /><circle cx="-6" cy="-6" r="9" fill="#E0A92E" /><circle cx="16" cy="4" r="9" fill="#E0A92E" /><circle cx="-20" cy="10" r="8" fill="#E0A92E" /></g>
      <M x={820} y={470} n={5} />
      {/* fibre takes its own path */}
      <path d="M170 330 C 260 330, 300 400, 420 400" fill="none" stroke="#65A30D" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round" />
      {[[200, 332], [250, 350], [300, 378], [350, 396]].map(([a, b]) => <path d={`M${a - 10} ${b} q10 -14 20 0`} stroke="#65A30D" stroke-width="5" fill="none" stroke-linecap="round" />)}
      <M x={300} y={452} n={6} />
    </svg>
  );
}

/* ---------------- fats ---------------- */
export function FatsHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#E6ECF6" />
      <circle cx="300" cy="230" r="250" fill="#D2DDF0" />
      <path d="M0 520 L1200 520 L1200 675 L0 675 Z" fill="#F4EBD7" />
      {/* olive oil bottle */}
      <g transform="translate(300 300)">
        <path d="M-30 -230 L30 -230 L30 -170 C90 -140 100 -90 100 -40 L100 210 C100 230 86 240 66 240 L-66 240 C-86 240 -100 230 -100 210 L-100 -40 C-100 -90 -90 -140 -30 -170 Z" fill="#B7B347" opacity=".92" />
        <path d="M-100 40 L100 40 L100 210 C100 230 86 240 66 240 L-66 240 C-86 240 -100 230 -100 210 Z" fill="#8A8A2A" />
        <rect x="-36" y="-262" width="72" height="40" rx="8" fill="#2563EB" />
        <path d="M-70 -60 L-70 160" stroke="#fff" stroke-opacity=".45" stroke-width="14" stroke-linecap="round" />
      </g>
      {/* drop */}
      <path d="M560 250 C 600 310, 620 340, 620 370 C 620 405, 592 430, 560 430 C 528 430, 500 405, 500 370 C 500 340, 520 310, 560 250 Z" fill="#D8C84A" />
      <ellipse cx="540" cy="370" rx="10" ry="18" fill="#fff" opacity=".6" />
      {/* walnuts */}
      {[[720, 500], [790, 520], [760, 460]].map(([x, y]) => <g><ellipse cx={x} cy={y} rx="40" ry="34" fill="#A9773F" /><path d={`M${x} ${y - 32} C ${x - 14} ${y - 10}, ${x + 14} ${y + 10}, ${x} ${y + 32}`} stroke="#7A5128" stroke-width="5" fill="none" /><path d={`M${x - 26} ${y - 10} q10 8 0 20 M${x + 24} ${y - 12} q-10 10 0 22`} stroke="#7A5128" stroke-width="4" fill="none" /></g>)}
      {/* seeds */}
      {Array.from({ length: 14 }, (_, i) => <ellipse cx={880 + (i % 5) * 26} cy={540 + Math.floor(i / 5) * 18} rx="9" ry="6" fill={i % 2 ? '#3B3B3B' : '#E9E2CF'} transform={`rotate(${i * 25} ${880 + (i % 5) * 26} ${540 + Math.floor(i / 5) * 18})`} />)}
      {/* small dairy dish */}
      <Bowl x={1010} y={420} s={.9} fill="#FBF6E9" rim="#2563EB" />
    </svg>
  );
}
FatsRoles.legend = ['membrane', 'vitamins', 'families', 'unsat', 'sat', 'trans'];
export function FatsRoles({ L }) {
  return (
    <svg viewBox="0 0 930 400" width="100%" role="img" aria-label={L.alt} class="art">
      <Panel w={290} h={400} /><Panel x={320} w={290} h={400} /><Panel x={640} w={290} h={400} />
      {/* membrane */}
      <circle cx="145" cy="170" r="98" fill="#8FD3C1" opacity=".5" />
      {Array.from({ length: 28 }, (_, i) => { const a = i / 28 * 2 * Math.PI; return <g><circle cx={145 + 98 * Math.cos(a)} cy={170 + 98 * Math.sin(a)} r="8" fill="#2563EB" /><path d={`M${145 + 90 * Math.cos(a)} ${170 + 90 * Math.sin(a)} L${145 + 76 * Math.cos(a)} ${170 + 76 * Math.sin(a)}`} stroke="#93B4F5" stroke-width="4" /></g>; })}
      <circle cx="160" cy="160" r="30" fill="#3E8E7E" opacity=".75" />
      <M x={145} y={362} n={1} />
      {/* vitamins carried in fat droplets */}
      {[['A', 410, 130], ['D', 520, 110], ['E', 420, 240], ['K', 530, 230]].map(([v, x, y]) => <g><circle cx={x} cy={y} r="42" fill="#F3D35B" /><circle cx={x - 12} cy={y - 14} r="9" fill="#fff" opacity=".6" /><T x={x} y={y + 13} size={36} w={800} fill="#4A3B00">{v}</T></g>)}
      <M x={465} y={362} n={2} />
      {/* three families */}
      {[[700, '#65A30D', 4], [785, '#D9A441', 5], [870, '#9AA3AE', 6]].map(([x, c, t]) => <g>
        <path d={`M${x - 30} 120 L${x + 30} 120 L${x + 26} 250 C${x + 26} 262 ${x + 18} 266 ${x + 10} 266 L${x - 10} 266 C${x - 18} 266 ${x - 26} 262 ${x - 26} 250 Z`} fill={c} opacity=".85" />
        <rect x={x - 34} y="104" width="68" height="20" rx="6" fill="var(--art-mute)" opacity=".7" />
        <M x={x} y={292} n={t} /></g>)}
      <M x={785} y={362} n={3} />
    </svg>
  );
}

/* ---------------- fibre ---------------- */
export function FibreHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#E8F0DC" />
      <circle cx="880" cy="250" r="260" fill="#D3E4BC" />
      {/* leaves */}
      {[[820, 160, -30], [930, 120, 20], [1040, 210, 50], [760, 300, -60]].map(([x, y, r]) => <g transform={`rotate(${r} ${x} ${y})`}><path d={`M${x} ${y - 70} C ${x + 50} ${y - 30}, ${x + 50} ${y + 30}, ${x} ${y + 70} C ${x - 50} ${y + 30}, ${x - 50} ${y - 30}, ${x} ${y - 70} Z`} fill="#65A30D" opacity=".75" /><path d={`M${x} ${y - 66} L${x} ${y + 66}`} stroke="#3F6212" stroke-width="4" /></g>)}
      <path d="M0 500 L1200 500 L1200 675 L0 675 Z" fill="#8C6A47" />
      {/* lentil soup */}
      <Bowl x={330} y={440} s={1.8} fill="#D98B3A" rim="#6E8C5A" dots={[[-34, 0, '#B85F22'], [-12, 8, '#F0A85C'], [12, -4, '#B85F22'], [34, 6, '#F0A85C'], [0, -10, '#6E8C5A'], [-24, 14, '#B85F22'], [24, 14, '#6E8C5A']]} />
      {/* rye bread */}
      <g transform="translate(640 470)"><rect x="-90" y="-60" width="180" height="120" rx="26" fill="#6B4A2B" /><rect x="-78" y="-48" width="156" height="96" rx="20" fill="#9A7350" />{[[-40, -20], [10, 10], [40, -26], [-20, 24], [50, 20]].map(([a, b]) => <circle cx={a} cy={b} r="5" fill="#5A3B20" />)}</g>
      {/* oats */}
      {Array.from({ length: 18 }, (_, i) => <ellipse cx={800 + (i % 6) * 22} cy={560 + Math.floor(i / 6) * 20} rx="11" ry="7" fill="#E4CF9F" transform={`rotate(${i * 33} ${800 + (i % 6) * 22} ${560 + Math.floor(i / 6) * 20})`} />)}
      <Apple x={1010} y={500} s={.9} />
    </svg>
  );
}
FibreGut.legend = ['small', 'large', 'water', 'bulk', 'microbes'];
export function FibreGut({ L }) {
  return (
    <svg viewBox="0 0 920 470" width="100%" role="img" aria-label={L.alt} class="art">
      <ArrowDef /><Panel w={920} h={470} />
      {/* winding gut path, small then large intestine */}
      <path d="M60 120 C 200 120, 200 220, 330 220 S 470 120, 560 170" fill="none" stroke="#E8A39A" stroke-width="26" stroke-linecap="round" />
      <path d="M560 170 C 640 210, 700 120, 800 150 S 860 300, 760 330" fill="none" stroke="#C9665A" stroke-width="44" stroke-linecap="round" opacity=".8" />
      <M x={200} y={90} n={1} />
      <M x={740} y={95} n={2} />
      {/* 1 holds water */}
      <g transform="translate(150 330)"><circle r="44" fill="#BFE3F0" /><path d="M-20 -10 q10 -14 20 0 t20 0" stroke="#0891B2" stroke-width="5" fill="none" /><path d="M-24 10 q10 -14 20 0 t20 0" stroke="#0891B2" stroke-width="5" fill="none" /></g>
      <M x={150} y={420} n={3} />
      {/* 2 adds bulk */}
      <g transform="translate(400 330)">{[[-24, -12], [0, -20], [22, -8], [-14, 14], [14, 16]].map(([a, b]) => <path d={`M${a - 14} ${b} q14 -18 28 0`} stroke="#65A30D" stroke-width="7" fill="none" stroke-linecap="round" />)}</g>
      <M x={400} y={420} n={4} />
      {/* 3 microbes */}
      <g transform="translate(700 330)">{[[-30, -6, '#7C3AED'], [0, -24, '#0891B2'], [28, 0, '#D9A441'], [-6, 22, '#65A30D']].map(([a, b, c]) => <g><ellipse cx={a} cy={b} rx="17" ry="11" fill={c} opacity=".85" /><path d={`M${a + 16} ${b} q8 4 12 -2`} stroke={c} stroke-width="3" fill="none" /></g>)}</g>
      <M x={700} y={420} n={5} />
      <path d="M150 270 L150 240 M400 270 L400 240 M700 270 L700 245" stroke="var(--art-mute)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" />
    </svg>
  );
}

/* ---------------- salt ---------------- */
export function SaltHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#DDE6EE" />
      <path d="M0 330 C 200 300, 400 360, 600 330 S 1000 300, 1200 330 L1200 0 L0 0 Z" fill="#C9D7E4" />
      <path d="M0 520 L1200 520 L1200 675 L0 675 Z" fill="#F4EBD7" />
      {/* salt bowl with crystals */}
      <Bowl x={300} y={470} s={1.5} fill="#FFFFFF" rim="#64748B" />
      {Array.from({ length: 16 }, (_, i) => <rect x={250 + (i % 8) * 14} y={430 - Math.floor(i / 8) * 12} width="11" height="11" fill="#E9EEF3" stroke="#B8C3CF" stroke-width="2" transform={`rotate(${i * 21} ${255 + (i % 8) * 14} ${435 - Math.floor(i / 8) * 12})`} />)}
      <Bread x={560} y={440} s={1.1} />
      {/* cheese wedge */}
      <g transform="translate(790 470)"><path d="M-90 40 L90 40 L90 -10 L-60 -50 Z" fill="#F2C94C" /><path d="M-60 -50 L90 -10 L90 0 L-60 -40 Z" fill="#E0B43A" />{[[-20, 10, 9], [30, 18, 7], [60, 4, 6]].map(([a, b, r]) => <circle cx={a} cy={b} r={r} fill="#D9A62F" />)}</g>
      {/* unbranded label card */}
      <g transform="translate(990 380) rotate(6)"><rect x="-90" y="-120" width="180" height="230" rx="14" fill="#fff" stroke="#64748B" stroke-width="4" />{Array.from({ length: 7 }, (_, i) => <g><rect x="-70" y={-90 + i * 28} width={i === 6 ? 70 : 100} height="10" rx="5" fill="#94A3B8" /><rect x="40" y={-90 + i * 28} width="30" height="10" rx="5" fill={i === 6 ? '#64748B' : '#CBD5E1'} /></g>)}</g>
    </svg>
  );
}
export function SaltBalance({ L }) {
  return (
    <svg viewBox="0 0 920 400" width="100%" role="img" aria-label={L.alt} class="art">
      <Panel w={440} h={400} /><Panel x={480} w={440} h={400} />
      {/* fluid balance drop */}
      <path d="M120 70 C 160 130, 180 160, 180 190 C 180 225, 152 250, 120 250 C 88 250, 60 225, 60 190 C 60 160, 80 130, 120 70 Z" fill="#7CC4DF" />
      {[[104, 180], [134, 205], [112, 222]].map(([a, b]) => <circle cx={a} cy={b} r="8" fill="#64748B" />)}
      <T x={120} y={300} size={34}>{L.fluid}</T>
      {/* nerve signal */}
      <g transform="translate(320 160)"><circle r="30" fill="#B9B0F2" /><path d="M30 0 L120 0" stroke="#7C6FD8" stroke-width="8" stroke-linecap="round" transform="translate(-200 0)" opacity="0" />
        <path d="M-60 60 L-30 60 L-18 30 L-4 90 L8 60 L60 60" fill="none" stroke="#7C6FD8" stroke-width="6" stroke-linejoin="round" transform="translate(-10 -20)" />
        {[-60, -34, 40, 64].map(a => <path d={`M0 0 L${a} ${a > 0 ? -40 : -36}`} stroke="#7C6FD8" stroke-width="5" stroke-linecap="round" />)}</g>
      <T x={320} y={300} size={34}>{L.nerve}</T>
      {/* calculation card (kept left-to-right so the arithmetic reads correctly in every language) */}
      <g style={{ direction: 'ltr' }}>
        <T x={700} y={70} size={34} w={600} fill="var(--art-mute)">{L.calc}</T>
        <rect x="540" y="100" width="320" height="70" rx="16" fill="#64748B" opacity=".18" /><T x={700} y={146} size={42} direction="ltr" unicode-bidi="plaintext">{L.sodium}</T>
        <T x={700} y={225} size={56} w={800} fill="#0891B2" direction="ltr">{L.times}</T>
        <rect x="540" y="260" width="320" height="70" rx="16" fill="#0891B2" opacity=".18" /><T x={700} y={306} size={42} direction="ltr" unicode-bidi="plaintext">{L.salt}</T>
      </g>
    </svg>
  );
}

/* ---------------- sugar ---------------- */
export function SugarHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#F8E3E1" />
      <circle cx="300" cy="260" r="240" fill="#F3CFCB" />
      <path d="M0 520 L1200 520 L1200 675 L0 675 Z" fill="#E8D3BF" />
      <Apple x={300} y={430} s={1.6} />
      <Glass x={560} y={420} s={1.25} fill="#F0A33C" level={.75} />
      {/* plain yoghurt */}
      <g transform="translate(780 470)"><path d="M-70 -70 L70 -70 L58 60 L-58 60 Z" fill="#FBF8F1" stroke="#BE5670" stroke-width="6" stroke-linejoin="round" /><ellipse cx="0" cy="-70" rx="70" ry="16" fill="#FFFFFF" stroke="#BE5670" stroke-width="6" /></g>
      {/* honey jar + dipper */}
      <g transform="translate(990 450)">
        <path d="M-70 -60 L70 -60 C86 -60 92 -48 92 -30 L92 60 C92 78 80 90 62 90 L-62 90 C-80 90 -92 78 -92 60 L-92 -30 C-92 -48 -86 -60 -70 -60 Z" fill="#E7A92C" />
        <rect x="-80" y="-86" width="160" height="30" rx="10" fill="#BE5670" />
        <path d="M30 -150 L-10 -40" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round" />
        <ellipse cx="34" cy="-158" rx="20" ry="14" fill="#8B5A2B" />
        <path d="M-60 -20 L-60 50" stroke="#fff" stroke-opacity=".45" stroke-width="12" stroke-linecap="round" />
      </g>
    </svg>
  );
}
SugarTypes.legend = ['total', 'free', 'added', 'honey', 'fruit', 'milk'];
export function SugarTypes({ L }) {
  return (
    <svg viewBox="0 0 920 520" width="100%" role="img" aria-label={L.alt} class="art">
      <Panel w={920} h={520} />
      <ellipse cx="460" cy="270" rx="420" ry="230" fill="#BE5670" opacity=".12" stroke="#BE5670" stroke-width="4" />
      <ellipse cx="380" cy="285" rx="250" ry="170" fill="#BE5670" opacity=".16" stroke="#BE5670" stroke-width="4" />
      <ellipse cx="320" cy="300" rx="120" ry="95" fill="#BE5670" opacity=".22" stroke="#BE5670" stroke-width="4" />
      <M x={460} y={78} n={1} />
      <M x={380} y={148} n={2} />
      <M x={320} y={305} n={3} />
      {/* honey/juice inside free sugars but outside added */}
      <g transform="translate(540 300)"><rect x="-26" y="-34" width="52" height="60" rx="10" fill="#E7A92C" /><rect x="-30" y="-44" width="60" height="14" rx="5" fill="#BE5670" /></g>
      <M x={540} y={370} n={4} />
      {/* fruit and milk in total sugars, outside free sugars */}
      <Apple x={735} y={230} s={.6} /><M x={735} y={300} n={5} />
      <g transform="translate(760 390)"><path d="M-24 -40 L24 -40 L20 34 L-20 34 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4" /><path d="M-22 -10 L22 -10 L20 34 L-20 34 Z" fill="#F1F5F9" /></g>
      <M x={760} y={455} n={6} />
    </svg>
  );
}

/* ---------------- micronutrients ---------------- */
export function MicronutrientsHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <rect width="1200" height="675" fill="#EDE7F8" />
      <circle cx="600" cy="300" r="300" fill="#E0D6F4" />
      {/* family table seen from above */}
      <ellipse cx="600" cy="390" rx="520" ry="230" fill="#F4EBD7" />
      <ellipse cx="600" cy="390" rx="520" ry="230" fill="none" stroke="#7C3AED" stroke-opacity=".25" stroke-width="4" stroke-dasharray="3 14" />
      <Bowl x={330} y={380} s={1.2} fill="#C8742E" rim="#7C3AED" dots={[[-30, 0, '#E39A4C'], [-8, 6, '#B85F22'], [14, -2, '#E39A4C'], [32, 6, '#B85F22'], [0, -10, '#D9853B']]} />
      <Bowl x={600} y={300} s={1} fill="#FBF8F1" rim="#94A3B8" />
      {/* fish */}
      <g transform="translate(830 380)"><ellipse rx="110" ry="40" fill="#9FB8C9" /><path d="M100 0 L150 -36 L150 36 Z" fill="#7E9AAE" /><circle cx="-70" cy="-8" r="7" fill="#1f2933" /><path d="M-20 -30 C 0 -10, 0 10, -20 30" stroke="#7E9AAE" stroke-width="5" fill="none" /></g>
      {/* colourful vegetables */}
      {[[500, 500, '#E26D5A'], [560, 520, '#F3C969'], [620, 505, '#65A30D'], [680, 525, '#E39A4C'], [740, 500, '#7C3AED']].map(([x, y, c]) => <circle cx={x} cy={y} r="30" fill={c} />)}
      {[[440, 260], [760, 250]].map(([x, y]) => <g><circle cx={x} cy={y} r="34" fill="#D9473A" /><circle cx={x} cy={y} r="25" fill="#EF7A63" /></g>)}
    </svg>
  );
}
export function MicronutrientsRoles({ L }) {
  const icons = [
    [L.iron, <g><ellipse rx="46" ry="34" fill="#D9473A" /><ellipse rx="22" ry="14" fill="#A8322A" /></g>],
    [L.calcium, <g><path d="M-48 -18 a16 16 0 1 1 18 -14 L30 -4 a16 16 0 1 1 18 14 a16 16 0 1 1 -18 14 L-30 4 a16 16 0 1 1 -18 -14 Z" fill="#EDE3CF" stroke="#B8A88A" stroke-width="4" /></g>],
    [L.vitd, <g><path d="M-48 -8 a14 14 0 1 1 16 -12 L28 -4 a14 14 0 1 1 16 12 a14 14 0 1 1 -16 12 L-32 4 a14 14 0 1 1 -16 -12 Z" fill="#EDE3CF" stroke="#B8A88A" stroke-width="4" /><circle cx="0" cy="-44" r="14" fill="#F3C969" /><path d="M0 -28 L0 -14" stroke="#B7862A" stroke-width="5" stroke-linecap="round" /></g>],
    [L.b12, <g><circle r="20" fill="#B9B0F2" />{[0, 60, 120, 180, 240, 300].map(a => <path d={`M0 0 L${50 * Math.cos(a * Math.PI / 180)} ${40 * Math.sin(a * Math.PI / 180)}`} stroke="#7C6FD8" stroke-width="6" stroke-linecap="round" />)}</g>],
    [L.potassium, <g><Heart x={0} y={-4} s={1.1} c="#E26D5A" /></g>],
    [L.magnesium, <g>{[[-18, 0, 26], [26, -14, 18]].map(([a, b, r]) => <g transform={`translate(${a} ${b})`}><circle r={r} fill="none" stroke="#7C3AED" stroke-width="10" stroke-dasharray="7 6" /><circle r={r * .4} fill="#7C3AED" /></g>)}</g>]
  ];
  return (
    <svg viewBox="0 0 930 440" width="100%" role="img" aria-label={L.alt} class="art">
      {icons.map(([t, g], i) => { const x = (i % 3) * 315, y = Math.floor(i / 3) * 225; return <g><Panel x={x} y={y} w={300} h={210} /><g transform={`translate(${x + 150} ${y + 85})`}>{g}</g><T x={x + 150} y={y + 180} size={37}>{t}</T></g>; })}
    </svg>
  );
}

/* ---------------- hydration ---------------- */
export function HydrationHero() {
  return (
    <svg viewBox="0 0 1200 675" width="100%" aria-hidden="true" class="art">
      <defs><linearGradient id="hy-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDE8F0" /><stop offset="1" stop-color="#F3E7CF" /></linearGradient></defs>
      <rect width="1200" height="675" fill="url(#hy-sky)" />
      <circle cx="980" cy="140" r="70" fill="#F6D27A" />
      {/* path for a walk */}
      <path d="M700 675 C 760 560, 900 500, 1200 470 L1200 675 Z" fill="#E7D3AE" />
      <path d="M0 540 C 300 500, 600 520, 1200 470 L1200 675 L0 675 Z" fill="#CFE3C0" opacity=".9" />
      <Walker x={960} y={470} s={1.1} fill="#0891B2" />
      <path d="M0 560 L700 560 L700 675 L0 675 Z" fill="#F4EBD7" />
      <Glass x={260} y={470} s={1.35} fill="#7CC4DF" level={.8} />
      {/* soup + fruit */}
      <Bowl x={470} y={560} s={1.1} fill="#E9B65A" rim="#0891B2" />
      {[[620, 560, '#F0A33C'], [670, 575, '#65A30D']].map(([x, y, c]) => <circle cx={x} cy={y} r="30" fill={c} />)}
      {/* a few drops */}
      {[[120, 300], [180, 220], [420, 260]].map(([x, y]) => <path d={`M${x} ${y - 30} C ${x + 18} ${y - 4}, ${x + 22} ${y + 6}, ${x + 22} ${y + 14} C ${x + 22} ${y + 28}, ${x + 10} ${y + 36}, ${x} ${y + 36} C ${x - 10} ${y + 36}, ${x - 22} ${y + 28}, ${x - 22} ${y + 14} C ${x - 22} ${y + 6}, ${x - 18} ${y - 4}, ${x} ${y - 30} Z`} fill="#0891B2" opacity=".35" />)}
    </svg>
  );
}
HydrationBalance.legend = ['drinks', 'food', 'kidneys', 'breath', 'sweat', 'urine'];
export function HydrationBalance({ L }) {
  return (
    <svg viewBox="0 0 920 470" width="100%" role="img" aria-label={L.alt} class="art">
      <ArrowDef /><Panel w={920} h={470} />
      {/* intake */}
      <Glass x={95} y={150} s={.55} fill="#7CC4DF" /><M x={95} y={235} n={1} />
      <Bowl x={95} y={330} s={.6} fill="#E9B65A" rim="#0891B2" /><M x={95} y={395} n={2} />
      <Arr d="M170 170 C 230 190, 260 210, 300 230" c="#0891B2" w={6} /><Arr d="M170 330 C 230 300, 260 280, 300 260" c="#0891B2" w={6} />
      {/* body as a soft water shape */}
      <path d="M460 70 C 560 70, 610 140, 610 230 C 610 330, 560 400, 460 400 C 360 400, 310 330, 310 230 C 310 140, 360 70, 460 70 Z" fill="#7CC4DF" opacity=".35" stroke="#0891B2" stroke-width="4" />
      {[[420, 160], [500, 200], [440, 280], [520, 300], [470, 340]].map(([a, b]) => <circle cx={a} cy={b} r="7" fill="#0891B2" opacity=".6" />)}
      {/* kidneys */}
      <g transform="translate(460 220)"><path d="M-46 -30 C-70 -30 -76 0 -66 22 C-56 44 -30 40 -30 22 C-30 8 -40 0 -36 -14 C-34 -24 -40 -30 -46 -30 Z" fill="#B4554A" /><path d="M46 -30 C70 -30 76 0 66 22 C56 44 30 40 30 22 C30 8 40 0 36 -14 C34 -24 40 -30 46 -30 Z" fill="#B4554A" /></g>
      <M x={460} y={440} n={3} />
      {/* losses */}
      <Arr d="M620 150 L700 110" c="var(--art-mute)" /><Arr d="M625 235 L705 235" c="var(--art-mute)" /><Arr d="M620 320 L700 360" c="var(--art-mute)" />
      {[[790, 112, 4, '#94A3B8'], [790, 240, 5, '#7CC4DF'], [790, 368, 6, '#E7C84A']].map(([x, y, t, c]) => <g><circle cx={x - 50} cy={y - 8} r="16" fill={c} /><M x={x + 20} y={y - 8} n={t} /></g>)}
    </svg>
  );
}

export const ART = {
  'academy-cover': AcademyCover, 'energy-hero': EnergyHero, 'energy-body': EnergyBody, 'energy-factors': EnergyFactors,
  'protein-hero': ProteinHero, 'protein-amino': ProteinAmino, 'protein-functions': ProteinFunctions,
  'labels-hero': LabelsHero, 'labels-compare': LabelsCompare, 'labels-anatomy': LabelsAnatomy,
  'carbohydrates-hero': CarbohydratesHero, 'carbohydrates-journey': CarbohydratesJourney, 'fats-hero': FatsHero, 'fats-roles': FatsRoles,
  'fibre-hero': FibreHero, 'fibre-gut': FibreGut, 'salt-hero': SaltHero, 'salt-balance': SaltBalance, 'sugar-hero': SugarHero, 'sugar-types': SugarTypes,
  'micronutrients-hero': MicronutrientsHero, 'micronutrients-roles': MicronutrientsRoles, 'hydration-hero': HydrationHero, 'hydration-balance': HydrationBalance
};
