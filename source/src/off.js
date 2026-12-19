// Optional Open Food Facts lookup. Results are only suggestions — the user confirms before saving.
// Data © Open Food Facts contributors, ODbL. https://world.openfoodfacts.org
const n = v => (v === undefined || v === null || v === '' || Number.isNaN(Number(v)) ? null : Number(v));

/** OFF category tags → NutriQuest category (first match wins, most specific first). */
const CAT_MAP = [
  [/cheeses|yogurts|quark|milks|dairies|dairy-desserts|puddings|creams/, 'Dairy'],
  [/beverages|drinks|sodas|juices|waters|lemonades/, 'Beverages'],
  [/fishes|seafood|tunas|salmons/, 'Fish'],
  [/meats|sausages|hams|poultr|chicken|turkey|beef|pork|cold-cuts/, 'Meat'],
  [/eggs/, 'Eggs'],
  [/sauces|condiments|ketchup|mayonnaises|dressings|mustards/, 'Sauces'],
  [/breads|toasts|cereals|pastas|rices|potatoes|wraps|tortillas|flours|oats|buns/, 'Carbs & grains'],
  [/pizzas|meals|prepared/, 'Ready meals'],
  [/snacks|sweets|chocolates|biscuits|chips|confectioneries|bars/, 'Snacks'],
  [/fruits/, 'Fruit'], [/vegetables|salads/, 'Vegetables']
];
export function categoryFromTags(tags = []) {
  const t = tags.join(' ');
  for (const [re, c] of CAT_MAP) if (re.test(t)) return c;
  return null;
}
/** "1 l", "500 ml", "0,33 L" → ml; "400 g" → g. */
export function unitFromQuantity(quantity, unitField, tags = []) {
  const u = String(unitField || '').toLowerCase();
  if (u === 'ml' || u === 'l' || u === 'cl') return 'ml';
  if (u === 'g' || u === 'kg') return 'g';
  if (/\d\s*(ml|cl|l)\b/i.test(quantity || '')) return 'ml';
  if (/\d\s*(g|kg)\b/i.test(quantity || '')) return 'g';
  return tags.some(x => /beverages|milks|drinks|juices/.test(x)) ? 'ml' : 'g';
}
const STORES = [[/lidl/i, 'Lidl'], [/aldi/i, 'Aldi'], [/netto/i, 'Netto'], [/rewe/i, 'REWE'], [/kaufland/i, 'Kaufland'], [/edeka/i, 'Edeka'], [/penny/i, 'Penny'], [/\bdm\b/i, 'dm'], [/ikea/i, 'IKEA']];

const FIELDS = 'code,product_name,product_name_de,brands,quantity,product_quantity,product_quantity_unit,nutriments,image_front_small_url,categories_tags,stores,serving_size,serving_quantity';

export async function lookupOFF(code) {
  if (!/^\d{8,14}$/.test(code)) return null;
  const url = `https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${FIELDS}`;
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
  const r = await fetch(url, { signal: ctl.signal }); clearTimeout(t);
  if (!r.ok) return null;
  const j = await r.json();
  if (j.status !== 1 || !j.product) return null;
  return fromOFF(j.product);
}

export function fromOFF(p) {
  const m = p.nutriments || {};
  let kcal = n(m['energy-kcal_100g']);
  if (kcal === null && n(m['energy-kj_100g']) !== null) kcal = Math.round(n(m['energy-kj_100g']) / 4.184 * 10) / 10;
  const tags = p.categories_tags || [];
  const unit = unitFromQuantity(p.quantity, p.product_quantity_unit, tags);
  let pq = n(p.product_quantity);
  if (pq !== null && /^(l)$/i.test(p.product_quantity_unit || '')) pq *= 1000;
  const store = (STORES.find(([re]) => re.test(p.stores || '')) || [])[1] || '';
  const sq = n(p.serving_quantity);
  return {
    code: p.code,
    servingQty: sq > 0 && sq < 5000 ? sq : null,
    servingLabel: (p.serving_size || '').trim(),
    name: (p.product_name_de || p.product_name || '').trim(),
    brand: (p.brands || '').split(',')[0].trim(),
    retailer: store,
    category: categoryFromTags(tags),
    basis: { qty: 100, unit },
    packageQty: pq,
    imageUrl: /^https:\/\//.test(p.image_front_small_url || '') ? p.image_front_small_url : null,
    nutr: {
      kcal, protein: n(m.proteins_100g), carbs: n(m.carbohydrates_100g), fat: n(m.fat_100g), sugar: n(m.sugars_100g),
      satFat: n(m['saturated-fat_100g']), fiber: n(m.fiber_100g), salt: n(m.salt_100g)
    }
  };
}

/** Text search on Open Food Facts (German products first). Returns up to 12 suggestions. */
export async function searchOFF(query) {
  const q = query.trim(); if (q.length < 2) return [];
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=12&cc=de&fields=${FIELDS}`;
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 10000);
  const r = await fetch(url, { signal: ctl.signal }); clearTimeout(t);
  if (!r.ok) throw new Error('search failed');
  const j = await r.json();
  return (j.products || []).map(fromOFF).filter(x => x.name);
}
