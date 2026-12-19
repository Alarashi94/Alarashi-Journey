import { useState } from 'preact/hooks';
import { useLive, entriesOn, get, profiles, ensureDay, put, all, NO_PLAN } from '../db.js';
import { totals, sugarBand, fmt, addDays, localDate } from '../calc.js';
import { Ring, Bar, Thumb, Sheet } from '../ui.jsx';
import { MEALS, copyMeal, afterChange, toast, mealName } from '../actions.js';
import { t as tr, fmtDate, plural, U } from '../i18n/index.js';
import { profileName, entryLabel } from '../labels.js';
import { messageFor } from '../game.js';
import { EntrySheet } from './AddFlow.jsx';
import { Assistant } from './Assistant.jsx';
import { uid, now } from '../db.js';

const BAND = { green: 'var(--green)', yellow: 'var(--yellow)', red: 'var(--red)', unknown: 'var(--dim)' };

export function Today({ date, setDate, onAdd }) {
  const today = localDate();
  const data = useLive(async () => {
    const [entries, day, ps] = await Promise.all([entriesOn(date), get('days', date), profiles()]);
    const d = day && (day.target || day.noTarget) ? day : await ensureDay(date);   // a target-less day can pick up a new plan (today/future only)
    const msg = await messageFor({ date, day: d, entriesCount: entries.length });
    return { entries: entries.sort((a, b) => a.createdAt.localeCompare(b.createdAt)), day: d, ps, msg };
  }, [date]);
  const [edit, setEdit] = useState(null);
  const [saveCombo, setSaveCombo] = useState(null);
  const [assist, setAssist] = useState(false);
  if (!data) return <div class="empty">{tr('loading')}</div>;
  const { entries, day, ps, msg } = data;
  const t = totals(entries);
  const tg = day.target || {};                 // no plan → no targets: totals only, never "0 left"
  const hasKcal = typeof tg.kcal === 'number' && tg.kcal > 0;
  const hasSugar = typeof tg.sugarGreen === 'number' && typeof tg.sugarRed === 'number';
  const band = sugarBand(t.sugar.incomplete && t.sugar.known === 0 ? null : t.sugar.value, tg.sugarGreen, tg.sugarRed);
  const label = date === today ? tr('date.today') : date === addDays(today, -1) ? tr('date.yesterday') : fmtDate(date, { weekday: 'long' });
  const remaining = hasKcal ? tg.kcal - t.kcal.value : null;

  return (
    <div>
      <div class="datebar">
        <button class="iconbtn flip" aria-label={tr('date.prev')} onClick={() => setDate(addDays(date, -1))}>‹</button>
        <button class="d" aria-label={tr('date.choose')}>{label}<small>{fmtDate(date, { day: 'numeric', month: 'long', year: 'numeric' })}</small>
          <input type="date" value={date} onChange={e => e.currentTarget.value && setDate(e.currentTarget.value)} aria-label={tr('date.pick')} />
        </button>
        <button class="iconbtn flip" aria-label={tr('date.next')} onClick={() => setDate(addDays(date, 1))}>›</button>
      </div>

      {ps.length > 0 && <div class="seg" role="group" aria-label={tr('profile.aria')}>
        {ps.map(p => <button aria-pressed={day.profileId === p.id} onClick={() => ensureDay(date, p.id)}>{p.id === 'rest' ? '🌙 ' : p.id === 'workout' ? '⚡ ' : ''}{profileName(p)}</button>)}
        <button aria-pressed={!day.profileId} onClick={() => ensureDay(date, NO_PLAN)}>{tr('profile.none')}</button>
      </div>}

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
          {hasSugar && <bdi class="tiny dim" dir="ltr">&lt;{tg.sugarGreen} · {tg.sugarGreen}–{tg.sugarRed} · &gt;{tg.sugarRed}</bdi>}
        </div>
        {t.sugar.incomplete && <div class="tiny dim" style={{ marginTop: 6 }}>{tr('today.sugarUnknown', { list: entries.filter(e => e.nutr.sugar == null).map(e => e.foodName).join(tr('list.sep')) })}</div>}
      </div>

      {msg && <p class="msg">{msg}</p>}

      {!entries.length && <button class="btn block" style={{ marginTop: 6 }} onClick={async () => {
        let n = 0; for (const [k] of MEALS) n += await copyMeal(addDays(date, -1), k, date);
        toast(n ? tr('today.repeated', { n }) : tr('today.nothingYesterday'));
      }}>↻ {tr('today.repeatDay')}</button>}

      {!hasKcal && date === today && entries.length > 0 && <button class="assist muted" onClick={() => window.dispatchEvent(new Event('nq:settings'))}>
        <span class="ic" aria-hidden="true">⚖</span>
        <span class="grow"><b>{tr('assist.title')}</b><span class="s">{tr('assist.noTargets')}</span></span>
        <span class="mute flip">›</span></button>}
      {remaining > 50 && entries.length > 0 && <button class="assist" onClick={() => setAssist(true)}>
        <span class="ic" aria-hidden="true">✨</span>
        <span class="grow"><b>{tr('assist.entry')}</b><span class="s">{tr('assist.entrySub')}</span></span>
        <span class="mute flip">›</span></button>}

      {MEALS.map(([k, name]) => {
        const list = entries.filter(e => (e.meal || 'snacks') === k);
        const kc = list.reduce((s, e) => s + (e.nutr.kcal || 0), 0);
        return (
          <div class="card meal">
            <h3><span>{name}</span><span class="k">{list.length ? `${fmt(kc, 0)} ${U('kcal')}` : ''}</span></h3>
            {list.map(e => (
              <button class="entry" onClick={() => setEdit(e)}>
                <Thumb photoId={e.photoId} imageUrl={e.imageUrl} category={e.quick ? 'Quick' : undefined} />
                <div class="grow"><div class="n ell" dir="auto">{e.foodName}</div><div class="a ell">{entryLabel(e)}</div></div>
                <div class="k">{fmt(e.nutr.kcal, 0)}<small>{tr('today.protShort', { n: fmt(e.nutr.protein) })}</small></div>
              </button>
            ))}
            <div class="addline">
              <button class="btn" onClick={() => onAdd(k)}>＋ {tr('btn.add')}</button>
              {!list.length && <button class="btn ghost" onClick={async () => { const n = await copyMeal(addDays(date, -1), k, date); toast(n ? tr('today.copied', { n }) : tr('today.nothingMeal', { meal: name })); }}>↻ {tr('today.sameAsYesterday')}</button>}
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
