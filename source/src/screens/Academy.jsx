import { useState } from 'preact/hooks';
import { Sheet } from '../ui.jsx';
import { t as tr, getLang, fmtDate } from '../i18n/index.js';
import { CHAPTERS, REFS, CHAPTER_REFS } from '../academy/curriculum.js';
import { ART } from '../academy/art.jsx';
import en from '../academy/en.js';
import ar from '../academy/ar.js';

const CONTENT = { en, ar };
export const academyContent = l => CONTENT[l] || en;
// A chapter is shown only if it exists in both languages, so switching language never hides a chapter.
export const availableChapters = () => CHAPTERS.filter(c => en.chapters[c.id] && ar.chapters[c.id]);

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
      {fig.legend && <ol class="acad-legend">{fig.legend.map(x => <li>{x}</li>)}</ol>}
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

function Section({ s, chId, list }) {
  const cls = 'acad-sec' + (s.id === 'myth' ? ' myth' : '') + (s.id === 'takeaway' ? ' take' : '');
  return (
    <section class={cls} aria-labelledby={'s-' + chId + '-' + s.id}>
      <h3 id={'s-' + chId + '-' + s.id}>{s.heading}</h3>
      {s.paragraphs.map((p, i) => <p class={s.id === 'opening' && i === 0 ? 'lead' : ''}>{p}</p>)}
      {s.figures?.map(f => <AcademyFigure fig={f} />)}
      {s.table && <Table table={s.table} />}
      {s.note && <p class="acad-note">{s.note}</p>}
      <Refs keys={s.refs} list={list} />
    </section>
  );
}

function Chapter({ meta, onClose }) {
  const lang = getLang();
  const c = academyContent(lang).chapters[meta.id];
  const Hero = ART[meta.hero];
  const list = CHAPTER_REFS[meta.id];
  const secs = c.sections;
  const out = [];
  for (let i = 0; i < secs.length; i++) {   // "too little / too much" are shown side by side as two neutral panels
    if (secs[i].id === 'low' && secs[i + 1]?.id === 'high') {
      out.push(<div class="acad-duo">{[secs[i], secs[i + 1]].map(s => <Section s={s} chId={meta.id} list={list} />)}</div>); i++;
    } else out.push(<Section s={secs[i]} chId={meta.id} list={list} />);
  }
  return (
    <Sheet full title={c.title} onClose={onClose}>
      <article class="acad-chapter" style={{ '--acc': meta.color }}>
        {Hero && <div class="acad-hero"><Hero /></div>}
        <header class="acad-head">
          <p class="acad-eyebrow"><i aria-hidden="true" />{c.eyebrow}</p>
          <h2 class="acad-title">{c.title}</h2>
          <p class="acad-sub">{c.subtitle}</p>
          <p class="acad-meta"><span>{tr('academy.minutes', { n: readingMinutes(c, lang) })}</span>{!meta.reviewed && <span class="acad-badge">{tr('academy.draftBadge')}</span>}</p>
        </header>
        {!meta.reviewed && <p class="acad-draft" role="note">{tr('academy.draft')}</p>}
        {out}
        <section class="acad-refs" aria-labelledby={'r-' + meta.id}>
          <h3 id={'r-' + meta.id}>{tr('academy.refs')}</h3>
          <ol dir="ltr">
            {list.map(k => {
              const r = REFS[k];
              return <li><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a><span class="tiny mute"> — {r.org}</span></li>;
            })}
          </ol>
          <p class="tiny mute">{meta.lastReviewed ? tr('academy.reviewed', { date: fmtDate(meta.lastReviewed) }) : tr('academy.notReviewed')}</p>
        </section>
        <p class="acad-disclaimer tiny mute">{tr('academy.disclaimer')}</p>
      </article>
    </Sheet>
  );
}

export function Academy() {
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
                <span class="acad-meta"><span>{tr('academy.minutes', { n: readingMinutes(c, lang) })}</span>{!m.reviewed && <span class="acad-badge">{tr('academy.draftBadge')}</span>}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p class="tiny dim acad-foot">{tr('academy.footer')}</p>
      {open && <Chapter meta={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
