// gta6-delayed-twice: the custom thumbnail (a composed picture, not the poster frame). The fan who waited (left,
// bearded, a cobweb on his shoulder) reaches for the glowing GTA VI box; a Rockstar developer (right, the Rockstar
// logo on his shirt) holds it up out of reach. Outside the games store at night, a spotlight on the box.
// No text besides the product's name on the box.
// Render: node tools/render.cjs videos/gta6-delayed-twice --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, zoomAt } from '../../engine/core.js';
import { sparkle, spotBeam } from '../../engine/props/stagecraft.js';
import { storefront, gameBox, cobweb, rockstarLogo } from './props/sets.js';
import { fan, dev } from './cast.js';

export function thumbnail() {
  let bgS = zoomAt({ zoom: 1.25, fx: 540, fy: 560 }, storefront({ t: 0, window: '' }));
  let s = bgS + rect(-100, -100, W + 200, H + 200, { fill: '#120a1a', stroke: 'none', op: 0.35 });
  s += at({ x: 560, y: -80 }, spotBeam({ len: 900, w0: 90, w1: 560, op: 0.35 }));
  const bx = 560, by = 620, S = 1.55, Y = 1800;
  // the fan, left, reaching up
  s += at({ x: 250, y: Y, s: S }, fan({ face: 0.55, lookX: 0.9, lookY: -1, mood: 'worried', mouth: 'o', legs: false, lean: 8, armL: 'down', armR: [(bx - 150 - 250) / S, (by + 210 - Y) / S] }));
  s += at({ x: 250 - 115 * S, y: Y - 300 * S }, cobweb(1, 150));
  // the developer, right, holding the box up out of reach
  s += at({ x: 860, y: Y, s: S }, dev({ face: -0.5, lookX: -0.8, lookY: -0.6, mood: 'smug', mouth: 'smirk', legs: false, lean: -5, armR: 'down', armL: [(bx + 175 - 860) / S, (by + 160 - Y) / S] }));
  s += at({ x: 860 + 30 * S, y: Y - 190 * S }, rockstarLogo({ w: 64 }));
  s += at({ x: bx, y: by, r: 4 }, gameBox({ w: 380, ver: 'VI', glint: 0.45 }));
  for (const [x, y, r] of [[330, 480, 34], [820, 430, 28], [600, 300, 22], [380, 860, 20]]) s += at({ x, y }, sparkle(r));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
