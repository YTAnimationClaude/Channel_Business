// The DGX-1 and the things around it, hand-drawn for "nvidia-dgx1-openai". Our own simplified drawing of the machine:
// a black 3U chassis whose front is a champagne-gold metal-foam panel, seen a little from above and from the left.
// Every prop is drawn around the local origin named in its comment; place with at({x, y, s}, prop()).
import { C, INK, path, rect, circle, ellipse, line, poly, text, flat, at, rnd, clamp, lerp, clipPathD } from '../../../engine/core.js';
import { nvidiaEye } from './logos.js';

export const GOLD = '#d2b263', GOLD_DK = '#a8873e', GOLD_LT = '#efdca0';
const pts = a => a.map(p => p.map(v => Math.round(v * 10) / 10).join(',')).join(' ');

// The machine. Origin = bottom centre of the front face. w = width of the front face (height is w * 0.3).
// d = how far the top recedes (depth shown), sign = 0..1 how much of the inscription is written on the lid,
// glow = 0..1 the green status light, lines = the inscription lines (only drawn when sign > 0).
export function dgx1(w = 600, { d = 0.34, sign = 0, glow = 0.6, lines = [], seed = 3, ink = '#1b2a6b', size: fsize = 0 } = {}) {
  const h = w * 0.3, dx = w * 0.16, dy = -w * d * 0.55;      // top face offset (up and to the right)
  const x0 = -w / 2, x1 = w / 2, yT = -h;
  let s = '';
  // soft ground shadow
  s += ellipse(dx * 0.4, 6, w * 0.62, 22, { fill: 'rgba(20,18,28,0.22)', stroke: 'none' });
  // right side (black)
  s += poly([[x1, 0], [x1 + dx, dy], [x1 + dx, yT + dy], [x1, yT]], { fill: '#24232b' });
  for (let i = 1; i < 4; i++) s += line(x1 + dx * 0.15, yT + h * i / 4 + dy * 0.15, x1 + dx * 0.85, yT + h * i / 4 + dy * 0.85, { sw: 3, stroke: '#3a3942' });
  // top lid (dark grey metal), where Jensen writes
  const lid = [[x0, yT], [x1, yT], [x1 + dx, yT + dy], [x0 + dx, yT + dy]];
  s += poly(lid, { fill: '#3d3c46' });
  s += path(`M${x0 + 30},${yT - 6} L${x1 - 30},${yT - 6}`, { stroke: 'rgba(255,255,255,0.12)', sw: 6 });
  if (sign > 0 && lines.length) {
    // the inscription, written line by line in silver-white marker, slanted along the lid
    const total = lines.join('').length, shown = Math.floor(total * clamp(sign));
    let used = 0, out = '';
    const lh = Math.abs(dy) / (lines.length + 0.8), size = fsize || Math.min(lh * 0.95, w * 0.06);
    lines.forEach((ln, i) => {
      const k = clamp(shown - used, 0, ln.length); used += ln.length;
      if (k <= 0) return;
      const f = 1 - (i + 0.75) / (lines.length + 0.3);      // first line on the far side of the lid
      const fy = yT + dy * f + size * 0.35, fx = x0 + dx * f + w * 0.08;
      out += text(ln.slice(0, k), fx, fy, { size, font: 'hand', weight: 700, fill: '#f4f1ea', anchor: 'start', ls: 0.5 });
    });
    s += out;
  }
  // front face: black frame with the gold foam panel
  s += rect(x0, yT, w, h, { fill: '#1f1e26' });
  const px = x0 + w * 0.035, py = yT + h * 0.12, pw = w * 0.93, ph = h * 0.76;
  const [cd, cid] = clipPathD(`M${px},${py} h${pw} v${ph} h${-pw} Z`);
  let foam = rect(px, py, pw, ph, { fill: GOLD, stroke: 'none' });
  // metal foam: irregular dark cells with light rims
  const cols = 26, rows = 7;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, cx = px + (c + 0.5 + (r % 2) * 0.5 + (rnd(seed + i) - 0.5) * 0.5) * pw / cols, cy = py + (r + 0.5 + (rnd(seed + i * 1.7) - 0.5) * 0.4) * ph / rows;
    const rx = pw / cols * (0.28 + rnd(seed + i * 2.3) * 0.16), ry = ph / rows * (0.26 + rnd(seed + i * 3.1) * 0.14);
    foam += ellipse(cx, cy + ry * 0.25, rx, ry, { fill: GOLD_LT, stroke: 'none', op: 0.7 }) + ellipse(cx, cy, rx, ry, { fill: GOLD_DK, stroke: 'none' });
  }
  foam += flat(`M${px},${py} h${pw} v${ph * 0.32} C${px + pw * 0.6},${py + ph * 0.2} ${px + pw * 0.3},${py + ph * 0.42} ${px},${py + ph * 0.36} Z`, 'rgba(255,255,255,0.16)');
  s += cd + at({ clip: cid }, foam);
  s += rect(px, py, pw, ph, { sw: 4, stroke: '#14131a' });
  // the badge strip on the left of the front (Nvidia eye) and the status light on the right
  s += rect(x0 + w * 0.02, yT + h * 0.36, w * 0.13, h * 0.3, { fill: '#1f1e26', sw: 3, r: 6 });
  s += at({ x: x0 + w * 0.085, y: yT + h * 0.51 }, nvidiaEye(h * 0.18, { outline: false }));
  if (glow > 0) s += circle(x1 - w * 0.06, yT + h * 0.5, w * 0.03, { fill: 'rgba(118,185,0,0.35)', stroke: 'none', op: glow }) + circle(x1 - w * 0.06, yT + h * 0.5, w * 0.012, { fill: '#b8ff4a', sw: 2, op: 0.4 + glow * 0.6 });
  // feet
  s += rect(x0 + 20, 0, 40, 10, { fill: '#14131a', sw: 3 }) + rect(x1 - 60, 0, 40, 10, { fill: '#14131a', sw: 3 });
  return s;
}

// A paper price tag on a string, hanging from its hole. Origin = the hole. rot in degrees.
export function priceTag(label = '$129,000', { w = 340, h = 130, rot = -8, size = 56, string = 120, fill = '#fffdf6' } = {}) {
  let s = path(`M0,0 C-20,${-string * 0.5} 10,${-string * 0.8} 0,${-string}`, { sw: 4, stroke: '#8a5a3c' });
  s += at({ r: rot }, path(`M0,${-h * 0.08} L${h * 0.42},${-h / 2} L${w},${-h / 2} L${w},${h / 2} L${h * 0.42},${h / 2} Z`, { fill, sw: 6 }) +
    circle(h * 0.22, 0, 12, { fill: '#c9b99a', sw: 4 }) + text(label, (w + h * 0.42) / 2 + 6, size * 0.36, { size, font: 'marker', fill: INK }));
  return s;
}

// A two-wheeled hand truck (dolly). Origin = where the wheels touch the floor. tilt in degrees (back = positive).
// load = svg drawn on the nose plate (its origin at the plate's front centre).
export function handTruck({ h = 520, tilt = 14, load = '' } = {}) {
  const frame = '#c8423a';
  let s = at({ r: -tilt },
    load +
    line(-30, -h, -30, -20, { sw: 14, stroke: INK }) + line(-30, -h, -30, -20, { sw: 7, stroke: frame }) +
    line(-30, -h, -70, -h - 40, { sw: 14, stroke: INK }) + line(-30, -h, -70, -h - 40, { sw: 7, stroke: frame }) +
    line(-30, -h * 0.66, 40, -h * 0.66, { sw: 9, stroke: INK }) + line(-30, -h * 0.33, 40, -h * 0.33, { sw: 9, stroke: INK }) +
    rect(-36, -24, 190, 20, { fill: '#8d8a86', sw: 6 }));
  s += circle(-20, -40, 44, { fill: '#2a2932', sw: 7 }) + circle(-20, -40, 16, { fill: '#8d8a86', sw: 5 });
  return s;
}

// The shipping crate the machine travels in: wood slats with the Nvidia eye stencilled on. Origin = bottom centre.
export function crate({ w = 520, h = 300, open = 0 } = {}) {
  let s = ellipse(0, 6, w * 0.56, 18, { fill: 'rgba(20,18,28,0.22)', stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { fill: '#c99a62' });
  for (let i = 1; i < 4; i++) s += line(-w / 2, -h + h * i / 4, w / 2, -h + h * i / 4, { sw: 4, op: 0.45 });
  s += rect(-w / 2, -h, 46, h, { fill: '#b0844e', sw: 5 }) + rect(w / 2 - 46, -h, 46, h, { fill: '#b0844e', sw: 5 });
  s += at({ x: 0, y: -h / 2 }, nvidiaEye(h * 0.3, { outline: false, green: '#3a5a1a', white: '#c99a62' }));
  return s;
}

// A rolling cart with a push handle on the right. Origin = floor centre. ht = platform height, hh = handle height above
// the platform. load = svg placed on the platform (its origin at the platform's top centre). Grip point for a person on
// the right: (w/2 + 14, -ht - hh).
export function trolley({ w = 460, ht = 96, hh = 374, load = '', color = '#3d6f9e', roll = 0 } = {}) {
  let s = ellipse(0, 4, w * 0.56, 16, { fill: 'rgba(20,18,28,0.22)', stroke: 'none' });
  for (const x of [-w / 2 + 40, w / 2 - 40]) s += line(x, -ht, x, -36, { sw: 16 }) + line(x, -ht, x, -36, { sw: 7, stroke: '#8d8a86' }) + circle(x, -24, 24, { fill: '#2a2932', sw: 6 }) + line(x, -24, x + 16 * Math.cos(roll), -24 + 16 * Math.sin(roll), { sw: 4, stroke: '#8d8a86' });
  if (ht > 200) s += rect(-w / 2 + 20, -ht * 0.32, w - 40, 22, { fill: color, r: 5, sw: 5 });
  s += rect(-w / 2, -ht, w, 30, { fill: color, r: 6 });
  s += line(w / 2 - 14, -ht, w / 2 + 14, -ht - hh, { sw: 16 }) + line(w / 2 - 14, -ht, w / 2 + 14, -ht - hh, { sw: 7, stroke: color });
  s += line(w / 2 + 14, -ht - hh, w / 2 - 34, -ht - hh - 6, { sw: 16 }) + line(w / 2 + 14, -ht - hh, w / 2 - 34, -ht - hh - 6, { sw: 7, stroke: '#2a2932' });
  return s + at({ y: -ht }, load);
}

// A gift bow (two loops and tails). Origin = knot centre.
export function bow({ s = 1, color = '#d9483b' } = {}) {
  return at({ s },
    path('M0,0 C-30,40 -60,70 -54,96 L-34,84 L-20,104 C-20,70 -8,30 0,0 Z', { fill: color, sw: 6 }) + path('M0,0 C30,40 60,70 54,96 L34,84 L20,104 C20,70 8,30 0,0 Z', { fill: color, sw: 6 }) +
    path('M0,0 C-40,-60 -120,-60 -110,-4 C-104,30 -40,20 0,0 Z', { fill: color, sw: 6 }) + path('M0,0 C40,-60 120,-60 110,-4 C104,30 40,20 0,0 Z', { fill: color, sw: 6 }) +
    path('M-20,-14 C-50,-40 -84,-34 -86,-10', { stroke: 'rgba(255,255,255,0.4)', sw: 6 }) + circle(0, 0, 20, { fill: color, sw: 6 }));
}
// A black marker pen. Origin = the tip. rot in degrees.
export function marker({ rot = -30 } = {}) {
  return at({ r: rot }, rect(-8, -120, 16, 96, { fill: '#2a2932', r: 6, sw: 4 }) + rect(-8, -130, 16, 18, { fill: '#c9c6c0', r: 4, sw: 3 }) + path('M-8,-24 L-3,0 L3,0 L8,-24 Z', { fill: '#5b5a60', sw: 3 }));
}

// A folded showroom price card standing on its edge. Origin = bottom centre. rip 0..1 tears it in two from the top.
export function priceCard(label = '$129,000', { w = 330, h = 150, size = 66, rip = 0 } = {}) {
  const half = (side) => {
    const sx = side < 0 ? -w / 2 : 0, ww = w / 2;
    const tear = side < 0 ? `L0,${-h} L-10,${-h * 0.7} L8,${-h * 0.45} L-6,${-h * 0.2} L0,0` : `L0,0 L-6,${-h * 0.2} L8,${-h * 0.45} L-10,${-h * 0.7} L0,${-h}`;
    const d = side < 0 ? `M${-w / 2},0 L${-w / 2},${-h} ${tear} Z` : `M0,${-h} L${w / 2},${-h} L${w / 2},0 ${tear} Z`;
    return path(d, { fill: '#fffdf6', sw: 6 });
  };
  const [cd1, c1] = clipPathD(`M${-w / 2 - 20},20 L${-w / 2 - 20},${-h - 20} L0,${-h - 20} L-10,${-h * 0.7} L8,${-h * 0.45} L-6,${-h * 0.2} L0,20 Z`);
  const [cd2, c2] = clipPathD(`M${w / 2 + 20},20 L${w / 2 + 20},${-h - 20} L0,${-h - 20} L-10,${-h * 0.7} L8,${-h * 0.45} L-6,${-h * 0.2} L0,20 Z`);
  const lbl = text(label, 0, -h / 2 + size * 0.36, { size, font: 'marker', fill: INK });
  if (rip <= 0) return ellipse(0, 4, w * 0.5, 10, { fill: 'rgba(20,18,28,0.25)', stroke: 'none' }) + rect(-w / 2, -h, w, h, { fill: '#fffdf6', sw: 6, r: 4 }) + rect(-w / 2 + 12, -h + 12, w - 24, h - 24, { sw: 3, stroke: C.red, r: 3 }) + lbl;
  const a = rip * 22, dx = rip * 40;
  return at({ x: -dx, r: -a }, half(-1) + cd1 + at({ clip: c1 }, lbl)) + at({ x: dx, r: a }, half(1) + cd2 + at({ clip: c2 }, lbl));
}
