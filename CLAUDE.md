# Kerb: working notes

Plain HTML/CSS/JS game, no build step. Live on GitHub Pages from `main` (root): https://brijeshgor-cpu.github.io/kerb/

## Versions (owner's rule)
Every update gets a new version, shown in Settings → About. Numbering started at v1.0; each update adds 0.1
(v1.1, v1.2, … v1.9, v1.10). With every update, in the same commit:
1. `src/app/version.js`: bump `VERSION`, set `RELEASED`, replace `NOTES` with what changed (short, plain words).
2. `sw.js`: `CACHE = 'kerb-v' + VERSION` (this also makes installed phones download the update).
3. `CHANGELOG.md`: a new `## vX.Y — date` entry at the top.
`npm test` (tests/version.test.mjs) fails if these disagree. Mention the new version number to the owner.

## Checks
`node --test tests/*.test.mjs`, then load the page in a browser (Playwright) with no console errors.
Icons: edit `tools/icon.html`, run `node tools/make-icons.cjs`.
