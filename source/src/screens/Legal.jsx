import { Sheet } from '../ui.jsx';
import { t as tr, getLang } from '../i18n/index.js';
import { PAGES, LEGAL_ITEMS } from '../legal.js';
export { LEGAL_ITEMS };

// [text](url) → link; everything else is plain text (no HTML from strings).
function Rich({ s }) {
  const out = []; const re = /\[([^\]]+)\]\(([^)]+)\)/g; let last = 0, m;
  while ((m = re.exec(s))) {
    out.push(s.slice(last, m.index));
    const ext = /^https:\/\//.test(m[2]);
    out.push(<a href={m[2]} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{m[1]}</a>);
    last = re.lastIndex;
  }
  out.push(s.slice(last));
  return <>{out}</>;
}
function Body({ page, lang }) {
  return (
    <div lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {page.sections.map(s => <section class="legal-sec"><h3>{s.h}</h3>{s.p.map(p => <p><Rich s={p} /></p>)}</section>)}
    </div>
  );
}

/** One legal page in the app language. German is the primary legal language: shown below in a disclosure. */
export function LegalPage({ id, onClose }) {
  const lang = getLang(); const page = PAGES[id][lang] || PAGES[id].en;
  return (
    <Sheet full title={page.title} onClose={onClose}>
      <article class="legal">
        <Body page={page} lang={lang} />
        {lang !== 'de' && <details class="legal-de"><summary>{tr('legal.german')}</summary><Body page={PAGES[id].de} lang="de" /></details>}
      </article>
    </Sheet>
  );
}


