import { describe, it, expect } from 'vitest';
import { proteinDensity, basisAmount, productValues, comparability, rankMetric, observations, highlights, focusMetrics, targetShare } from '../src/compare.js';

const N = (kcal, protein, carbs, sugar, fat, extra = {}) => ({ kcal, protein, carbs, sugar, fat, satFat: null, fiber: null, salt: null, ...extra });
const food = (id, nutr, o = {}) => ({ id, name: id, category: 'Dairy', basis: { qty: 100, unit: 'g' }, nutr, portions: [], ...o });
// the spec's synthetic puddings (per 100 g)
const A = food('A', N(75, 10, 5, 4, 1.5), { packageQty: 200, portions: [{ id: 'pa', name: '1 pot', qty: 200, unit: 'g', isDefault: true }] });
const B = food('B', N(92, 15, 5, 3.5, 1.3), { packageQty: 125 });
const C = food('C', N(105, 12, 8, 6, 2.8));
const rows = (fs, basis = 'reference') => fs.map(f => productValues(f, basis));
const r1 = v => Math.round(v * 10) / 10;

describe('protein density', () => {
  it('matches the specification examples', () => {
    expect(r1(proteinDensity(10, 75))).toBe(13.3);
    expect(r1(proteinDensity(15, 92))).toBe(16.3);
  });
  it('known zero protein is 0; unknown or invalid inputs are unavailable', () => {
    expect(proteinDensity(0, 50)).toBe(0);
    for (const [p, k] of [[null, 75], [10, 0], [10, null], [NaN, 75], [10, Infinity], [-1, 75], [10, -5]]) expect(proteinDensity(p, k)).toBeNull();
  });
  it('is not produced from implausible data', () => {
    const bad = food('X', N(500, 10, 5, 4, 1.5));   // energy far from 4/4/9
    expect(productValues(bad, 'reference').values.density).toBeNull();
  });
});

describe('quantities', () => {
  it('scales to a known portion; zero stays zero, unknown stays unknown', () => {
    const f = food('P', N(75, 10, 5, 0, 1.5, { fiber: null }), { portions: [{ id: 'p', name: 'cup', qty: 200, unit: 'g', isDefault: true }] });
    const v = productValues(f, 'portion').values;
    expect(v.protein).toBe(20); expect(v.sugar).toBe(0); expect(v.fiber).toBeNull();
  });
  it('package uses the saved size and never falls back silently', () => {
    expect(productValues(A, 'package').base).toEqual({ qty: 200, unit: 'g' });
    expect(productValues(C, 'package').base).toBeNull();
    expect(basisAmount(C, 'portion')).toBeNull();      // no invented portion
  });
  it('grams and millilitres are not compared on amounts', () => {
    const drink = food('D', N(40, 3, 5, 5, 1), { basis: { qty: 100, unit: 'ml' } });
    const rs = rows([A, drink]);
    expect(comparability(rs, 'reference')).toEqual({ ok: false, reason: 'mixedUnits' });
    expect(rankMetric(rs, 'protein', { amountOk: false })).toBeNull();
    expect(rankMetric(rs, 'density', { amountOk: false })).toBeTruthy();   // a ratio stays comparable
  });
});

describe('observations', () => {
  it('protein objective: most protein and most protein per 100 kcal (Product B)', () => {
    const obs = observations([A, B, C], rows([A, B, C]), 'reference', 'protein');
    expect(obs).toContainEqual({ key: 'cmp.obs.mostProteinBoth', params: { metric: 'protein', id: 'B', basis: 'reference' } });
  });
  it('balanced: no score, no overall winner, a trade-off when products differ', () => {
    const obs = observations([A, B, C], rows([A, B, C]), 'reference', 'balanced');
    expect(obs.filter(o => o.key !== 'cmp.obs.tradeoff').length).toBeLessThanOrEqual(3);
    expect(obs[obs.length - 1].key).toBe('cmp.obs.tradeoff');
    expect(obs.some(o => /winner|score|best/.test(o.key))).toBe(false);
    expect(obs.some(o => o.key === 'cmp.obs.least' && o.params.metric === 'kcal' && o.params.id === 'A')).toBe(true);
  });
  it('energy objective reports a range, never "least" as an advantage', () => {
    const obs = observations([A, B, C], rows([A, B, C]), 'reference', 'energy');
    expect(obs).toEqual([{ key: 'cmp.obs.range', params: { metric: 'kcal', lo: 75, hi: 105, loId: 'A', hiId: 'C', basis: 'reference' } }]);
    expect(highlights([A, B, C], rows([A, B, C]), 'reference', 'energy')).toEqual({ A: {}, B: {}, C: {} });
  });
  it('equal values at display precision get no unique highlight', () => {
    const X = food('X', N(75, 10.0, 5, 4, 1.5)), Y = food('Y', N(75.3, 10.04, 5, 4, 1.5));
    const obs = observations([X, Y], rows([X, Y]), 'reference', 'protein');
    expect(obs[0]).toEqual({ key: 'cmp.obs.similar', params: { metric: 'protein' } });
    expect(highlights([X, Y], rows([X, Y]), 'reference', 'protein')).toEqual({ X: {}, Y: {} });
  });
  it('missing values are excluded and named, never treated as zero', () => {
    const X = food('X', N(75, 10, 5, 4, 1.5, { fiber: 3 })), Y = food('Y', N(80, 9, 5, 4, 1.5, { fiber: 5 })), Z = food('Z', N(70, 8, 5, 4, 1.5));
    const obs = observations([X, Y, Z], rows([X, Y, Z]), 'reference', 'fiber');
    expect(obs).toContainEqual({ key: 'cmp.obs.most', params: { metric: 'fiber', id: 'Y', basis: 'reference' } });
    expect(obs).toContainEqual({ key: 'cmp.obs.excluded', params: { metric: 'fiber', ids: ['Z'] } });
  });
  it('fewer than two known values: no highlight', () => {
    const X = food('X', N(75, 10, 5, 4, 1.5, { salt: 0.2 })), Y = food('Y', N(80, 9, 5, 4, 1.5));
    expect(observations([X, Y], rows([X, Y]), 'reference', 'salt')).toEqual([{ key: 'cmp.obs.notEnough', params: { metric: 'salt' } }]);
  });
  it('different kinds of food: facts only, no preference', () => {
    const bread = food('Br', N(250, 9, 45, 3, 3), { category: 'Carbs & grains' });
    expect(observations([A, bread], rows([A, bread]), 'reference', 'balanced')).toEqual([{ key: 'cmp.obs.mixedCategories', params: {} }]);
    expect(focusMetrics([A, bread], 'balanced')).toEqual([]);
  });
  it('unknown category uses the neutral standard set', () => {
    const X = food('X', N(75, 10, 5, 4, 1.5), { category: undefined }), Y = food('Y', N(80, 9, 5, 4, 1.5), { category: undefined });
    expect(focusMetrics([X, Y], 'balanced')).toEqual(['protein', 'fiber', 'sugar', 'salt']);
  });
});

describe('targets context', () => {
  it('no targets → no fabricated context', () => {
    expect(targetShare({ kcal: 100 }, null)).toBeNull();
    expect(targetShare({ kcal: 100 }, { kcal: null, protein: null })).toBeNull();
    expect(targetShare({ kcal: 150, protein: 20 }, { kcal: 2000, protein: null }).kcal).toBeCloseTo(0.075);
  });
});

describe('protein amount and density can point to different products', () => {
  it('reports both separately', () => {
    const Big = food('Big', N(200, 20, 10, 2, 10)), Lean = food('Lean', N(60, 12, 2, 1, 0.5));
    const obs = observations([Big, Lean], rows([Big, Lean]), 'reference', 'protein');
    expect(obs).toEqual([{ key: 'cmp.obs.most', params: { metric: 'protein', id: 'Big', basis: 'reference' } }, { key: 'cmp.obs.most', params: { metric: 'density', id: 'Lean', basis: 'reference' } }]);
  });
});

import en from '../src/i18n/en.js';
import ar from '../src/i18n/ar.js';
import { METRICS, OBJECTIVES } from '../src/compare.js';
describe('comparison texts', () => {
  it('exist in both languages for every metric, objective and observation', () => {
    const keys = [...METRICS.flatMap(m => ['cmp.metric.' + m, 'cmp.m.' + m]), ...OBJECTIVES.map(o => 'cmp.obj.' + o),
      ...['most', 'mostDensity', 'mostProteinBoth', 'least', 'range', 'excluded', 'similar', 'notEnough', 'tradeoff', 'mixedCategories', 'mixedUnits', 'servings'].map(k => 'cmp.obs.' + k)];
    expect(keys.filter(k => !(k in en) || !(k in ar))).toEqual([]);
  });
});
