// Small props and staging helpers for "spacex-fourth-launch".
import { W, H, C, INK, at, cam, path, rect, circle, ellipse, line, flat, text, textBlock, lerp, clamp, ease, pop, rnd } from '../../../engine/core.js';

// camera that zooms about the frame point (fx, fy) without moving it; dx/dy pan
export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// the orbit line: a dashed arc (centre cx, cy, radius r), drawn from angle a0 to a1 (radians, 0 = right) with progress p
export function orbitArc(cx, cy, r, a0, a1, { p = 1, color = '#fff2b0', sw = 9, dash = '4 26', op = 1 } = {}) {
  if (p <= 0) return '';
  const a = lerp(a0, a1, clamp(p)), x0 = cx + Math.cos(a0) * r, y0 = cy + Math.sin(a0) * r, x1 = cx + Math.cos(a) * r, y1 = cy + Math.sin(a) * r;
  const large = Math.abs(a - a0) > Math.PI ? 1 : 0, sweep = a > a0 ? 1 : 0;
  const d = `M${x0},${y0} A${r},${r} 0 ${large} ${sweep} ${x1},${y1}`;
  return path(d, { stroke: INK, sw: sw + 8, op: 0.35 * op }) + path(d, { stroke: color, sw, dash, op });
}

// a hand-drawn red cross (failure mark), centre 0,0; p 0..1 draws the two strokes
export function redX(size = 120, p = 1, { color = C.red, sw = 26 } = {}) {
  if (p <= 0) return '';
  const a = clamp(p * 2), b = clamp(p * 2 - 1), h = size / 2;
  let s = '';
  s += path(`M${-h},${-h} L${lerp(-h, h, a)},${lerp(-h, h, a)}`, { stroke: INK, sw: sw + 12 }) + path(`M${-h},${-h} L${lerp(-h, h, a)},${lerp(-h, h, a)}`, { stroke: color, sw });
  if (b > 0) s += path(`M${h},${-h} L${lerp(h, -h, b)},${lerp(-h, h, b)}`, { stroke: INK, sw: sw + 12 }) + path(`M${h},${-h} L${lerp(h, -h, b)},${lerp(-h, h, b)}`, { stroke: color, sw });
  return s;
}

// a big check mark, centre 0,0
export function tick(size = 140, p = 1, { color = '#7be36a', sw = 28 } = {}) {
  if (p <= 0) return '';
  const pts = [[-size * 0.5, 0], [-size * 0.12, size * 0.38], [size * 0.55, -size * 0.45]];
  const k = clamp(p) * 2, d = k < 1 ? `M${pts[0][0]},${pts[0][1]} L${lerp(pts[0][0], pts[1][0], k)},${lerp(pts[0][1], pts[1][1], k)}` : `M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]} L${lerp(pts[1][0], pts[2][0], k - 1)},${lerp(pts[1][1], pts[2][1], k - 1)}`;
  return path(d, { stroke: INK, sw: sw + 12 }) + path(d, { stroke: color, sw });
}

// a space station (simple truss with solar panels and modules), origin centre, ~760 wide
export function station({ t = 0 } = {}) {
  let s = '';
  s += rect(-380, -14, 760, 28, { fill: '#bdb8ae', sw: 6 });
  for (let x = -370; x < 370; x += 40) s += line(x, -14, x + 40, 14, { sw: 3, op: 0.5 });
  for (const x of [-330, -230, 230, 330]) for (const k of [-1, 1]) {
    s += rect(x - 40, k > 0 ? 24 : -184, 80, 160, { fill: '#2c4a78', sw: 6 });
    for (let i = 1; i < 4; i++) s += line(x - 40, (k > 0 ? 24 : -184) + i * 40, x + 40, (k > 0 ? 24 : -184) + i * 40, { stroke: '#6f9ad0', sw: 3 });
    s += line(x, k > 0 ? 14 : -14, x, k > 0 ? 24 : -24, { sw: 5 });
  }
  s += rect(-140, -46, 280, 92, { fill: '#f3efe4', sw: 7, r: 40 }) + rect(-40, -60, 80, 120, { fill: '#e9e4d8', sw: 6, r: 20 });
  s += rect(-130, 46, 70, 80, { fill: '#e9e4d8', sw: 6, r: 14 });
  for (const x of [-100, 0, 100]) s += circle(x, 0, 10, { fill: '#9fd3ee', sw: 4 });
  s += circle(0, -70, 8, { fill: Math.sin(t * 6) > 0 ? '#ff5d4d' : '#6a2a2a', sw: 3 });
  return s;
}

// a contract document (origin centre). lines of fake text; title and amount hand-lettered
export function contractDoc({ w = 520, h = 640, title = 'CONTRACT', amount = '', sub = '', sig = 1, rot = 0, seal = 1 } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 6 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 7, r: 6 });
  s += text(title, 0, -h / 2 + 90, { size: 64, font: 'print', fill: INK });
  s += line(-w / 2 + 50, -h / 2 + 116, w / 2 - 50, -h / 2 + 116, { sw: 4, op: 0.5 });
  if (sub) s += text(sub, 0, -h / 2 + 170, { size: 42, font: 'print', fill: C.grey4 });
  if (amount) s += text(amount, 0, -h / 2 + 290, { size: Math.min(104, (w - 60) / (amount.length * 0.62)), font: 'marker', fill: C.greenDark });
  for (let i = 0; i < 4; i++) s += line(-w / 2 + 60, -h / 2 + 370 + i * 40, w / 2 - 60 - (i === 3 ? 140 : 0), -h / 2 + 370 + i * 40, { sw: 5, op: 0.3 });
  if (sig > 0) { const k = clamp(sig); s += path(`M${-w / 2 + 70},${h / 2 - 80} c30,-50 50,40 80,0 c20,-30 40,30 70,-10 c20,-20 40,20 ${80 * k},0`, { sw: 5, stroke: '#2a3a8a' }); }
  s += line(-w / 2 + 60, h / 2 - 60, 20, h / 2 - 60, { sw: 4, op: 0.5 });
  if (seal > 0) s += at({ x: w / 2 - 110, y: h / 2 - 100, s: seal }, circle(0, 0, 60, { fill: C.red, sw: 6 }) + circle(0, 0, 42, { stroke: '#fbf8f0', sw: 4 }) + path('M-30,50 L-40,110 L-10,90 L0,116 L10,60', { fill: C.red, sw: 5 }));
  return at({ r: rot }, s);
}

// a big marker word with outline popping in
export const bigWord = (str, x, y, k, o = {}) => (k > 0 ? at({ x, y, s: k, r: o.rot || 0 }, text(str, 0, 0, { size: o.size || 150, font: 'marker', fill: o.fill || '#fff', outline: INK, ow: o.ow || 20 })) : '');

// sweat drops around a head (head centre hx, hy in frame px; s = character scale)
export const sweatDrops = (hx, hy, s, t, n = 2) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? -1 : 1, ph = (t * 0.9 + i * 0.37) % 1;
    out += at({ x: hx + side * (90 + i * 6) * s, y: hy + (-70 + i * 26 + ph * 50) * s, s: s * 0.95 }, path('M0,-14 q-12,20 0,28 q12,-8 0,-28 Z', { fill: '#9fd3ee', sw: 4 }));
  }
  return out;
};

// motion lines (vertical, below a rising object): x centre, y top, k strength
export const riseLines = (x, y, k = 1, n = 4, len = 160) => {
  let s = '';
  for (let i = 0; i < n; i++) s += line(x - 90 + i * 60, y + (i % 2) * 40, x - 90 + i * 60, y + (i % 2) * 40 + len * k, { sw: 7, op: 0.55 * k });
  return s;
};

// a pocket-size empty-wallet / piggy bank (origin: feet centre); crack 0..1
export function piggy({ w = 300, color = '#e88fa0', coins = 0, crack = 0 } = {}) {
  const h = w * 0.62;
  let s = ellipse(0, -h * 0.55, w / 2, h / 2, { fill: color, sw: 7 });
  s += flat(`M${w * 0.1},${-h * 1.0} A${w / 2},${h / 2} 0 0 1 ${w * 0.1},${-h * 0.1} A${w * 0.4},${h / 2} 0 0 0 ${w * 0.1},${-h * 1.0} Z`, 'rgba(0,0,0,0.12)');
  for (const x of [-w * 0.28, -w * 0.1, w * 0.12, w * 0.28]) s += rect(x - 14, -h * 0.16, 28, h * 0.18, { fill: color, sw: 6, r: 6 });
  s += ellipse(w * 0.5, -h * 0.6, 30, 36, { fill: '#f0a6b4', sw: 6 }) + circle(w * 0.5 - 8, -h * 0.62, 5, { fill: INK, stroke: 'none' }) + circle(w * 0.5 + 8, -h * 0.62, 5, { fill: INK, stroke: 'none' });
  s += circle(w * 0.26, -h * 0.78, 8, { fill: INK, stroke: 'none' }) + path(`M${w * 0.1},${-h * 1.02} l20,-40 l26,34`, { fill: color, sw: 6 });
  s += rect(-60, -h * 1.06, 120, 16, { fill: '#a85a6a', sw: 5, r: 8 }) + path(`M${-w / 2},${-h * 0.6} q-40,-10 -30,-40`, { sw: 6 });
  if (crack > 0) s += path(`M-20,${-h * 1.04} l20,${40 * crack} l-16,${30 * crack} l24,${40 * crack}`, { sw: 6 });
  return s;
}
