// ea-55-billion-buyout: the custom thumbnail (a composed picture, not the poster frame). The Saudi fund's man (left)
// and Jared Kushner (right) face to face, both reaching for the EA controller with its $55B price tag on the
// auction pedestal between them; small table flags show the sides (Saudi flag left, U.S. flag right);
// a spotlight on the prize. No text besides the price tag.
// Render: node tools/render.cjs videos/ea-55-billion-buyout --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect } from '../../engine/core.js';
import { sparkle, spotBeam } from '../../engine/props/stagecraft.js';
import { auctionRoom, controller, priceTag, lotPedestal } from './props/sets.js';
import { tableFlag } from './props/logos.js';
import { kushner, saudi } from './cast.js';

export function thumbnail() {
  let s = auctionRoom({ t: 0, floorY: 1300 });
  s += at({ x: 540, y: 60 }, spotBeam({ len: 700, w0: 80, w1: 520, op: 0.32 }));
  s += at({ x: 540, y: 1500 }, lotPedestal({ w: 330, h: 760 }));
  const cx = 540, cy = 640;
  s += at({ x: cx, y: cy, s: 1.15 }, controller({ w: 360, glow: 0.7 }));
  s += at({ x: 540, y: 700, s: 1.2 }, priceTag('$55B', { swing: 0 }));
  const S = 1.8;
  s += at({ x: 120, y: 1640, s: S }, saudi({ face: 0.6, lookX: 1, lookY: -0.6, mood: 'happy', mouth: 'grin', legs: false, lean: 6, armL: 'down', armR: [(cx - 190 - 120) / S, (cy + 30 - 1640) / S] }));
  s += at({ x: 960, y: 1640, s: S }, kushner({ face: -0.6, lookX: -1, lookY: -0.6, mood: 'determined', mouth: 'smirk', legs: false, lean: -6, armR: 'down', armL: [(cx + 190 - 960) / S, (cy + 30 - 1640) / S] }));
  s += at({ x: 330, y: 1760, s: 1.2 }, tableFlag('saudi', { h: 220, w: 140 })) + at({ x: 750, y: 1760, s: 1.2 }, tableFlag('us', { h: 220, w: 140 }));
  for (const [x, y, r] of [[330, 520, 30], [760, 480, 26], [560, 420, 20]]) s += at({ x, y }, sparkle(r));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
