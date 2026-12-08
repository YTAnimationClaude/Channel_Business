// Props for the "eleven" chapter (eleven01-eleven13) of long-nvidia-spy: the eleven days. Horizontal frame.
// One function per prop; the origin is stated in each comment. Place with at({x, y, s}, prop()).
import { C, INK, W, H, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, rnd, wob, clamp, lerp, clipRect } from '../../../engine/core.js';
import { wallCalendar } from '../../../engine/props/stagecraft.js';
import { DARK } from './common.js';

// Small corner calendar that keeps the clock in view. Origin = centre. day: number or text on the page;
// prev + flip (0..1) shows the previous page tearing away. header: month band.
export function cornerCal(day, { prev = '', flip = 0, header = 'NOV', s = 0.78, color = C.red } = {}) {
  return at({ s }, wallCalendar({ w: 200, h: 236, header, big: String(day), prev: String(prev), flip, color, bigSize: String(day).length > 2 ? 64 : 104 }));
}

// Flat computer monitor. Origin = base centre. content: svg in screen coordinates (origin = screen centre).
export function flatMonitor({ w = 720, h = 430, content = '', screen = '#f4f6f8', body = '#2a2932' } = {}) {
  const [defs, id] = clipRect(-w / 2, -h / 2, w, h, 6);
  let s = path('M-110,0 L110,0 L80,-26 L-80,-26 Z', { fill: body }) + rect(-22, -110, 44, 90, { fill: body });
  s += at({ y: -110 - h / 2 - 22 }, rect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, { fill: body, r: 14 }) + defs + rect(-w / 2, -h / 2, w, h, { fill: screen, sw: 4, r: 6 }) + at({ clip: id }, content) +
    flat(`M${-w / 2 + 30},${h / 2} L${-w / 2 + 180},${-h / 2} L${-w / 2 + 240},${-h / 2} L${-w / 2 + 90},${h / 2} Z`, '#ffffff', 0.08));
  return s;
}

// An e-mail on screen: To line, subject bar and lines of text appearing (p 0..1). Screen coordinates, origin = centre.
export function mailScreen(p = 1, { w = 720, h = 430, to = 'ALL EMPLOYEES' } = {}) {
  let s = rect(-w / 2, -h / 2, w, 56, { fill: '#2f6b47', stroke: 'none' }) + circle(-w / 2 + 30, -h / 2 + 28, 9, { fill: '#fbf8f0', stroke: 'none' }) + circle(-w / 2 + 58, -h / 2 + 28, 9, { fill: '#fbf8f0', stroke: 'none', op: 0.6 });
  s += text('To: ' + to, -w / 2 + 30, -h / 2 + 104, { size: 38, font: 'print', anchor: 'start', weight: 700 }) + line(-w / 2 + 24, -h / 2 + 124, w / 2 - 24, -h / 2 + 124, { sw: 3, op: 0.35 });
  const rows = 8, shown = p * rows;
  for (let i = 0; i < rows; i++) {
    const k = clamp(shown - i); if (k <= 0) break;
    const full = w - 80 - (i % 3 === 2 ? 180 : i % 2 ? 60 : 0);
    s += line(-w / 2 + 30, -h / 2 + 160 + i * 32, -w / 2 + 30 + full * k, -h / 2 + 160 + i * 32, { sw: 6, stroke: '#5b5a60', op: 0.75 });
  }
  const k = clamp(shown - Math.floor(shown)), r = Math.min(rows - 1, Math.floor(shown));
  if (p < 1) s += rect(-w / 2 + 30 + (w - 80) * k + 6, -h / 2 + 146 + r * 32, 4, 28, { fill: INK, stroke: 'none' });
  return s;
}

// Leather briefcase. Origin = bottom centre.
export function briefcase({ w = 150, h = 104, color = '#5c3a26' } = {}) {
  return path(`M-28,${-h} q0,-26 28,-26 q28,0 28,26`, { sw: 8 }) + rect(-w / 2, -h, w, h, { fill: color, r: 10 }) +
    line(-w / 2, -h + 30, w / 2, -h + 30, { sw: 4, stroke: 'rgba(0,0,0,0.35)' }) + rect(-12, -h + 22, 24, 18, { fill: '#c8a24a', sw: 4, r: 3 });
}

// Boardroom: dark wood panels, a tall window on the city, a painting and wall lights. Full frame; floorY 880.
export function boardRoom(t = 0, { day = true } = {}) {
  let s = rect(-20, -20, W + 40, 920, { fill: '#7a5236', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += rect(i * 220 - 40, 40, 200, 380, { fill: 'rgba(0,0,0,0.08)', sw: 4, r: 4 }) + rect(i * 220 - 40, 460, 200, 360, { fill: 'rgba(0,0,0,0.08)', sw: 4, r: 4 });
  s += rect(-20, 820, W + 40, 60, { fill: '#5a3a26', stroke: 'none' }) + rect(-20, 880, W + 40, 260, { fill: '#4a3428', stroke: 'none' }) + line(-20, 880, W + 20, 880);
  // window
  s += rect(140, 120, 460, 560, { fill: '#9aa0b4', r: 6 }) + rect(160, 140, 420, 520, { fill: day ? '#bfe3f2' : '#2b3557', sw: 5 });
  for (let i = 0; i < 6; i++) { const bx = 170 + i * 70, bh = 160 + rnd(i + 3) * 220; s += rect(bx, 660 - bh, 62, bh, { fill: day ? '#a8b9cf' : '#3d4670', sw: 4 }); }
  s += line(370, 140, 370, 660, { sw: 8, stroke: '#9aa0b4' }) + line(160, 400, 580, 400, { sw: 8, stroke: '#9aa0b4' });
  // painting + sconces
  s += at({ x: 1180, y: 300 }, rect(-200, -130, 400, 260, { fill: '#c8a24a', r: 6 }) + rect(-176, -106, 352, 212, { fill: '#5e7f6a', sw: 5 }) + path('M-176,60 Q-80,-30 0,30 T176,-10 L176,106 L-176,106 Z', { fill: '#3f5a4a', sw: 4 }) + circle(110, -50, 26, { fill: '#f6d37a', sw: 4 }));
  for (const x of [880, 1480]) s += at({ x, y: 300 }, `<circle cx="0" cy="-30" r="70" fill="#ffe7a0" opacity="0.35" filter="url(#glow)"/>` + rect(-12, -8, 24, 34, { fill: '#c8a24a', sw: 4, r: 4 }) + path('M-34,-18 L34,-18 L22,-70 L-22,-70 Z', { fill: '#f4e3b0' }));
  return s;
}

// Long boardroom table seen from the front. Origin = centre of the front edge of the top. depth = visible top depth.
export function boardTable({ w = 1500, depth = 120, top = '#5a311d', front = '#46261a' } = {}) {
  return path(`M${-w / 2 + 70},${-depth} L${w / 2 - 70},${-depth} L${w / 2},0 L${-w / 2},0 Z`, { fill: top }) +
    flat(`M${-w / 2 + 200},${-depth + 18} L${w / 2 - 300},${-depth + 18} L${w / 2 - 280},-14 L${-w / 2 + 180},-14 Z`, '#ffffff', 0.06) +
    rect(-w / 2 - 12, 0, w + 24, 34, { fill: top, r: 6 }) + rect(-w / 2 + 10, 34, w - 20, 400, { fill: front });
}

// Desk phone that can ring: the handset jumps and sound arcs pulse. Origin = base centre. ring 0..1, t = time.
export function ringPhone(t = 0, { ring = 1, color = '#3a3942', seed = 0 } = {}) {
  const jump = ring > 0 ? Math.abs(Math.sin(t * 26 + seed)) * 10 * ring : 0, tilt = ring > 0 ? Math.sin(t * 31 + seed) * 6 * ring : 0;
  let s = path('M-90,0 L90,0 L70,-70 L-70,-70 Z', { fill: color });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += rect(-30 + c * 22 - 7, -58 + r * 16, 14, 10, { fill: '#e3ded2', sw: 3, r: 2 });
  s += circle(58, -50, 7, { fill: ring > 0 && Math.sin(t * 12 + seed) > 0 ? '#ff5d4a' : '#5b2a2a', sw: 3 });
  s += at({ y: -78 - jump, r: tilt }, path('M-96,0 Q-100,-30 -70,-30 L70,-30 Q100,-30 96,0 L60,0 L54,-14 L-54,-14 L-60,0 Z', { fill: color }));
  if (ring > 0) for (let i = 0; i < 2; i++) { const ph = ((t * 1.6 + i * 0.5 + seed * 0.1) % 1); const r = 60 + ph * 90; s += path(`M${-r * 0.7},${-120 - r * 0.5} Q0,${-150 - r * 0.9} ${r * 0.7},${-120 - r * 0.5}`, { sw: 6, op: (1 - ph) * ring }); }
  return s;
}

// Conference microphone on a weighted base (earnings call). Origin = base centre.
export function confMic({ on = 1 } = {}) {
  return ellipse(0, -8, 70, 16, { fill: '#3a3942' }) + path('M0,-14 Q6,-120 -30,-200', { sw: 8 }) + at({ x: -36, y: -214, r: -30 }, rect(-16, -36, 32, 60, { fill: '#3a3942', r: 14 }) + rect(-12, -32, 24, 24, { fill: '#6c6e86', stroke: 'none', r: 10 })) +
    circle(30, -12, 7, { fill: on ? '#ff5d4a' : '#5b2a2a', sw: 3 });
}

// Pocket calculator. Origin = centre. display = digits shown.
export function calculator({ display = '0', w = 170, h = 230, color = '#3a3942' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: color, r: 16 }) + rect(-w / 2 + 16, -h / 2 + 16, w - 32, 54, { fill: '#c8d8b0', sw: 4, r: 6 });
  s += text(display, w / 2 - 26, -h / 2 + 58, { size: 38, font: 'print', anchor: 'end' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += rect(-w / 2 + 18 + c * ((w - 36) / 4), -h / 2 + 88 + r * 34, (w - 36) / 4 - 8, 26, { fill: c === 3 ? C.orange : '#e3ded2', sw: 3, r: 5 });
  return s;
}

// Open ledger book seen from slightly above. Origin = centre of the spine.
export function ledgerBook({ w = 760, h = 420, title = '' } = {}) {
  let s = path(`M0,${-h / 2} Q${-w * 0.25},${-h / 2 - 22} ${-w / 2},${-h / 2 + 6} L${-w / 2},${h / 2} Q${-w * 0.25},${h / 2 - 22} 0,${h / 2} Z`, { fill: '#fbf6e6' });
  s += path(`M0,${-h / 2} Q${w * 0.25},${-h / 2 - 22} ${w / 2},${-h / 2 + 6} L${w / 2},${h / 2} Q${w * 0.25},${h / 2 - 22} 0,${h / 2} Z`, { fill: '#fbf6e6' });
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 9; i++) { const y = -h / 2 + 70 + i * 36; s += line(side * 30, y, side * (w / 2 - 30), y, { sw: 2.5, stroke: '#9fc0d6' }); }
    s += line(side * (w / 2 - 120), -h / 2 + 40, side * (w / 2 - 120), h / 2 - 20, { sw: 2.5, stroke: '#d98a7a' });
    for (let i = 0; i < 8; i++) { const y = -h / 2 + 96 + i * 36; s += path(`M${side * 40},${y - 6} q10,-8 20,0 t20,0 t20,0 t20,0`, { sw: 3.5, op: 0.6 }) + text(String(((i * 37 + (side + 2) * 19) % 90) + 10) + ',' + String((i * 53 + 7) % 900 + 100).padStart(3, '0'), side * (w / 2 - 40), y + 2, { size: 26, font: 'print', anchor: side > 0 ? 'end' : 'start', fill: INK }); }
  }
  if (title) s += text(title, -w / 4, -h / 2 + 40, { size: 34, font: 'print', weight: 700 });
  s += line(0, -h / 2, 0, h / 2, { sw: 5 });
  return s;
}

// Big magnifying glass. Origin = centre of the lens. r = lens radius. Handle points down-right.
export function magnifier({ r = 150 } = {}) {
  return at({ r: 40 }, rect(-22, r + 6, 44, r * 1.2, { fill: '#5c3a26', r: 14 })) +
    circle(0, 0, r, { fill: 'rgba(200,230,245,0.35)', sw: 16, stroke: '#3a3942' }) + path(`M${-r * 0.55},${-r * 0.3} Q${-r * 0.4},${-r * 0.6} ${-r * 0.1},${-r * 0.65}`, { stroke: '#ffffff', sw: 10, op: 0.7 });
}

// Packet of new rules from Washington: capitol letterhead, "NEW RULES". Origin = centre.
export function rulesPacket({ w = 420, h = 540, title = 'NEW RULES', sheets = 3 } = {}) {
  let s = '';
  for (let i = sheets - 1; i > 0; i--) s += rect(-w / 2 + i * 12, -h / 2 + i * 10, w, h, { fill: '#f4f1e6', sw: 5 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 6 });
  // tiny capitol letterhead
  s += at({ y: -h / 2 + 90, s: 0.11 }, rect(-450, -170, 900, 170, { fill: '#d9d5c8', sw: 30 }) + path('M-100,-170 Q-100,-470 0,-480 Q100,-470 100,-170 Z', { fill: '#d9d5c8', sw: 30 }));
  s += text(title, 0, -h / 2 + 170, { size: 66, font: 'print', weight: 700 }) + line(-w / 2 + 40, -h / 2 + 194, w / 2 - 40, -h / 2 + 194, { sw: 5 });
  for (let i = 0; i < 8; i++) s += line(-w / 2 + 40, -h / 2 + 240 + i * 34, w / 2 - 40 - (i % 3 === 2 ? 90 : 0), -h / 2 + 240 + i * 34, { sw: 4, stroke: C.grey3 });
  return s + path(`M${-w / 2 + 20},${-h / 2 - 16} l20,0 l0,40`, { sw: 8, stroke: '#a9a9b4' });
}

// Envelope seen from above. Origin = centre. open 0..1 lifts the flap.
export function envelope({ w = 620, h = 400, open = 0, color = '#efe4c8' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: color, r: 6 });
  s += path(`M${-w / 2},${h / 2} L0,${h * 0.02} L${w / 2},${h / 2}`, { sw: 5, op: 0.6 });
  const fy = lerp(h * 0.12, -h * 1.0, open);
  s += path(`M${-w / 2},${-h / 2} L0,${fy} L${w / 2},${-h / 2} Z`, { fill: open > 0.5 ? '#e2d6b6' : color });
  return s;
}

// Letter of assurance (generic). Origin = centre. hi 0..1 highlights the key line.
export function assuranceLetter({ w = 760, h = 900, hi = 0 } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 18, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 6 });
  s += text('FROM: SENIOR OFFICIALS', 0, -h / 2 + 86, { size: 50, font: 'print', weight: 700 }) + line(-w / 2 + 50, -h / 2 + 116, w / 2 - 50, -h / 2 + 116, { sw: 5 });
  s += text('TO: THE BOARD', -w / 2 + 60, -h / 2 + 186, { size: 42, font: 'print', anchor: 'start' });
  for (let i = 0; i < 4; i++) s += path(`M${-w / 2 + 60},${-h / 2 + 250 + i * 44} q20,-10 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 ${i === 3 ? '' : 't40,0 t40,0 t40,0'}`, { sw: 4, op: 0.5 });
  const y = h / 2 - 300;
  if (hi > 0) s += rect(-w / 2 + 40, y - 56, (w - 80) * hi, 80, { fill: '#f6e27a', stroke: 'none', op: 0.85 });
  s += text('NO NATIONAL', 0, y, { size: 60, font: 'print', weight: 700 }) + text('SECURITY RISK.', 0, y + 64, { size: 60, font: 'print', weight: 700 });
  s += path(`M${w / 2 - 300},${h / 2 - 110} q20,-40 40,0 t40,-10 q20,-30 40,0 t50,-6`, { sw: 6, stroke: '#2a3a8a' }) + line(w / 2 - 320, h / 2 - 80, w / 2 - 60, h / 2 - 80, { sw: 3, op: 0.5 });
  return s;
}

// Server rack with blinking lights (a customer's data centre). Origin = floor centre. t = time.
export function serverRack(t = 0, { w = 240, h = 620, seed = 0 } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#2a2932', r: 8 });
  for (let i = 0; i < 9; i++) {
    const y = -h + 24 + i * ((h - 40) / 9);
    s += rect(-w / 2 + 16, y, w - 32, (h - 40) / 9 - 10, { fill: '#3a3942', sw: 4, r: 4 }) + line(-w / 2 + 30, y + 22, w / 2 - 90, y + 22, { sw: 4, stroke: '#5b5a60' });
    for (let k = 0; k < 3; k++) s += circle(w / 2 - 70 + k * 18, y + 22, 5, { fill: Math.sin(t * (5 + k) + i * 2 + seed) > 0 ? '#8fd14f' : '#2f4a2a', stroke: 'none' });
  }
  return s;
}

// Wall of trading screens with red falling lines. Origin = centre.
export function tradingWall(t = 0, { cols = 3, rows = 2, w = 260, h = 170 } = {}) {
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c - (cols - 1) / 2) * (w + 20), y = (r - (rows - 1) / 2) * (h + 20);
    s += rect(x - w / 2, y - h / 2, w, h, { fill: '#101a14', sw: 6, r: 6 });
    let d = `M${x - w / 2 + 16},${y - h / 2 + 40}`;
    for (let k = 1; k <= 8; k++) d += ` L${x - w / 2 + 16 + k * (w - 32) / 8},${y - h / 2 + 40 + k * 12 + (rnd(r * 9 + c * 3 + k) - 0.5) * 30}`;
    s += path(d, { stroke: DARK.red, sw: 5 });
  }
  return s;
}

// Big old-fashioned desk telephone (base). Origin = base centre. The handset is drawn separately (bigHandset).
export function bigPhoneBase({ color = '#c8423a' } = {}) {
  return path('M-150,0 L150,0 L120,-120 L-120,-120 Z', { fill: color }) + circle(0, -70, 46, { fill: '#fbf8f0', sw: 5 }) + circle(0, -70, 14, { fill: color, sw: 4 }) +
    rect(-130, -150, 260, 34, { fill: tone2(color), r: 14 });
}
// Handset of the big phone. Origin = the middle of the grip; held upright beside the head (earpiece up).
export function bigHandset({ color = '#c8423a' } = {}) {
  return path('M-20,-120 Q-60,-120 -60,-80 L-50,-60 L-10,-70 Z', { fill: color }) + path('M-20,120 Q-60,120 -60,80 L-50,60 L-10,70 Z', { fill: color }) +
    path('M-10,-100 Q14,0 -10,100 L-34,90 Q-14,0 -34,-90 Z', { fill: color });
}
const tone2 = (c) => '#a8322b';

// Coiled phone cord from (x1, y1) to (x2, y2) in the caller's coordinates.
export function cord(x1, y1, x2, y2, { loops = 14, r = 12 } = {}) {
  let d = `M${x1},${y1}`;
  for (let i = 1; i <= loops; i++) { const k = i / loops, x = lerp(x1, x2, k), y = lerp(y1, y2, k) + Math.sin(k * Math.PI) * 60; d += ` q${r},${-r} ${(x2 - x1) / loops},${(y2 - y1) / loops + (Math.sin(k * Math.PI) - Math.sin((i - 1) / loops * Math.PI)) * 60}`; }
  return path(d, { sw: 6 });
}

// The black leather jacket on its hanger, off the rack (same drawing as coatRack's jacket in props/common.js).
// Origin = the hanger hook. sway: degrees.
export function jacketOnHanger(sway = 0) {
  return at({ r: sway }, path('M0,0 q-10,-24 6,-30 q14,-4 12,12', { sw: 6 }) + path('M-40,10 L40,10', { sw: 7 }) +
    at({ x: -60, y: 452 }, path('M10,-452 q50,-22 100,0 l44,120 l-36,16 l-12,-50 l0,180 h-92 l0,-180 l-12,50 l-36,-16 Z', { fill: '#2a2932' }) + line(60, -448, 60, -186, { sw: 4, stroke: '#4b4a55' })));
}
