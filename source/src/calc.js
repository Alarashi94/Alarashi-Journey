// Pure nutrition maths — no DOM, no storage. Covered by tests/calc.test.js.
import { t, numLocale, U, pl, iso } from './i18n/index.js';
import { portionLabel, portionAmount, niceCount } from './units.js';

export const NUTRIENTS = ['kcal', 'protein', 'carbs', 'fat', 'sugar', 'satFat', 'fiber', 'salt'];
export const CORE = ['kcal', 'protein', 'carbs', 'fat', 'sugar'];
/** Display name of a nutrient in the current language. */
export const nutName = k => t('nut.' + k);
export const UNIT = { kcal: 'kcal', protein: 'g', carbs: 'g', fat: 'g', sugar: 'g', satFat: 'g', fiber: 'g', salt: 'g' };

/** Parse user/label input: "7,7", "7.7g", " 12 " → number; "" / null → null (unknown). */
export function parseNum(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const s = String(v).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٫،]/g, ',').replace(/\s/g, '').replace(',', '.').replace(/(kcal|kj|g|ml|mg|غ|مل)$/i, '');
  if (s === '' || s === '-' ) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export const kjToKcal = kj => kj / 4.184;

/**
 * A food has: basis {qty, unit:'g'|'ml'|'serving', label?}, nutr {kcal..} per basis (null = unknown),
 * portions [{id, name, qty, unit}] where unit matches the basis unit (a serving portion of a
 * serving-basis food is expressed in servings).
 * An amount is {qty, unit} with unit 'g' | 'ml' | 'serving' | 'portion:<id>'.
 */
export function resolveAmount(food, amount) {
  if (!amount || !(amount.qty > 0)) return { error: t('err.qty') };
  if (amount.unit && amount.unit.startsWith('portion:')) {
    const id = amount.unit.slice(8);
    const p = (food.portions || []).find(x => x.id === id);
    if (!p) return { error: t('err.portionGone') };
    return { qty: amount.qty * p.qty, unit: p.unit };
  }
  return { qty: amount.qty, unit: amount.unit };
}

export function nutrientsFor(food, amount) {
  const a = resolveAmount(food, amount);
  if (a.error) return a;
  if (a.unit !== food.basis.unit) {
    return { error: t('err.convert', { from: U(a.unit), to: U(food.basis.unit) }) };
  }
  const f = a.qty / food.basis.qty;
  const out = {};
  for (const n of NUTRIENTS) {
    const v = food.nutr?.[n];
    out[n] = v === null || v === undefined ? null : v * f;
  }
  return { nutr: out, base: a };
}

/** Totals over entries; each value is {value, incomplete} — unknown never becomes zero silently. */
export function totals(entries) {
  const t = {};
  for (const n of NUTRIENTS) t[n] = { value: 0, incomplete: false, known: 0 };
  for (const e of entries) {
    for (const n of NUTRIENTS) {
      const v = e.nutr?.[n];
      if (v === null || v === undefined) t[n].incomplete = true;
      else { t[n].value += v; t[n].known++; }
    }
  }
  return t;
}

/** green < greenBelow; yellow greenBelow..redAbove inclusive; red > redAbove. */
export function sugarBand(sugar, greenBelow, redAbove) {
  if (sugar === null || sugar === undefined) return 'unknown';
  if (sugar < greenBelow) return 'green';
  if (sugar <= redAbove) return 'yellow';
  return 'red';
}

export const macroKcal = p => 4 * p.protein + 4 * p.carbs + 9 * p.fat;

/** Relative deviation of label energy vs 4/4/9 estimate; null when not computable. */
export function energyDeviation(nutr) {
  const { kcal, protein, carbs, fat } = nutr;
  if ([kcal, protein, carbs, fat].some(v => v === null || v === undefined)) return null;
  const est = 4 * protein + 4 * carbs + 9 * fat;
  if (est < 5) return null;
  return (kcal - est) / est;
}

/** Plausibility checks for a per-basis nutrient set. Returns human-readable warnings. */
export function plausibility(nutr, basis, codesOnly = false) {
  const w = [];
  const dev = energyDeviation(nutr);
  if (dev !== null && Math.abs(dev) > 0.15) {
    w.push(['energy', t('warn.energy', { kcal: fmt(nutr.kcal), dev: `${dev > 0 ? '+' : ''}${Math.round(dev * 100)}`, est: fmt(4 * nutr.protein + 4 * nutr.carbs + 9 * nutr.fat) })]);
  }
  if (nutr.sugar != null && nutr.carbs != null && nutr.sugar > nutr.carbs + 0.05) w.push(['sugar', t('warn.sugarCarbs')]);
  if (nutr.satFat != null && nutr.fat != null && nutr.satFat > nutr.fat + 0.05) w.push(['satfat', t('warn.satFat')]);
  if (basis && basis.unit !== 'serving' && basis.qty === 100) {
    const mass = ['protein', 'carbs', 'fat', 'fiber', 'salt'].reduce((s, k) => s + (nutr[k] || 0), 0);
    if (mass > 101) w.push(['mass', t('warn.mass', { mass: fmt(mass), unit: U(basis.unit) })]);
    if (nutr.kcal != null && nutr.kcal > 900) w.push(['kj', t('warn.kj')]);
  }
  for (const n of NUTRIENTS) if (nutr[n] != null && nutr[n] < 0) w.push(['neg', t('warn.negative', { n: nutName(n) })]);
  return w.map(x => (codesOnly ? x[0] : x[1]));
}

/** Display rounding only. */
export function fmt(v, dp) {
  if (v === null || v === undefined || Number.isNaN(v)) return '–';
  const d = dp ?? (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 0 : 1);
  return Number(v.toFixed(d)).toLocaleString(numLocale(), { maximumFractionDigits: d });
}

/** Human amount label: "2 × 1 wrap (62 g)", "250 g", "½ × 1 cup". Portion names are the user's own and stay as typed. */
/** Serving name for display: the built-in defaults ("1 serving" / "1 portion") follow the language; names the user typed stay as typed. */
export const servingLabel = l => (!l || /^1 (serving|portion)$/i.test(l.trim()) ? t('unit.serving1') : portionLabel(l));

export function amountLabel(food, amount) {
  const q = amount.qty;
  const nice = niceCount(q);
  // Always one bidi-isolated run, so "1 Stück (120 g)" can never be torn apart inside Arabic text.
  if (amount.unit.startsWith('portion:')) {
    const p = (food.portions || []).find(x => 'portion:' + x.id === amount.unit);
    return iso(p ? portionAmount(p.name, q) : (q === 1 ? t('unit.portion') : `${nice} × ${t('unit.portion')}`));
  }
  if (amount.unit === 'serving') {
    const l = food.basis.label ? food.basis.label : '';
    if (l && !/^1 (serving|portion)$/i.test(l.trim())) return iso(portionAmount(l, q));
    return iso(q === 1 ? t('unit.serving1') : pl('unit.servings', q, nice));
  }
  return iso(`${fmt(q, 1)} ${U(amount.unit)}`);
}

/** Recipe: sum ingredient nutrients, divide by yield. yieldUnit 'serving' or 'g'. */
export function recipeNutrients(ingredients, yieldQty, yieldUnit) {
  const t = totals(ingredients);
  const totalMass = ingredients.reduce((s, i) => s + (i.base?.unit === 'g' ? i.base.qty : 0), 0);
  const per = yieldUnit === 'g' ? 100 / yieldQty : 1 / yieldQty;
  const nutr = {};
  for (const n of NUTRIENTS) nutr[n] = t[n].incomplete ? null : t[n].value * per;
  return { nutr, basis: yieldUnit === 'g' ? { qty: 100, unit: 'g' } : { qty: 1, unit: 'serving', label: 'serving' }, totalMass };
}

export const pct = (v, t) => (t > 0 ? v / t : 0);

/** Local calendar date (YYYY-MM-DD) in a given IANA time zone. */
/** Time zone for "today": the device's own, unless a stored setting says otherwise (set at startup). */
export const deviceTZ = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } };
let TZ = deviceTZ();
export const setTZ = tz => { try { new Intl.DateTimeFormat('en', { timeZone: tz }); TZ = tz; } catch { /* unknown zone: keep device */ } };
export function localDate(d = new Date(), tz = TZ) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
export function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}
export function weekday(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }
export function daysBetween(a, b) {
  const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((p(b) - p(a)) / 86400000);
}
