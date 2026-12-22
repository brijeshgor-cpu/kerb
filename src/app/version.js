// The app's version, shown in Settings. Bump it with every update (v1.0, v1.1, v1.2, …), and keep sw.js's CACHE
// ('kerb-v' + VERSION) and the top entry of CHANGELOG.md in step: tests/version.test.mjs checks all three.
export const VERSION = '1.5';
export const RELEASED = '2026-12-22';
export const NOTES = [
  'Offline: Kerb now clears only its own older offline copies when it updates.',
  'Other BG Studios games on the same site keep working offline. Saves and scores are untouched.',
];
