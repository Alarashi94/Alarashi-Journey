// Write operations shared by screens.
import { db, uid, now, put, get, del, ensureDay, changed, all } from './db.js';
import { nutrientsFor, amountLabel, NUTRIENTS as NUTS } from './calc.js';
import { evaluate } from './game.js';
import { t, fmtDate, numLocale } from './i18n/index.js';

/* tiny event bus for toasts / unlock popups */
const subs = new Set();
export const bus = { on(f) { subs.add(f); return () => subs.delete(f); }, emit(e) { subs.forEach(f => f(e)); } };
export const toast = (text, undo) => bus.emit({ type: 'toast', text, undo });

export async function afterChange() {
  const unlocked = await evaluate();
  unlocked.forEach(a => bus.emit({ type: 'unlock', a }));
}

export function mealForNow(d = new Date()) {
  const h = d.getHours();
  return h < 10.5 ? 'breakfast' : h < 15 ? 'lunch' : h < 21 ? 'dinner' : 'snacks';
}
// [key, localized name] pairs; the name is read at render time so a language switch updates it.
const mealPair = k => Object.defineProperty([k], 1, { get: () => t('meal.' + k), enumerable: true });
export const MEALS = ['breakfast', 'lunch', 'dinner', 'snacks'].map(mealPair);
export const mealName = k => t('meal.' + k);

/** Default amount for a food: last used → default portion → 100 g/ml → 1 serving. */
export function defaultAmount(food) {
  if (food.lastAmount && (!food.lastAmount.unit.startsWith('portion:') || food.portions?.some(p => 'portion:' + p.id === food.lastAmount.unit))) return food.lastAmount;
  const p = food.portions?.find(x => x.isDefault) || food.portions?.[0];
  if (p) return { qty: 1, unit: 'portion:' + p.id };
  return food.basis.unit === 'serving' ? { qty: 1, unit: 'serving' } : { qty: 100, unit: food.basis.unit };
}

/** Diary entry with an immutable snapshot of what was eaten. */
export async function logFood(food, amount, date, meal, { quiet } = {}) {
  const r = nutrientsFor(food, amount);
  if (r.error) throw new Error(r.error);
  await ensureDay(date);
  const e = {
    id: uid(), date, meal, foodId: food.id, foodName: food.name, foodVersion: food.version || 1, photoId: food.photoFront || null,
    imageUrl: food.imageUrl || null, amount, label: amountLabel(food, amount), base: r.base, nutr: r.nutr, createdAt: now()
  };
  const d = await db();
  const tx = d.transaction(['entries', 'foods'], 'readwrite');
  await tx.objectStore('entries').put(e);
  const f = await tx.objectStore('foods').get(food.id);
  if (f) { f.lastAmount = amount; f.lastUsed = now(); f.useCount = (f.useCount || 0) + 1; await tx.objectStore('foods').put(f); }
  await tx.done;
  changed();
  if (!quiet) toast(t('toast.logged', { name: food.name, kcal: Math.round(r.nutr.kcal ?? 0) }), async () => { await del('entries', e.id); });
  afterChange();
  return e;
}

export async function updateEntry(entry, food, amount, meal) {
  let next = { ...entry, meal, updatedAt: now() };
  if (food && amount) {
    const r = nutrientsFor(food, amount); if (r.error) throw new Error(r.error);
    next = { ...next, amount, label: amountLabel(food, amount), base: r.base, nutr: r.nutr, foodVersion: food.version || 1 };
  }
  await put('entries', next);
}
export async function deleteEntry(entry) {
  await del('entries', entry.id);
  toast(t('toast.removed', { name: entry.foodName }), async () => { await put('entries', entry); });
}

/** Saving a product bumps its version; existing diary entries keep their snapshots. */
export async function saveFood(food) {
  const prev = food.id ? await get('foods', food.id) : null;
  const f = { ...food, id: food.id || uid(), version: (prev?.version || 0) + 1, updatedAt: now(), createdAt: prev?.createdAt || now() };
  if (f.barcode) f.barcode = String(f.barcode).trim() || undefined;
  await put('foods', f);
  afterChange();
  return f;
}

export async function copyMeal(fromDate, meal, toDate, toMeal) {
  const src = (await db()).getAllFromIndex('entries', 'date', fromDate);
  const list = (await src).filter(e => e.meal === meal);
  await ensureDay(toDate);
  const ids = [];
  for (const e of list) { const id = uid(); ids.push(id); await (await db()).put('entries', { ...e, id, date: toDate, meal: toMeal || meal, createdAt: now(), copiedFrom: e.id }); }
  changed(); afterChange();
  return ids;   // the new entries only — appended, never replacing anything
}

/** Undo a copy: removes exactly the entries it created (later, unrelated entries are untouched). */
export async function removeEntries(ids) {
  const d = await db();
  for (const id of ids) await d.delete('entries', id);
  changed(); afterChange();
}

export async function logCombo(combo, date, meal) {
  const foods = await all('foods');
  let n = 0, skipped = [];
  for (const it of combo.items) {
    const f = foods.find(x => x.id === it.foodId);
    if (!f || f.archived) { skipped.push(it.name); continue; }
    try { await logFood(f, it.amount, date, meal, { quiet: true }); n++; } catch { skipped.push(f.name); }
  }
  toast(t('toast.comboLogged', { name: combo.name, n }) + (skipped.length ? ' · ' + t('toast.skipped', { list: skipped.join(', ') }) : ''));
  return n;
}

/* ---------- duplicates, merge, delete (v0.2) ---------- */
export { findSimilar } from './dupes.js';

/**
 * Merge `source` into `target`: target keeps its id, name, portions and diary history; it gains the source's
 * barcode, photos, missing nutrient values and extra portions. Optionally adopt the source's label values.
 * Diary entries, saved meals and recipe ingredients that pointed at the source now point at the target
 * (their saved nutrition snapshots do not change). The source is deleted.
 */
export async function mergeFoods(sourceId, targetId, { useSourceValues = false } = {}) {
  const d = await db();
  const tx = d.transaction(['foods', 'entries', 'combos', 'photos'], 'readwrite');
  const fs = tx.objectStore('foods');
  const src = await fs.get(sourceId), tgt = await fs.get(targetId);
  if (!src || !tgt) throw new Error(t('err.productNotFound'));
  const m = { ...tgt };
  if (!m.barcode && src.barcode) m.barcode = src.barcode;
  for (const k of ['photoFront', 'photoLabel', 'imageUrl']) if (!m[k] && src[k]) m[k] = src[k];
  if (useSourceValues && src.basis.unit === tgt.basis.unit) { m.nutr = { ...src.nutr }; m.basis = { ...src.basis }; m.provenance = src.provenance; m.labelVerified = !!src.labelVerified; }
  else if (src.basis.unit === tgt.basis.unit && src.basis.qty === tgt.basis.qty) for (const k of NUTS) if (m.nutr[k] == null && src.nutr[k] != null) m.nutr = { ...m.nutr, [k]: src.nutr[k] };
  if (src.basis.unit === tgt.basis.unit) {
    const names = new Set((m.portions || []).map(p => p.name.toLowerCase()));
    m.portions = [...(m.portions || []), ...(src.portions || []).filter(p => !names.has(p.name.toLowerCase())).map(p => ({ ...p, isDefault: false }))];
  }
  if (!m.retailer && src.retailer) m.retailer = src.retailer;
  if (!m.brand && src.brand) m.brand = src.brand;
  if ((!m.category || m.category === 'Other') && src.category && src.category !== 'Other') m.category = src.category;
  if ((!m.packageQty) && src.packageQty) m.packageQty = src.packageQty;
  m.favorite = !!(m.favorite || src.favorite); m.labelVerified = !!(m.labelVerified || src.labelVerified);
  m.archived = false;
  m.notes = [m.notes, t('note.merged', { name: src.name, date: new Date().toLocaleDateString(numLocale()) })].filter(Boolean).join('\n');
  m.version = (m.version || 1) + 1; m.updatedAt = now();
  await fs.put(m);
  // unused source photos
  for (const k of ['photoFront', 'photoLabel']) if (src[k] && src[k] !== m.photoFront && src[k] !== m.photoLabel) await tx.objectStore('photos').delete(src[k]);
  const es = tx.objectStore('entries');
  for (const e of await es.getAll()) if (e.foodId === sourceId) await es.put({ ...e, foodId: targetId });
  const cs = tx.objectStore('combos');
  for (const c of await cs.getAll()) if (c.items.some(i => i.foodId === sourceId)) await cs.put({ ...c, items: c.items.map(i => i.foodId === sourceId ? { ...i, foodId: targetId } : i) });
  for (const f of await fs.getAll()) if (f.ingredients?.some(i => i.foodId === sourceId)) await fs.put({ ...f, ingredients: f.ingredients.map(i => i.foodId === sourceId ? { ...i, foodId: targetId } : i) });
  await fs.delete(sourceId);
  await tx.done;
  changed(); afterChange();
  return m;
}

/** Permanent delete. Diary entries keep their saved values; photos no longer used anywhere are removed. */
export async function deleteFood(id) {
  const d = await db();
  const tx = d.transaction(['foods', 'entries', 'photos'], 'readwrite');
  const fs = tx.objectStore('foods');
  const f = await fs.get(id); if (!f) return;
  await fs.delete(id);
  const others = await fs.getAll(), entries = await tx.objectStore('entries').getAll();
  for (const k of ['photoFront', 'photoLabel']) {
    const pid = f[k]; if (!pid) continue;
    const used = others.some(o => o.photoFront === pid || o.photoLabel === pid) || entries.some(e => e.photoId === pid);
    if (!used) await tx.objectStore('photos').delete(pid);
  }
  await tx.done;
  changed();
  return f;
}

/* ---------- learned portions (v0.3) ---------- */
/** If the same gram/ml amount of a food was logged 3+ times and isn't a saved portion yet, return that amount. */
export async function portionHint(food, amount) {
  if (!(amount.unit === 'g' || amount.unit === 'ml')) return null;
  const q = Math.round(amount.qty);
  if ((food.portions || []).some(p => p.unit === amount.unit && Math.abs(p.qty - q) < 1)) return null;
  if ((food.dismissedHints || []).includes(q)) return null;
  const es = (await all('entries')).filter(e => e.foodId === food.id && e.amount?.unit === amount.unit && Math.abs(e.amount.qty - q) < 1);
  return es.length >= 3 ? q : null;
}
export async function acceptHint(foodId, qty, unit, name) {
  const f = await get('foods', foodId); if (!f) return;
  const portions = [...(f.portions || []), { id: uid(), name: name || t('portion.mine', { qty, unit: t('unit.' + unit) }), qty, unit, isDefault: !(f.portions || []).length }];
  await saveFood({ ...f, portions });
}
export async function dismissHint(foodId, qty) {
  const f = await get('foods', foodId); if (!f) return;
  await put('foods', { ...f, dismissedHints: [...(f.dismissedHints || []), qty] });
}
