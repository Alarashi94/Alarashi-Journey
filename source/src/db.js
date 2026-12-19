import { t } from './i18n/index.js';
import { localDate, deviceTZ } from './calc.js';
// On-device storage (IndexedDB). Everything the app knows lives here.
import { openDB } from 'idb';
import { useEffect, useState } from 'preact/hooks';

const DB_NAME = 'nutriquest';
export const STORES = ['foods', 'photos', 'entries', 'days', 'profiles', 'combos', 'weights', 'events', 'settings'];

let dbp;
export function db() {
  if (!dbp) {
    dbp = openDB(DB_NAME, 1, {
      upgrade(d) {
        const foods = d.createObjectStore('foods', { keyPath: 'id' });
        foods.createIndex('barcode', 'barcode');
        foods.createIndex('source', 'source');
        d.createObjectStore('photos', { keyPath: 'id' });
        const e = d.createObjectStore('entries', { keyPath: 'id' });
        e.createIndex('date', 'date');
        d.createObjectStore('days', { keyPath: 'date' });
        d.createObjectStore('profiles', { keyPath: 'id' });
        d.createObjectStore('combos', { keyPath: 'id' });
        d.createObjectStore('weights', { keyPath: 'date' });
        d.createObjectStore('events', { keyPath: 'id' });
        d.createObjectStore('settings');
      }
    });
  }
  return dbp;
}

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
export const now = () => new Date().toISOString();

/* ---------- change notification so screens refresh ---------- */
const listeners = new Set();
let version = 0;
export function changed() { version++; listeners.forEach(f => f(version)); }
export function useLive(query, deps = []) {
  const [state, set] = useState({ data: undefined, v: -1 });
  const [v, setV] = useState(version);
  useEffect(() => { const f = x => setV(x); listeners.add(f); return () => listeners.delete(f); }, []);
  useEffect(() => {
    let alive = true;
    query().then(data => alive && set({ data, v })).catch(err => { console.error(err); alive && set({ data: null, v }); });
    return () => { alive = false; };
  }, [v, ...deps]);
  return state.data;
}

/* ---------- generic helpers ---------- */
export async function all(store) { return (await db()).getAll(store); }
export async function get(store, key) { return (await db()).get(store, key); }
export async function put(store, val) { const r = await (await db()).put(store, val); changed(); return r; }
export async function del(store, key) { await (await db()).delete(store, key); changed(); }
export async function getSetting(k, dflt) { const v = await (await db()).get('settings', k); return v === undefined ? dflt : v; }
export async function setSetting(k, v) { await (await db()).put('settings', v, k); changed(); }

/* ---------- domain queries ---------- */
export async function entriesOn(date) { return (await db()).getAllFromIndex('entries', 'date', date); }
export async function foodsActive() { return (await all('foods')).filter(f => !f.archived).sort((a, b) => a.name.localeCompare(b.name, 'de')); }
export async function foodByBarcode(code) { return (await db()).getFromIndex('foods', 'barcode', code); }

export async function profiles() {
  const p = await all('profiles');
  return p.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/**
 * Startup. A new install gets NO plans and NO targets — nothing personal is ever seeded.
 * Existing installs (any plan, food, diary entry or stored setting) are left exactly as they are
 * and are marked as already onboarded, so they never see the welcome flow.
 */
export async function seed() {
  const d = await db();
  if ((await d.get('settings', 'onboarding')) === undefined) {
    const fresh = (await d.count('profiles')) === 0 && (await d.count('foods')) === 0 && (await d.count('entries')) === 0 && (await d.count('settings')) === 0;
    await d.put('settings', fresh ? 'pending' : 'done', 'onboarding');
  }
  if ((await d.get('settings', 'tz')) === undefined) await d.put('settings', deviceTZ(), 'tz');
  for (const [k, v] of [['gamification', true], ['weightTracking', false], ['theme', globalThis.matchMedia?.('(prefers-color-scheme: light)')?.matches ? 'light' : 'dark'],
    ['language', (globalThis.navigator?.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en']])
    if ((await d.get('settings', k)) === undefined) await d.put('settings', v, k);
  try { if (navigator.storage?.persist) await d.put('settings', await navigator.storage.persist(), 'persisted'); } catch {}
}

export const NO_PLAN = 'none';
/**
 * Day record with a snapshot of the chosen plan's targets.
 * No plans at all, or the user picked "no targets" → { profileId: null, target: null } (never zeros).
 * A target-less day from before plans existed picks up a plan only for today or later; history is never rewritten.
 */
export async function ensureDay(date, profileId) {
  const d = await db();
  let day = await d.get('days', date);
  if (profileId === NO_PLAN) {
    day = { ...(day || { date, complete: false }), profileId: null, target: null, noTarget: true, updatedAt: now() };
    await d.put('days', day); changed(); return day;
  }
  const ps = await profiles();
  if (day && !profileId) {
    if (day.target || day.noTarget || !ps.length || date < localDate()) return day;
  } else if (day && day.profileId === profileId) return day;
  if (!ps.length) {
    if (day) return day;
    day = { date, complete: false, profileId: null, target: null, updatedAt: now() };
    await d.put('days', day); changed(); return day;
  }
  let p = ps.find(x => x.id === profileId);
  if (!p) { // weekday schedule, then first plan
    const wd = new Date(date + 'T12:00:00').getDay();
    p = ps.find(x => (x.weekdays || []).includes(wd)) || ps[0];
  }
  day = { ...(day || { date, complete: false }), profileId: p.id, target: snapshot(p), noTarget: undefined, updatedAt: now() };
  await d.put('days', day);
  changed();
  return day;
}
const num = v => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : null);
export const snapshot = p => ({ name: p.name, kcal: num(p.kcal), protein: num(p.protein), carbs: num(p.carbs), fat: num(p.fat), sugarGreen: num(p.sugarGreen), sugarRed: num(p.sugarRed) });

/* ---------- photos ---------- */
const urlCache = new Map();
export async function photoURL(id, thumb = true) {
  if (!id) return null;
  const k = id + (thumb ? ':t' : '');
  if (urlCache.has(k)) return urlCache.get(k);
  const p = await get('photos', id);
  if (!p) return null;
  const u = URL.createObjectURL(thumb ? p.thumb || p.blob : p.blob);
  urlCache.set(k, u);
  return u;
}

/** Re-encode through a canvas: strips EXIF/GPS, limits size, makes a thumbnail. */
export async function savePhoto(file, maxSide = 1600) {
  if (!file.type.startsWith('image/')) throw new Error(t('err.notImage'));
  if (file.size > 25 * 1024 * 1024) throw new Error(t('err.imageBig'));
  const bmp = await createImageBitmap(file);
  if (bmp.width < 32 || bmp.height < 32 || bmp.width > 20000 || bmp.height > 20000) throw new Error(t('err.imageSize'));
  const enc = async side => {
    const s = Math.min(1, side / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise(r => c.toBlob(r, 'image/jpeg', side > 400 ? 0.85 : 0.78));
  };
  const blob = await enc(maxSide), thumb = await enc(320);
  const id = uid();
  await put('photos', { id, blob, thumb, createdAt: now() });
  return id;
}
