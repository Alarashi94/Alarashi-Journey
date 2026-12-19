import { describe, it, expect, afterEach } from 'vitest';
import { applyLang, setNumberFormat } from '../src/i18n/index.js';
import { portionLabel, portionAmount, parsePortion } from '../src/units.js';
import { amountLabel } from '../src/calc.js';
import { entryLabel } from '../src/labels.js';

const clean = s => String(s).replace(/[\u2066-\u2069]/g, '');
afterEach(() => { applyLang('en'); setNumberFormat('auto'); });

describe('built-in portion units', () => {
  it('recognises legacy German and earlier suggestions, leaves custom names alone', () => {
    expect(parsePortion('2 EL')).toMatchObject({ count: 2, unit: 'tbsp' });
    expect(parsePortion('1 Stück')).toMatchObject({ count: 1, unit: 'piece' });
    expect(parsePortion('1 tbsp (15 g)')).toMatchObject({ unit: 'tbsp', amount: '15 g' });
    for (const custom of ['My bowl', 'Mamas Teller groß', 'Schüssel Müsli', '1 Riegel Snickers', 'Proteinshake']) {
      expect(parsePortion(custom)).toBeNull(); expect(portionLabel(custom)).toBe(custom);
    }
  });
  it('English', () => {
    setNumberFormat('en');
    expect(portionLabel('2 EL')).toBe('2 tbsp');
    expect(portionLabel('1 Stück')).toBe('1 piece');
    expect(portionLabel('1 Tasse')).toBe('1 cup');
    expect(portionAmount('2 EL', 6.5)).toBe('13 tbsp');
    expect(clean(portionAmount('1 Stück', 3.5))).toBe('3½ pieces');
    expect(clean(portionAmount('My bowl', 1.5))).toBe('1½ × My bowl');
  });
  it('Arabic: natural forms, no German left', () => {
    applyLang('ar');
    expect(clean(portionLabel('1 Stück'))).toBe('قطعة');
    expect(clean(portionLabel('2 EL'))).toBe('ملعقتان كبيرتان');
    expect(clean(portionAmount('2 EL', 1.5))).toBe('3 ملاعق كبيرة');
    expect(clean(portionLabel('1 tbsp (15 g)'))).toBe('ملعقة كبيرة (15 غ)');
    expect(clean(portionLabel('Whole pack (450 g)'))).toContain('العبوة كاملة');
  });
  it('amounts are one bidi-isolated run', () => {
    const food = { basis: { qty: 100, unit: 'g' }, portions: [{ id: 'p', name: '1 Stück', qty: 120, unit: 'g' }] };
    const s = amountLabel(food, { qty: 1, unit: 'portion:p' });
    expect(s.startsWith('\u2068') && s.endsWith('\u2069')).toBe(true);
    applyLang('ar'); expect(clean(amountLabel(food, { qty: 2, unit: 'portion:p' }))).toBe('قطعتان');
  });
  it('stored diary labels follow the language', () => {
    applyLang('ar');
    expect(clean(entryLabel({ label: '1 Stück', amount: { qty: 1, unit: 'portion:x' } }))).toBe('قطعة');
    expect(clean(entryLabel({ label: '1½ × 2 EL', amount: { qty: 1.5, unit: 'portion:x' } }))).toBe('3 ملاعق كبيرة');
    expect(clean(entryLabel({ label: 'Mein Teller', amount: { qty: 1, unit: 'portion:x' } }))).toBe('Mein Teller');
  });
});

describe('number format', () => {
  it('follows the preference, independent of language', () => {
    const food = { basis: { qty: 100, unit: 'g' }, portions: [] };
    setNumberFormat('en'); expect(clean(amountLabel(food, { qty: 1115.5, unit: 'g' }))).toBe('1,115.5 g');
    setNumberFormat('de'); expect(clean(amountLabel(food, { qty: 1115.5, unit: 'g' }))).toBe('1.115,5 g');
    applyLang('ar'); setNumberFormat('en'); expect(clean(amountLabel(food, { qty: 1115.5, unit: 'g' }))).toBe('1,115.5 غ');
  });
});
