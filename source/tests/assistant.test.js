import { describe, it, expect } from 'vitest';
import { BIG_LIBRARY } from './fixtures/foods.js';
import { suggest, solve, remaining, eligible, retotal } from '../src/assistant.js';
const F = (id, name, kcal, protein, carbs, fat, extra = {}) => ({ id, name, basis: { qty: 100, unit: 'g' }, nutr: { kcal, protein, carbs, fat, sugar: null }, portions: [], ...extra });
const rice = F('rice', 'Rice cooked', 130, 2.7, 28, 0.3);
const banana = F('banana', 'Banana', 89, 1.1, 23, 0.3);
const chicken = F('chicken', 'Chicken', 165, 31, 0, 3.6);
const pudding = F('pud', 'Protein pudding', 76, 10, 5.2, 1.5, { packageQty: 200, portions: [{ id: 'cup', name: '1 cup (200 g)', qty: 200, unit: 'g' }] });
const mayo = F('mayo', 'Mayo', 680, 1, 2, 75);

describe('assistant', () => {
  it('fills a carb gap with selected rice + banana', () => {
    const r = solve({ kcal: 230, protein: 0, carbs: 50, fat: 15 }, [rice, banana]);
    expect(r.totals.carbs).toBeGreaterThan(44); expect(r.totals.carbs).toBeLessThan(56);
    expect(r.totals.kcal).toBeLessThan(260);
  });
  it('balances: protein gap prefers chicken/pudding, avoids mayo', () => {
    const s = suggest({ kcal: 400, protein: 45, carbs: 20, fat: 8 }, { library: [rice, banana, chicken, pudding, mayo] });
    const names = s.results[0].items.map(i => i.food.id);
    expect(names).not.toContain('mayo');
    expect(s.results[0].status.protein.state).not.toBe('under');
    expect(s.results[0].totals.fat).toBeLessThan(15);
  });
  it('snaps to saved portions', () => {
    const r = solve({ kcal: 160, protein: 20, carbs: 10, fat: 3 }, [pudding]);
    expect(r.items[0].amount.unit).toBe('portion:cup'); expect(r.items[0].amount.qty).toBe(1);
  });
  it('explains when targets conflict', () => {
    const r = solve({ kcal: 500, protein: 0, carbs: 0, fat: 2 }, [mayo]);
    expect(r.items.length === 0 || r.note).toBeTruthy();
  });
  it('nothing left → no suggestions', () => {
    expect(suggest({ kcal: 20, protein: 30, carbs: 0, fat: 0 }, { library: [chicken] }).done).toBe(true);
  });
  it('incomplete products are excluded', () => {
    expect(eligible({ ...rice, nutr: { ...rice.nutr, fat: null } })).toBe(false);
    const s = suggest({ kcal: 300, protein: 10, carbs: 50, fat: 5 }, { selected: [{ ...rice, id: 'x', nutr: { ...rice.nutr, fat: null } }], library: [banana] });
    expect(s.skipped.length).toBe(1);
  });
  it('remaining never negative', () => {
    expect(remaining({ kcal: 1700, protein: 175, carbs: 140, fat: 55 }, { kcal: 1800, protein: 100, carbs: 150, fat: 40 })).toEqual({ kcal: 0, protein: 75, carbs: 0, fat: 15 });
  });
  it('works on a large synthetic library in reasonable time', () => {
    const foods = BIG_LIBRARY;
    const t0 = performance.now();
    const s = suggest({ kcal: 550, protein: 35, carbs: 50, fat: 15 }, { library: foods });
    const ms = performance.now() - t0;
    console.log(`${ms.toFixed(0)} ms`); s.results.forEach(r => console.log(r.items.map(i => `${i.food.name} ${i.amount.unit.startsWith('portion') ? i.amount.qty + '×portion' : Math.round(i.base) + i.amount.unit}`).join(' + '), '→', Object.entries(r.totals).map(([k, v]) => k + ' ' + Math.round(v)).join(', '), r.note || ''));
    expect(s.results.length).toBeGreaterThan(0); expect(ms).toBeLessThan(3000);
  });
});

import { optionNames } from '../src/assistant.js';
describe('option names', () => {
  it('are built from the foods and always distinct', () => {
    const r = names => ({ items: names.map((n, i) => ({ food: { name: n }, nutr: { kcal: 100 - i } })) });
    const out = optionNames([r(['Rice', 'Lentils', 'Banana']), r(['Rice', 'Lentils', 'Hummus']), r(['Lentils', 'Banana'])]);
    expect(new Set(out).size).toBe(3);
    expect(out[2]).toBe('Lentils + Banana');
  });
});
