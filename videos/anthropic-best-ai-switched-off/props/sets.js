// Props and sets for "anthropic-best-ai-switched-off" (June 2026: Washington's export-control letter, and Anthropic
// switching its two strongest models off for everyone). Every prop returns an SVG string around the local origin named
// in its comment; place with at({x, y, s}, prop()). Animated props take a time or a 0..1 progress, never a clock.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clipRect, clipPathD, lerp, rnd, clamp, wob, ease, ramp } from '../../../engine/core.js';
import { bigWindow, wallClock, plant } from '../../../engine/props/office.js';
import { tone } from '../../../engine/character.js';
import { anthropicLogo, anthropicMark } from './logos.js';

const X0 = -300, XW = W + 600;          // overscan for camera moves
export const CLAY = '#d27a52', CREAM = '#f3e9d6', SPARK = '#d97757';

// ---------------------------------------------------------------------------------------------------------
// Claude's mark: the terracotta "spark", a burst of rounded rays of slightly uneven length. r = outer radius.
// Origin = centre. Drawn from the real mark's shape (about a dozen blunt rays around a small solid centre).
export function claudeSpark(r = 50, { color = SPARK, outline = false } = {}) {
  const n = 12; let s = '';
  const lens = [1, 0.86, 0.97, 0.8, 0.94, 0.84, 1, 0.82, 0.95, 0.88, 0.98, 0.8];
  const angs = [0, 31, 59, 92, 121, 148, 181, 212, 238, 270, 301, 329];
  if (outline) for (let i = 0; i < n; i++) {
    const a = (angs[i] - 90) * Math.PI / 180, L = r * lens[i];
    s += line(Math.cos(a) * r * 0.12, Math.sin(a) * r * 0.12, Math.cos(a) * L, Math.sin(a) * L, { stroke: INK, sw: r * 0.27 + 6, cap: 'round' });
  }
  for (let i = 0; i < n; i++) {
    const a = (angs[i] - 90) * Math.PI / 180, L = r * lens[i];
    s += line(Math.cos(a) * r * 0.12, Math.sin(a) * r * 0.12, Math.cos(a) * L, Math.sin(a) * L, { stroke: color, sw: r * 0.27, cap: 'round' });
  }
  return s + circle(0, 0, r * 0.26, { fill: color, stroke: 'none' });
}

// ---------------------------------------------------------------------------------------------------------
// One of the two frontier models, drawn as a tall glowing machine: a server cabinet with a round screen face on top,
// the Claude spark badge and a name plate. Origin = floor centre. About 360 wide, 900 tall.
// on 0..1 (lights and screen), face 'happy'|'o'|'sad'|'sleep', glow 0..1 halo, t time, look -1..1, label name plate,
// accent = the light colour of this model, chain 0..1 a padlocked chain across the front.
export function modelTower({ on = 1, face = 'happy', glow = 0, t = 0, look = 0, label = 'FABLE 5', accent = '#ffcf7a', bounce = 0, chain = 0 } = {}) {
  let s = ellipse(0, 8, 210, 22, { fill: C.shadow, stroke: 'none' });
  if (glow > 0 && on > 0.05) s += `<ellipse cx="0" cy="-520" rx="330" ry="420" fill="${accent}" opacity="${(0.45 * glow * on).toFixed(2)}" filter="url(#glow)"/>`;
  let b = '';
  // cabinet
  b += rect(-170, -620, 340, 620, { fill: '#2f2e38', r: 26 });
  b += flat('M110,-612 L150,-612 Q162,-612 162,-596 L162,-20 Q162,-8 150,-8 L110,-8 Z', 'rgba(255,255,255,0.06)');
  // rack slots with blinking lights
  for (let i = 0; i < 7; i++) {
    const y = -560 + i * 74;
    b += rect(-140, y, 280, 52, { fill: '#3d3c48', r: 8, sw: 5 });
    for (let j = 0; j < 4; j++) {
      const lit = on > 0.2 && Math.sin(t * (3 + j) + i * 1.7 + j * 2.3) > -0.3;
      const col = lit ? (j === 0 ? '#9be36a' : accent) : '#4a4954';
      b += circle(-108 + j * 30, y + 26, 8, { fill: col, stroke: 'none', op: lit ? clamp(on) : 1 });
    }
    for (let k = 0; k < 5; k++) b += line(20 + k * 22, y + 12, 20 + k * 22, y + 40, { sw: 5, stroke: 'rgba(0,0,0,0.35)' });
  }
  // name plate
  // name plate at the top of the cabinet, so it stays clear of the caption band
  if (label) b += rect(-120, -604, 240, 56, { fill: CREAM, r: 8, sw: 5 }) + text(label, 0, -562, { size: 40, font: 'print', fill: INK, weight: 700, ls: 3 });
  // head: round screen
  const hy = -790;
  b += rect(-40, -640, 80, 40, { fill: '#3d3c48', sw: 6 });
  b += circle(0, hy, 175, { fill: '#e7ddc9', sw: 8 });
  b += circle(0, hy, 148, { fill: '#26252e', sw: 6 });
  const scr = clamp(on);
  if (scr > 0.02) b += circle(0, hy, 136, { fill: accent, stroke: 'none', op: 0.25 + 0.75 * scr });
  if (scr > 0.35) {
    const ex = look * 18, ey = hy - 20;
    if (face === 'sleep') b += path(`M${-62 + ex},${ey} q22,14 44,0 M${18 + ex},${ey} q22,14 44,0`, { sw: 9 });
    else if (face === 'o') b += ellipse(-40 + ex, ey, 15, 21, { fill: INK, stroke: 'none' }) + ellipse(40 + ex, ey, 15, 21, { fill: INK, stroke: 'none' }) + ellipse(0, hy + 52, 20, 24, { fill: INK, stroke: 'none' });
    else if (face === 'sad') b += ellipse(-40 + ex, ey, 14, 18, { fill: INK, stroke: 'none' }) + ellipse(40 + ex, ey, 14, 18, { fill: INK, stroke: 'none' }) + path(`M-40,${hy + 66} Q0,${hy + 36} 40,${hy + 66}`, { sw: 9 });
    else {
      b += ellipse(-40 + ex, ey, 15, 21, { fill: INK, stroke: 'none' }) + ellipse(40 + ex, ey, 15, 21, { fill: INK, stroke: 'none' });
      b += circle(-35 + ex, ey - 7, 5, { fill: '#fff', stroke: 'none' }) + circle(45 + ex, ey - 7, 5, { fill: '#fff', stroke: 'none' });
      b += path(`M-50,${hy + 36} Q0,${hy + 84} 50,${hy + 36}`, { sw: 9 });
      b += ellipse(-82 + ex, hy + 28, 18, 10, { fill: '#f2a48a', stroke: 'none', op: 0.8 }) + ellipse(82 + ex, hy + 28, 18, 10, { fill: '#f2a48a', stroke: 'none', op: 0.8 });
    }
  }
  b += flat(`M${-110},${hy - 60} A120,120 0 0 1 ${-40},${hy - 122} L${-30},${hy - 104} A100,100 0 0 0 ${-92},${hy - 50} Z`, '#fff', scr > 0.3 ? 0.35 : 0.12);
  // the Claude spark badge on the crown
  b += at({ x: 0, y: hy - 200 }, circle(0, 0, 50, { fill: CREAM, sw: 6 }) + claudeSpark(36));
  b += at({ y: -bounce }, '');
  s += at({ y: -bounce }, b);
  if (chain > 0) {
    const k = clamp(chain);
    let c = '';
    for (const [y0, y1, dl] of [[-470, -250, 0], [-250, -470, 0.15]]) {
      const n = 11;
      for (let i = 0; i < n * clamp(k * 1.3 - dl); i++) {
        const x = lerp(-200, 200, i / (n - 1)), y = lerp(y0, y1, i / (n - 1));
        c += i % 2 ? ellipse(x, y, 22, 12, { stroke: '#8d8a86', sw: 9, fill: 'none' }) + ellipse(x, y, 22, 12, { sw: 4, fill: 'none' })
                   : ellipse(x, y, 10, 20, { stroke: '#8d8a86', sw: 9, fill: 'none' }) + ellipse(x, y, 10, 20, { sw: 4, fill: 'none' });
      }
    }
    if (k > 0.8) c += at({ y: -360, s: ease.back(clamp((k - 0.8) / 0.2)) }, padlock());
    s += c;
  }
  return s;
}

// A heavy padlock. Origin = centre of the body. About 120 wide.
export function padlock({ color = '#e0b44c' } = {}) {
  return path('M-38,-30 L-38,-70 A38,38 0 0 1 38,-70 L38,-30', { sw: 18, stroke: '#8d8a86', fill: 'none' }) + path('M-38,-30 L-38,-70 A38,38 0 0 1 38,-70 L38,-30', { sw: 5, fill: 'none' }) +
    rect(-62, -34, 124, 100, { fill: color, r: 14 }) + rect(-62, -34, 124, 22, { fill: tone(color, 0.3), stroke: 'none', r: 10 }) +
    circle(0, 8, 13, { fill: INK, stroke: 'none' }) + rect(-5, 10, 10, 28, { fill: INK, stroke: 'none' });
}

// ---------------------------------------------------------------------------------------------------------
// The letter from Washington: letterhead with a round eagle seal and the department's name, a title, lines of text
// and a signature. Origin = centre. w x h. p 0..1 how much of the body is "written". stamp 0..1 a red stamp.
export function govLetter({ w = 560, h = 740, p = 1, stamp = 0, title = 'EXPORT CONTROLS', sign = 1, blank = false } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 6 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 });
  if (blank) return s + path(`M${-w / 2 + 40},${h / 2 - 50} L${w / 2 - 40},${h / 2 - 50}`, { sw: 3, stroke: 'rgba(0,0,0,0.08)' });
  const top = -h / 2;
  s += at({ x: 0, y: top + 86 }, govSeal(52));
  s += text('U.S. DEPARTMENT OF COMMERCE', 0, top + 178, { size: w * 0.058, font: 'print', fill: '#24305a', weight: 700, ls: 1 });
  s += line(-w / 2 + 40, top + 198, w / 2 - 40, top + 198, { sw: 4, stroke: '#24305a' });
  if (title) s += text(title, 0, top + 262, { size: w * 0.085, font: 'print', fill: INK, weight: 700, ls: 2 });
  const rows = 8;
  for (let i = 0; i < rows; i++) {
    const k = clamp(p * rows - i);
    if (k <= 0) break;
    const y = top + 318 + i * 40, len = (i === rows - 1 ? 0.55 : 0.92 - (i % 3) * 0.06) * (w - 100);
    s += line(-w / 2 + 50, y, -w / 2 + 50 + len * k, y, { sw: 6, stroke: '#b9b3a6' });
  }
  if (sign > 0) {
    const L = 360;
    s += path(`M${-w / 2 + 70},${h / 2 - 90} c20,-40 40,-40 34,0 c-4,30 24,-46 46,-24 c14,14 -6,30 14,18 c22,-14 34,-34 48,-10 c10,16 30,-20 52,-6`, { sw: 5, stroke: '#24305a', extra: `stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - clamp(sign))}"` });
    s += line(-w / 2 + 60, h / 2 - 66, -w / 2 + 320, h / 2 - 66, { sw: 3, stroke: '#b9b3a6' });
  }
  if (stamp > 0) s += at({ x: w * 0.2, y: h * 0.24, r: -12, s: lerp(1.6, 1, ease.out(clamp(stamp))), op: clamp(stamp * 2) }, rect(-150, -50, 300, 100, { stroke: C.red, sw: 9, fill: 'none', r: 10 }) + text('RESTRICTED', 0, 18, { size: 50, font: 'marker', fill: C.red }));
  return s;
}

// A round government seal: navy disc, gold ring, a simple eagle with spread wings. Origin = centre.
export function govSeal(r = 60) {
  const k = r / 60;
  let s = circle(0, 0, r, { fill: '#24305a', sw: 5 * k }) + circle(0, 0, r * 0.82, { stroke: '#e0b44c', sw: 4 * k, fill: 'none' });
  // eagle: body, head, two wings
  const e = path('M0,-22 C-10,-22 -12,-10 -8,0 L-14,26 L14,26 L8,0 C12,-10 10,-22 0,-22 Z', { fill: '#fbf8f0', stroke: 'none' }) +
    path('M-8,-4 C-24,-18 -38,-26 -46,-8 C-36,-10 -30,-2 -24,4 C-32,2 -38,8 -40,16 C-28,10 -18,10 -10,12 Z', { fill: '#fbf8f0', stroke: 'none' }) +
    path('M8,-4 C24,-18 38,-26 46,-8 C36,-10 30,-2 24,4 C32,2 38,8 40,16 C28,10 18,10 10,12 Z', { fill: '#fbf8f0', stroke: 'none' }) +
    circle(0, -26, 7, { fill: '#fbf8f0', stroke: 'none' }) + path('M4,-26 L12,-22 L4,-20 Z', { fill: '#e0b44c', stroke: 'none' });
  s += at({ s: k * 0.95 }, e);
  return s;
}

// An envelope (closed). Origin = centre. w x h. seal: the round seal on the flap.
export function envelope({ w = 420, h = 260, seal = true } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#f1e6cf', r: 8 });
  s += path(`M${-w / 2},${-h / 2} L0,${h * 0.08} L${w / 2},${-h / 2}`, { sw: 6, fill: '#e6d8bb' });
  s += path(`M${-w / 2},${h / 2} L${-w * 0.08},${0} M${w / 2},${h / 2} L${w * 0.08},${0}`, { sw: 4, stroke: 'rgba(0,0,0,0.25)' });
  if (seal) s += at({ y: h * 0.06 }, govSeal(38));
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// A big wall breaker: a metal box with a heavy lever. down 0..1 (0 = up, ON; 1 = down, OFF). Origin = box centre.
export function breakerSwitch({ down = 0, w = 300, h = 460 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 18 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#9aa3ad', r: 18 }) + rect(-w / 2 + 22, -h / 2 + 22, w - 44, h - 44, { fill: '#b8c0c8', r: 10, sw: 5 });
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += circle(x * (w / 2 - 14), y * (h / 2 - 14), 6, { fill: '#6f7882', sw: 3 });
  // ON / OFF lamps (lettering on the box itself)
  const on = down < 0.5;
  s += circle(0, -h / 2 + 62, 22, { fill: on ? '#7ad24a' : '#3f5a35', sw: 5 }) + circle(0, h / 2 - 62, 22, { fill: on ? '#5a2a2a' : '#ff4a3a', sw: 5 });
  if (on) s += `<circle cx="0" cy="${-h / 2 + 62}" r="44" fill="#9be36a" opacity="0.45" filter="url(#glow)"/>`;
  else s += `<circle cx="0" cy="${h / 2 - 62}" r="44" fill="#ff6a5a" opacity="0.5" filter="url(#glow)"/>`;
  // slot and lever
  s += rect(-18, -110, 36, 220, { fill: '#3a3942', r: 14, sw: 5 });
  const hy = lerp(-150, 150, ease.inOut(clamp(down)));
  s += line(0, 0, 0, hy, { sw: 30, stroke: INK }) + line(0, 0, 0, hy, { sw: 16, stroke: '#6f7882' });
  s += rect(-80, hy - 26, 160, 52, { fill: C.red, r: 22 }) + rect(-70, hy - 22, 140, 14, { fill: '#ef6a5c', stroke: 'none', r: 6 });
  s += circle(0, 0, 26, { fill: '#5b5a60', sw: 5 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// The Earth at night: a dark globe with simplified continents and city lights. dark 0..1 switches the lights off
// from east to west (a wave across the map); t for twinkle. Origin = centre, radius r.
const CONT = [
  // simplified continents on a unit disc (x right, y down), roughly the Atlantic-centred view
  'M-0.86,-0.42 C-0.78,-0.62 -0.52,-0.7 -0.34,-0.6 C-0.26,-0.5 -0.34,-0.36 -0.3,-0.26 C-0.36,-0.12 -0.48,-0.06 -0.54,0.04 C-0.6,-0.02 -0.7,-0.08 -0.76,-0.14 C-0.84,-0.22 -0.9,-0.3 -0.86,-0.42 Z',  // North America
  'M-0.5,0.1 C-0.4,0.06 -0.3,0.14 -0.24,0.26 C-0.2,0.4 -0.3,0.56 -0.38,0.72 C-0.44,0.6 -0.5,0.44 -0.52,0.3 C-0.56,0.2 -0.56,0.14 -0.5,0.1 Z',               // South America
  'M-0.1,-0.58 C0.04,-0.66 0.2,-0.6 0.26,-0.5 C0.2,-0.42 0.1,-0.4 0.02,-0.34 C-0.06,-0.36 -0.14,-0.42 -0.1,-0.58 Z',                                         // Europe
  'M-0.06,-0.28 C0.08,-0.32 0.24,-0.26 0.3,-0.12 C0.34,0.04 0.28,0.24 0.16,0.42 C0.08,0.5 0.02,0.36 0,0.2 C-0.04,0.08 -0.14,0.02 -0.16,-0.1 C-0.16,-0.2 -0.12,-0.26 -0.06,-0.28 Z', // Africa
  'M0.26,-0.62 C0.46,-0.7 0.74,-0.6 0.86,-0.42 C0.9,-0.28 0.8,-0.16 0.7,-0.08 C0.62,0.02 0.5,0.02 0.44,-0.08 C0.38,-0.16 0.3,-0.2 0.3,-0.3 C0.24,-0.4 0.22,-0.52 0.26,-0.62 Z',  // Asia
  'M0.58,0.32 C0.68,0.26 0.8,0.3 0.84,0.4 C0.82,0.5 0.72,0.54 0.62,0.5 C0.56,0.44 0.54,0.38 0.58,0.32 Z',                                                       // Australia
];
const CITIES = (() => { const pts = []; let i = 0;
  const boxes = [[-0.82, -0.5, -0.34, -0.04, 40], [-0.5, 0.1, -0.26, 0.6, 14], [-0.08, -0.6, 0.24, -0.36, 26], [-0.12, -0.24, 0.28, 0.36, 14], [0.28, -0.56, 0.84, -0.06, 40], [0.58, 0.32, 0.82, 0.48, 6]];
  for (const [x0, y0, x1, y1, n] of boxes) for (let k = 0; k < n; k++) { i++; pts.push([lerp(x0, x1, rnd(i * 3.1)), lerp(y0, y1, rnd(i * 7.7)), 0.4 + rnd(i * 1.9) * 0.8]); }
  return pts; })();
export function nightGlobe({ r = 360, dark = 0, t = 0, usOnly = 1 } = {}) {
  let s = `<circle cx="0" cy="0" r="${r * 1.12}" fill="#6fa8ff" opacity="0.16" filter="url(#glow)"/>`;
  s += circle(0, 0, r, { fill: '#1d2a4a', sw: 8 });
  const [cd, cid] = clipPathD(`M${-r},0 A${r},${r} 0 1 0 ${r},0 A${r},${r} 0 1 0 ${-r},0 Z`);
  let inner = '';
  for (const d of CONT) inner += path(d.replace(/(-?\d*\.\d+),(-?\d*\.\d+)/g, (_, x, y) => `${(+x * r).toFixed(1)},${(+y * r).toFixed(1)}`), { fill: '#2f4a3a', stroke: '#3f6a4a', sw: 4 });
  // lights: the wave of "off" runs from east (right) to west (left)
  for (const [x, y, sz] of CITIES) {
    const order = (1 - (x + 1) / 2);           // 0 at the east edge, 1 at the west edge
    const off = dark >= 1 ? 1 : clamp((dark * 1.25 - order * 0.25 - (1 - order) * 0) * 4 - order * 3.2);
    const lit = 1 - clamp(dark * 1.3 - (1 - (x + 1) / 2) * 0.3);
    const k = clamp(lit);
    if (k <= 0.02) { inner += circle(x * r, y * r, 3.5 * sz, { fill: '#3a4258', stroke: 'none' }); continue; }
    const tw = 0.8 + 0.2 * Math.sin(t * 5 + x * 40 + y * 30);
    inner += circle(x * r, y * r, 10 * sz, { fill: '#ffd36a', stroke: 'none', op: 0.25 * k * tw }) + circle(x * r, y * r, 4.5 * sz, { fill: '#fff1b8', stroke: 'none', op: k });
  }
  // the terminator shade and a rim light
  inner += flat(`M${r * 0.3},${-r} A${r},${r} 0 0 1 ${r * 0.3},${r} A${r * 0.9},${r} 0 0 0 ${r * 0.3},${-r} Z`, 'rgba(0,0,0,0.18)');
  s += `<defs>${cd}</defs>` + at({ clip: cid }, inner);
  s += path(`M${-r * 0.7},${-r * 0.55} A${r * 0.95},${r * 0.95} 0 0 1 ${-r * 0.1},${-r * 0.92}`, { sw: 8, stroke: '#9cc4ff', op: 0.5 });
  s += circle(0, 0, r, { sw: 8, fill: 'none' });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// A passport booklet. Origin = centre. color = cover colour. About 120 x 170.
export function passport({ color = '#7a2a34', w = 120, h = 168 } = {}) {
  return rect(-w / 2, -h / 2, w, h, { fill: color, r: 10, sw: 5 }) + circle(0, -h * 0.08, w * 0.2, { stroke: '#e0b44c', sw: 4, fill: 'none' }) +
    path(`M${-w * 0.1},${-h * 0.08} L${w * 0.1},${-h * 0.08} M0,${-h * 0.08 - w * 0.12} L0,${-h * 0.08 + w * 0.12}`, { stroke: '#e0b44c', sw: 3 }) +
    rect(-w * 0.3, h * 0.2, w * 0.6, 8, { fill: '#e0b44c', stroke: 'none', r: 3 });
}

// An employee badge on a lanyard. Origin = clip at the top of the card. color = the strap.
// denied 0..1 turns the card red with a cross; lanyard false when the badge is held up in the hand.
export function badge({ color = CLAY, w = 110, h = 144, denied = 0, lanyard = true } = {}) {
  let s = !lanyard ? '' : path(`M${-w * 0.3},${-70} L0,-8 L${w * 0.3},${-70}`, { stroke: color, sw: 8, fill: 'none' });
  s += rect(-w / 2, 0, w, h, { fill: '#fbf8f0', r: 12, sw: 6 }) + rect(-w / 2, 0, w, 30, { fill: color, stroke: 'none', r: 10 }) + rect(-w / 2, 0, w, h, { fill: 'none', r: 12, sw: 6 });
  s += rect(-16, -10, 32, 18, { fill: '#8d8a86', r: 4, sw: 3 });
  s += at({ x: 0, y: 84 }, anthropicMark(h * 0.36));
  if (denied > 0) s += rect(-w / 2, 0, w, h, { fill: '#e2463a', stroke: 'none', r: 12, op: 0.55 * denied }) +
    at({ x: 0, y: h * 0.56, s: denied }, path('M-34,-34 L34,34 M34,-34 L-34,34', { stroke: '#fff', sw: 16 }) + path('M-34,-34 L34,34 M34,-34 L-34,34', { stroke: '#c2261c', sw: 8 }));
  return s;
}

// A boom barrier that swings down. Origin = the post's foot. down 0..1 (0 = up). len = arm length to the right.
export function boomGate({ down = 0, len = 760 } = {}) {
  const a = lerp(-80, 0, ease.bounce ? ease.bounce(clamp(down)) : clamp(down));
  let arm = rect(0, -26, len, 52, { fill: '#fbf8f0', r: 22 });
  for (let x = 40; x < len - 40; x += 110) arm += path(`M${x},-24 L${x + 50},-24 L${x + 10},24 L${x - 40},24 Z`, { fill: C.red, stroke: 'none' });
  arm += rect(0, -26, len, 52, { fill: 'none', r: 22 }) + circle(len - 20, 0, 12, { fill: '#ff6a5a', sw: 4 });
  let s = ellipse(0, 6, 90, 14, { fill: C.shadow, stroke: 'none' });
  s += rect(-56, -330, 112, 330, { fill: '#e0b44c', r: 12 }) + rect(-56, -330, 112, 40, { fill: C.grey5, r: 10 });
  s += at({ x: 0, y: -270, r: a }, arm);
  s += circle(0, -270, 30, { fill: C.grey4, sw: 6 });
  return s;
}

// A laptop seen from the front-side. Origin = the base centre. screen: svg drawn inside a 300x190 screen (origin top-left).
export function laptop({ w = 340, screen = '', on = 1, lid = '#c7cbd2' } = {}) {
  const k = w / 340;
  let s = at({ s: k },
    path('M-185,0 L185,0 L165,-26 L-165,-26 Z', { fill: lid }),
    rect(-160, -246, 320, 220, { fill: '#2a2932', r: 14 }),
    rect(-150, -236, 300, 190, { fill: on ? '#f8f5ee' : '#121118', r: 6, sw: 4 }),
    on ? at({ x: -150, y: -236 }, screen) : flat('M-140,-226 L-60,-226 L-130,-60 L-140,-60 Z', '#fff', 0.06),
  );
  return s;
}

// The chat screen of the app: a header with the spark and a few message bubbles. Origin = top-left of a 300x190 screen.
// state: 'chat' | 'off' (grey "unavailable" bars) .
export function chatScreen({ state = 'chat', t = 0 } = {}) {
  let s = rect(0, 0, 300, 34, { fill: '#efe7d8', stroke: 'none' }) + at({ x: 24, y: 17 }, claudeSpark(11));
  s += rect(46, 12, 70, 10, { fill: '#c9bfae', stroke: 'none', r: 5 });
  if (state === 'off') {
    s += rect(0, 34, 300, 156, { fill: '#e9e5de', stroke: 'none' });
    s += circle(150, 104, 36, { stroke: '#b9b3a6', sw: 9, fill: 'none' }) + line(126, 128, 174, 80, { stroke: '#b9b3a6', sw: 9 });
    return s;
  }
  s += rect(150, 48, 132, 26, { fill: '#e4dccd', stroke: 'none', r: 12 });
  s += rect(16, 86, 210, 14, { fill: '#cfc6b6', stroke: 'none', r: 7 }) + rect(16, 108, 240, 14, { fill: '#cfc6b6', stroke: 'none', r: 7 }) + rect(16, 130, 150, 14, { fill: '#cfc6b6', stroke: 'none', r: 7 });
  if (Math.sin(t * 6) > 0) s += rect(172, 130, 8, 14, { fill: SPARK, stroke: 'none' });
  s += rect(14, 158, 272, 24, { fill: '#fff', stroke: '#d8d0c0', sw: 3, r: 12 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// The Commerce Department office in Washington: navy-blue walls with white wainscoting, a tall window onto the
// Washington Monument and the Capitol dome, a US flag on a pole, a framed seal, bookshelf, carpet.
export function commerceOffice({ t = 0, floorY = 1260, winX = 760, flagX = 190 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#3b4a6e', stroke: 'none' });
  for (let x = -280; x < W + 300; x += 120) s += rect(x, -300, 50, floorY + 300, { fill: 'rgba(255,255,255,0.035)', stroke: 'none' });
  // crown moulding
  s += rect(X0, 120, XW, 26, { fill: '#e9e4d8', sw: 5 });
  // window with the Monument and the dome
  const view = washingtonView(520, 640, t);
  s += at({ x: winX, y: 560 }, bigWindow(520, 640, { sky: '#bcd9ea', view, cols: 2, frame: '#f2eee4' }));
  s += rect(winX - 300, 560 + 320 + 10, 600, 26, { fill: '#f2eee4', r: 6 });
  // curtains
  for (const k of [-1, 1]) s += path(`M${winX + k * 270},180 C${winX + k * 330},420 ${winX + k * 300},700 ${winX + k * 340},${floorY - 40} L${winX + k * 400},${floorY - 40} C${winX + k * 380},700 ${winX + k * 400},420 ${winX + k * 380},180 Z`, { fill: '#9e2f35' });
  s += rect(winX - 430, 160, 860, 30, { fill: '#c8a24a', r: 12, sw: 5 });
  // framed seal on the wall
  s += at({ x: 260, y: 460 }, rect(-120, -120, 240, 240, { fill: '#c8a24a', r: 8 }) + rect(-100, -100, 200, 200, { fill: '#f2eee4', r: 4, sw: 4 }) + govSeal(76));
  // wainscoting
  s += rect(X0, floorY - 330, XW, 330, { fill: '#e9e4d8', stroke: 'none' }) + line(X0, floorY - 330, X0 + XW, floorY - 330, { sw: 6 });
  for (let x = -260; x < W + 300; x += 220) s += rect(x, floorY - 290, 170, 240, { stroke: 'rgba(0,0,0,0.18)', sw: 4, fill: 'none', r: 6 });
  // flag on a pole
  s += at({ x: flagX, y: floorY }, usFlagPole(t));
  // floor: blue carpet with a border
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#2c3a5e', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += ellipse(W / 2, floorY + 250, 600, 120, { fill: '#24305a', stroke: '#c8a24a', sw: 6 });
  return s;
}

function washingtonView(w, h, t) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#bcd9ea', stroke: 'none' });
  s += ellipse(-w * 0.25, -h * 0.28, 70, 26, { fill: '#fff', stroke: 'none', op: 0.8 }) + ellipse(w * 0.2 + wob(t, 0.1, 1) * 10, -h * 0.36, 90, 28, { fill: '#fff', stroke: 'none', op: 0.7 });
  // trees line
  s += rect(-w / 2, h * 0.22, w, h * 0.3, { fill: '#7fa66a', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += circle(-w / 2 + i * 70 + 20, h * 0.22, 40, { fill: '#6b9659', stroke: 'none' });
  // the Monument
  s += path(`M${-w * 0.12},${h * 0.26} L${-w * 0.09},${-h * 0.34} L${-w * 0.075},${-h * 0.4} L${-w * 0.06},${-h * 0.34} L${-w * 0.03},${h * 0.26} Z`, { fill: '#f4efe4', sw: 5 });
  // the Capitol dome
  const cx = w * 0.24, by = h * 0.2;
  s += rect(cx - 120, by - 40, 240, 60, { fill: '#f4efe4', sw: 5 });
  s += rect(cx - 64, by - 100, 128, 60, { fill: '#f4efe4', sw: 5 });
  for (let i = 0; i < 6; i++) s += line(cx - 52 + i * 21, by - 94, cx - 52 + i * 21, by - 46, { sw: 3, stroke: 'rgba(0,0,0,0.25)' });
  s += path(`M${cx - 70},${by - 100} A70,64 0 0 1 ${cx + 70},${by - 100} Z`, { fill: '#f4efe4', sw: 5 });
  s += rect(cx - 10, by - 186, 20, 30, { fill: '#f4efe4', sw: 4 });
  return s;
}

// A US flag on a gold-topped pole, waving gently. Origin = the pole's foot.
export function usFlagPole(t = 0, { pole = 760, w = 300, h = 190 } = {}) {
  let s = ellipse(0, 6, 60, 10, { fill: C.shadow, stroke: 'none' }) + rect(-40, -24, 80, 24, { fill: '#c8a24a', r: 6, sw: 5 });
  s += line(0, -20, 0, -pole, { sw: 12, stroke: '#8a6a3a' }) + line(0, -20, 0, -pole, { sw: 4, stroke: '#c8a24a' });
  s += circle(0, -pole - 18, 16, { fill: '#e0b44c', sw: 5 });
  const y0 = -pole + 20, wv = (x) => Math.sin(x / 70 - t * 3) * 12 * (x / w);
  const stripes = 7;
  let f = '';
  for (let i = 0; i < stripes; i++) {
    const a = y0 + i * h / stripes, b2 = a + h / stripes;
    const pts = [];
    for (let x = 0; x <= w; x += 30) pts.push(`${x},${a + wv(x)}`);
    for (let x = w; x >= 0; x -= 30) pts.push(`${x},${b2 + wv(x)}`);
    f += `<polygon points="${pts.join(' ')}" fill="${i % 2 ? '#fbf8f0' : '#c8323a'}"/>`;
  }
  const cpts = []; for (let x = 0; x <= w * 0.44; x += 22) cpts.push(`${x},${y0 + wv(x)}`); for (let x = w * 0.44; x >= 0; x -= 22) cpts.push(`${x},${y0 + h * 0.56 + wv(x)}`);
  f += `<polygon points="${cpts.join(' ')}" fill="#2c3a6e"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) f += circle(16 + c * 30, y0 + 20 + r * 32 + wv(16 + c * 30), 5, { fill: '#fff', stroke: 'none' });
  const opts = []; for (let x = 0; x <= w; x += 30) opts.push(`${x},${y0 + wv(x)}`); for (let x = w; x >= 0; x -= 30) opts.push(`${x},${y0 + h + wv(x)}`);
  f += `<polygon points="${opts.join(' ')}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  return s + f;
}

// ---------------------------------------------------------------------------------------------------------
// Anthropic's machine hall: warm walls with the logo sign, rows of server racks fading back, cable trays, lamps.
// lights 0..1 (1 = racks blinking, 0 = dark, emergency light only).
export function machineHall({ t = 0, floorY = 1300, lights = 1, logo = { x: 540, y: 300 } } = {}) {
  const L = clamp(lights);
  let s = rect(X0, -300, XW, floorY + 300, { fill: L > 0.5 ? '#e7d9c2' : '#6d6656', stroke: 'none' });
  s += rect(X0, -300, XW, floorY + 300, { fill: '#000', stroke: 'none', op: 0.45 * (1 - L) });
  // ceiling beams and hanging lamps
  for (let x = -200; x < W + 260; x += 260) s += rect(x, -300, 40, 420, { fill: 'rgba(0,0,0,0.06)', stroke: 'none' });
  s += rect(X0, 100, XW, 22, { fill: '#b49a78', sw: 5 });
  if (logo) s += at({ x: logo.x, y: logo.y }, rect(-250, -70, 500, 140, { fill: CREAM, r: 14 }) + rect(-238, -58, 476, 116, { stroke: CLAY, sw: 5, r: 10 }) + at({ x: 18 }, anthropicLogo(52)));
  // back row of racks (small)
  for (let i = 0; i < 9; i++) {
    const x = -160 + i * 160, y = floorY - 140;
    s += rect(x, y - 520, 130, 520, { fill: '#4a4954', sw: 5, r: 8 });
    for (let j = 0; j < 8; j++) {
      const lit = L > 0.3 && Math.sin(t * (2 + (i + j) % 3) + i * 3 + j) > 0;
      s += rect(x + 14, y - 500 + j * 62, 102, 40, { fill: '#5b5a66', stroke: 'none', r: 4 }) + circle(x + 30, y - 480 + j * 62, 6, { fill: lit ? '#ffcf7a' : '#3a3942', stroke: 'none' });
    }
  }
  s += rect(X0, floorY - 140, XW, 20, { fill: 'rgba(0,0,0,0.15)', stroke: 'none' });
  // floor tiles
  s += rect(X0, floorY - 120, XW, H - floorY + 420, { fill: L > 0.5 ? '#c9c3b6' : '#5c584f', stroke: 'none' }) + line(X0, floorY - 120, X0 + XW, floorY - 120, { sw: 7 });
  for (let i = 0; i < 12; i++) { const y = floorY - 80 + i * i * 10 + i * 30; s += line(X0, y, X0 + XW, y, { sw: 3, stroke: 'rgba(0,0,0,0.15)' }); }
  for (let i = -6; i < 14; i++) s += line(540 + i * 60, floorY - 120, 540 + i * 220, H + 200, { sw: 3, stroke: 'rgba(0,0,0,0.1)' });
  return s;
}

// A row of identical small user figures (heads and shoulders) seen from the back or front, for "who is who".
// Origin = centre of the row. n figures, gap px. tint: per-figure function (i) => colour of the jumper.
export function userRow({ n = 7, gap = 140, s = 1, tint = (i) => [C.blue, C.teal, C.orange, C.purple, C.green, C.red, C.yellow][i % 7], dim = 0 } = {}) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * gap;
    o += at({ x, s }, path('M-56,0 C-56,-70 -36,-96 0,-96 C36,-96 56,-70 56,0 Z', { fill: tint(i) }) + circle(0, -140, 44, { fill: '#9a9488' }));
  }
  return o + (dim ? rect(-n * gap, -260, n * gap * 2, 300, { fill: '#000', stroke: 'none', op: dim }) : '');
}
