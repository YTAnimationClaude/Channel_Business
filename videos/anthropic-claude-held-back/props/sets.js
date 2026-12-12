// Props and sets for "anthropic-claude-held-back" (the chatbot Anthropic kept back in 2022).
// Every prop returns an SVG string around the local origin named in its comment; place with at({x, y, s}, prop()).
// Animated props take a time or a 0..1 progress and never read a clock themselves.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clipRect, lerp, rnd, clamp, wob } from '../../../engine/core.js';
import { bigWindow, plant, wallClock, hangingLamp, whiteboard } from '../../../engine/props/office.js';
import { tone } from '../../../engine/character.js';
import { anthropicPlaque, openaiSign, openaiBadge } from './logos.js';

const X0 = -260, XW = W + 520;        // overscan for camera moves
export const CLAY = '#d27a52', CLAYD = '#a95a3a', CREAM = '#f3e9d6';

// ---------------------------------------------------------------------------------------------------------
// The chatbot: a friendly chunky terminal on a wheeled cart. Origin = floor, centre. About 330 wide, 560 tall.
// on 0..1 screen light; face 'happy'|'sleepy'|'wink'|'o'|'off'; glow 0..1 halo; sheet 0..1 a dust sheet drawn
// over it (1 = fully covered); t = time (cursor blink, wheels); look -1..1 eyes; bounce px; label = name plate.
export function chatBot({ on = 1, face = 'happy', glow = 0, sheet = 0, t = 0, look = 0, bounce = 0, label = 'CLAUDE', roll = 0 } = {}) {
  let s = '';
  s += ellipse(0, 6, 170, 18, { fill: C.shadow, stroke: 'none' });
  if (glow > 0) s += `<ellipse cx="0" cy="-380" rx="${260}" ry="${230}" fill="#ffd9a8" opacity="${(0.55 * glow).toFixed(2)}" filter="url(#glow)"/>`;
  // cart
  let cart = '';
  for (const k of [-1, 1]) {
    cart += line(k * 118, -150, k * 118, -38, { sw: 12 });
    const wx = k * 118, a = roll * 6;
    cart += circle(wx, -24, 24, { fill: C.grey5, sw: 6 }) + circle(wx, -24, 8, { fill: C.grey2, sw: 4 }) + line(wx + Math.cos(a) * 8, -24 + Math.sin(a) * 8, wx + Math.cos(a) * 20, -24 + Math.sin(a) * 20, { sw: 4, stroke: C.grey2 });
  }
  cart += rect(-150, -100, 300, 22, { fill: C.grey3, r: 8, sw: 6 });
  cart += rect(-160, -176, 320, 66, { fill: '#6b4a34', r: 10 }) + rect(-160, -176, 320, 12, { fill: tone('#6b4a34', 0.2), stroke: 'none', r: 6 });
  if (label) cart += rect(-96, -164, 192, 44, { fill: CREAM, r: 6, sw: 5 }) + text(label, 0, -130, { size: 34, font: 'print', fill: INK, weight: 700, ls: 3 });
  s += cart;
  // terminal body
  let b = '';
  b += rect(-150, -556, 300, 356, { fill: CLAY, r: 60 });
  b += flat('M96,-556 L90,-556 Q150,-556 150,-496 L150,-260 Q150,-200 90,-200 L110,-200 Z', 'rgba(0,0,0,0.12)');
  b += rect(-120, -526, 240, 196, { fill: CREAM, r: 40, sw: 6 });
  b += rect(-106, -514, 212, 182, { fill: '#2e2a33', r: 32 });
  // screen
  const scr = lerp(0.15, 1, on);
  const sc = `rgb(${Math.round(lerp(46, 255, scr * 0.92))},${Math.round(lerp(42, 238, scr * 0.92))},${Math.round(lerp(51, 214, scr * 0.92))})`;
  b += rect(-92, -500, 184, 154, { fill: on > 0.05 ? sc : '#3a3640', r: 26, sw: 5 });
  if (on > 0.3 && face !== 'off') {
    const ex = look * 14, ey = -436;
    if (face === 'sleepy') b += path(`M${-44 + ex},${ey} q16,10 32,0 M${12 + ex},${ey} q16,10 32,0`, { sw: 7 }) + path('M-18,-394 q18,6 36,0', { sw: 6 });
    else if (face === 'o') b += ellipse(-30 + ex, ey, 11, 15, { fill: INK, stroke: 'none' }) + ellipse(30 + ex, ey, 11, 15, { fill: INK, stroke: 'none' }) + ellipse(0, -392, 14, 16, { fill: INK, stroke: 'none' });
    else {
      b += ellipse(-30 + ex, ey, 11, 15, { fill: INK, stroke: 'none' });
      b += face === 'wink' ? path(`M${18 + ex},${ey} q12,-10 24,0`, { sw: 7 }) : ellipse(30 + ex, ey, 11, 15, { fill: INK, stroke: 'none' });
      b += path('M-34,-404 Q0,-372 34,-404', { sw: 7 });
      b += ellipse(-56 + ex, -404, 13, 8, { fill: '#f2a48a', stroke: 'none', op: 0.8 }) + ellipse(56 + ex, -404, 13, 8, { fill: '#f2a48a', stroke: 'none', op: 0.8 });
    }
    // blinking cursor bottom-left of the screen
    if (Math.sin(t * 6) > 0) b += rect(-78, -366, 18, 8, { fill: INK, stroke: 'none' });
  }
  b += flat('M-86,-492 L-40,-492 L-80,-360 L-86,-360 Z', '#fff', on > 0.3 ? 0.25 : 0.1);
  // vents, knob, power light
  for (let i = 0; i < 4; i++) b += line(-100 + i * 22, -296, -100 + i * 22, -236, { sw: 6, stroke: 'rgba(0,0,0,0.28)' });
  b += circle(84, -266, 18, { fill: CREAM, sw: 5 }) + line(84, -266, 94, -278, { sw: 4 }) + circle(40, -266, 9, { fill: on > 0.3 ? '#9be36a' : '#4a5a3a', sw: 4 });
  // little antenna with a ball
  b += path('M60,-546 Q70,-590 92,-606', { sw: 6 }) + circle(96, -610, 13, { fill: C.yellow, sw: 5 });
  s += at({ y: -bounce }, b);
  // keyboard slab in front
  s += path('M-170,-206 L170,-206 L182,-176 L-182,-176 Z', { fill: '#e6dac4', sw: 6 });
  for (let i = 0; i < 9; i++) s += rect(-150 + i * 34, -200, 26, 14, { fill: '#fbf8f0', sw: 3, r: 3 });
  // the dust sheet
  if (sheet > 0) {
    const k = clamp(sheet), top = lerp(-660, -640, k), bot = lerp(-560, -212, k);
    const fold = (x) => x + 14 * Math.sin(x * 0.05 + t * 0.6);
    let d = `M-60,${top} Q0,${top - 26} 60,${top} Q160,${top + 40} 190,${lerp(top + 60, -260, k)} L${fold(200)},${bot} `;
    for (let i = 0; i <= 8; i++) { const x = 200 - i * 50; d += `Q${x - 25},${bot + (i % 2 ? -14 : 14)} ${x - 50},${bot} `; }
    d += `L-190,${lerp(top + 60, -260, k)} Q-160,${top + 40} -60,${top} Z`;
    s += path(d, { fill: '#e9e3d6' });
    s += path(`M-120,${lerp(top + 80, -420, k)} Q-110,${lerp(top + 140, -200, k)} -140,${bot - 10} M40,${top + 30} Q70,${lerp(top + 120, -300, k)} 60,${bot - 10} M140,${lerp(top + 70, -380, k)} Q150,${lerp(top + 120, -200, k)} 170,${bot - 10}`, { sw: 5, stroke: 'rgba(0,0,0,0.25)' });
    s += flat(`M60,${top} Q160,${top + 40} 190,${lerp(top + 60, -260, k)} L${fold(200)},${bot} L80,${bot} Z`, 'rgba(0,0,0,0.08)');
  }
  return s;
}

// Big red launch button on a short pedestal. Origin = floor centre. press 0..1, glow 0..1. About 150 wide, 330 tall.
export function launchButton({ press = 0, glow = 0, cover = 0 } = {}) {
  let s = ellipse(0, 4, 90, 12, { fill: C.shadow, stroke: 'none' });
  s += path('M-56,0 L-44,-250 L44,-250 L56,0 Z', { fill: C.grey5 }) + flat('M20,-250 L44,-250 L56,0 L30,0 Z', 'rgba(0,0,0,0.2)');
  s += rect(-30, -200, 60, 28, { fill: C.yellow, r: 4, sw: 4 }) + path('M-26,-174 L-12,-198 M-4,-174 L10,-198 M18,-174 L30,-192', { sw: 5 });
  s += rect(-82, -282, 164, 40, { fill: C.grey4, r: 10 });
  if (glow > 0) s += `<ellipse cx="0" cy="-300" rx="120" ry="70" fill="#ff8a7a" opacity="${(0.5 * glow).toFixed(2)}" filter="url(#glow)"/>`;
  const dy = lerp(0, 16, press);
  s += path(`M-62,${-282} L-62,${-300 + dy} Q0,${-350 + dy} 62,${-300 + dy} L62,${-282} Z`, { fill: C.red });
  s += ellipse(0, -300 + dy, 62, 22, { fill: '#ef6a5c' }) + ellipse(-18, -306 + dy, 20, 7, { fill: '#fff', stroke: 'none', op: 0.5 });
  if (cover > 0) s += at({ x: -70, y: -300 }, at({ r: lerp(-80, 0, clamp(cover)) }, rect(0, -56, 140, 70, { fill: 'rgba(200,230,245,0.55)', r: 12 })));
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// The small 2022 office of the new company: warm cream walls, a wide window onto San Francisco hills with
// painted houses and fog, a whiteboard, shelf, plant, clock, a closet door on the right (door 0..1 open).
export function officeSet({ t = 0, floorY = 1260, door = 0, doorX = 930, winX = 470, winY = 600, winW = 620, winH = 470, dusk = 0, clock = true, board = true, logo = null } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#e9dcc4', stroke: 'none' });
  // wallpaper pinstripes
  for (let x = -240; x < W + 260; x += 64) s += rect(x, -300, 6, floorY + 300, { fill: 'rgba(160,110,70,0.07)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V300 Q${W / 2},420 ${X0},300 Z`, 'rgba(0,0,0,0.05)');
  // window view: sky, fog, hills with little houses
  const view = cityHills({ w: winW, h: winH, t, dusk });
  s += at({ x: winX, y: winY }, bigWindow(winW, winH, { sky: dusk ? '#f2c79a' : '#cfe6ef', view, cols: 3, frame: '#f6f0e4' }));
  s += rect(winX - winW / 2 - 40, winY + winH / 2 + 18, winW + 80, 26, { fill: '#f6f0e4', r: 6 });
  s += at({ x: winX - winW / 2 + 50, y: winY + winH / 2 + 18 }, plantPot(0.55, t));
  // whiteboard with diagrams (no words) above left
  if (board) s += at({ x: -40, y: 560 }, whiteboardDiagram(300, 230));
  if (clock) s += at({ x: winX + winW / 2 + 150, y: 400 }, wallClock(t, { r: 66 }));
  if (logo) s += at({ x: logo.x, y: logo.y, s: logo.s || 1 }, anthropicPlaque());
  // closet door on the right
  if (doorX !== null) s += at({ x: doorX, y: floorY }, closetDoor({ open: door }));
  // skirting and floor
  s += rect(X0, floorY - 30, XW, 30, { fill: '#f6f0e4', sw: 5 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b98a5e', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let i = 0; i < 9; i++) { const y = floorY + 40 + i * i * 9 + i * 34; s += line(X0, y, X0 + XW, y, { sw: 3, stroke: 'rgba(80,50,30,0.25)' }); }
  for (let i = 0; i < 14; i++) { const x = -200 + i * 110 + (i % 3) * 20; s += line(x, floorY + 40 + (i % 4) * 60, x + 30, floorY + 100 + (i % 4) * 60, { sw: 3, stroke: 'rgba(80,50,30,0.15)' }); }
  // rug
  s += ellipse(W / 2, floorY + 230, 560, 110, { fill: '#6f8f7a', sw: 6 }) + ellipse(W / 2, floorY + 230, 500, 86, { stroke: '#e9dcc4', sw: 5, op: 0.6 });
  return s;
}

// a small potted plant on a shelf. Origin = pot bottom.
export function plantPot(s = 1, t = 0) {
  const sw = wob(t, 0.4, 2) * 4;
  let o = '';
  for (const [a, l, c] of [[-60, 120, '#5e9a4a'], [-25, 150, '#4f8a3a'], [10, 140, '#5e9a4a'], [45, 120, '#4f8a3a'], [-90, 90, '#4f8a3a'], [80, 95, '#5e9a4a']]) {
    const r = (a + sw) * Math.PI / 180, x = Math.sin(r) * l, y = -100 - Math.cos(r) * l;
    o += path(`M0,-100 Q${x * 0.3},${y + 40} ${x},${y} Q${x * 0.7 + 20},${y + 30} 0,-100 Z`, { fill: c, sw: 5 });
  }
  o += path('M-60,-110 L60,-110 L46,0 L-46,0 Z', { fill: '#c06a45' }) + rect(-68, -124, 136, 24, { fill: '#a85a3a', r: 6, sw: 5 });
  return at({ s }, o);
}

// whiteboard with boxes, arrows and a little graph: no readable words
export function whiteboardDiagram(w = 300, h = 220) {
  let s = rect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, { fill: C.grey3, r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fbfaf5', r: 4, sw: 5 });
  s += rect(-w * 0.4, -h * 0.34, w * 0.26, h * 0.2, { stroke: C.blue, sw: 5, r: 6 }) + rect(w * 0.08, -h * 0.34, w * 0.26, h * 0.2, { stroke: C.blue, sw: 5, r: 6 });
  s += path(`M${-w * 0.13},${-h * 0.24} H${w * 0.06} M${w * 0.0},${-h * 0.3} L${w * 0.07},${-h * 0.24} L${w * 0.0},${-h * 0.18}`, { stroke: C.red, sw: 5 });
  s += path(`M${-w * 0.4},${h * 0.32} L${-w * 0.2},${h * 0.12} L${0},${h * 0.2} L${w * 0.2},${-h * 0.02} L${w * 0.38},${h * 0.04}`, { stroke: C.greenDark, sw: 5 });
  s += line(-w * 0.42, h * 0.36, w * 0.42, h * 0.36, { sw: 4, stroke: C.grey4 });
  s += rect(-w / 2 + 20, h / 2 + 4, 60, 12, { fill: C.red, r: 4, sw: 3 }) + rect(-w / 2 + 90, h / 2 + 4, 60, 12, { fill: C.blue, r: 4, sw: 3 });
  return s;
}

// closet door, hinge on the right. Origin = floor centre of the frame. open 0..1.
export function closetDoor({ open = 0, w = 300, h = 640, inside = '', lock = 0 } = {}) {
  let s = rect(-w / 2 - 22, -h - 22, w + 44, h + 22, { fill: '#f6f0e4' });
  s += rect(-w / 2, -h, w, h, { fill: '#3a2f2a', stroke: 'none' });
  // shelves visible inside when open
  s += rect(-w / 2, -h * 0.75, w, 14, { fill: '#6b4a34', stroke: 'none' }) + rect(-w / 2 + 20, -h * 0.75 - 70, 60, 70, { fill: '#c99a62', sw: 4 }) + rect(-w / 2 + 90, -h * 0.75 - 50, 80, 50, { fill: '#8d8a86', sw: 4 });
  s += inside;
  const ww = w * Math.cos(clamp(open) * Math.PI * 0.46);
  s += path(`M${w / 2 - ww},${-h} L${w / 2},${-h} L${w / 2},0 L${w / 2 - ww},0 Z`, { fill: '#c9a477' });
  if (ww > 40) {
    s += rect(w / 2 - ww + ww * 0.12, -h + 40, ww * 0.76, h * 0.38, { stroke: 'rgba(0,0,0,0.25)', sw: 4, r: 4 }) + rect(w / 2 - ww + ww * 0.12, -h * 0.5, ww * 0.76, h * 0.42, { stroke: 'rgba(0,0,0,0.25)', sw: 4, r: 4 });
    s += circle(w / 2 - ww + 26, -h * 0.5, 11, { fill: C.yellow, sw: 4 });
  }
  if (lock > 0 && ww > 200) s += at({ x: w / 2 - ww + 30, y: -h * 0.5 + 60, s: lock }, path('M-22,-6 V-30 A22,22 0 0 1 22,-30 V-6', { sw: 9 }) + rect(-34, -8, 68, 58, { fill: C.yellow, r: 10, sw: 6 }) + circle(0, 16, 7, { fill: INK, stroke: 'none' }) + rect(-3, 18, 6, 16, { fill: INK, stroke: 'none' }));
  return s;
}

// the city through the window: hills with little houses, a bit of bay, fog. Origin = window centre.
export function cityHills({ w = 620, h = 470, t = 0, dusk = 0 } = {}) {
  let s = '';
  // sun
  s += circle(w * 0.28, -h * 0.22, 40, { fill: dusk ? '#f6a45a' : '#fff1b8', sw: 5 });
  // fog bank drifting
  const fx = wob(t, 0.15, 4) * 20;
  s += path(`M${-w},${-h * 0.05} C${-w * 0.3 + fx},${-h * 0.15} ${w * 0.2 + fx},${-h * 0.02} ${w},${-h * 0.1} V${h * 0.1} H${-w} Z`, { fill: '#f3f1ec', stroke: 'none', op: 0.85 });
  // far hill
  s += path(`M${-w},${h * 0.08} C${-w * 0.2},${-h * 0.12} ${w * 0.1},${-h * 0.04} ${w},${h * 0.02} V${h} H${-w} Z`, { fill: '#a9b8a0', sw: 5 });
  // bay strip
  s += rect(-w, h * 0.2, 2 * w, h * 0.1, { fill: '#7fb0c8', stroke: 'none' });
  // near hill with houses
  s += path(`M${-w},${h * 0.32} C${-w * 0.25},${h * 0.12} ${w * 0.1},${h * 0.22} ${w},${h * 0.18} V${h} H${-w} Z`, { fill: '#c9b68e', sw: 5 });
  const cols = ['#f0c9a0', '#e7a98a', '#cfe0e6', '#f3e1a0', '#d9b9d6', '#f6f0e4'];
  for (let i = 0; i < 12; i++) {
    const x = -w / 2 + i * (w / 11) - 10, yb = h * 0.24 + Math.abs(Math.sin(i * 1.7)) * 30 + (i % 2) * 24, hw = 34 + (i % 3) * 6, hh = 40 + (i % 2) * 14;
    s += rect(x, yb - hh, hw, hh, { fill: cols[i % cols.length], sw: 4 }) + path(`M${x - 4},${yb - hh} L${x + hw / 2},${yb - hh - 18} L${x + hw + 4},${yb - hh}`, { fill: '#8a5a3c', sw: 4 });
    s += rect(x + 8, yb - hh + 10, 8, 10, { fill: '#5b5a60', stroke: 'none' }) + rect(x + hw - 16, yb - hh + 10, 8, 10, { fill: '#5b5a60', stroke: 'none' });
  }
  if (dusk) s += rect(-w, -h, 2 * w, 2 * h, { fill: '#f08a4a', stroke: 'none', op: 0.15 * dusk });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// The street: on the left a tall glass tower (the old employer, no sign), on the right the little brick shopfront
// of the new company. floorY = pavement line. kiosk 0..1: a glowing kiosk slides out at the tower's door.
// shopX = shop centre, towerX = tower centre. shutter 0..1 closes the shop window. lit 0..1 tower windows glow.
export function streetSet({ t = 0, floorY = 1250, towerX = 300, shopX = 820, shutter = 0, night = 0, shopInside = '', towerLogo = true } = {}) {
  const sky = night ? '#2e3560' : '#bfe3f2';
  let s = rect(X0, -300, XW, floorY + 300, { fill: sky, stroke: 'none' });
  if (!night) for (const [cx, cy, sc, sp] of [[180, 180, 1, 8], [880, 120, 1.2, 5]]) {
    const x = ((cx + t * sp + 300) % (W + 600)) - 300;
    s += at({ x, y: cy, s: sc }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill: '#fbf8f0', sw: 6 }));
  } else for (let i = 0; i < 18; i++) s += circle(rnd(i * 3.3) * W, rnd(i * 7.1) * 500 - 100, 3 + rnd(i) * 3, { fill: '#fff6c8', stroke: 'none', op: 0.5 + 0.5 * Math.sin(t * 2 + i) });
  // far buildings
  for (let i = 0; i < 8; i++) {
    const x = -260 + i * 200, h = 300 + rnd(i * 5.1) * 300;
    s += rect(x, floorY - 260 - h, 180, h + 260, { fill: night ? '#3d4572' : '#c3c9d6', sw: 5 });
  }
  // tower
  const tw = 520, tx = towerX - tw / 2;
  s += rect(tx, -400, tw, floorY + 400, { fill: night ? '#4a6a8a' : '#9fc2d6' });
  for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) {
    const lit = night ? rnd(r * 7 + c * 3) < 0.6 : 0;
    s += rect(tx + 24 + c * 124, -360 + r * 100, 100, 70, { fill: lit ? '#ffe6a0' : (night ? '#38506a' : '#cfe6f2'), sw: 4 });
    if (!lit) s += flat(`M${tx + 34 + c * 124},${-300 + r * 100} l30,-60 h16 l-30,60 Z`, '#fff', night ? 0.1 : 0.45);
  }
  // tower entrance: glass doors and canopy
  s += rect(towerX - 150, floorY - 300, 300, 300, { fill: night ? '#2f4256' : '#6f93a8' });
  s += rect(towerX - 130, floorY - 270, 120, 270, { fill: night ? '#ffe6a0' : '#bfe3f2', sw: 5 }) + rect(towerX + 10, floorY - 270, 120, 270, { fill: night ? '#ffe6a0' : '#bfe3f2', sw: 5 });
  s += rect(towerX - 190, floorY - 330, 380, 40, { fill: C.grey5, r: 6 });
  if (towerLogo) s += at({ x: towerX, y: floorY - 470 }, openaiSign());
  // the shop: two storeys of brick
  const sw_ = 440, sx = shopX - sw_ / 2, top = floorY - 760;
  s += rect(sx, top, sw_, 760, { fill: '#c46a4a' });
  for (let r = 0; r < 24; r++) for (let c = 0; c < 9; c++) {
    const bx = sx + 6 + c * 50 + (r % 2) * 24, by = top + 10 + r * 31;
    if (bx < sx + sw_ - 40) s += rect(bx, by, 40, 22, { fill: 'rgba(0,0,0,0.07)', stroke: 'none', r: 2 });
  }
  s += rect(sx - 20, top - 30, sw_ + 40, 40, { fill: '#8a4a34', r: 4 });
  // upstairs windows
  for (const k of [-1, 1]) s += rect(shopX + k * 110 - 60, top + 80, 120, 150, { fill: night ? '#ffe6a0' : '#cfe6f2', sw: 6 }) + line(shopX + k * 110, top + 80, shopX + k * 110, top + 230, { sw: 5 }) + rect(shopX + k * 110 - 72, top + 228, 144, 16, { fill: '#f6f0e4', sw: 4 });
  // awning (stripes) and shop window
  const aw = top + 330;
  let stripes = '';
  for (let i = 0; i < 8; i++) stripes += rect(sx - 10 + i * 57.5, aw, 57.5, 70, { fill: i % 2 ? CREAM : CLAY, stroke: 'none' });
  s += stripes + rect(sx - 10, aw, sw_ + 20, 70, {});
  for (let i = 0; i < 8; i++) s += path(`M${sx - 10 + i * 57.5},${aw + 70} q28.75,30 57.5,0`, { fill: i % 2 ? CREAM : CLAY });
  const wy = aw + 120, wh = 260;
  const [cd, cid] = clipRect(sx + 30, wy, sw_ - 160, wh, 6);
  s += cd + rect(sx + 30, wy, sw_ - 160, wh, { fill: '#f3e3c4', stroke: 'none' }) + at({ clip: cid }, shopInside);
  if (shutter > 0) {
    const sh = wh * clamp(shutter);
    s += rect(sx + 30, wy, sw_ - 160, sh, { fill: C.grey2, stroke: 'none' });
    for (let y = wy + 18; y < wy + sh; y += 22) s += line(sx + 30, y, sx + sw_ - 130, y, { sw: 4, stroke: C.grey3 });
    s += rect(sx + 30, wy + sh - 14, sw_ - 160, 14, { fill: C.grey4, stroke: 'none' });
  }
  s += rect(sx + 30, wy, sw_ - 160, wh, { r: 6 });
  s += flat(`M${sx + 50},${wy + wh} L${sx + 110},${wy} L${sx + 140},${wy} L${sx + 80},${wy + wh} Z`, '#fff', shutter > 0.9 ? 0 : 0.25);
  // shop door on the right side of the front
  s += rect(sx + sw_ - 112, wy - 20, 92, floorY - wy + 20, { fill: '#5a3a2a' }) + circle(sx + sw_ - 36, floorY - 150, 7, { fill: C.yellow, sw: 3 });
  s += rect(sx + sw_ - 100, wy, 68, 110, { fill: night ? '#ffe6a0' : '#cfe6f2', sw: 4 });
  // pavement and road
  s += rect(X0, floorY, XW, 120, { fill: '#c9c2b2', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let x = -240; x < W + 260; x += 150) s += line(x, floorY, x - 40, floorY + 120, { sw: 3, stroke: 'rgba(0,0,0,0.15)' });
  s += rect(X0, floorY + 120, XW, 26, { fill: '#e9e4d8', sw: 5 });
  s += rect(X0, floorY + 146, XW, H, { fill: '#6d6b72', stroke: 'none' });
  for (let x = -200; x < W + 200; x += 220) s += rect(x, floorY + 320, 120, 20, { fill: '#e8e2d0', stroke: 'none', r: 6 });
  // street lamp between the buildings
  s += line(585, floorY, 585, floorY - 560, { sw: 12 }) + path(`M585,${floorY - 560} q0,-50 60,-50`, { sw: 10 }) + path(`M620,${floorY - 615} h70 l-12,30 h-46 Z`, { fill: C.grey5, sw: 6 });
  if (night) s += flat(`M630,${floorY - 585} L690,${floorY - 585} L780,${floorY} L540,${floorY} Z`, '#ffe9a8', 0.2);
  return s;
}

// Glowing chat kiosk in front of the tower: a tall screen on a stand with chat lines and an excited queue.
// Origin = floor centre. p 0..1 slide-up; t time; lines n of chat lines typed.
export function chatKiosk({ p = 1, t = 0, glow = 1 } = {}) {
  let s = ellipse(0, 6, 150, 16, { fill: C.shadow, stroke: 'none' });
  const y = lerp(260, 0, clamp(p));
  let k = '';
  if (glow > 0) k += `<ellipse cx="0" cy="-460" rx="300" ry="260" fill="#bff0d8" opacity="${(0.55 * glow).toFixed(2)}" filter="url(#glow)"/>`;
  k += rect(-40, -260, 80, 260, { fill: C.grey4 }) + rect(-110, -30, 220, 30, { fill: C.grey5, r: 8 });
  k += rect(-170, -640, 340, 400, { fill: '#2a2932', r: 26 });
  k += rect(-148, -618, 296, 356, { fill: '#e9fbf2', r: 16, sw: 5 });
  // chat lines appearing
  const nl = Math.floor(t * 2.4) % 6;
  for (let i = 0; i < 5; i++) {
    const right = i % 2 === 1, w_ = 120 + ((i * 53) % 90);
    const op = i <= nl ? 1 : 0.15;
    k += rect(right ? 130 - w_ : -130, -596 + i * 64, w_, 42, { fill: right ? '#cfe0e6' : '#9fdcbf', r: 18, sw: 4, op });
  }
  k += flat('M-130,-610 L-90,-610 L-130,-480 Z', '#fff', 0.4);
  k += at({ y: -655 }, openaiBadge(68));
  s += at({ y }, k);
  return s;
}

// Thought-cloud content: race cars speeding left to right toward a cliff edge. Origin = centre, ~ 560 x 300.
export function raceToCliff(t = 0, k = 1) {
  let s = '';
  // the track: asphalt strip with a dashed centre line, ending at a cliff edge on the right
  s += path('M-330,40 L200,40 L230,170 L-330,170 Z', { fill: '#6d6b72', sw: 6 });
  for (let i = 0; i < 9; i++) { const x = -320 + ((i * 70 + t * 420 * k) % 560); if (x < 190) s += rect(x, 100, 36, 8, { fill: '#e8e2d0', stroke: 'none', r: 3 }); }
  s += path('M200,40 L230,170 L210,260 L330,260', { sw: 6 }) + flat('M200,40 L230,170 L210,260 L340,260 L340,40 Z', '#9fd3ee', 0.0);
  // chequered start line
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) s += rect(-280 + c * 16, 42 + r * 32, 16, 32, { fill: (r + c) % 2 ? '#fbf8f0' : INK, stroke: 'none' });
  // warning sign at the edge
  s += line(150, 40, 150, -60, { sw: 6 }) + path('M150,-130 L195,-55 L105,-55 Z', { fill: C.yellow, sw: 5 }) + text('!', 150, -64, { size: 52, font: 'marker', fill: INK });
  const cars = [[-150, 70, C.blue], [-20, 140, C.red], [70, 90, C.green]];
  cars.forEach(([x0, y, c], i) => {
    const x = x0 + Math.min(1, k / 4) * (30 + i * 12) + Math.sin(t * 14 + i) * 4;
    const bob = Math.sin(t * 22 + i * 2) * 3;
    s += path(`M${x - 100},${y - 20} h-${40 + 40 * k / 4} M${x - 100},${y} h-${60 + 50 * k / 4}`, { sw: 6, op: 0.6 });
    s += at({ x, y: y + bob - 12, s: 1.05 }, raceCar(c));
  });
  for (let i = 0; i < 3; i++) s += circle(-300 + i * 34, 60 - i * 14, 16 + i * 5, { fill: '#e9e2d2', sw: 4, op: 0.8 });
  return s;
}
function raceCar(col) {
  let s = path('M-70,10 L-60,-14 L-20,-18 L0,-40 L36,-40 L50,-16 L74,-10 L76,10 Z', { fill: col, sw: 5 });
  s += path('M4,-36 L30,-36 L40,-18 L-6,-18 Z', { fill: '#cfe6f2', sw: 4 });
  s += circle(-40, 12, 15, { fill: C.grey5, sw: 5 }) + circle(48, 12, 15, { fill: C.grey5, sw: 5 });
  return s;
}

// Wall calendar showing a season by its picture (no words): month page with a sun, leaves, snow... p = flip progress.
// Origin = top centre (the nail). kind: 'sun'|'leaf'|'snow'|'blossom'.
export function seasonCalendar({ kind = 'sun', w = 220, h = 260, flip = 0, prev = null } = {}) {
  let s = circle(0, -6, 8, { fill: C.grey4, sw: 4 });
  const page = (kd) => {
    let p = rect(-w / 2, 10, w, h, { fill: '#fbf8f0', r: 8 }) + rect(-w / 2, 10, w, 56, { fill: C.red, r: 8 }) + rect(-w / 2, 50, w, 16, { fill: C.red, stroke: 'none' });
    for (let i = 0; i < 6; i++) p += circle(-w / 2 + 24 + i * (w - 48) / 5, 22, 6, { fill: '#fbf8f0', sw: 3 });
    const cy = 120;
    if (kd === 'sun') p += circle(0, cy, 34, { fill: C.yellow, sw: 5 }) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return line(Math.cos(a) * 46, cy + Math.sin(a) * 46, Math.cos(a) * 62, cy + Math.sin(a) * 62, { sw: 5 }); }).join('');
    if (kd === 'leaf') p += path(`M0,${cy - 40} C40,${cy - 30} 44,${cy + 20} 0,${cy + 40} C-44,${cy + 20} -40,${cy - 30} 0,${cy - 40} Z`, { fill: C.orange, sw: 5 }) + line(0, cy - 36, 0, cy + 50, { sw: 4 });
    if (kd === 'snow') { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; p += line(Math.cos(a) * -40, cy + Math.sin(a) * -40, Math.cos(a) * 40, cy + Math.sin(a) * 40, { sw: 6, stroke: C.blue }); } }
    if (kd === 'blossom') for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2; p += circle(Math.cos(a) * 22, cy + Math.sin(a) * 22, 18, { fill: C.pink, sw: 4 }); }
    if (kd === 'blossom') p += circle(0, cy, 12, { fill: C.yellow, sw: 4 });
    // day grid
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) p += rect(-w / 2 + 20 + c * (w - 40) / 6, 190 + r * 30, (w - 40) / 6 - 8, 20, { fill: C.grey1, stroke: 'none', r: 3 });
    return p;
  };
  s += page(kind);
  if (prev && flip < 1) {
    // the old page lifting up and over the nail
    const k = clamp(flip), sy = Math.cos(k * Math.PI);
    s += at({ y: 10, sy: Math.max(0.02, Math.abs(sy)) * (sy < 0 ? -1 : 1) }, at({ y: -10 }, page(prev)));
  }
  return s;
}

// A tall stack of coins and bills flying from left to right (money leaving). p 0..1. Origin = start point.
export function flyingMoney(t, { n = 7, dx = 600, dy = -150, seed = 3 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.9 + rnd(seed + i) ) % 1, x = dx * ph, y = dy * Math.sin(ph * Math.PI) + rnd(seed + i * 2) * 80 - 40;
    const r = ph * 360 + i * 40;
    s += at({ x, y, r: r * 0.3 }, i % 2 ? rect(-40, -20, 80, 40, { fill: '#9bc48a', r: 4, sw: 4 }) + circle(0, 0, 10, { stroke: '#4f7a3a', sw: 4 }) : circle(0, 0, 22, { fill: '#e8b54a', sw: 4 }) + text('$', 0, 9, { size: 26, font: 'marker', fill: '#a8752a' }));
  }
  return s;
}
