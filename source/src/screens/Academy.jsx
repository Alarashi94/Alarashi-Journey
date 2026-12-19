import { useState } from 'preact/hooks';
import { Sheet } from '../ui.jsx';
import { t as tr, getLang, fmtDate } from '../i18n/index.js';
import { CHAPTERS, REFS, CHAPTER_REFS, RELATED } from '../academy/curriculum.js';
import { ART } from '../academy/art.jsx';
import en from '../academy/en.js';
import ar from '../academy/ar.js';

const CONTENT = { en, ar };
export const academyContent = l => CONTENT[l] || en;
// A chapter is shown only if it exists in both languages, so switching language never hides a chapter.
// Only published chapters are public; anything still in writing or review stays in source, off the landing page.
export const availableChapters = () => CHAPTERS.filter(c => c.status === 'published' && en.chapters[c.id] && ar.chapters[c.id]);

/** Reading time from the final text: ~200 words/min (English), ~160 (Arabic). */
export function readingMinutes(ch, lang) {
  const text = [ch.subtitle, ...ch.sections.flatMap(s => [s.heading, ...s.paragraphs, s.note || '', ...(s.table ? s.table.rows.flat() : [])])].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / (lang === 'ar' ? 160 : 200)));
}

/** A figure: semantic <figure>, localized alt + caption; a missing asset renders nothing rather than breaking the article. */
export function AcademyFigure({ fig }) {
  const Art = ART[fig.asset];
  if (!Art) return null;
  return (
    <figure class="acad-fig">
      <div class="acad-art"><Art L={{ ...(fig.labels || {}), alt: fig.alt }} /></div>
      {(fig.legend || Art.legend) && <ol class="acad-legend">{(fig.legend || Art.legend.map(k => fig.labels[k])).map(x => <li>{x}</li>)}</ol>}
      {fig.caption && <figcaption>{fig.caption}</figcaption>}
    </figure>
  );
}

function Table({ table }) {
  return (
    <div class="acad-table" role="region" tabIndex={0} aria-label={table.head.join(' / ')}>
      <table>
        <thead><tr>{table.head.map(h => <th scope="col">{h}</th>)}</tr></thead>
        <tbody>{table.rows.map(r => <tr>{r.map((c, i) => i === 0 ? <th scope="row"><bdi>{c}</bdi></th> : <td><bdi>{c}</bdi></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Refs({ keys, list }) {
  if (!keys?.length) return null;
  const n = keys.map(k => list.indexOf(k) + 1).filter(Boolean).sort((a, b) => a - b);
  return <p class="acad-cite">{tr('academy.sources')} <bdi dir="ltr">{n.map(i => `[${i}]`).join(' ')}</bdi></p>;
}

function Section({ s, chId, list, onCompare }) {
  const cls = 'acad-sec' + (s.id === 'myth' ? ' myth' : '') + (s.id === 'takeaway' ? ' take' : '');
  return (
    <section class={cls} aria-labelledby={'s-' + chId + '-' + s.id}>
      <h3 id={'s-' + chId + '-' + s.id}>{s.heading}</h3>
      {s.paragraphs.map((p, i) => <p class={s.id === 'opening' && i === 0 ? 'lead' : ''}>{p}</p>)}
      {s.figures?.map(f => <AcademyFigure fig={f} />)}
      {s.table && <Table table={s.table} />}
      {s.note && <p class="acad-note">{s.note}</p>}
      {s.action === 'compare' && onCompare && <button class="btn acad-action" onClick={onCompare}>{tr('academy.openCompare')}</button>}
      <Refs keys={s.refs} list={list} />
    </section>
  );
}

function Chapter({ meta, onClose, onOpen, onCompare }) {
  const lang = getLang();
  const c = academyContent(lang).chapters[meta.id];
  const Hero = ART[meta.hero];
  const list = CHAPTER_REFS[meta.id];
  const secs = c.sections;
  const out = [];
  for (let i = 0; i < secs.length; i++) {   // "too little / too much" are shown side by side as two neutral panels
    if (secs[i].id === 'low' && secs[i + 1]?.id === 'high') {
      out.push(<div class="acad-duo">{[secs[i], secs[i + 1]].map(s => <Section s={s} chId={meta.id} list={list} onCompare={onCompare} />)}</div>); i++;
    } else out.push(<Section s={secs[i]} chId={meta.id} list={list} onCompare={onCompare} />);
  }
  return (
    <Sheet full title={c.title} onClose={onClose}>
      <article class="acad-chapter" style={{ '--acc': meta.color }}>
        {Hero && <div class="acad-hero"><Hero /></div>}
        <header class="acad-head">
          <p class="acad-eyebrow"><i aria-hidden="true" />{c.eyebrow}</p>
          <h2 class="acad-title">{c.title}</h2>
          <p class="acad-sub">{c.subtitle}</p>
          <p class="acad-meta"><span>{tr('academy.minutes', { n: readingMinutes(c, lang) })}</span></p>
        </header>
        {out}
        <section class="acad-refs" aria-labelledby={'r-' + meta.id}>
          <h3 id={'r-' + meta.id}>{tr('academy.refs')}</h3>
          <ol dir="ltr">
            {list.map(k => {
              const r = REFS[k];
              return <li><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a><span class="tiny mute"> — {r.org}</span></li>;
            })}
          </ol>
        </section>
        <section class="acad-next" aria-labelledby={'n-' + meta.id}>
          <h3 id={'n-' + meta.id}>{tr('academy.related')}</h3>
          <div class="acad-next-list">
            {(RELATED[meta.id] || []).map(id => availableChapters().find(m => m.id === id)).filter(Boolean).map(m => {
              const rc = academyContent(lang).chapters[m.id]; const Th = ART[m.hero];
              return <button class="acad-next-item" style={{ '--acc': m.color }} onClick={() => onOpen(m)}><span class="acad-thumb" aria-hidden="true"><Th /></span><span><small>{rc.eyebrow}</small><b>{rc.title}</b></span></button>;
            })}
          </div>
        </section>
        <p class="acad-foot2 tiny mute">{tr('academy.note')} · {tr('academy.checked', { date: fmtDate(meta.sourcesChecked) })}</p>
        <p class="acad-disclaimer tiny mute">{tr('academy.disclaimer')}</p>
        <button class="btn acad-back" onClick={onClose}>{tr('academy.back')}</button>
      </article>
    </Sheet>
  );
}

export function Academy({ onCompare }) {
  const [open, setOpen] = useState(null);
  const lang = getLang();
  const content = academyContent(lang);
  const Cover = ART['academy-cover'];
  return (
    <div class="acad">
      <div class="acad-cover"><Cover /></div>
      <p class="acad-kicker">{content.title}</p>
      <h1 class="acad-opening">{content.opening}</h1>
      <p class="acad-intro">{content.intro}</p>
      <h2 class="acad-listhead">{tr('academy.explore')}</h2>
      <div class="acad-cards">
        {availableChapters().map(m => {
          const c = content.chapters[m.id];
          const Thumb = ART[m.hero];
          return (
            <button class="acad-card" style={{ '--acc': m.color }} onClick={() => setOpen(m)} aria-label={tr('academy.open', { title: c.title })}>
              <span class="acad-thumb" aria-hidden="true"><Thumb /></span>
              <span class="acad-body">
                <span class="acad-eyebrow"><i aria-hidden="true" />{c.eyebrow}</span>
                <b>{c.title}</b>
                <span class="acad-teaser">{c.teaser}</span>
                <span class="acad-meta"><span>{tr('academy.minutes', { n: readingMinutes(c, lang) })}</span></span>
              </span>
            </button>
          );
        })}
      </div>
      <p class="tiny dim acad-foot">{tr('academy.footer')}</p>
      {open && <Chapter key={open.id} meta={open} onClose={() => setOpen(null)} onOpen={m => setOpen(m)} onCompare={onCompare ? () => { setOpen(null); onCompare(); } : null} />}
    </div>
  );
}
