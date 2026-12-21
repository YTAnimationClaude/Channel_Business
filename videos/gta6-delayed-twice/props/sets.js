// Sets and props drawn for "gta6-delayed-twice". Each function returns SVG around the origin named in its comment;
// the set functions fill the whole 1080 x 1920 frame.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, flat, text, textBlock, clipRect, lerp, clamp, rnd, rays } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { plant, skyline, bigWindow, wallClock } from '../../../engine/props/office.js';
import { gamepad } from '../../../engine/props/tech.js';
import { rockstarLogo, gameBox, sunsetArt, RS_YELLOW } from './logos.js';

// ---------------------------------------------------------------- small props
// folding camp chair, origin = floor between its feet; seat at about y -100.
export function campChair({ color = '#2f6b47' } = {}) {
  let s = ellipse(0, 4, 120, 14, { fill: C.shadow, stroke: 'none' });
  s += line(-70, 0, 70, -110, { stroke: '#8d8a86', sw: 9 }) + line(70, 0, -70, -110, { stroke: '#8d8a86', sw: 9 });
  s += path('M-92,-206 L-80,-104 L80,-104 L92,-206 Z', { fill: tone(color, -0.15), sw: 6 });   // backrest
  s += path('M-92,-112 L92,-112 L82,-86 L-82,-86 Z', { fill: color, sw: 6 });                  // seat
  s += line(-96, -150, -96, -100, { stroke: '#8d8a86', sw: 8 }) + line(96, -150, 96, -100, { stroke: '#8d8a86', sw: 8 });
  s += rect(-110, -160, 34, 14, { fill: color, sw: 4, r: 6 }) + rect(76, -160, 34, 14, { fill: color, sw: 4, r: 6 });
  return s;
}
// a rolled sleeping bag lying on the floor, origin = bottom centre
export function sleepingBag({ color = '#d9483b' } = {}) {
  return ellipse(0, 2, 120, 12, { fill: C.shadow, stroke: 'none' }) + rect(-110, -66, 220, 64, { fill: color, r: 32 }) +
    ellipse(-110 + 32, -34, 30, 32, { fill: tone(color, 0.15), sw: 6 }) + path('M-90,-34 a12,12 0 1 1 12,12', { sw: 4 }) +
    line(-20, -66, -20, -2, { sw: 6, stroke: '#3a3942' }) + line(50, -66, 50, -2, { sw: 6, stroke: '#3a3942' });
}
// thermos flask, origin = bottom centre
export function thermos() {
  return rect(-22, -110, 44, 110, { fill: '#4a7fc1', r: 10 }) + rect(-24, -126, 48, 22, { fill: '#2a2932', r: 6 }) + rect(-22, -70, 44, 10, { fill: '#c9c6c0', sw: 4 });
}
// a stack of pizza boxes, origin = bottom centre
export function pizzaBoxes(n = 3) {
  let s = ellipse(0, 2, 120, 12, { fill: C.shadow, stroke: 'none' });
  for (let i = 0; i < n; i++) { const dx = (i % 2 ? 1 : -1) * 8 * i; s += rect(-110 + dx, -30 * (i + 1), 220, 30, { fill: '#e9dcc0', sw: 5, r: 3 }) + line(-80 + dx, -30 * i - 15, 80 + dx, -30 * i - 15, { stroke: C.red, sw: 4, op: 0.6 }); }
  return s;
}
// cobweb in a corner, origin = the corner, opening to +x/+y; k = 0..1 how much is spun
export function cobweb(k = 1, r = 160) {
  if (k <= 0) return '';
  let s = '';
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; s += line(0, 0, Math.cos(a) * r * k, Math.sin(a) * r * k, { stroke: '#f4f1ea', sw: 3, op: 0.8 }); }
  for (let j = 1; j <= 3; j++) {
    const rr = (r * j * k) / 3.4;
    let d = `M${rr},0`;
    for (let i = 1; i <= 4; i++) { const a = (i / 4) * Math.PI / 2, a0 = ((i - 0.5) / 4) * Math.PI / 2; d += ` Q${Math.cos(a0) * rr * 0.8},${Math.sin(a0) * rr * 0.8} ${Math.cos(a) * rr},${Math.sin(a) * rr}`; }
    s += path(d, { stroke: '#f4f1ea', sw: 3, op: 0.8 });
  }
  return s;
}
// a hanging date card with tape, origin = centre; flip 0..1 (0.5 = edge on). str = 'FALL\n2025'
export function dateCard(str, { w = 250, h = 210, flip = 0, color = INK, accent = C.red } = {}) {
  const sy = Math.abs(Math.cos(flip * Math.PI));
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(20,18,28,0.2)', stroke: 'none', r: 8 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 8 }) + rect(-w / 2, -h / 2, w, 26, { fill: accent, r: 8, sw: 6 });
  const lines = str.split('\n');
  s += textBlock(str, 0, 18 + (lines.length > 1 ? 4 : 0), { size: lines.length > 1 ? 74 : 96, font: 'marker', fill: color, lh: 1.0 });
  s = at({ sy: Math.max(0.02, sy) }, s);
  // tape on top
  s += rect(-36, -h / 2 - 16, 72, 30, { fill: 'rgba(240,228,190,0.85)', stroke: 'none', r: 3 });
  return s;
}

// ---------------------------------------------------------------- the games store at night (hook, queue, launch, loop)
// o: { t, card: 'FALL\n2025', flip 0..1, door 0..1 open, lightUp 0..1 (inside lights up for the launch), window: svg
// drawn in the shop window instead of the default box + card, cardScale }
export function storefront(o = {}) {
  const t = o.t || 0, door = o.door || 0, up = o.lightUp || 0;
  let s = rect(-100, -100, W + 200, H + 200, { fill: '#232a44', stroke: 'none' });
  // brick facade
  const fy = 1150;
  s += rect(-100, -100, W + 200, fy + 100, { fill: '#8a4a3a', stroke: 'none' });
  for (let y = -60, r = 0; y < fy; y += 46, r++) {
    s += line(-100, y, W + 100, y, { stroke: '#6e3a2e', sw: 3, op: 0.55 });
    for (let x = (r % 2 ? -40 : 0); x < W + 100; x += 120) s += line(x, y, x, y + 46, { stroke: '#6e3a2e', sw: 3, op: 0.45 });
  }
  // upper-floor windows (background only, under the top UI)
  for (const x of [170, 540, 910]) s += rect(x - 110, 40, 220, 190, { fill: '#3a3550', sw: 6, r: 4 }) + rect(x - 96, 54, 192, 162, { fill: x === 540 ? '#f6d58a' : '#40466a', stroke: 'none' }) + line(x, 54, x, 216, { sw: 5 }) + rect(x - 120, 226, 240, 18, { fill: '#c9c3b8', sw: 5 });
  // shop sign board with neon lettering
  s += rect(110, 268, 860, 104, { fill: '#1c1b22', sw: 7, r: 10 });
  const flick = 0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7);
  s += text('GAMES', 540, 350, { size: 92, font: 'caption', weight: 700, fill: '#ffe066', outline: '#ff9a3c', ow: 6, ls: 14, op: flick });
  // awning
  const ay = 388;
  s += rect(30, ay, 1020, 60, { fill: '#c8423a', sw: 6 });
  for (let x = 30; x < 1050; x += 85) s += rect(x, ay, 42, 60, { fill: '#fbf8f0', stroke: 'none' });
  let sc = `M30,${ay + 60}`;
  for (let x = 30; x < 1050; x += 85) sc += ` q21,34 42,0 q21,34 43,0`;
  s += path(sc + ` L1050,${ay + 60}`, { fill: '#c8423a', sw: 6 }) + rect(30, ay, 1020, 60, { sw: 6 });
  // shop window
  const wx = 60, wy = 470, ww = 680, wh = 600;
  s += rect(wx - 18, wy - 18, ww + 36, wh + 36, { fill: '#3a3942', r: 6 });
  s += rect(wx, wy, ww, wh, { fill: lerp(0, 1, up) > 0.5 ? '#ffe9b0' : '#f3d9a0', stroke: 'none' });
  // shelves of game boxes inside, behind the display
  for (let r = 0; r < 3; r++) {
    const yy = wy + 130 + r * 170;
    s += rect(wx, yy, ww, 14, { fill: '#b07a4e', stroke: 'none', op: 0.7 });
    for (let i = 0; i < 12; i++) { const c = ['#4a7fc1', '#d9483b', '#76b82a', '#7a5aa6', '#e8893a', '#2a2932'][(i * 7 + r * 3) % 6]; s += rect(wx + 14 + i * 56, yy - 92, 44, 92, { fill: c, stroke: 'none', op: 0.45 }); }
  }
  s += o.window !== undefined ? o.window : (
    at({ x: 200, y: 750 }, gameBox({ w: 240, ver: 'VI', glint: o.glint || 0 })) +
    at({ x: o.cardX || 440, y: 700, s: o.cardScale || 1 }, dateCard(o.card || 'FALL\n2025', { flip: o.flip || 0, w: 236, h: 200 })));
  // glass glare
  s += path(`M${wx + 40},${wy} L${wx + 140},${wy} L${wx + 20},${wy + 200} L${wx},${wy + 200} Z`, { fill: '#ffffff', stroke: 'none', op: 0.16 });
  s += path(`M${wx + ww - 80},${wy + wh} L${wx + ww - 10},${wy + wh} L${wx + ww},${wy + wh - 120} Z`, { fill: '#ffffff', stroke: 'none', op: 0.12 });
  s += rect(wx, wy, ww, wh, { sw: 8 }) + rect(wx - 30, wy + wh + 10, ww + 60, 28, { fill: '#c9c3b8', sw: 6 });
  // door: frame, inside light, the glass leaf swinging inward
  const dx = 790, dw = 220, dy = 470, dh = 680;
  s += rect(dx - 14, dy - 14, dw + 28, dh + 14, { fill: '#3a3942', r: 4 });
  s += rect(dx, dy, dw, dh, { fill: door > 0 ? '#fff2c0' : '#e6c98e', stroke: 'none' });
  if (door > 0) s += flat(`M${dx},${dy + dh} L${dx + dw},${dy + dh} L${dx + dw + 160 * door},${fy + 200} L${dx - 160 * door},${fy + 200} Z`, '#fff2c0', 0.35 * door);
  const leafW = dw * (1 - 0.78 * door);
  s += rect(dx, dy, leafW, dh, { fill: 'rgba(200,230,240,0.35)', sw: 7 }) + rect(dx + leafW - 30, dy + dh * 0.5 - 40, 14, 80, { fill: '#c9c3b8', sw: 4, r: 6 });
  // street lamp at the far left edge
  s += rect(6, 300, 22, fy - 300, { fill: '#2a2932', sw: 5 }) + path('M17,300 Q17,250 70,250', { sw: 10, stroke: '#2a2932' }) + rect(48, 246, 60, 30, { fill: '#2a2932', sw: 5, r: 6 });
  s += circle(78, 290, 60, { fill: '#ffe9a8', stroke: 'none', op: 0.25 });
  // sidewalk, kerb, road
  s += rect(-100, fy, W + 200, 520, { fill: '#6b6a74', stroke: 'none' }) + line(-100, fy, W + 100, fy, { sw: 7 });
  for (let x = -60; x < W + 100; x += 260) s += line(x, fy, x - 120, fy + 520, { stroke: '#56555e', sw: 4 });
  s += line(-100, fy + 260, W + 100, fy + 260, { stroke: '#56555e', sw: 4 });
  s += rect(-100, fy + 520, W + 200, 40, { fill: '#9a98a0', sw: 6 }) + rect(-100, fy + 560, W + 200, 400, { fill: '#2e2d36', stroke: 'none' });
  for (let x = 40; x < W; x += 260) s += rect(x, fy + 680, 140, 18, { fill: '#e9d27a', stroke: 'none', op: 0.8 });
  // window light on the pavement
  s += flat(`M${wx},${fy} L${wx + ww},${fy} L${wx + ww + 120},${fy + 300} L${wx - 120},${fy + 300} Z`, '#ffe9b0', 0.12 + 0.1 * up);
  return s;
}

// ---------------------------------------------------------------- the games store inside, 2013 (L2)
// o: { t }
export function storeInside(o = {}) {
  const fy = 1060;
  let s = rect(-100, -100, W + 200, fy + 100, { fill: '#d7e3d0', stroke: 'none' });
  s += flat(`M-100,-100 H${W + 100} V260 Q540,380 -100,260 Z`, 'rgba(0,0,0,0.06)');
  // tall shelves full of boxes
  for (const [x0, x1] of [[30, 520], [560, 1050]]) {
    s += rect(x0, 300, x1 - x0, 640, { fill: '#b07a4e', sw: 7 });
    for (let r = 0; r < 4; r++) {
      const y = 320 + r * 155;
      s += rect(x0 + 14, y, x1 - x0 - 28, 140, { fill: '#7c5236', stroke: 'none' });
      for (let i = 0; i < 9; i++) {
        const bw = (x1 - x0 - 40) / 9, c = ['#4a7fc1', '#d9483b', '#76b82a', '#7a5aa6', '#e8893a', '#2a2932', '#3d8f8a'][(i * 5 + r * 3 + x0) % 7];
        s += rect(x0 + 20 + i * bw, y + 22, bw - 6, 112, { fill: c, sw: 4, r: 2 }) + rect(x0 + 20 + i * bw + 4, y + 30, bw - 14, 12, { fill: '#fbf8f0', stroke: 'none', op: 0.7 });
      }
      s += rect(x0, y + 134, x1 - x0, 14, { fill: '#c99a62', sw: 5 });
    }
  }
  // hanging promo banner with the GTA V box (background)
  // floor
  s += rect(-100, fy, W + 200, H - fy + 100, { fill: '#c9c3b8', stroke: 'none' }) + line(-100, fy, W + 100, fy, { sw: 7 });
  for (let x = -100; x < W + 100; x += 140) s += line(x, fy, x + (x - 540) * 0.6, H, { stroke: '#b2ab9e', sw: 4 });
  return s;
}
// shop counter (front view), origin = top centre of the counter
export function counter({ w = 760 } = {}) {
  return rect(-w / 2 - 20, -20, w + 40, 30, { fill: '#e9dcc0', sw: 6 }) + rect(-w / 2, 10, w, 300, { fill: '#c8423a', sw: 7 }) +
    rect(-w / 2 + 30, 40, w - 60, 240, { stroke: '#a8322b', sw: 5, r: 6 }) + line(-w / 2, 160, w / 2, 160, { stroke: '#a8322b', sw: 4, op: 0.6 });
}
// cash register, origin = bottom centre. drawer 0..1; lit = display text
export function register({ drawer = 0, display = '' } = {}) {
  let s = rect(-130, -40 + drawer * 40, 260, 44, { fill: '#5b5a60', sw: 6 }) + (drawer > 0 ? rect(-110, -30 + drawer * 40, 220, 20, { fill: '#76b82a', stroke: 'none' }) : '');
  s += path('M-140,-40 L140,-40 L120,-170 L-120,-170 Z', { fill: '#3a3942', sw: 7 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) s += rect(-90 + i * 46, -150 + r * 34, 34, 24, { fill: '#e3ded2', sw: 4, r: 4 });
  s += rect(-90, -250, 180, 70, { fill: '#2a2932', sw: 6, r: 6 }) + line(0, -180, 0, -170, { sw: 8 });
  if (display) s += text(display, 0, -198, { size: 46, font: 'caption', weight: 700, fill: '#9ff07a' });
  return s;
}

// ---------------------------------------------------------------- the fan's living room (L3, L4)
// o: { t, year: '2014', tear 0..1 (a page flying off), tv: 0..1 trailer on, sunP 0..1, show2025 0..1, web 0..1, pizza n }
export function livingRoom(o = {}) {
  const t = o.t || 0, fy = 1160;
  let s = rect(-100, -100, W + 200, fy + 100, { fill: '#c6b38f', stroke: 'none' });
  for (let x = -60; x < W + 100; x += 70) s += rect(x, -100, 26, fy + 100, { fill: '#bba67f', stroke: 'none', op: 0.6 });
  s += flat(`M-100,-100 H${W + 100} V260 Q540,380 -100,260 Z`, 'rgba(0,0,0,0.08)');
  // night window, right
  s += at({ x: 880, y: 500 }, bigWindow(260, 330, { sky: '#28305a', view: at({ x: -130, y: 10 }, skyline(260, 150, { seed: 7, far: '#3c4470', near: '#2a3058', lit: '#ffe6a0', litShare: 0.4 })), cols: 2, frame: '#e9dcc0' }));
  // a poster on the wall: a gamepad on a blue card (no real art)
  s += at({ x: 160, y: 400 }, rect(-90, -70, 180, 140, { fill: '#4a7fc1', sw: 6 }) + at({ s: 0.55 }, gamepad({ color: '#e3ded2' })));
  // tear-off calendar with the year, centre of the wall
  s += at({ x: 520, y: 420 }, yearCalendar(o.year || '2014', o.tear || 0, o.nextYear));
  // TV on a low cabinet, left
  s += rect(40, 930, 440, fy - 930, { fill: '#8a5a3c', sw: 7 }) + rect(60, 960, 190, 160, { stroke: '#6b4428', sw: 5, r: 4 }) + rect(270, 960, 190, 160, { stroke: '#6b4428', sw: 5, r: 4 });
  s += rect(110, 1000, 120, 40, { fill: '#2a2932', sw: 5, r: 6 }) + circle(214, 1020, 5, { fill: '#76b82a', stroke: 'none' });
  s += tvSet({ x: 260, y: 920, w: 440, h: 280, on: o.tv || 0, sunP: o.sunP || 0, show2025: o.show2025 || 0, t });
  // lamp in the corner
  s += rect(1000, 700, 14, fy - 700, { fill: '#3a3942', sw: 4 }) + path('M960,700 L1050,700 L1030,610 L980,610 Z', { fill: '#f6e1a0', sw: 6 });
  // floor and rug
  s += rect(-100, fy, W + 200, H - fy + 100, { fill: '#9a6b46', stroke: 'none' }) + line(-100, fy, W + 100, fy, { sw: 7 });
  for (let y = fy + 60; y < H; y += 70) s += line(-100, y, W + 100, y, { stroke: '#86593a', sw: 4 });
  s += ellipse(560, fy + 130, 460, 70, { fill: '#6e4f8a', sw: 6 }) + ellipse(560, fy + 130, 400, 54, { stroke: '#8f72a8', sw: 4 });
  s += at({ x: 40, y: 40 }, cobweb(o.web || 0, 200));
  return s;
}
// a tear-off calendar showing a year; tear 0..1 flips the top page away revealing nextYear; origin = centre
export function yearCalendar(year, tear = 0, nextYear) {
  const w = 230, h = 250;
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(20,18,28,0.2)', stroke: 'none', r: 6 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 }) + rect(-w / 2, -h / 2, w, 56, { fill: C.red, r: 6, sw: 6 });
  for (const x of [-60, 60]) s += rect(x - 8, -h / 2 - 20, 16, 40, { fill: '#c9c6c0', sw: 4, r: 6 });
  s += text(tear > 0 && nextYear ? nextYear : year, 0, 50, { size: 84, font: 'marker' });
  if (tear > 0 && tear < 1) {
    // the old page lifts off and flies up-right
    const k = tear;
    s += at({ x: k * 260, y: -k * 220, r: k * 40, op: 1 - k }, rect(-w / 2, -h / 2 + 56, w, h - 56, { fill: '#fffdf6', sw: 6 }) + text(year, 0, 50, { size: 84, font: 'marker' }));
  }
  return s;
}
// a flat TV, origin = bottom centre of the stand foot. on 0..1 = screen lights; sunP = sun rises; show2025 0..1 pops "2025"
export function tvSet({ x = 0, y = 0, w = 440, h = 280, on = 0, sunP = 0, show2025 = 0, t = 0 } = {}) {
  const x0 = x - w / 2, y0 = y - h - 40;
  let s = rect(x - 70, y - 14, 140, 14, { fill: '#2a2932', sw: 5 }) + rect(x - 12, y - 44, 24, 34, { fill: '#2a2932', stroke: 'none' });
  s += rect(x0, y0, w, h, { fill: '#1c1b22', r: 10 });
  const [cd, id] = clipRect(x0 + 14, y0 + 14, w - 28, h - 28, 4);
  let scr = rect(x0 + 14, y0 + 14, w - 28, h - 28, { fill: '#2b3040', stroke: 'none' });
  if (on > 0) scr += at({ x: x0 + 14, y: y0 + 14, op: on }, sunsetArt(w - 28, h - 28, { p: sunP }));
  else for (let i = 0; i < 4; i++) scr += line(x0 + 30, y0 + 40 + i * 60 + (t * 90) % 60, x0 + w - 30, y0 + 40 + i * 60 + (t * 90) % 60, { stroke: '#3c4258', sw: 6 });
  if (show2025 > 0) scr += at({ x, y: y0 + h * 0.5, s: show2025 }, text('2025', 0, 40, { size: 120, font: 'marker', fill: '#ffffff', outline: '#e8608f', ow: 10 }));
  s += cd + `<g clip-path="url(#${id})">${scr}</g>` + rect(x0 + 14, y0 + 14, w - 28, h - 28, { sw: 4 });
  if (on > 0) s += flat(`M${x0 + 14},${y0 + 14} L${x0 + 90},${y0 + 14} L${x0 + 14},${y0 + 110} Z`, '#ffffff', 0.15);
  return s;
}
// the couch, front view, origin = floor centre
export function couch({ w = 560, color = '#4a6f8f' } = {}) {
  let s = ellipse(0, 6, w / 2 + 20, 18, { fill: C.shadow, stroke: 'none' });
  s += rect(-w / 2, -330, w, 210, { fill: tone(color, -0.12), r: 30 });
  s += rect(-w / 2 + 40, -170, w - 80, 70, { fill: color, r: 18 }) + line(0, -170, 0, -100, { sw: 5, op: 0.4 });
  s += rect(-w / 2 - 20, -240, 80, 210, { fill: color, r: 30 }) + rect(w / 2 - 60, -240, 80, 210, { fill: color, r: 30 });
  s += rect(-w / 2 + 30, -110, w - 60, 90, { fill: tone(color, -0.2), r: 10 });
  s += rect(-w / 2 + 10, -20, 22, 22, { fill: '#5c3a26', sw: 4 }) + rect(w / 2 - 32, -20, 22, 22, { fill: '#5c3a26', sw: 4 });
  return s;
}
// the couch's front (arms and front panel only), drawn over a seated figure
export function couchFront({ w = 560, color = '#4a6f8f' } = {}) {
  return rect(-w / 2 - 20, -240, 80, 210, { fill: color, r: 30 }) + rect(w / 2 - 60, -240, 80, 210, { fill: color, r: 30 }) +
    rect(-w / 2 + 30, -110, w - 60, 90, { fill: tone(color, -0.2), r: 10 }) + rect(-w / 2 + 10, -20, 22, 22, { fill: '#5c3a26', sw: 4 }) + rect(w / 2 - 32, -20, 22, 22, { fill: '#5c3a26', sw: 4 });
}

// ---------------------------------------------------------------- Rockstar's studio (L5, L7, L8)
// o: { t, pin 0..23.9 (months from Jan 2025 where the box magnet sits), glint, logoGlint, trail: [from, to] dashed path }
export const PLAN = { x0: 110, x1: 970, y: 700 };
export const monthX = (m) => PLAN.x0 + (m / 24) * (PLAN.x1 - PLAN.x0);
export function studio(o = {}) {
  const t = o.t || 0, fy = 1080;
  let s = rect(-100, -100, W + 200, fy + 100, { fill: '#33343f', stroke: 'none' });
  for (let x = -40; x < W + 100; x += 180) s += rect(x, -100, 6, fy + 100, { fill: '#2a2b35', stroke: 'none' });
  // the logo, big on the wall
  s += at({ x: 540, y: 400 }, rockstarLogo({ w: 190, glint: o.logoGlint || 0 }));
  s += at({ x: 300, y: 400 }, wallClock(t * 4, { r: 60, face: '#fbf8f0', rim: '#1c1b22' })) ;
  s += at({ x: 800, y: 400 }, rect(-90, -70, 180, 140, { fill: '#1c1b22', sw: 6 }) + at({ x: -78, y: -58 }, sunsetArt(156, 116, { p: 1 })));
  // the release planner: a long board with 2025 and 2026, twelve month ticks each
  const by = PLAN.y;
  s += rect(70, by - 130, 940, 230, { fill: '#fbf8f0', sw: 7, r: 10 }) + rect(70, by + 100, 940, 20, { fill: '#c9c3b8', sw: 5 });
  s += line(PLAN.x0, by, PLAN.x1, by, { sw: 6 });
  for (let m = 0; m <= 24; m++) { const x = monthX(m); s += line(x, by - (m % 12 ? 14 : 30), x, by + (m % 12 ? 14 : 30), { sw: m % 12 ? 4 : 6 }); }
  s += text('2025', monthX(6), by + 78, { size: 58, font: 'marker' }) + text('2026', monthX(18), by + 78, { size: 58, font: 'marker' });
  if (o.trail) { const [a, b] = o.trail; s += path(`M${monthX(a)},${by - 40} Q${(monthX(a) + monthX(b)) / 2},${by - 110} ${monthX(b)},${by - 40}`, { stroke: C.red, sw: 5, dash: '14 14', op: 0.8 }); }
  // the box magnet on the board
  const px = monthX(o.pin ?? 9);
  s += line(px, by - 6, px, by - 34, { sw: 5 }) + circle(px, by, 12, { fill: C.red, sw: 5 });
  s += at({ x: px, y: by - 82, r: o.pinTilt || 0 }, gameBox({ w: 72, ver: 'VI', glint: o.glint || 0 }));
  // floor
  s += rect(-100, fy, W + 200, H - fy + 100, { fill: '#5b5a60', stroke: 'none' }) + line(-100, fy, W + 100, fy, { sw: 7 });
  for (let x = -100; x < W + 100; x += 160) s += line(x, fy, x + (x - 540) * 0.7, H, { stroke: '#4c4b52', sw: 4 });
  return s;
}
// a developer's desk with two monitors, origin = top centre of the desk
export function devDesk({ w = 620, glow = 1 } = {}) {
  let s = rect(-w / 2 - 20, -18, w + 40, 26, { fill: '#e9e4d8', sw: 6 }) + rect(-w / 2, 8, w, 230, { fill: '#c9c3b8', sw: 7 });
  for (const [x, c] of [[-150, '#2c4a78'], [130, '#3b2a6e']]) {
    s += rect(x - 12, -60, 24, 46, { fill: '#2a2932', stroke: 'none' }) + rect(x - 60, -18, 120, 12, { fill: '#2a2932', sw: 4 });
    s += rect(x - 130, -250, 260, 190, { fill: '#1c1b22', r: 8 }) + rect(x - 116, -236, 232, 162, { fill: c, stroke: 'none', op: glow });
    for (let i = 0; i < 5; i++) s += rect(x - 100, -220 + i * 28, 80 + ((i * 53 + x) % 100), 10, { fill: '#9fd3ee', stroke: 'none', op: 0.6 });
  }
  s += rect(-80, -30, 170, 18, { fill: '#e3ded2', sw: 4, r: 4 });
  return s;
}

// ---------------------------------------------------------------- the investor's office (L6, L7)
// o: { t, drop1 0..1, drop2 0..1 }
export function investorOffice(o = {}) {
  const t = o.t || 0, fy = 1100;
  let s = rect(-100, -100, W + 200, fy + 100, { fill: '#9fb0c2', stroke: 'none' });
  s += flat(`M-100,-100 H${W + 100} V260 Q540,380 -100,260 Z`, 'rgba(0,0,0,0.07)');
  s += at({ x: 800, y: 560 }, bigWindow(420, 520, { sky: '#f3c98a', view: at({ x: -210, y: 60 }, skyline(420, 200, { seed: 4, far: '#b98a7a', near: '#8a6a6e' })), cols: 2 }));
  s += at({ x: 980, y: fy }, plant({ h: 360, sway: Math.sin(t * 1.3) }));
  s += rect(-100, fy, W + 200, H - fy + 100, { fill: '#55607a', stroke: 'none' }) + line(-100, fy, W + 100, fy, { sw: 7 });
  return s;
}
// the big stock screen, origin = centre. drop1, drop2 0..1: the line's two plunges; label lettered on top
export function stockScreen({ w = 560, h = 420, drop1 = 0, drop2 = 0, t = 0, label = 'TAKE-TWO' } = {}) {
  const x0 = -w / 2, y0 = -h / 2;
  let s = rect(x0 + 10, y0 + 14, w, h, { fill: 'rgba(20,18,28,0.25)', stroke: 'none', r: 14 });
  s += rect(x0, y0, w, h, { fill: '#1c1b22', r: 14 }) + rect(x0 + 18, y0 + 18, w - 36, h - 36, { fill: '#12202e', stroke: 'none', r: 6 });
  s += text(label, x0 + 44, y0 + 84, { size: 56, font: 'caption', weight: 700, fill: '#fbf8f0', anchor: 'start' });
  // grid
  for (let i = 1; i < 4; i++) s += line(x0 + 30, y0 + 110 + i * 70, x0 + w - 30, y0 + 110 + i * 70, { stroke: '#24384a', sw: 3 });
  // the line: wiggling up, plunge 1 at 45%, recover a bit, plunge 2 at 80%
  const pts = [];
  const N = 60;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    let v = 0.62 - u * 0.25 + Math.sin(u * 23) * 0.03;
    if (u > 0.45) v += 0.3 * drop1;
    if (u > 0.55) v -= 0.08 * Math.min(1, (u - 0.55) / 0.2) * drop1;
    if (u > 0.8) v += 0.3 * drop2;
    pts.push([x0 + 40 + u * (w - 80), y0 + 120 + clamp(v, 0, 1) * (h - 160)]);
  }
  const vis = drop2 > 0 ? N : drop1 > 0 ? Math.round(N * 0.78) : Math.round(N * 0.44);
  const d = 'M' + pts.slice(0, vis + 1).map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L');
  const red = drop1 > 0.05;
  s += path(d, { stroke: red ? '#ff5a4f' : '#76e05a', sw: 9 });
  const last = pts[vis];
  s += circle(last[0], last[1], 12 + Math.sin(t * 8) * 2, { fill: red ? '#ff5a4f' : '#76e05a', stroke: 'none' });
  if (red) s += at({ x: last[0] - 40, y: last[1] - 70 }, path('M0,-30 L0,24 M-20,6 L0,26 L20,6', { stroke: '#ff5a4f', sw: 10 }));
  return s;
}

// ---------------------------------------------------------------- the record stage (L11)
// o: { t, grow 0..1 right bar, blocks 0..1 (five-block outline), crown 0..1, lights 0..1 }
export function recordStage(o = {}) {
  const t = o.t || 0, fy = 1180;
  let s = rect(-100, -100, W + 200, fy + 100, { fill: '#2a1f3d', stroke: 'none' });
  // curtain folds
  for (let x = -60; x < W + 100; x += 90) s += path(`M${x},-100 Q${x + 45},${fy / 2} ${x},${fy}`, { stroke: '#3a2a52', sw: 26 });
  s += rays(540, 330, 0, 1400, 18, '#4b3870', t * 0.05, 0.45 * (o.lights || 0));
  // stage floor
  s += rect(-100, fy, W + 200, H - fy + 100, { fill: '#6b3f2a', stroke: 'none' }) + line(-100, fy, W + 100, fy, { sw: 7 });
  for (let y = fy + 50; y < H; y += 60) s += line(-100, y, W + 100, y, { stroke: '#5a3322', sw: 4 });
  return s;
}
// a bar of the record chart, origin = bottom centre; h = height, color
export function bar({ w = 230, h = 100, color = C.green, blocks = 0, unit = 150 } = {}) {
  if (h <= 0) return '';
  let s = rect(-w / 2 + 10, -h + 10, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { fill: color, r: 6 }) + rect(-w / 2 + 14, -h + 14, 30, Math.max(0, h - 28), { fill: '#ffffff', stroke: 'none', op: 0.18 });
  if (blocks > 0) for (let y = unit; y < h - 4; y += unit) s += line(-w / 2 + 6, -y, w / 2 - 6, -y, { stroke: INK, sw: 6, dash: '18 12', op: blocks });
  return s;
}
// a gold trophy cup, origin = bottom centre
export function trophy({ s = 1 } = {}) {
  return at({ s }, rect(-70, -40, 140, 40, { fill: '#5c3a26', sw: 6 }) + rect(-34, -90, 68, 54, { fill: '#e8b54a', sw: 6 }) +
    path('M-90,-250 L90,-250 Q90,-120 0,-100 Q-90,-120 -90,-250 Z', { fill: '#f6c945', sw: 7 }) +
    path('M-90,-230 Q-150,-230 -130,-170 Q-115,-135 -70,-140', { sw: 10, stroke: '#e8b54a' }) + path('M90,-230 Q150,-230 130,-170 Q115,-135 70,-140', { sw: 10, stroke: '#e8b54a' }) +
    path('M-90,-230 Q-150,-230 -130,-170 Q-115,-135 -70,-140 M90,-230 Q150,-230 130,-170 Q115,-135 70,-140', { sw: 4 }) +
    path('M-50,-230 Q-50,-150 -10,-125', { stroke: '#fff6c8', sw: 8, op: 0.7 }));
}
// a film clapperboard (origin = bottom centre) and a music record (origin = centre), small icons of other media
export function clapper() {
  return rect(-70, -100, 140, 100, { fill: '#2a2932' }) + path('M-70,-100 L-60,-140 L80,-118 L70,-100 Z', { fill: '#fbf8f0' }) +
    path('M-40,-134 L-46,-104 M0,-128 L-6,-100 M40,-122 L34,-100', { sw: 8 }) + line(-50, -60, 50, -60, { stroke: '#fbf8f0', sw: 4, op: 0.5 });
}
export function record() {
  return circle(0, 0, 70, { fill: '#2a2932' }) + circle(0, 0, 48, { stroke: '#4a4954', sw: 3 }) + circle(0, 0, 22, { fill: C.red, sw: 4 }) + circle(0, 0, 4, { fill: INK, stroke: 'none' });
}
export { gameBox, rockstarLogo, sunsetArt, RS_YELLOW };
