// Sets and props for meta-trump-prison-to-payout, all drawn for this video. Origins are stated per function.
import { W, H, C, INK, at, path, rect, circle, ellipse, line, poly, text, flat, clipRect, rnd, wob, lerp, clamp, ease, ramp } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { metaMark, fbBadge, FB_BLUE } from './logos.js';

const X0 = -300, XW = W + 600;
export const GOLD = '#d9b25a', GOLD_HI = '#f2d98a', GOLD_LO = '#a9853a', CREAM = '#f1e4c4', CREAM2 = '#e4d2a8';

// ---------------------------------------------------------------- outdoor bits
// A palm tree. Origin = foot of the trunk. h = height. t sways the fronds.
export function palm({ h = 520, t = 0, lean = 8, seed = 1 } = {}) {
  const tx = Math.sin(lean * Math.PI / 180) * h, top = [tx, -h];
  let s = path(`M-16,0 C${tx * 0.2 - 18},${-h * 0.4} ${tx * 0.7 - 12},${-h * 0.8} ${tx - 8},${-h} L${tx + 8},${-h} C${tx * 0.7 + 12},${-h * 0.8} ${tx * 0.2 + 18},${-h * 0.4} 16,0 Z`, { fill: '#9a7a52', sw: 5 });
  for (let i = 1; i < 9; i++) { const k = i / 9; const x = lerp(0, tx, k * k * 0.6 + k * 0.4); s += path(`M${x - 14},${-h * k} q14,8 28,0`, { stroke: '#6e5434', sw: 4 }); }
  const sw = Math.sin(t * 1.6 + seed) * 6;
  const fr = [[-200, 40], [-160, -60], [-60, -110], [60, -110], [170, -60], [210, 40], [-110, 100], [120, 100]];
  fr.forEach(([dx, dy], i) => {
    const ex = top[0] + dx + sw, ey = top[1] + dy + Math.abs(sw) * 0.4, mx = top[0] + dx * 0.5, my = top[1] + Math.min(dy, 0) * 0.6 - 50;
    s += path(`M${top[0]},${top[1]} Q${mx},${my} ${ex},${ey} Q${mx + dx * 0.08},${my + 40} ${top[0]},${top[1] + 6} Z`, { fill: i % 2 ? '#4f8a3a' : '#3d6f2e', sw: 5 });
    s += path(`M${top[0]},${top[1]} Q${mx},${my + 12} ${ex},${ey}`, { stroke: 'rgba(255,255,255,0.25)', sw: 3 });
  });
  s += circle(top[0] - 14, top[1] + 10, 13, { fill: '#7a5a34', sw: 4 }) + circle(top[0] + 12, top[1] + 14, 13, { fill: '#7a5a34', sw: 4 });
  return s;
}
// Sky with a few soft clouds. Fills the given rectangle (origin = top-left).
export function sky(w, h, { top = '#8fc6e8', low = '#cfe7f2', t = 0, clouds = true } = {}) {
  let s = rect(0, 0, w, h, { fill: top, stroke: 'none' }) + rect(0, h * 0.55, w, h * 0.45, { fill: low, stroke: 'none', op: 0.7 });
  if (clouds) for (let i = 0; i < 3; i++) {
    const x = (rnd(i + 3) * w + t * 12) % (w + 200) - 100, y = 40 + rnd(i + 9) * h * 0.4;
    s += ellipse(x, y, 90, 26, { fill: '#ffffff', stroke: 'none', op: 0.8 }) + ellipse(x + 40, y - 16, 50, 24, { fill: '#ffffff', stroke: 'none', op: 0.8 });
  }
  return s;
}
// View through a window in Palm Beach: sky, sea line, palms. Origin = top-left of a w x h area.
export function palmView(w, h, { t = 0, dusk = 0 } = {}) {
  let s = sky(w, h, { t, top: dusk ? '#f0a46a' : '#8fc6e8', low: dusk ? '#f6d28a' : '#cfe7f2' });
  s += rect(0, h * 0.62, w, h * 0.1, { fill: dusk ? '#5d7fa4' : '#4a9cc4', stroke: 'none' });
  s += rect(0, h * 0.72, w, h * 0.28, { fill: '#8fb86a', stroke: 'none' });
  s += at({ x: w * 0.2, y: h + 20, s: h / 900 }, palm({ h: 700, t, lean: -6, seed: 2 }));
  s += at({ x: w * 0.78, y: h + 20, s: h / 800 }, palm({ h: 720, t, lean: 7, seed: 5 }));
  return s;
}

// ---------------------------------------------------------------- Mar-a-Lago interiors
// A gilded chandelier. Origin = ceiling point. lit 0..1.
export function chandelier({ drop = 160, w = 300, lit = 1, t = 0 } = {}) {
  let s = line(0, 0, 0, drop, { sw: 6 });
  if (lit) s += `<ellipse cx="0" cy="${drop + 60}" rx="${w * 0.9}" ry="${w * 0.6}" fill="#fff0b8" opacity="${0.35 * lit}" filter="url(#glow)"/>`;
  s += path(`M${-w / 2},${drop + 50} Q0,${drop + 130} ${w / 2},${drop + 50}`, { stroke: GOLD_LO, sw: 12 }) + path(`M${-w / 2},${drop + 50} Q0,${drop + 130} ${w / 2},${drop + 50}`, { stroke: GOLD, sw: 6 });
  s += path(`M${-w * 0.3},${drop + 20} Q0,${drop + 70} ${w * 0.3},${drop + 20}`, { stroke: GOLD, sw: 7 });
  s += ellipse(0, drop + 30, 26, 40, { fill: GOLD, sw: 5 });
  for (let i = 0; i < 7; i++) {
    const k = i / 6, x = lerp(-w / 2, w / 2, k), y = drop + 50 + Math.sin(k * Math.PI) * 38;
    s += rect(x - 7, y - 46, 14, 40, { fill: '#fbf8f0', sw: 4 }) + ellipse(x, y - 56 + wob(t, 6, i) * 1.5, 7, 12, { fill: '#ffd25a', sw: 3 });
    for (let j = 0; j < 2; j++) s += path(`M${x},${y + 4} l${j ? 8 : -8},26 l${j ? -8 : 8},14`, { fill: 'rgba(220,240,255,0.8)', sw: 3 });
  }
  return s;
}
// Gilded frame with a painting (a seascape). Origin = centre.
export function giltFrame(w = 260, h = 200, { art = 'sea' } = {}) {
  const [d, id] = clipRect(-w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 2);
  let a = '';
  if (art === 'sea') a = rect(-w / 2, -h / 2, w, h, { fill: '#a9cfe0', stroke: 'none' }) + rect(-w / 2, 10, w, h, { fill: '#3f7fa6', stroke: 'none' }) + circle(w * 0.18, -h * 0.12, 22, { fill: '#f6c945', stroke: 'none' }) + path(`M${-w / 2},${18} q30,-14 60,0 t60,0 t60,0 t60,0 t60,0`, { stroke: '#e8f4f8', sw: 4 });
  else a = rect(-w / 2, -h / 2, w, h, { fill: '#6e5a8a', stroke: 'none' }) + ellipse(0, 10, w * 0.22, h * 0.3, { fill: '#e9b98d', stroke: 'none' });
  return rect(-w / 2, -h / 2, w, h, { fill: GOLD, sw: 6, r: 4 }) + rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, { stroke: GOLD_LO, sw: 4 }) + d + at({ clip: id }, a) + rect(-w / 2 + 22, -h / 2 + 22, w - 44, h - 44, { sw: 4 });
}
// Arched window with gold frame. Origin = bottom centre. view = svg drawn in a (w x h) box from its top-left.
export function archWindow(w = 300, h = 520, { view = '', curtains = '#b8463c' } = {}) {
  const r = w / 2, d = `M${-r},0 L${-r},${-h + r} A${r},${r} 0 0 1 ${r},${-h + r} L${r},0 Z`;
  const id = 'aw' + Math.round(w * 7 + h * 3);
  let s = path(d.replace(/(-?\d+(\.\d+)?)/g, (m) => m), { fill: GOLD, sw: 6 });
  s += `<clipPath id="${id}"><path d="M${-r + 18},-14 L${-r + 18},${-h + r} A${r - 18},${r - 18} 0 0 1 ${r - 18},${-h + r} L${r - 18},-14 Z"/></clipPath>`;
  s += `<g clip-path="url(#${id})">${at({ x: -r, y: -h }, view)}</g>`;
  s += path(`M${-r + 18},-14 L${-r + 18},${-h + r} A${r - 18},${r - 18} 0 0 1 ${r - 18},${-h + r} L${r - 18},-14 Z`, { sw: 5 });
  s += line(0, -14, 0, -h + 18, { sw: 6, stroke: GOLD }) + line(-r + 18, -h * 0.45, r - 18, -h * 0.45, { sw: 6, stroke: GOLD });
  s += rect(-r - 20, -6, w + 40, 24, { fill: CREAM2, sw: 5, r: 4 });
  if (curtains) for (const sd of [-1, 1]) s += path(`M${sd * (r + 6)},${-h + 10} C${sd * (r - 40)},${-h * 0.6} ${sd * (r - 30)},${-h * 0.3} ${sd * (r + 10)},10 L${sd * (r + 70)},10 C${sd * (r + 60)},${-h * 0.4} ${sd * (r + 66)},${-h * 0.7} ${sd * (r + 70)},${-h - 20} Z`, { fill: curtains, sw: 5 }) +
    path(`M${sd * (r + 20)},${-h * 0.7} C${sd * (r + 10)},${-h * 0.5} ${sd * (r + 14)},${-h * 0.3} ${sd * (r + 30)},0`, { stroke: tone(curtains, -0.3), sw: 4 });
  return s;
}
// The gilded Mar-a-Lago room: cream walls with gold pilasters and a coffered gold ceiling band, arched windows onto
// palms, a chandelier, a marble floor and a red rug. Full frame. opts: floorY, wins (x list), chand (x or null), frameX.
export function goldRoom({ t = 0, floorY = 1250, wins = [230, 850], chand = 540, frameX = null, dusk = 0, rugW = 900 } = {}) {
  let s = rect(X0, 0, XW, floorY, { fill: CREAM, stroke: 'none' });
  // damask dots
  for (let y = 360; y < floorY - 120; y += 90) for (let x = -40 + (y / 90 % 2) * 45; x < W + 60; x += 90) s += path(`M${x},${y - 12} L${x + 10},${y} L${x},${y + 12} L${x - 10},${y} Z`, { fill: CREAM2, stroke: 'none' });
  // ceiling band
  s += rect(X0, 0, XW, 250, { fill: '#e8cf8e', stroke: 'none' }) + line(X0, 250, W + 300, 250, { sw: 7 });
  for (let x = -60; x < W + 100; x += 150) s += rect(x, 40, 120, 160, { fill: '#e0c070', sw: 4, r: 4 }) + rect(x + 16, 56, 88, 128, { stroke: GOLD_LO, sw: 3, r: 2 });
  s += rect(X0, 228, XW, 22, { fill: GOLD, stroke: 'none' }) + line(X0, 228, W + 300, 228, { sw: 4 });
  // pilasters
  for (let x = -20; x < W + 100; x += 310) s += rect(x - 26, 250, 52, floorY - 250, { fill: '#f4ead2', sw: 5 }) + rect(x - 16, 270, 32, floorY - 300, { stroke: GOLD, sw: 4 }) + rect(x - 34, 250, 68, 24, { fill: GOLD, sw: 4 });
  for (const x of wins) s += at({ x, y: floorY - 260 }, archWindow(300, 560, { view: palmView(300, 560, { t, dusk }) }));
  if (frameX !== null) s += at({ x: frameX, y: 640 }, giltFrame(250, 190));
  // wainscot
  s += rect(X0, floorY - 230, XW, 230, { fill: '#ead9b0', stroke: 'none' }) + line(X0, floorY - 230, W + 300, floorY - 230, { sw: 5 });
  for (let x = -60; x < W + 100; x += 200) s += rect(x, floorY - 200, 160, 160, { stroke: GOLD_LO, sw: 3, r: 4 });
  s += rect(X0, floorY - 20, XW, 20, { fill: GOLD, stroke: 'none' }) + line(X0, floorY - 20, W + 300, floorY - 20, { sw: 4 });
  // marble floor
  s += rect(X0, floorY, XW, H - floorY, { fill: '#e8e0d0', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  for (let i = -8; i < 14; i++) s += line(540 + i * 140, floorY, 540 + i * 420, H, { stroke: 'rgba(0,0,0,0.08)', sw: 4 });
  for (const y of [floorY + 90, floorY + 250, floorY + 470]) s += line(X0, y, W + 300, y, { stroke: 'rgba(0,0,0,0.08)', sw: 4 });
  s += at({ x: 540, y: floorY + 260 }, path(`M${-rugW / 2 + 70},-120 L${rugW / 2 - 70},-120 L${rugW / 2},160 L${-rugW / 2},160 Z`, { fill: '#9e2f2c', sw: 5 }) + path(`M${-rugW / 2 + 110},-96 L${rugW / 2 - 110},-96 L${rugW / 2 - 46},136 L${-rugW / 2 + 46},136 Z`, { stroke: GOLD, sw: 6 }));
  if (chand !== null) s += at({ x: chand, y: 250 }, chandelier({ t, drop: 60, w: 300 }));
  return s;
}

// ---------------------------------------------------------------- the book
// Trump's coffee-table book, open. Origin = bottom centre of the spine. w = width of both pages. pageL/pageR = svg in a
// page box (origin = page centre, page size pw x ph). tilt bends the pages a little.
export function bigBook({ w = 760, h = 520, pageL = '', pageR = '', cover = '#1d2a4e' } = {}) {
  const pw = w / 2 - 20, ph = h - 40;
  let s = path(`M${-w / 2 - 18},${-h - 6} L${w / 2 + 18},${-h - 6} L${w / 2 + 22},12 L${-w / 2 - 22},12 Z`, { fill: cover, sw: 6 });
  s += path(`M${-w / 2 - 18},${-h - 6} L${w / 2 + 18},${-h - 6}`, { stroke: GOLD, sw: 5 }) + path(`M${-w / 2 - 20},4 L${w / 2 + 20},4`, { stroke: GOLD, sw: 5 });
  // pages (stacked edges)
  for (let i = 3; i >= 0; i--) {
    const o = i * 5;
    s += path(`M0,${-h + 10 + o * 0.4} C${-w * 0.18},${-h - 6 + o} ${-w * 0.36},${-h + o} ${-w / 2 + 4 - o * 0.3},${-h + 6 + o} L${-w / 2 + 4 - o * 0.3},${-6 + o * 0.6} C${-w * 0.36},${-12 + o} ${-w * 0.18},${-18 + o} 0,${-4 + o * 0.4} Z`, { fill: i ? '#eee6d2' : '#fffdf6', sw: i ? 3 : 5 });
    s += path(`M0,${-h + 10 + o * 0.4} C${w * 0.18},${-h - 6 + o} ${w * 0.36},${-h + o} ${w / 2 - 4 + o * 0.3},${-h + 6 + o} L${w / 2 - 4 + o * 0.3},${-6 + o * 0.6} C${w * 0.36},${-12 + o} ${w * 0.18},${-18 + o} 0,${-4 + o * 0.4} Z`, { fill: i ? '#eee6d2' : '#fffdf6', sw: i ? 3 : 5 });
  }
  s += path(`M0,${-h + 10} L0,-4`, { stroke: 'rgba(0,0,0,0.25)', sw: 10 }) + line(0, -h + 10, 0, -4, { sw: 3 });
  s += at({ x: -w / 4 - 2, y: -h / 2 - 6 }, pageL) + at({ x: w / 4 + 2, y: -h / 2 - 6 }, pageR);
  return s;
}
// The book closed, front cover toward camera: navy with gold lettering. Origin = centre. The title is the book's own name.
export function bookCover({ w = 300, h = 380, title = true } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 10, w, h, { fill: '#e9e2cf', sw: 5, r: 4 }) + rect(-w / 2, -h / 2, w, h, { fill: '#1d2a4e', sw: 6, r: 6 });
  s += rect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, { stroke: GOLD, sw: 4, r: 4 });
  if (title) s += text('SAVE', 0, -h * 0.17, { size: w * 0.2, font: 'print', fill: GOLD_HI, weight: 700 }) + text('AMERICA', 0, h * 0.02, { size: w * 0.2, font: 'print', fill: GOLD_HI, weight: 700 });
  s += path(`M${-w * 0.2},${h * 0.2} L${-w * 0.07},${h * 0.2} L0,${h * 0.12} L${w * 0.07},${h * 0.2} L${w * 0.2},${h * 0.2}`, { stroke: C.red, sw: 6 });
  for (let i = 0; i < 5; i++) s += circle(-w * 0.2 + i * w * 0.1, h * 0.31, 6, { fill: '#fbf8f0', stroke: 'none' });
  return s;
}
// Lines of caption text in a page box (origin = page centre).
export function pageLines(pw = 300, ph = 400, { n = 7, y0 = -40, seed = 1, color = 'rgba(28,27,34,0.55)', p = 1 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const L = (pw - 70) * (0.6 + rnd(seed + i) * 0.4) * clamp(p * n - i);
    if (L > 2) s += line(-pw / 2 + 34, y0 + i * 34, -pw / 2 + 34 + L, y0 + i * 34, { stroke: color, sw: 7 });
  }
  return s;
}

// ---------------------------------------------------------------- bars
// An iron cell door. Origin = top centre; w x h. Drops from above: the caller moves it.
export function cellBars({ w = 420, h = 760, n = 6 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) { const x = -w / 2 + 20 + i * (w - 40) / (n - 1); s += rect(x - 11, 0, 22, h, { fill: '#5b5a60', sw: 5, r: 8 }) + line(x - 3, 10, x - 3, h - 10, { stroke: '#8d8a86', sw: 4 }); }
  for (const y of [40, h * 0.5, h - 50]) s += rect(-w / 2, y - 16, w, 32, { fill: '#4b4a52', sw: 5, r: 6 }) + line(-w / 2 + 8, y - 6, w / 2 - 8, y - 6, { stroke: '#7a7880', sw: 3 });
  s += rect(w / 2 - 70, h * 0.5 - 40, 60, 80, { fill: '#3a3942', sw: 5, r: 6 }) + circle(w / 2 - 40, h * 0.5, 10, { fill: INK, stroke: 'none' });
  return s;
}

// ---------------------------------------------------------------- dining
// The long dinner table seen from the front. Origin = centre of the table top's front edge. w wide.
export function dinnerTable({ w = 980, t = 0, served = 1, candles = true } = {}) {
  let s = rect(-w / 2, -40, w, 40, { fill: '#fbf8f0', sw: 6 });
  s += path(`M${-w / 2},0 L${w / 2},0 L${w / 2 + 10},220 L${-w / 2 - 10},220 Z`, { fill: '#fbf8f0', sw: 6 });
  for (let i = 1; i < 8; i++) s += path(`M${-w / 2 + i * w / 8},6 q-6,100 -2,210`, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  s += path(`M${-w / 2 - 10},220 ` + Array.from({ length: 12 }, (_, i) => `q${(w + 20) / 24},16 ${(w + 20) / 12},0`).join(' '), { stroke: GOLD, sw: 6 });
  // plates and glasses
  for (const px of [-w * 0.3, w * 0.3]) {
    s += ellipse(px, -40, 110, 22, { fill: '#ffffff', sw: 5 }) + ellipse(px, -42, 70, 13, { stroke: GOLD, sw: 4 });
    if (served > 0) s += at({ x: px, y: -52, s: served }, ellipse(0, 0, 50, 14, { fill: '#c0703a', sw: 4 }) + path('M-30,-6 q12,-16 24,-2 q12,-14 26,2', { fill: '#5f9a3a', sw: 3 }));
    s += line(px - 140, -40, px - 140, -100, { sw: 4, stroke: '#8d8a86' }) + line(px + 140, -40, px + 140, -100, { sw: 4, stroke: '#8d8a86' });
    s += path(`M${px + 175},-44 L${px + 175},-90 M${px + 160},-140 Q${px + 160},-92 ${px + 175},-92 Q${px + 190},-92 ${px + 190},-140 Z`, { fill: 'rgba(220,240,255,0.7)', sw: 4 }) + ellipse(px + 175, -44, 16, 5, { fill: '#fff', sw: 3 });
  }
  if (candles) s += at({ y: -40 }, candelabra({ t }));
  return s;
}
// A gold candelabra. Origin = its foot.
export function candelabra({ t = 0, h = 230 } = {}) {
  let s = path('M-40,0 L40,0 L18,-20 L-18,-20 Z', { fill: GOLD, sw: 5 }) + rect(-8, -h + 60, 16, h - 80, { fill: GOLD, sw: 5 });
  s += path(`M-90,${-h + 70} Q0,${-h + 150} 90,${-h + 70}`, { stroke: GOLD_LO, sw: 12 }) + path(`M-90,${-h + 70} Q0,${-h + 150} 90,${-h + 70}`, { stroke: GOLD, sw: 6 });
  for (const x of [-90, 0, 90]) {
    const y = x ? -h + 70 : -h + 60;
    s += rect(x - 10, y - 70, 20, 70, { fill: '#fbf8f0', sw: 4 }) + `<ellipse cx="${x}" cy="${y - 92}" rx="40" ry="50" fill="#ffe7a0" opacity="0.5" filter="url(#glow)"/>` + ellipse(x, y - 88 + wob(t, 7, x) * 2, 9, 16, { fill: '#ffc23a', sw: 3 });
  }
  return s;
}
// A gilded dining chair back, seen from the front. Origin = floor centre.
export function giltChair({ h = 560, seat = '#9e2f2c' } = {}) {
  return path(`M-90,0 L-90,${-h * 0.45} L90,${-h * 0.45} L90,0`, { stroke: GOLD, sw: 14 }) + path(`M-80,${-h * 0.45} L-86,${-h + 40} Q0,${-h - 40} 86,${-h + 40} L80,${-h * 0.45} Z`, { fill: GOLD, sw: 6 }) +
    path(`M-56,${-h * 0.5} L-60,${-h + 60} Q0,${-h - 6} 60,${-h + 60} L56,${-h * 0.5} Z`, { fill: seat, sw: 5 });
}
// A silver cloche over a plate; lift 0..1. Origin = plate centre.
export function cloche({ lift = 0, w = 130 } = {}) {
  let s = ellipse(0, 0, w * 0.9, w * 0.2, { fill: '#ffffff', sw: 5 });
  if (lift > 0) s += at({ y: -6 }, ellipse(0, 0, 50, 14, { fill: '#c0703a', sw: 4 }) + path('M-30,-6 q12,-16 24,-2 q12,-14 26,2', { fill: '#5f9a3a', sw: 3 }));
  s += at({ y: -lift * 160, r: lift * 18, x: lift * 60 }, path(`M${-w * 0.75},0 Q${-w * 0.75},${-w * 0.9} 0,${-w * 0.9} Q${w * 0.75},${-w * 0.9} ${w * 0.75},0 Z`, { fill: '#cfd3da', sw: 5 }) +
    path(`M${-w * 0.45},${-w * 0.25} Q${-w * 0.45},${-w * 0.65} ${-w * 0.1},${-w * 0.75}`, { stroke: '#ffffff', sw: 7, op: 0.8 }) + circle(0, -w * 0.95, 14, { fill: '#cfd3da', sw: 5 }));
  return s;
}

// ---------------------------------------------------------------- 2021: the Facebook ban
// A giant phone. Origin = centre. content = svg in screen coordinates (origin = screen top-left, sw x sh).
export function bigPhone({ w = 520, h = 980, content = '', color = '#2a2932' } = {}) {
  const sw = w - 44, sh = h - 120, [d, id] = clipRect(-sw / 2, -sh / 2 + 6, sw, sh, 18);
  return rect(-w / 2 + 14, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 64 }) + rect(-w / 2, -h / 2, w, h, { fill: color, r: 60 }) +
    d + at({ clip: id }, at({ x: -sw / 2, y: -sh / 2 + 6 }, rect(0, 0, sw, sh, { fill: '#f0f2f5', stroke: 'none' }) + content)) + rect(-sw / 2, -sh / 2 + 6, sw, sh, { sw: 4, r: 18 }) +
    rect(-50, -h / 2 + 22, 100, 18, { fill: '#111', stroke: 'none', r: 9 }) + rect(-70, h / 2 - 40, 140, 10, { fill: '#555', stroke: 'none', r: 5 });
}
// The Facebook profile page inside the phone (screen sw x sh). face = svg of the profile picture (drawn in a
// circle of r 90 at its centre). banned 0..1 greys it out.
export function fbProfile(sw = 476, sh = 860, { face = '', banned = 0 } = {}) {
  let s = rect(0, 0, sw, 96, { fill: '#ffffff', stroke: 'none' }) + at({ x: 56, y: 48 }, fbBadge(30, { sw: 4 }));
  s += rect(100, 26, sw - 130, 44, { fill: '#f0f2f5', stroke: 'none', r: 22 });
  // cover photo: stripes of a flag
  s += rect(0, 96, sw, 220, { fill: '#c9d6ea', stroke: 'none' });
  for (let i = 0; i < 6; i++) s += rect(0, 96 + i * 37, sw, 18, { fill: '#e7b2ad', stroke: 'none', op: 0.6 });
  const [d, id] = clipRect(sw / 2 - 90, 226, 180, 180, 90);
  s += circle(sw / 2, 316, 96, { fill: '#ffffff', stroke: 'none' }) + d + at({ clip: id }, rect(sw / 2 - 90, 226, 180, 180, { fill: '#bfe3f2', stroke: 'none' }) + at({ x: sw / 2, y: 316 }, face)) + circle(sw / 2, 316, 90, { sw: 5 });
  s += rect(sw / 2 - 120, 430, 240, 26, { fill: '#1c1b22', stroke: 'none', r: 13, op: 0.8 }) + rect(sw / 2 - 80, 470, 160, 16, { fill: '#8d8a86', stroke: 'none', r: 8 });
  s += rect(40, 510, sw - 80, 50, { fill: FB_BLUE, stroke: 'none', r: 10 }) + rect(sw / 2 - 60, 530, 120, 12, { fill: '#ffffff', stroke: 'none', r: 6 });
  for (let k = 0; k < 2; k++) {
    const y = 590 + k * 150;
    s += rect(20, y, sw - 40, 134, { fill: '#ffffff', stroke: 'none', r: 12 }) + circle(60, y + 36, 22, { fill: '#c9d6ea', stroke: 'none' });
    s += rect(96, y + 24, 150, 12, { fill: '#1c1b22', stroke: 'none', r: 6, op: 0.7 }) + rect(40, y + 74, sw - 120, 10, { fill: '#8d8a86', stroke: 'none', r: 5 }) + rect(40, y + 98, sw - 180, 10, { fill: '#8d8a86', stroke: 'none', r: 5 });
  }
  if (banned > 0) s += rect(0, 0, sw, sh, { fill: '#6b6a70', stroke: 'none', op: 0.62 * banned });
  return s;
}
// Chains crossing in an X with a padlock at the middle. Origin = centre. p 0..1 slams them in.
export function chainsLock({ w = 520, h = 760, p = 1 } = {}) {
  if (p <= 0) return '';
  let s = '';
  for (const sd of [-1, 1]) {
    const n = 13;
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1) - 0.5, x = sd * k * w * p, y = k * h * p, r = Math.atan2(h, sd * w) * 180 / Math.PI;
      s += at({ x, y, r: r + (i % 2 ? 90 : 0) }, ellipse(0, 0, 30, 16, { stroke: '#8d8a86', sw: 13 }) + ellipse(0, 0, 30, 16, { stroke: '#c9c6c0', sw: 5 }));
    }
  }
  const sc = 1 + (1 - p) * 0.8;
  s += at({ s: sc * 1.4 }, path('M-38,-30 L-38,-70 A38,38 0 0 1 38,-70 L38,-30', { sw: 18, stroke: '#8d8a86' }) + path('M-38,-30 L-38,-70 A38,38 0 0 1 38,-70 L38,-30', { sw: 5 }) +
    rect(-62, -34, 124, 100, { fill: '#e0b44c', r: 14 }) + rect(-62, -34, 124, 22, { fill: '#f2d27a', stroke: 'none', r: 10 }) + circle(0, 8, 13, { fill: INK, stroke: 'none' }) + rect(-5, 10, 10, 28, { fill: INK, stroke: 'none' }));
  return s;
}
// A flat TV on a stand. Origin = bottom centre of the stand. content in screen coords (w-40 x h-40 from top-left).
export function tv({ w = 420, h = 260, content = '' } = {}) {
  const [d, id] = clipRect(-w / 2 + 20, -h - 80 + 20, w - 40, h - 40, 4);
  return rect(-12, -80, 24, 80, { fill: '#3a3942', sw: 5 }) + rect(-90, -12, 180, 14, { fill: '#3a3942', sw: 5, r: 6 }) + rect(-w / 2, -h - 80, w, h, { fill: '#1c1b22', r: 12 }) +
    d + at({ clip: id }, at({ x: -w / 2 + 20, y: -h - 60 }, content)) + rect(-w / 2 + 20, -h - 60, w - 40, h - 40, { sw: 4, r: 4 });
}
// The U.S. Capitol at a glance (for a TV screen). Origin = bottom centre.
export function capitolMini(w = 300, { col = '#efe9dc', shade = '#cfc6b4' } = {}) {
  const k = w / 300;
  let s = rect(-150 * k, -60 * k, 300 * k, 60 * k, { fill: col, sw: 4 });
  for (let i = 0; i < 9; i++) s += rect((-140 + i * 32) * k, -50 * k, 18 * k, 36 * k, { fill: shade, stroke: 'none' });
  s += rect(-56 * k, -84 * k, 112 * k, 24 * k, { fill: col, sw: 4 }) + path(`M${-60 * k},${-84 * k} L0,${-104 * k} L${60 * k},${-84 * k} Z`, { fill: col, sw: 4 });
  s += rect(-44 * k, -132 * k, 88 * k, 30 * k, { fill: col, sw: 4 });
  for (let i = 0; i < 8; i++) s += line((-38 + i * 10.8) * k, -128 * k, (-38 + i * 10.8) * k, -106 * k, { sw: 2.5, op: 0.6 });
  s += path(`M${-52 * k},${-132 * k} C${-52 * k},${-200 * k} ${52 * k},${-200 * k} ${52 * k},${-132 * k} Z`, { fill: col, sw: 4 });
  for (const x of [-26, 0, 26]) s += path(`M${x * k},${-134 * k} Q${x * 0.4 * k},${-170 * k} 0,${-182 * k}`, { stroke: shade, sw: 3 });
  s += rect(-8 * k, -198 * k, 16 * k, 18 * k, { fill: col, sw: 3 }) + line(0, -198 * k, 0, -214 * k, { sw: 3 }) + circle(0, -216 * k, 5 * k, { fill: col, sw: 2.5 });
  return s;
}

// ---------------------------------------------------------------- the lawsuit
// A federal courthouse front: steps, columns, pediment. Full frame. floorY = top of the plaza.
export function courthouse({ t = 0, floorY = 1260 } = {}) {
  let s = at({ x: X0, y: 0 }, sky(XW, 700, { t }));
  s += rect(X0, 120, XW, floorY - 120, { fill: '#e7e0d0', stroke: 'none' });
  s += path(`M-40,330 L540,130 L1120,330 Z`, { fill: '#efe9dc', sw: 7 }) + path(`M90,300 L540,165 L990,300 Z`, { stroke: '#cfc6b4', sw: 5 });
  s += rect(-60, 330, 1200, 60, { fill: '#e2dacb', sw: 6 }) + line(-60, 360, 1140, 360, { stroke: '#cfc6b4', sw: 4 });
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 192;
    s += rect(x - 46, 390, 92, floorY - 560, { fill: '#f4efe4', sw: 6 }) + rect(x - 60, 390, 120, 30, { fill: '#e2dacb', sw: 5 });
    for (let j = -2; j <= 2; j++) if (j) s += line(x + j * 16, 430, x + j * 16, floorY - 190, { stroke: '#cfc6b4', sw: 4 });
    s += rect(x - 60, floorY - 200, 120, 30, { fill: '#e2dacb', sw: 5 });
  }
  s += rect(X0, floorY - 170, XW, 170, { fill: '#d7cfbf', stroke: 'none' });
  for (let i = 0; i < 4; i++) s += line(X0, floorY - 170 + i * 44, W + 300, floorY - 170 + i * 44, { sw: 5 });
  s += rect(X0, floorY, XW, H - floorY, { fill: '#cfc7b6', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  for (let i = -6; i < 12; i++) s += line(540 + i * 160, floorY, 540 + i * 380, H, { stroke: 'rgba(0,0,0,0.07)', sw: 4 });
  return s;
}
// A thick lawsuit with the Facebook badge on the cover and a clipped photo of Zuckerberg (photo = svg, 150x180 box).
// Origin = centre. photoP 0..1 drops the photo on.
export function lawsuit({ w = 420, h = 540, badge = 1, photo = '', photoP = 0 } = {}) {
  let s = rect(-w / 2 + 18, -h / 2 + 18, w, h, { fill: '#e3ded2', sw: 6, r: 6 }) + rect(-w / 2 + 9, -h / 2 + 9, w, h, { fill: '#efebe0', sw: 5, r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 6, r: 6 });
  s += rect(-w / 2 + 40, -h / 2 + 40, w - 80, 22, { fill: INK, stroke: 'none', r: 11, op: 0.8 });
  for (let i = 0; i < 9; i++) s += line(-w / 2 + 40, -h / 2 + 100 + i * 30, w / 2 - 40 - (i % 3) * 50, -h / 2 + 100 + i * 30, { stroke: 'rgba(0,0,0,0.3)', sw: 5 });
  if (badge > 0) s += at({ x: -w / 2 + 110, y: h / 2 - 120, s: badge }, fbBadge(70));
  s += line(-w / 2 - 4, h * 0.02, w / 2 + 4, h * 0.02, { stroke: C.red, sw: 0 });
  if (photoP > 0) s += at({ x: w / 2 - 110, y: h / 2 - 150 + (1 - photoP) * -200, r: 6 * photoP, op: Math.min(1, photoP * 2) },
    rect(-85, -105, 170, 210, { fill: '#ffffff', sw: 5, r: 4 }) + at({ x: 0, y: -10 }, photo) + path('M-30,-118 L-30,-80 Q-30,-70 -20,-70 L-14,-70 Q-4,-70 -4,-80 L-4,-122', { stroke: '#8d8a86', sw: 6 }));
  return s;
}

// ---------------------------------------------------------------- Meta's office
// Zuckerberg's office at Meta: a glass wall onto trees, the Meta mark on the wall, a desk, shelves. Full frame.
export function metaOffice({ t = 0, floorY = 1250, signX = 540, signY = 470, bars = 0, winX = 760 } = {}) {
  let s = rect(X0, 0, XW, floorY, { fill: '#e6e9ee', stroke: 'none' });
  s += rect(X0, 0, XW, 200, { fill: '#d4d9e1', stroke: 'none' }) + line(X0, 200, W + 300, 200, { sw: 6 });
  for (let x = -80; x < W + 100; x += 160) s += rect(x, 70, 110, 22, { fill: '#fbf8f0', sw: 4, r: 11 });
  // glass wall with trees outside
  const gx = winX - 260, gw = 520, gy = 260, gh = floorY - 330;
  const [d, id] = clipRect(gx, gy, gw, gh, 2);
  let view = rect(gx, gy, gw, gh, { fill: '#b9dcef', stroke: 'none' });
  for (let i = 0; i < 5; i++) { const x = gx + 40 + i * 110, y = gy + gh * 0.55; view += rect(x - 8, y, 16, gh, { fill: '#7a5a3a', stroke: 'none' }) + circle(x, y - 10, 70 + rnd(i) * 20, { fill: i % 2 ? '#5f9a4a' : '#4f8a3a', sw: 5 }); }
  view += rect(gx, gy + gh * 0.82, gw, gh, { fill: '#8fb86a', stroke: 'none' });
  // bars of shadow (window mullions turning into prison bars)
  s += d + at({ clip: id }, view) + rect(gx, gy, gw, gh, { sw: 7 });
  for (let i = 1; i < 4; i++) s += line(gx + i * gw / 4, gy, gx + i * gw / 4, gy + gh, { sw: 8, stroke: '#9aa3ae' }) + line(gx + i * gw / 4, gy, gx + i * gw / 4, gy + gh, { sw: 3 });
  // the Meta sign
  s += at({ x: signX, y: signY }, rect(-150, -90, 300, 180, { fill: '#ffffff', sw: 6, r: 18 }) + metaMark(110));
  // a shelf with things
  s += at({ x: 130, y: 760 }, rect(-110, 0, 220, 18, { fill: '#c9c2b4', sw: 5 }) + rect(-90, -80, 36, 80, { fill: C.blue, sw: 4 }) + rect(-50, -96, 30, 96, { fill: C.orange, sw: 4 }) + rect(-16, -70, 34, 70, { fill: '#e9e4d8', sw: 4 }) + ellipse(60, -40, 40, 40, { fill: '#5f9a4a', sw: 4 }) + rect(40, -10, 40, 10, { fill: '#c06a45', sw: 3 }));
  s += rect(X0, floorY, XW, H - floorY, { fill: '#b9b2a6', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  for (let i = 0; i < 8; i++) s += line(X0, floorY + 60 + i * i * 22, W + 300, floorY + 60 + i * i * 22, { stroke: 'rgba(0,0,0,0.07)', sw: 4 });
  if (bars > 0) for (let i = 0; i < 7; i++) {
    const x = 60 + i * 160;
    s += path(`M${x},${floorY + 600} L${x + 200},0 L${x + 250},0 L${x + 50},${floorY + 600} Z`, { fill: '#1c1b22', stroke: 'none', op: 0.22 * bars });
  }
  return s;
}
// A big "FACT CHECK" banner sign on two cables. Origin = top centre of the cables; fall 0..1 drops it (swing + drop).
export function factSign({ w = 620, h = 150, fall = 0 } = {}) {
  const y = 120 + ease.in(clamp(fall)) * 1200, r = fall > 0 ? Math.min(1, fall * 3) * -14 : 0;
  let s = fall < 0.05 ? line(-w / 2 + 40, 0, -w / 2 + 40, 120, { sw: 4 }) + line(w / 2 - 40, 0, w / 2 - 40, 120, { sw: 4 }) : line(w / 2 - 40, 0, w / 2 - 40, 120 + fall * 60, { sw: 4 });
  s += at({ y, r }, rect(-w / 2, 0, w, h, { fill: '#ffffff', sw: 6, r: 12 }) + circle(-w / 2 + 80, h / 2, 46, { fill: C.green, sw: 5 }) + path(`M${-w / 2 + 58},${h / 2} l16,18 l30,-36`, { stroke: '#ffffff', sw: 10 }) +
    text('FACT CHECK', 50, h / 2 + 26, { size: 76, font: 'print', weight: 700, fill: INK }));
  return s;
}
// A desk with a monitor and a magnifier on it. Origin = floor centre front.
export function checkDesk({ w = 300, screen = '#dfe9f6', mag = 1 } = {}) {
  let s = rect(-w / 2, -200, w, 26, { fill: '#e9e4d8', sw: 5 }) + line(-w / 2 + 20, -174, -w / 2 + 20, 0, { sw: 8 }) + line(w / 2 - 20, -174, w / 2 - 20, 0, { sw: 8 });
  s += rect(-70, -330, 140, 100, { fill: screen, sw: 5, r: 6 }) + rect(-8, -230, 16, 30, { fill: '#8d8a86', sw: 4 });
  for (let i = 0; i < 3; i++) s += rect(-54, -312 + i * 26, 70 + (i % 2) * 30, 10, { fill: '#8d8a86', stroke: 'none', r: 5 });
  if (mag) s += at({ x: w / 2 - 60, y: -222, r: -30 }, circle(0, 0, 26, { fill: 'rgba(200,230,250,0.6)', sw: 6 }) + line(18, 18, 50, 50, { sw: 10 }));
  return s;
}
// A cardboard box of desk things. Origin = bottom centre.
export function exitBox({ w = 150, h = 100 } = {}) {
  return rect(-w / 2, -h, w, h, { fill: '#c99a62', sw: 5 }) + path(`M${-w / 2},${-h} L${-w / 2 - 20},${-h - 30} M${w / 2},${-h} L${w / 2 + 20},${-h - 30}`, { sw: 5 }) +
    rect(-w / 2 + 16, -h - 40, 30, 50, { fill: C.blue, sw: 4 }) + at({ x: 20, y: -h - 10, r: -30 }, circle(0, 0, 18, { fill: 'rgba(200,230,250,0.6)', sw: 5 }) + line(12, 12, 34, 34, { sw: 7 })) + ellipse(w / 2 - 30, -h - 20, 22, 22, { fill: '#5f9a4a', sw: 4 });
}

// ---------------------------------------------------------------- election night
// A dark campaign stage with rows of U.S. flags, light rigs and a podium. Full frame.
export function electionStage({ t = 0, floorY = 1180, flash = 0 } = {}) {
  let s = rect(X0, 0, XW, H, { fill: '#1b2445', stroke: 'none' });
  s += rect(X0, 0, XW, 170, { fill: '#121833', stroke: 'none' }) + line(X0, 170, W + 300, 170, { sw: 5 });
  for (let x = -40; x < W + 60; x += 140) s += at({ x, y: 170 }, rect(-26, 0, 52, 40, { fill: '#2a2932', sw: 4 }) + circle(0, 50, 22, { fill: '#fff2b0', sw: 4 }) + `<ellipse cx="0" cy="260" rx="120" ry="260" fill="#fff2b0" opacity="${0.06 + 0.06 * flash}"/>`);
  // flags row
  for (let i = 0; i < 9; i++) {
    const x = -40 + i * 145, sw = Math.sin(t * 2 + i) * 6;
    s += line(x, floorY, x, 330, { sw: 8, stroke: '#c8a24a' }) + circle(x, 322, 10, { fill: '#e0b44c', sw: 4 });
    const fd = `M${x + 4},340 Q${x + 40},${352 + sw} ${x + 70},${360} L${x + 66},${640} Q${x + 36},${630 + sw} ${x + 4},${620} Z`;
    s += path(fd, { fill: '#f4ecd8', sw: 4 });
    for (let k = 0; k < 6; k++) s += path(`M${x + 4},${360 + k * 46} Q${x + 40},${372 + k * 46 + sw} ${x + 70},${380 + k * 46}`, { stroke: C.red, sw: 14 });
    s += path(`M${x + 4},340 Q${x + 22},${346 + sw * 0.5} ${x + 36},${350} L${x + 36},${470} L${x + 4},${462} Z`, { fill: C.blueDark, stroke: 'none' });
  }
  s += rect(X0, floorY - 40, XW, 40, { fill: '#2c3a6a', sw: 5 });
  s += rect(X0, floorY, XW, H - floorY, { fill: '#3a2a2a', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  for (let i = 0; i < 6; i++) s += line(X0, floorY + 40 + i * 30, W + 300, floorY + 40 + i * 30, { stroke: 'rgba(255,255,255,0.05)', sw: 4 });
  return s;
}
// A wooden podium with a microphone. Origin = floor centre. seal: false (no seal outside his term).
export function podium({ w = 260, h = 420, color = '#7a4a2c', mic = true } = {}) {
  let s = path(`M${-w / 2},-${h} L${w / 2},-${h} L${w / 2 - 24},0 L${-w / 2 + 24},0 Z`, { fill: color, sw: 6 });
  s += rect(-w / 2 - 16, -h - 24, w + 32, 30, { fill: tone(color, 0.25), sw: 5, r: 4 });
  s += path(`M${-w / 2 + 30},-${h - 40} L${w / 2 - 30},-${h - 40} L${w / 2 - 44},-40 L${-w / 2 + 44},-40 Z`, { stroke: tone(color, -0.3), sw: 4 });
  if (mic) s += path(`M-20,-${h + 20} Q-30,-${h + 90} -6,-${h + 130}`, { stroke: '#3a3942', sw: 6 }) + ellipse(-4, -h - 140, 13, 20, { fill: '#2a2932', sw: 4 });
  return s;
}

// ---------------------------------------------------------------- Mar-a-Lago from outside
// The house at dusk: cream walls, red-tiled roofs, the tower, arched lit windows, palms and the gate. Full frame.
export function maraExterior({ t = 0, floorY = 1230, gate = 0, glow = 1 } = {}) {
  let s = at({ x: X0, y: 0 }, sky(XW, floorY, { t, top: '#6c78b8', low: '#f2a46a' }));
  s += `<circle cx="860" cy="${floorY - 160}" r="150" fill="#ffd38a" opacity="0.5" filter="url(#glow)"/>`;
  const wall = '#f0dcc0', wall2 = '#e2c6a4', roof = '#c2553c';
  // main block
  s += rect(-60, 700, 1200, floorY - 700, { fill: wall, sw: 7 });
  s += path(`M-90,710 L540,600 L1170,710 Z`, { fill: roof, sw: 7 });
  for (let i = 0; i < 16; i++) s += line(-60 + i * 80, 706 - Math.max(0, 110 - Math.abs(-60 + i * 80 - 540) / 5.7), -80 + i * 80, 710, { stroke: tone(roof, -0.25), sw: 3 });
  // the tower
  s += rect(430, 340, 220, 380, { fill: wall2, sw: 7 }) + path(`M410,350 L540,250 L670,350 Z`, { fill: roof, sw: 7 });
  s += path('M470,560 L470,470 A70,70 0 0 1 610,470 L610,560 Z', { fill: '#ffe1a0', sw: 6 }) + line(540, 400, 540, 560, { sw: 5 });
  s += rect(450, 580, 180, 20, { fill: '#d9b25a', sw: 4 });
  // lit arched windows
  for (const x of [80, 230, 850, 1000]) for (const y of [820, 1010]) {
    s += path(`M${x - 40},${y + 80} L${x - 40},${y} A40,40 0 0 1 ${x + 40},${y} L${x + 40},${y + 80} Z`, { fill: glow ? '#ffd98a' : '#6c78b8', sw: 6 });
    s += line(x, y - 38, x, y + 80, { sw: 4 }) + line(x - 40, y + 30, x + 40, y + 30, { sw: 4 });
  }
  // the entrance arch with its doors
  s += path(`M420,${floorY} L420,900 A120,120 0 0 1 660,900 L660,${floorY} Z`, { fill: '#ffd98a', sw: 7 });
  const o = clamp(gate);
  s += path(`M430,${floorY} L430,900 A110,110 0 0 1 540,792 L${540 - 105 * o},${800 + 30 * o} L${540 - 105 * o},${floorY} Z`.replace(/L\d+\.?\d*,\d+\.?\d* L\d+/, (m) => m), { fill: '#7a4a2c', sw: 6 });
  s += path(`M650,${floorY} L650,900 A110,110 0 0 0 540,792 L${540 + 105 * o},${800 + 30 * o} L${540 + 105 * o},${floorY} Z`, { fill: '#7a4a2c', sw: 6 });
  if (o > 0.05) s += `<ellipse cx="540" cy="${floorY}" rx="${160 * o}" ry="60" fill="#ffe7a0" opacity="${0.6 * o}" filter="url(#glow)"/>`;
  // palms
  s += at({ x: 120, y: floorY + 40 }, palm({ h: 780, t, lean: -5, seed: 1 })) + at({ x: 980, y: floorY + 40 }, palm({ h: 820, t, lean: 6, seed: 4 }));
  // drive
  s += rect(X0, floorY, XW, H - floorY, { fill: '#d9cbb0', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  s += path(`M380,${floorY} L700,${floorY} L900,${H} L180,${H} Z`, { fill: '#c9b896', stroke: 'none' });
  for (const x of [-80, 1160]) s += at({ x, y: floorY + 20 }, ellipse(0, 0, 220, 90, { fill: '#5f9a4a', sw: 6 }));
  return s;
}

// ---------------------------------------------------------------- inauguration
// The Capitol's west front with the inaugural stands and bunting going up. Full frame.
export function capitolFront({ t = 0, floorY = 1260 } = {}) {
  let s = at({ x: X0, y: 0 }, sky(XW, floorY, { t, top: '#9ec4e2', low: '#e1eef5' }));
  s += at({ x: 540, y: 880, s: 3.1 }, capitolMini(300));
  // stands with bunting
  s += rect(-60, 880, 1200, floorY - 880, { fill: '#e7e0d0', sw: 7 });
  for (let i = 0; i < 4; i++) s += line(-60, 920 + i * 70, 1140, 920 + i * 70, { stroke: '#cfc6b4', sw: 5 });
  for (let i = 0; i < 8; i++) {
    const x = -40 + i * 160;
    s += path(`M${x},890 Q${x + 80},${980 + wob(t, 2, i) * 4} ${x + 160},890 Z`, { fill: C.blueDark, sw: 5 }) + path(`M${x + 14},896 Q${x + 80},${966} ${x + 146},896`, { stroke: '#fbf8f0', sw: 12 }) + path(`M${x + 24},900 Q${x + 80},${952} ${x + 136},900`, { stroke: C.red, sw: 12 });
  }
  s += rect(X0, floorY, XW, H - floorY, { fill: '#9fb87a', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  for (let i = 0; i < 6; i++) s += line(X0, floorY + 50 + i * i * 18, W + 300, floorY + 50 + i * i * 18, { stroke: 'rgba(0,0,0,0.06)', sw: 4 });
  return s;
}
// A tall wooden donation box draped in red, white and blue, with a slot. Origin = bottom centre.
export function fundBox({ w = 300, h = 360 } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#f4ecd8', sw: 6, r: 8 });
  for (let i = 0; i < 4; i++) s += rect(-w / 2 + 6, -h + 60 + i * 70, w - 12, 30, { fill: C.red, stroke: 'none' });
  s += rect(-w / 2 + 6, -h + 6, w - 12, 50, { fill: C.blueDark, stroke: 'none' });
  for (let i = 0; i < 6; i++) s += circle(-w / 2 + 34 + i * (w - 68) / 5, -h + 31, 6, { fill: '#fbf8f0', stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { sw: 6, r: 8 }) + rect(-w / 2 - 14, -h - 26, w + 28, 30, { fill: '#7a4a2c', sw: 5, r: 4 }) + rect(-90, -h - 18, 180, 14, { fill: INK, stroke: 'none', r: 7 });
  return s;
}
// The Capitol Rotunda: curved sandstone wall with pilasters and painting niches, the dome's ribs above. Full frame.
export function rotunda({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, 0, XW, H, { fill: '#e9dfc9', stroke: 'none' });
  // dome ribs and coffers (looking up the curve)
  s += rect(X0, 0, XW, 300, { fill: '#d9ccb0', stroke: 'none' });
  for (let i = -6; i < 14; i++) s += path(`M${540 + i * 120},300 Q${540 + i * 90},120 ${540 + i * 50},-40`, { stroke: '#bfae8a', sw: 8 });
  for (let r = 0; r < 3; r++) s += path(`M${X0},${250 - r * 80} Q540,${200 - r * 80} ${W + 300},${250 - r * 80}`, { stroke: '#bfae8a', sw: 6 });
  s += path(`M${X0},300 Q540,270 ${W + 300},300`, { stroke: INK, sw: 6 }) + path(`M${X0},330 Q540,300 ${W + 300},330 L${W + 300},300 Q540,270 ${X0},300 Z`, { fill: '#cbb995', sw: 5 });
  // the wall with niches and paintings
  for (let i = 0; i < 4; i++) {
    const x = 90 + i * 300;
    s += rect(x - 30, 330, 60, floorY - 330, { fill: '#efe7d4', sw: 5 }) + rect(x - 40, 330, 80, 26, { fill: '#d9ccb0', sw: 4 });
    if (i < 3) s += at({ x: x + 150, y: 640 }, rect(-110, -150, 220, 300, { fill: '#c9a46a', sw: 6, r: 4 }) + rect(-94, -134, 188, 268, { fill: '#6e6a52', sw: 4 }) +
      ellipse(-30, 30, 24, 60, { fill: '#8a7a5a', stroke: 'none' }) + ellipse(30, 40, 24, 56, { fill: '#7a5a4a', stroke: 'none' }) + rect(-94, 80, 188, 54, { fill: '#5a5440', stroke: 'none' }));
  }
  s += rect(X0, floorY - 120, XW, 120, { fill: '#ddd1b8', stroke: 'none' }) + line(X0, floorY - 120, W + 300, floorY - 120, { sw: 5 });
  s += rect(X0, floorY, XW, H - floorY, { fill: '#b9ab90', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  for (let i = -8; i < 14; i++) s += line(540 + i * 140, floorY, 540 + i * 400, H, { stroke: 'rgba(0,0,0,0.07)', sw: 4 });
  return s;
}
// A gold "reserved" chair with a red velvet seat, from the front (for the VIP row). Origin = floor centre.
export function vipChair({ h = 440 } = {}) {
  return path(`M-70,0 L-70,${-h * 0.42} M70,0 L70,${-h * 0.42}`, { stroke: GOLD, sw: 12 }) + rect(-84, -h * 0.46, 168, 30, { fill: '#9e2f2c', sw: 5, r: 8 }) +
    path(`M-66,${-h * 0.46} L-70,${-h + 40} Q0,${-h - 10} 70,${-h + 40} L66,${-h * 0.46} Z`, { fill: GOLD, sw: 6 }) + path(`M-44,${-h * 0.52} L-46,${-h + 70} Q0,${-h + 30} 46,${-h + 70} L44,${-h * 0.52} Z`, { fill: '#9e2f2c', sw: 4 });
}
// Velvet rope on two brass stanchions. Origin = left post foot. w = span.
export function velvetRope({ w = 360 } = {}) {
  const post = (x) => rect(x - 8, -200, 16, 200, { fill: GOLD, sw: 4 }) + circle(x, -210, 16, { fill: GOLD, sw: 4 }) + ellipse(x, 0, 40, 12, { fill: GOLD_LO, sw: 4 });
  return path(`M0,-190 Q${w / 2},-90 ${w},-190`, { stroke: '#7a1f24', sw: 20 }) + path(`M0,-190 Q${w / 2},-90 ${w},-190`, { stroke: '#b8463c', sw: 8 }) + post(0) + post(w);
}

// ---------------------------------------------------------------- the settlement (Oval Office, 29 Jan 2025)
// The Oval Office: curved cream wall, tall windows with gold curtains, flags behind the desk. Full frame.
export function ovalOffice({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, 0, XW, floorY, { fill: '#f1ead6', stroke: 'none' });
  s += rect(X0, 0, XW, 170, { fill: '#e6dcc0', stroke: 'none' }) + path(`M${X0},170 Q540,210 ${W + 300},170`, { stroke: INK, sw: 6 });
  for (let x = -60; x < W + 100; x += 120) s += path(`M${x},150 l20,-30 l20,30 Z`, { fill: '#d9ccb0', sw: 3 });
  for (const x of [200, 880]) {
    s += at({ x, y: 300 }, rect(-120, 0, 240, 640, { fill: GOLD_LO, sw: 6 }) + rect(-104, 16, 208, 608, { fill: '#cfe5f2', sw: 4 }) + line(0, 16, 0, 624, { sw: 5, stroke: '#fbf8f0' }) + line(-104, 220, 104, 220, { sw: 5, stroke: '#fbf8f0' }) + line(-104, 420, 104, 420, { sw: 5, stroke: '#fbf8f0' }));
    for (const sd of [-1, 1]) s += at({ x: x + sd * 140, y: 270 }, path(`M-40,0 L40,0 C50,240 30,460 46,700 L-46,700 C-30,460 -50,240 -40,0 Z`, { fill: '#e0b44c', sw: 6 }) + path('M-10,40 C0,260 -14,480 -4,690', { stroke: GOLD_LO, sw: 4 }));
  }
  // flags between the windows
  for (const [x, kind] of [[470, 'us'], [610, 'pres']]) {
    s += line(x, floorY - 60, x, 420, { sw: 10, stroke: '#c8a24a' }) + circle(x, 410, 12, { fill: '#e0b44c', sw: 4 });
    const f = kind === 'us' ? '#f4ecd8' : '#2c3a6a';
    s += path(`M${x},440 Q${x + 40},460 ${x + 34},560 Q${x + 50},700 ${x + 20},780 L${x},780 Z`, { fill: f, sw: 5 });
    if (kind === 'us') for (let k = 0; k < 5; k++) s += path(`M${x + 4},${470 + k * 62} Q${x + 30},${480 + k * 62} ${x + 34},${500 + k * 62}`, { stroke: C.red, sw: 12 });
  }
  s += rect(X0, floorY, XW, H - floorY, { fill: '#d8cba8', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  s += at({ x: 540, y: floorY + 360 }, ellipse(0, 0, 760, 260, { fill: '#e8dcb6', sw: 6 }) + ellipse(0, 0, 640, 200, { stroke: '#c9a46a', sw: 6 }));
  return s;
}
// The heavy carved desk, front view. Origin = floor centre.
export function resoluteDesk({ w = 760, h = 330 } = {}) {
  let s = rect(-w / 2 - 20, -h - 26, w + 40, 30, { fill: '#5a311d', sw: 6, r: 4 });
  s += rect(-w / 2, -h, w, h, { fill: '#6e3f26', sw: 6 });
  s += rect(-w * 0.18, -h + 40, w * 0.36, h - 40, { fill: '#5a311d', sw: 5 }) + ellipse(0, -h * 0.55, 60, 60, { fill: '#8a5a3a', sw: 5 }) + ellipse(0, -h * 0.55, 34, 34, { stroke: GOLD, sw: 4 });
  for (const sd of [-1, 1]) s += rect(sd * w * 0.34 - 90, -h + 40, 180, h - 70, { stroke: '#8a5a3a', sw: 5, r: 6 }) + rect(sd * w * 0.34 - 60, -h + 70, 120, h - 130, { stroke: '#4a2814', sw: 4, r: 4 });
  return s;
}
// A settlement agreement: Meta mark at the top, lines, two signature lines. sign 0..1 writes the signature. Origin = centre.
export function settlementDoc({ w = 380, h = 480, sign = 0, logo = true } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 5 });
  if (logo) s += at({ x: 0, y: -h / 2 + 62 }, metaMark(54));
  s += rect(-w / 2 + 50, -h / 2 + 110, w - 100, 16, { fill: INK, stroke: 'none', r: 8, op: 0.75 });
  for (let i = 0; i < 7; i++) s += line(-w / 2 + 40, -h / 2 + 160 + i * 28, w / 2 - 40 - (i % 3) * 40, -h / 2 + 160 + i * 28, { stroke: 'rgba(0,0,0,0.3)', sw: 4 });
  s += line(-w / 2 + 40, h / 2 - 60, -20, h / 2 - 60, { sw: 3 }) + line(30, h / 2 - 60, w / 2 - 40, h / 2 - 60, { sw: 3 });
  const sig = `M${-w / 2 + 50},${h / 2 - 74} c18,-50 30,-50 24,-4 c-4,30 22,-50 40,-34 c14,14 -8,30 14,20 c20,-10 26,-40 46,-14`;
  if (sign > 0) s += `<path d="${sig}" fill="none" stroke="${C.blueDark}" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - clamp(sign)}"/>`;
  s += path(`M60,${h / 2 - 76} c14,-30 26,-30 22,0 c-2,16 20,-30 34,-20 c10,8 30,-8 50,-6`, { stroke: '#3a3942', sw: 4 });
  return s;
}

// ---------------------------------------------------------------- the payout
// A model of a presidential library: columns, pediment, steps, a flag. Origin = bottom centre. word = carved name.
export function library({ w = 560, h = 420, fill = 0 } = {}) {
  let s = rect(-w / 2 - 30, -40, w + 60, 40, { fill: '#d7cfbf', sw: 5 }) + rect(-w / 2 - 15, -70, w + 30, 34, { fill: '#e2dacb', sw: 5 });
  s += rect(-w / 2, -h + 90, w, h - 160, { fill: '#efe9dc', sw: 6 });
  for (let i = 0; i < 6; i++) { const x = -w / 2 + 50 + i * (w - 100) / 5; s += rect(x - 22, -h + 120, 44, h - 200, { fill: '#fbf8f0', sw: 5 }) + line(x - 6, -h + 130, x - 6, -90, { stroke: '#d7cfbf', sw: 4 }); }
  s += rect(-w / 2 - 20, -h + 70, w + 40, 50, { fill: '#e2dacb', sw: 6 }) + text('LIBRARY', 0, -h + 108, { size: 40, font: 'print', weight: 700, fill: '#7a6a4a' });
  s += path(`M${-w / 2 - 30},${-h + 70} L0,${-h - 20} L${w / 2 + 30},${-h + 70} Z`, { fill: '#efe9dc', sw: 6 });
  s += line(0, -h - 20, 0, -h - 160, { sw: 6 }) + path(`M0,${-h - 160} L90,${-h - 140} L0,${-h - 110} Z`, { fill: C.red, sw: 4 }) + rect(0, -h - 160, 34, 22, { fill: C.blueDark, stroke: 'none' });
  if (fill > 0) s += `<ellipse cx="0" cy="${-h / 2}" rx="${w * 0.7}" ry="${h * 0.6}" fill="#fff2b0" opacity="${0.35 * fill}" filter="url(#glow)"/>`;
  return s;
}
// Meta's headquarters sign by the road (the Meta mark on a white board), with lawn and trees. Full frame.
export function metaHQ({ t = 0, floorY = 1250 } = {}) {
  let s = at({ x: X0, y: 0 }, sky(XW, floorY, { t }));
  for (let i = 0; i < 4; i++) s += rect(-60 + i * 300, 640 - (i % 2) * 60, 280, floorY - 640 + (i % 2) * 60, { fill: i % 2 ? '#d8dde6' : '#c9d0dc', sw: 6 }) +
    Array.from({ length: 4 }, (_, k) => rect(-30 + i * 300, 680 - (i % 2) * 60 + k * 120, 220, 70, { fill: '#9fc6e2', sw: 4 })).join('');
  for (const x of [40, 1040]) s += at({ x, y: floorY + 10 }, rect(-10, -260, 20, 260, { fill: '#7a5a3a', sw: 5 }) + circle(0, -300, 120, { fill: '#4f8a3a', sw: 6 }) + circle(-60, -240, 80, { fill: '#5f9a4a', sw: 6 }));
  s += rect(X0, floorY, XW, H - floorY, { fill: '#8fb86a', stroke: 'none' }) + line(X0, floorY, W + 300, floorY, { sw: 7 });
  // the sign
  s += at({ x: 540, y: floorY - 230 }, rect(-330, -380, 660, 330, { fill: '#ffffff', sw: 8, r: 24 }) + rect(-300, -50, 600, 50, { fill: '#8d8a86', sw: 6 }) + rect(-260, 0, 40, 270, { fill: '#8d8a86', sw: 6 }) + rect(220, 0, 40, 270, { fill: '#8d8a86', sw: 6 }) + at({ y: -215 }, metaMark(190)));
  return s;
}
