import { useEffect, useRef, useState } from 'preact/hooks';
import { photoURL } from './db.js';
import { fmt, parseNum } from './calc.js';
import { useBackLayer } from './nav.js';
import { t as tr, U, decStr } from './i18n/index.js';

export function Sheet({ title, onClose, children, full, actions }) {
  const ref = useRef();
  useBackLayer(onClose);
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    const prev = document.activeElement; ref.current?.focus();
    return () => { removeEventListener('keydown', k); prev?.focus?.(); };
  }, []);
  return (
    <div class="scrim" onClick={e => e.target === e.currentTarget && onClose()}>
      <div class={'sheet' + (full ? ' full' : '')} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
        {!full && <div class="grab" />}
        <div class="sheethead">
          <button class="iconbtn" onClick={onClose} aria-label={tr('btn.close')}>✕</button>
          <div class="h2">{title}</div>
          {actions}
        </div>
        {children}
      </div>
    </div>
  );
}

// No photo: the food's own initial on a soft category tint — never a guessed food picture (a banana is not 🍎).
const CAT_HUE = { Meat: 8, Fish: 200, Dairy: 215, Eggs: 45, 'Carbs & grains': 35, Sauces: 20, 'Ready meals': 280, Beverages: 190, Snacks: 330, Fruit: 95, Vegetables: 130, Recipe: 260, Other: 220 };
const initial = n => { const m = String(n || '').trim().match(/[\p{L}\p{N}]/u); return m ? m[0].toLocaleUpperCase() : '•'; };
export function Monogram({ name, category }) {
  if (category === 'Quick') return <span class="mono quick">⚡</span>;
  const h = CAT_HUE[category] ?? 220;
  return <span class="mono" style={{ '--h': h }}>{initial(name)}</span>;
}

export function Thumb({ photoId, imageUrl, category, name, lg }) {
  const [u, setU] = useState(null);
  const [bad, setBad] = useState(false);
  useEffect(() => { let a = true; photoURL(photoId).then(x => a && setU(x)); return () => { a = false; }; }, [photoId]);
  const src = u || (!bad && imageUrl && /^https:\/\//.test(imageUrl) ? imageUrl : null);
  return <div class={'thumb' + (lg ? ' lg' : '')} aria-hidden="true">{src ? <img src={src} alt="" loading="lazy" referrerpolicy="no-referrer" onError={() => setBad(true)} /> : <Monogram name={name} category={category} />}</div>;
}

export function Ring({ value, target, size = 150 }) {
  const r = size / 2 - 11, C = 2 * Math.PI * r;
  const has = typeof target === 'number' && target > 0;
  const p = has ? value / target : 0;
  const over = p > 1;
  return (
    <div class="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--card2)" stroke-width="12" />
{p > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--primary)" stroke-width="12" stroke-linecap="round"
          stroke-dasharray={`${Math.min(1, p) * C} ${C}`} style={{ transition: 'stroke-dasharray .4s ease' }} />}
        {over && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--over)" stroke-width="12" stroke-linecap="round" stroke-dasharray={`${Math.min(1, p - 1) * C} ${C}`} />}
      </svg>
      <div class="c"><div><b>{fmt(value, 0)}</b><small>{has ? tr('ring.of', { target: fmt(target, 0) }) : tr('ring.today')}</small></div></div>
    </div>
  );
}

export function Bar({ label, value, target, color, unit = 'g', incomplete }) {
  unit = U(unit);
  const has = typeof target === 'number' && target > 0;
  const p = has ? value / target : 0;
  return (
    <div class={'bar' + (p > 1 ? ' over' : '')}>
      <div class="l"><span>{label}{incomplete && <span class="inc"> · {tr('bar.incomplete')}</span>}</span><span><bdi><b>{fmt(value, 0)}</b>{has ? ' / ' + fmt(target, 0) : ''} {unit}</bdi></span></div>
      {has ? <div class="t" role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemax={target}><i style={{ width: Math.min(100, p * 100) + '%', background: color }} /></div>
        : <div class="t" aria-hidden="true" />}
    </div>
  );
}

/** Numeric input that accepts decimal comma; empty = unknown (null). */
export function NumIn({ value, onChange, placeholder = '–', warn, label, unit, step }) {
  const [txt, setTxt] = useState(decStr(value));
  useEffect(() => { const cur = parseNum(txt); if (cur !== value) setTxt(decStr(value)); }, [value]);
  return (
    <label class="f"><span>{label}{unit ? ` (${U(unit)})` : ''}</span>
      <input class={'in' + (warn ? ' warn' : '')} inputMode="decimal" placeholder={placeholder} value={txt} step={step}
        onInput={e => { setTxt(e.currentTarget.value); onChange(parseNum(e.currentTarget.value)); }} />
    </label>
  );
}

export function Macro({ n, per }) {
  return <span class="macro">{fmt(n.kcal, 0)} {U('kcal')} · <span class="p">{tr('abbr.p')} {fmt(n.protein)}</span> · <span class="c">{tr('abbr.c')} {fmt(n.carbs)}</span> · <span class="f">{tr('abbr.f')} {fmt(n.fat)}</span>{per ? ` ${per}` : ''}</span>;
}

/** Full-screen photo with pinch zoom, double-tap zoom and drag. Back gesture closes it. */
export function PhotoViewer({ photoId, src: src0, title, onClose, actions }) {
  useBackLayer(onClose);
  const [src, setSrc] = useState(src0 || null);
  const [t, setT] = useState({ s: 1, x: 0, y: 0 });
  const pts = useRef(new Map()); const start = useRef(null); const lastTap = useRef(0);
  useEffect(() => { if (photoId) photoURL(photoId, false).then(setSrc); }, [photoId]);
  const clampS = s => Math.min(6, Math.max(1, s));
  const down = e => { e.currentTarget.setPointerCapture(e.pointerId); pts.current.set(e.pointerId, [e.clientX, e.clientY]);
    const p = [...pts.current.values()];
    start.current = { t, p, d: p.length === 2 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 };
    if (p.length === 1) { const n = Date.now(); if (n - lastTap.current < 300) setT(t.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }); lastTap.current = n; } };
  const move = e => { if (!pts.current.has(e.pointerId) || !start.current) return; pts.current.set(e.pointerId, [e.clientX, e.clientY]);
    const p = [...pts.current.values()], st = start.current;
    if (p.length === 2 && st.d) { const d = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]); setT({ ...st.t, s: clampS(st.t.s * d / st.d) }); }
    else if (p.length === 1 && st.p.length === 1 && st.t.s > 1) setT({ ...st.t, x: st.t.x + p[0][0] - st.p[0][0], y: st.t.y + p[0][1] - st.p[0][1] }); };
  const up = e => { pts.current.delete(e.pointerId); const p = [...pts.current.values()]; start.current = p.length ? { t, p, d: 0 } : null; if (t.s <= 1.02) setT({ s: 1, x: 0, y: 0 }); };
  return (
    <div class="viewer" role="dialog" aria-modal="true" aria-label={title || tr('photo.title')}>
      <div class="vbar"><button class="iconbtn" aria-label={tr('photo.close')} onClick={onClose}>✕</button><span class="grow ell">{title}</span>
        <button class="iconbtn" aria-label={tr('photo.zoomIn')} onClick={() => setT({ ...t, s: clampS(t.s * 1.6) })}>＋</button>
        <button class="iconbtn" aria-label={tr('photo.zoomOut')} onClick={() => setT(t.s / 1.6 <= 1.02 ? { s: 1, x: 0, y: 0 } : { ...t, s: t.s / 1.6 })}>－</button>{actions}</div>
      <div class="vstage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {src ? <img src={src} alt={title || ''} draggable={false} style={{ transform: `translate(${t.x}px,${t.y}px) scale(${t.s})` }} /> : <span class="mute">{tr('loading')}</span>}
      </div>
      <div class="vhint tiny">{tr('photo.hint')}</div>
    </div>
  );
}

/** Attribution for data/photos from Open Food Facts (ODbL / DbCL / CC BY-SA), shown wherever such data is shown in detail. */
export function OffAttribution({ code, photo, note }) {
  const L = (href, text) => <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>;
  return (
    <p class="attr" dir="auto">
      {note && <>{tr('fe.offNote')} </>}
      {tr('off.attr').split(/(\{odbl\}|\{ccbysa\})/).map(x => x === '{odbl}' ? L('https://opendatacommons.org/licenses/odbl/1-0/', 'ODbL') : x === '{ccbysa}' ? (photo ? L('https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA') : 'CC BY-SA') : x)}
      {code && /^\d{8,14}$/.test(code) && <> {L(`https://world.openfoodfacts.org/product/${code}`, tr('off.product') + ' ↗')}</>}
    </p>
  );
}
