import { t } from './i18n/index.js';
// Complete backup: all data + photos in one JSON file. Restore replaces everything after confirmation.
import { db, STORES, setSetting, changed } from './db.js';

const toDataURL = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
const fromDataURL = async u => (await fetch(u)).blob();

export async function makeBackup() {
  const d = await db();
  const out = { format: 'nutriquest-backup', version: 1, exportedAt: new Date().toISOString(), stores: {} };
  for (const s of STORES) {
    if (s === 'photos') {
      const ps = await d.getAll('photos');
      out.stores.photos = await Promise.all(ps.map(async p => ({ id: p.id, createdAt: p.createdAt, blob: await toDataURL(p.blob), thumb: p.thumb ? await toDataURL(p.thumb) : null })));
    } else if (s === 'settings') {
      const keys = await d.getAllKeys('settings'); const vals = await d.getAll('settings');
      out.stores.settings = keys.map((k, i) => [k, vals[i]]);
    } else out.stores[s] = await d.getAll(s);
  }
  const name = `alarashi-journey-backup-${out.exportedAt.slice(0, 10)}.json`;
  const file = new File([JSON.stringify(out)], name, { type: 'application/json' });
  return { file, counts: Object.fromEntries(Object.entries(out.stores).map(([k, v]) => [k, v.length])) };
}

export function download(file) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

export async function readBackup(file) {
  const j = JSON.parse(await file.text());
  if (j.format !== 'nutriquest-backup' || !j.stores) throw new Error(t('err.notBackup'));
  if (j.version > 1) throw new Error(t('err.newerBackup'));
  return j;
}

export async function restoreBackup(j) {
  const d = await db();
  const photos = await Promise.all((j.stores.photos || []).map(async p => ({ id: p.id, createdAt: p.createdAt, blob: await fromDataURL(p.blob), thumb: p.thumb ? await fromDataURL(p.thumb) : null })));
  const tx = d.transaction(STORES, 'readwrite');
  for (const s of STORES) {
    const st = tx.objectStore(s); await st.clear();
    if (s === 'photos') for (const p of photos) await st.put(p);
    else if (s === 'settings') for (const [k, v] of j.stores.settings || []) await st.put(v, k);
    else for (const r of j.stores[s] || []) await st.put(r);
  }
  // A restored backup is never a "fresh install": no welcome flow, and nothing is ever seeded on top of it.
  if (!(j.stores.settings || []).some(([k]) => k === 'onboarding')) await tx.objectStore('settings').put('done', 'onboarding');
  await tx.done;
  changed();
}

export async function markBackedUp() { await setSetting('lastBackup', new Date().toISOString()); }
