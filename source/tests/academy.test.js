import { it, expect } from 'vitest';
import { CHAPTERS, REFS, CHAPTER_REFS } from '../src/academy/curriculum.js';
import { ART } from '../src/academy/art.jsx';
import en from '../src/academy/en.js';
import ar from '../src/academy/ar.js';

const secs = (L, id) => L.chapters[id].sections;
it('chapters exist in both languages with the same section IDs', () => {
  for (const c of CHAPTERS) {
    expect(en.chapters[c.id], c.id).toBeTruthy(); expect(ar.chapters[c.id], c.id).toBeTruthy();
    expect(secs(ar, c.id).map(s => s.id)).toEqual(secs(en, c.id).map(s => s.id));
    for (const k of ['eyebrow', 'title', 'teaser', 'subtitle']) { expect(en.chapters[c.id][k]).toBeTruthy(); expect(ar.chapters[c.id][k]).toBeTruthy(); }
  }
});
it('every illustration exists; figures match between languages and have alt text + caption', () => {
  for (const c of CHAPTERS) {
    expect(ART[c.hero], c.hero).toBeTruthy();
    secs(en, c.id).forEach((s, i) => {
      const a = secs(ar, c.id)[i];
      expect((a.figures || []).map(f => f.asset)).toEqual((s.figures || []).map(f => f.asset));
      (s.figures || []).forEach((f, j) => {
        const g = a.figures[j];
        expect(ART[f.asset], f.asset).toBeTruthy();
        for (const x of [f, g]) { expect(x.alt.length, f.asset).toBeGreaterThan(20); expect(x.caption).toBeTruthy(); }
        expect(Object.keys(g.labels || {}).sort()).toEqual(Object.keys(f.labels || {}).sort());
        expect((g.legend || []).length).toBe((f.legend || []).length);
      });
    });
  }
  expect(ART['academy-cover']).toBeTruthy();
});
it('tables have the same shape in both languages', () => {
  for (const c of CHAPTERS) secs(en, c.id).forEach((s, i) => {
    const a = secs(ar, c.id)[i];
    expect(!!a.table).toBe(!!s.table);
    if (s.table) { expect(a.table.rows.length).toBe(s.table.rows.length); expect(a.table.head.length).toBe(s.table.head.length); }
  });
});
it('numbers in the chapters are the same in both languages', () => {
  const nums = ch => JSON.stringify(ch.sections).match(/\d+(?:\.\d+)?/g).filter(n => n.length > 1 || +n > 1).sort();
  for (const c of CHAPTERS) expect(nums(ar.chapters[c.id])).toEqual(nums(en.chapters[c.id]));
});
it('section sources are the same in both languages and listed in the chapter', () => {
  for (const c of CHAPTERS) secs(en, c.id).forEach((s, i) => {
    expect(secs(ar, c.id)[i].refs || []).toEqual(s.refs || []);
    for (const k of s.refs || []) expect(CHAPTER_REFS[c.id], `${c.id}/${s.id}: ${k}`).toContain(k);
  });
});
it('every chapter has references, all with https links', () => {
  for (const c of CHAPTERS) {
    expect(CHAPTER_REFS[c.id].length).toBeGreaterThan(2);
    for (const k of CHAPTER_REFS[c.id]) { expect(REFS[k], k).toBeTruthy(); expect(REFS[k].url).toMatch(/^https:\/\//); }
  }
});
it('unreviewed chapters carry no review date', () => {
  for (const c of CHAPTERS) if (!c.reviewed) expect(c.lastReviewed).toBeNull();
});
