import { useMemo, useState } from 'preact/hooks';
import { Sheet, Thumb } from '../ui.jsx';
import { useLive, entriesOn, get, all, ensureDay } from '../db.js';
import { totals, nutrientsFor, fmt, amountLabel } from '../calc.js';
import { suggest, solve, retotal, remaining, eligible, KEYS, optionNames } from '../assistant.js';
import { MEALS, mealForNow, logFood, toast, mealName } from '../actions.js';
import { t as tr, U, plural } from '../i18n/index.js';

const NAME = k => tr('nut.' + k);
const UNITK = { kcal: 'kcal', protein: 'g', carbs: 'g', fat: 'g' };
const COLOR = { kcal: 'var(--primary)', protein: 'var(--protein)', carbs: 'var(--carbs)', fat: 'var(--fat)' };

/** "Complete your daily targets" — suggestions from the user's own foods; nothing is added without confirmation. */
export function Assistant({ date, onClose }) {
  const data = useLive(async () => {
    const [entries, day, foods] = await Promise.all([entriesOn(date), get('days', date), all('foods')]);
    const d = day && (day.target || day.noTarget) ? day : await ensureDay(date);   // a target-less day can pick up a new plan (today/future only)
    const t = totals(entries);
    return { rem: remaining(d.target, Object.fromEntries(KEYS.map(k => [k, t[k].value]))), foods: foods.filter(f => !f.archived), target: d.target };
  }, [date]);
  const [useLib, setUseLib] = useState(true);
  const [sel, setSel] = useState([]);          // selected food ids
  const [q, setQ] = useState('');
  const [pick, setPick] = useState(0);          // which option
  const [edit, setEdit] = useState(null);       // edited items for the current option
  const [meal, setMeal] = useState(mealForNow());

  const res = useMemo(() => {
    if (!data) return null;
    const selected = sel.map(id => data.foods.find(f => f.id === id)).filter(Boolean);
    if (!useLib && !selected.length) return { done: false, results: [], needFoods: true };
    return suggest(data.rem, { selected, library: data.foods, useLibrary: useLib });
  }, [data, sel, useLib]);

  if (!data || !res) return null;
  if (!(data.target?.kcal > 0)) return (
    <Sheet title={tr('assist.title')} onClose={onClose}><p>{tr('assist.noTargets')}</p></Sheet>);
  const { rem } = data;
  const opt = res.results[Math.min(pick, res.results.length - 1)];
  const items = edit || opt?.items || [];
  const view = opt ? (edit ? retotal(rem, edit) : opt) : null;
  const matches = q ? data.foods.filter(f => !sel.includes(f.id) && f.name.toLowerCase().includes(q.toLowerCase())).slice(0, 8) : [];

  const setItems = list => setEdit(list);
  const change = (i, dir) => {
    const it = items[i];
    const u = it.amount.unit;
    const step = u.startsWith('portion:') || u === 'serving' ? 0.5 : u === 'ml' ? 10 : 5;
    const qty = Math.max(step, +(it.amount.qty + dir * step).toFixed(2));
    const amount = { ...it.amount, qty };
    const r = nutrientsFor(it.food, amount);
    setItems(items.map((x, j) => j === i ? { ...x, amount, base: r.base.qty, nutr: r.nutr, edited: true } : x));
  };
  const remove = i => {
    const before = items, name = items[i].food.name;
    setItems(items.filter((_, j) => j !== i));
    toast(tr('toast.removed', { name }), () => setEdit(before));   // easy to take back
  };
  const rebalance = () => {
    const locked = {}; items.forEach((it, i) => { if (it.edited) locked[i] = it.base; });
    const r = solve(rem, items.map(i => i.food), locked);
    setEdit(r.items.map(x => ({ ...x, edited: items.find(y => y.food.id === x.food.id)?.edited })));
  };
  const addAll = async () => {
    let n = 0;
    for (const it of items) { try { await logFood(it.food, it.amount, date, meal, { quiet: true }); n++; } catch (e) { toast(e.message); } }
    toast(tr('assist.added', { foods: plural(n, tr('assist.foods')), meal: mealName(meal) }));
    onClose();
  };

  return (
    <Sheet title={tr('assist.title')} onClose={onClose} full>
      <div class="remgrid">{KEYS.map(k => <div><b style={{ color: COLOR[k] }}>{fmt(rem[k], 0)}</b><small>{tr('assist.left.' + k)}</small></div>)}</div>

      {res.done ? (
        <div class="okbox">{tr('assist.done', { kcal: fmt(data.target.kcal, 0) })}</div>
      ) : <>
        <div class="card" style={{ marginTop: 10 }}>
          <label class="check"><input type="checkbox" checked={useLib} onChange={e => { setUseLib(e.currentTarget.checked); setEdit(null); setPick(0); }} /> {tr('assist.useLib')}</label>
          <div class="small" style={{ fontWeight: 650, margin: '6px 0' }}>{tr('assist.have')} <span class="dim tiny">{tr('assist.always')}</span></div>
          <div class="chips wrap" style={{ flexWrap: 'wrap' }}>
            {sel.map(id => { const f = data.foods.find(x => x.id === id); return f && <button class="chip" aria-pressed="true" onClick={() => { setSel(sel.filter(x => x !== id)); setEdit(null); setPick(0); }}><bdi>{f.name}</bdi> ✕</button>; })}
          </div>
          <div class="search"><input class="in" type="search" placeholder={tr('assist.addHave')} value={q} onInput={e => setQ(e.currentTarget.value)} /></div>
          {matches.map(f => <button class="entry" disabled={!eligible(f)} onClick={() => { setSel([...sel, f.id]); setQ(''); setEdit(null); setPick(0); }}>
            <Thumb photoId={f.photoFront} imageUrl={f.imageUrl} category={f.category} name={f.name} /><span class="grow ell" dir="auto">{f.name}</span><span class="tiny dim">{eligible(f) ? '＋' : tr('assist.missing')}</span></button>)}
          {!!res.skipped?.length && <div class="tiny dim">{tr('assist.skipped', { list: res.skipped.map(f => f.name).join(tr('list.sep')) })}</div>}
        </div>

        {res.needFoods && <div class="empty">{tr('assist.needFoods')}</div>}
        {!res.needFoods && !res.results.length && <div class="infobox">{tr('assist.none')}</div>}

        {opt && <>
          {res.results.length > 1 && <div class="seg opts" role="group" aria-label={tr('assist.options')} style={{ marginTop: 6 }}>
            {optionNames(res.results).map((name, i) => <button class="optname" aria-pressed={pick === i} aria-label={tr('assist.option', { n: i + 1 }) + ': ' + name} onClick={() => { setPick(i); setEdit(null); }}><bdi>{name}</bdi></button>)}</div>}
          <div class="card">
            {items.map((it, i) => (
              <div class="row" style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                <Thumb photoId={it.food.photoFront} imageUrl={it.food.imageUrl} category={it.food.category} name={it.food.name} />
                <div class="grow" style={{ minWidth: 0 }}><div class="ell" dir="auto" style={{ fontWeight: 650 }}>{it.food.name}</div>
                  <div class="tiny mute meta"><span class="qty">{amountLabel(it.food, it.amount)}</span>{it.amount.unit.startsWith('portion:') && <span class="qty">{fmt(it.base, 0)} {U(it.food.basis.unit)}</span>}<span class="qty">{fmt(it.nutr.kcal, 0)} {U('kcal')}</span><span class="qty">{fmt(it.nutr.protein)} {U('g')} {tr('nut.protein')}</span></div></div>
                <div class="mini">
                  <button aria-label={tr('assist.less', { name: it.food.name })} onClick={() => change(i, -1)}>−</button>
                  <button aria-label={tr('assist.more', { name: it.food.name })} onClick={() => change(i, 1)}>＋</button>
                  <button class="rm" aria-label={tr('btn.removeName', { name: it.food.name })} onClick={() => remove(i)}>✕</button>
                </div>
              </div>))}
            <div style={{ marginTop: 10 }}>
              {KEYS.map(k => {
                const s = view.status[k], v = view.totals[k];
                return (<div class="fitrow">
                  <span>{NAME(k)}</span>
                  <div class="t"><i style={{ width: Math.min(100, rem[k] > 0 ? v / rem[k] * 100 : (v > 0 ? 100 : 0)) + '%', background: s.state === 'over' ? 'var(--yellow)' : COLOR[k] }} /></div>
                  <span class={'fs ' + s.state}><bdi>{fmt(v, 0)}/{fmt(rem[k], 0)}</bdi> {s.state === 'ok' ? '✓' : s.state === 'under' ? '· ' + tr('assist.short', { n: fmt(-s.diff, 0) }) : '· ' + tr('assist.over', { n: fmt(s.diff, 0) })}</span>
                </div>);
              })}
            </div>
            {view.note && <p class="tiny mute" style={{ marginBottom: 0 }}>{view.note}</p>}
            {edit && edit.some(x => x.edited) && <button class="btn ghost block" style={{ marginTop: 8 }} onClick={rebalance}>⚖ {tr('assist.rebalance')}</button>}
          </div>
          <div class="chips" role="group" aria-label={tr('field.meal')}>{MEALS.map(([k, n]) => <button class="chip" aria-pressed={meal === k} onClick={() => setMeal(k)}>{n}</button>)}</div>
          <button class="btn primary block" disabled={!items.length} onClick={addAll}>＋ {tr('assist.addAll', { foods: plural(items.length, tr('assist.foods')), meal: mealName(meal) })}</button>
          <p class="tiny dim" style={{ textAlign: 'center' }}>{tr('assist.footer')}</p>
        </>}
      </>}
    </Sheet>
  );
}
