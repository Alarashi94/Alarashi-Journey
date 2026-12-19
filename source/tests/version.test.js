import { it, expect } from 'vitest';
import { versionChange, APP_VERSION } from '../src/version.js';

const mem = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };
it('reports an update only when a different version ran before', () => {
  const s = mem();
  expect(versionChange(s)).toBeNull();          // first ever start: no "updated" message
  expect(versionChange(s)).toBeNull();          // same version again
  s.setItem('nq.version', '0.0.1');
  expect(versionChange(s)).toBe('0.0.1');       // after an update
  expect(s.getItem('nq.version')).toBe(APP_VERSION);
});
it('never throws when storage is unavailable', () => {
  expect(versionChange({ getItem() { throw new Error('blocked'); }, setItem() {} })).toBeNull();
});
