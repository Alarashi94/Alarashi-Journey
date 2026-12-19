// Smart Product Comparison — pure calculations (no DOM, no storage, no prose). Tests: tests/compare.test.js
// Answers "which product has the characteristics I'm looking for", never "which food is better".
// Rules: unknown stays unknown (never 0); amounts are only compared on compatible bases; no overall score or winner.
import { nutrientsFor, plausibility, CORE } from './calc.js';

export const METRICS = ['kcal', 'protein', 'density', 'carbs', 'sugar', 'fat', 'satFat', 'fiber', 'salt'];
const AMOUNT_METRICS = METRICS.filter(m => m !== 'density');
export const OBJECTIVES = ['balanced', 'protein', 'fiber', 'sugar', 'salt', 'energy', 'targets'];
export const MAX_PRODUCTS = 3;
/** Display precision per metric (decides ties: values equal at this precision are "similar"). */
export const PRECISION = { kcal: 0, protein: 1, density: 1, carbs: 1, sugar: 1, fat: 1, satFat: 1, fiber: 1, salt: 2 };
/** For each metric: which direction is the notable one to point out (never "better" — just the fact). */
const DIRECTION = { protein: 'max', density: 'max', fiber: 'max', sugar: 'min', salt: 'min', satFat: 'min', kcal: 'min' };

/** Category families → metrics worth showing first (a reading aid, not a health rating). Keys are stored category IDs. */
export const CATEGORY_METRICS = {
  Dairy: ['protein', 'density', 'sugar', 'kcal'],
  'Carbs & grains': ['fiber', 'salt', 'sugar'],
  Beverages: ['kcal', 'sugar'],
  'Ready meals': ['protein', 'fiber', 'salt'],
  Snacks: ['sugar', 'satFat', 'protein'],
  Meat: ['protein', 'density', 'satFat', 'salt'], Fish: ['protein', 'density', 'satFat', 'salt'], Eggs: ['protein', 'density', 'satFat'],
  Sauces: ['salt', 'sugar', 'satFat'],
  Fruit: ['fiber', 'sugar'], Vegetables: ['fiber', 'sugar']
};
const OBJECTIVE_METRICS = { protein: ['protein', 'density'], fiber: ['fiber'], sugar: ['sugar'], salt: ['salt'], energy: ['kcal'] };

const finite = v => typeof v === 'number' && Number.isFinite(v);
const round = (v, dp) => Math.round(v * 10 ** dp) / 10 ** dp;

/** Grams of protein per 100 kcal, from values for the same quantity. null when not meaningful. */
export function proteinDensity(protein, kcal) {
  if (!finite(kcal) || kcal <= 0) return null;
  if (!finite(protein) || protein < 0) return null;
  return protein / kcal * 100;
}

/** The amount to compare for a basis, or null when the product has no such amount. */
export function basisAmount(food, basis) {
  const u = food.basis?.unit;
  if (basis === 'reference') {
    if (u === 'g' || u === 'ml') return { qty: 100, unit: u };
    if (u === 'serving') return { qty: 1, unit: 'serving' };   // stored per serving: that is its reference
    return null;
  }
  if (basis === 'portion') {
    const ps = (food.portions || []).filter(p => p.qty > 0);
    const p = ps.find(x => x.isDefault) || ps[0];
    if (p) return { qty: 1, unit: 'portion:' + p.id };
    return u === 'serving' ? { qty: 1, unit: 'serving' } : null;   // never an invented portion
  }
  if (basis === 'package') {
    if (finite(food.packageQty) && food.packageQty > 0 && (u === 'g' || u === 'ml' || u === 'serving')) return { qty: food.packageQty, unit: u };
    return null;
  }
  return null;
}

/** Values of one product on one basis. Unknown nutrients stay null; density uses the product's own reference. */
export function productValues(food, basis) {
  const amount = basisAmount(food, basis);
  // Implausible data takes no part in insights: an energy mismatch affects energy and protein density;
  // negative values or impossible masses affect everything.
  const codes = plausibility(food.nutr || {}, food.basis, true);
  const implausible = codes.some(c => c === 'neg' || c === 'mass');
  const energyDoubt = implausible || codes.some(c => c === 'energy' || c === 'kj');
  const density = energyDoubt ? null : proteinDensity(food.nutr?.protein, food.nutr?.kcal);
  if (!amount) return { id: food.id, amount: null, values: { density }, implausible, energyDoubt, base: null };
  const r = nutrientsFor(food, amount);
  if (r.error) return { id: food.id, amount: null, values: { density }, implausible, energyDoubt, base: null };
  const values = { density };
  for (const m of AMOUNT_METRICS) values[m] = finite(r.nutr[m]) ? r.nutr[m] : null;
  return { id: food.id, amount, base: r.base, values, implausible, energyDoubt };   // base = {qty, unit} actually compared
}

/** Can amounts be compared directly? On the reference basis all products must share g, ml or serving. */
export function comparability(rows, basis) {
  const withAmount = rows.filter(r => r.base);
  if (withAmount.length < 2) return { ok: false, reason: 'missing' };
  if (basis === 'reference') {
    const units = new Set(withAmount.map(r => r.base.unit));
    if (units.size > 1) return { ok: false, reason: 'mixedUnits' };
    if (units.has('serving')) return { ok: false, reason: 'servings' };   // "per serving" of different products is not one quantity
  }
  return { ok: true };
}

/**
 * Compare one metric across products. Only known, plausible values take part; ties at display precision are "similar".
 * Returns { known: [ids], missing: [ids], equal, max: [ids], min: [ids], range: [lo, hi] } or null if < 2 known values.
 */
export function rankMetric(rows, metric, { amountOk = true } = {}) {
  if (metric !== 'density' && !amountOk) return null;
  const known = rows.filter(r => finite(r.values[metric]) && !r.implausible && !(metric === 'kcal' && r.energyDoubt));
  const missing = rows.filter(r => !known.includes(r)).map(r => r.id);
  if (known.length < 2) return { known: known.map(r => r.id), missing, insufficient: true };
  const dp = PRECISION[metric] ?? 1;
  const vals = known.map(r => round(r.values[metric], dp));
  const hi = Math.max(...vals), lo = Math.min(...vals);
  return {
    known: known.map(r => r.id), missing, equal: hi === lo,
    max: known.filter((_, i) => vals[i] === hi).map(r => r.id),
    min: known.filter((_, i) => vals[i] === lo).map(r => r.id),
    range: [lo, hi]
  };
}

/** Which metrics to highlight for an objective (balanced: by shared category, else a neutral standard set). */
export function focusMetrics(foods, objective) {
  if (OBJECTIVE_METRICS[objective]) return OBJECTIVE_METRICS[objective];
  if (objective !== 'balanced') return [];
  const cats = new Set(foods.map(f => f.category || 'Other'));
  if (cats.size > 1) return [];                        // different kinds of food: facts only, no preference
  return CATEGORY_METRICS[[...cats][0]] || ['protein', 'fiber', 'sugar', 'salt'];
}

/**
 * Structured, factual observations (rendered later through i18n): [{ key, params }], at most 3.
 * Never a score, never "best", never "lower energy is better".
 */
export function observations(foods, rows, basis, objective) {
  const out = [];
  const cmp = comparability(rows, basis);
  const cats = new Set(foods.map(f => f.category || 'Other'));
  if (objective === 'balanced' && cats.size > 1) return [{ key: 'cmp.obs.mixedCategories', params: {} }];
  if (objective === 'targets') return [];
  if (!cmp.ok && cmp.reason !== 'missing') out.push({ key: cmp.reason === 'mixedUnits' ? 'cmp.obs.mixedUnits' : 'cmp.obs.servings', params: {} });
  const metrics = focusMetrics(foods, objective);
  const named = new Set();
  for (const m of metrics) {
    if (out.length >= 3) break;
    const r = rankMetric(rows, m, { amountOk: cmp.ok });
    if (!r) continue;
    if (r.insufficient) { if (objective !== 'balanced') out.push({ key: 'cmp.obs.notEnough', params: { metric: m } }); continue; }
    if (r.equal) { if (objective !== 'balanced' || metrics.length === 1) out.push({ key: 'cmp.obs.similar', params: { metric: m } }); continue; }
    if (objective === 'energy' || m === 'kcal' && objective !== 'balanced') {
      out.push({ key: 'cmp.obs.range', params: { metric: m, lo: r.range[0], hi: r.range[1], loId: r.min[0], hiId: r.max[0], basis } });
      continue;
    }
    const dir = DIRECTION[m] || 'max';
    const ids = dir === 'max' ? r.max : r.min;
    if (ids.length !== 1) { out.push({ key: 'cmp.obs.similar', params: { metric: m } }); continue; }
    const prev = out.find(o => o.key === 'cmp.obs.most' && o.params.metric === 'protein' && o.params.id === ids[0]);
    if (m === 'density' && prev) { prev.key = 'cmp.obs.mostProteinBoth'; continue; }   // same product leads both: one sentence
    out.push({ key: dir === 'max' ? 'cmp.obs.most' : 'cmp.obs.least', params: { metric: m, id: ids[0], basis } });
    named.add(ids[0]);
    if (r.missing.length && objective !== 'balanced') out.push({ key: 'cmp.obs.excluded', params: { metric: m, ids: r.missing } });
  }
  const facts = out.slice(0, 3);
  // A closing line when different products stand out for different things (no overall winner).
  if (objective === 'balanced' && named.size > 1) facts.push({ key: 'cmp.obs.tradeoff', params: {} });
  return facts;
}

/** Highlight marks per cell: { [id]: { [metric]: 'most' | 'least' } } — only unique, objective-relevant values. */
export function highlights(foods, rows, basis, objective) {
  const marks = Object.fromEntries(rows.map(r => [r.id, {}]));
  if (objective === 'energy' || objective === 'targets') return marks;
  const cmp = comparability(rows, basis);
  for (const m of focusMetrics(foods, objective)) {
    if (m === 'kcal') continue;                       // energy is shown, never "won"
    const r = rankMetric(rows, m, { amountOk: cmp.ok });
    if (!r || r.insufficient || r.equal) continue;
    const dir = DIRECTION[m] || 'max', ids = dir === 'max' ? r.max : r.min;
    if (ids.length === 1) marks[ids[0]][m] = dir === 'max' ? 'most' : 'least';
  }
  return marks;
}

/** Optional context: share of today's targets for one product amount. null when there are no usable targets. */
export function targetShare(values, target) {
  if (!target) return null;
  const out = {};
  let any = false;
  for (const k of ['kcal', 'protein', 'carbs', 'fat']) {
    const t = target[k];
    out[k] = finite(t) && t > 0 && finite(values[k]) ? values[k] / t : null;
    if (out[k] != null) any = true;
  }
  return any ? out : null;
}

export { CORE };
