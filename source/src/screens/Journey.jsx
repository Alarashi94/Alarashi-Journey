import { useState } from 'preact/hooks';
import { t as tr, U, plural, fmtDate, pl } from '../i18n/index.js';
import { catName, entryLabel } from '../labels.js';
import { useLive, all, put, del, getSetting, setSetting } from '../db.js';
import { totals, fmt, addDays, localDate, parseNum } from '../calc.js';
import { toast } from '../actions.js';

function BarsChart({ days, k, color, targetKey, unit }) {
  const W = 340, H = 160, pad = 38, bw = (W - pad) / days.length;
  const max = Math.max(1, ...days.map(d => Math.max(d.t ? d.t[k].value : 0, d.target?.[targetKey] || 0))) * 1.1;
  const y = v => H - 22 - (v / max) * (H - 36);
  return (
    <svg class="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tr('journey.perDay', { n: tr('nut.' + k) })} dir="ltr" style={{ direction: 'ltr' }}>
      {[0.5, 1].map(f => <line x1={pad} x2={W} y1={y(max * f / 1.1)} y2={y(max * f / 1.1)} stroke="var(--line)" stroke-dasharray="3 4" />)}
      <text x="0" y={y(max / 1.1) + 4} font-size="12" text-anchor="start" fill="var(--mute)">{fmt(max / 1.1, 0)}</text>
      {days.map((d, i) => {
        const x = pad + i * bw;
        const tgt = d.target?.[targetKey];
        return (<g>
          {d.t ? <rect x={x + bw * .18} width={bw * .64} y={y(d.t[k].value)} height={H - 22 - y(d.t[k].value)} rx="3" fill={color} opacity={d.complete ? 1 : .6} />
            : <rect x={x + bw * .18} width={bw * .64} y={H - 26} height="4" rx="2" fill="var(--line)" />}
          {tgt && <line x1={x + 1} x2={x + bw - 1} y1={y(tgt)} y2={y(tgt)} stroke="var(--ink)" stroke-width="2.5" opacity=".8" />}
          {(i % Math.ceil(days.length / 7) === 0) && <text x={x + bw / 2} y={H - 4} font-size="12" text-anchor="middle" fill="var(--mute)">{d.date.slice(8)}.{d.date.slice(5, 7)}</text>}
        </g>);
      })}
    </svg>
  );
}

function WeightChart({ ws }) {
  if (ws.length < 2) return <p class="small mute">{tr('journey.needTwo')}</p>;
  const W = 340, H = 140, pad = 40;
  const vals = ws.map(w => w.kg), min = Math.min(...vals) - 1, max = Math.max(...vals) + 1;
  const t0 = new Date(ws[0].date).getTime(), t1 = new Date(ws[ws.length - 1].date).getTime() || t0 + 1;
  const x = d => pad + (new Date(d).getTime() - t0) / Math.max(1, t1 - t0) * (W - pad - 6);
  const y = v => 8 + (max - v) / (max - min) * (H - 26);
  // 7-day rolling mean over measured days in the preceding week
  const avg = ws.map(w => { const win = ws.filter(o => o.date <= w.date && o.date > addDays(w.date, -7)); return { date: w.date, v: win.reduce((s, o) => s + o.kg, 0) / win.length, n: win.length }; });
  return (
    <svg class="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tr('journey.weightTrend')} dir="ltr" style={{ direction: 'ltr' }}>
      <text x="0" y={y(max - 1) + 4} font-size="12" text-anchor="start" fill="var(--mute)">{fmt(max - 1, 1)}</text>
      <text x="0" y={y(min + 1) + 4} font-size="12" text-anchor="start" fill="var(--mute)">{fmt(min + 1, 1)}</text>
      {ws.map(w => <circle cx={x(w.date)} cy={y(w.kg)} r="3" fill="var(--mute)" />)}
      <polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points={avg.filter(a => a.n >= 3).map(a => `${x(a.date)},${y(a.v)}`).join(' ')} />
    </svg>
  );
}

export function Journey() {
  const [range, setRange] = useState(14);
  const today = localDate();
  const data = useLive(async () => {
    const [entries, days, ws, wt, foods] = await Promise.all([all('entries'), all('days'), all('weights'), getSetting('weightTracking', false), all('foods')]);
    return { entries, days, ws: ws.sort((a, b) => a.date.localeCompare(b.date)), wt, foods };
  }, []);
  const [kg, setKg] = useState('');
  if (!data) return <div class="empty">{tr('loading')}</div>;
  const dates = Array.from({ length: range }, (_, i) => addDays(today, i - range + 1));
  const rows = dates.map(date => {
    const es = data.entries.filter(e => e.date === date);
    const day = data.days.find(d => d.date === date);
    return { date, t: es.length ? totals(es) : null, target: day?.target, complete: day?.complete };
  });
  const logged = rows.filter(r => r.t);
  const avg = k => logged.length ? logged.reduce((s, r) => s + r.t[k].value, 0) / logged.length : null;
  const counts = {}; data.entries.filter(e => e.date >= dates[0]).forEach(e => counts[e.foodName] = (counts[e.foodName] || 0) + 1);
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const unknownSugar = data.entries.filter(e => e.date >= dates[0] && e.nutr.sugar == null).length;
  return (
    <div>
      <h1 class="h1">{tr('nav.journey')}</h1>
      <div class="seg" role="group" aria-label={tr('journey.range')}>{[7, 14, 30, 90].map(r => <button aria-pressed={range === r} onClick={() => setRange(r)}>{pl('journey.days', r)}</button>)}</div>
      <div class="card">
        <div class="row between"><h2 class="h2">{tr('nut.kcal')}</h2><span class="small mute">{tr('journey.avgKcal', { avg: fmt(avg('kcal'), 0), n: logged.length, range: pl('journey.days', range) })}</span></div>
        <BarsChart days={rows} k="kcal" color="var(--primary)" targetKey="kcal" />
        <div class="legend"><span><i style={{ background: 'var(--primary)' }} />{tr('journey.logged')}</span><span><i style={{ background: 'var(--ink)', opacity: .55 }} />{tr('journey.target')}</span><span><i style={{ background: 'var(--line)' }} />{tr('journey.notLogged')}</span></div>
        <p class="tiny dim">{tr('journey.avgHint')}</p>
      </div>
      <div class="card">
        <div class="row between"><h2 class="h2">{tr('nut.protein')}</h2><span class="small mute">{tr('journey.avg', { avg: fmt(avg('protein'), 0), unit: U('g') })}</span></div>
        <BarsChart days={rows} k="protein" color="var(--protein)" targetKey="protein" />
      </div>
      <div class="card">
        <h2 class="h2">{tr('journey.most')}</h2>
        {top.length ? <table class="t"><tbody>{top.map(([n, c]) => <tr><td dir="auto">{n}</td><td style={{ textAlign: 'end' }}>{c}×</td></tr>)}</tbody></table> : <p class="small mute">{tr('journey.nothing')}</p>}
        {unknownSugar > 0 && <p class="tiny dim">{tr('journey.unknownSugar', { n: unknownSugar })}</p>}
      </div>
      <div class="card">
        <div class="row between"><h2 class="h2">{tr('journey.weight')}</h2>
          <label class="check small"><input type="checkbox" checked={data.wt} onChange={e => setSetting('weightTracking', e.currentTarget.checked)} /> {tr('journey.track')}</label></div>
        {data.wt ? <>
          <div class="row" style={{ alignItems: 'flex-end' }}>
            <label class="f grow"><span>{tr('journey.todayDate', { date: fmtDate(today, { day: 'numeric', month: 'short' }) })}</span><input class="in" inputMode="decimal" placeholder={tr('unit.kg')} value={kg} onInput={e => setKg(e.currentTarget.value)} /></label>
            <button class="btn primary" style={{ marginBottom: 10 }} disabled={!(parseNum(kg) > 20)} onClick={async () => { await put('weights', { date: today, kg: parseNum(kg) }); setKg(''); toast(tr('toast.saved')); }}>{tr('btn.save')}</button>
          </div>
          <WeightChart ws={data.ws} />
          <div class="legend"><span><i style={{ background: 'var(--mute)' }} />{tr('journey.measured')}</span><span><i style={{ background: 'var(--primary)' }} />{tr('journey.avg7')}</span></div>
          <p class="tiny dim">{tr('journey.weightHint')}</p>
          {data.ws.slice(-5).reverse().map(w => <div class="row between small" style={{ borderTop: '1px solid var(--line)', padding: '6px 0' }}><span>{fmtDate(w.date, { day: 'numeric', month: 'short', year: 'numeric' })}</span><span>{fmt(w.kg, 1)} {tr('unit.kg')} <button class="btn ghost" style={{ minHeight: 32 }} aria-label={tr('btn.deleteName', { name: w.date })} onClick={() => del('weights', w.date)}>✕</button></span></div>)}
        </> : <p class="small mute">{tr('journey.weightOff')}</p>}
      </div>
    </div>
  );
}
