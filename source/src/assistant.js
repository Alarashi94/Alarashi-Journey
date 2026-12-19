// Smart Nutrition Assistant — pure calculation engine (no DOM, no storage). Tests: tests/assistant.test.js
// Goal: suggest realistic amounts of the user's own foods that fill today's remaining targets,
// balancing energy, protein, carbs and fat together. Going over a target costs more than staying under.
import { nutrientsFor } from './calc.js';
import { t } from './i18n/index.js';
import { parsePortion } from './units.js';

export const KEYS = ['kcal', 'protein', 'carbs', 'fat'];
const FLOOR = { kcal: 150, protein: 15, carbs: 15, fat: 6 };   // scale for tiny remaining amounts
const TOL = { kcal: 50, protein: 5, carbs: 6, fat: 4 };      // "close enough"
const OVER = 2;                                              // overshoot weight

export function remaining(target, consumed) {
  const r = {};
  for (const k of KEYS) r[k] = Math.max(0, (target?.[k] || 0) - (consumed?.[k] || 0));
  return r;
}

export const eligible = f => !f.archived && f.basis?.qty > 0 && KEYS.every(k => f.nutr?.[k] != null) && f.nutr.kcal > 0;

const WHOLE = new Set(['piece', 'slice', 'bar', 'can', 'bottle', 'pot', 'pack', 'plate', 'glass']);
/** The food's usual amount in its base unit: default portion, else one serving. 0 = unknown (no preference applied). */
export function usualAmount(f) {
  const p = (f.portions || []).find(x => x.isDefault && x.unit === f.basis.unit && x.qty > 0) || (f.portions || []).find(x => x.unit === f.basis.unit && x.qty > 0);
  if (p) return p.qty;
  return f.basis.unit === 'serving' ? 1 : 0;
}

/** Name an option by what is actually in it: the two foods that bring the most energy. */
export const optionName = (r, sep = ' + ', n = 2) => r.items.slice().sort((a, b) => (b.nutr.kcal || 0) - (a.nutr.kcal || 0)).slice(0, n).map(x => x.food.name).join(sep);
/** Distinct names for a set of options: add foods until every name differs. */
export function optionNames(results, sep = ' + ') {
  for (let n = 2; n <= 4; n++) {
    const names = results.map(r => optionName(r, sep, n));
    if (new Set(names).size === names.length || n === 4) return names;
  }
}

/** Quantity range in the food's base unit, plus rounding step. */
export function bounds(f) {
  const u = f.basis.unit;
  if (u === 'serving') { const max = Math.min(4, f.packageQty > 0 ? f.packageQty : 3); return { unit: u, min: 0.5, max, step: 0.5 }; }
  const cap = u === 'ml' ? 750 : 450;
  const max = f.packageQty > 0 ? Math.min(f.packageQty, cap * 1.5) : cap;
  return { unit: u, min: u === 'ml' ? 50 : 15, max, step: u === 'ml' ? 10 : 5 };
}
const perUnit = f => Object.fromEntries(KEYS.map(k => [k, f.nutr[k] / f.basis.qty]));

function makeObjective(rem, items) {
  const scale = Object.fromEntries(KEYS.map(k => [k, Math.max(rem[k], FLOOR[k])]));
  return qs => {
    let pen = 0;
    for (const k of KEYS) {
      let s = 0; for (let i = 0; i < items.length; i++) s += qs[i] * items[i].v[k];
      const r = (s - rem[k]) / scale[k];
      pen += r < 0 ? r * r : (OVER * r) * (OVER * r);
    }
    for (let i = 0; i < items.length; i++) {
      pen += 0.01 * qs[i] / items[i].b.max;   // prefer smaller amounts
      // Practical amounts: a gentle cost beyond ~2× the food's usual portion (a preference, not a limit — the user can still set any amount).
      const c = items[i].usual;
      if (c > 0 && qs[i] > 2 * c) { const x = qs[i] / c - 2; pen += 0.12 * x * x; }
    }
    return pen;
  };
}

/** Continuous optimum by coordinate descent (objective is convex in each quantity). */
function optimize(obj, items, locked = {}) {
  const qs = items.map((it, i) => locked[i] ?? 0);
  for (let iter = 0; iter < 30; iter++) {
    let moved = 0;
    for (let i = 0; i < items.length; i++) {
      if (locked[i] != null) continue;
      let lo = 0, hi = items[i].b.max;
      for (let t = 0; t < 36; t++) {
        const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
        qs[i] = m1; const f1 = obj(qs); qs[i] = m2; const f2 = obj(qs);
        if (f1 <= f2) hi = m2; else lo = m1;
      }
      const nq = (lo + hi) / 2; moved += Math.abs(nq - qs[i]); qs[i] = nq;
    }
    if (moved < 0.5) break;
  }
  return qs;
}

function totalsOf(items, qs) {
  const t = Object.fromEntries(KEYS.map(k => [k, 0]));
  items.forEach((it, i) => KEYS.forEach(k => { t[k] += qs[i] * it.v[k]; }));
  return t;
}

export function status(rem, tot) {
  const out = {};
  for (const k of KEYS) {
    const d = tot[k] - rem[k], tol = Math.max(TOL[k], rem[k] * 0.1);
    out[k] = { diff: d, state: Math.abs(d) <= tol ? 'ok' : d < 0 ? 'under' : 'over' };
  }
  return out;
}

function explain(rem, st) {
  const L = k => t('assist.word.' + k);
  const list = ks => ks.map(L).join(t('list.and'));
  const over = KEYS.filter(k => st[k].state === 'over'), under = KEYS.filter(k => st[k].state === 'under');
  if (!over.length && !under.length) return null;
  if (!over.length && under.length === 1 && under[0] === 'kcal') {
    const macroKcal = 4 * rem.protein + 4 * rem.carbs + 9 * rem.fat;
    if (macroKcal < rem.kcal - 30) return t('assist.note.kcalOnly', { rem: Math.round(rem.kcal), mk: Math.round(macroKcal) });
  }
  if (over.length && under.length) return t('assist.note.conflict', { under: list(under), over: list(over) });
  if (under.length) return t('assist.note.under', { under: list(under) });
  return t('assist.note.over', { over: list(over) });
}

/** Build a result for a fixed set of foods. `locked` maps index → base quantity the user set. */
export function solve(rem, foods, locked = {}) {
  let items = foods.map(f => ({ f, b: bounds(f), v: perUnit(f), usual: usualAmount(f) }));
  let lockedIdx = { ...locked };
  const obj = makeObjective(rem, items);
  let qs = optimize(obj, items, lockedIdx);
  // Round: products with a saved portion use ½-portion steps when that fits about as well; others 5 g / 10 ml / ½ serving.
  const grid = items.map(it => {
    const fits = (it.f.portions || []).filter(x => x.unit === it.b.unit && x.qty > 0);
    const p = fits.find(x => x.isDefault) || fits[0];   // the user's default portion first
    if (!p) return { step: it.b.step, min: it.b.min };
    const whole = WHOLE.has(parsePortion(p.name)?.unit);   // pieces, slices, cans… come in whole units
    return whole ? { step: p.qty, min: p.qty, portion: p } : { step: p.qty / 2, min: p.qty / 2, portion: p };
  });
  const snap = (i, q) => { const g = grid[i]; if (q < g.min * 0.6) return 0; return Math.min(items[i].b.max + (g.portion ? g.portion.qty : 0), Math.max(g.min, Math.round(q / g.step) * g.step)); };
  let q2 = qs.map((q, i) => lockedIdx[i] != null ? lockedIdx[i] : snap(i, q));
  // portion vs. grams: keep the portion amount unless grams fit clearly better
  items.forEach((it, i) => {
    if (!grid[i].portion || lockedIdx[i] != null || !q2[i]) return;
    const g = Math.max(it.b.min, Math.round(qs[i] / it.b.step) * it.b.step);
    const tP = obj(q2), t = q2.slice(); t[i] = g; const tG = obj(t);
    if (tG < tP - 0.08) { q2 = t; grid[i] = { step: it.b.step, min: it.b.min }; }
  });
  for (let pass = 0; pass < 25; pass++) {   // greedy polish on the grid
    let best = obj(q2), bi = -1, bq = 0;
    items.forEach((it, i) => {
      if (lockedIdx[i] != null) return;
      const st = grid[i].step;
      for (const d of [-st, st, -2 * st, 2 * st]) {
        const nq = q2[i] + d; if (nq < 0 || nq > it.b.max + (grid[i].portion ? grid[i].portion.qty : 0) || (nq > 0 && nq < grid[i].min)) continue;
        const t = q2.slice(); t[i] = nq; const v = obj(t); if (v < best - 1e-9) { best = v; bi = i; bq = nq; }
      }
    });
    if (bi < 0) break; q2[bi] = bq;
  }
  const rounded = q2.map((q, i) => grid[i].portion && q > 0 && Math.abs(q / grid[i].portion.qty * 2 - Math.round(q / grid[i].portion.qty * 2)) < 1e-6
    ? { portion: grid[i].portion, n: q / grid[i].portion.qty } : {});
  const keep = q2.map((q, i) => q > 0 || lockedIdx[i] != null);
  const used = items.filter((_, i) => keep[i]), uq = q2.filter((_, i) => keep[i]), ur = rounded.filter((_, i) => keep[i]);
  const tot = totalsOf(used, uq);
  const st = status(rem, tot);
  return {
    items: used.map((it, i) => {
      const p = ur[i].portion ? ur[i] : null;
      const amount = p ? { qty: p.n, unit: 'portion:' + p.portion.id } : { qty: uq[i], unit: it.b.unit };
      return { food: it.f, base: uq[i], amount, nutr: nutrientsFor(it.f, amount).nutr };
    }),
    totals: tot, status: st, score: obj(q2), note: explain(rem, st)
  };
}

/**
 * Suggest up to `max` combinations.
 * selected: foods the user has available (always included); library: all foods (searched when useLibrary).
 */
export function suggest(rem, { selected = [], library = [], useLibrary = true, max = 3 } = {}) {
  if (rem.kcal < 50) return { done: true, results: [] };
  const sel = selected.filter(eligible);
  const skipped = selected.filter(f => !eligible(f));
  const base0 = makeObjective(rem, [])([]);
  const combos = [];
  if (sel.length) combos.push(sel);
  if (useLibrary) {
    const pool = library.filter(f => eligible(f) && !sel.some(s => s.id === f.id) && f.type !== 'recipe');
    const ranked = pool.map(f => ({ f, s: solve(rem, [...sel, f]).score })).filter(x => x.s < base0).sort((a, b) => a.s - b.s);
    const top = ranked.slice(0, 9).map(x => x.f);
    for (const f of top) combos.push([...sel, f]);
    if (sel.length < 3) for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++) combos.push([...sel, top[i], top[j]]);
    if (sel.length === 0) for (let i = 0; i < 6 && i < top.length; i++) for (let j = i + 1; j < 6 && j < top.length; j++) for (let k = j + 1; k < 6 && k < top.length; k++) combos.push([top[i], top[j], top[k]]);
  }
  const seen = new Set(), results = [];
  for (const c of combos) {
    const r = solve(rem, c);
    if (!r.items.length) continue;
    const key = r.items.map(x => x.food.id).sort().join('|');
    if (seen.has(key)) continue; seen.add(key);
    r.rank = r.score + 0.015 * r.items.length;            // prefer fewer foods when equally good
    results.push(r);
  }
  results.sort((a, b) => a.rank - b.rank);
  return { done: false, results: results.slice(0, max), skipped };
}

/** Recompute totals after the user edits amounts (no re-optimisation). */
export function retotal(rem, items) {
  const tot = Object.fromEntries(KEYS.map(k => [k, 0]));
  for (const it of items) for (const k of KEYS) tot[k] += it.nutr?.[k] || 0;
  const st = status(rem, tot);
  return { totals: tot, status: st, note: explain(rem, st) };
}
