// Sets and props drawn for "openai-five-days". Each function returns SVG around the origin named in its comment.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, flat, text, textBlock, clipRect, lerp, clamp, rnd, rays } from '../../../engine/core.js';
import { person, tone } from '../../../engine/character.js';
import { bigWindow, skyline, plant, wallClock, sconce, hangingLamp } from '../../../engine/props/office.js';

// ---------------------------------------------------------------- generic office pieces
// Office wall + floor. floorY = skirting line. Full frame.
export function officeRoom({ wall = '#dfe3dc', wall2 = '#cfd5cc', floor = '#a9b0b8', floorY = 1240, planks = true } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: wall, stroke: 'none' });
  for (let x = -40; x < W + 80; x += 120) s += flat(`M${x},-100 H${x + 60} V${floorY} H${x} Z`, wall2, 0.35);
  s += rect(-100, floorY, W + 200, H, { fill: floor, stroke: 'none' });
  if (planks) for (let y = floorY + 60, k = 0; y < H + 40; y += 70 + k * 12, k++) s += line(-100, y, W + 100, y, { sw: 4, stroke: tone(floor, -0.2), op: 0.6 });
  s += rect(-100, floorY - 24, W + 200, 30, { fill: tone(wall, -0.25) }) ;
  return s;
}

// Hand-lettered company sign on a wall panel. Origin = centre.
export function wallSign(str, { w = 520, h = 150, fill = '#2b2e3b', ink = '#fbf8f0', size = 96, font = 'print' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 16 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 16 }) + text(str, 0, size * 0.34, { size, font, fill: ink, weight: 700 });
}

// ---------------------------------------------------------------- keynote stage (L2)
// Full frame: dark hall, curtain, the stage floor at stageY, rows of audience heads in front (below the captions).
export function keynoteStage({ t = 0, lights = 1, stageY = 1180 } = {}) {
  let s = rect(-100, -100, W + 200, H + 200, { fill: '#1b1d2e', stroke: 'none' });
  for (let x = -60; x < W + 60; x += 90) s += path(`M${x},-100 Q${x + 20},${stageY * 0.5} ${x},${stageY} L${x + 90},${stageY} Q${x + 70},${stageY * 0.5} ${x + 90},-100 Z`, { fill: '#2a2d48', sw: 4, stroke: '#141626' });
  s += flat(`M-100,-100 H${W + 100} V40 H-100 Z`, '#141626');
  // stage lamps on a truss
  s += rect(-20, 70, W + 40, 26, { fill: '#3a3942', sw: 5 });
  for (const x of [140, 400, 680, 940]) s += at({ x, y: 96 }, rect(-34, 0, 68, 60, { fill: '#4b4a55', r: 8, sw: 5 }) + ellipse(0, 60, 30, 10, { fill: lights > 0.5 ? '#fff6c8' : '#5b5a60', sw: 4 }));
  // stage floor
  s += path(`M-100,${stageY} H${W + 100} V${stageY + 120} H-100 Z`, { fill: '#3a3550' }) + line(-100, stageY + 22, W + 100, stageY + 22, { sw: 4, stroke: '#5a5478' });
  s += rect(-100, stageY + 120, W + 200, H, { fill: '#121320', stroke: 'none' });
  return s;
}
// Rows of audience heads seen from behind. Origin = top-left of the first row. t moves them a little.
export function audience({ t = 0, rows = 3, cheer = 0 } = {}) {
  let s = '';
  const cols = ['#1c1b22', '#5a3e2b', '#3a2a20', '#8a5a3c', '#c9c6c0', '#d9a84a'];
  for (let r = 0; r < rows; r++) for (let i = 0; i < 9; i++) {
    const x = -40 + i * 135 + (r % 2) * 66 + rnd(i + r * 9) * 20, y = r * 120 + Math.sin(t * 3 + i + r) * 4 - cheer * 18 * Math.abs(Math.sin(t * 9 + i * 1.7));
    const hc = cols[Math.floor(rnd(i * 3 + r) * cols.length)];
    s += at({ x, y }, path('M-80,140 Q-80,40 0,40 Q80,40 80,140 Z', { fill: ['#3a3e5a', '#4a3a4a', '#2f4a4a'][(i + r) % 3], sw: 5 }) + circle(0, 0, 56, { fill: hc, sw: 5 }) +
      (cheer > 0.3 && (i + r) % 3 === 0 ? line(-50, 60, -90, -80 - 20 * Math.sin(t * 9 + i), { sw: 11 }) : ''));
  }
  return s;
}
// rolling counter digits: value shown with commas. Origin = centre baseline.
export function counter(v, { size = 130, fill = '#fbf8f0', outline = INK } = {}) {
  const str = Math.round(v).toLocaleString('en-US');
  return text(str, 0, 0, { size, font: 'marker', fill, outline, ow: size * 0.12 });
}

// ---------------------------------------------------------------- the statement page (L3)
// A big wall monitor showing a plain blog page. Origin = centre. type 0..1 reveals the key line; under 0..1 draws
// the red underline; grey 0..1 fades the CEO's photo.
export function statementScreen({ w = 900, h = 640, type = 1, under = 0, grey = 0, face = null } = {}) {
  let s = rect(-w / 2 - 26, -h / 2 - 26, w + 52, h + 52, { fill: '#2a2932', r: 20 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fbf8f0', r: 6, sw: 5 });
  // browser bar
  s += rect(-w / 2, -h / 2, w, 56, { fill: '#d9dde6', r: 6, sw: 5 }) + [0, 1, 2].map(i => circle(-w / 2 + 34 + i * 30, -h / 2 + 28, 9, { fill: [C.red, C.yellow, C.green][i], sw: 3 })).join('') + rect(-w / 2 + 140, -h / 2 + 12, w - 180, 32, { fill: '#fbf8f0', r: 16, sw: 3 });
  // headline bars + photo
  s += rect(-w / 2 + 50, -h / 2 + 96, 220, 220, { fill: '#c7cde0', r: 10, sw: 5 });
  if (face) { const [fd, fid] = clipRect(-w / 2 + 50, -h / 2 + 96, 220, 220, 10); s += fd + at({ clip: fid }, at({ x: -w / 2 + 160, y: -h / 2 + 200 + 231, s: 0.62 }, face)); }
  if (grey > 0) s += rect(-w / 2 + 50, -h / 2 + 96, 220, 220, { fill: '#8d8a86', stroke: 'none', r: 10, op: 0.72 * grey });
  s += rect(-w / 2 + 50, -h / 2 + 96, 220, 220, { r: 10, sw: 5 });
  for (let i = 0; i < 4; i++) s += rect(-w / 2 + 300, -h / 2 + 110 + i * 46, (i === 0 ? 0.9 : 0.7 - i * 0.1) * (w - 360), 22, { fill: i === 0 ? '#5b5a60' : '#bdb8ae', stroke: 'none', r: 11 });
  // the key line
  const ln = '"...no longer has', ln2 = 'confidence..."';
  const k = Math.floor(clamp(type) * (ln.length + ln2.length));
  s += text(ln.slice(0, k), -w / 2 + 50, 70, { size: 84, font: 'print', anchor: 'start', fill: INK });
  s += text(ln2.slice(0, Math.max(0, k - ln.length)), -w / 2 + 50, 170, { size: 84, font: 'print', anchor: 'start', fill: INK });
  if (under > 0) s += path(`M${-w / 2 + 50},196 q${440 * 0.5 * under},14 ${440 * under},-2`, { stroke: C.red, sw: 11 });
  for (let i = 0; i < 1; i++) s += rect(-w / 2 + 50, 250 + i * 44, (0.8 - i * 0.25) * (w - 100), 20, { fill: '#d9d4c8', stroke: 'none', r: 10 });
  return s;
}

// ---------------------------------------------------------------- stopwatch (L4)
// Origin = centre. sec = seconds left (0..60), shown as a sweeping red hand and a digital readout.
export function stopwatch(sec = 60, { r = 170 } = {}) {
  let s = rect(-26, -r - 60, 52, 40, { fill: C.grey3, r: 8, sw: 6 }) + circle(0, -r - 70, 26, { fill: C.grey2, sw: 6 });
  s += at({ r: -40 }, rect(-16, -r - 30, 32, 30, { fill: C.grey3, r: 6, sw: 5 }));
  s += circle(0, 0, r + 22, { fill: C.grey4 }) + circle(0, 0, r, { fill: '#fbf8f0' });
  const a = (1 - sec / 60) * Math.PI * 2;
  if (sec < 60) s += path(`M0,0 L0,${-r + 14} A${r - 14},${r - 14} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * (r - 14)},${-Math.cos(a) * (r - 14)} Z`, { fill: '#f6c9c0', stroke: 'none' });
  for (let i = 0; i < 12; i++) { const b = i / 12 * Math.PI * 2; s += line(Math.sin(b) * (r - 10), -Math.cos(b) * (r - 10), Math.sin(b) * (r - 34), -Math.cos(b) * (r - 34), { sw: i % 3 ? 4 : 7 }); }
  s += line(0, 0, Math.sin(a) * (r - 30), -Math.cos(a) * (r - 30), { sw: 9, stroke: C.red }) + circle(0, 0, 14, { fill: C.red, sw: 5 });
  const ss = Math.max(0, Math.ceil(sec));
  s += rect(-78, r * 0.32, 156, 64, { fill: '#2b2e3b', r: 10, sw: 5 }) + text(`0:${String(ss).padStart(2, '0')}`, 0, r * 0.32 + 50, { size: 52, font: 'marker', fill: '#ff7a6a' });
  return s;
}

// ---------------------------------------------------------------- lanyard badge (L6)
// Origin = the clip at the top. label = the badge word.
export function guestBadge({ w = 150, h = 110, label = 'GUEST', color = C.red } = {}) {
  return rect(-12, -6, 24, 22, { fill: C.grey3, r: 4, sw: 4 }) + rect(-w / 2, 14, w, h, { fill: '#fbf8f0', r: 12, sw: 5 }) + rect(-w / 2, 14, w, h * 0.34, { fill: color, r: 12, sw: 5 }) +
    rect(-w / 2 + 3, 14 + h * 0.2, w - 6, h * 0.14, { fill: color, stroke: 'none' }) + text(label, 0, 14 + h * 0.8, { size: h * 0.36, font: 'print', weight: 700 });
}

// ---------------------------------------------------------------- portrait frame (L7)
// Origin = centre. face = svg of a person drawn so that their head sits at (0, 0) at the right scale.
export function portrait(face, { w = 230, h = 270, mat = '#e9e2d2', bg = '#c7cde0', num = '' } = {}) {
  const [d, id] = clipRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 6);
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#c8a24a', r: 8 });
  s += d + at({ clip: id }, rect(-w / 2, -h / 2, w, h, { fill: bg, stroke: 'none' }) + face);
  s += rect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, { r: 6, sw: 5 });
  if (num) s += at({ x: w / 2 - 14, y: -h / 2 + 14 }, circle(0, 0, 40, { fill: C.yellow, sw: 6 }) + text(num, 0, 18, { size: 54, font: 'marker' }));
  return s;
}

// ---------------------------------------------------------------- red carpet (L8)
// Origin = the near end at floor level; it unrolls toward -x (to the left) up to len px. p 0..1.
export function redCarpet(p = 1, { len = 700, w0 = 220, w1 = 160 } = {}) {
  const L = len * clamp(p), wN = lerp(w1, w0, 1), wF = lerp(w0, w1, clamp(p));
  let s = path(`M0,${-w1 / 2 * 0.3} L${-L},${-wF / 2 * 0.3 - 10} L${-L},${wF * 0.3} L0,${w0 * 0.3} Z`, { fill: C.red });
  s += line(0, 0, -L, -6, { sw: 4, stroke: C.yellow, op: 0.7 });
  if (p < 1) s += at({ x: -L, y: 0 }, ellipse(0, 0, 26, 50, { fill: C.redDark }) + ellipse(0, 0, 10, 20, { fill: '#5a1f24', sw: 4 }));
  return s;
}

// ---------------------------------------------------------------- the letter (L9) and the signature wall (L10)
// A big letter pinned to a board. Origin = centre. lines 0..1 how much text is written.
export function bigLetter({ w = 560, h = 700, p = 1, title = 'TO THE BOARD' } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6' });
  s += text(title, 0, -h / 2 + 90, { size: 62, font: 'print', weight: 700 });
  const n = 9, k = clamp(p) * n;
  for (let i = 0; i < n; i++) {
    const f = clamp(k - i); if (f <= 0) break;
    const y = -h / 2 + 160 + i * 52, ww = (w - 120) * (i === n - 1 ? 0.5 : 0.9 - (i % 3) * 0.08) * f;
    s += path(`M${-w / 2 + 60},${y} q${ww / 8},-10 ${ww / 4},0 t${ww / 4},0 t${ww / 4},0 t${ww / 4},0`, { sw: 5, stroke: '#3a4a7a', op: 0.8 });
  }
  s += circle(-w / 2 + 40, -h / 2 + 30, 14, { fill: C.red, sw: 4 }) + circle(w / 2 - 40, -h / 2 + 30, 14, { fill: C.red, sw: 4 });
  return s;
}
// 770 little heads in a grid; the first `signed` of them light up with a tick. Origin = top-left. cols x rows = 35 x 22.
export function headWall(signed = 0, { cols = 35, rows = 22, cell = 26, t = 0, blinkRest = 0, total = cols * rows } = {}) {
  let s = '';
  const hues = [C.skin1, C.skin2, C.skin3, C.skin4];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c; if (i >= total) continue; const on = i < signed, x = c * cell + cell / 2, y = r * cell + cell / 2;
    if (on) s += circle(x, y, cell * 0.42, { fill: i % 7 === 0 ? '#fff6c8' : hues[i % 4], sw: 2.5 }) + path(`M${x - 5},${y} l4,5 l7,-9`, { sw: 2.5, stroke: C.greenDark });
    else s += circle(x, y, cell * 0.42, { fill: '#5b6075', sw: 2.5, op: 0.6 + 0.4 * blinkRest * Math.abs(Math.sin(t * 8 + i)) });
  }
  return s;
}

// ---------------------------------------------------------------- calendar showing day N (L12)
export function dayCalendar({ day = 1, prev = 0, flip = 0, w = 260, h = 300 } = {}) {
  const page = (d) => rect(-w / 2, -h / 2 + 60, w, h - 60, { fill: '#fbf8f0', r: 8 }) + text(String(d), 0, 70, { size: 170, font: 'marker' });
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 8 }) + page(day);
  if (flip > 0 && flip < 1 && prev) s += at({ y: -h / 2 + 60, sy: 1 - flip }, at({ y: h / 2 - 60 }, page(prev)));
  s += rect(-w / 2, -h / 2, w, 66, { fill: C.red, r: 8 }) + text('DAY', 0, -h / 2 + 50, { size: 50, font: 'marker', fill: '#fff' });
  return s;
}

// ---------------------------------------------------------------- night home office (L11)
export function homeOfficeNight({ t = 0, floorY = 1260 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#5a5a7e', stroke: 'none' });
  for (let x = -40; x < W + 80; x += 80) s += line(x, -100, x, floorY, { sw: 3, stroke: '#504f72', op: 0.7 });
  s += rect(-100, floorY, W + 200, H, { fill: '#4a3a3a', stroke: 'none' }) + rect(-100, floorY - 22, W + 200, 26, { fill: '#3f3e5e' });
  s += at({ x: 760, y: 560 }, bigWindow(420, 480, { sky: '#1f2546', cols: 2, frame: '#c8c2b2', glare: false, view: at({ x: -240, y: 240 }, skyline(480, 300, { seed: 4, far: '#2f3658', near: '#252b48', lit: '#ffd98a', tower: false, litShare: 0.4 })) + circle(120, -150, 34, { fill: '#f4ecd8', sw: 4 }) }));
  s += at({ x: 150, y: 820 }, wallClock(t, { r: 70, hour: 11.5, minute: 52 }));
  s += at({ x: 120, y: floorY + 10 }, plant({ h: 360, sway: Math.sin(t) * 0.5 }));
  return s;
}
