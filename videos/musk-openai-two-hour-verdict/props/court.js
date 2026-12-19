// Courtroom props for "musk-openai-two-hour-verdict": a modern federal courtroom in Oakland (light maple panelling,
// a blue-grey upper wall, tall windows with blinds), the judge's bench, the witness box, the jury box with its nine
// seats, counsel tables, a big wall clock (the clock is the story's key object), a gavel, the verdict form and a big
// desk calendar. Generic drawings: no real seals or emblems. Every prop names its origin in its comment.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clamp, lerp, rnd } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';

export const CR = { wall: '#b9c4cc', wallDark: '#a3afb8', maple: '#d6a96c', mapleLite: '#e4bd84', mapleDark: '#b3854c', floor: '#5d6b7c',
  carpet: '#4f5d70', blue: '#2f4466', seat: '#3f5878', brass: '#d9b25a' };

// The courtroom back wall across the frame, from y = -300 down to floorY: blue-grey plaster above, maple panelling
// below a rail, two tall windows with blinds, and a carpet floor below. Origin = frame top-left.
// opts: rail (y of the panel rail), windows: [[x, w]] (x = centre), t (for a slight blind sway), floor = true.
export function courtWall({ floorY = 1240, rail = 700, windows = [[150, 200], [930, 200]], t = 0, night = 0, floor = true } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: CR.wall, stroke: 'none' });
  for (let i = 0; i < 14; i++) s += flat(`M${-260 + i * 120},-300 h50 V${rail} h-50 Z`, 'rgba(255,255,255,0.07)');
  // a crown moulding up top
  s += rect(-300, 140, W + 600, 26, { fill: CR.wallDark, sw: 5 });
  // windows with blinds
  for (const [x, w] of windows) {
    const y0 = 220, h = rail - y0 - 40;
    const sky = night ? '#26305a' : '#cfe6f0';
    s += rect(x - w / 2 - 14, y0 - 14, w + 28, h + 28, { fill: CR.mapleDark, r: 6 }) + rect(x - w / 2, y0, w, h, { fill: sky });
    if (!night) s += flat(`M${x - w / 2 + 20},${y0 + h} L${x - w / 2 + 70},${y0} L${x - w / 2 + 110},${y0} L${x - w / 2 + 60},${y0 + h} Z`, 'rgba(255,255,255,0.35)');
    for (let i = 0; i < 9; i++) { const yy = y0 + 18 + i * (h - 30) / 8; s += line(x - w / 2 + 6, yy, x + w / 2 - 6, yy + Math.sin(t * 1.3 + i) * 1.5, { stroke: 'rgba(60,70,80,0.45)', sw: 5 }); }
    s += line(x, y0, x, y0 + h, { sw: 5 });
  }
  // panelling
  s += rect(-300, rail, W + 600, floorY - rail, { fill: CR.maple, stroke: 'none' });
  const cols = 6, pw = (W + 120) / cols;
  for (let i = 0; i < cols; i++) {
    const x = -60 + i * pw + 18;
    s += rect(x, rail + 36, pw - 36, floorY - rail - 76, { r: 6, fill: CR.mapleLite, sw: 4.5 }) + flat(`M${x + 8},${rail + 44} h18 v${floorY - rail - 92} h-18 Z`, 'rgba(255,255,255,0.18)');
  }
  s += rect(-300, rail - 16, W + 600, 30, { fill: CR.mapleDark, sw: 6 });
  if (floor) {
    s += rect(-300, floorY, W + 600, H - floorY + 400, { fill: CR.carpet, stroke: 'none' });
    for (let i = 0; i < 9; i++) s += line(-300, floorY + 40 + i * i * 14, W + 300, floorY + 40 + i * i * 14, { stroke: 'rgba(255,255,255,0.05)', sw: 6 });
    s += line(-300, floorY, W + 300, floorY);
  }
  return s;
}

// Big round wall clock. Origin = centre. min = minutes past the hour shown (can run past 60), hour = 0..12.
// glow (0..1) rings it in red for alarm moments.
export function bigClock({ r = 130, hour = 2, min = 0, glow = 0, face = '#fbf8f0', rim = '#2a2932', wedge = null } = {}) {
  let s = '';
  if (glow > 0) s += circle(0, 0, r + 26 + glow * 10, { fill: 'none', stroke: '#e8553a', sw: 10, op: 0.6 * glow });
  s += circle(6, 8, r + 12, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + circle(0, 0, r + 12, { fill: rim }) + circle(0, 0, r, { fill: face, sw: 5 });
  if (wedge) s += clockWedge(r - 6, wedge[0], wedge[1], { color: wedge[2] || '#f6c945' });
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, big = i % 5 === 0, r0 = big ? r * 0.8 : r * 0.88;
    s += line(Math.sin(a) * r0, -Math.cos(a) * r0, Math.sin(a) * r * 0.94, -Math.cos(a) * r * 0.94, { sw: big ? 7 : 3, op: big ? 1 : 0.5 });
  }
  const ha = ((hour % 12) + min / 60) / 12 * Math.PI * 2, ma = (min % 60) / 60 * Math.PI * 2;
  s += line(0, 0, Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5, { sw: 13 });
  s += line(0, 0, Math.sin(ma) * r * 0.78, -Math.cos(ma) * r * 0.78, { sw: 8 });
  s += circle(0, 0, 11, { fill: '#e8553a', sw: 5 });
  s += flat(`M${-r * 0.7},${-r * 0.35} A${r * 0.8},${r * 0.8} 0 0 1 ${-r * 0.2},${-r * 0.76} L${-r * 0.16},${-r * 0.62} A${r * 0.66},${r * 0.66} 0 0 0 ${-r * 0.58},${-r * 0.28} Z`, 'rgba(255,255,255,0.6)');
  return s;
}

// A pie wedge drawn on the clock face from minute m0 to m1 (shows time passing). Origin = clock centre.
export function clockWedge(r, m0, m1, { color = '#f6c945', op = 0.55 } = {}) {
  if (m1 - m0 <= 0.01) return '';
  const a0 = m0 / 60 * Math.PI * 2, a1 = Math.min(m1 - m0, 59.99) / 60 * Math.PI * 2 + a0;
  const big = (a1 - a0) > Math.PI ? 1 : 0;
  return `<path d="M0,0 L${Math.sin(a0) * r},${-Math.cos(a0) * r} A${r},${r} 0 ${big} 1 ${Math.sin(a1) * r},${-Math.cos(a1) * r} Z" fill="${color}" opacity="${op}"/>`;
}

// Judge's bench: a raised maple desk with a dark top. Origin = bottom centre.
export function bench(w = 820, h = 420, { lamp = true } = {}) {
  let s = rect(-w / 2 + 14, -h + 10, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { fill: CR.maple });
  const n = 3, pw = (w - 80) / n;
  for (let i = 0; i < n; i++) { const x = -w / 2 + 20 + i * (pw + 20); s += rect(x, -h + 70, pw, h - 110, { r: 6, fill: CR.mapleLite, sw: 4.5 }); }
  s += rect(-w / 2 - 24, -h - 34, w + 48, 46, { r: 8, fill: '#4a3424' });
  s += flat(`M${w / 2 - 70},${-h} h70 v${h} h-70 Z`, 'rgba(0,0,0,0.12)');
  // a round plain plaque in the centre (no real seal)
  s += circle(0, -h + 150, 56, { fill: CR.brass, sw: 6 }) + circle(0, -h + 150, 38, { stroke: tone(CR.brass, -0.3), sw: 4 }) + path('M-20,-' + (h - 152) + ' l20,-22 l20,22 l-20,22 Z', { fill: tone(CR.brass, 0.3), sw: 4 });
  if (lamp) s += at({ x: w / 2 - 120, y: -h - 34 }, line(0, 0, 0, -70, { sw: 8 }) + path('M-50,-60 L50,-60 L36,-100 L-36,-100 Z', { fill: '#2f6b47', sw: 5 }) + ellipse(0, 0, 40, 10, { fill: CR.brass, sw: 5 }));
  return s;
}

// Witness box: a smaller maple box with a microphone on a stalk. Origin = bottom centre.
export function witnessBox(w = 380, h = 300, { mic = true } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: CR.maple }) + rect(-w / 2 + 22, -h + 50, w - 44, h - 80, { r: 6, fill: CR.mapleLite, sw: 4.5 });
  s += rect(-w / 2 - 16, -h - 26, w + 32, 34, { r: 8, fill: CR.mapleDark });
  if (mic) s += path(`M${w / 2 - 90},${-h - 26} C${w / 2 - 90},${-h - 90} ${w / 2 - 140},${-h - 110} ${w / 2 - 160},${-h - 140}`, { sw: 6 }) + at({ x: w / 2 - 165, y: -h - 148, r: -40 }, rect(-14, -28, 28, 46, { r: 14, fill: '#3a3942', sw: 5 }));
  return s;
}

// Front rail of the jury box. Origin = bottom-left. w wide.
export function juryRail(w = 900, h = 220) {
  let s = rect(0, -h, w, h, { fill: CR.maple });
  const n = 4, pw = (w - 60) / n;
  for (let i = 0; i < n; i++) s += rect(20 + i * (pw + 6), -h + 46, pw - 14, h - 70, { r: 6, fill: CR.mapleLite, sw: 4.5 });
  s += rect(-14, -h - 24, w + 28, 32, { r: 8, fill: CR.mapleDark });
  return s;
}
// A tall-backed jury chair seen from the front. Origin = bottom centre of the back.
export function juryChair({ color = CR.seat } = {}) {
  return rect(-58, -190, 116, 190, { r: 26, fill: color }) + rect(-44, -176, 88, 30, { r: 12, fill: 'rgba(255,255,255,0.16)', stroke: 'none' });
}

// Counsel table seen from the front. Origin = bottom centre (floor).
export function counselTable(w = 520, h = 210) {
  return rect(-w / 2 - 18, -h - 26, w + 36, 34, { r: 6, fill: '#4a3424' }) + rect(-w / 2, -h, w, h, { fill: CR.mapleDark }) +
    rect(-w / 2 + 22, -h + 30, w - 44, h - 60, { r: 6, fill: CR.maple, sw: 4.5 });
}

// Gavel. Origin = the end of the handle. ang in degrees.
export function gavel({ ang = 0, s = 1 } = {}) {
  return at({ r: ang, s },
    line(0, 0, -150, -30, { sw: 20 }) + line(0, 0, -150, -30, { sw: 8, stroke: CR.mapleLite }) +
    at({ x: -168, y: -34, r: -11 }, rect(-30, -64, 60, 128, { r: 16, fill: '#4a3424' }) + rect(-36, -70, 72, 24, { r: 8, fill: CR.brass, sw: 5 }) + rect(-36, 46, 72, 24, { r: 8, fill: CR.brass, sw: 5 })));
}
export const soundBlock = () => ellipse(0, -10, 72, 20, { fill: '#4a3424' }) + rect(-72, -24, 144, 14, { fill: '#4a3424', stroke: 'none' }) + ellipse(0, -24, 72, 20, { fill: CR.mapleLite });

// The verdict form: a sheet with a title, a few lines and nine tick boxes. Origin = centre.
// ticks 0..9 boxes ticked; stamp 0..1 the stamp lands.
export function verdictForm({ w = 520, h = 680, title = 'VERDICT', ticks = 0, stampP = 0, stampText = 'TOO LATE' } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 16, w, h, { r: 6, fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { r: 6, fill: '#fffdf6' });
  if (title) s += text(title, 0, -h / 2 + 92, { size: 70, font: 'marker', anchor: 'middle' });
  s += line(-w / 2 + 50, -h / 2 + 120, w / 2 - 50, -h / 2 + 120, { sw: 5 });
  for (let i = 0; i < 3; i++) s += path(`M${-w / 2 + 50},${-h / 2 + 170 + i * 40} q16,-9 32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0`, { sw: 4, op: 0.35 });
  // nine boxes, 3 x 3
  for (let i = 0; i < 9; i++) {
    const bx = -120 + (i % 3) * 120, by = -h / 2 + 330 + Math.floor(i / 3) * 100;
    s += rect(bx - 30, by - 30, 60, 60, { r: 6, fill: '#fff', sw: 5 });
    if (i < ticks) s += path(`M${bx - 18},${by + 2} L${bx - 4},${by + 18} L${bx + 22},${by - 22}`, { stroke: '#2c4a78', sw: 9 });
  }
  if (stampP > 0) {
    const k = stampP < 1 ? lerp(2.2, 1, stampP) : 1;
    s += at({ x: 0, y: h / 2 - 90, r: -9, s: k, op: clamp(stampP * 2) },
      rect(-210, -58, 420, 116, { r: 14, fill: 'none', stroke: '#c8322b', sw: 12 }) + text(stampText, 0, 26, { size: 76, font: 'marker', fill: '#c8322b', anchor: 'middle' }));
  }
  return s;
}

// Big desk calendar flipping years: a ring-bound flip calendar showing a big year. Origin = bottom centre.
// flip 0..1 animates the top page lifting off; prev = the page underneath.
export function yearCalendar({ year = '2015', next = '', flip = 0, w = 300, h = 300, header = '#c8322b', circled = false, cross = 0 } = {}) {
  let s = path(`M${-w / 2 - 30},0 L${-w / 2 + 10},${-h} L${w / 2 - 10},${-h} L${w / 2 + 30},0 Z`, { fill: '#3a3942' });
  const page = (y, sh) => rect(-w / 2, -h + 10, w, h - 30, { r: 8, fill: '#fffdf6' }) + rect(-w / 2, -h + 10, w, 70, { r: 8, fill: header }) +
    text(y, 0, -h / 2 + 70 - sh, { size: 120, font: 'marker', anchor: 'middle' });
  if (next) s += page(next, 0);
  if (flip < 1) {
    const k = Math.cos(flip * Math.PI);
    s += `<g transform="translate(0 ${-h + 10}) scale(1 ${Math.max(0.02, Math.abs(k))}) translate(0 ${h - 10})" opacity="${k < 0 ? 0.6 : 1}">${k >= 0 ? page(year, 0) : rect(-w / 2, -h + 10, w, h - 30, { r: 8, fill: '#ece4d2' })}</g>`;
  }
  for (const x of [-w / 4, w / 4]) s += rect(x - 10, -h - 6, 20, 34, { r: 8, fill: '#c9c4b8', sw: 5 });
  if (circled) s += ellipse(0, -h / 2 + 40, w * 0.42, 80, { stroke: '#c8322b', sw: 9 });
  if (cross > 0) s += line(-w * 0.32, -h / 2 - 20, lerp(-w * 0.32, w * 0.32, clamp(cross * 2)), lerp(-h / 2 - 20, -h / 2 + 110, clamp(cross * 2)), { stroke: '#c8322b', sw: 14 }) +
    (cross > 0.5 ? line(w * 0.32, -h / 2 - 20, lerp(w * 0.32, -w * 0.32, clamp(cross * 2 - 1)), lerp(-h / 2 - 20, -h / 2 + 110, clamp(cross * 2 - 1)), { stroke: '#c8322b', sw: 14 }) : '');
  return s;
}

// Courtroom bench seating rows (the gallery) seen from behind. Origin = bottom-left. heads: array of [x, color] for
// heads poking over the bench.
export function galleryBench(w = 1200, { heads = [] } = {}) {
  let s = '';
  // heads seen from behind: ears in skin colour, the back of the head all hair
  for (const [x, col, hair] of heads) s += path(`M${x - 92},-110 C${x - 92},-170 ${x - 60},-188 ${x},-188 C${x + 60},-188 ${x + 92},-170 ${x + 92},-110 Z`, { fill: ['#3a3942', '#5d7fa8', '#8a3a34', '#3d6f5a'][Math.abs(Math.round(x)) % 4] }) + ellipse(x - 54, -232, 10, 15, { fill: col, sw: 5 }) + ellipse(x + 54, -232, 10, 15, { fill: col, sw: 5 }) + circle(x, -240, 56, { fill: hair || INK }) +
    path(`M${x - 30},-280 C${x - 10},-290 ${x + 14},-290 ${x + 32},-278`, { stroke: 'rgba(255,255,255,0.25)', sw: 7 });
  s += rect(0, -130, w, 130, { fill: CR.mapleDark }) + rect(0, -130, w, 26, { fill: '#4a3424', r: 6 });
  return s;
}
