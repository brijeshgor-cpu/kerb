// Power-ups: pickups that sit on road cells. Hop onto one to collect it.
//  - Shield: survive the next hit (vehicle, train, tram, aircraft or water). It doesn't stop the kerb catching you.
//  - Slow-mo: traffic, trains, trams, aircraft, lights and rivers run at half speed for a few seconds.
// Placement comes from the run's seed and the row number, so a seed always has the same pickups.
// Not in Daily Crossing (same skill test for everyone) or Precision (a pure puzzle).
import { mix, makeRng } from './rng.js';
import { COLS } from './config.js';

export const PU = {
  shield: { name: 'Shield', text: 'Survives one hit' },
  slow:   { name: 'Slow-mo', text: 'Traffic at half speed' },
};
export const PU_START = 12;      // no pickups in the first rows
export const PU_GAP = 16;        // at least this many rows between pickups
export const PU_CHANCE = 0.1;    // per road row, once the gap has passed
export const SLOW_TIME = 5;      // seconds of slow-mo (game time)
export const SLOW_RATE = 0.5;    // world speed while slowed
export const SLOW_EASE = 0.35;   // seconds to ease in and out
export const GUARD_TIME = 1.5;   // seconds of protection after the shield breaks

export const puEnabled = (modeId) => modeId !== 'daily' && modeId !== 'precision';

// Decide row r's pickup (or null). last = row of the previous pickup.
export function rollPickup(seed, r, R, last) {
  if (!R || R.kind !== 'road' || r < PU_START || r - last < PU_GAP) return null;
  const rng = makeRng(mix(seed, 50000 + r, 0x5017));
  if (rng() >= PU_CHANCE) return null;
  const col = Math.floor(rng() * COLS);
  if (R.block && R.block[col]) return null;
  return { row: r, col, kind: rng() < 0.55 ? 'shield' : 'slow', got: false };
}

// World speed at game time t for a slow-mo that started at `from` and ends at `until` (eases in and out).
export function slowRate(t, from, until) {
  if (!(until > t)) return 1;
  const k = Math.min(1, (t - from) / SLOW_EASE, (until - t) / SLOW_EASE);
  return 1 - (1 - SLOW_RATE) * Math.max(0, k);
}
