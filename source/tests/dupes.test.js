import { it, expect } from 'vitest';
import { findSimilar } from '../src/dupes.js';
import { FOODS } from './fixtures/foods.js';
it('flags only real duplicates (synthetic library)', () => {
  const pairs = new Set();
  for (const f of FOODS) for (const s of findSimilar(f, FOODS)) pairs.add([f.name, s.food.name].sort().join(' ⇄ '));
  const list = [...pairs];
  const has = (a, b) => list.some(x => x.includes(a) && x.includes(b));
  expect(has('Wholegrain Toast', 'Toast Bread Wholegrain')).toBe(true);
  expect(has('Cheese Snack', 'Fish Snack')).toBe(false);
  expect(has('XXL Protein Pudding', 'Test Protein Pudding')).toBe(false);
  expect(has('Cheese Snack', 'Test Protein Pudding')).toBe(false);
});
it('same barcode is always a duplicate', () => {
  const scan = { name: 'Totally different name', barcode: '4000000000011', nutr: FOODS[0].nutr, basis: FOODS[0].basis };
  expect(findSimilar(scan, FOODS).map(s => [s.food.id, s.why])).toContainEqual(['a1', 'barcode']);
});
