import { it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import en from '../src/i18n/en.js';
import ar from '../src/i18n/ar.js';
import { PAGES } from '../src/legal.js';

const FORMER = /nutri\s*quest/i;
// Compatibility identifiers that keep existing installations and backups working (see README "Compatibility identifiers").
const ALLOWED = [/IndexedDB name `nutriquest`/, /site `\/nutriquest\/`/, /DB_NAME = 'nutriquest'/, /'nutriquest-backup'/, /github\.io\/nutriquest/, /Alarashi94\/nutriquest/, /cd nutriquest\b/];
const strip = s => ALLOWED.reduce((t, re) => t.replace(new RegExp(re.source, 'g'), ''), s);
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

it('the visible name is Alarashi Journey / آل رشي everywhere the app shows it', () => {
  expect(en['app.name']).toBe('Alarashi Journey');
  expect(ar['app.name']).toBe('آل رشي');
  expect(readFileSync('index.html', 'utf8')).toContain('<title>Alarashi Journey</title>');
  const cfg = readFileSync('vite.config.js', 'utf8');
  expect(cfg).toContain("name: 'Alarashi Journey'");
  expect(cfg).toContain("short_name: 'Alarashi'");
  expect(readFileSync('src/backup.js', 'utf8')).toContain('alarashi-journey-backup-');
});
it('no current user-facing text or document carries the former name', () => {
  const texts = [JSON.stringify(en), JSON.stringify(ar), JSON.stringify(PAGES), readFileSync('index.html', 'utf8'), readFileSync('vite.config.js', 'utf8')];
  const docs = ['../README.md', '../CHANGELOG.md', '../LICENSE.md', '../PRIVACY.md', '../DISCLAIMER.md', 'README.md', 'ACADEMY-ASSETS.md', 'ACADEMY-REVIEW.md', 'brand/README.md'];
  for (const t of texts) expect(strip(t)).not.toMatch(FORMER);
  for (const d of docs) expect(strip(readFileSync(d, 'utf8')), d).not.toMatch(FORMER);
  for (const f of walk('src')) expect(strip(readFileSync(f, 'utf8')), f).not.toMatch(FORMER);
  expect(JSON.stringify(PAGES)).not.toMatch(/formerly|hieß bis|كان اسم/);
});
it('storage identifiers stay unchanged so records and old backups keep working', () => {
  expect(readFileSync('src/db.js', 'utf8')).toContain("const DB_NAME = 'nutriquest'");
  const bk = readFileSync('src/backup.js', 'utf8');
  expect(bk).toContain("format: 'nutriquest-backup'");
  expect(bk).toContain("j.format !== 'nutriquest-backup'");
  expect(readFileSync('src/version.js', 'utf8')).toContain("'nq.version'");
});
it('the logo kit is complete and the app uses it', () => {
  for (const f of ['symbol.svg', 'symbol-black.svg', 'symbol-white.svg', 'symbol-small.svg', 'app-icon.svg', 'app-icon-maskable.svg', 'favicon.svg', 'lockup-en.svg', 'lockup-ar.svg', 'lockup-stacked.svg', 'README.md'])
    expect(statSync('brand/' + f).size, f).toBeGreaterThan(100);
  expect(readFileSync('public/favicon.svg', 'utf8')).toBe(readFileSync('brand/favicon.svg', 'utf8'));
  for (const f of ['brand/symbol.svg', 'brand/lockup-en.svg']) { const s = readFileSync(f, 'utf8'); expect(s).not.toMatch(/<text|<image|filter=/); }
  expect(readFileSync('src/main.jsx', 'utf8')).toContain('<BrandMark />');
});
it('the publish script keeps every root document', () => {
  const sh = readFileSync('scripts/publish.sh', 'utf8');
  for (const f of ['README.md', 'CHANGELOG.md', 'LICENSE.md', 'PRIVACY.md', 'DISCLAIMER.md', '.nojekyll']) expect(sh).toContain(' ' + f);
});
