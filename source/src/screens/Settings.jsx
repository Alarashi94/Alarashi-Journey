import { APP_VERSION, checkForUpdate } from '../version.js';
import { useState } from 'preact/hooks';
import { Sheet, NumIn } from '../ui.jsx';
import { useLive, profiles, put, del, getSetting, setSetting, all, uid } from '../db.js';
import { macroKcal, fmt } from '../calc.js';
import { makeBackup, download, readBackup, restoreBackup, markBackedUp } from '../backup.js';
import { toast } from '../actions.js';
import { t as tr, U, getLang, applyLang, fmtDateTime, setNumberFormat } from '../i18n/index.js';
import { profileName } from '../labels.js';
import { LegalPage, LEGAL_ITEMS } from './Legal.jsx';
import { applyTheme } from '../theme.js';

const WD = i => tr('wd.' + i);

export function Settings({ onClose }) {
  const data = useLive(async () => ({
    ps: await profiles(), gam: await getSetting('gamification', true), wt: await getSetting('weightTracking', false), theme: await getSetting('theme', 'dark'),
    last: await getSetting('lastBackup', null), language: await getSetting('language', 'en'), numberFormat: await getSetting('numberFormat', 'auto'), persisted: await getSetting('persisted', false), counts: { foods: (await all('foods')).length, entries: (await all('entries')).length }
  }), []);
  const [editP, setEditP] = useState(null);
  const [legal, setLegal] = useState(null);
  const [restore, setRestore] = useState(null);
  if (!data) return null;

  const backup = async share => {
    const { file, counts } = await makeBackup();
    if (share && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], title: tr('backup.shareTitle') }); await markBackedUp(); toast(tr('backup.shared')); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    download(file); await markBackedUp();
    toast(tr('backup.saved', { foods: counts.foods, entries: counts.entries, photos: counts.photos }));
  };

  const setLanguage = async l => { await setSetting('language', l); applyLang(l); };
  return (
    <Sheet title={tr('settings.title')} onClose={onClose} full>
      <div class="card">
        <h2 class="h2">{tr('settings.language')}</h2>
        <div class="seg" role="group" aria-label={tr('settings.language')} style={{ marginTop: 8 }}>
          <button aria-pressed={getLang() === 'en'} onClick={() => setLanguage('en')} lang="en">English</button>
          <button aria-pressed={getLang() === 'ar'} onClick={() => setLanguage('ar')} lang="ar" style={{ fontFamily: "'El Messiri', var(--font)" }}>العربية</button>
        </div>
        <p class="tiny dim">{tr('settings.languageHint')}</p>
        <h3 class="h2" style={{ marginTop: 14, fontSize: 16 }}>{tr('settings.numbers')}</h3>
        <div class="seg" role="group" aria-label={tr('settings.numbers')} style={{ marginTop: 8 }}>
          {[['auto', tr('settings.numbersAuto')], ['en', '1,234.5'], ['de', '1.234,5']].map(([v, l]) =>
            <button aria-pressed={data.numberFormat === v} onClick={async () => { await setSetting('numberFormat', v); setNumberFormat(v); }} dir="ltr">{l}</button>)}
        </div>
        <p class="tiny dim">{tr('settings.numbersHint')}</p>
      </div>

      <div class="card">
        <h2 class="h2">{tr('settings.profiles')}</h2>
        {!data.ps.length && <p class="small mute">{tr('settings.noPlans')}</p>}
        {data.ps.map(p => {
          const full = [p.protein, p.carbs, p.fat, p.kcal].every(v => typeof v === 'number');
          const mk = full ? macroKcal(p) : null;
          return (<button class="entry" onClick={() => setEditP({ ...p })}>
            <div class="grow"><div class="n" dir="auto">{profileName(p)}</div>
              <div class="a">{planSummary(p)}</div>
              {full && p.kcal > 0 && Math.abs(mk - p.kcal) / p.kcal >= 0.05 && <div class="tiny" style={{ color: 'var(--warn-ink)' }}>{tr('settings.macroMismatch', { mk: fmt(mk, 0), kcal: p.kcal })}</div>}
              {!!p.weekdays?.length && <div class="tiny dim">{tr('settings.defaultOn', { days: p.weekdays.map(WD).join(tr('list.sep')) })}</div>}
            </div><span class="mute" aria-hidden="true">›</span></button>);
        })}
        <button class="btn block" style={{ marginTop: 8 }} onClick={() => setEditP({ id: uid(), isNew: true, name: '', order: data.ps.length ? Math.max(...data.ps.map(p => p.order ?? 0)) + 1 : 0, kcal: null, protein: null, carbs: null, fat: null, sugarGreen: null, sugarRed: null, weekdays: [] })}>＋ {tr('settings.newPlan')}</button>
        <p class="tiny dim">{tr('settings.profilesHint')}</p>
      </div>

      <div class="card">
        <h2 class="h2">{tr('settings.data')}</h2>
        <p class="small mute">{tr('settings.dataCounts', { foods: data.counts.foods, entries: data.counts.entries })}{data.persisted ? ' ' + tr('settings.persisted') : ''}</p>
        <div class={data.last && Date.now() - new Date(data.last) < 7 * 864e5 ? 'okbox' : 'warnbox'}>
          {data.last ? tr('backup.last', { date: fmtDateTime(data.last) }) : tr('backup.none')} {tr('backup.why')}
        </div>
        <div class="grid2">
          <button class="btn primary" onClick={() => backup(true)}>⇪ {tr('backup.share')}</button>
          <button class="btn" onClick={() => backup(false)}>⇩ {tr('backup.file')}</button>
        </div>
        <label class="btn block" style={{ position: 'relative', marginTop: 8 }}>⟲ {tr('backup.restore')}
          <input type="file" accept=".json,application/json" style={{ position: 'absolute', inset: 0, opacity: 0 }} onChange={async e => {
            const f = e.currentTarget.files[0]; if (!f) return;
            try { setRestore(await readBackup(f)); } catch (err) { toast(err.message); }
          }} /></label>
      </div>

      <div class="card">
        <h2 class="h2">{tr('settings.prefs')}</h2>
        <label class="check"><input type="checkbox" checked={data.gam} onChange={e => setSetting('gamification', e.currentTarget.checked)} /> {tr('settings.gamification')}</label>
        <label class="check"><input type="checkbox" checked={data.wt} onChange={e => setSetting('weightTracking', e.currentTarget.checked)} /> {tr('settings.weight')}</label>
        <div class="seg" role="group" aria-label={tr('settings.theme')} style={{ marginTop: 8 }}>
          {[['dark', tr('settings.dark')], ['light', tr('settings.light')]].map(([v, l]) => <button aria-pressed={data.theme === v} onClick={() => { setSetting('theme', v); applyTheme(v); }}>{l}</button>)}
        </div>
        <p class="tiny dim">{tr('settings.motion')}</p>
        <p class="tiny dim">{tr('settings.privacy')}</p>
      </div>

      <div class="card small mute">
        <b style={{ color: "var(--ink)" }}>{tr('app.name')}</b> <bdi dir="ltr">v{APP_VERSION}</bdi> · {tr('about.offline')}<br />
        <button class="btn ghost" style={{ margin: '8px 0' }} onClick={async () => toast(tr('update.' + await checkForUpdate()))}>{tr('update.check')}</button><br />

        {tr('about.font')}<br />
        {tr('about.medical')}
      </div>

      <div class="card">
        <h2 class="h2">{tr('legal.title')}</h2>
        {LEGAL_ITEMS.map(k => <button class="linkrow" onClick={() => setLegal(k)}><span class="grow">{tr('legal.' + k)}</span><span class="mute" aria-hidden="true">›</span></button>)}
      </div>
      {legal && <LegalPage id={legal} onClose={() => setLegal(null)} />}

      {editP && <ProfileEditor p={editP} onClose={() => setEditP(null)} />}
      {restore && <Sheet title={tr('restore.title')} onClose={() => setRestore(null)}>
        <p>{tr('restore.text', { date: fmtDateTime(restore.exportedAt), foods: restore.stores.foods?.length || 0, entries: restore.stores.entries?.length || 0 })}</p>
        <div class="warnbox">{tr('restore.warn')}</div>
        <button class="btn danger block" onClick={async () => { await restoreBackup(restore); setRestore(null); toast(tr('restore.done')); }}>{tr('restore.confirm')}</button>
      </Sheet>}
    </Sheet>
  );
}

const VALS = ['kcal', 'protein', 'carbs', 'fat', 'sugarGreen', 'sugarRed'];
const okNum = v => v == null || (typeof v === 'number' && isFinite(v) && v >= 0);
function planSummary(p) {
  const v = (x, u) => (typeof x === 'number' ? `${x} ${U(u)}` : '–');
  const sugar = typeof p.sugarGreen === 'number' && typeof p.sugarRed === 'number';
  return <>{`${v(p.kcal, 'kcal')} · ${tr('abbr.p')} ${v(p.protein, 'g')} · ${tr('abbr.c')} ${v(p.carbs, 'g')} · ${tr('abbr.f')} ${v(p.fat, 'g')}`}
    {sugar && <> · {tr('nut.sugar')} <bdi dir="ltr">{p.sugarGreen}–{p.sugarRed}</bdi> {U('g')}</>}</>;
}

/** Create or edit a nutrition plan. Every value is optional; empty stays "no target", never 0. */
export function ProfileEditor({ p: init, onClose, onSaved }) {
  const shown = init.isNew ? '' : profileName(init);
  const [p, setP] = useState({ ...init, name: shown });
  const [confirmDel, setConfirmDel] = useState(false);
  const set = (k, v) => setP(x => ({ ...x, [k]: v }));
  const full = ['protein', 'carbs', 'fat', 'kcal'].every(k => typeof p[k] === 'number');
  const mk = full ? macroKcal(p) : null;
  const sugarOk = p.sugarGreen == null || p.sugarRed == null || p.sugarGreen <= p.sugarRed;
  const valid = VALS.every(k => okNum(p[k])) && sugarOk && p.name.trim();
  const diff = full ? Math.abs(mk - p.kcal) : 0;
  return (
    <Sheet title={init.isNew ? tr('settings.newPlan') : tr('profile.editTitle', { name: shown })} onClose={onClose}>
      <label class="f"><span>{tr('field.name')}</span><input class="in" dir="auto" value={p.name} placeholder={tr('profile.namePh')} onInput={e => set('name', e.currentTarget.value)} /></label>
      <p class="tiny dim">{tr('profile.optional')}</p>
      <div class="nutgrid">
        <NumIn label={tr('nut.kcal')} unit="kcal" value={p.kcal} onChange={v => set('kcal', v)} />
        <NumIn label={tr('nut.protein')} unit="g" value={p.protein} onChange={v => set('protein', v)} />
        <NumIn label={tr('nut.carbs')} unit="g" value={p.carbs} onChange={v => set('carbs', v)} />
        <NumIn label={tr('nut.fat')} unit="g" value={p.fat} onChange={v => set('fat', v)} />
        <NumIn label={tr('profile.sugarGreen')} unit="g" value={p.sugarGreen} onChange={v => set('sugarGreen', v)} />
        <NumIn label={tr('profile.sugarRed')} unit="g" value={p.sugarRed} onChange={v => set('sugarRed', v)} />
      </div>
      {!sugarOk && <div class="warnbox small">{tr('profile.sugarOrder')}</div>}
      {full && <div class="infobox small">{tr('profile.sum', { mk: fmt(mk, 0) })} {diff >= 1 ? tr(mk > p.kcal ? 'profile.more' : 'profile.less', { d: fmt(diff, 0) }) : tr('profile.matches')}</div>}
      <p class="small" style={{ marginBottom: 4 }}>{tr('profile.defaultOn')}</p>
      <div class="chips" style={{ flexWrap: "wrap" }}>{[1, 2, 3, 4, 5, 6, 0].map(i => <button class="chip" aria-pressed={(p.weekdays || []).includes(i)} onClick={() => set('weekdays', (p.weekdays || []).includes(i) ? p.weekdays.filter(x => x !== i) : [...(p.weekdays || []), i])}>{WD(i)}</button>)}</div>
      <p class="tiny dim">{tr('profile.switchHint')}</p>
      <button class="btn primary block" disabled={!valid} onClick={async () => {
        const name = !init.isNew && p.name.trim() === shown ? init.name : p.name.trim();   // untouched built-in name keeps its stable value
        const rec = { ...p, name }; delete rec.isNew;
        for (const k of VALS) if (rec[k] == null) rec[k] = null;
        await put('profiles', rec);
        if ((p.weekdays || []).length) for (const o of await profiles()) if (o.id !== p.id && o.weekdays?.some(d => p.weekdays.includes(d))) await put('profiles', { ...o, weekdays: o.weekdays.filter(d => !p.weekdays.includes(d)) });
        toast(tr('profile.saved')); onSaved?.(rec); onClose();
      }}>{tr('profile.save')}</button>
      {!init.isNew && (confirmDel
        ? <div class="warnbox small" style={{ marginTop: 10 }}>{tr('profile.delText')}
            <div class="grid2" style={{ marginTop: 8 }}><button class="btn" onClick={() => setConfirmDel(false)}>{tr('btn.cancel')}</button>
              <button class="btn danger" onClick={async () => { await del('profiles', init.id); toast(tr('profile.deleted')); onClose(); }}>{tr('btn.delete')}</button></div></div>
        : <button class="btn ghost block" style={{ marginTop: 8 }} onClick={() => setConfirmDel(true)}>{tr('profile.delete')}</button>)}
    </Sheet>
  );
}
