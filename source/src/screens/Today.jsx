import { useState } from 'preact/hooks';
import { useLive, entriesOn, get, profiles, ensureDay, put, all, NO_PLAN } from '../db.js';
import { totals, sugarBand, fmt, addDays, localDate } from '../calc.js';
import { Ring, Bar, Thumb, Sheet } from '../ui.jsx';
import { MEALS, copyMeal, removeEntries, afterChange, toast, mealName, mealForNow } from '../actions.js';
import { t as tr, fmtDate, plural, pl, U } from '../i18n/index.js';
import { profileName, snapName, entryLabel } from '../labels.js';
import { messageFor } from '../game.js';
import { EntrySheet } from './AddFlow.jsx';
import { Assistant } from './Assistant.jsx';
import { uid, now } from '../db.js';

const BAND = { green: 'var(--green)', yellow: 'var(--yellow)', red: 'var(--red)', unknown: 'var(--dim)' };

export function Today({ date, setDate, onAdd }) {
  const today = localDate();
  const data = useLive(async () => {
    const [entries, day, ps, prev] = await Promise.all([entriesOn(date), get('days', date), profiles(), entriesOn(addDays(date, -1))]);
    const d = day && (day.target || day.noTarget) ? day : await ensureDay(date);   // a target-less day can pick up a new plan (today/future only)
    const msg = await messageFor({ date, day: d, entriesCount: entries.length });
    return { entries: entries.sort((a, b) => a.createdAt.localeCompare(b.createdAt)), day: d, ps, msg, prev };
  }, [date]);
  const [edit, setEdit] = useState(null);
  const [saveCombo, setSaveCombo] = useState(null);
  const [assist, setAssist] = useState(false);
  const [repeat, setRepeat] = useState(false);
  if (!data) return <div class="empty">{tr('loading')}</div>;
  const { entries, day, ps, msg, prev } = data;
  const t = totals(entries);
  const tg = day.target || {};                 // no plan → no targets: totals only, never "0 left"
  const hasKcal = typeof tg.kcal === 'number' && tg.kcal > 0;
  const hasSugar = typeof tg.sugarGreen === 'number' && typeof tg.sugarRed === 'number';
  const band = sugarBand(t.sugar.incomplete && t.sugar.known === 0 ? null : t.sugar.value, tg.sugarGreen, tg.sugarRed);
  const label = date === today ? tr('date.today') : date === addDays(today, -1) ? tr('date.yesterday') : fmtDate(date, { weekday: 'long' });
  const remaining = hasKcal ? tg.kcal - t.kcal.value : null;

  // Changing the plan only changes this day's targets; the toast says what changed and can put it back exactly.
  const switchPlan = async id => {
    if ((id === NO_PLAN && !day.profileId) || id === day.profileId) return;
    const before = { ...day };
    const after = await ensureDay(date, id);
    const k = after.target?.kcal;
    toast(k ? tr('plan.switched', { name: snapName(after.target, after.profileId), kcal: fmt(k, 0) }) : tr('plan.switchedNone'),
      async () => { await put('days', before); afterChange(); });
  };
  const prevKcal = prev.reduce((s, e) => s + (e.nutr.kcal || 0), 0), prevUnknown = prev.some(e => e.nutr.kcal == null);

  return (
    <div>
      <div class="datebar">
        <button class="iconbtn" aria-label={tr('date.prev')} onClick={() => setDate(addDays(date, -1))}>‹</button>
        <button class="d" aria-label={tr('date.choose')}>{label}<small>{fmtDate(date, { day: 'numeric', month: 'long', year: 'numeric' })}</small>
          <input type="date" value={date} onChange={e => e.currentTarget.value && setDate(e.currentTarget.value)} aria-label={tr('date.pick')} />
        </button>
        <button class="iconbtn" aria-label={tr('date.next')} onClick={() => setDate(addDays(date, 1))}>›</button>
      </div>

      {ps.length > 0 && <div class="seg" role="group" aria-label={tr('profile.aria')}>
        {ps.map(p => <button aria-pressed={day.profileId === p.id} onClick={() => switchPlan(p.id)}>{p.id === 'rest' ? '🌙 ' : p.id === 'workout' ? '⚡ ' : ''}{profileName(p)}</button>)}
        <button aria-pressed={!day.profileId} onClick={() => switchPlan(NO_PLAN)}>{tr('profile.none')}</button>
      </div>}

      {entries.length ? <>
      <div class="card">
          <div class="dash">
            <Ring value={t.kcal.value} target={tg.kcal} />
            <div class="bars">
              <Bar label={tr('nut.protein')} value={t.protein.value} target={tg.protein} color="var(--protein)" incomplete={t.protein.incomplete} />
              <Bar label={tr('nut.carbs')} value={t.carbs.value} target={tg.carbs} color="var(--carbs)" incomplete={t.carbs.incomplete} />
              <Bar label={tr('nut.fat')} value={t.fat.value} target={tg.fat} color="var(--fat)" incomplete={t.fat.incomplete} />
            </div>
          </div>
          <div class="row between small" style={{ marginTop: 12 }}>
            <span class="mute">{remaining == null ? tr('today.noTargets') : remaining >= 0 ? tr('today.remaining', { n: fmt(remaining, 0) }) : tr('today.above', { n: fmt(-remaining, 0) })}{t.kcal.incomplete && <span class="inc"> · {tr('today.energyUnknown')}</span>}</span>
            <span class="mute">{plural(entries.length, tr('today.entries'))}</span>
          </div>
          <div class="sugar">
            {hasSugar && <span class="dot" style={{ background: BAND[band] }} />}
            <span class="grow">{tr('nut.sugar')} <b><bdi>{t.sugar.incomplete ? '≥ ' : ''}{fmt(t.sugar.value)} {U('g')}</bdi></b>{hasSugar && <> · {tr('band.' + band)}</>}</span>
  
          </div>
          {hasSugar && <div class="tiny dim" style={{ marginTop: 6 }}>{tr('today.sugarLegend', { g: tg.sugarGreen, r: tg.sugarRed })}</div>}
          {t.sugar.incomplete && <div class="tiny dim" style={{ marginTop: 6 }}>{tr('today.sugarUnknown', { list: entries.filter(e => e.nutr.sugar == null).map(e => e.foodName).join(tr('list.sep')) })}</div>}
        </div>
      </> : (
        <div class="card emptyday">
          <h2 class="h2">{date === today ? tr('today.emptyTitle') : tr('today.noEntries')}</h2>
          {date === today && <p class="mute" style={{ margin: '4px 0 12px' }}>{tr('today.emptyText')}</p>}
          <button class="btn primary block" onClick={() => onAdd(mealForNow())}>＋ {tr('today.emptyBtn')}</button>
          {hasKcal && <p class="tiny dim" style={{ margin: '10px 0 0' }}>{tr('today.emptyTarget', { kcal: fmt(tg.kcal, 0) })}</p>}
        </div>)}

      {entries.length > 0 && msg && <p class="msg">{msg}</p>}

      {!entries.length && prev.length > 0 && <button class="btn block" style={{ marginTop: 6 }} onClick={() => setRepeat(true)}>↻ {tr('today.repeatDay')} <span class="mute">· <span class="qty">{pl('count.items', prev.length)}</span></span></button>}
      {repeat && <RepeatSheet from={addDays(date, -1)} to={date} prev={prev} existing={entries.length} kcal={prevKcal} unknown={prevUnknown} onClose={() => setRepeat(false)} />}

      {!hasKcal && date === today && entries.length > 0 && <button class="assist muted" onClick={() => window.dispatchEvent(new Event('nq:settings'))}>
        <span class="ic" aria-hidden="true">⚖</span>
        <span class="grow"><b>{tr('assist.title')}</b><span class="s">{tr('assist.noTargets')}</span></span>
        <span class="mute" aria-hidden="true">›</span></button>}
      {remaining > 50 && entries.length > 0 && <button class="assist" onClick={() => setAssist(true)}>
        <span class="ic" aria-hidden="true">✨</span>
        <span class="grow"><b>{tr('assist.entry')}</b><span class="s">{tr('assist.entrySub')}</span></span>
        <span class="mute" aria-hidden="true">›</span></button>}

      {MEALS.map(([k, name]) => {
        const list = entries.filter(e => (e.meal || 'snacks') === k);
        const kc = list.reduce((s, e) => s + (e.nutr.kcal || 0), 0);
        return (
          <div class="card meal">
            <h3><span>{name}</span><span class="k">{list.length ? `${fmt(kc, 0)} ${U('kcal')}` : ''}</span></h3>
            {list.map(e => (
              <button class="entry" onClick={() => setEdit(e)}>
                <Thumb photoId={e.photoId} imageUrl={e.imageUrl} category={e.quick ? 'Quick' : undefined} name={e.foodName} />
                <div class="grow"><div class="n ell" dir="auto">{e.foodName}</div><div class="a ell">{entryLabel(e)}</div></div>
                <div class="k">{fmt(e.nutr.kcal, 0)}<small>{tr('today.protShort', { n: fmt(e.nutr.protein) })}</small></div>
              </button>
            ))}
            <div class="addline">
              <button class="btn" onClick={() => onAdd(k)}>＋ {tr('btn.add')}</button>
              {!list.length && prev.some(e => (e.meal || 'snacks') === k) && <button class="btn ghost" onClick={async () => {
                const ids = await copyMeal(addDays(date, -1), k, date);
                toast(tr('today.copied', { n: ids.length }), () => removeEntries(ids));
              }}>↻ {tr('today.sameAsYesterday')}</button>}
              {list.length > 1 && <button class="btn ghost" onClick={() => setSaveCombo({ meal: k, list })}>☆ {tr('today.saveAsMeal')}</button>}
            </div>
          </div>
        );
      })}

      <label class="check card">
        <input type="checkbox" checked={!!day.complete} onChange={async e => { await put('days', { ...day, complete: e.currentTarget.checked }); afterChange(); }} />
        <span>{tr('today.complete')}<br /><span class="tiny dim">{tr('today.completeHint')}</span></span>
      </label>

      {edit && <EntrySheet entry={edit} onClose={() => setEdit(null)} />}
      {assist && <Assistant date={date} onClose={() => setAssist(false)} />}
      {saveCombo && <SaveCombo {...saveCombo} onClose={() => setSaveCombo(null)} />}
    </div>
  );
}

function SaveCombo({ meal, list, onClose }) {
  const [name, setName] = useState(tr('combo.defaultName', { meal: mealName(meal) }));
  return (
    <Sheet title={tr('combo.title')} onClose={onClose}>
      <label class="f"><span>{tr('field.name')}</span><input class="in" value={name} onInput={e => setName(e.currentTarget.value)} /></label>
      <ul class="small mute">{list.map(e => <li><bdi>{e.foodName}</bdi> — {entryLabel(e)}</li>)}</ul>
      <button class="btn primary block" disabled={!name.trim()} onClick={async () => {
        await put('combos', { id: uid(), name: name.trim(), meal, items: list.map(e => ({ foodId: e.foodId, name: e.foodName, amount: e.amount, label: e.label })), createdAt: now() });
        afterChange(); toast(tr('combo.saved')); onClose();
      }}>{tr('combo.save')}</button>
    </Sheet>
  );
}

/** Preview before copying a whole day: what, from when, how much is known — appended to today, never replacing. */
function RepeatSheet({ from, to, prev, existing, kcal, unknown, onClose }) {
  const [busy, setBusy] = useState(false);
  const byMeal = MEALS.map(([k, n]) => [n, prev.filter(e => (e.meal || 'snacks') === k)]).filter(([, l]) => l.length);
  return (
    <Sheet title={tr('repeat.title')} onClose={onClose}>
      <p class="mute" style={{ marginTop: 0 }}>{tr('repeat.from', { date: fmtDate(from, { weekday: 'long', day: 'numeric', month: 'long' }) })}</p>
      <div class="card">
        {byMeal.map(([n, l]) => <div class="row small" style={{ padding: '4px 0' }}><b class="grow">{n}</b><span class="mute">{l.map(e => e.foodName).join(tr('list.sep'))}</span></div>)}
        <div class="row" style={{ borderTop: '1px solid var(--line)', marginTop: 6, paddingTop: 8 }}>
          <span class="grow">{pl('count.items', prev.length)}</span>
          <b class="qty">{unknown ? '≥ ' : ''}{fmt(kcal, 0)} {U('kcal')}</b></div>
        {unknown && <p class="tiny dim" style={{ margin: '4px 0 0' }}>{tr('repeat.unknown')}</p>}
      </div>
      <p class="small">{existing ? tr('repeat.appendTo', { n: existing }) : tr('repeat.append')}</p>
      <button class="btn primary block" disabled={busy} onClick={async () => {
        setBusy(true);
        let ids = []; for (const [k] of MEALS) ids = ids.concat(await copyMeal(from, k, to));
        toast(tr('today.repeated', { n: ids.length }), () => removeEntries(ids));
        onClose();
      }}>↻ {tr('repeat.go', { items: pl('count.items', prev.length) })}</button>
    </Sheet>
  );
}
