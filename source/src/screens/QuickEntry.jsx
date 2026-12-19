import { useState } from 'preact/hooks';
import { t as tr, U } from '../i18n/index.js';
import { Sheet, NumIn } from '../ui.jsx';
import { ensureDay, put, uid, now, changed } from '../db.js';
import { plausibility, fmt } from '../calc.js';
import { MEALS, toast, saveFood, deleteEntry, afterChange } from '../actions.js';

/**
 * Quick entry: a one-time diary entry (restaurant, bakery, at friends') without creating a product.
 * Optionally also saved to the food library as a product with one serving.
 */
export function QuickEntry({ date, meal: meal0, entry, onClose }) {
  const [name, setName] = useState(entry?.foodName || '');
  const [n, setN] = useState(entry?.nutr || { kcal: null, protein: null, carbs: null, fat: null, sugar: null, satFat: null, fiber: null, salt: null });
  const [meal, setMeal] = useState(entry?.meal || meal0);
  const [keep, setKeep] = useState(false);
  const set = (k, v) => setN(x => ({ ...x, [k]: v }));
  const warn = plausibility(n, { qty: 1, unit: 'serving' });
  const ok = name.trim() && n.kcal != null && n.kcal >= 0;

  const save = async () => {
    await ensureDay(date);
    const e = {
      ...(entry || { id: uid(), createdAt: now() }), date: entry?.date || date, meal, quick: true, foodId: null, foodName: name.trim(),
      amount: { qty: 1, unit: 'serving' }, label: 'quick entry', nutr: { ...n }, photoId: null, imageUrl: null, updatedAt: now()
    };
    await put('entries', e);
    if (keep) {
      await saveFood({ name: name.trim(), brand: '', retailer: '', category: 'Ready meals', type: 'ready', basis: { qty: 1, unit: 'serving', label: tr('idea.portion') },
        nutr: { ...n }, portions: [], provenance: 'quick entry', labelVerified: false, favorite: false, notes: tr('quick.note'), prep: 'as prepared' });
    }
    afterChange();
    toast(entry ? tr('quick.updated') : tr('toast.logged', { name: name.trim(), kcal: fmt(n.kcal, 0) }));
    onClose();
  };

  return (
    <Sheet title={entry ? tr('quick.editTitle') : tr('quick.title')} onClose={onClose}>
      <p class="tiny mute" style={{ marginTop: 0 }}>{tr('quick.intro')}</p>
      <label class="f"><span>{tr('quick.what')}</span><input class="in" value={name} onInput={e => setName(e.currentTarget.value)} placeholder={tr('quick.ph')} dir="auto" /></label>
      <div class="nutgrid">
        <NumIn label={tr('nut.kcal') + ' *'} unit="kcal" value={n.kcal} onChange={v => set('kcal', v)} />
        <NumIn label={tr('nut.protein')} unit="g" value={n.protein} onChange={v => set('protein', v)} />
        <NumIn label={tr('nut.carbs')} unit="g" value={n.carbs} onChange={v => set('carbs', v)} />
        <NumIn label={tr('nut.fat')} unit="g" value={n.fat} onChange={v => set('fat', v)} />
        <NumIn label={tr('nut.sugar')} unit="g" value={n.sugar} onChange={v => set('sugar', v)} />
      </div>
      <p class="tiny dim">{tr('quick.required')}</p>
      {warn.filter(w => !/differs/.test(w)).map(w => <div class="warnbox">⚠ {w}</div>)}
      <div class="chips" role="group" aria-label={tr('field.meal')}>{MEALS.map(([k, l]) => <button class="chip" aria-pressed={meal === k} onClick={() => setMeal(k)}>{l}</button>)}</div>
      {!entry && <label class="check"><input type="checkbox" checked={keep} onChange={e => setKeep(e.currentTarget.checked)} /> {tr('quick.keep')}</label>}
      <button class="btn primary block" disabled={!ok} onClick={save}>{entry ? tr('btn.saveChanges') : tr('quick.add')}</button>
      {entry && <button class="btn danger block" style={{ marginTop: 8 }} onClick={async () => { await deleteEntry(entry); onClose(); }}>🗑 {tr('entry.remove')}</button>}
    </Sheet>
  );
}
