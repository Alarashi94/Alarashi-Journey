// Display helpers: stored data keeps stable English IDs/values; the UI shows them in the current language.
import { t, U, iso } from './i18n/index.js';
import { portionLabel, portionAmount, parseCount, stripIso } from './units.js';
import { fmt } from './calc.js';

const STD_PROFILE = { rest: 'Rest Day', workout: 'Workout Day' };
/** Built-in profile names are translated; names the user changed stay as typed. */
export const profileName = (p) => (p && STD_PROFILE[p.id] && (p.name === STD_PROFILE[p.id] || p.name === 'Training Day') ? t('profile.' + p.id) : p?.name || '');
export const snapName = (target, profileId) => profileName({ id: profileId, name: target?.name });

const CATS = ['Meat', 'Fish', 'Dairy', 'Eggs', 'Carbs & grains', 'Vegetables', 'Fruit', 'Snacks', 'Sauces', 'Ready meals', 'Beverages', 'Recipe', 'Other'];
export const catName = c => (CATS.includes(c) ? t('cat.' + c) : c || '');
export const CATEGORY_IDS = CATS;

/** Diary entry amount: recomputed for grams/ml so it follows the language; portion names stay as saved. */
export function entryLabel(e) {
  if (e.quick) return t('quick.label');
  const a = e.amount;
  if (a && (a.unit === 'g' || a.unit === 'ml')) return iso(`${fmt(a.qty, 1)} ${U(a.unit)}`);
  // Stored labels ("1 Stück", "1½ × 2 EL") are re-rendered when they are pure built-in units; custom names stay as typed.
  const l = stripIso(e.label);
  const m = l.match(/^(.+?) × (.+)$/);
  if (m && isFinite(parseCount(m[1]))) return iso(portionAmount(m[2], parseCount(m[1])));
  return iso(portionLabel(l));
}
