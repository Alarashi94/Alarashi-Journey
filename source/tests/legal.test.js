import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { PAGES, toMarkdown, LEGAL_ITEMS } from '../src/legal.js';
import en from '../src/i18n/en.js';
import ar from '../src/i18n/ar.js';

it('every legal page exists in German, English and Arabic with the same sections', () => {
  for (const k of LEGAL_ITEMS) {
    const n = PAGES[k].de.sections.length;
    for (const l of ['de', 'en', 'ar']) {
      expect(PAGES[k][l]?.title, `${k}/${l}`).toBeTruthy();
      expect(PAGES[k][l].sections.length, `${k}/${l}`).toBe(n);
      for (const s of PAGES[k][l].sections) for (const p of s.p) expect(p.length).toBeGreaterThan(5);
    }
  }
});
it('legal menu labels exist in both app languages', () => {
  for (const k of ['legal.title', 'legal.german', 'app.name', 'off.attr', 'off.product', 'off.listAttr', ...LEGAL_ITEMS.map(x => 'legal.' + x)]) { expect(en[k], k).toBeTruthy(); expect(ar[k], k).toBeTruthy(); }
});
it('links in legal texts are https or the bundled notices file', () => {
  const links = JSON.stringify(PAGES).match(/\]\(([^)]+)\)/g).map(x => x.slice(2, -1));
  for (const u of links) expect(u).toMatch(/^(https:\/\/|\.\/THIRD_PARTY_NOTICES\.txt$)/);
});
it('the repository copies of the privacy notice and disclaimer match the in-app text', () => {
  expect(readFileSync('../PRIVACY.md', 'utf8')).toContain(toMarkdown('privacy'));
  expect(readFileSync('../DISCLAIMER.md', 'utf8')).toContain(toMarkdown('disclaimer'));
});
it('never claims full compliance, certification or that no personal data is processed', () => {
  const all = JSON.stringify(PAGES).toLowerCase();
  for (const bad of ['100%', 'fully compliant', 'certified', 'no personal data is ever', 'vollständig dsgvo']) expect(all).not.toContain(bad);
});
it('the rename keeps every storage identifier, so existing installs and old backups keep working', () => {
  const db = readFileSync('src/db.js', 'utf8'), bk = readFileSync('src/backup.js', 'utf8'), cfg = readFileSync('vite.config.js', 'utf8');
  expect(db).toContain("const DB_NAME = 'nutriquest'");
  expect(bk).toContain("format: 'nutriquest-backup'");
  expect(bk).toContain("j.format !== 'nutriquest-backup'");
  expect(cfg).toContain("start_url: './', scope: './'");
  expect(cfg).toContain("base: './'");
  expect(cfg).not.toMatch(/\bid:\s*'/);           // manifest id stays derived from start_url, as before
});
it('third-party notices list every shipped dependency with its licence', () => {
  const md = readFileSync('THIRD_PARTY_NOTICES.md', 'utf8'), pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  for (const d of Object.keys(pkg.dependencies)) expect(md, d).toContain(`| ${d} |`);
  expect(readFileSync('public/THIRD_PARTY_NOTICES.txt', 'utf8')).toContain('SIL OPEN FONT LICENSE');
});
it('the project grants no open licence: all rights reserved, owner named consistently', () => {
  const all = JSON.stringify(PAGES), lic = readFileSync('../LICENSE.md', 'utf8');
  for (const s of [all, lic]) { expect(s).not.toMatch(/PolyForm|BY-NC|MIT License for this project/); expect(s).toContain('Mohammad Eyad Alarashi'); }
  expect(lic).toContain('All rights reserved.');
  for (const l of ['de', 'en', 'ar']) expect(JSON.stringify(PAGES.about[l])).toContain('© 2026 Mohammad Eyad Alarashi');
});
