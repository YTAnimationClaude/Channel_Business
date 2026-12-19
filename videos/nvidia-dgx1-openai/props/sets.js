// Sets and props for "nvidia-dgx1-openai" (2016: Nvidia gives the first DGX-1 to OpenAI; 2022: ChatGPT; 2025-26: the boom).
// Sets return a full-frame background in frame coordinates (1080 x 1920, with overscan for camera moves); characters and
// foreground props are drawn by the scenes. Props are drawn around the local origin named in their comment.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clipRect, wob, rnd, lerp, clamp, ease, ramp } from '../../../engine/core.js';
import { bigWindow, plant, wallClock, hangingLamp, skyline } from '../../../engine/props/office.js';
import { nvidiaEye, nvidiaLogo, NV_GREEN, openaiBlossom, openaiBadge, microsoftMark, microsoftSign } from './logos.js';

export const X0 = -260, XW = W + 520;

// ---------------------------------------------------------------------------------------------------------
// San Francisco through a window: sky, a hill of painted rowhouses with bay windows and gables, the pyramid tower far off.
// Origin = bottom centre of the view; spans about 2w.
export function sfView(w = 500, { t = 0, sky = '#bfe3f2', night = 0 } = {}) {
  let s = rect(-w, -1000, w * 2, 1000, { fill: sky, stroke: 'none' });
  // clouds drift
  for (const [x, y, k] of [[-0.6, -520, 1], [0.35, -610, 0.8]]) {
    const cx = x * w + ((t * 12 + k * 400) % (w * 2)) - w * 0.2;
    s += at({ x: cx, y }, ellipse(0, 0, 90 * k, 30 * k, { fill: '#ffffff', stroke: 'none', op: 0.85 }) + ellipse(50 * k, -18 * k, 60 * k, 30 * k, { fill: '#ffffff', stroke: 'none', op: 0.85 }));
  }
  // far hills and the pyramid tower
  s += path(`M${-w},-260 C${-w * 0.5},-330 ${w * 0.1},-300 ${w},-360 V0 H${-w} Z`, { fill: '#a9bfd0', stroke: 'none' });
  s += at({ x: w * 0.42, y: -300 }, poly([[-34, 0], [0, -250], [34, 0]], { fill: '#e6e9ee', sw: 5 }) + line(0, -250, 0, -290, { sw: 4 }) + rect(-60, 0, 120, 30, { fill: '#cfd6de', sw: 4 }));
  // rowhouses up the hill
  const cols = ['#e88fa0', '#f6c945', '#7fbfe0', '#b5d99c', '#e8893a', '#c9a6e0', '#f4ecd8'];
  for (let i = 0; i < 7; i++) {
    const hw = w * 2 / 6.2, x = -w + i * hw, base = -20 - i * 14, hh = 210 + (i % 2) * 20;
    let hs = rect(x, base - hh, hw - 6, hh + 40, { fill: cols[i % cols.length], sw: 5 });
    hs += poly([[x - 6, base - hh], [x + hw / 2 - 3, base - hh - 60], [x + hw, base - hh]], { fill: tone2(cols[i % cols.length]), sw: 5 });
    // bay window
    hs += rect(x + hw * 0.18, base - hh + 60, hw * 0.4, 90, { fill: night > 0.5 ? '#ffe6a0' : '#dff1fa', sw: 4 }) + line(x + hw * 0.38, base - hh + 60, x + hw * 0.38, base - hh + 150, { sw: 3 });
    hs += rect(x + hw * 0.66, base - hh + 80, hw * 0.2, 70, { fill: '#dff1fa', sw: 4 });
    hs += rect(x + hw * 0.62, base - 70, hw * 0.24, 90, { fill: '#6e3f26', sw: 4 });
    s += hs;
  }
  return s;
}
const tone2 = hex => { const v = [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.82)); return '#' + v.map(c => c.toString(16).padStart(2, '0')).join(''); };

// The plain OpenAI wordmark of 2016 (no symbol yet). Origin = centre.
export function openaiWord(size = 60, { fill = INK } = {}) {
  return text('OpenAI', 0, size * 0.34, { size, font: 'caption', weight: 700, fill, ls: 1 });
}
// A small door sign with the 2016 wordmark. Origin = centre.
export function openaiDoorSign({ w = 300, h = 96, fill = '#fbf8f0' } = {}) {
  return rect(-w / 2 + 6, -h / 2 + 6, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 10 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 10, sw: 6 }) + openaiWord(h * 0.5);
}

// ---------------------------------------------------------------------------------------------------------
// OpenAI's small 2016 office: warm wall, wood floor, a window onto San Francisco, a whiteboard full of network sketches,
// a bookshelf, a couch and the door with the plain wordmark sign. Desks and people are drawn by the scenes.
// sign 0..1 pops the door sign; doorOpen 0..1 opens the door (light from the hall).
export function startupRoom({ t = 0, floorY = 1220, sign = 1, doorOpen = 0, winX = 250, boardX = 650, doorX = 960, couch = true } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#e3d5bb', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 120) s += line(x, -300, x, floorY, { sw: 3, stroke: 'rgba(120,90,60,0.08)' });
  s += flat(`M${X0},-300 H${X0 + XW} V200 Q${W / 2},320 ${X0},200 Z`, 'rgba(0,0,0,0.08)');
  // floor boards
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b08a5e', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += line(X0, floorY + 40 + i * i * 14, X0 + XW, floorY + 40 + i * i * 14, { sw: 3, stroke: 'rgba(60,40,20,0.25)' });
  s += rect(X0, floorY - 30, XW, 30, { fill: '#c9b48e', stroke: 'none' }) + line(X0, floorY - 30, X0 + XW, floorY - 30, { sw: 4 }) + line(X0, floorY, X0 + XW, floorY);
  // window with the city
  const [cd, cid] = clipRect(-210, -260, 420, 520, 8);
  s += at({ x: winX, y: 600 }, rect(-236, -286, 472, 572, { fill: '#f4ecd8', r: 10 }) + cd + at({ clip: cid }, at({ y: 260 }, sfView(260, { t }))) +
    line(0, -260, 0, 260, { sw: 8 }) + line(-210, 0, 210, 0, { sw: 8 }) + rect(-210, -260, 420, 520, { sw: 7 }) + rect(-256, 270, 512, 30, { fill: '#f4ecd8', r: 6 }));
  // a plant on the sill
  s += at({ x: winX + 150, y: 870, s: 0.55 }, plant({ h: 300, sway: wob(t, 0.5, 2) }));
  // whiteboard: network diagram scribbles
  let wb = rect(-200, -140, 400, 280, { fill: '#fbfbf6', sw: 8, r: 6 }) + rect(-200, 140, 400, 16, { fill: C.grey3, sw: 5 });
  const nodes = [[-130, -80], [-130, 0], [-130, 80], [-20, -50], [-20, 50], [90, 0]];
  for (const [a, b] of [[0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]]) wb += line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], { sw: 3, stroke: '#2c4a78', op: 0.7 });
  for (const [x, y] of nodes) wb += circle(x, y, 14, { fill: '#fbfbf6', sw: 4, stroke: '#2c4a78' });
  wb += path('M120,-100 q10,-20 24,0 t24,0', { sw: 4, stroke: C.red }) + path('M120,80 l40,0 M120,100 l60,0', { sw: 4, stroke: '#2a2932', op: 0.6 });
  s += at({ x: boardX, y: 520 }, wb);
  // bookshelf under the whiteboard? no: a low shelf by the window with books and a mug
  // door with the wordmark sign
  s += at({ x: doorX, y: floorY }, door(doorOpen));
  if (sign > 0) s += at({ x: doorX - 10, y: 330, s: clamp(sign, 0, 1.2) }, openaiDoorSign({ w: 250, h: 84 }));
  // couch against the wall
  if (couch) s += at({ x: 420, y: floorY + 10 }, sofa());
  return s;
}
// Interior door. Origin = bottom centre of the frame. open 0..1.
export function door(open = 0, { w = 300, h = 640, leaf = '#9a6a42', casing = '#6e4a2c' } = {}) {
  let s = rect(-w / 2 - 22, -h - 22, w + 44, h + 22, { fill: casing });
  s += rect(-w / 2, -h, w, h, { fill: open > 0 ? '#fff3c9' : '#3a2a20' });
  const lw = w * (1 - 0.82 * clamp(open));
  s += rect(-w / 2, -h, lw, h, { fill: leaf }) + rect(-w / 2 + lw * 0.14, -h + 40, lw * 0.72, h * 0.38, { sw: 4, op: 0.5 }) + rect(-w / 2 + lw * 0.14, -h * 0.5, lw * 0.72, h * 0.38, { sw: 4, op: 0.5 });
  s += circle(-w / 2 + lw - 30, -h * 0.5, 12, { fill: '#d9b25a', sw: 4 });
  return s;
}
// Worn couch. Origin = floor centre.
export function sofa({ w = 520, color = '#6f8a9a' } = {}) {
  return ellipse(0, 4, w * 0.55, 18, { fill: 'rgba(20,18,28,0.2)', stroke: 'none' }) +
    rect(-w / 2, -260, w, 160, { fill: color, r: 30 }) + rect(-w / 2 + 20, -140, w - 40, 100, { fill: color, r: 16 }) +
    line(0, -130, 0, -45, { sw: 4, op: 0.4 }) + rect(-w / 2 - 40, -200, 70, 170, { fill: color, r: 26 }) + rect(w / 2 - 30, -200, 70, 170, { fill: color, r: 26 }) +
    rect(-w / 2 - 20, -30, 30, 30, { fill: '#5c3a26', sw: 5 }) + rect(w / 2 - 10, -30, 30, 30, { fill: '#5c3a26', sw: 5 }) +
    at({ x: -140, y: -180, r: -12 }, rect(-50, -40, 100, 80, { fill: C.yellow, r: 14 }));
}

// Open laptop seen from the front (lid up, screen facing the viewer). Origin = bottom centre of the base.
// screen = svg drawn on the screen (origin = screen centre), sticker = svg on the lid back (not visible from the front).
export function laptop({ w = 300, screen = '', body = '#c9ccd3', glow = 1 } = {}) {
  const h = w * 0.62;
  let s = path(`M${-w / 2 - 30},0 L${w / 2 + 30},0 L${w / 2 + 10},-24 L${-w / 2 - 10},-24 Z`, { fill: body, sw: 5 });
  s += rect(-w / 2, -24 - h, w, h, { fill: body, r: 12, sw: 6 }) + rect(-w / 2 + 14, -10 - h, w - 28, h - 28, { fill: '#1f2b3a', sw: 4 });
  if (screen) { const [cd, id] = clipRect(-w / 2 + 14, -10 - h, w - 28, h - 28, 2); s += cd + at({ clip: id }, at({ x: 0, y: -24 - h / 2 + 4 }, screen)); }
  if (glow) s += flat(`M${-w / 2 + 14},${-10 - h} l${w * 0.3},0 l${-w * 0.3},${h * 0.5} Z`, 'rgba(255,255,255,0.08)');
  return s;
}
// Laptop seen from behind (lid back toward the viewer). Origin = bottom centre.
export function laptopBack({ w = 260, body = '#c9ccd3', badge = '' } = {}) {
  const h = w * 0.62;
  return rect(-w / 2, -h, w, h, { fill: body, r: 12, sw: 6 }) + (badge ? at({ x: 0, y: -h / 2 }, badge) : '') + rect(-w / 2 - 14, -10, w + 28, 14, { fill: tone2(body), sw: 4 });
}

// A plain work table seen from the front. Origin = centre of the top's front edge. Draw over seated people.
export function table(w = 760, { top = '#d8c7a6', front = '#b8a586', legs = 300 } = {}) {
  return path(`M${-w / 2},-40 L${w / 2},-40 L${w / 2 + 30},0 L${-w / 2 - 30},0 Z`, { fill: top }) + rect(-w / 2 - 30, 0, w + 60, 26, { fill: front }) +
    rect(-w / 2 - 10, 26, 26, legs, { fill: front }) + rect(w / 2 - 16, 26, 26, legs, { fill: front });
}

// ---------------------------------------------------------------------------------------------------------
// Nvidia's 2016 keynote stage: dark hall, green light strips, a big screen (content optional), a stage edge and seats.
export function keynoteStage({ t = 0, screen = '', screenOn = 1, floorY = 1130 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#15171f', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += rect(-200 + i * 180, 140, 8, 900, { fill: 'rgba(118,185,0,0.08)', stroke: 'none' });
  s += at({ x: 540, y: 560 }, rect(-440, -270, 880, 540, { fill: '#2a2d36', r: 16 }) + rect(-420, -250, 840, 500, { fill: '#10141f', sw: 4 }) + (screenOn > 0 ? at({ op: screenOn }, screen) : ''));
  s += rect(X0, floorY, XW, 140, { fill: '#2a2932', stroke: 'none' }) + rect(X0, floorY, XW, 14, { fill: NV_GREEN, stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  s += rect(X0, floorY + 140, XW, H, { fill: '#0f1016', stroke: 'none' });
  return s;
}

// A tall server rack seen from the front, its servers blinking. Origin = bottom centre.
export function serverRack({ w = 170, h = 620, t = 0, seed = 1, green = true, badge = true } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#2a2932', r: 8 });
  const n = Math.floor((h - 40) / 46);
  for (let i = 0; i < n; i++) {
    const y = -h + 22 + i * 46;
    s += rect(-w / 2 + 12, y, w - 24, 38, { fill: '#3d3c46', sw: 4, r: 3 });
    if (green) s += rect(-w / 2 + 22, y + 10, w * 0.4, 18, { fill: '#4a5a2a', stroke: 'none' }) + rect(-w / 2 + 22, y + 10, w * 0.4 * (0.3 + 0.7 * Math.abs(Math.sin(t * 3 + i + seed))), 18, { fill: NV_GREEN, stroke: 'none', op: 0.8 });
    const on = Math.sin(t * (5 + rnd(seed + i) * 6) + i * 2.3 + seed) > 0;
    s += circle(w / 2 - 26, y + 19, 6, { fill: on ? '#b8ff4a' : '#2f3a20', sw: 2 });
  }
  if (badge) s += at({ x: 0, y: -h - 26 }, rect(-50, -18, 100, 36, { fill: '#1f1e26', r: 6, sw: 4 }) + at({ s: 1 }, nvidiaEye(22, { outline: false })));
  return s;
}

// A plain beige server of 2016 (one of the "250 servers"). Origin = bottom centre.
export function oldServer({ w = 150, h = 54, seed = 1 } = {}) {
  return rect(-w / 2, -h, w, h, { fill: '#d8d2c2', r: 4, sw: 5 }) + rect(-w / 2 + 10, -h + 12, w * 0.45, h - 24, { fill: '#b5ae9c', stroke: 'none' }) +
    circle(w / 2 - 18, -h / 2, 6, { fill: rnd(seed) > 0.5 ? '#76b82a' : '#e8893a', sw: 2 });
}

// Microsoft's AI supercomputer hall: rows of racks running into the distance, cool light, the Microsoft sign.
export function dataHall({ t = 0, floorY = 1180 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#1d2433', stroke: 'none' });
  // ceiling light strips converging to the vanishing point (540, 700)
  for (let i = -4; i <= 4; i++) s += line(540 + i * 40, 520, 540 + i * 320, -200, { sw: 10, stroke: 'rgba(160,200,255,0.16)' });
  s += rect(X0, floorY - 400, XW, H, { fill: '#2a3242', stroke: 'none', op: 0.0 });
  // floor
  s += path(`M${X0},${H + 300} L${X0},${floorY} L${X0 + XW},${floorY} L${X0 + XW},${H + 300} Z`, { fill: '#323a4c', stroke: 'none' });
  for (let i = 1; i < 10; i++) s += line(540, 700, 540 + (i - 5) * 520, H + 300, { sw: 3, stroke: 'rgba(255,255,255,0.06)' });
  // rows of racks on both sides in perspective (far ones first)
  for (let k = 7; k >= 0; k--) {
    const sc = 0.32 + 0.12 * (7 - k) + (k === 0 ? 0.2 : 0), off = 120 + (7 - k) * 64 + (k === 0 ? 70 : 0);
    const y = 700 + (floorY + 160 - 700) * (sc - 0.32) / (1.36 - 0.32);
    for (const side of [-1, 1]) s += at({ x: 540 + side * off, y, s: sc }, serverRack({ t, seed: k * 3 + side, w: 200, h: 640 }));
  }
  s += at({ x: 540, y: 360 }, microsoftSign({ w: 480, h: 104 }));
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// A San Francisco street front in August: a wooden Victorian facade with stairs up to a door, a sidewalk and a kerb.
// open 0..1 opens the door. Origin = frame.
export function streetFront({ t = 0, open = 0, kerbY = 1360, bayX = 230, doorX = 770, lampX = 70 } = {}) {
  let s = rect(X0, -300, XW, kerbY + 300, { fill: '#bfe3f2', stroke: 'none' });
  // facade
  s += rect(-120, -300, 1320, kerbY + 260, { fill: '#e8d9b8', stroke: 'none' });
  for (let y = -260; y < kerbY - 60; y += 36) s += line(-120, y, 1200, y, { sw: 3, stroke: 'rgba(110,80,50,0.14)' });
  // cornice
  s += rect(-140, 130, 1360, 40, { fill: '#c9b48e', sw: 6 }) + rect(-140, 170, 1360, 18, { fill: '#a89270', sw: 4 });
  // bay window, left
  s += at({ x: bayX, y: 560 }, rect(-200, -250, 400, 500, { fill: '#e8d9b8', sw: 7 }) + rect(-160, -210, 140, 260, { fill: '#9fd3ee', sw: 6 }) + rect(20, -210, 140, 260, { fill: '#9fd3ee', sw: 6 }) +
    line(-90, -210, -90, 50, { sw: 4 }) + line(90, -210, 90, 50, { sw: 4 }) + rect(-220, 70, 440, 30, { fill: '#c9b48e', sw: 6 }) + rect(-180, 120, 360, 110, { sw: 5, op: 0.4 }));
  // door up the stairs, right
  s += at({ x: doorX, y: 1060 }, rect(-170, -560, 340, 560, { fill: '#c9b48e', sw: 7 }) + poly([[-200, -560], [0, -660], [200, -560]], { fill: '#c9b48e', sw: 7 }) +
    rect(-120, -500, 240, 500, { fill: '#2a2020', sw: 6 }) + rect(-120, -500, 240 * (1 - 0.85 * open), 500, { fill: '#7a2a3a', sw: 6 }) +
    rect(-90, -460, 180 * (1 - 0.85 * open), 160, { sw: 4, op: 0.45 }) + circle(-120 + 240 * (1 - 0.85 * open) - 26, -250, 10, { fill: '#d9b25a', sw: 4 }) +
    at({ x: 0, y: -600 }, rect(-60, -24, 120, 48, { fill: '#fbf8f0', sw: 4, r: 6 }) + text('3', 0, 16, { size: 40, font: 'print' })));
  // stairs
  for (let i = 0; i < 4; i++) s += rect(doorX - 200 - i * 20, 1060 + i * 75, 400 + i * 40, 75, { fill: i % 2 ? '#b0a08a' : '#bcae98', sw: 6 });
  // sidewalk and kerb
  s += rect(X0, 1360, XW, 200, { fill: '#c9c4ba', stroke: 'none' }) + line(X0, 1360, X0 + XW, 1360);
  for (let x = -200; x < W + 200; x += 260) s += line(x, 1360, x - 60, 1560, { sw: 3, op: 0.3 });
  s += rect(X0, 1560, XW, 40, { fill: '#a8a39a', sw: 6 }) + rect(X0, 1600, XW, H, { fill: '#55545c', stroke: 'none' });
  // a street lamp
  s += at({ x: lampX, y: 1560 }, line(0, 0, 0, -980, { sw: 18 }) + line(0, 0, 0, -980, { sw: 8, stroke: '#3d5a4a' }) + path('M0,-980 q40,-40 90,-20', { sw: 10 }) + rect(70, -980, 50, 60, { fill: '#ffe6a0', r: 10 }));
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// An email on a laptop screen: subject line and the body typed out (k = characters shown). Origin = centre. w x h.
export function emailCard({ w = 560, h = 330, from = 'Elon Musk', subject = 'DGX-1', body = '', k = 999 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fbfbf6', stroke: 'none' });
  s += rect(-w / 2, -h / 2, w, 60, { fill: '#e3e7ef', stroke: 'none' }) + circle(-w / 2 + 34, -h / 2 + 30, 9, { fill: C.red, sw: 0, stroke: 'none' }) + circle(-w / 2 + 60, -h / 2 + 30, 9, { fill: C.yellow, stroke: 'none' }) + circle(-w / 2 + 86, -h / 2 + 30, 9, { fill: C.green, stroke: 'none' });
  s += text('Subject: ' + subject, -w / 2 + 30, -h / 2 + 108, { size: 40, font: 'print', anchor: 'start', fill: '#2c4a78' });
  s += line(-w / 2 + 24, -h / 2 + 128, w / 2 - 24, -h / 2 + 128, { sw: 3, op: 0.3 });
  const shown = body.slice(0, Math.max(0, k));
  const lines = wrap(shown, 22);
  lines.forEach((ln, i) => { s += text(ln, -w / 2 + 30, -h / 2 + 184 + i * 50, { size: 42, font: 'print', anchor: 'start' }); });
  return s;
}
function wrap(str, n) {
  const out = []; let cur = '';
  for (const w of str.split(' ')) { if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur); return out;
}
// A flying envelope. Origin = centre.
export function envelope({ w = 160 } = {}) {
  const h = w * 0.64;
  return rect(-w / 2, -h / 2, w, h, { fill: '#fbf8f0', r: 6, sw: 6 }) + path(`M${-w / 2},${-h / 2} L0,${h * 0.1} L${w / 2},${-h / 2}`, { sw: 5 });
}

// A chat window (our own drawing, not a copy of any app): header with the blossom, bubbles appear with p 0..1.
// Origin = centre.
export function chatWindow({ w = 640, h = 520, p = 1, t = 0, msgs = 4 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#ffffff', r: 18, sw: 7 });
  s += rect(-w / 2, -h / 2, w, 80, { fill: '#f1f1ee', r: 18, stroke: 'none' }) + line(-w / 2, -h / 2 + 80, w / 2, -h / 2 + 80, { sw: 4 });
  s += at({ x: 0, y: -h / 2 + 40 }, at({ x: -96 }, openaiBlossom(26, { bg: '#f1f1ee' })) + text('ChatGPT', 30, 14, { size: 40, font: 'caption', weight: 700 }));
  for (let i = 0; i < msgs; i++) {
    const k = clamp(p * msgs - i);
    if (k <= 0) continue;
    const me = i % 2 === 0, bw = me ? 300 - (i % 3) * 40 : 420 - (i % 2) * 60, y = -h / 2 + 130 + i * 86;
    const x = me ? w / 2 - 30 - bw : -w / 2 + 30;
    s += at({ x: x + bw / 2, y: y + 28, s: ease.back(k) }, rect(-bw / 2, -28, bw, 56, { fill: me ? '#e3e7ef' : '#f6f6f3', r: 24, sw: 4 }) +
      line(-bw / 2 + 24, -2, bw / 2 - 40, -2, { sw: 6, op: 0.25 }) + (me ? '' : line(-bw / 2 + 24, 14, bw / 4, 14, { sw: 6, op: 0.2 })));
  }
  s += rect(-w / 2 + 24, h / 2 - 74, w - 48, 52, { fill: '#f6f6f3', r: 26, sw: 4 }) + circle(w / 2 - 54, h / 2 - 48, 16, { fill: INK, stroke: 'none' });
  return s;
}
// A phone held up, screen glowing. Origin = centre.
export function phone({ w = 110, screen = '#9fd3ee', content = '' } = {}) {
  const h = w * 1.9;
  return rect(-w / 2, -h / 2, w, h, { fill: '#2a2932', r: 16, sw: 5 }) + rect(-w / 2 + 10, -h / 2 + 18, w - 20, h - 36, { fill: screen, r: 6, sw: 3 }) + content;
}
