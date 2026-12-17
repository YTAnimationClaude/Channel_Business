// Props for "samsung-phone-bonfire": the 1995 bar phone, the pile of rejected devices, fire, smoke, hammers,
// the New Year gift box. Every prop returns an SVG string around the local origin named in its comment;
// place it with at({x, y, s}, prop()). Animated props take a time or 0..1 progress, never a clock.
import { C, INK, path, rect, circle, ellipse, line, poly, text, flat, at, lerp, rnd, clamp, wob } from '../../../engine/core.js';

export const PHONE = { body: '#3b3d47', bodyHi: '#575a66', bodyLo: '#2a2b33', lcd: '#a9c48a', lcdDark: '#7f9a68', key: '#d8d4c8', keyHi: '#f0ece0' };

// ---------------------------------------------------------------------------------------------------------
// A mid-90s bar phone, front view: chunky body, stub antenna on top, small green LCD, 4x3 keypad, earpiece slits.
// Origin = centre of the body. w = body width (height = 2.25 w). broken 0..1 = crack + dead screen;
// lcd = text on the screen; label = name printed above the screen (the product's own name).
export function phone95({ w = 120, broken = 0, lcd = '', label = 'SAMSUNG', color = PHONE.body, glow = 0, antenna = true, sw = 6 } = {}) {
  const h = w * 2.25, x0 = -w / 2, y0 = -h / 2, r = w * 0.2;
  let s = '';
  if (glow > 0) s += `<ellipse cx="0" cy="0" rx="${w * 1.2}" ry="${h * 0.8}" fill="#fff3b0" opacity="${(0.5 * glow).toFixed(2)}" filter="url(#glow)"/>`;
  if (antenna) s += rect(w * 0.16, y0 - w * 0.55, w * 0.16, w * 0.7, { fill: PHONE.bodyLo, r: w * 0.07, sw }) + rect(w * 0.13, y0 - w * 0.66, w * 0.22, w * 0.16, { fill: PHONE.bodyLo, r: w * 0.08, sw: sw * 0.8 });
  s += rect(x0, y0, w, h, { fill: color, r, sw });
  // light edge on the left, shadow on the right
  s += flat(`M${x0 + w * 0.1},${y0 + r} V${-y0 - r}`, 'none') + path(`M${x0 + w * 0.12},${y0 + r * 1.1} V${-y0 - r * 1.1}`, { stroke: PHONE.bodyHi, sw: w * 0.06, op: 0.8 });
  s += flat(`M${-x0 - w * 0.14},${y0 + r} Q${-x0 - w * 0.03},${y0 + r} ${-x0 - w * 0.03},${y0 + r * 1.6} V${-y0 - r * 1.4} Q${-x0 - w * 0.03},${-y0 - r * 0.6} ${-x0 - w * 0.14},${-y0 - r * 0.4} Z`, 'rgba(0,0,0,0.22)');
  // earpiece
  for (let i = 0; i < 3; i++) s += line(-w * 0.16, y0 + h * 0.06 + i * w * 0.07, w * 0.16, y0 + h * 0.06 + i * w * 0.07, { sw: sw * 0.55, stroke: PHONE.bodyLo });
  // name
  if (label) s += text(label, 0, y0 + h * 0.215, { size: w * 0.15, font: 'print', fill: '#e8e4d8', ls: w * 0.012 });
  // screen
  const sy = y0 + h * 0.25, sh = h * 0.2;
  s += rect(x0 + w * 0.14, sy, w * 0.72, sh, { fill: '#22232a', r: w * 0.06, sw: sw * 0.8 });
  s += rect(x0 + w * 0.2, sy + sh * 0.12, w * 0.6, sh * 0.76, { fill: broken > 0.5 ? '#5d6a52' : PHONE.lcd, r: w * 0.03, sw: sw * 0.5 });
  if (lcd && broken <= 0.5) s += text(lcd, 0, sy + sh * 0.62, { size: w * 0.15, font: 'print', fill: '#2a3a22' });
  // keypad: send/end row + 4x3 keys
  const ky = y0 + h * 0.5, kw = w * 0.2, kh = w * 0.13, gx = w * 0.27, gy = w * 0.21;
  s += rect(-gx - kw / 2, ky, kw, kh, { fill: '#7fb86a', r: kh / 2, sw: sw * 0.6 }) + rect(gx - kw / 2, ky, kw, kh, { fill: '#d9604f', r: kh / 2, sw: sw * 0.6 });
  s += rect(-kw / 2, ky, kw, kh, { fill: PHONE.key, r: kh / 2, sw: sw * 0.6 });
  for (let row = 0; row < 4; row++) for (let col = -1; col <= 1; col++) {
    const kx = col * gx, kyy = ky + gy * (row + 1);
    s += rect(kx - kw / 2, kyy, kw, kh, { fill: PHONE.key, r: kh / 2, sw: sw * 0.6 });
  }
  // mic hole
  s += circle(0, -y0 - h * 0.045, w * 0.025, { fill: INK, stroke: 'none' });
  if (broken > 0) {
    const k = clamp(broken);
    s += path(`M${x0 + w * 0.22},${sy + sh * 0.2} L${-w * 0.02},${sy + sh * 0.55} L${w * 0.1},${sy + sh * 0.35} L${w * 0.32},${sy + sh * 0.9}`, { stroke: '#f4f1e8', sw: sw * 0.55, op: k });
    s += path(`M${-w * 0.02},${sy + sh * 0.55} L${-w * 0.12},${sy + sh * 0.95}`, { stroke: '#f4f1e8', sw: sw * 0.45, op: k });
  }
  return s;
}

// A cordless home phone handset (lighter plastic), origin = centre. For the pile.
export function cordless({ w = 90, color = '#e3ddd0', sw = 6 } = {}) {
  const h = w * 2.6;
  let s = rect(w * 0.15, -h / 2 - w * 0.35, w * 0.14, w * 0.45, { fill: '#77767e', r: 5, sw: sw * 0.8 });
  s += rect(-w / 2, -h / 2, w, h, { fill: color, r: w * 0.3, sw });
  s += rect(-w * 0.32, -h * 0.33, w * 0.64, h * 0.14, { fill: '#8a9a80', r: 6, sw: sw * 0.6 });
  for (let row = 0; row < 4; row++) for (let col = -1; col <= 1; col++) s += circle(col * w * 0.24, -h * 0.08 + row * w * 0.26, w * 0.08, { fill: '#bdb8ae', sw: sw * 0.5 });
  return s;
}

// A desktop fax machine, front-three-quarter, origin = bottom centre.
export function faxMachine({ w = 240, color = '#d8d2c2', sw = 6, paper = true } = {}) {
  const h = w * 0.42;
  let s = '';
  if (paper) s += path(`M${-w * 0.22},${-h - w * 0.02} L${-w * 0.2},${-h - w * 0.3} L${w * 0.2},${-h - w * 0.32} L${w * 0.22},${-h}`, { fill: '#fffdf6', sw: sw * 0.8 });
  s += path(`M${-w / 2},0 L${-w * 0.44},${-h} L${w * 0.44},${-h} L${w / 2},0 Z`, { fill: color, sw });
  s += rect(-w * 0.36, -h * 0.72, w * 0.3, h * 0.26, { fill: '#8a9a80', r: 4, sw: sw * 0.6 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s += rect(w * 0.02 + i * w * 0.09, -h * 0.78 + j * h * 0.3, w * 0.06, h * 0.18, { fill: '#bdb8ae', r: 3, sw: sw * 0.45 });
  s += rect(-w * 0.5, -h * 0.18, w, h * 0.18, { fill: 'rgba(0,0,0,0.15)', stroke: 'none' });
  // handset on the left side
  s += path(`M${-w * 0.56},${-h * 0.2} q${-w * 0.06},${-h * 0.55} ${w * 0.02},${-h * 0.9} l${w * 0.08},0 q${-w * 0.05},${h * 0.4} ${-w * 0.01},${h * 0.9} Z`, { fill: '#bdb8ae', sw: sw * 0.8 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// The mountain of rejected devices: a mound silhouette packed with phones, handsets and fax machines at
// random angles. Origin = bottom centre. w = base width, h = height. burn 0..1 darkens the pile (charred).
// smash 0..1 = more cracked screens. Deterministic from seed.
export function phonePile({ w = 900, h = 520, seed = 3, burn = 0, smash = 0, density = 1, scale = 1 } = {}) {
  const top = (x) => -h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / (w / 2), 2)), 0.75);   // mound height at x
  let s = path(`M${-w / 2 - 20},0 ${Array.from({ length: 41 }, (_, i) => { const x = -w / 2 + (w * i) / 40; return `L${x.toFixed(1)},${(top(x) - 8).toFixed(1)}`; }).join(' ')} L${w / 2 + 20},0 Z`, { fill: '#4a4b55', sw: 7 });
  // items, back rows first (higher up = further back)
  const items = [];
  const count = Math.round((w * h) / 5200 * density);
  for (let i = 0; i < count; i++) {
    const x = (rnd(seed * 17 + i * 3.1) - 0.5) * w * 0.98, t = top(x);
    if (t > -30) continue;
    const y = lerp(t + 40 * scale, -14, Math.pow(rnd(seed * 5 + i * 7.7), 0.8));
    items.push({ x, y, i });
  }
  items.sort((a, b) => a.y - b.y);
  const palette = ['#3b3d47', '#4a4d5a', '#2f3038', '#5a5048', '#3d4a5a', '#6a6a70'];
  for (const it of items) {
    const r = (rnd(seed + it.i * 1.9) - 0.5) * 140, k = rnd(seed * 3 + it.i * 2.3), sc = (0.75 + rnd(it.i * 4.1 + seed) * 0.5) * scale;
    let piece;
    if (k < 0.66) piece = phone95({ w: 54, label: '', broken: rnd(it.i * 9.3 + seed) < 0.25 + smash * 0.6 ? 1 : 0, color: palette[it.i % palette.length], sw: 4.5 });
    else if (k < 0.86) piece = cordless({ w: 42, color: ['#e3ddd0', '#cfc8b8', '#bfc3c9'][it.i % 3], sw: 4.5 });
    else piece = at({ y: 30 }, faxMachine({ w: 120, sw: 4.5, paper: rnd(it.i) > 0.5 }));
    s += at({ x: it.x, y: it.y, r, s: sc }, piece);
  }
  // re-ink the top contour lightly so the mound reads as one shape
  if (burn > 0) s += path(`M${-w / 2 - 20},0 ${Array.from({ length: 41 }, (_, i) => { const x = -w / 2 + (w * i) / 40; return `L${x.toFixed(1)},${(top(x) - 8).toFixed(1)}`; }).join(' ')} L${w / 2 + 20},0 Z`, { fill: '#1c1b22', stroke: 'none', op: 0.55 * clamp(burn) });
  return s;
}
export const pileTop = (x, w, h) => -h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / (w / 2), 2)), 0.75);

// ---------------------------------------------------------------------------------------------------------
// Fire, drawn as one merged silhouette (an ink rim around the union of all tongues), with orange and yellow
// cores inside and embers rising. Origin = the fire's base line. Tongues are placed at xs (or evenly across w);
// base(x) gives the y of the base at x (default 0), so a fire can sit along the top of the pile.
// k 0..1 = size (0 = nothing).
function tongueD(x, y0, h, wd, t, seed) {
  const sway = wob(t, 2.6, seed) * wd * 0.35, tip = wob(t, 4.3, seed + 3) * wd * 0.3;
  const hh = h * (0.82 + 0.18 * wob(t, 5.3, seed + 7));
  const tx = x + sway * 0.7 + tip, ty = y0 - hh;
  return `M${x - wd / 2},${y0} C${x - wd * 0.62},${y0 - hh * 0.32} ${x - wd * 0.18 + sway},${y0 - hh * 0.62} ${tx},${ty} ` +
    `C${x + wd * 0.28 + sway},${y0 - hh * 0.58} ${x + wd * 0.64},${y0 - hh * 0.3} ${x + wd / 2},${y0} ` +
    `C${x + wd * 0.42},${y0 + wd * 0.32} ${x - wd * 0.42},${y0 + wd * 0.32} ${x - wd / 2},${y0} Z`;
}
export function fire(t, { w = 600, h = 520, k = 1, seed = 1, n, sw = 7, base = () => 0, embers = true } = {}) {
  if (k <= 0.001) return '';
  const N = n || Math.max(3, Math.round(w / 100));
  const outer = [], mid = [], core = [];
  for (let i = 0; i < N; i++) {
    const u = N === 1 ? 0.5 : i / (N - 1), x = (u - 0.5) * w * 0.92 + (rnd(seed + i * 7.1) - 0.5) * (w / N) * 0.4, y0 = base(x);
    const env = Math.pow(Math.sin(Math.PI * (0.1 + u * 0.8)), 0.6);
    const hh = h * k * env * (0.62 + 0.38 * rnd(seed + i * 3.3)), wd = (w / N) * 1.55 * (0.6 + 0.4 * k);
    outer.push(tongueD(x, y0, hh, wd, t, seed + i * 1.7));
    mid.push(tongueD(x + wd * 0.04, y0 + wd * 0.05, hh * 0.7, wd * 0.7, t + 0.25, seed + i * 2.9 + 11));
    core.push(tongueD(x - wd * 0.03, y0 + wd * 0.08, hh * 0.4, wd * 0.42, t + 0.5, seed + i * 4.1 + 23));
  }
  let s = `<path d="${outer.join(' ')}" fill="${INK}" stroke="${INK}" stroke-width="${sw * 2}" stroke-linejoin="round"/>`;
  s += `<path d="${outer.join(' ')}" fill="#e2502b"/>`;
  s += `<path d="${mid.join(' ')}" fill="#f39a33"/>` + `<path d="${core.join(' ')}" fill="#ffd85a"/>`;
  if (embers) for (let i = 0; i < Math.round(N * 2.4); i++) {
    const ph = (t * (0.45 + rnd(seed + i) * 0.35) + rnd(seed * 7 + i)) % 1;
    const x = (rnd(seed * 11 + i * 5.3) - 0.5) * w * 0.8 + wob(t, 1.5, i) * 30, y = base(x) - h * k * (0.35 + ph * 1.05);
    s += circle(x, y, (5 + rnd(i * 2.2) * 6) * (1 - ph) * Math.min(1, k * 1.5), { fill: ph < 0.5 ? '#ffd85a' : '#f39a33', stroke: 'none', op: 1 - ph });
  }
  return s;
}
// A warm glow halo behind/around a fire (draw before the fire). Origin = bottom centre.
export const fireGlow = (w, h, k = 1) => k <= 0 ? '' : `<ellipse cx="0" cy="${-h * 0.45}" rx="${w * 0.9}" ry="${h * 0.95}" fill="#ffb347" opacity="${(0.45 * k).toFixed(2)}" filter="url(#glow)"/>`;

// Smoke column: puffs drifting up and to the right, drawn as one merged cloud (ink rim + fill). Origin = source.
export function smoke(t, { k = 1, n = 10, rise = 900, drift = 160, r = 70, color = '#6a6670', seed = 2 } = {}) {
  if (k <= 0) return '';
  let d = '', hi = '';
  for (let i = 0; i < n; i++) {
    const ph = ((t * 0.16) + i / n + rnd(seed + i) * 0.05) % 1;
    const x = (rnd(seed * 3 + i) - 0.5) * 100 + drift * ph + wob(t, 0.8, i) * 30, y = -rise * ph;
    const rr = r * (0.5 + ph * 1.3) * k * Math.min(1, (1 - ph) * 4);
    if (rr < 2) continue;
    d += `M${(x - rr).toFixed(1)},${y.toFixed(1)} a${rr.toFixed(1)},${rr.toFixed(1)} 0 1 0 ${(2 * rr).toFixed(1)},0 a${rr.toFixed(1)},${rr.toFixed(1)} 0 1 0 ${(-2 * rr).toFixed(1)},0 Z `;
    hi += circle(x - rr * 0.3, y - rr * 0.3, rr * 0.45, { fill: 'rgba(255,255,255,0.12)', stroke: 'none' });
  }
  return `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="12" opacity="0.9"/><path d="${d}" fill="${color}"/>` + hi;
}

// A sledgehammer, origin = the end of the handle (where the arm line ends); points up (-y) at r = 0.
export function hammer({ len = 230, head = '#6b6a72' } = {}) {
  return rect(-9, -len, 18, len, { fill: '#c08a52', r: 6, sw: 5 }) + line(-3, -len + 20, -3, -12, { stroke: '#e0b07a', sw: 4 }) +
    rect(-48, -len - 34, 96, 46, { fill: head, r: 8, sw: 6 }) + rect(-48, -len - 34, 18, 46, { fill: '#8d8a92', r: 4, sw: 5 });
}

// New Year gift: a wrapped box with ribbon. Origin = bottom centre. open 0..1 lifts the lid.
export function giftBox({ w = 200, h = 150, color = C.red, ribbon = C.yellow, open = 0 } = {}) {
  const lid = open * 90;
  let s = rect(-w / 2, -h, w, h, { fill: color, r: 6 }) + rect(-w * 0.07, -h, w * 0.14, h, { fill: ribbon, stroke: 'none' }) + rect(-w / 2, -h, w, h, { r: 6 });
  s += flat(`M${w * 0.26},${-h} H${w / 2 - 4} V-4 H${w * 0.26} Z`, 'rgba(0,0,0,0.15)');
  s += at({ x: open * w * 0.78, y: -lid * 0.2 + open * h * 0.62, r: open * 72 }, rect(-w / 2 - 12, -h - 34, w + 24, 40, { fill: color, r: 6 }) + rect(-w * 0.07, -h - 34, w * 0.14, 40, { fill: ribbon, sw: 0, stroke: 'none' }) + rect(-w / 2 - 12, -h - 34, w + 24, 40, { r: 6 }) +
    path(`M0,${-h - 34} C${-w * 0.3},${-h - 100} ${-w * 0.36},${-h - 30} 0,${-h - 34} Z`, { fill: ribbon, sw: 5 }) + path(`M0,${-h - 34} C${w * 0.3},${-h - 100} ${w * 0.36},${-h - 30} 0,${-h - 34} Z`, { fill: ribbon, sw: 5 }));
  return s;
}

// Burst lines ("bang") around a point, p 0..1 progress. Origin = centre.
export function impact(p, { r0 = 50, r1 = 140, n = 8, color = '#fff6c8', rot = 0.2 } = {}) {
  if (p <= 0 || p >= 1) return '';
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2, a0 = r0 + (r1 - r0) * p * 0.6, a1 = r0 + (r1 - r0) * Math.min(1, p * 1.4);
    s += line(Math.cos(a) * a0, Math.sin(a) * a0, Math.cos(a) * a1, Math.sin(a) * a1, { sw: 9, op: 1 - p }) + line(Math.cos(a) * a0, Math.sin(a) * a0, Math.cos(a) * a1, Math.sin(a) * a1, { stroke: color, sw: 4, op: 1 - p });
  }
  return s;
}

// A 2012-style touchscreen phone, front view. Origin = centre. w = width (height = 2 w). screen = svg drawn on
// the glass (local coordinates centred on the screen), label = name above the screen.
export function smartphone({ w = 160, body = '#2a2b33', glass = '#3d7fc1', label = 'SAMSUNG', screen = '', glow = 0, sw = 6 } = {}) {
  const h = w * 2, x0 = -w / 2, y0 = -h / 2;
  let s = '';
  if (glow > 0) s += `<ellipse cx="0" cy="0" rx="${w * 1.3}" ry="${h * 0.8}" fill="#fff3b0" opacity="${(0.5 * glow).toFixed(2)}" filter="url(#glow)"/>`;
  s += rect(x0, y0, w, h, { fill: body, r: w * 0.16, sw });
  s += rect(x0 + w * 0.07, y0 + h * 0.12, w * 0.86, h * 0.74, { fill: glass, r: w * 0.04, sw: sw * 0.7 });
  if (screen) s += at({ y: y0 + h * 0.49 }, screen);
  s += flat(`M${x0 + w * 0.1},${y0 + h * 0.13} L${x0 + w * 0.5},${y0 + h * 0.13} L${x0 + w * 0.1},${y0 + h * 0.5} Z`, '#fff', 0.18);
  if (label) s += text(label, 0, y0 + h * 0.085, { size: w * 0.09, font: 'print', fill: '#d8d4c8', ls: w * 0.01 });
  s += rect(-w * 0.14, -y0 - h * 0.09, w * 0.28, h * 0.05, { fill: '#4a4b55', r: h * 0.025, sw: sw * 0.6 });
  return s;
}

// The rival's phone, 2012: a light candybar with a small screen and a round d-pad. Origin = centre. Name lettered.
export function rivalPhone({ w = 140, body = '#3b6fb0', label = 'NOKIA', sw = 6 } = {}) {
  const h = w * 2.1, x0 = -w / 2, y0 = -h / 2;
  let s = rect(x0, y0, w, h, { fill: body, r: w * 0.26, sw });
  s += rect(x0 + w * 0.14, y0 + h * 0.15, w * 0.72, h * 0.32, { fill: '#cfe3ea', r: w * 0.04, sw: sw * 0.7 });
  if (label) s += text(label, 0, y0 + h * 0.11, { size: w * 0.13, font: 'print', fill: '#fbf8f0', ls: w * 0.01 });
  s += circle(0, y0 + h * 0.57, w * 0.13, { fill: '#e3ddd0', sw: sw * 0.6 });
  for (let row = 0; row < 3; row++) for (let col = -1; col <= 1; col++) s += rect(col * w * 0.26 - w * 0.09, y0 + h * 0.69 + row * h * 0.085, w * 0.18, h * 0.055, { fill: '#e3ddd0', r: 6, sw: sw * 0.5 });
  return s;
}

// A winners' podium, three steps. Origin = bottom centre. w = total width.
export function podium({ w = 900, h1 = 300, color = '#e9e2d2', trim = '#c8323a' } = {}) {
  const sw = w / 3, h2 = h1 * 0.66, h3 = h1 * 0.44;
  let s = '';
  for (const [x, h, n] of [[-sw, h2, '2'], [sw, h3, '3'], [0, h1, '1']]) {
    s += rect(x - sw / 2, -h, sw, h, { fill: color, sw: 7 }) + rect(x - sw / 2, -h, sw, 26, { fill: trim, sw: 6 });
    s += text(n, x, -h / 2 + 46, { size: Math.min(150, h * 0.5), font: 'print', weight: 700, fill: INK });
  }
  return s;
}

// A crown, origin = bottom centre.
export function crown({ w = 160, color = '#f6c945' } = {}) {
  const h = w * 0.62;
  return path(`M${-w / 2},0 L${-w / 2},${-h} L${-w / 4},${-h * 0.55} L0,${-h * 1.05} L${w / 4},${-h * 0.55} L${w / 2},${-h} L${w / 2},0 Z`, { fill: color, sw: 6 }) +
    circle(-w / 2, -h, 10, { fill: color, sw: 5 }) + circle(0, -h * 1.05, 12, { fill: color, sw: 5 }) + circle(w / 2, -h, 10, { fill: color, sw: 5 }) +
    circle(0, -h * 0.35, 12, { fill: C.red, sw: 4 }) + line(-w / 2 + 10, -14, w / 2 - 10, -14, { stroke: 'rgba(0,0,0,0.18)', sw: 8 });
}
