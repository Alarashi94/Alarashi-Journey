import { useLive, all, getSetting, setSetting } from '../db.js';
import { t as tr, numLocale } from '../i18n/index.js';
import { ACHIEVEMENTS, RARITY, level, title, checkinDays, streakOf, achName, achDesc } from '../game.js';
import { localDate } from '../calc.js';

export function Rewards() {
  const data = useLive(async () => ({ events: await all('events'), dates: await checkinDays(), on: await getSetting('gamification', true) }), []);
  if (!data) return <div class="empty">{tr('loading')}</div>;
  if (!data.on) return (
    <div><h1 class="h1">{tr('rewards.title')}</h1>
      <div class="card"><p>{tr('rewards.off')}</p>
        <button class="btn primary" onClick={() => setSetting('gamification', true)}>{tr('rewards.turnOn')}</button></div></div>);
  const xp = data.events.reduce((s, e) => s + (e.xp || 0), 0);
  const lvl = level(xp), into = xp % 1000;
  const have = new Set(data.events.map(e => e.id));
  const streak = streakOf(data.dates, localDate());
  return (
    <div>
      <h1 class="h1">{tr('rewards.title')}</h1>
      <div class="card">
        <div class="row between"><div><div class="small mute">{tr('rewards.level', { lvl })}</div><div style={{ fontSize: 22, fontWeight: 800 }}>{title(lvl)}</div></div>
          <div style={{ textAlign: 'end' }}><div style={{ fontSize: 22, fontWeight: 800, color: 'var(--xp)' }}><bdi>{xp.toLocaleString(numLocale())}</bdi> {tr('app.xp')}</div><div class="tiny mute">{tr('rewards.toNext', { n: 1000 - into, lvl: lvl + 1 })}</div></div></div>
        <div class="xpbar" role="progressbar" aria-valuenow={into} aria-valuemax="1000" aria-label={tr('rewards.progress')}><i style={{ width: into / 10 + '%' }} /></div>
        <div class="grid2" style={{ marginTop: 10 }}>
          <div class="infobox" style={{ margin: 0 }}><b style={{ fontSize: 20 }}>{data.dates.length}</b><div class="tiny mute">{tr('rewards.totalDays')}</div></div>
          <div class="infobox" style={{ margin: 0 }}><b style={{ fontSize: 20 }}>{streak}</b><div class="tiny mute">{tr('rewards.run')}</div></div>
        </div>
      </div>
      <h2 class="h2" style={{ margin: '18px 0 8px' }}>{tr('rewards.achievements')}</h2>
      <div class="ach">
        {ACHIEVEMENTS.map(a => {
          const got = have.has('ach:' + a.id); const c = RARITY[a.rarity];
          return (<div class={'a' + (got ? '' : ' locked')} style={got ? { borderColor: c } : {}}>
            <span class="xp">{a.xp} {tr('app.xp')}</span>
            <div class="ic" style={{ background: `color-mix(in srgb, ${c} 22%, transparent)`, color: c }}>{a.icon}</div>
            <b>{achName(a)}</b><small>{achDesc(a)}</small>
            {got ? <small style={{ color: 'var(--ink)', fontWeight: 700, marginTop: 6 }}>✓ {tr('rewards.unlocked')} · {tr('rarity.' + a.rarity)}</small>
              : <small class="lock" style={{ marginTop: 6 }}><span aria-hidden="true">🔒</span> {tr('rewards.locked')}</small>}
          </div>);
        })}
      </div>
      <p class="tiny dim" style={{ marginTop: 14 }}>{tr('rewards.note')}</p>
    </div>
  );
}
