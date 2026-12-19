import { useEffect, useState } from 'preact/hooks';
import { Sheet, Thumb } from '../ui.jsx';
import { useLive, all, get } from '../db.js';
import { fmt, localDate, amountLabel } from '../calc.js';
import { t as tr, U } from '../i18n/index.js';
import { snapName } from '../labels.js';
import { toast } from '../actions.js';
import { METRICS, OBJECTIVES, PRECISION, productValues, comparability, observations, highlights, targetShare } from '../compare.js';

const UNIT = { kcal: 'kcal' };
const unitOf = m => (m in UNIT ? UNIT[m] : 'g');

/** Phrase for the compared quantity: "per 100 g", "per portion", "per pack". */
function basisPhrase(basis, rows) {
  if (basis !== 'reference') return tr('cmp.per.' + basis);
  const units = new Set(rows.filter(r => r.base).map(r => r.base.unit));
  return units.size === 1 && !units.has('serving') ? tr('cmp.per.100', { unit: U([...units][0]) }) : tr('cmp.per.reference');
}

/** Render one structured observation through the locale (product names isolated, never translated). */
function Observation({ o, foods, rows, basis }) {
  const name = id => foods.find(f => f.id === id)?.name || '';
  const p = o.params, metric = p.metric ? tr('cmp.m.' + p.metric) : '';
  const per = basisPhrase(basis, rows);
  switch (o.key) {
    case 'cmp.obs.most': return <li>{tr(p.metric === 'density' ? 'cmp.obs.mostDensity' : 'cmp.obs.most', { name: name(p.id), metric, per })}</li>;
    case 'cmp.obs.mostProteinBoth': return <li>{tr('cmp.obs.mostProteinBoth', { name: name(p.id), per })}</li>;
    case 'cmp.obs.least': return <li>{tr('cmp.obs.least', { name: name(p.id), metric, per })}</li>;
    case 'cmp.obs.range': return <li>{tr('cmp.obs.range', { per, lo: fmt(p.lo, 0), hi: fmt(p.hi, 0), loName: name(p.loId), hiName: name(p.hiId) })}</li>;
    case 'cmp.obs.excluded': return <li>{tr('cmp.obs.excluded', { metric, names: p.ids.map(name).join(tr('list.sep')) })}</li>;
    case 'cmp.obs.similar': case 'cmp.obs.notEnough': return <li>{tr(o.key, { metric })}</li>;
    case 'cmp.obs.tradeoff': return <li class="close">{tr('cmp.obs.tradeoff')}</li>;
    default: return <li>{tr(o.key)}</li>;
  }
}

/** Full-height comparison of 2–3 products from the user's own library. Reads only; never changes a record. */
export function CompareSheet({ ids, onRemove, onClose }) {
  const data = useLive(async () => ({ foods: await all('foods'), day: await get('days', localDate()) }), []);
  const [basis, setBasis] = useState('reference');
  const [objective, setObjective] = useState('balanced');
  const foods = data ? ids.map(id => data.foods.find(f => f.id === id)).filter(f => f && !f.archived) : [];
  useEffect(() => { if (data && foods.length < 2) { toast(tr('cmp.tooFew')); onClose(); } }, [data, foods.length]);
  if (!data || foods.length < 2) return null;

  const rows = foods.map(f => productValues(f, basis));
  const cmp = comparability(rows, basis);
  const marks = highlights(foods, rows, basis, objective);
  const obs = observations(foods, rows, basis, objective);
  const shown = METRICS.filter(m => rows.some(r => r.values[m] != null));
  const hidden = METRICS.filter(m => !shown.includes(m));
  const target = data.day?.target;
  const cols = `minmax(92px, 1.15fr) repeat(${foods.length}, minmax(0, 1fr))`;
  const refUnits = new Set(foods.map(f => f.basis?.unit));
  const refLabel = refUnits.size === 1 && !refUnits.has('serving') ? tr('cmp.seg.100', { unit: U([...refUnits][0]) }) : tr('cmp.seg.reference');

  return (
    <Sheet full title={tr('cmp.title')} onClose={onClose}>
      <div class="cmp" style={{ '--cols': cols }}>
        {/* products */}
        <div class="cmp-grid cmp-heads" role="group" aria-label={tr('cmp.products')}>
          <span />
          {foods.map(f => (
            <div class="cmp-head">
              <Thumb photoId={f.photoFront} imageUrl={f.imageUrl} category={f.category} name={f.name} />
              <b dir="auto" class="clamp2">{f.name}</b>
              {f.brand && <small class="mute ell" dir="auto">{f.brand}</small>}
              <button class="iconbtn sm" aria-label={tr('cmp.remove', { name: f.name })} onClick={() => onRemove(f.id)}>✕</button>
            </div>))}
        </div>

        {/* quantity basis + what to look at */}
        <div class="seg" role="group" aria-label={tr('cmp.basis')} style={{ marginTop: 12 }}>
          {[['reference', refLabel], ['portion', tr('cmp.seg.portion')], ['package', tr('cmp.seg.package')]].map(([v, l]) =>
            <button aria-pressed={basis === v} onClick={() => setBasis(v)}>{l}</button>)}
        </div>
        <div class="chips" role="group" aria-label={tr('cmp.objective')} style={{ marginTop: 8 }}>
          {OBJECTIVES.map(o => <button class="chip" aria-pressed={objective === o} onClick={() => setObjective(o)}>{tr('cmp.obj.' + o)}</button>)}
        </div>

        {/* the numbers */}
        <div class="cmp-table" role="table" aria-label={tr('cmp.table', { per: basisPhrase(basis, rows) })}>
          <div class="cmp-grid cmp-row amount" role="row">
            <span role="rowheader">{tr('cmp.amount')}</span>
            {foods.map((f, i) => <span role="cell" class="qty">{rows[i].amount ? amountLabel(f, rows[i].amount) + (rows[i].amount.unit.startsWith('portion:') ? ` · ${fmt(rows[i].base.qty, 0)} ${U(rows[i].base.unit)}` : '') : <em class="dim">{tr('cmp.unavailable')}</em>}</span>)}
          </div>
          {shown.map(m => (
            <div class={'cmp-grid cmp-row' + (objective !== 'balanced' && objective !== 'targets' && (objective === m || (objective === 'protein' && m === 'density') || (objective === 'energy' && m === 'kcal')) ? ' focus' : '')} role="row">
              <span role="rowheader">{tr('cmp.metric.' + m)}<small> ({U(unitOf(m))})</small></span>
              {rows.map((r, i) => {
                const v = r.values[m], mark = marks[r.id]?.[m];
                const doubtful = r.implausible || (r.energyDoubt && (m === 'kcal' || m === 'density'));
                return (
                  <span role="cell" class={'v' + (mark ? ' mark' : '')}>
                    {v == null ? <span class="dim" title={tr('cmp.unavailable')} aria-label={tr('cmp.unavailable')}>—</span> : <b class="qty">{fmt(v, PRECISION[m])}</b>}
                    {doubtful && v != null && <small class="dim" title={tr('cmp.doubtful')}> *</small>}
                    {mark && <small class="tag">{tr('cmp.mark.' + mark)}</small>}
                  </span>);
              })}
            </div>))}
          {!cmp.ok && cmp.reason === 'mixedUnits' && <p class="tiny warn-ink">{tr('cmp.mixedUnits')}</p>}
          {rows.some(r => r.implausible || r.energyDoubt) && <p class="tiny dim">* {tr('cmp.doubtful')}</p>}
          {hidden.length > 0 && <p class="tiny dim">{tr('cmp.hidden', { list: hidden.map(m => tr('cmp.m.' + m)).join(tr('list.sep')) })}</p>}
        </div>

        {/* optional: today's targets as context only */}
        {objective === 'targets' && (
          target && foods.some((f, i) => targetShare(rows[i].values, target)) ? (
            <div class="card">
              <h3 class="h2" style={{ fontSize: 16 }}>{tr('cmp.targetsTitle', { plan: snapName(target, data.day.profileId) })}</h3>
              {['kcal', 'protein', 'carbs', 'fat'].map(k => (
                <div class="cmp-grid cmp-row" role="row"><span>{tr('cmp.metric.' + k)}</span>
                  {rows.map(r => { const s = targetShare(r.values, target); return <span class="qty">{s?.[k] == null ? '—' : fmt(s[k] * 100, 0) + '%'}</span>; })}
                </div>))}
              <p class="tiny dim" style={{ marginBottom: 0 }}>{tr('cmp.targetsNote', { per: basisPhrase(basis, rows) })}</p>
            </div>
          ) : <div class="infobox">{tr('cmp.noTargets')}</div>
        )}

        {/* insight */}
        {obs.length > 0 && (
          <section class="card cmp-insight" aria-labelledby="cmp-ins">
            <h3 id="cmp-ins" class="h2" style={{ fontSize: 16 }}>{tr('cmp.insight')}</h3>
            <ul>{obs.map(o => <Observation o={o} foods={foods} rows={rows} basis={basis} />)}</ul>
          </section>)}

        <details class="cmp-how">
          <summary>{tr('cmp.howTitle')}</summary>
          <p>{tr('cmp.how1')}</p><p>{tr('cmp.how2')}</p><p>{tr('cmp.how3')}</p>
        </details>
        <button class="btn block" style={{ marginTop: 12 }} onClick={onClose}>{tr('cmp.edit')}</button>
      </div>
    </Sheet>
  );
}
