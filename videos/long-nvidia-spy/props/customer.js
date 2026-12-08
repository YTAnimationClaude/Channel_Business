// Props for the "customer" chapter (Megaspeed, the loophole, the inspector's visit). Horizontal frame.
// One function per prop; each states its local origin. Place with at({x, y, s}, prop()).
// Company names are hand-lettered; the small green Nvidia-style badge is a simplified hand-redrawn mark.
import { C, INK, W, H, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, rnd, wob, clamp, lerp, clipRect } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';

// Hand-redrawn Nvidia-style badge: green tile with an eye swirl, optional lettered name to its right.
// Origin = centre of the green tile. About w x 0.72w (plus the word).
export function nvBadge({ w = 120, word = true, size = 48, ink = INK } = {}) {
  const h = w * 0.72;
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#76b82a', r: 10, sw: 5 });
  s += path(`M${-w * 0.38},${h * 0.04} Q${-w * 0.02},${-h * 0.52} ${w * 0.36},${-h * 0.02} Q${w * 0.02},${h * 0.48} ${-w * 0.38},${h * 0.04} Z`, { fill: '#fbf8f0', sw: 4 });
  s += circle(w * 0.0, 0, h * 0.2, { fill: '#76b82a', sw: 4 }) + path(`M${-h * 0.09},${h * 0.02} a${h * 0.09},${h * 0.09} 0 1 1 ${h * 0.09},${h * 0.09}`, { stroke: '#fbf8f0', sw: 3.5 });
  if (word) s += text('NVIDIA', w / 2 + 18, size * 0.36, { font: 'print', weight: 700, size, anchor: 'start', fill: ink, ls: 4 });
  return s;
}

// Wooden wall plaque "OFFICIAL CLOUD PARTNER" with the badge. Origin = centre. About 560 x 380.
export function partnerPlaque({ w = 560, h = 380, shine = 0 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 16 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#7a4a2c', r: 16 }) + rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52, { fill: '#f6efdc', r: 8, sw: 5 });
  s += at({ x: -96, y: -h / 2 + 96 }, nvBadge({ w: 96, size: 46 }));
  s += text('OFFICIAL', 0, 42, { font: 'print', weight: 700, size: 58, fill: INK, ls: 3 });
  s += text('CLOUD PARTNER', 0, 108, { font: 'print', weight: 700, size: 52, fill: '#3f7a2c', ls: 2 });
  s += line(-150, 136, 150, 136, { sw: 4, op: 0.4 });
  for (const [x, y] of [[-w / 2 + 14, -h / 2 + 14], [w / 2 - 14, -h / 2 + 14], [-w / 2 + 14, h / 2 - 14], [w / 2 - 14, h / 2 - 14]]) s += circle(x, y, 6, { fill: '#d9b25a', sw: 3 });
  if (shine > 0) s += flat(`M${-w / 2 + 40 + shine * (w - 120)},${-h / 2 + 26} l60,0 l-120,${h - 52} l-60,0 Z`, '#fff', 0.35);
  return s;
}

// Shop sign board with bolts. Origin = centre. icon: 'pad' (game pad) | 'bolt' (speed lines) | ''.
export function signBoard(name, { w = 560, h = 100, fill = '#34446a', fg = '#fbf8f0', size = 62, icon = '' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill, r: 10 }) + rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, { stroke: tone(fill, 0.25), sw: 3, r: 6 });
  const ix = icon ? 40 : 0;
  if (icon === 'pad') s += at({ x: -w / 2 + 64, y: 0, s: 0.7 }, path('M-46,-22 Q-58,-24 -60,0 Q-62,30 -44,28 Q-34,26 -26,12 L26,12 Q34,26 44,28 Q62,30 60,0 Q58,-24 46,-22 Z', { fill: fg, sw: 5 }) + line(-42, -2, -26, -2, { sw: 5 }) + line(-34, -10, -34, 6, { sw: 5 }) + circle(30, -6, 5, { fill: INK, stroke: 'none' }) + circle(42, 4, 5, { fill: INK, stroke: 'none' }));
  if (icon === 'bolt') s += at({ x: -w / 2 + 60, y: 0 }, path('M8,-34 L-14,4 L2,4 L-6,34 L18,-6 L2,-6 Z', { fill: C.yellow, sw: 4 }));
  s += text(name, ix, size * 0.36, { font: 'print', weight: 700, size, fill: fg, ls: 3 });
  for (const x of [-w / 2 + 18, w / 2 - 18]) s += circle(x, 0, 6, { fill: '#c9c6c0', sw: 3 });
  return s;
}

// A small two-window office front with awning. Origin = ground centre. About 640 wide, 520 tall.
// sign = svg drawn centred at (0, -440) (pass signBoard(...) or '' for an empty bracket).
export function officeFront({ sign = '', lit = true, awning = '#3d8f8a', wall = '#efe6d2', blinds = 0.35 } = {}) {
  let s = rect(-320, -520, 640, 520, { fill: wall }) + rect(-334, -530, 668, 36, { fill: tone(wall, -0.14), sw: 6 });
  s += rect(-320, -40, 640, 40, { fill: tone(wall, -0.3), sw: 5 });
  s += rect(-290, -400, 34, 60, { fill: C.grey1, sw: 4 }) + rect(250, -400, 50, 40, { fill: C.grey2, sw: 4 }) + line(258, -390, 292, -390, { sw: 3 }) + line(258, -378, 292, -378, { sw: 3 });
  s += line(-280, -440, 280, -440, { sw: 5, op: 0.5 });
  if (sign) s += at({ x: 0, y: -440 }, sign);
  // awning
  let st = '';
  for (let i = 0; i < 10; i++) st += rect(-300 + i * 60, -350, 60, 56, { fill: i % 2 ? '#fbf8f0' : awning, stroke: 'none' });
  s += st + rect(-300, -350, 600, 56, {}) + path(`M-300,-294 ${Array.from({ length: 10 }, (_, i) => `q30,26 60,0`).join(' ')}`, { fill: awning });
  const glass = lit ? '#ffe9a8' : '#a9c4d6';
  // left window with a desk inside
  s += rect(-290, -270, 250, 200, { fill: glass, sw: 6 });
  s += rect(-250, -150, 170, 16, { fill: '#b8a586', stroke: 'none' }) + rect(-200, -196, 60, 44, { fill: '#3a3942', stroke: 'none' }) + rect(-188, -188, 36, 26, { fill: '#9fd3ee', stroke: 'none' });
  s += rect(-290, -270, 250, 200 * blinds, { fill: '#e3ded2', sw: 5 }) + line(-280, -270 + 200 * blinds * 0.5, -50, -270 + 200 * blinds * 0.5, { sw: 3, op: 0.4 });
  s += line(-165, -270, -165, -70, { sw: 5 });
  // door
  s += rect(10, -280, 150, 280, { fill: '#5c3a26', sw: 6 }) + rect(32, -256, 106, 130, { fill: glass, sw: 5 }) + circle(136, -116, 8, { fill: '#d9b25a', sw: 3 });
  s += rect(66, -310, 38, 22, { fill: '#fbf8f0', sw: 3 }) + text('12', 85, -293, { size: 20, font: 'print', weight: 700 });
  // right window
  s += rect(190, -270, 110, 150, { fill: glass, sw: 6 }) + line(245, -270, 245, -120, { sw: 4 });
  s += at({ x: 245, y: -120 }, rect(-50, 0, 100, 14, { fill: C.grey1, sw: 4 }));
  // potted plants
  for (const x of [-20, 186]) s += at({ x, y: 0 }, path('M-22,-56 L22,-56 L16,0 L-16,0 Z', { fill: '#c06a45', sw: 5 }) + path('M0,-56 q-30,-40 -24,-70 M0,-56 q4,-50 0,-80 M0,-56 q30,-40 24,-66', { stroke: '#3d6f2e', sw: 8 }));
  return s;
}

// Glass tower. Origin = bottom centre. name = hand-lettered board on top (company name).
export function tower({ w = 300, h = 800, color = '#a9c4d6', seed = 1, name = '', nameColor = C.orange, nameSize = 64, lit = 0.25, door = true } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: color });
  const cols = Math.max(2, Math.floor((w - 40) / 54)), cw = (w - 40) / cols;
  for (let y = -h + (name ? 150 : 40), r = 0; y < -130; y += 58, r++) for (let i = 0; i < cols; i++) {
    const on = rnd(seed * 31 + r * 7.3 + i * 13.1) < lit;
    s += rect(-w / 2 + 20 + i * cw + 6, y, cw - 12, 36, { fill: on ? '#ffe9a8' : tone(color, 0.38), stroke: 'none' });
  }
  s += flat(`M${-w / 2 + 14},${-h + 10} L${-w / 2 + 70},${-h + 10} L${-w / 2 + 14},${-h + 260} Z`, '#fff', 0.2);
  s += flat(`M${w / 2 - 50},${-h} L${w / 2},${-h} L${w / 2},0 L${w / 2 - 50},0 Z`, 'rgba(0,0,0,0.12)');
  if (name) s += rect(-w / 2 + 16, -h + 22, w - 32, 100, { fill: '#fbf8f0', r: 10, sw: 5 }) + text(name, 0, -h + 72 + nameSize * 0.36, { font: 'print', weight: 700, size: nameSize, fill: nameColor, ls: 3 });
  if (door) s += rect(-70, -120, 140, 120, { fill: '#2c4a78', sw: 5 }) + line(0, -120, 0, 0, { sw: 4 }) + rect(-90, -136, 180, 18, { fill: tone(color, -0.25), sw: 4 });
  return s;
}

// Round-crowned tropical street tree. Origin = base of the trunk.
export function streetTree({ h = 380, sway = 0, leaf = '#4f8a3a' } = {}) {
  let s = path(`M-14,0 Q-10,${-h * 0.5} ${sway * 0.4},${-h * 0.72} M14,0 Q12,${-h * 0.5} ${sway * 0.4 + 10},${-h * 0.72}`, { fill: '#8a5a3c', sw: 6 }) + rect(-14, -h * 0.6, 28, h * 0.6, { fill: '#8a5a3c', stroke: 'none' }) + line(-14, 0, -14, -h * 0.6, { sw: 6 }) + line(14, 0, 14, -h * 0.6, { sw: 6 });
  for (const [x, y, r, k] of [[-110, -0.7, 90, 0], [110, -0.72, 92, 1], [0, -0.92, 120, 2], [-60, -0.86, 90, 3], [70, -0.88, 96, 4]]) s += circle(x + sway, h * y, r, { fill: k % 2 ? leaf : tone(leaf, 0.12) });
  s += flat(`M${-60 + sway},${-h * 0.98} q40,-40 90,-10`, 'none') + path(`M${-50 + sway},${-h * 0.97} q40,-34 84,-8`, { stroke: 'rgba(255,255,255,0.3)', sw: 8 });
  return s;
}

// Palm tree. Origin = base of the trunk.
export function palm({ h = 420, sway = 0, lean = 10 } = {}) {
  const tx = lean + sway, ty = -h;
  let s = path(`M0,0 Q${lean * 0.3},${-h * 0.5} ${tx},${ty}`, { sw: 22, stroke: INK }) + path(`M0,0 Q${lean * 0.3},${-h * 0.5} ${tx},${ty}`, { sw: 12, stroke: '#a8743f' });
  for (const [dx, dy] of [[-140, 40], [-110, -40], [0, -80], [120, -36], [150, 44]]) s += path(`M${tx},${ty} q${dx * 0.5},${dy - 60} ${dx},${dy}`, { stroke: '#3f7a2c', sw: 18 }) + path(`M${tx},${ty} q${dx * 0.5},${dy - 60} ${dx},${dy}`, { stroke: '#76b82a', sw: 7 });
  s += circle(tx - 8, ty + 14, 12, { fill: '#8a5a3c', sw: 4 }) + circle(tx + 12, ty + 16, 12, { fill: '#8a5a3c', sw: 4 });
  return s;
}

// Server rack with blinking lights. Origin = bottom centre.
export function serverRack({ w = 190, h = 540, t = 0, seed = 1, body = '#2a2932', units = 9, led = '#8fd14f' } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: body, r: 6 });
  const uh = (h - 60) / units;
  for (let i = 0; i < units; i++) {
    const y = -h + 30 + i * uh;
    s += rect(-w / 2 + 14, y + 4, w - 28, uh - 8, { fill: tone(body, 0.14), sw: 4, r: 3 });
    for (let k = 0; k < 3; k++) { const on = Math.sin(t * (3 + rnd(seed + i * 7 + k) * 6) + rnd(seed * 3 + i + k) * 9) > -0.2; s += circle(-w / 2 + 32 + k * 18, y + uh / 2, 5, { fill: on ? led : '#3d4a3f', stroke: 'none' }); }
    s += line(w / 2 - 84, y + uh / 2 - 6, w / 2 - 30, y + uh / 2 - 6, { sw: 3, stroke: 'rgba(255,255,255,0.2)' }) + line(w / 2 - 84, y + uh / 2 + 4, w / 2 - 30, y + uh / 2 + 4, { sw: 3, stroke: 'rgba(255,255,255,0.2)' });
  }
  s += rect(-w / 2 - 6, -16, w + 12, 16, { fill: tone(body, -0.2), sw: 5 });
  return s;
}

// Shipping label (the paperwork the rules look at). Origin = centre. About w x h.
export function shippingLabel({ w = 420, h = 280, to = 'MALAYSIA', tick = 0 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 }) + rect(-w / 2, -h / 2, w, 56, { fill: '#f6c945', r: 6 });
  s += text('SHIP TO', 0, -h / 2 + 41, { font: 'print', weight: 700, size: 40, ls: 3 });
  s += text(to, 0, 10, { font: 'print', weight: 700, size: 66, ls: 2 });
  for (let i = 0; i < 26; i++) { const x = -w / 2 + 40 + i * ((w - 80) / 26); s += rect(x, h / 2 - 96, rnd(i * 3.1) > 0.5 ? 6 : 3, 56, { fill: INK, stroke: 'none' }); }
  s += line(-w / 2 + 30, h / 2 - 22, w / 2 - 30, h / 2 - 22, { sw: 3, op: 0.4 });
  if (tick > 0) s += at({ x: w / 2 - 10, y: -h / 2 + 10, s: tick }, circle(0, 0, 46, { fill: C.green }) + path('M-22,2 L-6,18 L24,-16', { stroke: '#fbf8f0', sw: 10 }));
  return s;
}

// Rule book (the export rules). Origin = centre. About 220 x 280.
export function ruleBook({ w = 220, h = 280, color = '#34446a', title = 'RULES' } = {}) {
  return rect(-w / 2 + 10, -h / 2 + 8, w, h, { fill: '#e3ded2', r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: color, r: 8 }) + line(-w / 2 + 22, -h / 2, -w / 2 + 22, h / 2, { sw: 5, stroke: tone(color, -0.3) }) +
    rect(-w / 2 + 44, -h / 2 + 50, w - 74, 70, { fill: '#fbf8f0', r: 4, sw: 4 }) + text(title, 11, -h / 2 + 100, { font: 'print', weight: 700, size: 42, ls: 2 }) +
    path(`M${-w / 2 + 60},${h / 2 - 60} h${w - 110}`, { sw: 4, stroke: '#d9b25a' });
}

// Magnifying glass. Origin = end of the handle (where an arm line ends). The lens sits up-right.
export function magnifier({ r = 60, glare = true } = {}) {
  return line(0, 0, 46, -46, { sw: 16, stroke: '#5c3a26' }) + line(0, 0, 46, -46, { sw: 6, stroke: '#8a5a3c' }) + circle(46 + r * 0.72, -46 - r * 0.72, r, { fill: 'rgba(200,235,250,0.45)', sw: 9 }) +
    (glare ? path(`M${46 + r * 0.3},${-46 - r * 1.1} q${r * 0.3},${-r * 0.2} ${r * 0.6},0`, { stroke: '#fff', sw: 6 }) : '');
}

// Clipboard. Origin = centre. tally = number of tally marks drawn on it (counts in fives).
export function clipboard({ w = 150, h = 200, tally = 0, lines = 4, check = false } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#8a5a3c', r: 10 }) + rect(-w / 2 + 12, -h / 2 + 22, w - 24, h - 34, { fill: '#fffdf6', sw: 4 }) + rect(-28, -h / 2 - 10, 56, 28, { fill: C.grey3, r: 6, sw: 4 });
  for (let i = 0; i < lines; i++) s += line(-w / 2 + 28, -h / 2 + 52 + i * 28, w / 2 - 28 - (i % 2) * 20, -h / 2 + 52 + i * 28, { sw: 3, stroke: C.grey3 });
  for (let i = 0; i < tally; i++) {
    const grp = Math.floor(i / 5), k = i % 5, gx = -w / 2 + 30 + (grp % 3) * 34, gy = -h / 2 + 50 + Math.floor(grp / 3) * 46;
    s += k < 4 ? line(gx + k * 7, gy, gx + k * 7, gy + 34, { sw: 4 }) : line(gx - 4, gy + 26, gx + 26, gy + 6, { sw: 4, stroke: C.red });
  }
  if (check) s += path(`M${-20},${h / 2 - 44} l14,14 l26,-30`, { stroke: C.green, sw: 7 });
  return s;
}

// Key ring with two keys and a tag. Origin = top of the ring (where an arm line ends).
export function keyRing({ swing = 0 } = {}) {
  return at({ r: swing }, circle(0, 22, 20, { sw: 6, stroke: '#9a9aa5' }) +
    at({ x: -10, y: 40, r: 18 }, rect(-8, 0, 16, 58, { fill: '#d9b25a', sw: 4 }) + circle(0, 0, 16, { fill: '#d9b25a', sw: 4 }) + rect(8, 34, 10, 8, { fill: '#d9b25a', sw: 3 })) +
    at({ x: 14, y: 40, r: -14 }, rect(-7, 0, 14, 52, { fill: '#c9c6c0', sw: 4 }) + circle(0, 0, 14, { fill: '#c9c6c0', sw: 4 })) +
    at({ x: 4, y: 44, r: 4 }, rect(-6, 0, 34, 44, { fill: '#e88fa0', r: 4, sw: 4 })));
}

// Step ladder. Origin = floor centre. h = height.
export function ladder({ h = 420, w = 130 } = {}) {
  let s = line(-w / 2, 0, -w / 2 + 24, -h, { sw: 12, stroke: INK }) + line(w / 2, 0, w / 2 - 24, -h, { sw: 12, stroke: INK });
  s += line(-w / 2, 0, -w / 2 + 24, -h, { sw: 6, stroke: '#c9c6c0' }) + line(w / 2, 0, w / 2 - 24, -h, { sw: 6, stroke: '#c9c6c0' });
  for (let y = -60; y > -h; y -= 80) { const k = -y / h * 24; s += line(-w / 2 + k, y, w / 2 - k, y, { sw: 8 }); }
  return s;
}

// Delivery truck seen from the side, cab on the left (driving left). Origin = ground centre. About 560 long.
export function truck({ color = '#fbf8f0', cab = C.red, t = 0 } = {}) {
  let s = ellipse(0, 6, 290, 16, { fill: C.shadow, stroke: 'none' });
  s += rect(-130, -300, 400, 250, { fill: color, r: 8 }) + line(-130, -90, 270, -90, { sw: 4, op: 0.3 });
  s += at({ x: 70, y: -170 }, rect(-100, -60, 200, 120, { fill: 'rgba(0,0,0,0.05)', sw: 4, r: 6 }));
  s += path('M-130,-50 L-130,-220 L-210,-220 L-270,-130 L-270,-50 Z', { fill: cab }) + path('M-140,-205 L-200,-205 L-250,-135 L-140,-135 Z', { fill: '#bfe3f2', sw: 5 });
  s += rect(-280, -60, 560, 26, { fill: C.grey4, r: 6, sw: 5 });
  for (const x of [-200, 150, 210]) { const r = t * 6; s += circle(x, -30, 34, { fill: C.grey6 }) + circle(x, -30, 14, { fill: C.grey2, sw: 4 }) + line(x, -30, x + Math.cos(r) * 14, -30 + Math.sin(r) * 14, { sw: 4 }); }
  s += rect(-280, -78, 18, 16, { fill: C.yellow, sw: 3 });
  return s;
}

// Taped cardboard carton, flat front view with a hint of top. Origin = bottom centre. web: 0..1 spider web on the top-left corner.
export function carton({ w = 200, h = 150, color = '#c99a62', seed = 0, tape = '#e6c98f', web = 0, label = true } = {}) {
  const c = rnd(seed) > 0.5 ? color : tone(color, -0.07);
  let s = path(`M${-w / 2},${-h} L${-w / 2 + 20},${-h - 16} L${w / 2 + 20},${-h - 16} L${w / 2},${-h} Z`, { fill: tone(c, 0.15), sw: 5 });
  s += path(`M${w / 2},${-h} L${w / 2 + 20},${-h - 16} L${w / 2 + 20},-16 L${w / 2},0 Z`, { fill: tone(c, -0.2), sw: 5 });
  s += rect(-w / 2, -h, w, h, { fill: c, sw: 6 });
  s += rect(-15, -h, 30, h, { fill: tape, sw: 3 }) + rect(-w / 2, -h * 0.55 - 12, w, 24, { fill: tape, sw: 3 });
  s += path(`M-15,${-h} L5,${-h - 16} L35,${-h - 16} L15,${-h} Z`, { fill: tape, sw: 3 });
  if (label) s += rect(w * 0.12 + 16, -h * 0.3 - 18, w * 0.26, 36, { fill: '#fffdf6', sw: 3 }) + line(w * 0.12 + 24, -h * 0.3 - 4, w * 0.12 + w * 0.26 + 8, -h * 0.3 - 4, { sw: 3, op: 0.4 }) + line(w * 0.12 + 24, -h * 0.3 + 6, w * 0.12 + w * 0.2 + 8, -h * 0.3 + 6, { sw: 3, op: 0.4 });
  s += at({ x: -w * 0.3, y: -h * 0.22 }, path('M-14,-10 L0,-24 L14,-10 M0,-24 L0,8', { sw: 4, op: 0.5 }) + line(-14, 12, 14, 12, { sw: 4, op: 0.5 }));
  if (web > 0) s += at({ x: -w / 2, y: -h, s: web }, spiderWeb({ r: Math.min(w, h) * 0.55 }));
  return s;
}

// A wall of taped cartons. Origin = floor point under the left edge. cols x rows; web: which (col,row) carries a web.
export function cartonStack({ cols = 4, rows = 3, w = 200, h = 150, seed = 0, web = null, gap = 6 } = {}) {
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const nudge = (rnd(seed + r * 11 + c * 3) - 0.5) * 14;
    s += at({ x: w / 2 + c * (w + gap) + nudge, y: -r * h }, carton({ w, h, seed: seed + r * 7 + c, web: web && web[0] === c && web[1] === r ? 1 : 0 }));
  }
  return s;
}

// Spider web in a corner. Origin = the corner; the web fans out to +x/+y (a quarter circle).
export function spiderWeb({ r = 90, color = 'rgba(255,255,255,0.85)' } = {}) {
  let s = '';
  const sp = [0, 0.4, 0.8, 1.2, 1.5708];
  for (const a of sp) s += line(0, 0, Math.cos(a) * r, Math.sin(a) * r, { stroke: color, sw: 2.5 });
  for (let k = 1; k <= 4; k++) { const rr = r * k / 4.3; let d = ''; sp.forEach((a, i) => { const x = Math.cos(a) * rr, y = Math.sin(a) * rr; d += (i ? ` Q${Math.cos(a - 0.2) * rr * 0.86},${Math.sin(a - 0.2) * rr * 0.86} ` : 'M') + `${x.toFixed(1)},${y.toFixed(1)}`; }); s += path(d, { stroke: color, sw: 2.5 }); }
  return s;
}

// Little spider. Origin = body centre. The thread (if any) is drawn by the caller.
export function spider({ s = 1, t = 0 } = {}) {
  let d = '';
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.35 + Math.sin(t * 9 + i) * 0.06; d += `M0,0 q${k * 18},${-14 + i * 6} ${k * 30 * Math.cos(a)},${16 * Math.sin(a) + i * 6} `; }
  return at({ s }, path(d, { sw: 3.5 }) + circle(0, 0, 10, { fill: INK, stroke: 'none' }) + circle(0, -12, 6, { fill: INK, stroke: 'none' }) + circle(-2, -13, 1.6, { fill: '#fff', stroke: 'none' }) + circle(2, -13, 1.6, { fill: '#fff', stroke: 'none' }));
}

// Desk / standing fan. Origin = base centre. t animates the blades, turn (-1..1) the oscillation.
export function standFan({ t = 0, h = 360, turn = 0 } = {}) {
  let s = ellipse(0, -8, 80, 16, { fill: C.grey4 }) + line(0, -10, 0, -h + 90, { sw: 12 }) + line(0, -10, 0, -h + 90, { sw: 5, stroke: C.grey3 });
  const cx = 0, cy = -h + 40, sx = 1 - Math.abs(turn) * 0.35;
  let blades = '';
  for (let i = 0; i < 3; i++) { const a = t * 25 + i * 2.094; blades += ellipse(Math.cos(a) * 34, Math.sin(a) * 34, 34, 14, { fill: 'rgba(160,200,220,0.55)', sw: 3, extra: `transform="rotate(${(a * 57.3).toFixed(1)} ${(Math.cos(a) * 34).toFixed(1)} ${(Math.sin(a) * 34).toFixed(1)})"` }); }
  s += at({ x: cx, y: cy, sx }, circle(0, 0, 80, { fill: 'rgba(255,255,255,0.12)', sw: 6 }) + blades + circle(0, 0, 14, { fill: C.grey4, sw: 4 }) + line(-80, 0, 80, 0, { sw: 2.5, op: 0.5 }) + line(0, -80, 0, 80, { sw: 2.5, op: 0.5 }));
  return s;
}

// Wall thermometer. Origin = centre. v 0..1 how hot.
export function thermometer({ v = 0.9, h = 260 } = {}) {
  return rect(-36, -h / 2, 72, h, { fill: '#fbf8f0', r: 30 }) + rect(-10, -h / 2 + 24, 20, h - 70, { fill: '#fff', r: 10, sw: 4 }) +
    rect(-6, -h / 2 + 28 + (h - 78) * (1 - v), 12, (h - 78) * v + 10, { fill: C.red, stroke: 'none' }) + circle(0, h / 2 - 34, 20, { fill: C.red, sw: 5 }) +
    [0, 1, 2, 3, 4].map(i => line(14, -h / 2 + 40 + i * 34, 24, -h / 2 + 40 + i * 34, { sw: 3 })).join('');
}

// Lectern with a hand-lettered name on the front and two microphones. Origin = floor centre.
export function lectern({ name = 'MEGASPEED', w = 300, h = 420, color = '#6e3f26' } = {}) {
  let s = path(`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 30},0 L${-w / 2 + 30},0 Z`, { fill: color }) + rect(-w / 2 - 20, -h - 30, w + 40, 34, { fill: tone(color, 0.15), r: 6 });
  s += rect(-w / 2 + 40, -h + 70, w - 80, 86, { fill: '#fbf8f0', r: 6, sw: 5 }) + text(name, 0, -h + 128, { font: 'print', weight: 700, size: name.length > 8 ? 40 : 48, fill: '#34446a', ls: 2 });
  s += line(-w / 2 + 60, -h + 200, w / 2 - 60, -h + 200, { sw: 4, op: 0.3 });
  for (const k of [-1, 1]) s += path(`M${k * 40},${-h - 30} q${k * 6},-34 ${k * 26},-50`, { sw: 6 }) + at({ x: k * 26, y: -h - 96, r: k * 30 }, rect(-14, -26, 28, 44, { fill: C.grey5, r: 12, sw: 4 }));
  return s;
}

// Customer index card. Origin = centre. About 460 x 290.
export function customerCard({ name = 'MEGASPEED', w = 460, h = 290, q = 0 } = {}) {
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 8 });
  s += line(-w / 2, -h / 2 + 64, w / 2, -h / 2 + 64, { stroke: C.red, sw: 4 });
  s += text('CUSTOMER', -w / 2 + 30, -h / 2 + 46, { font: 'print', size: 34, anchor: 'start', fill: C.grey4, ls: 3 });
  s += text(name, 0, -h / 2 + 136, { font: 'print', weight: 700, size: 62, ls: 2 });
  for (let i = 0; i < 3; i++) s += line(-w / 2 + 30, -h / 2 + 180 + i * 30, w / 2 - 30 - i * 40, -h / 2 + 180 + i * 30, { sw: 3, stroke: '#9fc3e0' });
  if (q > 0) s += at({ x: w / 2 - 50, y: -h / 2 + 40, s: q }, circle(0, 0, 40, { fill: C.yellow }) + text('?', 0, 22, { font: 'marker', size: 58 }));
  return s;
}

// Manila case folder seen from above. Origin = centre of the closed folder. open 0..1 swings the cover over to the left
// (fully open, the cover lies flat to the left, so the open spread is centred at x = -w/2).
// Inside: a photo of taped boxes and a page of notes.
export function caseFolder({ w = 520, h = 380, open = 0, tab = 'DEPT. OF JUSTICE', title = 'CRIMINAL\nINVESTIGATION', inside = 'MEGASPEED' } = {}) {
  const manila = '#e8cf8f', dark = '#cfb06a';
  let s = rect(-w / 2 + 14, -h / 2 + 16, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 10 });
  // back cover + tab
  s += rect(-w / 2, -h / 2, w, h, { fill: dark, r: 10 }) + path(`M${w / 2 - 300},${-h / 2} L${w / 2 - 280},${-h / 2 - 56} L${w / 2 - 20},${-h / 2 - 56} L${w / 2},${-h / 2}`, { fill: dark });
  s += text(tab, w / 2 - 150, -h / 2 - 16, { font: 'print', weight: 700, size: 30, ls: 1 });
  // inside page
  s += rect(-w / 2 + 24, -h / 2 + 20, w - 48, h - 40, { fill: '#fffdf6', sw: 5 });
  s += text(inside, 70, -h / 2 + 76, { font: 'print', weight: 700, size: 44, ls: 2 });
  for (let i = 0; i < 6; i++) s += line(-30, -h / 2 + 120 + i * 34, w / 2 - 50 - (i % 3) * 30, -h / 2 + 120 + i * 34, { sw: 4, stroke: C.grey3 });
  s += at({ x: -w / 2 + 130, y: 10, r: -5 }, rect(-90, -80, 180, 150, { fill: '#fbf8f0', sw: 5 }) + rect(-76, -66, 152, 108, { fill: '#b9b3a1', sw: 3 }) + at({ x: -30, y: 40, s: 0.32 }, carton({ seed: 1 })) + at({ x: 30, y: 40, s: 0.32 }, carton({ seed: 2 })) + at({ x: 0, y: -8, s: 0.32 }, carton({ seed: 3 })) + text('?', 56, -26, { font: 'marker', size: 44, fill: C.red }));
  // front cover, swinging about its left edge
  const k = Math.cos(clamp(open) * Math.PI); // 1 closed .. -1 fully open
  {
    const cw = w * Math.max(0.02, Math.abs(k)), x0 = k >= 0 ? -w / 2 : -w / 2 - cw;
    s += rect(x0, -h / 2, cw, h, { fill: k >= 0 ? manila : tone(manila, -0.1), r: 10 });
    if (k > 0.35) s += at({ x: -w / 2, y: 0, sx: k }, at({ x: w / 2, y: 0 }, rect(-w * 0.36, -70, w * 0.72, 130, { fill: '#fffdf6', sw: 4, r: 4 }) + textBlock(title, 0, 4, { font: 'print', weight: 700, size: 44, lh: 1.05 })));
  }
  return s;
}

// Empty wire in-tray with a label. Origin = bottom centre. About 360 wide.
export function inTray({ w = 360, label = 'CHARGES' } = {}) {
  let s = ellipse(0, 6, w * 0.55, 14, { fill: C.shadow, stroke: 'none' });
  s += path(`M${-w / 2},-90 L${-w / 2 + 20},0 L${w / 2 - 20},0 L${w / 2},-90`, { fill: 'rgba(160,170,180,0.18)', sw: 6 });
  for (let i = 1; i < 8; i++) { const x = -w / 2 + 20 + i * (w - 40) / 8; s += line(x, -6, x + (x > 0 ? 3 : -3), -80, { sw: 3, stroke: C.grey4 }); }
  s += line(-w / 2 + 6, -46, w / 2 - 6, -46, { sw: 3, stroke: C.grey4 });
  s += rect(-110, -76, 220, 52, { fill: '#fffdf6', r: 4, sw: 4 }) + text(label, 0, -38, { font: 'print', weight: 700, size: 36, ls: 2 });
  return s;
}

// Laptop seen from the front, slightly above. Origin = front centre of the base.
export function laptop({ w = 260, screen = '#2c4a78', content = '' } = {}) {
  const h = w * 0.62;
  return rect(-w / 2, -h - 10, w, h, { fill: C.grey5, r: 10 }) + rect(-w / 2 + 14, -h + 4, w - 28, h - 28, { fill: screen, sw: 4, r: 4 }) + at({ x: 0, y: -h / 2 - 10 }, content) +
    path(`M${-w / 2 - 20},0 L${w / 2 + 20},0 L${w / 2},-12 L${-w / 2},-12 Z`, { fill: C.grey3, sw: 5 });
}

// Passenger plane, side view, nose to the right. Origin = centre. About 520 long.
export function plane({ color = '#fbf8f0', stripe = '#4a7fc1' } = {}) {
  let s = path('M-200,-20 L-250,-120 L-200,-120 L-130,-30 Z', { fill: stripe });
  s += path('M-240,-30 Q-250,30 -180,36 L200,36 Q262,30 262,0 Q256,-38 200,-40 L-180,-40 Q-232,-40 -240,-30 Z', { fill: color });
  s += path('M226,-30 Q248,-26 254,-8 L220,-8 Z', { fill: '#2c4a78', sw: 4 });
  s += line(-200, 12, 220, 12, { stroke: stripe, sw: 10 }) + line(-200, 12, 220, 12, { sw: 0 });
  for (let i = 0; i < 9; i++) s += circle(-150 + i * 38, -12, 8, { fill: '#9fd3ee', sw: 3 });
  s += path('M-40,10 L60,10 L-10,110 L-60,110 Z', { fill: tone(color, -0.1) });
  s += at({ x: 10, y: 60 }, rect(-30, 0, 60, 26, { fill: C.grey3, r: 12, sw: 4 }));
  return s;
}

// Back page of a folded newspaper (headline side down: only columns and a small ad box). Origin = centre. About 520 x 330.
export function paperBack({ w = 520, h = 330 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#f1ebdc', sw: 6 }) + line(0, -h / 2 + 20, 0, h / 2 - 20, { sw: 3, op: 0.25 });
  for (let i = 0; i < 9; i++) { const y = -h / 2 + 34 + i * 30; s += line(-w / 2 + 24, y, -18, y, { sw: 4, stroke: C.grey2 }); if (i > 3) s += line(18, y, w / 2 - 24 - (i % 2) * 40, y, { sw: 4, stroke: C.grey2 }); }
  s += rect(18, -h / 2 + 22, w / 2 - 42, 100, { fill: '#e3ded2', sw: 4 }) + circle(70, -h / 2 + 72, 26, { fill: C.grey2, sw: 3 }) + line(110, -h / 2 + 60, w / 2 - 40, -h / 2 + 60, { sw: 4, stroke: C.grey3 }) + line(110, -h / 2 + 86, w / 2 - 60, -h / 2 + 86, { sw: 4, stroke: C.grey3 });
  s += flat(`M${-w / 2},${-h / 2} L${-w / 2 + 40},${-h / 2} L${-w / 2},${-h / 2 + 40} Z`, 'rgba(0,0,0,0.08)');
  return s;
}

// Balance scale. Origin = base centre. tilt (deg, + = right side down). left/right = svg sitting on each pan (origin = pan centre).
export function balanceScale({ tilt = 0, left = '', right = '', h = 520, arm = 360, color = '#c79a3a' } = {}) {
  const a = tilt * Math.PI / 180, top = -h;
  const lx = -Math.cos(a) * arm, ly = top - Math.sin(a) * arm, rx = Math.cos(a) * arm, ry = top + Math.sin(a) * arm;
  const pan = (x, y, stuff) => line(x, y, x - 110, y + 200, { sw: 4 }) + line(x, y, x + 110, y + 200, { sw: 4 }) + at({ x, y: y + 200 }, stuff) +
    path(`M${x - 140},${y + 200} Q${x},${y + 270} ${x + 140},${y + 200} Z`, { fill: color });
  let s = ellipse(0, 6, 200, 20, { fill: C.shadow, stroke: 'none' }) + path('M-150,0 L150,0 L110,-50 L-110,-50 Z', { fill: tone(color, -0.2) }) + rect(-16, top, 32, h - 50, { fill: color });
  s += line(lx, ly, rx, ry, { sw: 18 }) + line(lx, ly, rx, ry, { sw: 9, stroke: color }) + circle(0, top, 24, { fill: color });
  s += path(`M0,${top - 24} L-16,${top - 60} L16,${top - 60} Z`, { fill: color, sw: 5 });
  s += pan(lx, ly, left) + pan(rx, ry, right);
  return s;
}

// Hanging tag (a word on a card hanging from a string). Origin = string top.
export function hangTag(str, { size = 50, drop = 60, fill = '#fffdf6', color = INK, r = 0 } = {}) {
  const w = str.length * size * 0.56 + 50;
  return at({ r }, line(0, 0, 0, drop, { sw: 4 }) + rect(-w / 2, drop, w, size * 1.5, { fill, r: 10 }) + text(str, 0, drop + size * 1.05, { font: 'print', weight: 700, size, fill: color, ls: 2 }));
}

// Undersea cable route: a thick cable path plus light pulses moving along it. d = path in frame coords; pts = sampled
// points [[x,y],...] along the same route for the pulses. p = 0..1 phase.
export function cablePulses(pts, p, { n = 5, color = '#b6f06a', r = 11 } = {}) {
  let s = '';
  const seg = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
  for (let k = 0; k < n; k++) {
    let d = ((p + k / n) % 1) * tot, i = 0;
    while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
    const f = clamp(d / seg[i]), x = lerp(pts[i][0], pts[i + 1][0], f), y = lerp(pts[i][1], pts[i + 1][1], f);
    s += circle(x, y, r * 1.9, { fill: color, stroke: 'none', op: 0.25 }) + circle(x, y, r, { fill: color, stroke: 'none' });
  }
  return s;
}

// Fish. Origin = centre; faces right.
export function fish({ color = C.orange, s = 1 } = {}) {
  return at({ s }, path('M-40,0 Q-10,-26 26,-8 Q36,0 26,8 Q-10,26 -40,0 Z', { fill: color, sw: 5 }) + path('M-40,0 L-62,-18 L-58,0 L-62,18 Z', { fill: tone(color, -0.2), sw: 5 }) + circle(14, -4, 4, { fill: INK, stroke: 'none' }));
}

// Seaweed strand. Origin = base. t sways it.
export function seaweed({ h = 160, t = 0, seed = 0 } = {}) {
  const s1 = Math.sin(t * 1.5 + seed) * 16;
  return path(`M0,0 q${18 + s1},${-h * 0.33} 0,${-h * 0.5} t${s1 * 0.6},${-h * 0.5}`, { stroke: '#2f6b47', sw: 14 }) + path(`M0,0 q${18 + s1},${-h * 0.33} 0,${-h * 0.5} t${s1 * 0.6},${-h * 0.5}`, { stroke: '#4f8a3a', sw: 6 });
}

// Press camera flash burst. Origin = centre. k 0..1 (fades).
export function flashBurst(k = 1, { r = 120 } = {}) {
  if (k <= 0) return '';
  let s = circle(0, 0, r * (0.6 + 0.4 * k), { fill: '#fffbe6', stroke: 'none', op: 0.55 * k });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += line(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, Math.cos(a) * r * (0.9 + 0.3 * k), Math.sin(a) * r * (0.9 + 0.3 * k), { stroke: '#fffbe6', sw: 8, op: k }); }
  return s;
}

// Rubber stamp tool (handle + base). Origin = top of the handle (where an arm line ends).
export function stampTool({ color = C.red } = {}) {
  return circle(0, 10, 22, { fill: '#5c3a26', sw: 5 }) + rect(-10, 28, 20, 56, { fill: '#8a5a3c', sw: 5 }) + rect(-60, 82, 120, 36, { fill: '#5c3a26', r: 6, sw: 5 }) + rect(-56, 118, 112, 14, { fill: color, sw: 4 });
}

// Simple pallet. Origin = bottom centre.
export function pallet({ w = 420 } = {}) {
  let s = rect(-w / 2, -16, w, 16, { fill: '#b07a4e', sw: 5 });
  for (const x of [-w / 2, -12, w / 2 - 24]) s += rect(x, -40, 24, 26, { fill: '#8a5a3a', sw: 5 });
  return s + rect(-w / 2, -52, w, 14, { fill: '#b07a4e', sw: 5 });
}

// Small car seen from the side, nose to the right. Origin = ground centre. About 300 long.
export function car({ color = C.yellow, t = 0 } = {}) {
  let s = ellipse(0, 4, 150, 10, { fill: C.shadow, stroke: 'none' });
  s += path('M-150,-30 L-150,-70 Q-140,-84 -110,-86 L-70,-130 L60,-130 L110,-86 Q150,-84 152,-60 L152,-30 Z', { fill: color });
  s += path('M-58,-118 L-6,-118 L-6,-88 L-88,-88 Z', { fill: '#bfe3f2', sw: 5 }) + path('M6,-118 L54,-118 L92,-88 L6,-88 Z', { fill: '#bfe3f2', sw: 5 });
  for (const x of [-90, 92]) { const r = t * 8; s += circle(x, -28, 28, { fill: C.grey6 }) + circle(x, -28, 11, { fill: C.grey2, sw: 4 }) + line(x, -28, x + Math.cos(r) * 11, -28 + Math.sin(r) * 11, { sw: 3 }); }
  s += rect(136, -70, 14, 12, { fill: '#fff6c8', sw: 3 });
  return s;
}

// Street lamp. Origin = base.
export function streetLamp({ h = 520, on = 0 } = {}) {
  return rect(-14, -30, 28, 30, { fill: C.grey4, sw: 5 }) + line(0, -30, 0, -h, { sw: 14 }) + line(0, -30, 0, -h, { sw: 6, stroke: C.grey3 }) +
    path(`M0,${-h} q0,-40 60,-40 l20,0`, { sw: 10 }) + path(`M60,${-h - 46} l50,0 l14,24 l-78,0 Z`, { fill: C.grey5, sw: 5 }) + (on ? ellipse(84, -h - 18, 30, 8, { fill: '#fff6c8', sw: 3 }) : '');
}

// Arcade cabinet. Origin = floor centre. t animates the screen.
export function arcadeCabinet({ t = 0, color = '#7a5aa6', burst = 0 } = {}) {
  let s = path('M-110,0 L-110,-520 L-80,-560 L110,-560 L110,0 Z', { fill: color });
  s += rect(-90, -540, 200, 60, { fill: C.yellow, sw: 5 }) + path('M-60,-520 l20,-14 l20,14 l20,-14 l20,14 l20,-14 l20,14', { stroke: C.red, sw: 5 });
  s += rect(-80, -460, 170, 150, { fill: '#1c2433', sw: 6 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j + Math.floor(t * 3)) % 2) s += rect(-60 + i * 36, -440 + j * 30, 18, 14, { fill: '#8fd14f', stroke: 'none' });
  if (burst > 0) s += circle(5, -385, 60 * burst, { fill: '#ffe9a8', stroke: 'none', op: 0.6 * (1 - burst * 0.5) });
  s += path('M-110,-300 L110,-300 L130,-250 L-90,-250 Z', { fill: tone(color, -0.2) }) + line(-40, -270, -40, -300, { sw: 6 }) + circle(-40, -304, 9, { fill: C.red, sw: 4 }) + circle(30, -276, 9, { fill: C.yellow, sw: 4 }) + circle(60, -276, 9, { fill: C.blue, sw: 4 });
  s += rect(-60, -200, 130, 60, { fill: tone(color, -0.25), sw: 5 }) + rect(-4, -184, 16, 28, { fill: '#e8893a', stroke: 'none' });
  return s;
}

// Poster with a simple picture. Origin = centre. kind: 'rocket' | 'alien'.
export function gamePoster({ w = 200, h = 270, kind = 'rocket', bgc = '#232a44' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: bgc, sw: 6 });
  if (kind === 'rocket') s += circle(-50, -80, 4, { fill: '#fff', stroke: 'none' }) + circle(60, -40, 3, { fill: '#fff', stroke: 'none' }) + circle(40, 90, 3, { fill: '#fff', stroke: 'none' }) +
    at({ r: 30 }, path('M0,-90 Q34,-50 30,30 L-30,30 Q-34,-50 0,-90 Z', { fill: '#fbf8f0', sw: 5 }) + circle(0, -30, 14, { fill: '#9fd3ee', sw: 4 }) + path('M-30,10 L-50,50 L-30,40 Z M30,10 L50,50 L30,40 Z', { fill: C.red, sw: 4 }) + path('M-16,34 Q0,80 16,34', { fill: C.orange, sw: 4 }));
  else { const px = 16; const m = ['0010000100', '0001001000', '0011111100', '0110110110', '1111111111', '1011111101', '1010000101', '0001101100']; m.forEach((row, j) => [...row].forEach((c, i) => { if (c === '1') s += rect(-80 + i * px, -70 + j * px, px, px, { fill: '#8fd14f', stroke: 'none' }); })); }
  return s + rect(-w / 2 + 10, h / 2 - 40, w - 20, 26, { fill: 'rgba(255,255,255,0.15)', stroke: 'none' });
}

// Warehouse interior: corrugated walls, roof trusses, high windows with sun shafts, concrete floor.
// Drawn in frame coordinates (full frame). t animates the heat shimmer; light = sun colour; dusk 0..1 warms and darkens it.
export function warehouse({ t = 0, floorY = 860, light = '#fff2b0', heat = 1, dusk = 0 } = {}) {
  const wall = dusk ? '#a8987e' : '#b9b3a1', fl = dusk ? '#8c7f6c' : '#a39a88';
  let s = rect(-60, -60, W + 120, floorY + 60, { fill: wall, stroke: 'none' });
  for (let x = -40; x < W + 40; x += 36) s += line(x, 130, x, floorY, { sw: 3, stroke: 'rgba(0,0,0,0.11)' });
  s += rect(-60, floorY - 120, W + 120, 120, { fill: 'rgba(0,0,0,0.06)', stroke: 'none' }) + line(-60, floorY - 120, W + 60, floorY - 120, { sw: 4, op: 0.3 });
  s += rect(-60, -60, W + 120, 190, { fill: dusk ? '#6c6258' : '#8d8a86', stroke: 'none' }) + line(-60, 130, W + 60, 130);
  for (let x = -120; x < W + 120; x += 240) s += path(`M${x},130 L${x + 120},24 L${x + 240},130 M${x + 120},24 L${x + 120},130`, { sw: 6, stroke: C.grey5 });
  s += line(-60, 24, W + 60, 24, { sw: 9, stroke: C.grey5 });
  for (let i = 0; i < 5; i++) s += rect(110 + i * 380, 156, 220, 84, { fill: light, sw: 6 }) + line(220 + i * 380, 156, 220 + i * 380, 240, { sw: 4 });
  for (let i = 0; i < 5; i++) s += flat(`M${110 + i * 380},240 L${330 + i * 380},240 L${500 + i * 380},${floorY} L${280 + i * 380},${floorY} Z`, light, dusk ? 0.2 : 0.14);
  s += rect(-60, floorY, W + 120, H - floorY + 60, { fill: fl, stroke: 'none' }) + line(-60, floorY, W + 60, floorY);
  s += path(`M-60,${floorY + 120} L${W + 60},${floorY + 120}`, { stroke: '#e0b83a', sw: 12, op: 0.8 });
  for (let i = 0; i < 9; i++) s += line(i * 240 - 40, floorY + 30, i * 240 + 30, floorY + 30, { sw: 3, op: 0.15 });
  if (dusk) s += rect(-60, -60, W + 120, H + 120, { fill: '#d9772f', stroke: 'none', op: 0.12 * dusk });
  if (heat) for (let i = 0; i < 7; i++) { const x = 140 + i * 270, y = 360 + (i % 2) * 90 - ((t * 40 + i * 13) % 40); s += path(`M${x},${y} q14,-18 0,-36 t0,-36 t0,-36`, { stroke: 'rgba(255,255,255,0.55)', sw: 5, op: heat * (0.5 + 0.4 * wob(t, 1, i)) }); }
  return s;
}

// Data hall backdrop: pale wall, cable tray, ceiling lights and a raised tiled floor. Frame coordinates.
export function dataHallBack({ floorY = 900, wall = '#d8dde3', dim = 0 } = {}) {
  let s = rect(-60, -60, W + 120, floorY + 60, { fill: wall, stroke: 'none' }) + rect(-60, -60, W + 120, 110, { fill: tone(wall, -0.18), stroke: 'none' }) + line(-60, 50, W + 60, 50, { sw: 5 });
  for (let x = 120; x < W; x += 420) s += rect(x, 56, 220, 18, { fill: '#fffbe6', sw: 4 }) + flat(`M${x},74 L${x + 220},74 L${x + 300},300 L${x - 80},300 Z`, '#fffbe6', 0.18);
  s += rect(-60, 92, W + 120, 22, { fill: '#e6b83a', sw: 5 }) + line(-60, 103, W + 60, 103, { sw: 3, op: 0.35 });
  for (let x = 40; x < W; x += 160) s += line(x, 114, x, 140, { sw: 4, stroke: C.grey4 });
  s += rect(-60, floorY, W + 120, H - floorY + 60, { fill: '#c8ccd2', stroke: 'none' }) + line(-60, floorY, W + 60, floorY);
  for (let y = floorY + 40, k = 1; y < H + 40; y += 30 + k * 16, k++) s += line(-60, y, W + 60, y, { sw: 3, op: 0.25 });
  for (let i = -8; i <= 8; i++) s += line(W / 2 + i * 140, floorY, W / 2 + i * 420, H + 40, { sw: 3, op: 0.25 });
  if (dim) s += rect(-60, -60, W + 120, H + 120, { fill: '#0f1a12', stroke: 'none', op: dim });
  return s;
}

// Binder standing upright, front facing. Origin = bottom centre.
export function binder({ w = 260, h = 320, color = '#34446a', label = 'CUSTOMS\nRECORDS', size = 40 } = {}) {
  return rect(-w / 2, -h, w, h, { fill: color, r: 8 }) + rect(-w / 2, -h, 30, h, { fill: tone(color, -0.25), r: 6 }) +
    rect(-w / 2 + 42, -h + 46, w - 64, 130, { fill: '#fbf8f0', r: 4, sw: 4 }) + textBlock(label, 15, -h + 120, { font: 'print', weight: 700, size, lh: 1.1 }) +
    circle(-w / 2 + 15, -h * 0.75, 6, { fill: C.grey2, sw: 3 }) + circle(-w / 2 + 15, -h * 0.25, 6, { fill: C.grey2, sw: 3 });
}

// Flat-screen monitor. Origin = foot centre. content drawn at the screen centre (screen w-28 x h-28).
export function flatMonitor({ w = 300, h = 200, content = '', screen = '#1c2433' } = {}) {
  return path(`M-50,0 L50,0 L30,-16 L-30,-16 Z`, { fill: C.grey4, sw: 5 }) + rect(-10, -60, 20, 46, { fill: C.grey4, sw: 5 }) + rect(-w / 2, -60 - h, w, h, { fill: C.grey6, r: 10 }) +
    rect(-w / 2 + 14, -46 - h, w - 28, h - 28, { fill: screen, sw: 4 }) + at({ x: 0, y: -60 - h / 2 }, content);
}
