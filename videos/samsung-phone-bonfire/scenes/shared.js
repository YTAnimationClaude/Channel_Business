// The poster picture shared by the first shot (hook) and the last (loop), so the last frame equals the first:
// the mountain of phones blazing in the Gumi factory yard, smoke rising, headbanded workers watching from the front.
import { W, H, C, at, cam, rect, flat, clamp } from '../../../engine/core.js';
import { factoryYard } from '../props/sets.js';
import { phonePile, pileTop, fire, fireGlow, smoke } from '../props/phones.js';
import { backWorker } from '../props/lee.js';
import { JACKET } from '../cast.js';

export const BANNER = '품질은 나의 인격이요, 자존심!';
export const PILE = { x: 540, y: 1190, w: 1060, h: 560 };

// clock = seconds (flames, smoke); k = fire size 0..1; zoom = camera; crowd = foreground workers on/off
export function poster({ clock = 0, k = 1, zoom = 1, fy = 900, crowd = true, cheer = 0 } = {}) {
  const { x, y, w, h } = PILE;
  let s = factoryYard({ t: clock, floorY: 1120, dusk: 0.75 * k, banner: BANNER, bannerSize: 54 });
  s += at({ x: x + 60, y: y - h * 0.9 }, smoke(clock, { k: clamp((k - 0.35) * 1.8), r: 95, rise: 1000, drift: 220 }));
  s += at({ x, y }, fireGlow(w * 0.9, h * 1.4, k), phonePile({ w, h, seed: 3, burn: 0.2 * k, smash: 0.5, scale: 1.7, density: 0.42 }),
    fire(clock, { w: w * 0.78, h: h * 1.05, k, seed: 4, base: (px) => pileTop(px, w, h) * 0.8 }));
  // warm light over the whole yard
  s += rect(-300, -300, W + 600, H + 600, { fill: '#ff9a3c', stroke: 'none', op: 0.08 * k });
  if (crowd) {
    const row = (y0, xs, sc, seed) => xs.map((x0, i) => at({ x: x0, y: y0, s: sc }, backWorker({ jacket: JACKET, hair: (i + seed) % 3 === 1 ? 'bob' : 'short',
      sway: Math.sin(clock * 1.3 + i * 1.7 + seed) * 2, bob: Math.sin(clock * 2.1 + i) * 2, armUp: 0 }))).join('');
    s += row(1960, [20, 250, 480, 710, 940, 1150], 1.15, 0);
  }
  return cam({ zoom, fx: 540, fy }, s);
}
