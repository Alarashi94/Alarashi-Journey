// Tiny i18n: one global language, t(key, params), plural helper, locale-aware formats.
// Resource values are strings with {param} placeholders or functions (params) => string.
import en from './en.js';
import ar from './ar.js';

export const DICTS = { en, ar };
let lang = 'en';
const subs = new Set();

export const getLang = () => lang;
export const isRTL = () => lang === 'ar';
export function applyLang(l) {
  lang = l === 'ar' ? 'ar' : 'en';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  subs.forEach(f => f(lang));
}
export function onLang(f) { subs.add(f); return () => subs.delete(f); }

export function t(key, p = {}) {
  let v = DICTS[lang][key];
  if (v === undefined) v = DICTS.en[key];
  if (v === undefined) return key;
  if (typeof v === 'function') return v(p);
  if (typeof v === 'object') return v;          // plural forms
  return v.replace(/\{(\w+)\}/g, (m, k) => (p[k] !== undefined ? p[k] : m));
}

/** Plural picker: forms = {zero, one, two, few, many, other}. */
export function plural(n, forms, l = lang) {
  const cat = new Intl.PluralRules(l === 'ar' ? 'ar' : 'en').select(n);
  return (forms[cat] ?? forms.other).replace('{n}', n);
}

/** Count text: plural forms for whole numbers, the `fraction` form (or `other`) for 1½ etc. `shown` is the formatted number. */
export function pl(key, n, shown = n) {
  const f = t(key);
  if (typeof f === 'string') return f.replace('{n}', shown);
  const cat = Number.isInteger(n) ? new Intl.PluralRules(lang === 'ar' ? 'ar' : 'en').select(n) : 'fraction';
  return (f[cat] ?? f.other).replace('{n}', shown);
}

/** Western digits in both languages; Arabic uses '.' decimals, English keeps the German style used so far. */
export const numLocale = () => (lang === 'ar' ? 'en-US' : 'de-DE');
/** Dates: Arabic with Levantine month names (كانون الثاني…) and Western digits, Gregorian calendar. */
export const dateLocale = () => (lang === 'ar' ? 'ar-SY-u-nu-latn-ca-gregory' : 'en-GB');
export const fmtDate = (iso, opts) => new Date(iso + 'T12:00:00').toLocaleDateString(dateLocale(), opts);
export const fmtDateTime = d => new Date(d).toLocaleString(lang === 'ar' ? 'ar-SY-u-nu-latn' : 'de-DE');
/** Unit label for display (stored units stay g / ml / kcal). */
export const U = u => t('unit.' + u);
