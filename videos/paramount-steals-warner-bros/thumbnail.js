// paramount-steals-warner-bros: the custom thumbnail (a composed picture, not the poster frame). Netflix's boss (left)
// and David Ellison (right) face to face across a table, both pulling at a model of the Warner Bros. water tower
// between them; small table flags show the sides (Netflix N on the left, Paramount mountain on the right); the
// Paramount blimp looms behind. No text. Render: node tools/render.cjs videos/paramount-steals-warner-bros --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, circle, line, path, flat } from '../../engine/core.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { studioLot, waterTower, palm, signingTable } from './props/sets.js';
import { blimp, towerModel } from './props/more.js';
import { netflixN, paramountBanner } from './props/logos.js';
import { netflixBoss, david } from './cast.js';

function tableFlag(kind) {
  // a small desk flag on a pole, origin = foot of the pole
  let s = rect(-26, -12, 52, 14, { fill: '#8d8a86', r: 4, sw: 4 }) + line(0, -12, 0, -250, { sw: 7, stroke: '#d9b25a' }) + line(0, -12, 0, -250, { sw: 2.5 });
  const flagBody = kind === 'netflix'
    ? rect(0, -250, 150, 100, { fill: '#141414', sw: 5 }) + at({ x: 75, y: -200 }, netflixN(72, { sw: 0 }))
    : at({ x: 75, y: -200 }, paramountBanner(150, 100)) + rect(0, -250, 150, 100, { sw: 5 });
  return s + flagBody;
}

export function thumbnail() {
  let s = studioLot({ t: 0, groundY: 1180, sky: '#9fc6dd' });
  s += rect(-100, -100, W + 200, H + 200, { fill: '#1b2148', stroke: 'none', op: 0.18 });
  s += at({ x: 540, y: 470, s: 1.1 }, blimp({ w: 620, t: 0, lights: 0.8 }));
  s += at({ x: 40, y: 1190 }, palm({ h: 520 })) + at({ x: 1050, y: 1190 }, palm({ h: 470, seed: 4 }));
  // the model of the tower between them, the prize
  const mx = 540, my = 1310, ms = 2.1, Y = 250;
  // two players leaning in, each pulling one side of the model
  s += at({ x: 190, y: 1300 + Y, s: 1.75 }, netflixBoss({ face: 0.6, lookX: 1, lookY: -0.2, mood: 'angry', mouth: 'frown', legs: false, lean: 10, armL: 'table', armR: [(mx - 120 - 190) / 1.75, (my - 250 - 1300 - Y) / 1.75], sweat: 0.4 }));
  s += at({ x: 890, y: 1300 + Y, s: 1.75 }, david({ face: -0.6, lookX: -1, lookY: -0.2, mood: 'determined', mouth: 'smirk', legs: false, lean: -10, armR: 'table', armL: [(mx + 120 - 890) / 1.75, (my - 250 - 1300 - Y) / 1.75] }));
  s += at({ x: 540, y: 1170 + Y }, signingTable({ w: 1100, cloth: '#2c4a78' }));
  s += at({ x: mx, y: my, s: ms, r: -4 }, towerModel(1));
  for (const [dx, dy, r] of [[-70, -650, 30], [120, -610, 22], [0, -720, 18]]) s += at({ x: mx + dx, y: my + dy }, sparkle(r));
  s += at({ x: 150, y: 1150 + Y, s: 0.85 }, tableFlag('netflix')) + at({ x: 800, y: 1150 + Y, s: 0.85 }, tableFlag('paramount'));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
