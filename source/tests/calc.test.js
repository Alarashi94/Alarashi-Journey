import { describe, it, expect } from 'vitest';
import { nutrientsFor, totals, sugarBand, macroKcal, parseNum, plausibility, recipeNutrients, addDays, daysBetween, localDate } from '../src/calc.js';

const pudding = {
  basis: { qty: 100, unit: 'g' },
  nutr: { kcal: 76, protein: 10, carbs: 5.2, fat: 1.5, sugar: 4, satFat: null, fiber: null, salt: null },
  portions: [{ id: 'cup', name: '1 cup (200 g)', qty: 200, unit: 'g' }]
};

describe('portion maths', () => {
  it('one 200 g pudding cup matches the workbook', () => {
    const r = nutrientsFor(pudding, { qty: 1, unit: 'portion:cup' }).nutr;
    expect(r.kcal).toBeCloseTo(152); expect(r.protein).toBeCloseTo(20); expect(r.carbs).toBeCloseTo(10.4);
    expect(r.fat).toBeCloseTo(3); expect(r.sugar).toBeCloseTo(8);
  });
  it('half and double portions', () => {
    expect(nutrientsFor(pudding, { qty: 0.5, unit: 'portion:cup' }).nutr.kcal).toBeCloseTo(76);
    expect(nutrientsFor(pudding, { qty: 2, unit: 'portion:cup' }).nutr.protein).toBeCloseTo(40);
  });
  it('per 100 ml drink in ml', () => {
    const drink = { basis: { qty: 100, unit: 'ml' }, nutr: { kcal: 60, protein: 8 }, portions: [{ id: 'b', name: 'bottle', qty: 330, unit: 'ml' }] };
    expect(nutrientsFor(drink, { qty: 1, unit: 'portion:b' }).nutr.kcal).toBeCloseTo(198);
  });
  it('never assumes grams equal millilitres', () => {
    const drink = { basis: { qty: 100, unit: 'ml' }, nutr: { kcal: 60 }, portions: [] };
    expect(nutrientsFor(drink, { qty: 100, unit: 'g' }).error).toMatch(/density/);
  });
  it('serving-only food logs in servings', () => {
    const bar = { basis: { qty: 1, unit: 'serving' }, nutr: { kcal: 210, protein: 20 }, portions: [] };
    expect(nutrientsFor(bar, { qty: 2, unit: 'serving' }).nutr.kcal).toBe(420);
  });
  it('rejects zero/negative quantities', () => {
    expect(nutrientsFor(pudding, { qty: 0, unit: 'g' }).error).toBeTruthy();
    expect(nutrientsFor(pudding, { qty: -5, unit: 'g' }).error).toBeTruthy();
  });
  it('unknown sugar stays unknown', () => {
    const toast = { basis: { qty: 100, unit: 'g' }, nutr: { kcal: 250, protein: 8.5, carbs: 42, fat: 4, sugar: null }, portions: [] };
    const e = nutrientsFor(toast, { qty: 100, unit: 'g' }).nutr;
    expect(e.sugar).toBeNull();
    const t = totals([{ nutr: e }, { nutr: { sugar: 3 } }]);
    expect(t.sugar.value).toBe(3); expect(t.sugar.incomplete).toBe(true);
  });
});

describe('sugar bands', () => {
  it.each([[29.9, 'green'], [30, 'yellow'], [50, 'yellow'], [50.1, 'red'], [null, 'unknown']])('%s g → %s', (v, band) => {
    expect(sugarBand(v, 30, 50)).toBe(band);
  });
});

describe('profiles', () => {
  it('4/4/9 mismatch is reported, values untouched', () => {
    expect(macroKcal({ protein: 175, carbs: 140, fat: 55 })).toBe(1755);
    expect(macroKcal({ protein: 175, carbs: 185, fat: 50 })).toBe(1890);
  });
});

describe('parsing & plausibility', () => {
  it('parses decimal comma and units', () => {
    expect(parseNum('7,7')).toBe(7.7); expect(parseNum('7.7g')).toBe(7.7); expect(parseNum('')).toBeNull(); expect(parseNum('abc')).toBeNull();
  });
  it('flags the ketchup energy typo', () => {
    expect(plausibility({ kcal: 1.7, protein: 1.7, carbs: 6.7, fat: 0.1 }, { qty: 100, unit: 'g' })[0]).toMatch(/differs/);
  });
});

describe('workbook day reproduces Excel totals', () => {
  const F = (kcal, protein, carbs, fat, sugar) => ({ basis: { qty: 100, unit: 'g' }, nutr: { kcal, protein, carbs, fat, sugar }, portions: [] });
  const eggs = F(140, 12, 1, 10, 0), roul = F(109, 19, 1, 3, 1), pot = F(77, 2, 17, 0.1, null), chick = F(165, 31, 0, 3.5, 0);
  const toastSlice = { basis: { qty: 1, unit: 'serving' }, nutr: { kcal: 62, protein: 2.1, carbs: 10.5, fat: 1, sugar: null }, portions: [] };
  const wrap = { basis: { qty: 1, unit: 'serving' }, nutr: { kcal: 180, protein: 5.8, carbs: 32.2, fat: 2.7, sugar: 3.5 }, portions: [] };
  const e = [
    nutrientsFor(eggs, { qty: 120, unit: 'g' }), nutrientsFor(toastSlice, { qty: 4, unit: 'serving' }),
    nutrientsFor(roul, { qty: 200, unit: 'g' }), nutrientsFor(pot, { qty: 250, unit: 'g' }),
    nutrientsFor(chick, { qty: 200, unit: 'g' }), nutrientsFor(wrap, { qty: 2, unit: 'serving' })
  ];
  const t = totals(e);
  it('matches', () => {
    expect(t.kcal.value).toBeCloseTo(1516.5); expect(t.protein.value).toBeCloseTo(139.4);
    expect(t.carbs.value).toBeCloseTo(152.1); expect(t.fat.value).toBeCloseTo(34.65);
    expect(t.sugar.value).toBeCloseTo(9); expect(t.sugar.incomplete).toBe(true);
  });
});

describe('recipes & dates', () => {
  it('divides by yield', () => {
    const r = recipeNutrients([{ nutr: { kcal: 400, protein: 40 } }, { nutr: { kcal: 200, protein: 10 } }], 4, 'serving');
    expect(r.nutr.kcal).toBe(150); expect(r.nutr.protein).toBe(12.5);
  });
  it('handles DST boundaries in Berlin', () => {
    expect(addDays('2026-03-28', 1)).toBe('2026-03-29'); expect(addDays('2026-10-25', 1)).toBe('2026-10-26');
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
    expect(localDate(new Date('2026-12-06T23:30:00Z'), 'Europe/Berlin')).toBe('2026-12-07');
  });
});
