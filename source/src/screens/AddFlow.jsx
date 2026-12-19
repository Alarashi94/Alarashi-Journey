import { OffAttribution } from '../ui.jsx';
import { useMemo, useState } from 'preact/hooks';
import { useLive, foodsActive, get, all, foodByBarcode } from '../db.js';
import { nutrientsFor, fmt, amountLabel, servingLabel } from '../calc.js';
import { Sheet, Thumb } from '../ui.jsx';
import { MEALS, logFood, defaultAmount, updateEntry, deleteEntry, logCombo, toast, portionHint, acceptHint, dismissHint } from '../actions.js';
import { QuickEntry } from './QuickEntry.jsx';
import { t as tr, U, plural, decStr } from '../i18n/index.js';
import { portionLabel } from '../units.js';
import { entryLabel } from '../labels.js';
import { FoodEditor } from './FoodEditor.jsx';
import { Scanner } from './Scanner.jsx';
import { lookupOFF, searchOFF } from '../off.js';
import { del } from '../db.js';

const mealName = k => tr('meal.' + k);

/**
 * Add food — one screen. Tap a food to choose the amount right there; tap the big button to add it.
 * The screen stays open so a whole meal can be added; the bar at the bottom shows what was added.
 */
export function AddSheet({ date, meal: meal0, onClose, startScan }) {
  const [q, setQ] = useState('');
  const [meal, setMeal] = useState(meal0);
  const [open, setOpen] = useState(null);         // id of the expanded food
  const [added, setAdded] = useState([]);         // [{entry, food}]
  const [newFood, setNewFood] = useState(null);
  const [scan, setScan] = useState(!!startScan);
  const [quick, setQuick] = useState(false);
  const [notFound, setNotFound] = useState(null);
  const [hint, setHint] = useState(null);
  const data = useLive(async () => ({ foods: await foodsActive(), combos: await all('combos') }), []);
  const foods = data?.foods || [];
  const s = q.trim().toLowerCase();
  const results = useMemo(() => !s ? [] : foods.filter(f => [f.name, f.brand, f.retailer, f.barcode, f.category].some(x => x && String(x).toLowerCase().includes(s))).slice(0, 40), [s, foods]);
  const favs = foods.filter(f => f.favorite);
  const recent = foods.filter(f => f.lastUsed && !f.favorite).sort((a, b) => b.lastUsed.localeCompare(a.lastUsed)).slice(0, 10);
  const rest = foods.filter(f => !f.favorite && !recent.includes(f));

  const add = async (food, amount) => {
    try {
      const entry = await logFood(food, amount, date, meal, { quiet: true });
      setAdded(a => [...a, { entry, food }]); setOpen(null); setQ('');
      const h = await portionHint(food, amount); setHint(h ? { food, qty: h, unit: amount.unit, name: '' } : null);
      navigator.vibrate?.(15);
    } catch (e) { toast(e.message); }
  };
  const undo = async item => { await del('entries', item.entry.id); setAdded(a => a.filter(x => x !== item)); };
  const onCode = async code => {
    setScan(false);
    const f = await foodByBarcode(code);
    if (f) { if (f.archived) toast(tr('add.archived')); else { setQ(''); setOpen(f.id); } return; }
    toast(tr('add.checkingOFF'));
    let off = null, failed = false;
    try { off = await lookupOFF(code); } catch { failed = true; }
    if (off) setNewFood({ ...off, barcode: code }); else setNotFound({ code, failed });
  };
  const kcalAdded = added.reduce((t, a) => t + (a.entry.nutr.kcal || 0), 0);

  const Row = f => {
    const d = defaultAmount(f), dn = nutrientsFor(f, d).nutr;
    const isOpen = open === f.id;
    return (
      <div class={'frow' + (isOpen ? ' open' : '')} key={f.id}>
        <div class="fhead">
          <button class="fmain" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : f.id)}>
            <Thumb photoId={f.photoFront} imageUrl={f.imageUrl} category={f.category} name={f.name} />
            <span class="grow"><span class="fname ell" dir="auto">{f.favorite ? '★ ' : ''}{f.name}</span>
              <span class="tiny mute ell">{[f.brand || f.retailer, `${fmt(f.nutr.kcal, 0)} ${U('kcal')} / ${f.basis.unit === 'serving' ? (servingLabel(f.basis.label)) : '100 ' + U(f.basis.unit)}`].filter(Boolean).join(' · ')}</span></span>
          </button>
          {!isOpen && <button class="qadd" onClick={() => add(f, d)} aria-label={tr('add.addAria', { amount: amountLabel(f, d), name: f.name, meal: mealName(meal) })}>
            <b>＋</b><span>{amountLabel(f, d)}</span><small>{fmt(dn?.kcal, 0)} {U('kcal')}</small></button>}
        </div>
        {isOpen && <PortionPicker food={f} initial={d} meal={meal} onAdd={amount => add(f, amount)} />}
      </div>
    );
  };

  return (
    <Sheet title={tr('add.title', { meal: mealName(meal) })} onClose={onClose} full>
      <div class="chips" role="group" aria-label={tr('field.meal')}>{MEALS.map(([k, n]) => <button class="chip" aria-pressed={meal === k} onClick={() => setMeal(k)}>{n}</button>)}</div>
      <div class="search"><input class="in" type="search" placeholder={tr('add.search')} value={q} onInput={e => { setQ(e.currentTarget.value); setOpen(null); }} aria-label={tr('add.search')} /></div>
      <div class="grid3" style={{ marginTop: 10 }}>
        <button class="btn" onClick={() => setScan(true)}>▥ {tr('add.scan')}</button>
        <button class="btn" onClick={() => setQuick(true)}>⚡ {tr('quick.short')}</button>
        <button class="btn" onClick={() => setNewFood(q ? { name: q } : {})}>📷 {tr('add.newProduct')}</button>
      </div>
      <p class="tiny dim" style={{ margin: '10px 2px 0' }}>{tr('add.hint')}</p>

      {s ? (results.length ? results.map(Row) : <div class="empty">{tr('add.noMatch', { q })} <button class="btn ghost" onClick={() => setNewFood({ name: q })}>{tr('add.createIt')}</button></div>) : <>
        {!!data?.combos?.length && <><h4 class="sec">{tr('add.secCombos')}</h4>
          <div class="chips">{data.combos.map(c => <button class="chip" onClick={async () => { await logCombo(c, date, meal); onClose(); }}>☆ {c.name}</button>)}</div></>}
        {!!favs.length && <><h4 class="sec">{tr('add.secFavs')}</h4>{favs.map(Row)}</>}
        {!!recent.length && <><h4 class="sec">{tr('add.secRecent')}</h4>{recent.map(Row)}</>}
        {!!rest.length && <><h4 class="sec">{tr('add.secAll')}</h4>{rest.map(Row)}</>}
        {!foods.length && <div class="empty">{tr('add.noFoods')}</div>}
      </>}

      <div style={{ height: added.length ? (hint ? 210 : 120) : 20 }} />
      {!!added.length && (
        <div class="addedbar" role="status">
          {hint && <div class="hintbox">
            <div class="small">{tr('hint.text', { amount: `${hint.qty} ${U(hint.unit)}`, name: hint.food.name })}</div>
            <div class="row" style={{ marginTop: 6 }}>
              <input class="in" style={{ minHeight: 38 }} placeholder={tr('hint.placeholder', { amount: `${hint.qty} ${U(hint.unit)}` })} value={hint.name} onInput={e => setHint({ ...hint, name: e.currentTarget.value })} aria-label={tr('field.portionName')} />
              <button class="btn primary" style={{ minHeight: 38 }} onClick={async () => { await acceptHint(hint.food.id, hint.qty, hint.unit, hint.name.trim()); toast(tr('hint.saved')); setHint(null); }}>{tr('btn.save')}</button>
              <button class="btn ghost" style={{ minHeight: 38 }} onClick={async () => { await dismissHint(hint.food.id, hint.qty); setHint(null); }}>{tr('btn.no')}</button>
            </div></div>}
          <div class="addedlist">{added.map(a => (
            <div class="row small"><span class="grow ell">✓ <bdi>{a.food.name}</bdi> · {entryLabel(a.entry)}</span><span class="mute">{fmt(a.entry.nutr.kcal, 0)}</span>
              <button class="linkbtn" onClick={() => undo(a)} aria-label={tr('btn.undoName', { name: a.food.name })}>{tr('btn.undo')}</button></div>))}</div>
          <button class="btn primary block" onClick={onClose}>{tr('add.done', { n: added.length, meal: mealName(meal), kcal: fmt(kcalAdded, 0) })}</button>
        </div>)}

      {newFood && <FoodEditor food={newFood} onClose={() => setNewFood(null)} onSaved={f => { setNewFood(null); setQ(''); setOpen(f.id); }} />}
      {scan && <Scanner onCode={onCode} onClose={() => setScan(false)} />}
      {quick && <QuickEntry date={date} meal={meal} onClose={() => setQuick(false)} />}
      {notFound && <NotFound {...notFound} onClose={() => setNotFound(null)}
        onPick={p => { setNotFound(null); setNewFood({ ...p, barcode: notFound.code, offCode: p.code, provenance: 'Open Food Facts' }); }}
        onCreate={() => { setNotFound(null); setNewFood({ barcode: notFound.code }); }}
        onQuick={() => { setNotFound(null); setQuick(true); }} />}
    </Sheet>
  );
}

/** Barcode not in Open Food Facts: search by name, search the web, create it, or quick entry. */
function NotFound({ code, failed, onClose, onPick, onCreate, onQuick }) {
  const [q, setQ] = useState('');
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    try { setRes(await searchOFF(q)); } catch { setRes('error'); }
    setBusy(false);
  };
  return (
    <Sheet title={tr('nf.title')} onClose={onClose}>
      <p class="small mute" style={{ marginTop: 0 }}>{failed ? tr('nf.offline') : tr('nf.unknown', { code })} {tr('nf.try')}</p>
      <div class="card" style={{ margin: '8px 0' }}>
        <b class="small">1 · {tr('nf.byName')}</b>
        <div class="row" style={{ marginTop: 6 }}>
          <input class="in" placeholder={tr('nf.placeholder')} value={q} onInput={e => setQ(e.currentTarget.value)} onKeyDown={e => e.key === 'Enter' && q.trim().length > 1 && run()} />
          <button class="btn" disabled={q.trim().length < 2 || busy} onClick={run}>{busy ? '…' : tr('btn.search')}</button>
        </div>
        {res === 'error' && <div class="tiny dim" style={{ marginTop: 6 }}>{tr('nf.searchFailed')}</div>}
        {Array.isArray(res) && !res.length && <div class="tiny dim" style={{ marginTop: 6 }}>{tr('nf.nothing')}</div>}
        {Array.isArray(res) && res.map(p => (
          <button class="entry" onClick={() => onPick(p)}>
            <Thumb imageUrl={p.imageUrl} category={p.category} name={p.name} />
            <span class="grow" style={{ minWidth: 0 }}><span class="ell" dir="auto" style={{ display: 'block', fontWeight: 650 }}>{p.name}</span>
              <span class="tiny mute">{[p.brand, p.nutr.kcal != null ? `${fmt(p.nutr.kcal, 0)} ${U('kcal')}/100 ${U(p.basis.unit)}` : tr('nf.noValues')].filter(Boolean).join(' · ')}</span></span>
            <span class="mute" aria-hidden="true">›</span></button>))}
        {Array.isArray(res) && !!res.length && <div class="tiny dim">{tr('nf.pickHint')}</div>}
        {Array.isArray(res) && !!res.length && <OffAttribution photo />}
      </div>
      <a class="btn block" href={`https://www.google.com/search?q=${encodeURIComponent(code)}`} target="_blank" rel="noopener">2 · {tr('nf.web', { code })} ↗</a>
      <button class="btn block" style={{ marginTop: 8 }} onClick={onCreate}>3 · {tr('nf.create')}</button>
      <button class="btn block" style={{ marginTop: 8 }} onClick={onQuick}>4 · {tr('nf.quick')}</button>
    </Sheet>
  );
}

/** Amount chooser used inline (Add food) and in the edit sheet. */
export function PortionPicker({ food, initial, onAdd, buttonLabel, meal }) {
  const [unit, setUnit] = useState(initial.unit);
  const [qty, setQty] = useState(initial.qty);
  const r = nutrientsFor(food, { qty, unit });
  const units = [
    ...(food.portions || []).map(p => ['portion:' + p.id, portionLabel(p.name)]),
    food.basis.unit === 'serving' ? ['serving', servingLabel(food.basis.label)] : [food.basis.unit, tr('picker.' + food.basis.unit)]
  ];
  const isMass = unit === 'g' || unit === 'ml';
  const step = isMass ? 10 : 0.5;
  const pickUnit = u => {
    if (u === unit) return;
    if (u === 'g' || u === 'ml') setQty(Math.round(r.base?.unit === u ? r.base.qty : 100)); else setQty(1);
    setUnit(u);
  };
  return (
    <div class="picker">
      <div class="chips" role="group" aria-label={tr('field.portion')}>{units.map(([u, n]) => <button class="chip" aria-pressed={unit === u} onClick={() => pickUnit(u)}>{n}</button>)}</div>
      {!isMass && <div class="chips" role="group" aria-label={tr('picker.howMany')}>{[0.5, 1, 1.5, 2, 3].map(x => <button class="chip" dir="ltr" aria-pressed={qty === x} onClick={() => setQty(x)}>{x === 0.5 ? '½' : x === 1.5 ? '1½' : x}×</button>)}</div>}
      <div class="stepper">
        <button aria-label={tr('btn.less')} onClick={() => setQty(Math.max(step, +(qty - step).toFixed(2)))}>−</button>
        <input class="in" inputMode="decimal" aria-label={isMass ? tr('picker.amountIn', { unit: U(unit) }) : tr('picker.portions')} value={decStr(qty)}
          onInput={e => { const v = parseFloat(e.currentTarget.value.replace(',', '.')); if (v > 0) setQty(v); }} />
        <button aria-label={tr('btn.more')} onClick={() => setQty(+(qty + step).toFixed(2))}>＋</button>
        <span class="mute small" style={{ minWidth: 54 }}>{isMass ? U(unit) : '×'}</span>
      </div>
      {!food.portions?.length && food.basis.unit !== 'serving' && <p class="tiny dim" style={{ margin: '6px 0 0' }}>{tr('picker.tip')}</p>}
      {r.error ? <div class="warnbox">{r.error}</div> : (
        <div class="prev" aria-live="polite">
          {[['kcal', U('kcal'), 'var(--primary)'], ['protein', tr('nut.protein'), 'var(--protein)'], ['carbs', tr('nut.carbs'), 'var(--carbs)'], ['fat', tr('nut.fat'), 'var(--fat)'], ['sugar', tr('nut.sugar'), 'var(--mute)']].map(([k, l, c]) =>
            <div><b style={{ color: c }}>{r.nutr[k] == null ? '?' : fmt(r.nutr[k], k === 'kcal' ? 0 : 1)}</b><small>{l}</small></div>)}
        </div>)}
      <button class="btn primary block" disabled={!!r.error} onClick={() => onAdd({ qty, unit })}>
        {buttonLabel || '＋ ' + tr(meal ? 'picker.addTo' : 'picker.add', { amount: amountLabel(food, { qty, unit }) + (!isMass && r.base && r.base.unit !== 'serving' && !/\d\s*(g|ml)\b/i.test(amountLabel(food, { qty, unit })) ? ` (${fmt(r.base.qty, 0)} ${U(r.base.unit)})` : ''), meal: meal ? mealName(meal) : '' })}</button>
    </div>
  );
}

/** Log from the Foods screen. */
export function PortionSheet({ food, date, meal: meal0, onClose }) {
  const [meal, setMeal] = useState(meal0);
  return (
    <Sheet title={tr('add.toDiary')} onClose={onClose}>
      <FoodHead food={food} />
      <div class="chips" role="group" aria-label={tr('field.meal')}>{MEALS.map(([k, n]) => <button class="chip" aria-pressed={meal === k} onClick={() => setMeal(k)}>{n}</button>)}</div>
      <PortionPicker food={food} initial={defaultAmount(food)} meal={meal} onAdd={async a => { try { await logFood(food, a, date, meal); onClose(); } catch (e) { toast(e.message); } }} />
    </Sheet>
  );
}

const FoodHead = ({ food }) => (
  <div class="row" style={{ marginBottom: 8 }}><Thumb photoId={food.photoFront} imageUrl={food.imageUrl} category={food.category} name={food.name} lg />
    <div class="grow"><div style={{ fontWeight: 700, fontSize: 17 }} dir="auto">{food.name}</div><div class="tiny mute">{[food.brand, food.retailer].filter(Boolean).join(' · ')}</div></div></div>
);

/** Tap a diary entry: change amount or meal, or delete (with undo). */
export function EntrySheet({ entry, onClose }) {
  const food = useLive(() => get('foods', entry.foodId), [entry.foodId]);
  const [meal, setMeal] = useState(entry.meal);
  if (entry.quick) return <QuickEntry date={entry.date} entry={entry} onClose={onClose} />;
  if (food === undefined) return null;
  const remove = <button class="btn danger block" style={{ marginTop: 8 }} onClick={async () => { await deleteEntry(entry); onClose(); }}>🗑 {tr('entry.remove')}</button>;
  if (!food) return (
    <Sheet title={tr('entry.title')} onClose={onClose}>
      <p><bdi>{entry.foodName}</bdi> — {entryLabel(entry)}</p>
      <p class="small mute">{tr('entry.deletedProduct')}</p>{remove}
    </Sheet>);
  return (
    <Sheet title={tr('entry.title')} onClose={onClose}>
      <FoodHead food={food} />
      <div class="chips" role="group" aria-label={tr('field.meal')}>{MEALS.map(([k, n]) => <button class="chip" aria-pressed={meal === k} onClick={() => setMeal(k)}>{n}</button>)}</div>
      {food.version !== entry.foodVersion && <div class="infobox">{tr('entry.edited')}</div>}
      <PortionPicker food={food} initial={entry.amount} buttonLabel={tr('btn.saveChanges')} onAdd={async a => {
        try { await updateEntry(entry, food, a, meal); toast(tr('entry.updated')); onClose(); } catch (e) { toast(e.message); }
      }} />
      {remove}
    </Sheet>
  );
}
