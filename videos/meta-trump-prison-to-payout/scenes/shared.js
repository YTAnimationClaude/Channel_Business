// The poster picture shared by the first shot and the last (loop): Trump's gilded Mar-a-Lago room. Trump (left) holds
// his big book open over his head, its left page the Oval Office photo of the two of them, the right page his caption;
// Zuckerberg (right, the Meta laptop under his arm) eyes it. On "prison" an iron cell door drops in front of him.
import { W, H, C, INK, at, cam, lerp, clamp, rect, circle, ellipse, line, path, ramp, ease } from '../../../engine/core.js';
import { idle } from '../../../engine/character.js';
import { goldRoom, bigBook, pageLines, cellBars, GOLD } from '../props/sets.js';
import { metaMark } from '../props/logos.js';
import { trump } from '../props/trump.js';
import { zuckerberg } from '../props/people.js';

export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// A small laptop, lid closed, the Meta mark on it. Origin = centre.
export function metaLaptop(w = 230) {
  return rect(-w / 2, -w * 0.33, w, w * 0.66, { fill: '#c7cbd2', sw: 6, r: 14 }) + rect(-w / 2 + 6, w * 0.25, w - 12, 14, { fill: '#9aa0aa', stroke: 'none', r: 6 }) + metaMark(w * 0.26);
}
// The photo in the book: Trump and Zuckerberg in the Oval Office (2019), gold curtains, flag. pw x ph, origin centre.
export function ovalPhoto(pw = 250, ph = 190, t = 0) {
  const [x0, y0] = [-pw / 2, -ph / 2];
  let s = rect(x0, y0, pw, ph, { fill: '#f1ead6', stroke: 'none' });
  s += rect(x0, y0, pw * 0.22, ph, { fill: '#e0b44c', stroke: 'none' }) + rect(x0 + pw * 0.78, y0, pw * 0.22, ph, { fill: '#e0b44c', stroke: 'none' });
  s += rect(x0 + pw * 0.3, y0 + 14, pw * 0.4, ph * 0.5, { fill: '#cfe5f2', sw: 3 });
  s += rect(x0, y0 + ph * 0.78, pw, ph * 0.22, { fill: '#2c3a6a', stroke: 'none' });
  s += at({ x: -pw * 0.2, y: ph / 2 + 30, s: 0.27 }, trump({ ...idle(t, 3), face: 0.35, mood: 'happy', mouth: 'smile', shadow: false }));
  s += at({ x: pw * 0.2, y: ph / 2 + 30, s: 0.27 }, zuckerberg({ ...idle(t, 5), face: -0.35, mood: 'happy', mouth: 'smile', shadow: false }));
  return s + rect(x0, y0, pw, ph, { sw: 5 });
}
export const BOOK = { x: 430, y: 820, w: 600, h: 400 };
// st: { t, drop (0..1 bars), hit (0..1 impact), zMood, zMouth, tMood, tMouth, lines (0..1 caption written), glow, sweat }
export function poster(st = {}) {
  const t = st.t ?? 0;
  let s = goldRoom({ t, wins: [160, 920], chand: 540, floorY: 1250 });
  // Zuckerberg, right, the laptop under his arm
  const zx = 830, zy = 1600, zs = 1.42;
  s += at({ x: zx, y: zy, s: zs }, zuckerberg({ ...idle(t, 2), face: -0.4, lookX: -0.7, lookY: -0.45, mood: st.zMood || 'worried', mouth: st.zMouth, armR: 'down', armL: [-120, -230], sweat: st.sweat || 0,
    holdL: at({ x: -40, y: 80, r: -8 }, metaLaptop(220)) }));
  // the cell door drops in front of him
  const d = clamp(st.drop || 0);
  if (d > 0) {
    const y = lerp(-1000, 470, ease.in(d));
    s += at({ x: zx, y }, cellBars({ w: 400, h: 1000, n: 6 }));
    if (st.hit) s += at({ x: zx, y: 1470 }, path('M-260,0 l-60,-30 M-240,-40 l-40,-60 M260,0 l60,-30 M240,-40 l40,-60', { sw: 8, op: 1 - st.hit }));
  }
  // Trump, left, holding the book up
  const tx = 210, ty = 1600, ts = 1.45;
  const B = BOOK;
  s += at({ x: tx, y: ty, s: ts }, trump({ ...idle(t, 1), face: 0.45, lookX: 0.5, lookY: -0.2, mood: st.tMood || 'smug', mouth: st.tMouth, armL: 'down', armR: [160, -540] }));
  const pl = ovalPhoto(240, 186, t) + pageLines(270, 360, { n: 2, y0: 120, seed: 4, p: 1 });
  const pr = pageLines(270, 360, { n: 7, y0: -120, seed: 2, p: st.lines ?? 1 }) + (st.glow ? `<rect x="-130" y="-140" width="260" height="250" rx="20" fill="#fff2b0" opacity="${0.5 * st.glow}"/>` : '');
  s += at({ x: B.x, y: B.y, r: -3 }, bigBook({ w: B.w, h: B.h, pageL: pl, pageR: pr }));
  return s;
}
export const POSTER_CAM = { zoom: 1.03, fx: 540, fy: 930 };
