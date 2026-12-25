// Colour schemes in web/parts.js: every one readable, and "Match today" picks the right one.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';

const src = readFileSync(new URL('../web/parts.js', import.meta.url), 'utf8').split('/* ---------- pen')[0];
const T = vm.runInNewContext(src + ';({SCHEMES,SEASONAL,contrast,todayScheme})', {});

test('every scheme has five colours and readable text', () => {
  for (const [k, c] of Object.entries(T.SCHEMES)) {
    assert.equal(c.length, 5, k);
    c.forEach(h => assert.match(h, /^#[0-9a-f]{6}$/, k));
    assert.ok(T.contrast(c[0], c[1]) >= 4.5, `${k}: text on paper`);
    assert.ok(T.contrast(c[0], c[2]) >= 2, `${k}: first colour on paper`);
  }
});

test('seasonal schemes are ordinary schemes too', () => {
  for (const k of Object.keys(T.SEASONAL)) assert.ok(T.SCHEMES[k], k);
});

test('Match today: fixed days first, then the season', () => {
  const at = s => T.todayScheme(new Date(s + 'T12:00'));
  assert.equal(at('2026-12-25'), 'Christmas');
  assert.equal(at('2026-12-31'), 'New Year');
  assert.equal(at('2027-01-02'), 'New Year');
  assert.equal(at('2026-02-14'), 'Valentine');
  assert.equal(at('2026-06-24'), 'Fête nationale');
  assert.equal(at('2026-07-01'), 'Canada Day');
  assert.equal(at('2026-10-31'), 'Halloween');
  assert.equal(at('2026-04-20'), 'Spring');
  assert.equal(at('2026-08-10'), 'Summer');
  assert.equal(at('2026-11-20'), 'Autumn');
  assert.equal(at('2026-01-20'), 'Winter');
  for (let m = 0; m < 12; m++) for (let d = 1; d <= 28; d++) assert.ok(T.SCHEMES[T.todayScheme(new Date(2026, m, d))]);
});
