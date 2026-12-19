// Duplicate detection. Rules (agreed 8 Dec):
//   same barcode                                   → strong   ("same barcode")
//   same normalized name (brand/shop words removed) → possible ("same name")
//   similar name AND matching nutrition values     → strong   ("same name & values")
//   similar name only / matching values only       → never suggested
// Nothing is ever merged automatically.

const STOP = new Set(['lidl', 'aldi', 'netto', 'rewe', 'ikea', 'edeka', 'kaufland', 'penny', 'milbona', 'milsani', 'dulano', 'mcennedy', 'alpenfest',
  'grill', 'meister', 'mit', 'und', 'the', 'and', 'von', 'der', 'die', 'das']);

export function tokens(name, extra = []) {
  const skip = new Set([...STOP, ...extra.flatMap(x => String(x || '').toLowerCase().split(/\s+/))]);
  return String(name || '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length >= 3 && !skip.has(w));
}
const normName = f => tokens(f.name, [f.brand, f.retailer]).sort().join(' ');

/** Share of the shorter name's words that appear in the other name (compound words count: "vollkorntoast" ⊃ "toast"). */
export function nameSimilarity(a, b) {
  const wa = tokens(a.name, [a.brand, a.retailer]), wb = tokens(b.name, [b.brand, b.retailer]);
  if (!wa.length || !wb.length) return 0;
  const [s, l] = wa.length <= wb.length ? [wa, wb] : [wb, wa];
  const hit = s.filter(w => l.some(x => x === w || (w.length >= 4 && x.includes(w)) || (x.length >= 4 && w.includes(x)))).length;
  return hit / s.length;
}

const close = (a, b) => a != null && b != null && Math.abs(a - b) <= Math.max(0.5, Math.abs(b) * 0.03);
export function sameValues(a, b) {
  if (a.basis.unit !== b.basis.unit || a.basis.qty !== b.basis.qty) return false;
  return ['kcal', 'protein', 'carbs', 'fat'].every(k => close(a.nutr?.[k], b.nutr?.[k]));
}

export function findSimilar(food, foods) {
  const out = [];
  const nn = normName(food);
  for (const f of foods) {
    if (f.id === food.id || f.type === 'recipe') continue;
    if (food.barcode && f.barcode && String(food.barcode) === String(f.barcode)) { out.push({ food: f, score: 3, why: 'barcode' }); continue; }
    const sim = nameSimilarity(food, f);
    if (sim >= 0.75 && sameValues(food, f)) { out.push({ food: f, score: 3, why: 'nameValues' }); continue; }
    if (nn && nn === normName(f)) out.push({ food: f, score: 2, why: sameValues(food, f) ? 'nameValues' : 'nameCheck' });
  }
  return out.sort((a, b) => b.score - a.score || (a.food.archived ? 1 : 0) - (b.food.archived ? 1 : 0)).slice(0, 3);
}
