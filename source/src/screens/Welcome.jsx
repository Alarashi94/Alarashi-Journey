import { BrandMark } from '../brand.jsx';
import { useState } from 'preact/hooks';
import { Sheet } from '../ui.jsx';
import { setSetting, getSetting, useLive } from '../db.js';
import { t as tr, getLang, applyLang } from '../i18n/index.js';
import { ProfileEditor } from './Settings.jsx';
import { applyTheme } from '../theme.js';

/**
 * First launch on a new device. Everything here is optional: closing the window (or the back gesture)
 * simply starts the app without targets. Nothing is asked about age, weight or health.
 */
export function Welcome({ onClose }) {
  const theme = useLive(() => getSetting('theme', 'dark'), []);
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState(null);
  const finish = async () => { await setSetting('onboarding', 'done'); onClose(); };
  const lang = async l => { await setSetting('language', l); applyLang(l); };
  const setTheme = async v => { await setSetting('theme', v); applyTheme(v); };

  return (
    <Sheet title={tr('app.name')} onClose={finish} full>
      <div class="welcome">
        <div class="welcome-art" aria-hidden="true"><BrandMark size={112} /></div>
        {step === 1 && <>
          <h2 class="h1" style={{ marginTop: 4 }}>{tr('welcome.title')}</h2>
          <p class="mute">{tr('welcome.tagline')}</p>
          <div class="card">
            <h3 class="h2">{tr('settings.language')}</h3>
            <div class="seg" role="group" aria-label={tr('settings.language')} style={{ marginTop: 8 }}>
              <button aria-pressed={getLang() === 'en'} onClick={() => lang('en')} lang="en">English</button>
              <button aria-pressed={getLang() === 'ar'} onClick={() => lang('ar')} lang="ar" style={{ fontFamily: "'El Messiri', var(--font)" }}>العربية</button>
            </div>
            <h3 class="h2" style={{ marginTop: 14 }}>{tr('settings.theme')}</h3>
            <div class="seg" role="group" aria-label={tr('settings.theme')} style={{ marginTop: 8 }}>
              {[['dark', tr('settings.dark')], ['light', tr('settings.light')]].map(([v, l]) => <button aria-pressed={theme === v} onClick={() => setTheme(v)}>{l}</button>)}
            </div>
          </div>
          <div class="infobox small">🔒 {tr('welcome.privacy')}</div>
          <button class="btn primary block" style={{ marginTop: 14 }} onClick={() => setStep(2)}>{tr('welcome.next')}</button>
          <button class="btn ghost block" style={{ marginTop: 8 }} onClick={finish}>{tr('welcome.skip')}</button>
        </>}
        {step === 2 && <>
          <h2 class="h1" style={{ marginTop: 4 }}>{tr('welcome.targetsTitle')}</h2>
          <p class="mute">{tr('welcome.targetsText')}</p>
          {plan && <div class="okbox small">✓ {tr('welcome.planSaved', { name: plan.name })}</div>}
          <button class="btn block" style={{ marginTop: 10 }} onClick={() => setPlan({ editing: true })}>＋ {tr('welcome.setPlan')}</button>
          <button class="btn primary block" style={{ marginTop: 10 }} onClick={finish}>{plan?.name ? tr('welcome.start') : tr('welcome.startWithout')}</button>
          <p class="tiny dim" style={{ marginTop: 12 }}>{tr('welcome.later')}</p>
          <p class="tiny dim">{tr('about.medical')}</p>
        </>}
      </div>
      {plan?.editing && <ProfileEditor p={{ id: 'plan-' + Date.now().toString(36), isNew: true, name: '', order: 0, kcal: null, protein: null, carbs: null, fat: null, sugarGreen: null, sugarRed: null, weekdays: [] }}
        onSaved={rec => setPlan({ name: rec.name })} onClose={() => setPlan(p => (p?.editing ? null : p))} />}
    </Sheet>
  );
}
