import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/core/game.js';
import { DIR } from '../src/core/config.js';
import { slowRate, SLOW_TIME, PU_GAP } from '../src/core/powerups.js';
import { customGame, safe, road, river, runUntil, car } from './helpers.mjs';

const scan = (g, upTo) => { g.world.ensure(upTo + 5); g.placePickups(upTo); return [...g.pu.list.values()]; };

test('pickups: deterministic per seed, on roads only, spaced out', () => {
  const a = scan(new Game({ seed: 99 }), 600), b = scan(new Game({ seed: 99 }), 600);
  assert.deepEqual(a.map((p) => [p.row, p.col, p.kind]), b.map((p) => [p.row, p.col, p.kind]));
  assert.ok(a.length >= 10, `only ${a.length} pickups in 600 rows`);
  const g = new Game({ seed: 99 });
  for (const p of scan(g, 600)) assert.equal(g.world.get(p.row).kind, 'road');
  for (let i = 1; i < a.length; i++) assert.ok(a[i].row - a[i - 1].row >= PU_GAP);
  assert.ok(a.some((p) => p.kind === 'shield') && a.some((p) => p.kind === 'slow'));
});

test('pickups: none in Daily Crossing or Precision', () => {
  for (const mode of ['daily', 'precision']) assert.equal(scan(new Game({ seed: 99, mode, dailyKey: '2026-12-21' }), 600).length, 0);
  for (const mode of ['classic', 'rush', 'night', 'zen']) assert.ok(scan(new Game({ seed: 99, mode }), 600).length > 0, mode);
});

// Row 1 is a road with a car that sweeps through column 4; a shield pickup waits on (1, col 4).
const shieldGame = () => {
  const g = customGame([safe(0), road(1, { dir: 1, speed: 3, L: 30, objs: [car(4)] }), safe(2)], { powerups: true });
  g.pu.list.set(1, { row: 1, col: 4, kind: 'shield', got: false });
  return g;
};

test('shield: collected on landing, takes one hit, then protects briefly', () => {
  const g = shieldGame();
  g.input(DIR.UP); runUntil(g, 0.2);
  assert.equal(g.pu.shield, true);
  const ev = g.drain();
  assert.ok(ev.some((e) => e.type === 'powerup' && e.kind === 'shield'));
  g.drain();
  while (g.t < 12 && g.pu.shield && g.state !== 'dead') g.step(); // wait for the car to come round and hit
  assert.notEqual(g.state, 'dead');
  assert.ok(g.p.ghost > 1, 'protected right after the hit');
  g.input(DIR.UP); runUntil(g, g.t + 0.3);
  assert.equal(g.state, 'play');
  assert.equal(g.pu.shield, false);
  assert.equal(g.pu.used, 1);
  assert.ok(g.drain().some((e) => e.type === 'shieldUsed'));
});

test('shield: in water it puts you back on the last safe ground', () => {
  const g = customGame([safe(0), river(1, { dir: 1, speed: 1, L: 30, objs: [] }), safe(2)], { powerups: true });
  g.pu.shield = true;
  g.input(DIR.UP); runUntil(g, 0.3);
  assert.notEqual(g.state, 'dead');
  assert.equal(g.p.row, 0);
  assert.equal(g.pu.shield, false);
});

test('no shield: the same hit ends the run', () => {
  const g = shieldGame(); g.pu.list.clear();
  g.input(DIR.UP); runUntil(g, 12);
  assert.equal(g.state, 'dead');
});

test('slow-mo: the world clock runs at about half speed, then recovers', () => {
  const g = customGame([safe(0), road(1, { dir: 1, speed: 3, L: 30, objs: [] }), safe(2)], { powerups: true });
  g.pu.list.set(1, { row: 1, col: 4, kind: 'slow', got: false });
  g.input(DIR.UP); runUntil(g, 0.2);
  const t1 = g.t, w1 = g.wt;
  runUntil(g, t1 + 3);
  const r = (g.wt - w1) / (g.t - t1);
  assert.ok(r > 0.45 && r < 0.6, `rate ${r}`);
  runUntil(g, t1 + SLOW_TIME + 1);
  assert.equal(g.rate, 1);
  assert.ok(g.drain().some((e) => e.type === 'slowEnd'));
});

test('slow-mo: easing has no jumps, and a second pickup extends it', () => {
  let prev = 1;
  for (let t = 0; t <= SLOW_TIME; t += 0.01) { const r = slowRate(t, 0, SLOW_TIME); assert.ok(Math.abs(r - prev) < 0.02); prev = r; }
  const g = customGame([safe(0), road(1, { dir: 1, speed: 3, L: 30, objs: [] }), safe(2), road(3, { dir: 1, speed: 3, L: 30, objs: [] }), safe(4)], { powerups: true });
  g.pu.list.set(1, { row: 1, col: 4, kind: 'slow', got: false }); g.pu.list.set(3, { row: 3, col: 4, kind: 'slow', got: false });
  g.input(DIR.UP); runUntil(g, 2); const from = g.pu.slowFrom;
  g.input(DIR.UP); g.input(DIR.UP); runUntil(g, 2.5);
  assert.equal(g.pu.slowFrom, from, 'stays slowed, no restart of the ease-in');
  assert.ok(g.pu.slowUntil > 2 + SLOW_TIME - 0.1);
  assert.ok(g.rate < 0.55);
});
