import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { BACKUP_V04 } from './fixtures/backup-v04.js';

// fresh database + fresh module state for every test
let db;
beforeEach(async () => { globalThis.indexedDB = new IDBFactory(); vi.resetModules(); db = await import('../src/db.js'); });
const today = async () => (await import('../src/calc.js')).localDate();

describe('new device', () => {
  it('seeds no plans, no targets, nothing personal', async () => {
    await db.seed();
    expect(await db.all('profiles')).toEqual([]);
    expect(await db.all('foods')).toEqual([]);
    expect(await db.getSetting('onboarding')).toBe('pending');
    expect(await db.getSetting('tz')).toBeTruthy();
    const day = await db.ensureDay(await today());
    expect(day.target).toBeNull(); expect(day.profileId).toBeNull();
  });
  it('a plan added later applies to today, never rewrites past days', async () => {
    await db.seed();
    const t = await today(), past = '2020-01-01';
    await db.ensureDay(past); await db.ensureDay(t);
    await db.put('profiles', { id: 'p1', name: 'My plan', order: 0, kcal: 1800, protein: null, carbs: null, fat: null, sugarGreen: null, sugarRed: null, weekdays: [] });
    expect((await db.ensureDay(t)).target).toMatchObject({ name: 'My plan', kcal: 1800, protein: null });
    expect((await db.ensureDay(past)).target).toBeNull();
  });
  it('"No targets" is a sticky choice even when plans exist', async () => {
    await db.seed();
    await db.put('profiles', { id: 'p1', name: 'P', order: 0, kcal: 1800, weekdays: [] });
    const t = await today();
    await db.ensureDay(t, db.NO_PLAN);
    const d = await db.ensureDay(t);
    expect(d.target).toBeNull(); expect(d.noTarget).toBe(true);
    expect((await db.ensureDay(t, 'p1')).target.kcal).toBe(1800);
  });
  it('snapshots never turn missing values into 0', () => {
    expect(db.snapshot({ name: 'x', kcal: 2000, protein: undefined, carbs: NaN, fat: -1 })).toMatchObject({ kcal: 2000, protein: null, carbs: null, fat: null });
  });
});

describe('existing installs', () => {
  it('a v0.4 install keeps its plans and skips the welcome', async () => {
    const d = await db.db();
    await d.put('profiles', { id: 'rest', name: 'Rest Day', order: 0, kcal: 1700, protein: 175, carbs: 140, fat: 55, sugarGreen: 30, sugarRed: 50, weekdays: [] });
    await d.put('settings', 'Europe/Berlin', 'tz'); await d.put('settings', 'ar', 'language');
    await db.seed();
    expect((await db.all('profiles')).map(p => [p.id, p.kcal])).toEqual([['rest', 1700]]);
    expect(await db.getSetting('onboarding')).toBe('done');
    expect(await db.getSetting('tz')).toBe('Europe/Berlin');
    expect(await db.getSetting('language')).toBe('ar');
  });
  it('restoring a v0.4 backup keeps everything and never re-seeds', async () => {
    await db.seed();                                  // fresh device…
    const { restoreBackup } = await import('../src/backup.js');
    await restoreBackup(structuredClone(BACKUP_V04)); // …then restore
    await db.seed();                                  // next start
    expect((await db.all('profiles')).map(p => [p.id, p.kcal])).toEqual([['rest', 2000], ['workout', 2300]]);
    expect((await db.all('foods'))[0].source).toBe('Food_Tracker.xlsx');   // provenance kept
    expect((await db.get('days', '2026-12-09')).target.kcal).toBe(2000);
    expect((await db.all('events')).length).toBe(1);
    expect(await db.getSetting('onboarding')).toBe('done');
    expect(await db.getSetting('theme')).toBe('light');
  });
  it('restoring an empty backup leaves an empty, target-less app (no reseed)', async () => {
    const { restoreBackup } = await import('../src/backup.js');
    await restoreBackup({ format: 'nutriquest-backup', version: 1, stores: {} });
    await db.seed();
    expect(await db.all('profiles')).toEqual([]);
    expect(await db.getSetting('onboarding')).toBe('done');
  });
});
