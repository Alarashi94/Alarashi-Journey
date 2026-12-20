// v0.7.3 visual identity: reads the real tokens from styles.css and checks WCAG contrast,
// so a future colour tweak cannot silently make text unreadable.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { THEME_BG } from '../src/theme.js';
import { RARITY } from '../src/game.js';

const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const block = sel => css.slice(css.indexOf(sel + '{')).split('\n}')[0];
const tokens = sel => {
  const out = {};
  for (const m of block(sel).matchAll(/--([\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
};
const dark = tokens(':root');
const light = { ...dark, ...tokens(':root[data-theme="light"]') };
const resolve = (t, v) => { let x = t[v]; for (let i = 0; i < 5 && /^var\(--/.test(x); i++) x = t[x.slice(6, -1)]; return x; };

const lum = hex => {
  const c = hex.replace('#', '').match(/../g).map(h => parseInt(h, 16) / 255)
    .map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const TEXT = [ // [foreground, background]
  ['ink', 'bg'], ['ink', 'card'], ['ink', 'card2'], ['mute', 'card'], ['mute', 'bg'], ['dim', 'card'], ['dim', 'bg'],
  ['primary', 'card'], ['onprimary', 'primary'], ['onxp', 'xp'], ['xp', 'card'], ['legend', 'card'],
  ['protein', 'card'], ['carbs', 'card'], ['fat', 'card'], ['ok-ink', 'card'], ['warn-ink', 'card'], ['bad-ink', 'card'],
  ['art-ink', 'art-panel'], ['art-mute', 'art-panel'],
];

for (const [name, t] of [['dark', dark], ['light', light]]) {
  describe(`palette contrast — ${name}`, () => {
    for (const [fg, bg] of TEXT) {
      it(`${fg} on ${bg} is at least 4.5:1`, () => {
        const a = resolve(t, fg), b = resolve(t, bg);
        expect(a, fg).toMatch(/^#[0-9a-fA-F]{6}$/); expect(b, bg).toMatch(/^#[0-9a-fA-F]{6}$/);
        expect(ratio(a, b)).toBeGreaterThanOrEqual(4.5);
      });
    }
    it('rarity colours are all readable on cards', () => {
      for (const r of ['common', 'rare', 'epic', 'legendary']) expect(ratio(resolve(t, 'rarity-' + r), resolve(t, 'card'))).toBeGreaterThanOrEqual(4.5);
    });
  });
}

describe('palette identity', () => {
  it('no purple or cool-grey leftovers in the interface tokens', () => {
    for (const hex of ['#A78BFA', '#c4b5fd', '#6a47d6', '#101319', '#160f2c', '#27303d']) expect(css.toLowerCase()).not.toContain(hex.toLowerCase());
  });
  it('rarity colours come from theme tokens', () => {
    for (const v of Object.values(RARITY)) expect(v).toMatch(/^var\(--rarity-/);
  });
  it('browser theme colour matches each theme background', () => {
    expect(THEME_BG.dark).toBe(dark.bg); expect(THEME_BG.light).toBe(light.bg);
    const manifest = readFileSync(new URL('../vite.config.js', import.meta.url), 'utf8');
    expect(manifest).toContain(`theme_color: '${dark.bg}'`);
  });
});
