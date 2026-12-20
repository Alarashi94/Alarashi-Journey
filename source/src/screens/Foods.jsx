import { useMemo, useState } from 'preact/hooks';
import { t as tr, U, plural, fmtDate } from '../i18n/index.js';
import { catName, entryLabel } from '../labels.js';
import { useLive, all } from '../db.js';
import { fmt, servingLabel } from '../calc.js';
import { Thumb, Macro } from '../ui.jsx';
import { FoodEditor } from './FoodEditor.jsx';
import { PortionSheet } from './AddFlow.jsx';
import { mealForNow, findSimilar, toast } from '../actions.js';
import { CompareSheet } from './Compare.jsx';
import { BackStep } from '../nav.js';
import { MAX_PRODUCTS } from '../compare.js';
import { ICONS } from '../icons.jsx';

export function Foods({ date }) {
  const foods = useLive(() => all('foods'), []);
  const [q, setQ] = useState('');
  const [shop, setShop] = useState('');
  const [cat, setCat] = useState('');
  const [onlyFav, setOnlyFav] = useState(false);
  const [archived, setArchived] = useState(false);
  const [dupes, setDupes] = useState(false);
  const [edit, setEdit] = useState(null);
  const [log, setLog] = useState(null);
  // comparison: selection mode keeps stable IDs across search and filters; leaving the mode clears it
  const [selecting, setSelecting] = useState(false);
  const [sel, setSel] = useState([]);
  const [comparing, setComparing] = useState(false);
  const exitSelect = () => { setSelecting(false); setSel([]); setComparing(false); };
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : s.length >= MAX_PRODUCTS ? (toast(tr('cmp.max')), s) : [...s, id]);
  const dupeIds = useMemo(() => new Set((foods || []).filter(f => !f.archived && findSimilar(f, foods).length > 0).map(f => f.id)), [foods]);
  const list = useMemo(() => (foods || []).filter(f => selecting ? !f.archived : dupes ? dupeIds.has(f.id) : !!f.archived === archived)
    .filter(f => !shop || f.retailer === shop).filter(f => !cat || f.category === cat).filter(f => !onlyFav || f.favorite)
    .filter(f => !q || [f.name, f.brand, f.retailer, f.barcode].some(x => x && String(x).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => a.name.localeCompare(b.name, 'de')), [foods, q, shop, cat, onlyFav, archived, dupes, dupeIds, selecting]);
  if (!foods) return <div class="empty">{tr('loading')}</div>;
  const shops = [...new Set(foods.map(f => f.retailer).filter(Boolean))].sort();
  const cats = [...new Set(foods.map(f => f.category).filter(Boolean))].sort();
  return (
    <div>
      {selecting && <BackStep onBack={exitSelect} />}
      {selecting ? (
        <div class="row between selhead"><div><h1 class="h1" style={{ fontSize: 22 }}>{tr('cmp.title')}</h1><p class="small mute" style={{ margin: 0 }}>{tr('cmp.choose')}</p></div>
          <button class="btn" onClick={exitSelect}>{tr('btn.done')}</button></div>
      ) : (
        <div class="row between"><h1 class="h1">{tr('foods.title')}</h1>
          <div class="row" style={{ gap: 8 }}>
            {foods.filter(f => !f.archived).length >= 2 && <button class="btn" onClick={() => { setSelecting(true); setArchived(false); setDupes(false); }} aria-label={tr('cmp.start')}><ICONS.compare /> <span class="hide-xs">{tr('cmp.short')}</span></button>}
            <button class="btn primary" onClick={() => setEdit({})}>＋ {tr('foods.new')}</button>
          </div></div>)}
      <p class="small mute" style={{ marginTop: 0 }}>{tr('foods.count', { n: foods.filter(f => !f.archived).length, v: foods.filter(f => f.labelVerified).length })}</p>
      <div class="search"><input class="in" type="search" placeholder={tr('btn.search')} value={q} onInput={e => setQ(e.currentTarget.value)} aria-label={tr('foods.search')} /></div>
      <div class="chips" style={{ marginTop: 10 }}>
        {!selecting && dupeIds.size > 0 && <button class="chip" aria-pressed={dupes} onClick={() => setDupes(!dupes)}>⚠ {tr('foods.dupes', { n: dupeIds.size })}</button>}
        <button class="chip" aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}>★ {tr('foods.favs')}</button>
        {shops.map(s => <button class="chip" aria-pressed={shop === s} onClick={() => setShop(shop === s ? '' : s)}>{s}</button>)}
      </div>
      <div class="chips">
        {cats.map(s => <button class="chip" aria-pressed={cat === s} onClick={() => setCat(cat === s ? '' : s)}>{catName(s)}</button>)}
        {!selecting && <button class="chip" aria-pressed={archived} onClick={() => setArchived(!archived)}>🗄 {tr('foods.archived')}</button>}
      </div>
      <div class="list">
        {dupes && <p class="tiny mute">{tr('foods.dupesHint')}</p>}
        {list.map(f => (
          <div class="item">
            <button style={{ all: 'unset', display: 'flex', gap: 12, alignItems: 'center', flex: 1, minWidth: 0, cursor: 'pointer' }}
              onClick={() => selecting ? toggle(f.id) : setEdit(f)}
              {...(selecting ? { role: 'checkbox', 'aria-checked': sel.includes(f.id), 'aria-label': f.name } : { 'aria-label': tr('foods.editAria', { name: f.name }) })}>
              {selecting && <span class={'selbox' + (sel.includes(f.id) ? ' on' : '')} aria-hidden="true">{sel.includes(f.id) ? '✓' : ''}</span>}
              <Thumb photoId={f.photoFront} imageUrl={f.imageUrl} category={f.category} name={f.name} />
              <div class="grow">
                <div class="ell" dir="auto" style={{ fontWeight: 650 }}>{f.favorite ? '★ ' : ''}{f.name}</div>
                <div class="wrap2"><Macro n={f.nutr} per={f.basis.unit === 'serving' ? '/ ' + servingLabel(f.basis.label) : `/ 100 ${U(f.basis.unit)}`} /></div>
                <div class="tiny dim ell">{[f.retailer, f.brand, f.portions?.length ? plural(f.portions.length, tr('foods.portions')) : '', f.labelVerified ? '✓ ' + tr('foods.label') : ''].filter(Boolean).join(' · ')}</div>
              </div>
            </button>
            {!selecting && <button class="quick" aria-label={tr('foods.logAria', { name: f.name })} onClick={() => setLog(f)}>＋</button>}
          </div>
        ))}
        {!list.length && <div class="empty">{foods.length ? tr('foods.noMatch') : tr('foods.empty')}</div>}
      </div>
      {list.some(f => f.provenance === 'Open Food Facts' || f.offCode) && <p class="attr" style={{ margin: '10px 2px' }}>{tr('off.listAttr')}</p>}
      {selecting && <div class="selbar" role="region" aria-label={tr('cmp.title')}>
        <button class="btn ghost" disabled={!sel.length} onClick={() => setSel([])}>{tr('cmp.clear')}</button>
        <button class="btn primary grow" disabled={sel.length < 2} onClick={() => setComparing(true)}>{sel.length < 2 ? tr('cmp.pick', { n: 2 - sel.length }) : tr('cmp.go', { n: sel.length })}</button>
      </div>}
      {comparing && <CompareSheet ids={sel} onRemove={id => setSel(s => s.filter(x => x !== id))} onClose={() => setComparing(false)} />}
      {edit && <FoodEditor food={edit} onClose={() => setEdit(null)} onSaved={(f, logIt) => { setEdit(null); if (logIt) setLog(f); }} />}
      {log && <PortionSheet food={log} date={date} meal={mealForNow()} onClose={() => setLog(null)} />}
    </div>
  );
}
