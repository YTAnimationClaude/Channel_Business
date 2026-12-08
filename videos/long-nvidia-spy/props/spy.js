// Props for the "spy" chapter (spy01-spy13) of long-nvidia-spy. Horizontal frame (W = 1920, H = 1080).
// One function per prop; the origin is stated in each comment. Place with at({x, y, s}, prop()).
// Legal care: the former Megaspeed executive is never drawn. She is at most a blank grey card with a "?",
// a closed door with a blank name plate, or an empty chair.
import { C, INK, W, H, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, rnd, wob, clamp, lerp, clipRect } from '../../../engine/core.js';
import { DARK } from './common.js';
import { room } from '../../../engine/props/basics.js';
import { bigWindow, plant, skyline } from '../../../engine/props/office.js';

// Wooden table top seen from above, filling w x h. Origin = top-left. Planks, grain and a few knots.
export function tableTop(w = 1920, h = 1080, { color = '#a8724a', seed = 2 } = {}) {
  let s = rect(0, 0, w, h, { fill: color, stroke: 'none' });
  const pw = 230;
  for (let i = 0, y = 0; y < h; i++, y += pw) {
    s += rect(-10, y, w + 20, pw, { fill: i % 2 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.03)', stroke: 'none' }) + line(-10, y, w + 10, y, { sw: 5, op: 0.55 });
    for (let k = 0; k < 3; k++) { const gy = y + 50 + k * 60 + rnd(seed + i * 3 + k) * 20; s += path(`M-10,${gy} q${w * 0.25},${-14 + 28 * rnd(seed + i + k)} ${w * 0.5},0 t${w * 0.5},0`, { sw: 3, stroke: '#5c3a26', op: 0.22 }); }
    const kx = rnd(seed + i * 7) * w; s += ellipse(kx, y + pw * 0.5, 26, 11, { sw: 3, stroke: '#5c3a26', op: 0.35 });
  }
  return s;
}

// Large newspaper, front page. Origin = centre. About 900 x 600. head = [line1, line2].
export function bigNewspaper({ head = ['HEADLINE', ''], name = 'THE DAILY PAPER', w = 900, h = 600, photo = true, paper = '#f4efe2' } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 18, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 4 });
  s += rect(-w / 2, -h / 2, w, h, { fill: paper, sw: 6, r: 3 });
  s += text(name, 0, -h / 2 + 70, { font: 'marker', size: 54, fill: INK });
  s += line(-w / 2 + 30, -h / 2 + 96, w / 2 - 30, -h / 2 + 96, { sw: 5 }) + line(-w / 2 + 30, -h / 2 + 106, w / 2 - 30, -h / 2 + 106, { sw: 2.5 });
  s += text(head[0], 0, -h / 2 + 182, { font: 'print', size: 74, fill: INK, weight: 700 });
  if (head[1]) s += text(head[1], 0, -h / 2 + 256, { font: 'print', size: 74, fill: INK, weight: 700 });
  const y0 = -h / 2 + 300;
  if (photo) {
    // a grey halftone photo of an office tower (never a person)
    s += rect(-w / 2 + 40, y0, 330, h / 2 - 40 - y0, { fill: '#c9c4b6', sw: 4 });
    s += rect(-w / 2 + 130, y0 + 40, 110, h / 2 - 80 - y0, { fill: '#8d8a86', sw: 3 }) + rect(-w / 2 + 250, y0 + 90, 80, h / 2 - 130 - y0, { fill: '#a19d96', sw: 3 });
    for (let r = 0; r < 6; r++) s += line(-w / 2 + 145, y0 + 62 + r * 26, -w / 2 + 225, y0 + 62 + r * 26, { sw: 3, stroke: '#e3ded2' });
  }
  for (let c = 0; c < 2; c++) for (let i = 0; i < 8; i++) {
    const x0 = (photo ? -w / 2 + 400 : -w / 2 + 40) + c * 250, yy = y0 + 14 + i * 30;
    if (yy < h / 2 - 24) s += line(x0, yy, x0 + 220 - (i % 3 === 2 ? 70 : 0), yy, { sw: 4, stroke: C.grey3, op: 0.8 });
  }
  return s;
}

// Back page of a newspaper (columns, a box ad, a crossword). Origin = centre. Same size as bigNewspaper.
export function newsBack({ w = 900, h = 600, paper = '#ebe5d6' } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 18, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 4 }) + rect(-w / 2, -h / 2, w, h, { fill: paper, sw: 6, r: 3 });
  for (let c = 0; c < 3; c++) for (let i = 0; i < 16; i++) s += line(-w / 2 + 40 + c * 280, -h / 2 + 50 + i * 32, -w / 2 + 270 + c * 280 - (i % 4 === 3 ? 80 : 0), -h / 2 + 50 + i * 32, { sw: 4, stroke: C.grey3, op: 0.7 });
  s += rect(w / 2 - 300, h / 2 - 250, 250, 210, { fill: paper, sw: 4 });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += rect(w / 2 - 285 + c * 37, h / 2 - 235 + r * 37, 34, 34, { fill: (r * 3 + c) % 4 ? '#fbf8f0' : INK, sw: 2 });
  return s;
}

// Plain office door, closed, with a frosted glass pane and a name plate. Origin = floor centre. About 300 x 640.
// lit: 0..1 light behind the frosted glass. plate: text on the plate ('' = blank plate).
export function officeDoor({ lit = 1, plate = '', leaf = '#b88a5e', frame = '#6e4a30' } = {}) {
  let s = rect(-176, -660, 352, 660, { fill: frame }) + rect(-150, -636, 300, 636, { fill: leaf });
  s += rect(-112, -590, 224, 230, { fill: lit > 0 ? `rgba(255,236,170,${0.35 + 0.6 * lit})` : '#9aa3a8', sw: 6, r: 4 });
  s += path('M-96,-570 L-40,-380 M-20,-570 L30,-410', { stroke: 'rgba(255,255,255,0.45)', sw: 8 });
  s += rect(-112, -300, 224, 230, { fill: 'rgba(0,0,0,0.06)', sw: 5, r: 4 }) + rect(-90, -278, 180, 186, { fill: 'rgba(0,0,0,0.08)', sw: 4, r: 3 });
  s += rect(-86, -342, 172, 40, { fill: '#c8a24a', sw: 4, r: 4 });
  if (plate) s += text(plate, 0, -312, { size: 28, font: 'print' });
  s += circle(112, -330, 15, { fill: '#c8a24a', sw: 5 }) + rect(100, -326, 26, 12, { fill: '#c8a24a', sw: 4, r: 4 });
  s += rect(-176, -8, 352, 10, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  return s;
}

// Blank grey card with a question mark (stands for a person we do not draw). Origin = centre.
export function qCard({ w = 300, h = 400, pin = true } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 10 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#c4c2c6', r: 10 });
  s += text('?', 0, h * 0.2, { size: h * 0.62, font: 'marker', fill: '#6c6973' });
  if (pin) s += circle(0, -h / 2 + 26, 14, { fill: C.red, sw: 5 }) + circle(-4, -h / 2 + 22, 4, { fill: '#fff', stroke: 'none' });
  return s;
}

// Manila folder lying flat, seen from the front-above. Origin = centre. label on the tab; papers peek out.
export function folder({ w = 460, h = 320, label = '', open = 0, color = '#e6c27a' } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 8 });
  s += rect(-w / 2, -h / 2 - 34, 180, 50, { fill: color, r: 10 });
  if (label) s += text(label, -w / 2 + 90, -h / 2 - 2, { size: 30, font: 'print' });
  s += rect(-w / 2, -h / 2, w, h, { fill: color, r: 8 });
  // papers peeking out on the right
  s += rect(w / 2 - 40 - open * 60, -h / 2 + 20, 60 + open * 60, h - 40, { fill: '#fffdf6', sw: 4 });
  s += path(`M${-w / 2 + 30},${-h / 2 + 40} H${w / 2 - 60}`, { sw: 3, op: 0.3 });
  return s;
}

// Rubber-stamp imprint (thick outline, marker letters, slightly worn). Origin = centre.
export function stampMark(word, { size = 90, color = C.red, rot = -8, op = 1 } = {}) {
  const w = word.length * size * 0.66 + 60, h = size * 1.35;
  return at({ r: rot, op }, rect(-w / 2, -h / 2, w, h, { r: 14, stroke: color, sw: 12, fill: 'rgba(255,255,255,0.12)' }) +
    text(word, 0, size * 0.36, { size, font: 'marker', fill: color }) +
    path(`M${-w / 2 + 20},${-h / 2 + 8} l40,0 M${w / 2 - 70},${h / 2 - 6} l36,0`, { stroke: 'rgba(255,255,255,0.7)', sw: 6 }));
}

// World map board on the wall (loose continents, a few pins). Origin = centre.
export function mapBoard(w = 620, h = 360, { pins = true } = {}) {
  let s = rect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, { fill: '#4a4a55', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#a9c9d6', sw: 5 });
  const k = w / 620, m = h / 360, land = { fill: '#d9cf9f', sw: 4 };
  s += path(`M${-250 * k},${-110 * m} C${-210 * k},${-150 * m} ${-120 * k},${-140 * m} ${-110 * k},${-90 * m} C${-120 * k},${-40 * m} ${-160 * k},${-20 * m} ${-170 * k},${20 * m} C${-150 * k},${60 * m} ${-150 * k},${120 * m} ${-170 * k},${140 * m} C${-200 * k},${100 * m} ${-210 * k},${40 * m} ${-220 * k},${0} C${-260 * k},${-30 * m} ${-270 * k},${-80 * m} ${-250 * k},${-110 * m} Z`, land);
  s += path(`M${-40 * k},${-130 * m} C${10 * k},${-150 * m} ${120 * k},${-150 * m} ${220 * k},${-120 * m} C${260 * k},${-80 * m} ${230 * k},${-30 * m} ${180 * k},${-10 * m} C${150 * k},${20 * m} ${110 * k},${0} ${80 * k},${30 * m} C${40 * k},${60 * m} ${20 * k},${130 * m} ${-10 * k},${120 * m} C${-40 * k},${80 * m} ${-50 * k},${20 * m} ${-30 * k},${-20 * m} C${-60 * k},${-50 * m} ${-70 * k},${-100 * m} ${-40 * k},${-130 * m} Z`, land);
  s += path(`M${180 * k},${70 * m} C${220 * k},${60 * m} ${260 * k},${80 * m} ${250 * k},${120 * m} C${220 * k},${140 * m} ${180 * k},${120 * m} ${180 * k},${70 * m} Z`, land);
  if (pins) for (const [x, y, c] of [[-190, -60, C.red], [140, -40, C.red], [130, 30, C.yellow], [40, -90, C.blue]]) s += line(x * k, y * m, x * k + 6, y * m - 18, { sw: 3 }) + circle(x * k + 6, y * m - 20, 9, { fill: c, sw: 4 });
  return s;
}

// Grey metal filing cabinet. Origin = floor centre. open: 0..1 slides the top drawer out (toward the viewer, drawn as a lower lip).
export function filingCabinet({ w = 200, h = 420, drawers = 3, open = 0, color = '#8d939b', labels = [] } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: color, r: 6 });
  const dh = (h - 30) / drawers;
  for (let i = 0; i < drawers; i++) {
    const y = -h + 15 + i * dh, o = i === 0 ? open * 40 : 0;
    s += rect(-w / 2 + 14 - o * 0.3, y + 6, w - 28 + o * 0.6, dh - 12, { fill: '#a3a9b0', sw: 5, r: 4 });
    s += rect(-30, y + 22, 60, 16, { fill: '#5b5a60', sw: 3, r: 6 }) + rect(-24, y + 44, 48, 28, { fill: '#fbf8f0', sw: 3 });
    if (labels[i]) s += text(labels[i], 0, y + 66, { size: 20, font: 'print' });
  }
  return s;
}

// Bookshelf with books and a small plant. Origin = floor centre.
export function bookshelf({ w = 420, h = 640, seed = 4, color = '#7a5236' } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: color });
  const rows = 4, rh = (h - 40) / rows, cols = [C.red, C.blueDark, C.green, C.yellow, '#e9e4d8', C.purple, C.orange, C.teal];
  for (let r = 0; r < rows; r++) {
    const y = -h + 20 + r * rh;
    s += rect(-w / 2 + 16, y, w - 32, rh - 14, { fill: '#4a2f1e', sw: 4 });
    let x = -w / 2 + 24, i = 0;
    while (x < w / 2 - 50) {
      const bw = 18 + rnd(seed + r * 11 + i) * 22, bh = rh - 30 - rnd(seed + r * 5 + i * 2) * 40;
      if (rnd(seed + r + i * 13) > 0.86 && x < w / 2 - 120) { x += 30; i++; continue; }
      s += rect(x, y + rh - 14 - bh, bw, bh, { fill: cols[(r * 3 + i) % cols.length], sw: 4 }) + line(x + 4, y + rh - 14 - bh + 14, x + bw - 4, y + rh - 14 - bh + 14, { sw: 2.5, op: 0.5 });
      x += bw + 2; i++;
    }
    s += rect(-w / 2 + 8, y + rh - 16, w - 16, 14, { fill: color, sw: 4 });
  }
  return s;
}

// Press lectern with microphones. Origin = floor centre; the reading top is at y = -380.
// sign: hand-lettered text on the front panel (no seal).
export function lectern({ w = 300, color = '#5a311d', mics = 2, sign = '', signFill = '#2c3e66', signInk = '#fbf8f0' } = {}) {
  let s = ellipse(0, 4, w * 0.7, 18, { fill: C.shadow, stroke: 'none' });
  s += path(`M${-w / 2},0 L${-w / 2 + 20},-350 L${w / 2 - 20},-350 L${w / 2},0 Z`, { fill: color });
  s += path(`M${-w / 2 - 30},-350 L${w / 2 + 30},-350 L${w / 2 + 10},-392 L${-w / 2 - 10},-392 Z`, { fill: color });
  s += path(`M${-w / 2 + 40},-40 L${-w / 2 + 50},-300 L${w / 2 - 50},-300 L${w / 2 - 40},-40 Z`, { fill: 'rgba(0,0,0,0.12)', sw: 4 });
  if (sign) s += rect(-w / 2 + 50, -270, w - 100, 120, { fill: signFill, sw: 5, r: 8 }) + text(sign, 0, -192, { size: 44, font: 'print', fill: signInk, weight: 700 });
  for (let i = 0; i < mics; i++) {
    const x = (i - (mics - 1) / 2) * 60;
    s += path(`M${x},-392 Q${x + (i ? 10 : -10)},-450 ${x + (i ? 30 : -30)},-490`, { sw: 6 }) + ellipse(x + (i ? 34 : -34), -502, 14, 20, { fill: '#3a3942', sw: 5 });
  }
  return s;
}

// Waving cloth flag on a pole with simple star marks. Origin = floor centre of the pole stand.
// kind: 'cn' (red, yellow stars), 'us' (stars and stripes, simplified), 'plain'.
export function clothFlag({ t = 0, kind = 'plain', pole = 700, w = 300, h = 200, color = '#d4352c', seed = 0 } = {}) {
  const top = -pole + 20, s1 = Math.sin(t * 2.4 + seed), s2 = Math.sin(t * 2.4 + seed + 1.2);
  const X = (u) => u * w, Y = (u, v) => top + v * h + Math.sin(u * 4 + t * 2.4 + seed) * 16 * u + u * 30;
  const P = (u, v) => `${X(u).toFixed(1)},${Y(u, v).toFixed(1)}`;
  let d = `M${P(0, 0)}`; for (let u = 0.1; u <= 1.001; u += 0.1) d += ` L${P(u, 0)}`; for (let u = 1; u >= -0.001; u -= 0.1) d += ` L${P(u, 1)}`; d += ' Z';
  let s = '';
  const star = (cx, cy, r, fill) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1); } return path(p + 'Z', { fill, sw: 2.5, stroke: fill === '#fbf8f0' ? 'none' : INK }); };
  if (kind === 'us') {
    s += path(d, { fill: '#fbf8f0' });
    for (let i = 0; i < 7; i++) { let sd = `M${P(0, i / 6.5)}`; for (let u = 0.1; u <= 1.001; u += 0.1) sd += ` L${P(u, i / 6.5)}`; for (let u = 1; u >= -0.001; u -= 0.1) sd += ` L${P(u, i / 6.5 + 1 / 13)}`; s += flat(sd + 'Z', '#c8423a'); }
    let cd = `M${P(0, 0)}`; for (let u = 0.1; u <= 0.42; u += 0.08) cd += ` L${P(u, 0)}`; for (let u = 0.42; u >= -0.001; u -= 0.08) cd += ` L${P(u, 0.54)}`; s += flat(cd + 'Z', '#2c3e7a');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const u = 0.06 + c * 0.1, v = 0.1 + r * 0.16; s += circle(X(u), Y(u, v), 4.5, { fill: '#fbf8f0', stroke: 'none' }); }
    s += path(d, { sw: 6 });
  } else {
    s += path(d, { fill: color });
    if (kind === 'cn') { s += star(X(0.17), Y(0.17, 0.3), 30, '#f6c945'); for (const [u, v] of [[0.32, 0.12], [0.38, 0.24], [0.38, 0.4], [0.32, 0.52]]) s += star(X(u), Y(u, v), 10, '#f6c945'); }
    s += flat(`M${P(0.5, 0.02)} L${P(0.62, 0.02)} L${P(0.62, 0.98)} L${P(0.5, 0.98)} Z`, 'rgba(0,0,0,0.1)');
  }
  s += line(0, 0, 0, -pole, { sw: 16 }) + line(0, 0, 0, -pole, { sw: 7, stroke: '#d8b27a' }) + circle(0, -pole - 8, 14, { fill: '#d9b25a', sw: 5 });
  s += path('M-50,0 L0,-24 L50,0 Z', { fill: '#3a3942', sw: 5 });
  return s;
}

// TV studio camera on a pedestal, seen from the side/back. Origin = floor centre.
export function tvCamera({ color = '#3a3942', tally = 1 } = {}) {
  let s = path('M-90,0 L0,-50 L90,0', { sw: 10 }) + rect(-12, -330, 24, 290, { fill: '#5b5a60', sw: 5 });
  s += rect(-150, -470, 260, 150, { fill: color, r: 16 }) + rect(110, -440, 70, 90, { fill: '#2a2932', r: 8 }) + ellipse(180, -395, 14, 40, { fill: '#6f8cff', sw: 4, op: 0.9 });
  s += rect(-200, -460, 60, 70, { fill: '#2a2932', r: 6 }) + rect(-190, -450, 40, 50, { fill: '#9fd3ee', sw: 3 });
  s += circle(-110, -490, 10, { fill: tally ? '#ff4a3a' : '#5b2a2a', sw: 4 });
  s += path('M-40,-320 L-180,-240', { sw: 8 }) + text('CAM 2', -20, -380, { size: 34, font: 'print', fill: '#e3ded2' });
  return s;
}

// Studio spotlight on a stand. Origin = floor centre. on: 0..1 glow.
export function studioLight({ on = 1, r = -15 } = {}) {
  let s = path('M-70,0 L0,-40 L70,0 M0,-40 L0,-480', { sw: 9 });
  s += at({ x: 0, y: -500, r }, (on ? `<circle cx="0" cy="60" r="110" fill="#fff4c0" opacity="${0.35 * on}" filter="url(#glow)"/>` : '') +
    rect(-70, -60, 140, 110, { fill: '#2a2932', r: 10 }) + ellipse(0, 52, 60, 14, { fill: on ? '#fff6c8' : '#5b5a60', sw: 5 }) + rect(-80, -70, 20, 30, { fill: '#2a2932', sw: 4 }));
  return s;
}

// Singapore skyline: a band of towers with a three-tower hotel joined by a long boat-shaped roof
// (a city landmark, not a logo). Origin = bottom-left; spans w.
export function sgSkyline(w = 1100, h = 420, { far = '#9fb7c8', near = '#7f98ad', lit = '#ffe6a0', seed = 5 } = {}) {
  let s = '';
  let x = 0, i = 0;
  while (x < w) { const bw = 50 + rnd(seed + i) * 70, bh = h * (0.25 + rnd(seed + i * 3) * 0.4); s += rect(x, -bh, bw, bh + 4, { fill: far, sw: 4 }); x += bw - 2; i++; }
  // the three-tower hotel with the boat roof
  const hx = w * 0.56, th = h * 0.78;
  for (let k = 0; k < 3; k++) {
    const tx = hx + k * 95;
    s += path(`M${tx},0 L${tx + 10},${-th} L${tx + 62},${-th} L${tx + 72},0 Z`, { fill: '#d9dde3', sw: 5 });
    for (let r = 1; r < 10; r++) s += line(tx + 12, -th + r * th / 10, tx + 60, -th + r * th / 10, { sw: 2.5, stroke: '#8fa1b1' });
  }
  s += path(`M${hx - 40},${-th - 6} L${hx + 300},${-th - 6} L${hx + 290},${-th - 34} L${hx - 10},${-th - 30} Z`, { fill: '#e9edf1', sw: 5 });
  x = 0; i = 0;
  while (x < w) { const bw = 70 + rnd(seed + 40 + i) * 90, bh = h * (0.12 + rnd(seed + i * 7) * 0.28); if (x > hx - 60 && x < hx + 300) { x += bw; i++; continue; }
    s += rect(x, -bh, bw, bh + 4, { fill: near, sw: 4 });
    for (let r = 0; r < Math.floor(bh / 34) - 1; r++) for (let c = 0; c < Math.floor(bw / 26); c++) if (rnd(seed + i * 9 + r * 3 + c) < 0.4) s += rect(x + 8 + c * 26, -bh + 14 + r * 34, 14, 14, { fill: lit, stroke: 'none' });
    x += bw - 2; i++; }
  return s;
}

// Dark-stage line chart. Origin = top-left of the plot area (w x h). vals: numbers 0..1 (1 = top).
// p: 0..1 how much of the line is drawn. Returns the line, a glow and a dot at the tip.
export function chartLine(vals, { w = 1200, h = 500, p = 1, color = DARK.green, sw = 12, dot = true } = {}) {
  const n = vals.length - 1, upto = clamp(p) * n, pts = [];
  for (let i = 0; i <= Math.floor(upto); i++) pts.push([w * i / n, h * (1 - vals[i])]);
  const f = upto - Math.floor(upto);
  if (f > 0 && Math.floor(upto) < n) { const i = Math.floor(upto); pts.push([w * (i + f) / n, h * (1 - lerp(vals[i], vals[i + 1], f))]); }
  if (pts.length < 2) return '';
  const d = 'M' + pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' L');
  const tip = pts[pts.length - 1];
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw * 2.6}" stroke-linecap="round" stroke-linejoin="round" opacity="0.28" filter="url(#soft)"/>` +
    path(d, { stroke: color, sw }) + (dot ? circle(tip[0], tip[1], sw * 1.3, { fill: color, stroke: 'none' }) : '');
}
// The point of chartLine at progress p (handy to pin a label to the tip). Same options.
export function chartTip(vals, { w = 1200, h = 500, p = 1 } = {}) {
  const n = vals.length - 1, upto = clamp(p) * n, i = Math.min(n - 1, Math.floor(upto)), f = upto - i;
  return [w * (i + f) / n, h * (1 - lerp(vals[i], vals[Math.min(n, i + 1)], f))];
}
// Faint grid for the dark stage. Origin = top-left of the plot area.
export function chartGrid(w = 1200, h = 500, { cols = 8, rows = 4 } = {}) {
  let s = '';
  for (let i = 0; i <= cols; i++) s += line(w * i / cols, 0, w * i / cols, h, { stroke: DARK.grid, sw: 3 });
  for (let i = 0; i <= rows; i++) s += line(0, h * i / rows, w, h * i / rows, { stroke: DARK.grid, sw: 3 });
  return s + line(0, h, w, h, { stroke: DARK.soft, sw: 4, op: 0.6 }) + line(0, 0, 0, h, { stroke: DARK.soft, sw: 4, op: 0.6 });
}

// Glass office tower drawn in glowing lines on the dark stage. Origin = ground centre. crack: 0..1 spreads cracks.
export function glassTower({ w = 420, h = 720, crack = 0, color = DARK.green, name = 'NVIDIA', seed = 3 } = {}) {
  let s = `<path d="M${-w / 2},0 L${-w / 2 + 30},${-h} L${w / 2 - 30},${-h} L${w / 2},0 Z" fill="${color}" opacity="0.1" filter="url(#soft)"/>`;
  s += path(`M${-w / 2},0 L${-w / 2 + 30},${-h} L${w / 2 - 30},${-h} L${w / 2},0 Z`, { fill: '#13241a', stroke: color, sw: 6 });
  for (let i = 1; i < 6; i++) { const x0 = lerp(-w / 2, w / 2, i / 6), x1 = lerp(-w / 2 + 30, w / 2 - 30, i / 6); s += line(x0, 0, x1, -h, { stroke: color, sw: 3, op: 0.45 }); }
  for (let j = 1; j < 14; j++) { const y = -h * j / 14, k = j / 14; s += line(lerp(-w / 2, -w / 2 + 30, k), y, lerp(w / 2, w / 2 - 30, k), y, { stroke: color, sw: 3, op: 0.35 }); }
  s += rect(-w / 2 + 50, -h - 70, w - 100, 64, { fill: '#13241a', stroke: color, sw: 5, r: 6 }) + text(name, 0, -h - 24, { size: 46, font: 'print', fill: color, weight: 700, ls: 6 });
  s += flat(`M${-w / 2 + 60},-40 L${-w / 2 + 120},${-h + 40} L${-w / 2 + 150},${-h + 40} L${-w / 2 + 90},-40 Z`, '#ffffff', 0.06);
  if (crack > 0) {
    // jagged cracks growing out from an impact point
    const ox = w * 0.08, oy = -h * 0.55, arms = 7;
    for (let a = 0; a < arms; a++) {
      const ang = (a / arms) * Math.PI * 2 + rnd(seed + a) * 0.6, len = (h * 0.5) * (0.5 + rnd(seed + a * 3) * 0.6) * clamp(crack * 1.2 - a * 0.04);
      if (len <= 2) continue;
      let d = `M${ox},${oy}`, px = ox, py = oy;
      for (let k = 1; k <= 5; k++) { const r = len * k / 5, j = (rnd(seed + a * 7 + k) - 0.5) * 0.5; px = ox + Math.cos(ang + j) * r; py = oy + Math.sin(ang + j) * r; px = clamp(px, -w / 2 + 20, w / 2 - 20); py = clamp(py, -h + 10, -10); d += ` L${px.toFixed(1)},${py.toFixed(1)}`; }
      s += path(d, { stroke: '#e8fff0', sw: 5 }) + path(d, { stroke: DARK.red, sw: 2.5, op: 0.8 });
    }
    s += circle(ox, oy, 10 + crack * 8, { stroke: '#e8fff0', sw: 4 });
  }
  return s;
}

// Hanging cone lamp over a table (dark rooms). Origin = ceiling attach point. drop = cord length.
export function coneLamp({ drop = 260, on = 1, beam = 760, beamW = 900, color = '#fff2b0', shade = '#3a3942', swing = 0 } = {}) {
  let s = `<g transform="rotate(${swing.toFixed(2)})">`;
  if (on > 0) s += flat(`M-60,${drop + 30} L60,${drop + 30} L${beamW / 2},${drop + beam} L${-beamW / 2},${drop + beam} Z`, color, 0.16 * on);
  s += line(0, 0, 0, drop - 50, { sw: 5 }) + path(`M-90,${drop + 30} L-30,${drop - 56} L30,${drop - 56} L90,${drop + 30} Z`, { fill: shade });
  if (on > 0) s += ellipse(0, drop + 30, 84, 13, { fill: '#fff6c8', sw: 5 });
  return s + '</g>';
}

// Police notice / office sign plate on a wall, hand-lettered. Origin = centre.
export function wallSign(str, { w = 360, h = 90, fill = '#2c3e66', ink = '#fbf8f0', size = 50 } = {}) {
  return rect(-w / 2, -h / 2, w, h, { fill, r: 8 }) + rect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, { stroke: ink, sw: 3, r: 5, op: 0.6 }) + text(str, 0, size * 0.34, { size, font: 'print', fill: ink, weight: 700, ls: 4 });
}

// Simple world clock (time-zone row clock on an analysts' wall). Origin = centre.
export function zoneClock(h = 3, m = 0, { r = 54, label = '' } = {}) {
  let s = circle(0, 0, r + 8, { fill: '#3a3942' }) + circle(0, 0, r, { fill: '#fbf8f0', sw: 4 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += line(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9, { sw: 3 }); }
  const ah = (h + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2;
  s += line(0, 0, Math.sin(ah) * r * 0.5, -Math.cos(ah) * r * 0.5, { sw: 6 }) + line(0, 0, Math.sin(am) * r * 0.75, -Math.cos(am) * r * 0.75, { sw: 4 }) + circle(0, 0, 5, { fill: INK, stroke: 'none' });
  if (label) s += text(label, 0, r + 46, { size: 30, font: 'print', fill: '#e3ded2' });
  return s;
}

// Jensen's office (spy02, and the "eleven" chapter): window on the city, bookshelf, plant, a framed picture.
// Full frame; drawn without the sitter, desk or chair. night: evening light.
export function jensenOffice(t, { night = true, plant: withPlant = true, wall } = {}) {
  const sky = night ? '#2b3557' : '#bfe3f2';
  const view = at({ x: -330, y: 230 }, skyline(700, 380, { seed: 8, far: night ? '#3d4670' : '#a8b9cf', near: night ? '#2a3155' : '#8297b4', lit: '#ffe6a0', unlit: night ? 'rgba(10,10,20,0.35)' : 'rgba(28,27,34,0.2)', tower: false, litShare: night ? 0.45 : 0.15 }));
  return room({ wall: wall || (night ? '#59617a' : '#cfc6b4'), floor: night ? '#3a3640' : '#8a7a68', floorY: 900 }) +
    at({ x: 470, y: 380 }, bigWindow(620, 400, { sky, view, cols: 3, frame: night ? '#9aa0b4' : C.grey1 })) +
    at({ x: 1600, y: 900 }, bookshelf({ w: 380, h: 640, seed: 6 })) +
    (withPlant ? at({ x: 1210, y: 900, s: 0.9 }, plant({ h: 380, sway: wob(t, 0.6, 2) })) : '') +
    at({ x: 1150, y: 260, s: 0.8 }, rect(-110, -80, 220, 160, { fill: C.woodDark, r: 6 }) + rect(-94, -64, 188, 128, { fill: '#8fb5c9', sw: 5 }) + path('M-90,40 L-30,-20 L10,20 L50,-30 L90,30', { sw: 5, stroke: '#3f7a2c' }));
}

