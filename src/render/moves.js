// Each character's own way of moving. Looks only: every character keeps the same hop time, path and hitbox, so
// none has an advantage. pose() turns the hop's progress into a height, squash, tilt and fade for the renderer.
export const MOVES = {
  fox:        'Spring hop',
  pedestrian: 'Brisk stroll',
  cat:        'Low pounce',
  frog:       'Big leap',
  rabbit:     'Double bounce',
  duck:       'Waddle',
  penguin:    'Shuffle',
  raccoon:    'Sneak',
  panda:      'Roly-poly',
  robot:      'Servo step',
  astronaut:  'Low gravity',
  alien:      'Hover',
};
const TAU = Math.PI * 2;
// st: { hop, k (0–1 through the hop), since (s since landing), now (ms), side (-1 left, 1 right, 0 up/down), motion }
// Returns y (lift, in tiles), sq (1 none, <1 squashed, >1 stretched), rot (radians), pivot ('feet' or 'mid'),
// alpha (0–1), shadow (shadow size factor).
export function pose(id, st) {
  const { hop, k, since, now, side, motion } = st;
  const a = hop ? Math.sin(Math.PI * k) : 0;
  const o = { y: 0.36 * a, sq: 1, rot: 0, pivot: 'feet', alpha: 1, shadow: 1 - 0.3 * a };
  if (!motion) return o;
  const land = (deep, rebound) => (since < 0.06 ? deep : since < 0.14 ? rebound : 1);
  const breathe = (amp, ms) => 1 + Math.sin(now / ms) * amp;
  const lean = side || 1;
  switch (id) {
    case 'pedestrian': // two quick steps per hop, swaying side to side
      o.y = hop ? 0.13 * Math.abs(Math.sin(TAU * k)) : 0;
      o.rot = hop ? 0.12 * Math.sin(TAU * k) : Math.sin(now / 700) * 0.02;
      o.sq = hop ? 1 : breathe(0.015, 300);
      break;
    case 'cat': // deep crouch, then a long, low, flat pounce and a soft landing
      o.y = 0.2 * a;
      o.sq = hop ? (k < 0.22 ? 0.66 : 0.86) : since < 0.08 ? 0.92 : breathe(0.02, 420);
      o.rot = hop ? 0.1 * lean * a : 0;
      break;
    case 'frog': // springy crouch, a big high leap fully stretched, a splat landing
      o.y = 0.62 * a;
      o.sq = hop ? (k < 0.2 ? 0.62 : 1 + 0.32 * a) : since < 0.08 ? 0.6 : since < 0.18 ? 1.12 : breathe(0.04, 180);
      o.shadow = 1 - 0.45 * a;
      break;
    case 'rabbit': // two quick bounces in one hop, ears-first stretch, twitchy at rest
      o.y = hop ? 0.36 * Math.abs(Math.sin(TAU * k)) : 0;
      o.sq = hop ? 1 + 0.22 * Math.abs(Math.sin(TAU * k)) : land(0.8, 1.06) * (1 + (Math.sin(now / 90) > 0.93 ? 0.05 : 0));
      break;
    case 'duck': // low waddle, rocking side to side
      o.y = 0.16 * a;
      o.rot = hop ? 0.24 * Math.sin(TAU * k) : Math.sin(now / 320) * 0.07;
      o.sq = hop ? 0.95 : land(0.85, 1);
      break;
    case 'penguin': // barely leaves the ground, rocks hard three times
      o.y = 0.08 * a;
      o.rot = hop ? 0.3 * Math.sin(3 * Math.PI * k) : Math.sin(now / 520) * 0.05;
      o.sq = hop ? 0.97 : land(0.9, 1.02);
      o.shadow = 1;
      break;
    case 'raccoon': // low and quick, leaning into the move, glancing about at rest
      o.y = 0.12 * a;
      o.sq = hop ? 0.88 : land(0.86, 1.03);
      o.rot = hop ? 0.26 * lean * a : (Math.sin(now / 900) > 0.6 ? 0.06 : Math.sin(now / 900) < -0.6 ? -0.06 : 0);
      break;
    case 'panda': // a full forward roll on every hop and a heavy, wobbly landing
      o.y = 0.22 * a;
      o.rot = hop ? TAU * k * lean : 0;
      o.pivot = 'mid';
      o.sq = hop ? 1 : since < 0.08 ? 0.66 : since < 0.2 ? 1 + 0.08 * Math.sin(since * 60) : breathe(0.03, 500);
      break;
    case 'robot': { // stiff, stepped motion: no squash, lifts in clicks, a servo twitch at rest
      o.y = 0.3 * Math.round(a * 4) / 4;
      o.sq = 1;
      const tw = Math.floor(now / 1400) % 3 === 0 && now % 1400 < 90;
      o.rot = tw ? 0.05 : 0;
      break;
    }
    case 'astronaut': // floaty arc that hangs at the top, a slow spin, a gentle touch-down
      o.y = 0.56 * Math.pow(a, 0.55);
      o.rot = hop ? 0.18 * lean * Math.sin(Math.PI * k) : 0;
      o.sq = hop ? 1.05 : since < 0.12 ? 0.94 : 1;
      o.y += hop ? 0 : 0.04 * Math.max(0, Math.sin(now / 600));
      o.shadow = 1 - 0.5 * Math.pow(a, 0.55);
      break;
    case 'alien': { // always floating; stretches and flickers mid-hop as if blinking across
      const hover = 0.2 + 0.05 * Math.sin(now / 240);
      o.y = hover + 0.18 * a;
      o.sq = hop ? 1 + 0.3 * a : 1;
      o.alpha = hop ? 1 - 0.6 * Math.max(0, Math.sin(Math.PI * Math.min(1, k * 1.25))) : 1;
      o.shadow = 0.75 - 0.2 * a;
      break;
    }
    default: // fox: crouch, stretch in the air, a flick of a tilt, squash and rebound on landing, breathing at rest
      o.sq = hop ? (k < 0.15 ? 0.82 : 1 + 0.2 * a) : since < 0.06 ? 0.74 : since < 0.14 ? 1.08 : breathe(0.025, 260);
      o.rot = hop ? 0.08 * Math.sin(TAU * k) : 0;
  }
  return o;
}
