// More props for "anthropic-claude-held-back": camera, shop sign, shield, clipboard, newspaper, winged money,
// fireworks, balance scale, studio and exchange-floor sets, the bell. Origins are named in each comment.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, flat, at, cam, clipRect, lerp, clamp, rnd, wob, ease, ramp, rays } from '../../../engine/core.js';
import { CLAY, CREAM } from './heldback_sets.js';
import { anthropicLogo } from './logos.js';

const X0 = -260, XW = W + 520;

// camera that zooms about the frame point (fx, fy) without moving it; dx/dy pan
export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// Hand-lettered shop sign board. Origin = centre.
export function shopSign(str = 'ANTHROPIC', { w = 380, h = 74, size = 52 } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 10 }) + rect(-w / 2, -h / 2, w, h, { fill: CREAM, r: 10 }) +
    rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, { stroke: CLAY, sw: 4, r: 6 }) + at({ x: 6 }, anthropicLogo(size * 0.82));
}

// Safety shield with a tick, drawn by p 0..1 (outline first, then fill and tick). Origin = centre, ~ 240 tall.
export function shield(p = 1, { s = 1, color = C.green } = {}) {
  const d = 'M0,-120 C50,-90 90,-92 110,-96 C110,10 80,80 0,124 C-80,80 -110,10 -110,-96 C-90,-92 -50,-90 0,-120 Z';
  const len = 820, k = clamp(p * 1.6), f = clamp(p * 2.5 - 1.2), tk = clamp(p * 3 - 2);
  let o = '';
  if (f > 0) o += path(d, { fill: color, stroke: 'none', op: f });
  o += path(d, { sw: 9, extra: `stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - k)}"` });
  if (tk > 0) o += path('M-46,0 L-10,38 L54,-40', { sw: 16, stroke: '#fff', extra: `stroke-dasharray="160" stroke-dashoffset="${160 * (1 - tk)}"` }) + path('M-46,0 L-10,38 L54,-40', { sw: 6, extra: `stroke-dasharray="160" stroke-dashoffset="${160 * (1 - tk)}"`, op: 0 });
  return at({ s }, o);
}

// Clipboard with a checklist of n rows; ticks = how many rows are ticked (fractional pops the next). Origin = centre.
export function clipboard({ w = 260, h = 340, n = 4, ticks = 0 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#b07a4e', r: 14 }) + rect(-w / 2 + 18, -h / 2 + 34, w - 36, h - 52, { fill: '#fffdf6', r: 4, sw: 5 });
  s += rect(-50, -h / 2 - 14, 100, 40, { fill: C.grey3, r: 8, sw: 5 });
  for (let i = 0; i < n; i++) {
    const y = -h / 2 + 80 + i * 62;
    s += rect(-w / 2 + 38, y - 18, 36, 36, { fill: '#fff', sw: 5, r: 4 }) + path(`M${-w / 2 + 92},${y} q14,-9 28,0 t28,0 t28,0 t28,0`, { sw: 4, op: 0.45 });
    const k = clamp(ticks - i);
    if (k > 0) s += at({ x: -w / 2 + 56, y, s: ease.back(k) }, path('M-18,-2 L-4,14 L22,-20', { sw: 8, stroke: C.greenDark }));
  }
  return s;
}

// Magnifying glass. Origin = lens centre; handle goes down-right.
export const magnifier = (r = 70) => line(r * 0.7, r * 0.7, r * 1.9, r * 1.9, { sw: 18, stroke: C.brownDark }) + circle(0, 0, r, { fill: 'rgba(200,235,250,0.35)', sw: 10 }) + flat(`M${-r * 0.5},${-r * 0.2} A${r * 0.6},${r * 0.6} 0 0 1 ${-r * 0.1},${-r * 0.55}`, 'none') + path(`M${-r * 0.55},${-r * 0.15} A${r * 0.6},${r * 0.6} 0 0 1 ${-r * 0.15},${-r * 0.55}`, { sw: 6, stroke: '#fff', op: 0.8 });

// Newspaper held open (no masthead): big headline squiggles, a small picture of a chat screen, columns. Origin = centre.
export function newspaper({ w = 420, h = 300 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#f3efe4', r: 4 }) + line(0, -h / 2, 0, h / 2, { sw: 4, op: 0.4 });
  s += rect(-w / 2 + 20, -h / 2 + 22, w - 40, 30, { fill: '#3a3942', stroke: 'none', r: 4, op: 0.85 });
  s += rect(-w / 2 + 24, -h / 2 + 72, w / 2 - 50, 100, { fill: '#cfe0e6', sw: 4 }) + at({ x: -w / 4, y: -h / 2 + 122, s: 0.4 }, rect(-60, -50, 120, 90, { fill: '#2a2932', r: 10 }) + rect(-46, -38, 92, 66, { fill: '#e9fbf2', r: 6, sw: 3 }));
  for (let i = 0; i < 5; i++) s += line(-w / 2 + 24, -h / 2 + 194 + i * 18, -30, -h / 2 + 194 + i * 18, { sw: 5, op: 0.3 });
  for (let i = 0; i < 10; i++) s += line(24, -h / 2 + 80 + i * 18, w / 2 - 24, -h / 2 + 80 + i * 18, { sw: 5, op: 0.3 });
  return s;
}

// A bill with flapping wings (money flying away). Origin = centre. t time for the flap.
export function wingedBill(t = 0, { s = 1 } = {}) {
  const f = Math.sin(t * 18) * 0.8;
  const wing = (k) => at({ x: k * 10, y: -14, sy: 0.4 + 0.6 * Math.abs(f), sx: k }, path('M0,0 C20,-50 60,-60 84,-40 C60,-34 40,-20 0,0 Z', { fill: '#fbf8f0', sw: 5 }));
  return at({ s }, wing(-1) + wing(1) + rect(-50, -24, 100, 48, { fill: '#9bc48a', r: 5, sw: 5 }) + circle(0, 0, 13, { stroke: '#4f7a3a', sw: 4 }) + text('$', 0, 9, { size: 26, font: 'marker', fill: '#4f7a3a' }));
}

// A firework burst at progress p (0 = launch, 1 = faded). Origin = burst centre.
export function firework(p, { r = 120, color = C.yellow, n = 12 } = {}) {
  if (p <= 0 || p >= 1) return '';
  const k = ease.out(clamp(p / 0.5)), fade = 1 - clamp((p - 0.5) / 0.5);
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = i * Math.PI * 2 / n, r0 = r * k * 0.45, r1 = r * k;
    s += line(Math.cos(a) * r0, Math.sin(a) * r0 + p * 20, Math.cos(a) * r1, Math.sin(a) * r1 + p * 30, { sw: 7, stroke: color, op: fade });
    s += circle(Math.cos(a) * r1, Math.sin(a) * r1 + p * 30, 6, { fill: '#fff', stroke: 'none', op: fade });
  }
  return s;
}

// Balance scale. Origin = base. tilt -1..1 (positive = right pan down). left/right = svg drawn in each pan.
export function balance({ tilt = 0, left = '', right = '' } = {}) {
  const a = tilt * 14, rad = a * Math.PI / 180, L = 170;
  let s = rect(-80, -24, 160, 24, { fill: '#c8a24a', r: 8 }) + rect(-14, -330, 28, 310, { fill: '#d9b25a' }) + circle(0, -340, 20, { fill: '#d9b25a' });
  const lx = -Math.cos(rad) * L, ly = -340 - Math.sin(rad) * L, rx = Math.cos(rad) * L, ry = -340 + Math.sin(rad) * L;
  s += line(lx, ly, rx, ry, { sw: 12 });
  for (const [x, y, svg] of [[lx, ly, left], [rx, ry, right]]) {
    s += line(x, y, x - 60, y + 110, { sw: 4 }) + line(x, y, x + 60, y + 110, { sw: 4 });
    s += at({ x, y: y + 106 }, svg) + path(`M${x - 80},${y + 110} Q${x},${y + 160} ${x + 80},${y + 110} Z`, { fill: '#e8c46a' });
  }
  return s;
}

// TV interview studio: dark backdrop with a city-lights panel, two studio lights, floor. floorY = floor line.
export function studioSet({ t = 0, floorY = 1270 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#2f3550', stroke: 'none' });
  // big backdrop panel with soft blobs of light
  s += rect(60, 260, 960, 640, { fill: '#3f4870', r: 30 });
  for (let i = 0; i < 26; i++) { const x = 100 + rnd(i * 4.1) * 880, y = 300 + rnd(i * 2.3) * 560, r = 16 + rnd(i) * 30; s += circle(x, y, r, { fill: ['#ffd9a8', '#f6c945', '#9fd3ee'][i % 3], stroke: 'none', op: 0.18 + 0.1 * Math.sin(t * 2 + i) }); }
  s += rect(60, 260, 960, 640, { r: 30 });
  // studio lights on stands at the sides
  for (const k of [-1, 1]) {
    const x = 540 + k * 470;
    s += line(x, floorY, x, 560, { sw: 10 }) + at({ x, y: 540, r: -k * 25 }, rect(-60, -50, 120, 100, { fill: C.grey5, r: 10 }) + rect(-46, -38, 92, 76, { fill: '#fff6c8', r: 8, sw: 5 }));
    s += flat(`M${x - k * 40},540 L${540 - k * 80},${floorY + 100} L${540 + k * 220},${floorY + 100} Z`, '#fff6c8', 0.08);
  }
  s += rect(X0, floorY, XW, H, { fill: '#4a4458', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += ellipse(540, floorY + 180, 520, 100, { fill: '#5a536a', sw: 6 });
  return s;
}

// A studio armchair seen from the front-side. Origin = floor centre.
export const armchair = (color = '#b5563e') => rect(-120, -330, 240, 200, { fill: color, r: 40 }) + rect(-140, -150, 280, 90, { fill: color, r: 24 }) +
  rect(-160, -230, 60, 170, { fill: color, r: 26 }) + rect(100, -230, 60, 170, { fill: color, r: 26 }) + line(-110, -60, -110, 0, { sw: 10 }) + line(110, -60, 110, 0, { sw: 10 });

// Floor microphone on a stand. Origin = floor.
export const micStand = (h = 600) => line(0, 0, 0, -h, { sw: 9 }) + path('M-60,0 L60,0', { sw: 9 }) + rect(-18, -h - 60, 36, 70, { fill: C.grey5, r: 16 }) + line(-14, -h - 40, 14, -h - 40, { sw: 3, stroke: '#888' });

// Stock-exchange hall: tall windows, a balcony rail at railY, ticker band (no words) and a crowd silhouette below.
export function exchangeSet({ t = 0, railY = 1040, up = 0 } = {}) {
  let s = rect(X0, -300, XW, H + 300, { fill: '#e3d6bd', stroke: 'none' });
  for (let i = 0; i < 5; i++) {
    const x = -60 + i * 300;
    s += rect(x, 140, 180, 520, { fill: '#cfe6f2', r: 90 }) + line(x + 90, 140, x + 90, 660, { sw: 5 }) + line(x, 400, x + 180, 400, { sw: 5 });
    s += rect(x + 200, -300, 60, 1100, { fill: '#f1e8d6', sw: 6 });
  }
  // ticker band with up arrows and squiggles
  s += rect(X0, 720, XW, 110, { fill: '#1f2233' });
  const off = (t * 160) % 260;
  for (let i = -1; i < 7; i++) {
    const x = -200 + i * 260 - off;
    s += path(`M${x},810 l26,-40 l26,40 Z`, { fill: '#7be36a', stroke: 'none' }) + path(`M${x + 70},776 h90 M${x + 70},800 h60`, { sw: 10, stroke: '#7be36a', op: 0.85 });
  }
  // balcony
  s += rect(X0, railY, XW, 40, { fill: '#7a4a2c' }) + rect(X0, railY + 40, XW, 200, { fill: '#8a5a3c' });
  for (let x = -220; x < W + 220; x += 70) s += rect(x, railY + 60, 20, 160, { fill: '#6b4a34', sw: 4, r: 6 });
  s += rect(X0, railY + 240, XW, H, { fill: '#5c3a26', stroke: 'none' }) + line(X0, railY + 240, X0 + XW, railY + 240, { sw: 7 });
  return s;
}

// The opening bell on a bracket. Origin = pivot. swing angle in degrees.
export function bell({ swing = 0, r = 110 } = {}) {
  let s = rect(-140, -30, 280, 30, { fill: '#7a4a2c', r: 6 });
  s += at({ r: swing }, line(0, 0, 0, 40, { sw: 10 }) + path(`M${-r},${r * 1.5 + 40} C${-r},${40} ${r},${40} ${r},${r * 1.5 + 40} L${r + 20},${r * 1.5 + 60} L${-r - 20},${r * 1.5 + 60} Z`, { fill: '#d9b25a' }) +
    flat(`M${-r * 0.6},${r * 1.3 + 40} C${-r * 0.6},${r * 0.5 + 40} ${-r * 0.2},${70} ${-r * 0.05},${70} L${-r * 0.3},${r * 1.3 + 40} Z`, '#fff', 0.35) + circle(0, r * 1.5 + 80, 22, { fill: '#a8752a' }));
  return s;
}

// Five little sun icons (days) popping in one after another from t0, dt apart. Origin = centre of the row.
export function dayIcons(t, t0, { dt = 0.1, gap = 90, r = 24 } = {}) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const k = clamp((t - t0 - i * dt) / 0.25); if (k <= 0) continue;
    const x = (i - 2) * gap, sc = ease.back(k);
    let sun = circle(0, 0, r, { fill: C.yellow, sw: 5 });
    for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4; sun += line(Math.cos(a) * (r + 8), Math.sin(a) * (r + 8), Math.cos(a) * (r + 18), Math.sin(a) * (r + 18), { sw: 5 }); }
    s += at({ x, s: sc }, sun);
  }
  return s;
}

// Blossom tree. Origin = trunk base. bloom 0..1. t time (petals fall).
export function blossomTree(t = 0, { bloom = 1, h = 520 } = {}) {
  let s = path(`M-20,0 C-14,${-h * 0.4} -30,${-h * 0.6} -80,${-h * 0.8} M-10,${-h * 0.45} C20,${-h * 0.6} 60,${-h * 0.7} 90,${-h * 0.85} M-16,${-h * 0.5} L-6,${-h * 0.95}`, { sw: 22, stroke: '#6b4a34' });
  s += path(`M-20,0 C-14,${-h * 0.4} -30,${-h * 0.6} -80,${-h * 0.8}`, { sw: 9, stroke: INK, op: 0 });
  const blobs = [[-90, -0.85, 110], [0, -1.0, 130], [100, -0.88, 110], [-40, -0.7, 90], [60, -0.72, 90]];
  for (const [x, y, r] of blobs) s += circle(x, y * h, r * (0.3 + 0.7 * bloom), { fill: bloom > 0.5 ? '#f3b6c4' : '#9fc07e', sw: 6 });
  for (let i = 0; i < 14 * bloom; i++) {
    const x = -160 + rnd(i * 3.7) * 320 + Math.sin(t * 2 + i) * 20, y = -h * 0.85 + ((t * 90 + rnd(i) * 600) % 600);
    s += ellipse(x, y, 9, 6, { fill: '#f7c9d4', sw: 3 });
  }
  return s;
}
