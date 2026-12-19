import { useMemo, useState } from 'preact/hooks';
import { t as tr, U, plural, fmtDate } from '../i18n/index.js';
import { catName, entryLabel } from '../labels.js';
import { useLive, all } from '../db.js';
import { fmt, servingLabel } from '../calc.js';
import { Thumb, Macro } from '../ui.jsx';
import { FoodEditor } from './FoodEditor.jsx';
import { PortionSheet } from './AddFlow.jsx';
import { mealForNow, findSimilar } from '../actions.js';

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
  const dupeIds = useMemo(() => new Set((foods || []).filter(f => !f.archived && findSimilar(f, foods).length > 0).map(f => f.id)), [foods]);
  const list = useMemo(() => (foods || []).filter(f => dupes ? dupeIds.has(f.id) : !!f.archived === archived)
    .filter(f => !shop || f.retailer === shop).filter(f => !cat || f.category === cat).filter(f => !onlyFav || f.favorite)
    .filter(f => !q || [f.name, f.brand, f.retailer, f.barcode].some(x => x && String(x).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => a.name.localeCompare(b.name, 'de')), [foods, q, shop, cat, onlyFav, archived, dupes, dupeIds]);
  if (!foods) return <div class="empty">{tr('loading')}</div>;
  const shops = [...new Set(foods.map(f => f.retailer).filter(Boolean))].sort();
  const cats = [...new Set(foods.map(f => f.category).filter(Boolean))].sort();
  return (
    <div>
      <div class="row between"><h1 class="h1">{tr('foods.title')}</h1><button class="btn primary" onClick={() => setEdit({})}>＋ {tr('foods.new')}</button></div>
      <p class="small mute" style={{ marginTop: 0 }}>{tr('foods.count', { n: foods.filter(f => !f.archived).length, v: foods.filter(f => f.labelVerified).length })}</p>
      <div class="search"><input class="in" type="search" placeholder={tr('btn.search')} value={q} onInput={e => setQ(e.currentTarget.value)} aria-label={tr('foods.search')} /></div>
      <div class="chips" style={{ marginTop: 10 }}>
        {dupeIds.size > 0 && <button class="chip" aria-pressed={dupes} onClick={() => setDupes(!dupes)}>⚠ {tr('foods.dupes', { n: dupeIds.size })}</button>}
        <button class="chip" aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}>★ {tr('foods.favs')}</button>
        {shops.map(s => <button class="chip" aria-pressed={shop === s} onClick={() => setShop(shop === s ? '' : s)}>{s}</button>)}
      </div>
      <div class="chips">
        {cats.map(s => <button class="chip" aria-pressed={cat === s} onClick={() => setCat(cat === s ? '' : s)}>{catName(s)}</button>)}
        <button class="chip" aria-pressed={archived} onClick={() => setArchived(!archived)}>🗄 {tr('foods.archived')}</button>
      </div>
      <div class="list">
        {dupes && <p class="tiny mute">{tr('foods.dupesHint')}</p>}
        {list.map(f => (
          <div class="item">
            <button style={{ all: 'unset', display: 'flex', gap: 12, alignItems: 'center', flex: 1, minWidth: 0, cursor: 'pointer' }} onClick={() => setEdit(f)} aria-label={tr('foods.editAria', { name: f.name })}>
              <Thumb photoId={f.photoFront} imageUrl={f.imageUrl} category={f.category} name={f.name} />
              <div class="grow">
                <div class="ell" dir="auto" style={{ fontWeight: 650 }}>{f.favorite ? '★ ' : ''}{f.name}</div>
                <div class="ell"><Macro n={f.nutr} per={f.basis.unit === 'serving' ? '/ ' + servingLabel(f.basis.label) : `/ 100 ${U(f.basis.unit)}`} /></div>
                <div class="tiny dim ell">{[f.retailer, f.brand, f.portions?.length ? plural(f.portions.length, tr('foods.portions')) : '', f.labelVerified ? '✓ ' + tr('foods.label') : ''].filter(Boolean).join(' · ')}</div>
              </div>
            </button>
            <button class="quick" aria-label={tr('foods.logAria', { name: f.name })} onClick={() => setLog(f)}>＋</button>
          </div>
        ))}
        {!list.length && <div class="empty">{foods.length ? tr('foods.noMatch') : tr('foods.empty')}</div>}
      </div>
      {edit && <FoodEditor food={edit} onClose={() => setEdit(null)} onSaved={(f, logIt) => { setEdit(null); if (logIt) setLog(f); }} />}
      {log && <PortionSheet food={log} date={date} meal={mealForNow()} onClose={() => setLog(null)} />}
    </div>
  );
}
