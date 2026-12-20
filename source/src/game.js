// Rewards for showing up and building the food library — never for eating less or weighing less.
import { db, all, getSetting, changed, now } from './db.js';
import { daysBetween, localDate } from './calc.js';
import { t } from './i18n/index.js';

export const ACHIEVEMENTS = [
  { id: 'awakening', rarity: 'common', xp: 100, icon: '✦' },
  { id: 'seven', rarity: 'rare', xp: 250, icon: '⚔' },
  { id: 'built', rarity: 'epic', xp: 500, icon: '⛨' },
  { id: 'comeback', rarity: 'rare', xp: 100, icon: '↺' },
  { id: 'collector', rarity: 'rare', xp: 250, icon: '❖' },
  { id: 'explorer', rarity: 'rare', xp: 150, icon: '⌂' },
  { id: 'detective', rarity: 'rare', xp: 200, icon: '⌕' },
  { id: 'architect', rarity: 'rare', xp: 200, icon: '⚒' },
  { id: 'strategist', rarity: 'epic', xp: 300, icon: '♜', future: true },
  { id: 'legend', rarity: 'legendary', xp: 750, icon: '♛' }
];
// Rarity colours are theme tokens (see styles.css) so they follow the palette in light and dark.
export const RARITY = { common: 'var(--rarity-common)', rare: 'var(--rarity-rare)', epic: 'var(--rarity-epic)', legendary: 'var(--rarity-legendary)' };

const TITLES = [50, 35, 20, 10, 5, 1];
export const level = xp => 1 + Math.floor(xp / 1000);
export const title = lvl => t('title.' + TITLES.find(l => lvl >= l));
export const achName = a => t(`ach.${a.id}.name`);
export const achDesc = a => t(`ach.${a.id}.desc`);

/** Check-in days = days with at least one entry, or a day marked complete. */
export async function checkinDays() {
  const [entries, days] = await Promise.all([all('entries'), all('days')]);
  const s = new Set(entries.map(e => e.date));
  days.filter(d => d.complete).forEach(d => s.add(d.date));
  return [...s].sort();
}
export function streakOf(dates, today) {
  const set = new Set(dates); let n = 0, d = today;
  const step = x => { const [y, m, dd] = x.split('-').map(Number); return new Date(Date.UTC(y, m - 1, dd - 1)).toISOString().slice(0, 10); };
  if (!set.has(d)) d = step(d); // today not logged yet doesn't break the streak
  while (set.has(d)) { n++; d = step(d); }
  return n;
}
function bestRun(dates) {
  let best = 0, run = 0, prev = null;
  for (const d of dates) { run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
}

/** Idempotent: each source id grants XP at most once. Returns newly unlocked achievements. */
export async function award(id, xp, meta = {}) {
  const d = await db();
  if (await d.get('events', id)) return false;
  await d.put('events', { id, xp, at: now(), ...meta });
  return true;
}

export async function evaluate() {
  if (!(await getSetting('gamification', true))) return [];
  const [dates, foods, combos, events] = await Promise.all([checkinDays(), all('foods'), all('combos'), all('events')]);
  const have = new Set(events.map(e => e.id));
  const today = localDate();
  const userFoods = foods.filter(f => f.type !== 'recipe');
  const shops = new Set(foods.map(f => (f.retailer || '').trim()).filter(r => r && r !== 'Other'));
  const recipes = foods.filter(f => f.type === 'recipe').length;
  // comeback: a check-in after a gap of ≥3 days
  let comeback = false; for (let i = 1; i < dates.length; i++) if (daysBetween(dates[i - 1], dates[i]) >= 4) comeback = true;
  const met = {
    awakening: dates.length >= 1, seven: bestRun(dates) >= 7, built: dates.length >= 30, comeback,
    collector: userFoods.length >= 25, explorer: shops.size >= 3, detective: foods.filter(f => f.labelVerified).length >= 10,
    architect: combos.length + recipes >= 5, legend: dates.length >= 100, strategist: false
  };
  const unlocked = [];
  for (const a of ACHIEVEMENTS) {
    if (met[a.id] && !have.has('ach:' + a.id)) { await award('ach:' + a.id, a.xp, { kind: 'achievement' }); unlocked.push(a); }
  }
  // small, capped daily check-in XP (once per date — replaying never duplicates)
  let any = unlocked.length > 0;
  for (const dt of dates.slice(-60)) if (!have.has('checkin:' + dt)) { await award('checkin:' + dt, 20, { kind: 'checkin' }); any = true; }
  if (any) changed();
  return unlocked;
}

export async function xpTotal() { return (await all('events')).reduce((s, e) => s + (e.xp || 0), 0); }

/** One gentle, rule-based message for the Today screen. No guilt, no urgency. */
export async function messageFor({ date, day, entriesCount }) {
  const dates = await checkinDays();
  const today = localDate();
  const prev = dates.filter(d => d < date).pop();
  if (date === today && prev && daysBetween(prev, today) >= 4 && entriesCount === 0) return t('msg.welcomeBack');
  const st = streakOf(dates, today);
  if (date === today && st === 7) return t('msg.seven');
  if (entriesCount === 0 && dates.length === 0) return t('msg.first');
  if (day?.profileId === 'rest') return t('msg.rest');
  if (day?.profileId === 'workout') return t('msg.workout');
  return null;
}
