import { OffAttribution } from '../ui.jsx';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Sheet, NumIn, PhotoViewer, Thumb } from '../ui.jsx';
import { savePhoto, photoURL, uid, foodByBarcode, useLive, all } from '../db.js';
import { NUTRIENTS, nutName, UNIT, plausibility, nutrientsFor, fmt, kjToKcal, parseNum } from '../calc.js';
import { saveFood, toast, findSimilar, mergeFoods, deleteFood } from '../actions.js';
import { Scanner } from './Scanner.jsx';
import { lookupOFF } from '../off.js';
import { t as tr, U, plural } from '../i18n/index.js';
import { catName } from '../labels.js';

export const RETAILERS = ['Lidl', 'Netto', 'Aldi', 'REWE', 'Kaufland', 'Edeka', 'Penny', 'dm', 'IKEA', 'Homemade', 'Other'];
export const CATEGORIES = ['Meat', 'Fish', 'Dairy', 'Eggs', 'Carbs & grains', 'Vegetables', 'Fruit', 'Snacks', 'Sauces', 'Ready meals', 'Beverages', 'Recipe', 'Other'];
const TYPES = ['ingredient', 'package', 'multipack', 'ready', 'beverage', 'recipe'];
const PREPS = ['as sold', 'raw', 'cooked', 'as prepared', 'unspecified'];

const blank = () => ({
  name: '', brand: '', retailer: '', category: 'Other', type: 'package', barcode: '', basis: { qty: 100, unit: 'g' },
  nutr: Object.fromEntries(NUTRIENTS.map(n => [n, null])), packageQty: null, portions: [], favorite: false, labelVerified: false,
  provenance: 'manual', notes: '', prep: 'as sold'
});
const fromInit = init => ({
  ...blank(), ...init, category: init?.category || 'Other', retailer: init?.retailer || '', brand: init?.brand || '', name: init?.name || '',
  basis: { ...blank().basis, ...(init?.basis || {}) }, nutr: { ...blank().nutr, ...(init?.nutr || {}) }, portions: (init?.portions || []).map(p => ({ ...p }))
});

/** Quick portion ideas, depending on unit and package size. */
export function portionIdeas(f) {
  const u = f.basis.unit;
  if (u === 'serving') return [];
  const ideas = [];
  if (f.servingQty > 0 && f.servingQty !== f.packageQty) {
    const lbl = f.servingLabel && /\d/.test(f.servingLabel) ? f.servingLabel.replace(/^1\s*(portion|serving)\s*/i, '').replace(/[()]/g, '') : `${fmt(f.servingQty, 0)} ${U(u)}`;
    ideas.push([tr('idea.serving', { amount: lbl }), f.servingQty, 'serving']);
  }
  if (f.packageQty > 0) { ideas.push([tr('idea.pack', { amount: `${fmt(f.packageQty, 0)} ${U(u)}` }), f.packageQty, 'pack']); ideas.push([tr('idea.halfPack', { amount: `${fmt(f.packageQty / 2, 0)} ${U(u)}` }), f.packageQty / 2, 'half']); }
  if (u === 'ml') ideas.push([tr('idea.glass'), 250], [tr('idea.bottle'), null], [tr('idea.can'), 330], [tr('idea.coffee'), 150]);
  else ideas.push([tr('idea.piece'), null], [tr('idea.slice'), null], [tr('idea.cup'), null], [tr('idea.tbsp'), 15], [tr('idea.portion'), null]);
  return ideas;
}

function Photo({ id, label, hint, onPick, onView }) {
  const [u, setU] = useState(null);
  useEffect(() => { photoURL(id, false).then(setU); }, [id]);
  const pick = async e => { const file = e.currentTarget.files?.[0]; if (!file) return; try { onPick(await savePhoto(file)); } catch (err) { toast(err.message); } };
  if (u) return (
    <button class="ph" onClick={onView} aria-label={tr('photo.view', { label })}><img src={u} alt={label} /><span class="phzoom">🔍 {label}</span></button>
  );
  return (
    <label class="ph"><span><b>📷</b>{label}<br /><span class="tiny dim">{hint}</span></span>
      <input type="file" accept="image/*" capture="environment" aria-label={label} onChange={pick} /></label>
  );
}

export function FoodEditor({ food: init, onClose, onSaved }) {
  const [f, setF] = useState(() => fromInit(init));
  const [kj, setKj] = useState(null);
  const [scan, setScan] = useState(false);
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(null);           // 'photoFront' | 'photoLabel'
  const [prompt, setPrompt] = useState(null);       // saved new product → ask for portions
  const [merge, setMerge] = useState(null);         // {target}
  const [confirmDel, setConfirmDel] = useState(false);
  const foods = useLive(() => all('foods'), []) || [];
  const newNameRef = useRef(null);
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const setN = (k, v) => setF(x => ({ ...x, nutr: { ...x.nutr, [k]: v } }));
  const warnings = plausibility(f.nutr, f.basis);
  const portionUnit = f.basis.unit;
  const defP = f.portions.find(p => p.isDefault) || f.portions[0];
  const preview = defP?.qty > 0 ? nutrientsFor(f, { qty: 1, unit: 'portion:' + defP.id }) : null;
  const similar = f.name || f.barcode || f.nutr.kcal != null ? findSimilar(f, foods) : [];
  const isNew = !init?.id;

  const addPortion = (name = '', qty = null) => {
    const id = uid();
    setF(x => ({ ...x, portions: [...x.portions, { id, name, qty, unit: portionUnit, isDefault: !x.portions.length }] }));
    if (qty == null) setTimeout(() => document.getElementById('pq-' + id)?.focus(), 50);
  };

  const lookup = async code => {
    setScan(false); set('barcode', code);
    const existing = await foodByBarcode(code);
    if (existing && existing.id !== f.id) { toast(tr('fe.alreadySaved', { name: existing.name })); return; }
    setBusy(true);
    try {
      const o = await lookupOFF(code);
      if (!o) { toast(tr('fe.offNotFound')); return; }
      setF(x => {
        const empty = NUTRIENTS.every(n => x.nutr[n] == null);
        const fillValues = empty || (x.basis.unit === o.basis.unit && x.basis.qty === 100);
        return {
          ...x, name: x.name || o.name, brand: x.brand || o.brand, retailer: x.retailer || o.retailer, servingQty: x.servingQty ?? o.servingQty, servingLabel: x.servingLabel || o.servingLabel,
          category: x.category === 'Other' && o.category ? o.category : x.category, imageUrl: x.imageUrl || o.imageUrl, packageQty: x.packageQty ?? o.packageQty,
          ...(fillValues ? { basis: empty ? o.basis : x.basis, portions: empty && x.basis.unit !== o.basis.unit ? [] : x.portions, nutr: Object.fromEntries(NUTRIENTS.map(n => [n, x.nutr[n] ?? o.nutr[n]])) } : {}),
          provenance: 'Open Food Facts', offCode: code
        };
      });
      toast(tr('fe.offFilled'));
    } catch { toast(tr('fe.offFailed')); }
    finally { setBusy(false); }
  };

  const validate = async () => {
    if (!f.name.trim()) { toast(tr('fe.needName')); return false; }
    if (!(f.basis.qty > 0)) { toast(tr('fe.needBasis')); return false; }
    if (f.portions.some(p => !p.name.trim() || !(p.qty > 0))) { toast(tr('fe.needPortion')); return false; }
    if (f.barcode) { const ex = await foodByBarcode(String(f.barcode).trim()); if (ex && ex.id !== f.id) { toast(tr('fe.barcodeUsed', { name: ex.name })); return false; } }
    return true;
  };
  const persist = () => saveFood({ ...f, name: f.name.trim(), portions: f.portions.map((p, i) => ({ ...p, unit: portionUnit, isDefault: p === defP || (!defP && i === 0) })) });
  const save = async () => {
    if (!(await validate())) return;
    const saved = await persist();
    if (isNew && !saved.portions.length && saved.basis.unit !== 'serving') { setPrompt(saved); return; }
    toast(isNew ? tr('fe.added') : tr('fe.updated'));
    onSaved?.(saved);
  };

  const doMerge = async (target, useSourceValues) => {
    let sourceId = f.id;
    if (isNew) { if (!f.name.trim()) set('name', tr('fe.scanned')); const s = await saveFood({ ...f, name: f.name.trim() || tr('fe.scanned'), barcode: undefined }); sourceId = s.id; }
    // barcode moves with the merge
    const m = await mergeFoods(sourceId, target.id, { useSourceValues });
    if (f.barcode && !m.barcode) await saveFood({ ...m, barcode: f.barcode });
    toast(tr('merge.done', { name: target.name }));
    setMerge(null);
    onSaved?.(m);
  };

  if (prompt) return <PortionPrompt food={prompt} onDone={saved => { toast(tr('fe.added')); onSaved?.(saved); }} />;

  return (
    <Sheet title={isNew ? tr('fe.newTitle') : tr('fe.editTitle')} onClose={onClose} full actions={<button class="btn primary" onClick={save}>{tr('btn.save')}</button>}>
      {!!similar.length && (
        <div class="warnbox">
          <b>{isNew ? tr('dup.haveIt') : tr('dup.possible')}</b>
          {similar.map(s => (
            <div class="row" style={{ marginTop: 8 }}>
              <Thumb photoId={s.food.photoFront} imageUrl={s.food.imageUrl} category={s.food.category} name={s.food.name} />
              <div class="grow"><div class="ell" dir="auto" style={{ fontWeight: 650 }}>{s.food.name}{s.food.archived ? ' ' + tr('dup.archived') : ''}</div>
                <div class="tiny mute">{tr('why.' + s.why)} · {fmt(s.food.nutr.kcal, 1)} {U('kcal')} · {tr('abbr.p')} {fmt(s.food.nutr.protein)}</div></div>
              <button class="btn" onClick={() => setMerge({ target: s.food })}>{tr('merge.btn')}</button>
            </div>))}
          <div class="tiny" style={{ marginTop: 6 }}>{tr('dup.explain')}</div>
        </div>)}

      <div class="photos">
        <Photo id={f.photoFront} label={tr('photo.front')} hint={tr('photo.frontHint')} onPick={id => set('photoFront', id)} onView={() => setView('photoFront')} />
        <Photo id={f.photoLabel} label={tr('photo.label')} hint={tr('photo.labelHint')} onPick={id => set('photoLabel', id)} onView={() => setView('photoLabel')} />
      </div>

      <div class="row" style={{ marginTop: 10, alignItems: 'flex-end' }}>
        <label class="f grow"><span>{tr('fe.barcode')}</span><input class="in" inputMode="numeric" value={f.barcode || ''} onInput={e => set('barcode', e.currentTarget.value.replace(/\D/g, ''))} /></label>
        <button class="btn" style={{ marginBottom: 10 }} onClick={() => setScan(true)} aria-label={tr('scan.title')}>▥</button>
        <button class="btn" style={{ marginBottom: 10 }} disabled={!f.barcode || busy} onClick={() => lookup(f.barcode)}>{busy ? '…' : tr('fe.lookup')}</button>
      </div>

      <label class="f"><span>{tr('fe.name')}</span><input class="in" ref={newNameRef} value={f.name} onInput={e => set('name', e.currentTarget.value)} placeholder={tr('fe.namePh')} dir="auto" /></label>
      <div class="grid2">
        <label class="f"><span>{tr('fe.brand')}</span><input class="in" value={f.brand} onInput={e => set('brand', e.currentTarget.value)} /></label>
        <label class="f"><span>{tr('fe.shop')}</span><input class="in" list="retailers" value={f.retailer} onInput={e => set('retailer', e.currentTarget.value)} /></label>
        <label class="f"><span>{tr('fe.category')}</span><select class="in" value={f.category} onChange={e => set('category', e.currentTarget.value)}>{CATEGORIES.map(c => <option value={c}>{catName(c)}</option>)}</select></label>
        <label class="f"><span>{tr('fe.type')}</span><select class="in" value={f.type} onChange={e => set('type', e.currentTarget.value)}>{TYPES.map(v => <option value={v}>{tr('type.' + v)}</option>)}</select></label>
      </div>
      <datalist id="retailers">{RETAILERS.map(r => <option value={r} />)}</datalist>

      <div class="row between" style={{ marginTop: 16 }}><h3 class="h2">{tr('fe.values')}</h3>
        {f.photoLabel && <button class="btn" style={{ minHeight: 38 }} onClick={() => setView('photoLabel')}>🔍 {tr('fe.labelBtn')}</button>}</div>
      <div class="seg" style={{ margin: '8px 0' }} role="group" aria-label={tr('fe.basisAria')}>
        {[['g', tr('basis.g')], ['ml', tr('basis.ml')], ['serving', tr('basis.serving')]].map(([u, l]) =>
          <button aria-pressed={f.basis.unit === u} onClick={() => setF(x => {
            if (x.basis.unit === u) return x;
            const keep = (x.basis.unit === 'g' && u === 'ml') || (x.basis.unit === 'ml' && u === 'g');  // same numbers, different unit
            return { ...x, basis: u === 'serving' ? { qty: 1, unit: 'serving', label: x.basis.label || '1 serving' } : { qty: 100, unit: u },
              portions: keep ? x.portions.map(p => ({ ...p, unit: u })) : [] };
          })}>{l}</button>)}
      </div>
      {f.basis.unit === 'g' && /milch|milk|drink|limo|saft|juice|wasser|water|cola|shake|getränk/i.test(f.name) && <div class="infobox small">{tr('fe.drinkHint')}</div>}
      {f.basis.unit === 'serving' && <label class="f"><span>{tr('fe.servingName')}</span><input class="in" value={f.basis.label} onInput={e => set('basis', { ...f.basis, label: e.currentTarget.value })} placeholder={tr('fe.servingPh')} /></label>}
      <div class="nutgrid">
        {NUTRIENTS.map(n => <NumIn label={nutName(n)} unit={UNIT[n]} value={f.nutr[n]} onChange={v => setN(n, v)} warn={n === 'kcal' && plausibility(f.nutr, f.basis, true).some(w => w === 'energy' || w === 'kj')} />)}
      </div>
      <details class="infobox"><summary>{tr('fe.kjQ')}</summary>
        <label class="f"><span>{tr('fe.kjField')}</span><input class="in" inputMode="decimal" value={kj ?? ''} onInput={e => setKj(e.currentTarget.value)} /></label>
        <button class="btn" disabled={parseNum(kj) == null} onClick={() => setN('kcal', Math.round(kjToKcal(parseNum(kj)) * 10) / 10)}>{tr('fe.kjUse', { kcal: parseNum(kj) != null ? fmt(kjToKcal(parseNum(kj)), 1) : '…' })}</button>
      </details>
      <p class="tiny dim">{tr('fe.emptyHint')}</p>
      {warnings.map(w => <div class="warnbox">⚠ {w}</div>)}
      <label class="check"><input type="checkbox" checked={f.labelVerified} onChange={e => set('labelVerified', e.currentTarget.checked)} /> {tr('fe.verified')}</label>

      <h3 class="h2" style={{ marginTop: 16 }}>{tr('fe.howEat')}</h3>
      <p class="tiny mute" style={{ margin: '4px 0 8px' }}>{tr('fe.portionsHint')}</p>
      {f.portions.map((p, i) => (
        <div class="row" style={{ alignItems: 'flex-end' }}>
          <label class="f grow"><span>{tr('field.portionName')}</span><input class="in" value={p.name} onInput={e => { const v = e.currentTarget.value; setF(x => ({ ...x, portions: x.portions.map((q, j) => j === i ? { ...q, name: v } : q) })); }} /></label>
          <label class="f" style={{ width: 92 }}><span>{portionUnit === 'serving' ? tr('unit.servingsWord') : U(portionUnit)}</span><input id={'pq-' + p.id} class={'in' + (p.qty > 0 ? '' : ' warn')} inputMode="decimal" value={p.qty ?? ''} onInput={e => { const v = parseNum(e.currentTarget.value); setF(x => ({ ...x, portions: x.portions.map((q, j) => j === i ? { ...q, qty: v } : q) })); }} /></label>
          <button class="iconbtn" style={{ marginBottom: 10 }} aria-label={p === defP ? tr('fe.defaultPortion') : tr('fe.makeDefault')} onClick={() => setF(x => ({ ...x, portions: x.portions.map((q, j) => ({ ...q, isDefault: j === i })) }))}>{p === defP ? '★' : '☆'}</button>
          <button class="iconbtn" style={{ marginBottom: 10 }} aria-label={tr('fe.removePortion')} onClick={() => setF(x => ({ ...x, portions: x.portions.filter((_, j) => j !== i) }))}>✕</button>
        </div>
      ))}
      <div class="chips">{portionIdeas(f).map(([n, q]) => <button class="chip" onClick={() => addPortion(n, q)}>＋ {n}</button>)}<button class="chip" onClick={() => addPortion()}>＋ {tr('fe.custom')}</button></div>
      {preview?.nutr && <div class="okbox">★ <bdi>{defP.name}</bdi>: {fmt(preview.nutr.kcal, 0)} {U('kcal')} · {tr('abbr.p')} {fmt(preview.nutr.protein)} · {tr('abbr.c')} {fmt(preview.nutr.carbs)} · {tr('abbr.f')} {fmt(preview.nutr.fat)} · {tr('nut.sugar')} {preview.nutr.sugar == null ? '?' : fmt(preview.nutr.sugar)} {U('g')}</div>}

      <div class="grid2" style={{ marginTop: 10 }}>
        <label class="f"><span>{tr('fe.package', { unit: f.basis.unit === 'serving' ? tr('unit.servingsWord') : U(f.basis.unit) })}</span><input class="in" inputMode="decimal" value={f.packageQty ?? ''} onInput={e => set('packageQty', parseNum(e.currentTarget.value))} /></label>
        <label class="f"><span>{tr('fe.prep')}</span><select class="in" value={f.prep} onChange={e => set('prep', e.currentTarget.value)}>{PREPS.map(x => <option value={x}>{tr('prep.' + x)}</option>)}</select></label>
      </div>
      <label class="check"><input type="checkbox" checked={f.favorite} onChange={e => set('favorite', e.currentTarget.checked)} /> ★ {tr('fe.favourite')}</label>
      <label class="f"><span>{tr('fe.notes')}</span><textarea class="in" rows="2" value={f.notes} onInput={e => set('notes', e.currentTarget.value)} /></label>
      {(f.provenance === 'Open Food Facts' || f.offCode) && <OffAttribution code={f.offCode || f.barcode} photo={!!f.imageUrl} note />}
      {f.source && <p class="tiny dim">{tr('fe.imported')}</p>}

      <button class="btn primary block" style={{ marginTop: 14 }} onClick={save}>{tr('btn.save')}</button>
      {!isNew && <>
        <details class="infobox" style={{ marginTop: 14 }}><summary>{tr('merge.other')}</summary>
          <select class="in" style={{ marginTop: 8 }} onChange={e => { const t = foods.find(x => x.id === e.currentTarget.value); if (t) setMerge({ target: t }); e.currentTarget.value = ''; }}>
            <option value="">{tr('merge.choose')}</option>
            {foods.filter(x => x.id !== f.id && x.type !== 'recipe').sort((a, b) => a.name.localeCompare(b.name, 'de')).map(x => <option value={x.id}>{x.name}{x.archived ? ' ' + tr('dup.archived') : ''}</option>)}
          </select></details>
        <div class="grid2" style={{ marginTop: 8 }}>
          <button class="btn" onClick={async () => { await saveFood({ ...init, archived: !init.archived }); toast(init.archived ? tr('fe.restored') : tr('fe.archived')); onClose(); }}>{init.archived ? '↺ ' + tr('fe.restore') : '🗄 ' + tr('fe.archive')}</button>
          <button class="btn danger" onClick={() => setConfirmDel(true)}>🗑 {tr('btn.delete')}</button>
        </div>
      </>}

      {view && <PhotoViewer photoId={f[view]} title={view === 'photoLabel' ? tr('photo.label') : f.name || tr('photo.front')} onClose={() => setView(null)}
        actions={<label class="iconbtn" style={{ position: 'relative' }} aria-label={tr('photo.retake')}>📷<input type="file" accept="image/*" capture="environment" style={{ position: 'absolute', inset: 0, opacity: 0 }}
          onChange={async e => { const file = e.currentTarget.files?.[0]; if (!file) return; try { set(view, await savePhoto(file)); toast(tr('photo.replaced')); } catch (err) { toast(err.message); } }} /></label>} />}
      {scan && <Scanner onCode={lookup} onClose={() => setScan(false)} />}
      {merge && <MergeSheet source={f} target={merge.target} isNew={isNew} onClose={() => setMerge(null)} onMerge={u => doMerge(merge.target, u)} />}
      {confirmDel && <Sheet title={tr('del.title')} onClose={() => setConfirmDel(false)}>
        <p>{tr(init.photoFront || init.photoLabel ? 'del.textPhotos' : 'del.text', { name: init.name })}</p>
        <p class="small mute">{tr('del.hint')}</p>
        <button class="btn danger block" onClick={async () => { await deleteFood(init.id); toast(tr('del.done', { name: init.name })); setConfirmDel(false); onClose(); }}>{tr('del.confirm')}</button>
      </Sheet>}
    </Sheet>
  );
}

function MergeSheet({ source, target, isNew, onClose, onMerge }) {
  const tWarn = plausibility(target.nutr, target.basis).length > 0;
  const differ = ['kcal', 'protein', 'carbs', 'fat', 'sugar'].some(k => source.nutr[k] != null && target.nutr[k] != null && Math.abs(source.nutr[k] - target.nutr[k]) > 0.05);
  const sameUnit = source.basis.unit === target.basis.unit;
  const [useNew, setUseNew] = useState(differ && tWarn);
  return (
    <Sheet title={tr('merge.title')} onClose={onClose}>
      <p class="small">{tr('merge.explain', { target: target.name, source: isNew ? tr('merge.thisScan') : `“${source.name}”` })}</p>
      {differ && sameUnit && <>
        <table class="t"><thead><tr><th>{tr('merge.per', { unit: U(target.basis.unit) })}</th><th>{U('kcal')}</th><th>{tr('abbr.p')}</th><th>{tr('abbr.c')}</th><th>{tr('abbr.f')}</th><th>{tr('nut.sugar')}</th></tr></thead><tbody>
          <tr><td>{tr('merge.keep')}: <bdi>{target.name}</bdi></td>{['kcal', 'protein', 'carbs', 'fat', 'sugar'].map(k => <td>{fmt(target.nutr[k], 1)}</td>)}</tr>
          <tr><td>{tr('merge.new')}: <bdi>{source.name || tr('merge.thisScan')}</bdi></td>{['kcal', 'protein', 'carbs', 'fat', 'sugar'].map(k => <td>{fmt(source.nutr[k], 1)}</td>)}</tr></tbody></table>
        <label class="check"><input type="checkbox" checked={useNew} onChange={e => setUseNew(e.currentTarget.checked)} /> {tr('merge.useNew')}{tWarn ? ' ' + tr('merge.recommended') : ''}</label>
      </>}
      {!sameUnit && <div class="infobox small">{tr('merge.units', { a: U(source.basis.unit), b: U(target.basis.unit) })}</div>}
      <button class="btn primary block" onClick={() => onMerge(useNew && sameUnit)}>{tr('merge.into', { name: target.name })}</button>
    </Sheet>
  );
}

/** Shown once after saving a new product without portions. */
function PortionPrompt({ food, onDone }) {
  const u = food.basis.unit;
  const ideas = portionIdeas(food);
  const auto = ideas.filter(([, q, kind]) => q && (kind === 'serving' || kind === 'pack'));
  const [list, setList] = useState(() => auto.map(([n, q], i) => ({ id: uid(), name: n, qty: q, unit: u, isDefault: i === 0 })));
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const add = (n, q) => setList(l => [...l, { id: uid(), name: n, qty: q, unit: u, isDefault: !l.length }]);
  const fixDefault = l => l.length && !l.some(x => x.isDefault) ? l.map((x, i) => ({ ...x, isDefault: i === 0 })) : l;
  const finish = async () => { const saved = list.length ? await saveFood({ ...food, portions: list }) : food; onDone(saved); };
  return (
    <Sheet title={tr('prompt.title')} onClose={finish}>
      <p class="small mute">{tr('prompt.text', { name: food.name })}</p>
      {!!auto.length && <div class="infobox small">{tr('prompt.suggested')}</div>}
      {list.map((p, i) => <div class="row between small" style={{ borderBottom: '1px solid var(--line)', padding: '8px 0' }}>
        <span>{p.isDefault ? '★ ' : ''}<bdi>{p.name}</bdi> · {fmt(p.qty, 0)} {U(u)}</span><span><button class="linkbtn" onClick={() => setList(list.map(x => ({ ...x, isDefault: x === p })))}>★</button><button class="linkbtn" onClick={() => setList(fixDefault(list.filter(x => x !== p)))}>{tr('btn.remove')}</button></span></div>)}
      <div class="chips" style={{ marginTop: 8 }}>{ideas.filter(([n, q]) => q && !list.some(x => x.name === n)).map(([n, q]) => <button class="chip" onClick={() => add(n, q)}>＋ {n}</button>)}</div>
      <div class="row" style={{ alignItems: 'flex-end' }}>
        <label class="f grow"><span>{tr('field.name')}</span><input class="in" placeholder={u === 'ml' ? tr('idea.bottle') : tr('idea.cup')} value={name} onInput={e => setName(e.currentTarget.value)} /></label>
        <label class="f" style={{ width: 92 }}><span>{U(u)}</span><input class="in" inputMode="decimal" value={qty} onInput={e => setQty(e.currentTarget.value)} /></label>
        <button class="btn" style={{ marginBottom: 10 }} disabled={!name.trim() || !(parseNum(qty) > 0)} onClick={() => { add(name.trim(), parseNum(qty)); setName(''); setQty(''); }}>{tr('btn.add')}</button>
      </div>
      <button class="btn primary block" onClick={finish}>{list.length ? plural(list.length, tr('prompt.save')) : tr('prompt.skip')}</button>
    </Sheet>
  );
}
