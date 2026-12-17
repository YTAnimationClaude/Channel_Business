// Sets and props drawn for "alphabet-ai-mode-half-trillion". Each function returns SVG around the origin named in
// its comment; place with at({x, y, s}, prop()).
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, flat, text, clipRect, lerp, clamp, rnd, rays } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { GC, googleG } from './logos.js';

// ---------------------------------------------------------------- rooms
// Office wall + floor, full frame. floorY = skirting line.
export function officeRoom({ wall = '#dfe3dc', wall2 = '#cfd5cc', floor = '#a9b0b8', floorY = 1240, planks = true } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: wall, stroke: 'none' });
  for (let x = -40; x < W + 80; x += 120) s += flat(`M${x},-100 H${x + 60} V${floorY} H${x} Z`, wall2, 0.35);
  s += rect(-100, floorY, W + 200, H, { fill: floor, stroke: 'none' });
  if (planks) for (let y = floorY + 60, k = 0; y < H + 40; y += 70 + k * 12, k++) s += line(-100, y, W + 100, y, { sw: 4, stroke: tone(floor, -0.2), op: 0.6 });
  s += rect(-100, floorY - 24, W + 200, 30, { fill: tone(wall, -0.25) });
  return s;
}

// A playful tech-office wall: four thin stripes in Google's colours along the wall at height y. Origin = frame.
export function colourStripes(y = 300, { h = 16, gap = 8 } = {}) {
  return [GC.blue, GC.red, GC.yellow, GC.green].map((c, i) => rect(-100, y + i * (h + gap), W + 200, h, { fill: c, stroke: 'none', op: 0.85 })).join('');
}

// ---------------------------------------------------------------- the mirror (hook)
// A tall standing mirror in a wooden frame. content = what it reflects (drawn in mirror space, origin = the mirror's
// bottom centre, already flipped). Origin = bottom centre of the glass. shine 0..1 sweeps a glint across.
export function standMirror({ w = 380, h = 760, content = '', shine = 0, frame = '#8a5a3a' } = {}) {
  const [defs, id] = clipRect(-w / 2, -h, w, h, w / 2.2);
  let s = path(`M${-w * 0.3},40 L${-w * 0.42},150 M${w * 0.3},40 L${w * 0.42},150`, { sw: 14, stroke: tone(frame, -0.25) });
  s += rect(-w / 2 - 30, -h - 30, w + 60, h + 70, { r: w / 2 + 10, fill: frame, sw: 8 });
  s += rect(-w / 2 - 14, -h - 14, w + 28, h + 36, { r: w / 2, fill: tone(frame, 0.18), stroke: 'none', op: 0.5 });
  s += `<defs>${defs}</defs>` + at({ clip: id }, rect(-w / 2, -h, w, h, { fill: '#cfe3ea', stroke: 'none' }) + rect(-w / 2, -h * 0.28, w, h * 0.28, { fill: '#a9c2cc', stroke: 'none' }) +
    at({ sx: -1 }, content) +
    flat(`M${-w / 2 + lerp(-200, w + 100, shine)},${-h} l90,0 l-260,${h} l-90,0 Z`, '#ffffff', 0.35) +
    flat(`M${-w / 2 + 40},${-h + 120} l40,0 l-80,${h * 0.35} l-40,0 Z`, '#ffffff', 0.4));
  s += rect(-w / 2, -h, w, h, { r: w / 2.2, sw: 8 });
  return s;
}

// ---------------------------------------------------------------- money
// A clear glass coin jar with a lid slot and a G badge, filled to `fill` 0..1. Origin = bottom centre.
export function coinJar({ w = 300, h = 380, fill = 0.7, seed = 3 } = {}) {
  const [defs, id] = clipRect(-w / 2 + 6, -h + 40, w - 12, h - 46, 40);
  let coins = '';
  const top = -6 - (h - 52) * clamp(fill);
  for (let y = -10, k = 0; y > top; y -= 26, k++) for (let x = -w / 2 + 20 + (k % 2) * 22; x < w / 2; x += 44) {
    coins += ellipse(x + rnd(k * 7 + x) * 8, y, 26, 11, { fill: k % 3 ? '#f4c43a' : '#e8b23a', sw: 4, stroke: '#a8741a' });
  }
  let s = ellipse(0, 6, w * 0.55, 18, { fill: C.shadow, stroke: 'none' });
  s += rect(-w / 2, -h + 34, w, h - 34, { r: 44, fill: 'rgba(220,240,250,0.35)', stroke: 'none' });
  s += `<defs>${defs}</defs>` + at({ clip: id }, coins);
  s += rect(-w / 2, -h + 34, w, h - 34, { r: 44, sw: 7 });
  s += flat(`M${-w / 2 + 26},${-h + 90} q-6,120 6,${h * 0.5} l18,0 q-12,-${h * 0.25} -6,-${h * 0.5} Z`, '#ffffff', 0.55);
  s += rect(-w / 2 - 12, -h, w + 24, 50, { r: 12, fill: '#5b5a60' }) + rect(-60, -h + 16, 120, 16, { r: 8, fill: INK, stroke: 'none' });
  s += at({ x: 0, y: -h * 0.42 }, circle(0, 0, 58, { fill: '#ffffff', sw: 6 }) + googleG(36, { sw: 3 }));
  return s;
}

// A falling/flying gold coin seen at an angle (spin 0..1). Origin = centre.
export function flyCoin(r = 26, spin = 0) {
  const sx = Math.max(0.15, Math.abs(Math.cos(spin * Math.PI * 2)));
  return at({ sx }, circle(0, 0, r, { fill: '#f4c43a', sw: 5, stroke: '#7a5410' }) + circle(0, 0, r * 0.6, { stroke: '#c48a1c', sw: 3 }));
}

// ---------------------------------------------------------------- the earnings call
// A conference speakerphone (three-lobed puck) seen from slightly above. lit 0..1 = the green ring glows. Origin = centre.
export function speakerPhone({ r = 120, lit = 0 } = {}) {
  let s = ellipse(8, 14, r * 1.1, r * 0.42, { fill: C.shadow, stroke: 'none' });
  s += path(`M${-r},0 Q${-r * 1.05},${-r * 0.42} 0,${-r * 0.46} Q${r * 1.05},${-r * 0.42} ${r},0 L${r * 0.96},${r * 0.12} Q0,${r * 0.6} ${-r * 0.96},${r * 0.12} Z`, { fill: '#3a3942', sw: 6 });
  s += ellipse(0, -r * 0.04, r * 0.92, r * 0.36, { fill: '#4b4a55', sw: 5 });
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 - Math.PI / 2; s += ellipse(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.2 - r * 0.04, r * 0.18, r * 0.07, { fill: '#2a2932', sw: 3 }); }
  s += ellipse(0, -r * 0.04, r * 0.2, r * 0.08, { fill: lit > 0 ? '#7cd67c' : '#6a6a72', sw: 4 });
  if (lit > 0) s += ellipse(0, -r * 0.04, r * 0.95, r * 0.39, { stroke: '#7cd67c', sw: 6, op: lit });
  return s;
}

// Sound waves coming out of a point, p = time. Origin = source.
export function soundWaves(t, { n = 3, r0 = 40, gap = 40, color = '#fbf8f0', dir = -1 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) { const k = ((t * 1.4 + i / n) % 1), r = r0 + k * gap * n; s += path(`M${-r * 0.7},${dir * r * 0.5} Q0,${dir * r * 1.05} ${r * 0.7},${dir * r * 0.5}`, { stroke: color, sw: 7, op: 1 - k }); }
  return s;
}

// ---------------------------------------------------------------- the stock board and chart
// A quote board: ticker, price, change and a little arrow. ch = percent change (negative = red). Origin = centre.
export function quoteBoard({ w = 820, h = 300, ticker = 'GOOGL', price = '', ch = 0, flash = 0 } = {}) {
  const red = ch < 0, col = red ? '#ff5a4a' : '#6fe07a';
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { r: 22, fill: 'rgba(0,0,0,0.3)', stroke: 'none' });
  s += rect(-w / 2, -h / 2, w, h, { r: 22, fill: '#14161f', sw: 8 });
  if (flash > 0) s += rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, { r: 16, fill: '#ff3b30', stroke: 'none', op: 0.25 * flash });
  s += text(ticker, -w / 2 + 50, -h / 2 + 120, { size: 104, font: 'marker', anchor: 'start', fill: '#fbf8f0' });
  if (price) s += text(price, w / 2 - 50, -h / 2 + 120, { size: 84, font: 'marker', anchor: 'end', fill: '#fbf8f0' });
  if (ch === null) return s + text('\u00b7 \u00b7 \u00b7', w / 2 - 60, h / 2 - 50, { size: 100, font: 'marker', anchor: 'end', fill: '#8d8a96' });
  const pct = (ch > 0 ? '+' : ch < 0 ? '\u2212' : '') + Math.abs(ch).toFixed(1) + '%';
  s += text(pct, w / 2 - 50, h / 2 - 44, { size: 100, font: 'marker', anchor: 'end', fill: col });
  s += at({ x: w / 2 - 360, y: h / 2 - 80 }, red ? path('M-50,-40 L50,-40 L0,40 Z', { fill: col, sw: 6 }) : path('M-50,40 L50,40 L0,-40 Z', { fill: col, sw: 6 }));
  return s;
}

// The share-price line on a dark chart panel: years of climbing, then the cliff on the last day.
// p 0..1 draws the climb, cliff 0..1 drops the end. Origin = centre of the panel.
export function cliffChart({ w = 900, h = 640, p = 1, cliff = 0, t = 0 } = {}) {
  const x0 = -w / 2 + 50, x1 = w / 2 - 70, y0 = h / 2 - 60, y1 = -h / 2 + 90;
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { r: 24, fill: 'rgba(0,0,0,0.3)', stroke: 'none' });
  s += rect(-w / 2, -h / 2, w, h, { r: 24, fill: '#1b1e2b', sw: 8 });
  for (let i = 1; i < 5; i++) s += line(-w / 2 + 30, lerp(y0, y1, i / 5), w / 2 - 30, lerp(y0, y1, i / 5), { sw: 3, stroke: '#3a3f55' });
  // the climb: a noisy rising line
  const N = 60, pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([lerp(x0, x1 - 60, u), lerp(y0 - 20, y1 + 30, Math.pow(u, 1.6)) + Math.sin(i * 1.7) * 14 * (1 - u * 0.3) + (rnd(i) - 0.5) * 16]); }
  const k = Math.max(1, Math.floor(N * clamp(p)));
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i <= k; i++) d += ` L${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`;
  let end = pts[k];
  if (cliff > 0) { const ex = lerp(end[0], x1, clamp(cliff * 2)), ey = lerp(end[1], end[1] + (y0 - end[1]) * 0.16, clamp(cliff)); d += ` L${ex.toFixed(1)},${ey.toFixed(1)}`; end = [ex, ey]; }
  s += path(d, { stroke: cliff > 0 ? '#9be08f' : '#9be08f', sw: 10 });
  if (cliff > 0) s += path(`M${pts[k][0]},${pts[k][1]} L${end[0]},${end[1]}`, { stroke: '#ff5a4a', sw: 12 });
  s += circle(end[0], end[1], 14 + Math.sin(t * 8) * 2, { fill: cliff > 0 ? '#ff5a4a' : '#9be08f', sw: 5 });
  return s;
}

// ---------------------------------------------------------------- data centre
// A server rack: dark cabinet with rows of blinking lights. Origin = bottom centre.
export function serverRack({ w = 200, h = 620, t = 0, seed = 1, hue = GC.blue } = {}) {
  let s = rect(-w / 2, -h, w, h, { r: 10, fill: '#2a2c38', sw: 7 });
  const rows = Math.floor((h - 60) / 46);
  for (let i = 0; i < rows; i++) {
    const y = -h + 30 + i * 46;
    s += rect(-w / 2 + 16, y, w - 32, 34, { r: 5, fill: '#3a3d4c', sw: 3 });
    for (let j = 0; j < 4; j++) { const on = rnd(seed * 31 + i * 7 + j + Math.floor(t * 6 + rnd(i + j) * 6)) > 0.45; s += circle(-w / 2 + 34 + j * 18, y + 17, 5, { fill: on ? (j % 2 ? hue : '#7cd67c') : '#4b4a55', stroke: 'none' }); }
    s += line(w / 2 - 70, y + 17, w / 2 - 28, y + 17, { sw: 4, stroke: '#5b5e70' });
  }
  return s;
}

// A bundle of cash (brick) in perspective for shovelling. Origin = centre.
export function cashBrick(w = 120) {
  const h = w * 0.42;
  return rect(-w / 2, -h / 2, w, h, { r: 6, fill: '#8cc36a', sw: 5 }) + rect(-w / 2 + 8, -h / 2 + 7, w - 16, h - 14, { r: 4, stroke: '#4f8a3c', sw: 3 }) +
    text('$', -w * 0.3, h * 0.2, { size: h * 0.62, font: 'marker', fill: '#4f8a3c' }) + text('$', w * 0.3, h * 0.2, { size: h * 0.62, font: 'marker', fill: '#4f8a3c' }) +
    rect(-w * 0.1, -h / 2 - 2, w * 0.2, h + 4, { fill: '#fbf8f0', sw: 4 });
}

// ---------------------------------------------------------------- trading floor
// Wall of screens at a stock exchange (background), each screen a small red falling line. Origin = top-left; fills w.
export function screenWall(w = 1280, { rows = 2, cols = 6, t = 0, red = 1 } = {}) {
  let s = '';
  const sw_ = w / cols, sh = 150;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * sw_ + 10, y = r * (sh + 20);
    s += rect(x, y, sw_ - 20, sh, { r: 10, fill: '#161925', sw: 6 });
    let d = '';
    for (let i = 0; i <= 8; i++) { const u = i / 8; const yy = y + 40 + u * (sh - 70) * (red ? 1 : -0.2) + Math.sin(i * 2 + c + r + t * 2) * 8; d += (i ? ' L' : 'M') + (x + 16 + u * (sw_ - 52)).toFixed(1) + ',' + yy.toFixed(1); }
    s += path(d, { stroke: red ? '#ff5a4a' : '#6fe07a', sw: 5 });
  }
  return s;
}
