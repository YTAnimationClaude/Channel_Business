// The poster picture shared by the first shot and the last shot (loop): the stock exchange's blue video wall with the
// ANT quote and a rising line; Dario at the left holding up the statement card with its red bottom line; at the right
// Anthropic's money sack, bills raining into it from above.
import { W, H, C, INK, at, cam, rect, line, path, text, lerp, clamp, ease, ramp } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { exchangeWall, quote, moneySack, billRain, RED, LIME } from '../props/sets.js';
import { dario, traders } from '../cast.js';

export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// The statement card Dario holds up: a cream sheet with grey rows and the red bottom line. Origin = centre.
export function lossCard({ w = 420, h = 300, red = 1, pulse = 0, str = '-$80.7B' } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 6, r: 8 });
  for (let i = 0; i < 3; i++) s += rect(-w / 2 + 30, -h / 2 + 30 + i * 30, w * (0.42 - i * 0.06), 12, { fill: '#cfc8b8', stroke: 'none', r: 6 }) + rect(w / 2 - 30 - 80, -h / 2 + 30 + i * 30, 80, 12, { fill: '#bdb6a6', stroke: 'none', r: 6 });
  s += line(-w / 2 + 24, -h / 2 + 128, w / 2 - 24, -h / 2 + 128, { sw: 4 });
  if (red > 0) {
    s += rect(-w / 2 + 14, -h / 2 + 140, w - 28, h - 156, { fill: '#ffd9d2', stroke: 'none', r: 8, op: red });
    s += at({ x: 0, y: h / 2 - 52, s: 1 + pulse * 0.25 }, text(str, 0, 0, { size: 96, font: 'marker', fill: RED, op: red }));
    s += line(-w / 2 + 40, h / 2 - 26, w / 2 - 40, h / 2 - 26, { stroke: RED, sw: 5, op: red }) + line(-w / 2 + 40, h / 2 - 16, w / 2 - 40, h / 2 - 16, { stroke: RED, sw: 5, op: red });
  }
  return s;
}

// st: { clock, pulse (card number pulse 0..1), shake (px), rain (seconds since the bill rain began, or -1), swell (0..1
// extra sack size), chart (0..1 line drawn), flash, worried (0..1) }
export function poster(st = {}) {
  const c = st.clock ?? 0;
  const content = at({ x: 540, y: 630 }, quote({ price: '$83.00', col: LIME, chart: st.chart ?? 1, arrow: 1, t: c }));
  let s = exchangeWall({ t: c, floorY: 1270, content, glow: 1, flash: st.flash || 0 });
  for (const [x, y, r, ph] of [[150, 470, 22, 0], [960, 440, 26, 1.7], [880, 900, 16, 3.1]]) s += at({ x, y, s: 0.7 + 0.3 * Math.sin(c * 5 + ph) }, sparkle(r, {}));
  // the money sack at the right, swelling, with bills falling into it
  const sw = st.swell || 0;
  s += at({ x: 850, y: 1480 }, moneySack({ size: 1.05 + 0.08 * sw, fill: 1 }));
  if ((st.rain ?? -1) >= 0) s += billRain(st.rain, { n: 16, seed: 7, x0: 700, x1: 1000, y0: -100, speed: 900 });
  // Dario at the left holding up the statement card
  const wr = st.worried ?? 1;
  s += at({ x: 220, y: 1590, s: 1.55 }, person(dario, { ...idle(c, 1), face: 0.3, lookX: 0.6, lookY: 0.1, mood: wr > 0.5 ? 'worried' : 'surprised', mouth: 'wavy', sweat: wr > 0.5,
    armL: 'hip', armR: [104, -440] }));
  s += at({ x: 560 + (st.shake || 0), y: 900, r: -4, s: 0.85 }, lossCard({ red: 1, pulse: st.pulse || 0 }));
  return s;
}
