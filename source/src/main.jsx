import { render } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import './fonts.css';
import '@fontsource/el-messiri/arabic-400.css';
import '@fontsource/el-messiri/arabic-600.css';
import '@fontsource/el-messiri/arabic-700.css';
import './styles.css';
import { seed, useLive, getSetting, all, changed, setSetting } from './db.js';
import { localDate, setTZ } from './calc.js';
import { Welcome } from './screens/Welcome.jsx';
import { ICONS } from './icons.jsx';
import { bus, mealForNow, afterChange, toast } from './actions.js';
import { versionChange, APP_VERSION } from './version.js';
import { BrandMark } from './brand.jsx';
import { onRootBack, pushStep, useBackLayer } from './nav.js';
import { t, applyLang, getLang, onLang, numLocale, setNumberFormat, getNumberFormat } from './i18n/index.js';
import { level, RARITY, achName, achDesc } from './game.js';
import { Today } from './screens/Today.jsx';
import { Foods } from './screens/Foods.jsx';
import { Meals } from './screens/Meals.jsx';
import { Journey } from './screens/Journey.jsx';
import { Rewards } from './screens/Rewards.jsx';
import { Academy } from './screens/Academy.jsx';
import { Settings } from './screens/Settings.jsx';
import { AddSheet } from './screens/AddFlow.jsx';
import { QuickEntry } from './screens/QuickEntry.jsx';
import { applyTheme } from './theme.js';

function Layer({ onClose, children }) { useBackLayer(onClose); return children; }

const TABS = ['today', 'foods', 'meals', 'journey', 'rewards', 'academy'].map(k => [k, ICONS[k]]);
const VALID = new Set(TABS.map(x => x[0]));
const START_ACTION = ['scan', 'quick', 'add'].includes(location.hash.slice(1)) ? location.hash.slice(1) : null;  // icon shortcuts
const START_TAB = VALID.has(location.hash.slice(1)) ? location.hash.slice(1) : 'today';
// history: [#today] [guard #today] (+ [#tab] while another tab is open) — set up before any panel registers
history.replaceState({ nqRoot: true }, '', '#today');
history.pushState({ nqGuard: true }, '');
if (START_TAB !== 'today') history.pushState({ nqTab: START_TAB }, '', '#' + START_TAB);

function App() {
  const [tab, setTab] = useState(START_TAB);
  const [date, setDate] = useState(localDate());
  const [add, setAdd] = useState(START_ACTION === 'add' || START_ACTION === 'scan' ? mealForNow() : null);
  const [quick, setQuick] = useState(START_ACTION === 'quick');
  // The + button steps aside while scrolling down (so it never sits on numbers) and returns on scroll-up.
  const [fabAway, setFabAway] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const f = () => { const y = scrollY; if (y > last + 6 && y > 120) setFabAway(true); else if (y < last - 6 || y < 120) setFabAway(false); last = y; };
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  const [settings, setSettings] = useState(false);
  const [welcome, setWelcome] = useState(START_WELCOME);
  const [toastMsg, setToast] = useState(null);
  const [queue, setQueue] = useState([]);
  const [, setLangState] = useState(getLang());
  const unlock = queue[0] || null;
  const setUnlock = () => setQueue(q => q.slice(1));
  const head = useLive(async () => ({
    xp: (await all('events')).reduce((s, e) => s + (e.xp || 0), 0), gam: await getSetting('gamification', true),
    last: await getSetting('lastBackup', null), n: (await all('entries')).length, language: await getSetting('language', 'en'), snooze: await getSetting('backupSnooze', null), numberFormat: await getSetting('numberFormat', 'auto')
  }), []);

  // language: re-render everything on switch; a restored backup can change it too
  useEffect(() => onLang(l => { setLangState(l); changed(); }), []);
  useEffect(() => { if (head && head.language !== getLang()) applyLang(head.language); }, [head?.language]);
  useEffect(() => { if (head && head.numberFormat !== getNumberFormat()) setNumberFormat(head.numberFormat); }, [head?.numberFormat]);

  useEffect(() => { const f = () => setSettings(true); addEventListener('nq:settings', f); return () => removeEventListener('nq:settings', f); }, []);
  useEffect(() => bus.on(e => {
    if (e.type === 'toast') { setToast(e); clearTimeout(window.__tt); window.__tt = setTimeout(() => setToast(null), e.undo ? 5000 : 2600); }
    if (e.type === 'unlock') setQueue(q => [...q, e.a]);
  }), []);
  const tabRef = useRef(tab); tabRef.current = tab;
  useEffect(() => {
    let lastBack = 0;
    onRootBack(() => {
      const h = VALID.has(location.hash.slice(1)) ? location.hash.slice(1) : 'today';
      if (h !== tabRef.current) { setTab(h); scrollTo(0, 0); return; }
      if (Date.now() - lastBack < 2500) { history.back(); return; }   // second back: leave the app
      lastBack = Date.now();
      toast(t('app.backAgain'));
      pushStep({ nqGuard: true });
    });
  }, []);
  useEffect(() => { if (versionChange()) setTimeout(() => toast(t('app.updated', { v: APP_VERSION })), 600); }, []);
  useEffect(() => { // new calendar day while the app stays open
    const f = () => { if (document.visibilityState === 'visible') setDate(d => d === localDate() ? d : localDate()); };
    document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f);
  }, []);
  const go = k => {
    if (k === tab) return;
    if (k === 'today') { history.back(); return; }                     // returns to the Today step
    if (tab === 'today') history.pushState({ nqTab: k }, '', '#' + k); // Today → tab: one back step
    else history.replaceState({ nqTab: k }, '', '#' + k);              // tab → tab: same step
    setTab(k); scrollTo(0, 0);
  };
  // Calm reminder: only with real data, at most weekly after the last backup, and "Later" really means later (7 days).
  const needBackup = head && head.n >= 5 && (!head.last || Date.now() - new Date(head.last) > 7 * 864e5) && (!head.snooze || Date.now() > new Date(head.snooze).getTime());

  return (
    <div class="app">
      <header class="top">
        <div class="logo"><BrandMark />{t('app.name')}</div>
        {head?.gam ? <button class="lvl" onClick={() => go('rewards')} aria-label={t('app.levelAria', { lvl: level(head.xp), xp: head.xp })}><b>{t('app.lv', { lvl: level(head.xp) })}</b><bdi>{head.xp.toLocaleString(numLocale())}</bdi> {t('app.xp')}</button> : <span style={{ marginInlineStart: 'auto' }} />}
        <button class="iconbtn" aria-label={t('settings.title')} onClick={() => setSettings(true)}><ICONS.settings /></button>
      </header>
      {needBackup && tab === 'today' && <div class="nudge" role="note">
        <span class="grow">{t('app.backupNag')}</span>
        <button class="btn" onClick={() => setSettings(true)}>{t('app.backupNow')}</button>
        <button class="btn ghost" onClick={() => setSetting('backupSnooze', new Date(Date.now() + 7 * 864e5).toISOString())}>{t('app.backupLater')}</button>
      </div>}
      <main>
        {tab === 'today' && <Today date={date} setDate={setDate} onAdd={m => setAdd(m)} />}
        {tab === 'foods' && <Foods date={date} />}
        {tab === 'meals' && <Meals date={date} />}
        {tab === 'journey' && <Journey />}
        {tab === 'rewards' && <Rewards />}
        {tab === 'academy' && <Academy onCompare={() => setTimeout(() => go('foods'), 150)} />}   {/* wait for the closed article's history step to settle */}
      </main>
      {tab === 'today' && <button class={'fab' + (fabAway ? ' away' : '')} aria-label={t('app.quickAdd')} onClick={() => setAdd(mealForNow())}>＋</button>}
      <div class="tabs"><nav aria-label={t('app.mainNav')}>
        {TABS.map(([k, Ic]) => <button aria-current={tab === k ? 'page' : undefined} onClick={() => go(k)}><span aria-hidden="true"><Ic /></span>{t('nav.' + k)}</button>)}
      </nav></div>
      {add && <AddSheet date={date} meal={add} startScan={START_ACTION === 'scan'} onClose={() => setAdd(null)} />}
      {quick && <QuickEntry date={date} meal={mealForNow()} onClose={() => setQuick(false)} />}
      {settings && <Settings onClose={() => setSettings(false)} />}
      {welcome && <Welcome onClose={() => setWelcome(false)} />}
      {toastMsg && <div class="toast" role="status">{toastMsg.text}{toastMsg.undo && <button onClick={async () => { await toastMsg.undo(); setToast(null); }}>{t('btn.undo')}</button>}</div>}
      {unlock && <Layer key={unlock.id} onClose={() => setUnlock(null)}><div class="unlock" onClick={() => setUnlock(null)} role="alertdialog" aria-label={t('ach.unlocked')}>
        <div class="box" style={{ '--glow': `color-mix(in srgb, ${RARITY[unlock.rarity]} 40%, transparent)` }}>
          <div class="ic" style={{ background: `color-mix(in srgb, ${RARITY[unlock.rarity]} 20%, transparent)`, color: RARITY[unlock.rarity] }}>{unlock.icon}</div>
          <div class="tiny" style={{ color: RARITY[unlock.rarity], fontWeight: 800 }}>{t('ach.rarityTitle', { rarity: t('rarity.' + unlock.rarity) })}</div>
          <div style={{ fontSize: 22, fontWeight: 800, margin: '6px 0' }}>{achName(unlock)}</div>
          <div class="small mute">{achDesc(unlock)}</div>
          <div style={{ color: 'var(--xp)', fontWeight: 800, marginTop: 10 }}>+{unlock.xp} {t('app.xp')}</div>
          <button class="btn primary" style={{ marginTop: 16 }} onClick={() => setUnlock(null)}>{t('ach.nice')}</button>
        </div></div></Layer>}
    </div>
  );
}

let START_WELCOME = false;
(async () => {
  await seed();
  setTZ(await getSetting('tz'));
  START_WELCOME = (await getSetting('onboarding', 'done')) === 'pending' && !START_ACTION;
  setNumberFormat(await getSetting('numberFormat', 'auto'));
  applyLang(await getSetting('language', 'en'));   // before first render: no flash of the wrong direction
  applyTheme(await getSetting('theme', 'dark'));
  render(<App />, document.getElementById('app'));
  afterChange();
})();
