// Sets and props drawn for "ea-55-billion-buyout". Each function returns SVG around the origin named in its comment.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, flat, text, clipRect, lerp, clamp, rnd, rays } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { curtain, bigWindow, plant, wallClock } from '../../../engine/props/office.js';
import { eaLogo, eaPlaque } from './logos.js';

// ---------------------------------------------------------------- the auction room (hook, loop)
// Full-frame set: a deep red auction room with gold picture frames, a chandelier, tall curtains, wainscot panels and a
// carpet. floorY = where the wall meets the carpet.
export function auctionRoom({ t = 0, floorY = 1150, glow = 1 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#7a2c38', stroke: 'none' });
  // damask stripes on the wall
  for (let x = -40; x < W + 60; x += 90) s += rect(x, -100, 34, floorY + 100, { fill: '#6c2531', stroke: 'none' });
  // cornice
  s += rect(-100, 160, W + 200, 30, { fill: '#c9a24a', sw: 6 }) + rect(-100, 190, W + 200, 14, { fill: '#8a6a2a', stroke: 'none' });
  // wainscot
  const wy = floorY - 300;
  s += rect(-100, wy, W + 200, 300, { fill: '#4e1c26', sw: 7 }) + rect(-100, wy - 18, W + 200, 22, { fill: '#c9a24a', sw: 6 });
  for (let x = -20; x < W; x += 200) s += rect(x + 20, wy + 40, 160, 210, { stroke: '#3a141c', sw: 5, r: 6 }) + rect(x + 32, wy + 52, 136, 186, { stroke: 'rgba(255,220,160,0.12)', sw: 3, r: 4 });
  // two gold frames high on the wall (landscapes)
  const frameArt = (w, h, seed) => {
    let a = rect(-w / 2, -h / 2, w, h, { fill: '#9cc3d6', stroke: 'none' });
    a += path(`M${-w / 2},${h * 0.1} Q${-w * 0.2},${-h * 0.2} 0,${h * 0.05} T${w / 2},${-h * 0.05} V${h / 2} H${-w / 2} Z`, { fill: seed ? '#6d8f4a' : '#7a9a56', sw: 4 });
    a += circle(w * 0.25 * (seed ? -1 : 1), -h * 0.22, h * 0.1, { fill: '#f6e1a0', sw: 3 });
    return a;
  };
  for (const [x, y, w, h, sd] of [[150, 330, 170, 130, 0], [930, 330, 170, 130, 1]]) {
    s += at({ x, y }, rect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, { fill: '#c9a24a', r: 4 }) + rect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, { fill: '#8a6a2a', sw: 4 }) + frameArt(w, h, sd) + rect(-w / 2, -h / 2, w, h, { sw: 5 }));
  }
  // curtains at the sides
  s += at({ x: 40, y: 200 }, curtain(950, 150, { color: '#4a1a28', side: -1 })) + at({ x: W - 40, y: 200 }, curtain(950, 150, { color: '#4a1a28', side: 1 }));
  // chandelier (top, background only)
  s += chandelier(540, 0, t, glow);
  // carpet
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#3e2a3c', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  s += rect(-100, floorY + 120, W + 200, 40, { fill: '#c9a24a', stroke: 'none', op: 0.25 });
  return s;
}
export function chandelier(x, y, t = 0, glow = 1) {
  let s = line(x, y - 40, x, y + 60, { sw: 6 });
  s += path(`M${x - 150},${y + 120} Q${x},${y + 200} ${x + 150},${y + 120}`, { stroke: '#c9a24a', sw: 10 }) + path(`M${x - 150},${y + 120} Q${x},${y + 200} ${x + 150},${y + 120}`, { sw: 3 });
  s += path(`M${x - 90},${y + 90} Q${x},${y + 140} ${x + 90},${y + 90}`, { stroke: '#c9a24a', sw: 9 });
  s += ellipse(x, y + 70, 30, 22, { fill: '#c9a24a', sw: 5 });
  for (const dx of [-150, -90, 0, 90, 150]) {
    const yy = y + (Math.abs(dx) > 100 ? 120 : dx === 0 ? 150 : 100);
    s += circle(x + dx, yy - 26, 30 * glow, { fill: '#ffe9a8', stroke: 'none', op: 0.35 }) + rect(x + dx - 7, yy - 34, 14, 30, { fill: '#fbf8f0', sw: 3 }) + path(`M${x + dx},${yy - 50 + Math.sin(t * 9 + dx) * 2} q-6,8 0,14 q6,-6 0,-14 Z`, { fill: C.yellow, sw: 2.5 });
    s += path(`M${x + dx - 8},${yy + 2} l8,26 l8,-26`, { fill: '#e9f3f8', sw: 3 });
  }
  return s;
}

// Game controller, seen from the front-top. Origin = centre. w = width. lift: buttons glow 0..1.
export function controller({ w = 380, body = '#2d2c36', grip = '#26252e', glow = 0 } = {}) {
  const k = w / 380;
  const P = (d) => d.replace(/-?\d+(\.\d+)?/g, (m) => (parseFloat(m) * k).toFixed(1));
  let s = ellipse(0, 120 * k, 180 * k, 22 * k, { fill: C.shadow, stroke: 'none' });
  // bumpers
  s += path(P('M-150,-62 Q-120,-96 -60,-86 L-60,-62 Z'), { fill: '#4a4954', sw: 6 * k }) + path(P('M150,-62 Q120,-96 60,-86 L60,-62 Z'), { fill: '#4a4954', sw: 6 * k });
  // body with grips
  s += path(P('M-150,-66 Q-70,-80 0,-74 Q70,-80 150,-66 Q196,-56 198,0 Q204,80 176,112 Q150,134 118,108 Q90,78 60,60 L-60,60 Q-90,78 -118,108 Q-150,134 -176,112 Q-204,80 -198,0 Q-196,-56 -150,-66 Z'), { fill: body, sw: 7 * k });
  s += flat(P('M120,-62 Q190,-54 192,0 Q196,70 172,104 Q150,118 132,100 Q166,40 150,-40 Z'), 'rgba(0,0,0,0.25)');
  s += path(P('M-160,-54 Q-120,-62 -80,-60'), { stroke: 'rgba(255,255,255,0.25)', sw: 6 * k });
  // d-pad
  s += path(P('M-132,-28 h18 v-18 h18 v18 h18 v18 h-18 v18 h-18 v-18 h-18 Z'), { fill: '#46454f', sw: 4 * k });
  // face buttons
  const cols = ['#6fbf4a', '#d9483b', '#4a7fc1', '#f6c945'];
  [[118, 6], [146, -22], [90, -22], [118, -50]].forEach(([x, y], i) => {
    s += circle(x * k, y * k, 14 * k, { fill: cols[i], sw: 4 * k });
    if (glow > 0) s += circle(x * k, y * k, 22 * k, { fill: cols[i], stroke: 'none', op: 0.35 * glow });
  });
  // sticks
  for (const x of [-56, 56]) s += circle(x * k, 22 * k, 26 * k, { fill: '#1c1b22', sw: 5 * k }) + circle(x * k, 20 * k, 17 * k, { fill: '#3a3942', sw: 3 * k });
  // centre badge: the EA disc
  s += at({ x: 0, y: -34 * k }, eaLogo(46 * k, { ring: false, bg: '#fbf8f0', fg: '#1c1b22', sw: 3 * k }));
  return s;
}

// A paper price tag on a string. Origin = the top of the string (where it is tied); the tag hangs below with its
// point up. swing in degrees.
export function priceTag(str = '$55B', { swing = 0, w = 180, h = 128, size = 64, len = 56 } = {}) {
  let s = line(0, 0, 0, len + 18, { sw: 4 });
  s += path(`M0,${len} L${w / 2},${len + 38} V${len + h} H${-w / 2} V${len + 38} Z`, { fill: '#f6e9c6', sw: 6 });
  s += circle(0, len + 22, 8, { fill: '#7a2c38', sw: 4 });
  s += text(str, 0, len + h - 22, { size, font: 'marker', fill: '#a8322b' });
  return at({ r: swing }, s);
}

// Bidder paddle: origin = bottom of the handle. up to the round face.
export function paddle({ face = '#fbf8f0', h = 150, r = 52, mark = '' } = {}) {
  return rect(-9, -h, 18, h, { fill: '#8a5a3a', r: 6, sw: 5 }) + circle(0, -h - r + 8, r, { fill: face, sw: 6 }) + circle(0, -h - r + 8, r - 12, { stroke: tone(face, -0.25), sw: 3 }) + (mark || '');
}

// The auction pedestal with the EA plaque on its front. Origin = bottom centre; top at y = -h.
export function lotPedestal({ w = 300, h = 300 } = {}) {
  let s = ellipse(0, 6, w * 0.66, 18, { fill: 'rgba(0,0,0,0.3)', stroke: 'none' });
  s += rect(-w / 2 - 22, -44, w + 44, 44, { fill: '#2a2932', r: 6 });
  s += rect(-w / 2 + 10, -h + 36, w - 20, h - 80, { fill: '#33323c' });
  s += flat(`M${w / 2 - 60},${-h + 36} H${w / 2 - 10} V-44 H${w / 2 - 60} Z`, 'rgba(0,0,0,0.25)');
  s += rect(-w / 2 - 22, -h, w + 44, 40, { fill: '#2a2932', r: 6 }) + line(-w / 2 - 12, -h + 40, w / 2 + 12, -h + 40, { sw: 4, stroke: '#c9a24a' });
  s += at({ x: 0, y: -h / 2 - 10 }, eaPlaque(150, 150));
  return s;
}

// ---------------------------------------------------------------- EA's office (L2, L3)
// Game box standing on a shelf. Origin = bottom centre. kind: 'madden' (football field cover) | 'sims' (house and a
// green diamond) | 'fc' (pitch) | 'bf' (orange sky).
export function gameBox(kind = 'madden', { w = 120, h = 160 } = {}) {
  const d = 22;
  let s = poly([[w / 2, 0], [w / 2 + d, -d * 0.6], [w / 2 + d, -h - d * 0.6], [w / 2, -h]], { fill: '#1c1b22', sw: 5 });
  s += poly([[-w / 2, -h], [w / 2, -h], [w / 2 + d, -h - d * 0.6], [-w / 2 + d, -h - d * 0.6]], { fill: '#3a3942', sw: 5 });
  const [defs, id] = clipRect(-w / 2, -h, w, h);
  let art = '';
  if (kind === 'madden') {
    art += rect(-w / 2, -h, w, h, { fill: '#2f7a3a', stroke: 'none' });
    for (let i = 1; i < 5; i++) art += line(-w / 2, -h + i * h / 5, w / 2, -h + i * h / 5 - 10, { stroke: '#fbf8f0', sw: 3, op: 0.7 });
    art += at({ x: 4, y: -h * 0.5, r: -30 }, ellipse(0, 0, 34, 20, { fill: '#8a4a2a', sw: 4 }) + line(-12, 0, 12, 0, { stroke: '#fbf8f0', sw: 3 }) + line(-6, -5, -6, 5, { stroke: '#fbf8f0', sw: 2 }) + line(0, -5, 0, 5, { stroke: '#fbf8f0', sw: 2 }) + line(6, -5, 6, 5, { stroke: '#fbf8f0', sw: 2 }));
    art += rect(-w / 2, -h, w, 34, { fill: '#1c1b22', stroke: 'none' }) + text('MADDEN', 0, -h + 26, { size: 24, font: 'print', fill: '#fbf8f0' });
  } else if (kind === 'sims') {
    art += rect(-w / 2, -h, w, h, { fill: '#7fc4e8', stroke: 'none' }) + rect(-w / 2, -h * 0.28, w, h * 0.28, { fill: '#6fbf4a', stroke: 'none' });
    art += poly([[-30, -h * 0.28], [-30, -h * 0.5], [0, -h * 0.66], [30, -h * 0.5], [30, -h * 0.28]], { fill: '#f1ede2', sw: 4 }) + poly([[-38, -h * 0.48], [0, -h * 0.7], [38, -h * 0.48]], { fill: '#c8423a', sw: 4 });
    art += at({ x: 0, y: -h * 0.82 }, poly([[0, -22], [12, 0], [0, 22], [-12, 0]], { fill: '#3fd04a', sw: 4 }));
    art += rect(-w / 2, -h, w, 30, { fill: '#2c4a78', stroke: 'none' }) + text('THE SIMS', 0, -h + 23, { size: 21, font: 'print', fill: '#fbf8f0' });
  } else if (kind === 'fc') {
    art += rect(-w / 2, -h, w, h, { fill: '#1d3f8a', stroke: 'none' }) + circle(0, -h * 0.45, 28, { fill: '#fbf8f0', sw: 4 }) + path('M-10,-80 l10,-8 l10,8 l-4,12 h-12 Z', { fill: INK, stroke: 'none' });
  } else {
    art += rect(-w / 2, -h, w, h, { fill: '#e8893a', stroke: 'none' }) + rect(-w / 2, -h * 0.35, w, h * 0.35, { fill: '#5b5a60', stroke: 'none' }) + poly([[-40, -h * 0.35], [-20, -h * 0.6], [10, -h * 0.5], [40, -h * 0.35]], { fill: '#3a3942', stroke: 'none' });
  }
  s += defs + at({ clip: id }, art) + rect(-w / 2, -h, w, h, { sw: 6 });
  return s;
}

// Window blinds over a window w x h (origin = top centre of the window), down = 0..1.
export function blinds(w, h, down = 1) {
  const n = Math.ceil((h * down) / 26);
  let s = rect(-w / 2 - 10, -14, w + 20, 18, { fill: '#e3ded2', sw: 5 });
  for (let i = 0; i < n; i++) s += rect(-w / 2, 4 + i * 26, w, 22, { fill: '#e9e4d8', sw: 3.5 }) + line(-w / 2 + 4, 16 + i * 26, w / 2 - 4, 16 + i * 26, { stroke: 'rgba(0,0,0,0.12)', sw: 3 });
  if (n > 0) s += line(w / 2 - 30, 0, w / 2 - 30, 20 + n * 26 + 40, { sw: 3 }) + circle(w / 2 - 30, 20 + n * 26 + 46, 7, { fill: '#e3ded2', sw: 3 });
  return s;
}

// EA's office: back wall with a window (city outside), a shelf of game boxes, the EA logo on the wall, a plant, a
// clock; a desk in front (drawn by the scene). o: { t, boxes: [0..1 each pop], blinds: 0..1, chart: 0..1 (bars) }
export function eaOffice({ t = 0, boxes = [1, 1, 1, 1], blind = 0, floorY = 1180, chartP = 1, chartHi = 0 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#cfd8dc', stroke: 'none' });
  s += rect(-100, -100, W + 200, 260, { fill: '#bcc7cc', stroke: 'none' }) + line(-100, 160, W + 100, 160, { sw: 6, op: 0.4 });
  // window on the left with a city view
  const view = rect(-400, -300, 800, 600, { fill: '#a8d6ec', stroke: 'none' }) + skylineView();
  s += at({ x: 270, y: 560 }, bigWindow(400, 420, { view, cols: 2, frame: '#e3ded2' }));
  if (blind > 0) s += at({ x: 270, y: 350 }, blinds(400, 420, blind));
  // EA logo on the wall, upper right
  s += at({ x: 800, y: 380 }, eaLogo(220));
  // sales chart on the wall (whiteboard), right side
  s += at({ x: 800, y: 760 }, salesBoard({ p: chartP, hi: chartHi }));
  // shelf of game boxes under the window
  s += rect(60, 850, 440, 22, { fill: '#8a5a3a', sw: 6 }) + line(90, 872, 90, 900, { sw: 6 }) + line(470, 872, 470, 900, { sw: 6 });
  const kinds = ['madden', 'sims', 'fc', 'bf'], xs = [130, 240, 350, 445];
  kinds.forEach((k, i) => { const p = boxes[i] ?? 1; if (p > 0) s += at({ x: xs[i], y: 850, s: p * (i > 1 ? 0.8 : 1) }, gameBox(k, { w: 96, h: 132 })); });
  s += at({ x: 1050, y: floorY }, plant({ h: 300, sway: Math.sin(t * 0.9) }));
  s += at({ x: 560, y: 250 }, wallClock(t, { r: 56, hour: 9.5, minute: 40 }));
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#8d8478', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  return s;
}
function skylineView() {
  let s = '';
  const b = [[-200, 120, 160], [-100, 80, 250], [-20, 110, 190], [80, 90, 300], [170, 130, 210]];
  for (const [x, w, h] of b) { s += rect(x - w / 2, 300 - h, w, h, { fill: '#8fa3b8', sw: 4 }); for (let y = 300 - h + 20; y < 280; y += 34) s += line(x - w / 2 + 14, y, x + w / 2 - 14, y, { stroke: '#e8f0f5', sw: 5, dash: '10 10', op: 0.6 }); }
  s += path('M-200,300 Q-100,240 0,280 T200,270 V300 Z', { fill: '#6d8f4a', sw: 4 });
  return s;
}
// The wall chart: three equal bars and a flat line. p = 0..1 bars grow, hi = flat-line highlight. Origin = centre.
export function salesBoard({ p = 1, hi = 0, w = 340, h = 300 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fbfbf6', r: 6, sw: 7 }) + rect(-w / 2 - 8, h / 2, w + 16, 16, { fill: C.grey3, r: 4, sw: 5 });
  s += text('EA SALES', 0, -h / 2 + 50, { size: 44, font: 'print', fill: C.blueDark });
  const base = h / 2 - 30;
  s += line(-w / 2 + 30, base, w / 2 - 30, base, { sw: 5 });
  const bh = 130;
  [-90, 0, 90].forEach((x, i) => {
    const k = clamp(p * 3 - i);
    if (k > 0) s += rect(x - 30, base - bh * k, 60, bh * k, { fill: '#4a7fc1', sw: 5 });
  });
  if (hi > 0) s += line(-w / 2 + 34, base - bh - 14, -w / 2 + 34 + (w - 68) * hi, base - bh - 14, { stroke: C.red, sw: 7, dash: '16 10' });
  return s;
}

// ---------------------------------------------------------------- the boardroom (L4, L5)
// A long meeting table seen from its end, going back into the room. Origin = centre of the near edge.
export function longTable({ w0 = 900, w1 = 520, len = 300, top = '#7a4a2c' } = {}) {
  let s = poly([[-w0 / 2, 0], [w0 / 2, 0], [w1 / 2, -len], [-w1 / 2, -len]], { fill: top });
  s += flat(`M${-w0 / 2 + 40},-14 L${w0 / 2 - 40},-14 L${w1 / 2 - 30},${-len + 12} L${-w1 / 2 + 30},${-len + 12} Z`, 'rgba(255,255,255,0.08)');
  s += rect(-w0 / 2 - 10, 0, w0 + 20, 34, { fill: tone(top, -0.25), r: 6 });
  return s;
}
export function boardroom({ floorY = 1000 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#e6dfcf', stroke: 'none' });
  for (let x = 0; x < W; x += 180) s += rect(x + 10, 220, 160, floorY - 260, { stroke: 'rgba(0,0,0,0.08)', sw: 4, r: 4 });
  s += rect(-100, -100, W + 200, 200, { fill: '#d4ccba', stroke: 'none' }) + line(-100, 100, W + 100, 100, { sw: 6, op: 0.4 });
  s += at({ x: 540, y: 330 }, eaLogo(150));
  s += at({ x: 160, y: 500 }, bigWindow(200, 340, { cols: 1, frame: '#e3ded2', view: rect(-200, -200, 400, 400, { fill: '#a8d6ec', stroke: 'none' }) + skylineView() }));
  s += at({ x: 920, y: 500 }, bigWindow(200, 340, { cols: 1, frame: '#e3ded2', view: rect(-200, -200, 400, 400, { fill: '#a8d6ec', stroke: 'none' }) + at({ x: -60 }, skylineView()) }));
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#7d7468', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  return s;
}
export function briefcase({ w = 150, h = 100, color = '#5a311d' } = {}) {
  return path(`M${-w * 0.18},${-h} v-18 q0,-8 8,-8 h${w * 0.36 - 16} q8,0 8,8 v18`, { sw: 6 }) + rect(-w / 2, -h, w, h, { fill: color, r: 10 }) + line(-w / 2, -h * 0.55, w / 2, -h * 0.55, { sw: 4, op: 0.5 }) + rect(-10, -h * 0.62, 20, 16, { fill: '#c9a24a', sw: 3 });
}

// The offer letter with the price. Origin = centre. stamp 0..1 (the price drops in).
export function offerSheet({ w = 380, h = 460, amount = '$210', p = 1 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 7 });
  s += at({ x: 0, y: -h / 2 + 64 }, eaLogo(70));
  for (let i = 0; i < 3; i++) s += line(-w / 2 + 40, -h / 2 + 130 + i * 28, w / 2 - (i === 2 ? 120 : 40), -h / 2 + 130 + i * 28, { sw: 5, op: 0.25 });
  if (p > 0) s += at({ x: 0, y: 70, s: p }, text(amount, 0, 40, { size: 130, font: 'marker', fill: '#2f7a3a' }) + line(-120, 70, 120, 70, { sw: 6, stroke: '#2f7a3a' }));
  s += path(`M${-w / 2 + 50},${h / 2 - 50} q20,-30 40,0 t40,-6 t40,4`, { stroke: C.blueDark, sw: 5 });
  return s;
}
// A small price chart: a line that runs flat, then jumps a quarter higher. Origin = centre. p = 0..1 jump.
export function priceJump({ w = 360, h = 260, p = 0 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#1f2a3a', r: 10, sw: 7 });
  for (let i = 1; i < 4; i++) s += line(-w / 2 + 20, -h / 2 + i * h / 4, w / 2 - 20, -h / 2 + i * h / 4, { stroke: 'rgba(255,255,255,0.1)', sw: 3 });
  const y0 = 50, y1 = y0 - 100 * p;       // a quarter higher: 100 on a base of ~400 (axis is not drawn)
  s += path(`M${-w / 2 + 24},${y0 + 10} L${-w / 2 + 80},${y0 - 6} L${-w / 2 + 130},${y0 + 8} L${-20},${y0}`, { stroke: '#8fa3b8', sw: 6 });
  if (p > 0) s += path(`M-20,${y0} L${30},${y1} L${w / 2 - 30},${y1}`, { stroke: '#6fdc6a', sw: 8 }) + circle(w / 2 - 30, y1, 10, { fill: '#6fdc6a', sw: 4 });
  s += line(-20, y0, w / 2 - 30, y0, { stroke: 'rgba(255,255,255,0.35)', sw: 3, dash: '8 8' });
  return s;
}

// ---------------------------------------------------------------- the bank (L6)
export function bankVault({ floorY = 1150, door = 1 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#c8c2b0', stroke: 'none' });
  for (let y = 120; y < floorY; y += 110) s += line(-100, y, W + 100, y, { sw: 4, op: 0.12 });
  for (let x = 0; x < W; x += 160) s += rect(x + 30, 160, 26, floorY - 180, { fill: '#b8b29f', stroke: 'none' });
  // the vault door, round, half open, behind on the right
  const vx = 760, vy = 560, r = 250;
  s += circle(vx, vy, r + 30, { fill: '#8d8a86', sw: 7 }) + circle(vx, vy, r, { fill: '#2a2932', sw: 7 });
  // gold inside
  for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) s += rect(vx - 120 + j * 62 + (3 - i) * 31, vy + 120 - (3 - i) * 36, 58, 30, { fill: '#e8b54a', sw: 4 });
  const dx = vx - r * 1.05 * door;
  s += at({ x: dx, y: vy, sx: 0.35 }, circle(0, 0, r, { fill: '#a9a6a0', sw: 8 }) + circle(0, 0, r * 0.7, { stroke: '#7b7873', sw: 8 }) + circle(0, 0, 40, { fill: '#7b7873', sw: 6 }) + [0, 1, 2].map((i) => line(0, 0, Math.cos(i * 2.09) * 110, Math.sin(i * 2.09) * 110, { sw: 12 })).join(''));
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#6e6a62', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  for (let x = -100; x < W + 100; x += 140) s += line(x, floorY, x - 80, H, { sw: 4, op: 0.15 });
  return s;
}
// A big sack of money with the amount on it. Origin = bottom centre.
export function debtSack({ w = 360, h = 330, label = '$20B', color = '#c9a46a' } = {}) {
  let s = ellipse(0, 6, w * 0.5, 22, { fill: C.shadow, stroke: 'none' });
  s += path(`M${-w * 0.3},${-h * 0.8} C${-w * 0.62},${-h * 0.62} ${-w * 0.56},0 0,0 C${w * 0.56},0 ${w * 0.62},${-h * 0.62} ${w * 0.3},${-h * 0.8} C${w * 0.18},${-h * 0.9} ${-w * 0.18},${-h * 0.9} ${-w * 0.3},${-h * 0.8} Z`, { fill: color });
  s += flat(`M${w * 0.2},${-h * 0.76} C${w * 0.5},${-h * 0.56} ${w * 0.52},${-h * 0.1} ${w * 0.1},${-h * 0.02} C${w * 0.42},${-h * 0.2} ${w * 0.4},${-h * 0.56} ${w * 0.2},${-h * 0.76} Z`, 'rgba(0,0,0,0.15)');
  s += path(`M${-w * 0.22},${-h * 0.86} L${-w * 0.3},${-h * 1.02} L${-w * 0.08},${-h * 0.92} L0,${-h * 1.06} L${w * 0.1},${-h * 0.92} L${w * 0.3},${-h * 1.02} L${w * 0.22},${-h * 0.86} Z`, { fill: tone(color, -0.1) });
  s += path(`M${-w * 0.26},${-h * 0.84} Q0,${-h * 0.74} ${w * 0.26},${-h * 0.84}`, { stroke: '#7a4a2c', sw: 12 }) + path(`M${-w * 0.26},${-h * 0.84} Q0,${-h * 0.74} ${w * 0.26},${-h * 0.84}`, { sw: 3 });
  s += text(label, 0, -h * 0.34, { size: w * 0.26, font: 'marker', fill: '#a8322b' });
  return s;
}

// ---------------------------------------------------------------- the Senate (L7)
export function senateRoom({ floorY = 1150 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#d9cdb0', stroke: 'none' });
  // tall columns and a window with the Capitol dome
  s += at({ x: 540, y: 470 }, bigWindow(360, 460, { cols: 2, frame: '#efe8d6', view: rect(-300, -300, 600, 600, { fill: '#b9dcef', stroke: 'none' }) + capitolDome(0, 230, 1) }));
  for (const x of [130, 950]) s += rect(x - 50, 120, 100, floorY - 120, { fill: '#efe8d6', sw: 6 }) + rect(x - 66, 120, 132, 40, { fill: '#efe8d6', sw: 6 }) + line(x - 20, 170, x - 20, floorY - 20, { sw: 4, op: 0.2 }) + line(x + 20, 170, x + 20, floorY - 20, { sw: 4, op: 0.2 });
  s += rect(-100, -100, W + 200, 150, { fill: '#c9bc9c', stroke: 'none' }) + line(-100, 50, W + 100, 50, { sw: 6, op: 0.4 });
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#3f4a6e', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  return s;
}
export function capitolDome(x, y, k = 1) {
  let s = rect(x - 220 * k, y - 60 * k, 440 * k, 60 * k, { fill: '#f4f1ea', sw: 5 });
  for (let i = -5; i <= 5; i++) s += line(x + i * 38 * k, y - 56 * k, x + i * 38 * k, y - 4 * k, { sw: 3, op: 0.4 });
  s += rect(x - 110 * k, y - 120 * k, 220 * k, 60 * k, { fill: '#f4f1ea', sw: 5 });
  s += path(`M${x - 100 * k},${y - 120 * k} Q${x - 100 * k},${y - 260 * k} ${x},${y - 270 * k} Q${x + 100 * k},${y - 260 * k} ${x + 100 * k},${y - 120 * k} Z`, { fill: '#f4f1ea', sw: 5 });
  for (const dx of [-60, -20, 20, 60]) s += path(`M${x + dx * k},${y - 124 * k} Q${x + dx * 0.8 * k},${y - 220 * k} ${x + dx * 0.3 * k},${y - 262 * k}`, { sw: 3, op: 0.35 });
  s += rect(x - 16 * k, y - 320 * k, 32 * k, 52 * k, { fill: '#f4f1ea', sw: 4 }) + circle(x, y - 330 * k, 12 * k, { fill: '#f4f1ea', sw: 4 });
  return s;
}
// Senate podium with two microphones. Origin = top centre of the front panel.
export function podium({ w = 520, h = 300 } = {}) {
  let s = path(`M${-w / 2},0 L${w / 2},0 L${w / 2 - 30},${h} L${-w / 2 + 30},${h} Z`, { fill: '#5a311d' });
  s += rect(-w / 2 - 20, -24, w + 40, 30, { fill: '#6e3f26', r: 6 });
  s += circle(0, h * 0.42, 70, { fill: '#c9a24a', sw: 6 }) + circle(0, h * 0.42, 52, { fill: '#2c4a78', sw: 4 }) + path(`M-24,${h * 0.42 + 10} q24,-46 48,0 q-24,18 -48,0 Z`, { fill: '#fbf8f0', sw: 3 });
  for (const x of [-60, 60]) s += line(x, -24, x * 1.3, -140, { sw: 6 }) + ellipse(x * 1.3, -154, 16, 22, { fill: '#3a3942', sw: 5 });
  return s;
}
// A letter with a red warning seal. Origin = centre.
export function warnLetter({ w = 300, h = 380, seal = 1, shield = 0 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 7 });
  s += at({ x: 0, y: -h / 2 + 60 }, circle(0, 0, 34, { fill: '#2c4a78', sw: 5 }) + circle(0, 0, 22, { stroke: '#c9a24a', sw: 4 }));
  for (let i = 0; i < 5; i++) s += line(-w / 2 + 34, -h / 2 + 130 + i * 32, w / 2 - (i === 4 ? 110 : 34), -h / 2 + 130 + i * 32, { sw: 5, op: 0.25 });
  if (seal > 0) s += at({ x: w / 2 - 50, y: h / 2 - 60, s: seal }, poly([[0, -50], [44, 26], [-44, 26]], { fill: '#f6c945', sw: 6 }) + line(0, -24, 0, 4, { sw: 8 }) + circle(0, 16, 4, { fill: INK, stroke: 'none' }));
  if (shield > 0) s += at({ x: -w / 2 + 50, y: h / 2 - 60, s: shield }, path('M0,-48 L40,-34 Q40,20 0,48 Q-40,20 -40,-34 Z', { fill: '#4a7fc1', sw: 6 }) + path('M-14,0 l10,12 l20,-26', { stroke: '#fbf8f0', sw: 7 }));
  return s;
}

// ---------------------------------------------------------------- the shareholder vote (L8)
export function meetingHall({ floorY = 1150 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#2c3550', stroke: 'none' });
  s += rect(140, 160, 800, 470, { fill: '#e9e4d8', sw: 7, r: 8 }) + at({ x: 540, y: 395 }, eaLogo(260));
  s += rect(100, 640, 880, 30, { fill: '#1c1b22', stroke: 'none', op: 0.3 });
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#232a44', stroke: 'none' });
  return s;
}
export function voteCard(yes = 1) {
  return rect(-9, -40, 18, 120, { fill: '#8a5a3a', r: 4, sw: 4 }) + rect(-60, -130, 120, 100, { fill: yes ? '#6fbf4a' : '#d9483b', r: 10, sw: 6 }) + (yes ? path('M-26,-80 l18,20 l36,-42', { stroke: '#fbf8f0', sw: 10 }) : '');
}
export function gavel({ r = 0 } = {}) {
  return at({ r }, rect(-12, -8, 150, 22, { fill: '#8a5a3a', r: 8, sw: 5 }) + at({ x: 150, y: 3 }, rect(-34, -46, 68, 92, { fill: '#6e3f26', r: 12, sw: 6 }) + rect(-40, -38, 80, 16, { fill: '#c9a24a', sw: 4 }) + rect(-40, 22, 80, 16, { fill: '#c9a24a', sw: 4 })));
}

// ---------------------------------------------------------------- the stock market (L9)
// A big quote board. Rows of lit cells; one row is EA's (its logo and a green price), the others are unlabelled
// blinking bars. off: 0..1 (EA's row goes dark and falls out). Origin = top left of the board.
export function quoteBoard({ t = 0, w = 900, rows = 6, off = 0, eaRow = 2 } = {}) {
  const rh = 96;
  let s = rect(-20, -20, w + 40, rows * rh + 40, { fill: '#14161f', r: 12, sw: 8 });
  for (let i = 0; i < rows; i++) {
    const y = i * rh;
    if (i === eaRow) {
      const drop = off > 0.35 ? (off - 0.35) / 0.65 : 0;
      const g = at({ x: 0, y: y + drop * drop * 520, r: drop * 14, op: 1 - clamp(drop * 1.6) }, rect(0, 0, w, rh - 14, { fill: off > 0.2 ? '#2a2932' : '#1d3a2a', r: 8, sw: 5 }) + at({ x: 70, y: (rh - 14) / 2 }, eaLogo(66, { bg: '#fbf8f0', fg: '#1c1b22', ring: false, sw: 3 })) +
        text('$210', w - 150, rh / 2 + 10, { size: 56, font: 'marker', fill: off > 0.2 ? '#5b5a60' : '#6fdc6a' }) + path(`M${w * 0.32},${rh / 2} l40,-20 l40,14 l40,-26 l40,8`, { stroke: off > 0.2 ? '#5b5a60' : '#6fdc6a', sw: 6 }));
      s += rect(0, y, w, rh - 14, { fill: '#0c0d13', r: 8, stroke: 'none' }) + g;
    } else {
      s += rect(0, y, w, rh - 14, { fill: '#1b1e2a', r: 8, sw: 5 });
      for (let j = 0; j < 9; j++) {
        const on = rnd(i * 11 + j + Math.floor(t * 4)) > 0.35;
        s += rect(30 + j * 95, y + 22, 70, rh - 58, { fill: on ? (rnd(i + j) > 0.5 ? '#6fdc6a' : '#e8893a') : '#2a2d3a', stroke: 'none', r: 4, op: 0.85 });
      }
    }
  }
  return s;
}
export function exchangeFloor({ floorY = 1150 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#2f3a5c', stroke: 'none' });
  for (let x = 0; x < W; x += 120) s += rect(x, 0, 60, floorY, { fill: '#34406a', stroke: 'none' });
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#59526a', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  return s;
}

// ---------------------------------------------------------------- the record chart (L9)
// Two bars: the old record (TXU, 2007) and EA, which grows past the top. p = EA's growth 0..1.3.
export function recordChart({ p = 1, w = 820, h = 760 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fbfbf6', r: 10, sw: 7 });
  s += text('BIGGEST BUYOUTS', 0, -h / 2 + 70, { size: 58, font: 'print', fill: C.blueDark });
  const base = h / 2 - 80;
  s += line(-w / 2 + 50, base, w / 2 - 50, base, { sw: 6 });
  s += rect(-250, base - 260, 170, 260, { fill: '#8d8a86', sw: 6 }) + text('TXU 2007', -165, base + 52, { size: 42, font: 'print', fill: INK });
  const eh = 470 * p;
  s += rect(80, base - eh, 170, eh, { fill: '#e8b54a', sw: 6 });
  if (p > 0.15) s += at({ x: 165, y: base - eh + 70 }, eaLogo(100));
  s += text('EA 2026', 165, base + 52, { size: 42, font: 'print', fill: INK });
  return s;
}

// ---------------------------------------------------------------- the pie (L10)
// A round pie seen from slightly above, cut into a big slice (share a, 0..1), a small one (b) and a sliver (c).
// sep: how far the slices are pulled apart. Origin = centre of the pie.
export function sharePie({ r = 300, a = 0.934, b = 0.055, c = 0.011, sep = 0, hiC = 0, ry = 0.55 } = {}) {
  const slice = (a0, a1, col, off, extra = '') => {
    const mid = (a0 + a1) / 2, ox = Math.cos(mid) * off, oy = Math.sin(mid) * off * ry;
    const p0 = [Math.cos(a0) * r, Math.sin(a0) * r * ry], p1 = [Math.cos(a1) * r, Math.sin(a1) * r * ry];
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const top = `M0,0 L${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r},${r * ry} 0 ${large} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} Z`;
    // crust side (front half only)
    let side = '';
    const f0 = Math.max(a0, 0), f1 = Math.min(a1, Math.PI);
    if (f1 > f0) {
      const q0 = [Math.cos(f0) * r, Math.sin(f0) * r * ry], q1 = [Math.cos(f1) * r, Math.sin(f1) * r * ry];
      side = path(`M${q0[0].toFixed(1)},${q0[1].toFixed(1)} A${r},${r * ry} 0 0 1 ${q1[0].toFixed(1)},${q1[1].toFixed(1)} L${q1[0].toFixed(1)},${(q1[1] + 50).toFixed(1)} A${r},${r * ry} 0 0 0 ${q0[0].toFixed(1)},${(q0[1] + 50).toFixed(1)} Z`, { fill: '#b9773e', sw: 6 });
    }
    return at({ x: ox, y: oy }, side + path(top, { fill: col, sw: 6 }) + extra);
  };
  const start = -(a + b + c / 2) * Math.PI * 2;      // the two small slices point right (+x)
  const A0 = start, A1 = A0 + a * Math.PI * 2, B1 = A1 + b * Math.PI * 2, C1 = B1 + c * Math.PI * 2;
  let s = ellipse(0, 70, r * 1.12, r * ry * 1.05, { fill: '#f1ede2', sw: 6 }) + ellipse(0, 76, r * 1.0, r * ry * 0.9, { stroke: 'rgba(0,0,0,0.1)', sw: 4 });
  s += slice(A0, A1, '#0f7a3e', sep * 0.2);
  s += slice(A1, B1, '#8d8a86', sep);
  s += slice(B1, C1 + 0.02, '#2c4a78', sep * 1.8, '');
  if (hiC > 0) { const m = (B1 + C1) / 2; s += circle(Math.cos(m) * (r * 0.75 + sep * 1.8), Math.sin(m) * (r * 0.75 + sep * 1.8) * ry, 60 * hiC, { stroke: C.yellow, sw: 7 }); }
  return s;
}

// ---------------------------------------------------------------- EA studio corridor (L11)
export function studioHall({ floorY = 1150, lights = 1 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#c9d3d6', stroke: 'none' });
  for (let x = 40; x < W; x += 340) s += rect(x, 300, 260, 400, { fill: '#9fb7c2', sw: 6, r: 4 }) + line(x + 130, 300, x + 130, 700, { sw: 4, op: 0.4 });
  for (let x = 100; x < W; x += 300) s += rect(x - 70, 130, 140, 24, { fill: lights ? '#fff6d8' : '#5b5a60', sw: 5, r: 8 });
  s += rect(-100, floorY, W + 200, H - floorY + 100, { fill: '#8d8478', stroke: 'none' }) + line(-100, floorY, W + 100, floorY, { sw: 7 });
  if (lights < 1) s += rect(-100, -100, W + 200, H + 200, { fill: '#0d1020', stroke: 'none', op: 0.55 * (1 - lights) });
  return s;
}
// The studio's front door with the sign over it. Origin = floor centre of the door. lit = 0..1 (sign and window
// light), shut = 0..1 (a shutter comes down).
export function studioDoor({ name = 'BIOWARE', lit = 1, shut = 0, w = 360, h = 560 } = {}) {
  let s = rect(-w / 2 - 40, -h - 40, w + 80, h + 40, { fill: '#5b5a60', sw: 7 });
  s += rect(-w / 2, -h, w, h, { fill: lit > 0.5 ? '#ffe9a8' : '#2a2d3a', sw: 6 });
  s += rect(-w / 2 + 20, -h + 20, w / 2 - 30, h - 40, { fill: lit > 0.5 ? '#f6e1a0' : '#232633', sw: 5 }) + rect(10, -h + 20, w / 2 - 30, h - 40, { fill: lit > 0.5 ? '#f6e1a0' : '#232633', sw: 5 });
  s += line(-14, -h * 0.5, -14, -h * 0.4, { sw: 8 }) + line(14, -h * 0.5, 14, -h * 0.4, { sw: 8 });
  // shutter
  if (shut > 0) {
    const sh = h * shut;
    s += rect(-w / 2 - 10, -h - 10, w + 20, sh + 10, { fill: '#8d8a86', sw: 6 });
    for (let y = -h + 20; y < -h + sh; y += 34) s += line(-w / 2 - 4, y, w / 2 + 4, y, { sw: 4, op: 0.45 });
  }
  // sign above the door, the studio's own name
  const sw = w + 140;
  s += rect(-sw / 2, -h - 170, sw, 110, { fill: lit > 0.5 ? '#2c2b35' : '#1a1a20', r: 12, sw: 7 });
  const [defs, id] = clipRect(-sw / 2 + 12, -h - 160, sw - 24, 90, 8);
  s += defs + at({ clip: id }, text(name, 0, -h - 92, { size: 70, font: 'print', fill: lit > 0.5 ? '#f6c945' : '#4a4954' }));
  return s;
}
