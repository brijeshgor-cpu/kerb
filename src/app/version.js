// The app's version, shown in Settings. Bump it with every update (v1.0, v1.1, v1.2, …), and keep sw.js's CACHE
// ('kerb-v' + VERSION) and the top entry of CHANGELOG.md in step: tests/version.test.mjs checks all three.
export const VERSION = '1.2';
export const RELEASED = '2026-12-21';
export const NOTES = [
  'Distances are in metres instead of rows: one hop forward is 3 m, about a road lane.',
  'Statistics, results, unlocks, achievements and share text all use metres (km past 1,000 m).',
];
