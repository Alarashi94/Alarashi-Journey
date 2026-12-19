import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import en from '../src/i18n/en.js';
import ar from '../src/i18n/ar.js';
import { t, plural, pl, applyLang, numLocale } from '../src/i18n/index.js';
import { parseNum, fmt } from '../src/calc.js';

const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const SRC = walk('src').filter(f => /\.(js|jsx)$/.test(f) && !f.includes('i18n') && !f.includes('academy'));
const used = new Set(SRC.flatMap(f => [...readFileSync(f, 'utf8').matchAll(/\b(?:t|tr)\(\s*'([^']+)'/g)].map(m => m[1])).filter(k => !k.endsWith('.')));
const params = v => (typeof v === 'string' ? [...v.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort() : []);

afterEach(() => applyLang('en'));

describe('translation resources', () => {
  it('every key used in the code exists in English', () => { expect([...used].filter(k => !(k in en))).toEqual([]); });
  it('every English key exists in Arabic and vice versa', () => {
    expect(Object.keys(en).filter(k => !(k in ar))).toEqual([]);
    expect(Object.keys(ar).filter(k => !(k in en))).toEqual([]);
  });
  it('placeholders match between languages', () => {
    const bad = Object.keys(en).filter(k => typeof en[k] === 'string' && typeof ar[k] === 'string' && params(en[k]).join() !== params(ar[k]).join());
    expect(bad).toEqual([]);
  });
  it('dynamic key families are complete', () => {
    const need = [...['breakfast', 'lunch', 'dinner', 'snacks'].map(k => 'meal.' + k), ...['today', 'foods', 'meals', 'journey', 'rewards', 'academy'].map(k => 'nav.' + k),
      ...[0, 1, 2, 3, 4, 5, 6].map(i => 'wd.' + i), ...[1, 5, 10, 20, 35, 50].map(n => 'title.' + n), ...['common', 'rare', 'epic', 'legendary'].map(r => 'rarity.' + r),
      ...['awakening', 'seven', 'built', 'comeback', 'collector', 'explorer', 'detective', 'architect', 'strategist', 'legend'].flatMap(a => ['ach.' + a + '.name', 'ach.' + a + '.desc'])];
    expect(need.filter(k => !(k in en) || !(k in ar))).toEqual([]);
  });
  it('Arabic uses the agreed wording for main labels', () => {
    expect([ar['nav.today'], ar['nav.foods'], ar['nav.meals'], ar['nav.journey'], ar['nav.rewards'], ar['settings.title']]).toEqual(['يومي', 'أطعمتي', 'وجباتي', 'رحلتي', 'إنجازاتي', 'الإعدادات']);
  });
});

describe('language behaviour', () => {
  it('falls back to English, then to the key', () => { applyLang('ar'); expect(t('nope.key')).toBe('nope.key'); });
  it('Arabic plurals use all forms', () => {
    const f = ar['today.entries'];
    expect([0, 1, 2, 3, 11, 100].map(n => plural(n, f, 'ar'))).toEqual(['لا تسجيلات', 'تسجيل واحد', 'تسجيلان', '3 تسجيلات', '11 تسجيلًا', '100 تسجيل']);
  });
  it('Arabic servings: all plural forms and fractions', () => {
    applyLang('ar');
    expect([0, 1, 2, 3, 10, 11, 100, 102].map(n => pl('unit.servings', n))).toEqual(['لا حصص', 'حصة واحدة', 'حصتان', '3 حصص', '10 حصص', '11 حصة', '100 حصة', '102 حصة']);
    expect(pl('unit.servings', 1.5, '1½')).toBe('1½ حصة');
    applyLang('en'); expect(pl('unit.servings', 2)).toBe('2 servings'); expect(pl('unit.servings', 1.5, '1½')).toBe('1½ servings');
  });
  it('no Excel import texts remain', () => { expect(Object.keys(en).filter(k => /^(import|wb)\./.test(k))).toEqual([]); });
  it('numbers keep Western digits in Arabic', () => { applyLang('ar'); expect(numLocale()).toBe('en-US'); expect(fmt(1234.5, 1)).toMatch(/^1,?234\.5$/); });
  it('Arabic-Indic digits are accepted as input', () => { expect(parseNum('١٢٫٥')).toBe(12.5); expect(parseNum('۲۰۰ غ')).toBe(200); });
  it('stored IDs stay English after switching', () => { applyLang('ar'); expect(t('meal.breakfast')).toBe('الفطور'); applyLang('en'); expect(t('meal.breakfast')).toBe('Breakfast'); });
});
