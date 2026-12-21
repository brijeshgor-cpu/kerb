// Every update bumps the version: Settings, the offline cache and the changelog must agree.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VERSION, RELEASED, NOTES } from '../src/app/version.js';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('version is vMAJOR.MINOR with a date and notes', () => {
  assert.match(VERSION, /^\d+\.\d+$/);
  assert.match(RELEASED, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(NOTES.length > 0);
});
test('offline cache name follows the version (so phones pick up each update)', () => {
  assert.match(read('sw.js'), new RegExp(`const CACHE = 'kerb-v${VERSION.replace('.', '\\.')}';`));
  assert.ok(read('sw.js').includes("'src/app/version.js'"));
});
test('changelog starts with this version', () => {
  const top = read('CHANGELOG.md').match(/^## v(\d+\.\d+) — (\S+)/m);
  assert.ok(top, 'no "## vX.Y — date" entry');
  assert.equal(top[1], VERSION);
  assert.equal(top[2], RELEASED);
});

test('distances show in metres, then km', async () => {
  const { dist } = await import('../src/core/units.js');
  assert.equal(dist(0), '0 m');
  assert.equal(dist(224), '672 m');
  assert.equal(dist(528), '1.58 km');
  assert.equal(dist(5000), '15.0 km');
  assert.equal(dist(132), '396 m');
});
