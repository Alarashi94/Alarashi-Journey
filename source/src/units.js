// Built-in portion units, translated by meaning (v0.6).
// Portion names are stored as text. A name is translated ONLY when it is exactly a count + one known unit word
// (+ an optional "(120 g)" amount), e.g. "2 EL", "1 Stück", "1 tbsp (15 g)", "كوب" — including the German words of
// the original Excel tracker (explicit legacy map) and the suggestions earlier app versions stored in either language.
// Anything else the user typed ("My bowl", "Mamas Teller") is shown exactly as written.
import { t, pl, iso, numLocale } from './i18n/index.js';

const WORDS = {
  tbsp: ['el', 'eßl', 'essl', 'esslöffel', 'eßlöffel', 'tbsp', 'tablespoon', 'tablespoons', 'ملعقة كبيرة'],
  tsp: ['tl', 'teelöffel', 'tsp', 'teaspoon', 'teaspoons', 'ملعقة صغيرة'],
  piece: ['stück', 'stueck', 'stk', 'stk.', 'piece', 'pieces', 'pc', 'pcs', 'قطعة', 'حبة'],
  slice: ['scheibe', 'scheiben', 'slice', 'slices', 'شريحة'],
  cup: ['tasse', 'tassen', 'cup', 'cups', 'كوب'],
  coffee: ['cup coffee', 'tasse kaffee', 'فنجان قهوة'],
  pot: ['becher', 'pot', 'pots', 'tub'],
  can: ['dose', 'dosen', 'can', 'cans', 'علبة'],
  bottle: ['flasche', 'flaschen', 'bottle', 'bottles', 'زجاجة'],
  glass: ['glas', 'gläser', 'glass', 'glasses', 'كأس'],
  portion: ['portion', 'portionen', 'portions', 'حصة'],
  pack: ['packung', 'packungen', 'pck', 'pck.', 'pack', 'packs', 'package'],
  plate: ['teller', 'plate', 'plates', 'طبق', 'صحن'],
  bar: ['riegel', 'bar', 'bars', 'لوح']
};
const LOOKUP = new Map(Object.entries(WORDS).flatMap(([id, ws]) => ws.map(w => [w, id])));
const FRACTIONS = { '½': 0.5, '¼': 0.25, '¾': 0.75, '1½': 1.5, '2½': 2.5 };
const COUNT = '(\\d+(?:[.,]\\d+)?|½|¼|¾|1½|2½)';
const AMOUNT_UNITS = { g: 'g', gr: 'g', 'غ': 'g', ml: 'ml', 'مل': 'ml' };

const num = s => (s in FRACTIONS ? FRACTIONS[s] : parseFloat(String(s).replace(',', '.')));
export function niceCount(n) {
  const whole = Math.floor(n), frac = Math.round((n - whole) * 100) / 100;
  const f = { 0.5: '½', 0.25: '¼', 0.75: '¾' }[frac];
  if (f) return whole ? '\u2066' + whole + f + '\u2069' : f;   // LRI…PDI: "3½" never turns into "½3" in Arabic
  return new Intl.NumberFormat(numLocale(), { maximumFractionDigits: 2 }).format(n);
}
/** "(15 g)" → "(15 غ)" etc.; any other bracket text is kept. */
function amountText(inner) {
  const m = inner.trim().match(/^(\d+(?:[.,]\d+)?)\s*(g|gr|ml|غ|مل)$/i);
  return m ? `${new Intl.NumberFormat(numLocale()).format(num(m[1]))} ${t('unit.' + AMOUNT_UNITS[m[2].toLowerCase()])}` : inner.trim();
}

/** Parse a stored portion name into { count, unit, amount } when it is a pure built-in unit, else null. */
export function parsePortion(name) {
  if (!name) return null;
  const m = String(name).trim().match(new RegExp(`^${COUNT}?\\s*([^()\\d][^()]*?)\\s*(?:\\(([^()]*)\\))?$`, 'u'));
  if (!m) return null;
  const unit = LOOKUP.get(m[2].trim().toLowerCase());
  if (!unit) return null;
  return { count: m[1] ? num(m[1]) : 1, unit, amount: m[3] ? amountText(m[3]) : null };
}

/** "2 tbsp" / "ملعقتان كبيرتان" / "13 tbsp" for a built-in unit and a count. */
export const countUnit = (unit, n) => pl('pu.' + unit, n, niceCount(n));

/** Display name of a saved portion in the current language (pure built-in units only; user text verbatim). */
export function portionLabel(name) {
  if (!name) return name;
  const s = String(name).trim();
  // whole/half pack and serving suggestions stored by v0.3+ in either language
  let m = s.match(/^(?:whole pack|العبوة كاملة)\s*\(([^()]*)\)$/i); if (m) return t('idea.pack', { amount: amountText(m[1]) });
  m = s.match(/^(?:½ pack|نصف العبوة)\s*\(([^()]*)\)$/i); if (m) return t('idea.halfPack', { amount: amountText(m[1]) });
  m = s.match(/^(?:1 serving|حصة واحدة)\s*\(([^()]*)\)$/i); if (m) return t('idea.serving', { amount: amountText(m[1]) });
  if (/^(?:1 serving|حصة واحدة|1 portion)$/i.test(s)) return t('unit.serving1');
  const p = parsePortion(s);
  if (!p) return name;
  return countUnit(p.unit, p.count) + (p.amount ? ` (${p.amount})` : '');
}

/** Amount of a portion taken `q` times: "13 tbsp (195 g)" instead of "6.5 × 2 EL"; custom names keep "1½ × My bowl". */
export function portionAmount(name, q, grams) {
  const p = parsePortion(name);
  if (p) return countUnit(p.unit, p.count * q) + (grams ? ` (${grams})` : p.amount && q === 1 ? ` (${p.amount})` : '');
  const label = portionLabel(name);
  return (q === 1 ? label : `${niceCount(q)} × ${label}`) + (grams ? ` (${grams})` : '');
}

export { iso };
/** "1½" / "2,5" → number (NaN if not a count). */
export const parseCount = s => num(String(s).trim());
export const stripIso = s => String(s ?? '').replace(/[\u2066-\u2069]/g, '');
