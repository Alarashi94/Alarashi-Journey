// Synthetic products for tests — invented values, no personal data.
const N = (kcal, protein, carbs, fat, sugar) => ({ kcal, protein, carbs, fat, sugar, satFat: null, fiber: null, salt: null });
const f = (id, name, nutr, extra = {}) => ({ id, name, brand: '', retailer: '', category: 'Other', type: 'ingredient', basis: { qty: 100, unit: 'g' }, nutr, portions: [], archived: false, ...extra });
export const FOODS = [
  f('a1', 'Test Protein Pudding Schoko', N(75, 10, 6, 1.5, 5), { barcode: '4000000000011', portions: [{ id: 'p1', name: '1 cup', qty: 200, unit: 'g', isDefault: true }] }),
  f('a2', 'Discounter Protein Pudding Chocolate', N(75, 10, 6, 1.5, 5)),            // same values, similar name → candidate
  f('a3', 'Wholegrain Toast', N(250, 9, 42, 4, 3), { barcode: '4000000000028' }),
  f('a4', 'Toast Bread Wholegrain', N(250, 9, 42, 4, 3)),                             // same values + same words → candidate
  f('a5', 'Cheese Snack', N(300, 20, 2, 24, 1)),
  f('a6', 'Fish Snack', N(300, 20, 2, 24, 1)),                                        // same values, different food → not a duplicate
  f('a7', 'XXL Protein Pudding', N(90, 12, 8, 1, 7)),                                  // similar name, different values
  f('a8', 'Basmati Rice cooked', N(130, 2.7, 28, 0.3, 0.1)),
  f('a9', 'Chicken Breast', N(110, 23, 0, 1.5, 0)),
  f('a10', 'Olive Oil', N(884, 0, 0, 100, 0)),
  f('a11', 'Greek Yogurt', N(97, 9, 4, 5, 4)),
  f('a12', 'Banana', N(89, 1.1, 23, 0.3, 12)),
  f('a13', 'Hummus', N(166, 8, 14, 10, 0.3)),
  f('a14', 'Lentils cooked', N(116, 9, 20, 0.4, 1.8)),
  f('a15', 'Incomplete Bar', N(400, 10, null, 15, 30))
];
// Build a bigger library by varying the base foods (for the timing test).
export const BIG_LIBRARY = Array.from({ length: 120 }, (_, i) => {
  const b = FOODS[i % 14];
  return { ...b, id: 'big' + i, name: b.name + ' #' + i, nutr: { ...b.nutr, kcal: b.nutr.kcal + (i % 7) } };
});
