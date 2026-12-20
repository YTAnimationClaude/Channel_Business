// tesla-musk-pay-cancelled-twice: the custom thumbnail (CLAUDE.md, "Thumbnails"). The judge (left) behind her Delaware
// bench, the Delaware flag by her side, swings her gavel; Musk (right) clutches at the giant Tesla cheque for $56 billion,
// already torn and taped, tearing again between them. Sides by picture signs: the Delaware flag at the judge, the
// Tesla T on the cheque. No extra text. Not part of the video.
// Render: node tools/render.cjs videos/tesla-musk-pay-cancelled-twice --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { at, rays } from '../../engine/core.js';
import { chanceryRoom, judgeBench, soundBlock, tornCheque, impact } from './props/sets.js';
import { judgeFig } from './scenes/shared.js';
import { musk } from './props/people.js';

export function thumbnail() {
  let s = chanceryRoom({ t: 0.6, floorY: 1320, rail: 820, win: [880, 230], flag: 70 });
  s += at({ x: 540, y: 1000 }, rays(0, 0, 360, 900, 16, '#fff3a0', 0.2, 0.3));
  s += at({ x: 300, y: 900, s: 1.5 }, judgeFig(0.3, { g: 0.05, mood: 'angry', face: 0.45, lookX: 0.8, lookY: 0.35 }));
  s += at({ x: 300, y: 820 }, judgeBench({ w: 600, h: 500 }));
  s += at({ x: 470, y: 1000, s: 0.92, r: -4 }, tornCheque({ pieces: 2, apart: 0.3, tape: 0, glow: 0.4 }));
  s += at({ x: 900, y: 1880, s: 1.55 }, musk({ face: -0.5, lookX: -0.8, lookY: -0.4, mood: 'surprised', mouth: 'gasp', sweat: 1, armL: [-150, -420], armR: 'head' }));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, scenes: [{ id: 'thumb', from: 0, captions: false, render: () => thumbnail() }] });
