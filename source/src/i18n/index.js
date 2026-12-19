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
  // Every inserted value is a bidi-isolated run, so names, units and numbers never reorder the sentence around them.
  return v.replace(/\{(\w+)\}/g, (m, k) => (p[k] !== undefined ? iso(p[k]) : m));
}

/** First-strong isolate … pop: keeps a mixed-direction value ("1 Stück (120 g)", a German product name) in one piece inside Arabic or English text. */
export const iso = v => '\u2068' + v + '\u2069';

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

/**
 * Number style, independent of the UI language (always Western digits):
 * 'auto' follows the device (a German phone gets 1.115,5; an English or Arabic one 1,115.5), 'en' = 1,115.5, 'de' = 1.115,5.
 */
let numPref = 'auto';
export const setNumberFormat = v => { numPref = v === 'en' || v === 'de' ? v : 'auto'; subs.forEach(f => f(lang)); };
export const getNumberFormat = () => numPref;
export function deviceNumberStyle() {
  try {
    const loc = (typeof navigator !== 'undefined' && (navigator.languages?.[0] || navigator.language)) || 'en';
    const dec = new Intl.NumberFormat(loc + (loc.includes('-u-') ? '' : '-u-nu-latn')).formatToParts(1.5).find(x => x.type === 'decimal')?.value;
    return dec === ',' ? 'de' : 'en';
  } catch { return 'en'; }
}
/** Editable number text in the user's decimal style (inputs accept both styles). */
export const decStr = v => (v == null ? '' : numLocale() === 'de-DE' ? String(v).replace('.', ',') : String(v));
export const numLocale = () => ((numPref === 'auto' ? deviceNumberStyle() : numPref) === 'de' ? 'de-DE' : 'en-US');
/** Dates: Arabic with Levantine month names (كانون الثاني…) and Western digits, Gregorian calendar. */
export const dateLocale = () => (lang === 'ar' ? 'ar-SY-u-nu-latn-ca-gregory' : 'en-GB');
export const fmtDate = (iso, opts) => new Date(iso + 'T12:00:00').toLocaleDateString(dateLocale(), opts);
export const fmtDateTime = d => new Date(d).toLocaleString(lang === 'ar' ? 'ar-SY-u-nu-latn' : numLocale() === 'de-DE' ? 'de-DE' : 'en-GB');
/** Unit label for display (stored units stay g / ml / kcal). */
export const U = u => t('unit.' + u);
