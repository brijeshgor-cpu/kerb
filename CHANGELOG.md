# Changelog

Versions go up by one with every update (v1.0, v1.1, v1.2, …). The number is shown in Settings → About.

## v1.5 — 2026-12-22
- Offline: the game now clears only its own older offline copies when it updates, and reads only from its own copy. It no longer deletes the offline copies of other BG Studios apps on the same site. Saves, scores and settings are untouched.

## v1.4 — 2026-12-21
- Power-ups on road cells (`src/core/powerups.js`). Hop onto one to collect it; vehicles drive over them, so grabbing
  one is a risk.
  - **Shield** (blue): survives the next hit from a vehicle, train, tram or aircraft, or a fall in the river (you go
    back to the last safe ground), then 1.5 s of protection. It doesn't stop the kerb catching you. One at a time.
  - **Slow-mo** (purple clock): the world (traffic, trains, lights, rivers) runs at half speed for 5 s, easing in and
    out; a second one extends it. Your hops, the camera and the score clock stay at full speed. Purple tint, muffled music.
- About one every 16–40 rows on roads, from row 12. Placement comes from the run's seed.
- In Classic, Rush Hour, Night Shift and Zen. Not in Daily Crossing (the same test for everyone) or Precision.
  Runs with power-ups count towards records and achievements as normal.
- HUD chips show a held shield and the slow-mo time left; new pickup, shield and slow-mo sounds.
- Simulation: a separate world clock (`Game.wt`) drives everything that moves; tests cover placement, modes, the
  shield (road and river), slow-mo speed and easing. Bot simulations run without power-ups so they keep measuring
  the generator.

## v1.3 — 2026-12-21
- Every character moves its own way (`src/render/moves.js`): Fox spring hop, Tiny Pedestrian brisk stroll, Cat low
  pounce, Frog big leap, Rabbit double bounce, Duck waddle, Penguin shuffle, Raccoon sneak, Panda roly-poly (a full roll
  each hop), Robot servo step, Astronaut low gravity, Alien hover (floats and flickers mid-hop).
- Looks only: hop time, path and hitbox are identical for all, so no character has an advantage. Reduce motion turns
  the styles off.
- Characters screen: unlocked characters show their move on a loop, with its name.

## v1.2 — 2026-12-21
- Distances are shown in metres instead of rows: one hop forward is 3 m (about the width of a road lane; an
  assumption chosen so the numbers feel real), switching to km from 1,000 m. Statistics, the results screen, the home
  screen, mode cards, unlock and achievement goals and the share text all use it (`src/core/units.js`).
- Saved data is unchanged (still counted in hops), so existing bests and unlocks carry over exactly.

## v1.1 — 2026-12-21
- Bolder logo: chunky rounded letters in the game's car colours (yellow, red, blue, green) with an ink outline and a
  stacked 3D edge, each tilted a little and hopping in turn. The hop stops with Reduce motion.
- The tagline sits on a dark pill so it stays readable over the traffic behind it.

## v1.0 — 2026-12-21
First numbered release: everything below, as one version.
- Fills the whole screen on iPhone; new home-screen icon; soundtrack that builds with your multiplier, new sound
  effects and ambience; cartoon graphics; six modes, six environments, 12 characters, 12 achievements, offline play.
- Settings → About shows the version, its date and what's new.

## Development builds before v1.0
### Build 1.2.2 — 2026-12-21: full screen on iPhone
- iPhone Home Screen app: iOS reported a viewport shorter than the screen, which left a blank strip at the bottom. The
  app is now sized to the full screen height there (`fitScreen()` in `main.js`, re-run on resize and rotation).
- Portrait phones: the 9 playable columns fill the width, without the shaded strips at each side.

### Build 1.2.1 — 2026-12-21: app icon
- New home-screen icon drawn with the game's own sprites: the fox mid-hop over a road with a car coming, ink outlines,
  a near-miss spark. Full bleed (iOS and Android add their own rounded or round mask; the fox sits in the safe zone).
- Sizes: 180 (Apple touch icon), 192, 512 (also maskable), 1024, and a 32-pixel favicon. Rebuild them with
  `node tools/make-icons.cjs` from `tools/icon.html`.

### Build 1.2.0 — 2026-12-21: music and sound
- Original soundtrack, "One Step Further" (112 bpm, C major, 16-bar loop), synthesised live with a look-ahead
  scheduler. It builds with your momentum: bass, plucks, kick and hats at ×1; snare at ×1.5; lead melody at ×2;
  octave-doubled lead and 16th hats at ×3; a sparkle arpeggio at ×4. Menus play a soft pad version; pause and the
  game-over screen muffle it with a filter.
- Mix: compressor on the master, a shared reverb, separate music and effects buses.
- New effects: hops that rise in pitch with the multiplier, landings, logs and lilies, near misses that climb with the
  streak, tier up and down stingers, crossings, milestones, records, unlocks, a railway bell, and distinct sounds for
  each way to lose (splash, bonk, crash, caught by the camera, out of moves), each ending with a comic trombone.
- Ambience: traffic hum, river and rail rumble that follow what's around you.
- Settings: music on by default with its own volume, an Ambient sounds switch. Audio pauses when the tab is hidden.

### Build 1.1.0 — 2026-12-21: cartoon look
- Ink outlines on characters, vehicles and obstacles: shapes are drawn once to an offscreen canvas and outlined by
  stamping a dark silhouette at 12 offsets (`src/render/sprites.js`), cached per sprite and size, so it costs nothing
  per frame. Logs, boats, lily pads, trains and aircraft are stroked directly.
- Characters: big cartoon eyes with pupils that look where you're going, shines and rosy cheeks; stronger squash and
  stretch (crouch, stretch in the air, land squash, rebound) and an idle breathing bob.
- Vehicles redrawn (`src/render/shapes.js`): chunky rounded bodies, wheels, glinting windows, round lamps, a gentle
  engine bob. Brighter vehicle colours.
- Scenery: lollipop trees, flowering bushes, fluffy sheep that bounce, rounder rocks; grass tufts and flowers, kerb
  stones, foam along river banks, bobbing logs and boats, flowering lily pads; slightly brighter grass and water.
- Effects: dust puffs on landing, a comic star burst on a hit, a sinking ripple in water, outlined bouncing score popups.

### Build 1.0.0 — 2026-12-21
First playable release, built in the brief's phase order with each phase tested before the next.

- **Phase 1, core:** geometric characters, grid movement with buffered input, roads and vehicles, safe rows with
  obstacles, swept collisions on a 120 Hz fixed timestep, camera follow and pressure, segment generator, Classic,
  scoring and personal bests, one-tap restart.
- **Phase 2, depth:** railways (trains, freight, underground, trams, runways) with warnings, rivers (logs, boats, lily
  pads), near misses, momentum tiers, traffic lights and junctions, difficulty engine, time-aware validation of every
  segment.
- **Phase 3, replayability:** Daily Crossing (seeded, official vs practice, streaks), Rush Hour, Night Shift,
  Precision, Zen, statistics per mode with trend, share text (Web Share or clipboard).
- **Phase 4, progression:** six environments with their own vehicles and rules, 12 characters unlocked by play,
  12 achievements, weather and time of day.
- **Phase 5, refinement:** 27 automated tests (movement, input, collisions, fast objects, railway warnings, rivers,
  generation of 3,360 segments, difficulty, near misses, momentum, farming, daily determinism, game over, statistics,
  saves, bots), accessibility settings, Web Audio sounds and music, haptics, PWA offline support, slow-device fallback.

Balancing decisions:
- Validation tempo 0.24 s an action with a 0.1-tile safety margin: strict enough that sections are crossable by a
  person, not just a frame-perfect bot.
- Near misses only on new furthest rows, once per row: removes every farming route found in testing.
- Momentum decay starts after 1.6 s still, so planning at a pavement costs little.

## Next
- Human playtests on iPhone and iPad to tune camera creep and gap sizes against the beginner/casual targets.
- Online leaderboard for Daily Crossing.
