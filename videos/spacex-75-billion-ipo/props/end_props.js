// Props for the end shots of "spacex-75-billion-ipo" (L8-L12: the record, the old record, day one, $2 trillion,
// the paper trillionaire, the fall). New sets: a hall of records, a measuring wall for two cash towers, the Nasdaq
// MarketSite studio, a summit sky, and a mountain of cash that flips into a mountain of share certificates.
// Every prop returns an SVG string around the local origin stated in its comment. No smoke anywhere.
import { W, H, C, INK, at, path, rect, circle, ellipse, line, poly, flat, text, clamp, lerp, rnd, wob, ease, rays, clipRect, clipPathD } from '../../../engine/core.js';
import { person, tone } from '../../../engine/character.js';
import { bill, coin, coinFlat, coinStack, MONEY } from '../../../engine/props/money.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { spacexLogo, nasdaqLogo, aramcoLogo } from './logos.js';
import { falcon9 } from './rocket.js';

export const X0 = -260, XW = W + 520;
const f1 = v => Math.round(v * 10) / 10;

// Draws svg in the head's own frame (head centre = 0,0, radius 96), following person()'s lean, bob and tilt,
// so a crown or a headcloth stays on the head. Place it inside the same at({x, y, s}) as the person.
export function onHead(p, svg) {
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  return `<g transform="translate(0 -88) rotate(${f1(lean)}) translate(0 ${f1(88 + bob * 0.4)})"><g transform="translate(0 ${f1(-288 + bob)}) rotate(${f1(tilt)}) translate(0 -84)">${svg}</g></g>`;
}

// ------------------------------------------------------------------------------------------------ shot 'ever'
// Hall of records: plum wall with gold stripes, a glowing arched alcove behind the podium (centre ax), a red
// curtain valance and a lighting truss at the top, a trophy shelf and a framed record chart on the right,
// panelled wainscot and a red carpet running to the podium. Full frame; floorY = floor line.
export function recordHall({ t = 0, floorY = 1180, ax = 470, glow = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#3d3558', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 96) s += rect(x, -300, 30, floorY + 300, { fill: 'rgba(255,230,160,0.05)', stroke: 'none' });
  // the alcove: a gold-framed arch with a deep inside and a soft glow when the record lands
  s += path(`M${ax - 300},${floorY} V560 A300,300 0 0 1 ${ax + 300},560 V${floorY} Z`, { fill: '#d9b25a' });
  s += path(`M${ax - 270},${floorY} V570 A270,270 0 0 1 ${ax + 270},570 V${floorY} Z`, { fill: '#2a2442', sw: 6 });
  if (glow > 0) s += rays(ax, 700, 60, 900, 18, '#ffe9a0', t * 0.4, 0.22 * glow) + circle(ax, 700, 230, { fill: '#ffe9a0', stroke: 'none', op: 0.16 * glow });
  // keystone and little stars on the arch
  s += path(`M${ax - 34},262 L${ax + 34},262 L${ax + 24},314 L${ax - 24},314 Z`, { fill: '#f2d27a', sw: 6 });
  for (const a of [-0.75, -0.4, 0.4, 0.75]) { const x = ax + Math.sin(a) * 285, y = 560 - Math.cos(a) * 285; s += at({ x, y }, sparkle(14, { fill: '#fff4c8', sw: 3 })); }
  // left: a gold pilaster with fluting
  s += rect(40, 300, 90, floorY - 300, { fill: '#cfa955' }) + rect(26, 280, 118, 40, { fill: '#e2c070', r: 4 }) + rect(26, floorY - 60, 118, 60, { fill: '#e2c070', r: 4 });
  for (const x of [62, 85, 108]) s += line(x, 340, x, floorY - 80, { sw: 4, op: 0.35 });
  // right: a framed record chart (bars climbing, no words) and a shelf of small old trophies
  s += rect(830, 380, 180, 230, { fill: '#d9b25a', r: 6 }) + rect(848, 398, 144, 194, { fill: '#f4ecd8', sw: 5 });
  for (let i = 0; i < 4; i++) s += rect(862 + i * 32, 572 - (30 + i * 34), 22, 30 + i * 34, { fill: [C.grey3, C.grey3, C.grey3, C.yellow][i], sw: 4 });
  s += line(860, 574, 980, 574, { sw: 4 });
  s += rect(810, 700, 220, 22, { fill: '#8a5a3a', r: 4 }) + path('M830,722 l20,26 M1010,722 l-20,26', { sw: 6 });
  for (const [x, k, col] of [[850, 0.55, '#c9cdd4'], [920, 0.7, '#d39a55'], [990, 0.5, '#c9cdd4']]) s += at({ x, y: 700, s: k }, miniCup(col));
  // wainscot
  s += rect(X0, floorY - 250, XW, 250, { fill: '#2b2540', stroke: 'none' }) + line(X0, floorY - 250, X0 + XW, floorY - 250, { sw: 6, stroke: '#d9b25a' });
  for (let x = -220; x < W + 200; x += 210) s += rect(x, floorY - 220, 170, 180, { sw: 4, stroke: 'rgba(217,178,90,0.45)', r: 6 });
  // velvet valance across the top with gold fringe, and the lighting truss
  for (let x = -260; x < W + 260; x += 270) {
    s += path(`M${x},-40 L${x + 270},-40 L${x + 270},40 C${x + 210},170 ${x + 60},170 ${x},40 Z`, { fill: '#a8322b' });
    s += path(`M${x + 20},70 C${x + 80},150 ${x + 190},150 ${x + 250},70`, { stroke: '#7d2620', sw: 5 });
    s += path(`M${x},40 C${x + 60},170 ${x + 210},170 ${x + 270},40`, { stroke: '#e8c46a', sw: 8, dash: '2 12' });
  }
  s += rect(X0, 196, XW, 26, { fill: C.grey5, sw: 6 });
  for (let x = -240; x < W + 260; x += 52) s += line(x, 200, x + 26, 218, { sw: 3, stroke: C.grey3 });
  // the floor: dark boards with a red carpet runner to the podium
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#6e4434', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let i = 1; i < 6; i++) { const y = floorY + i * i * 22; s += line(X0, y, X0 + XW, y, { sw: 4, op: 0.22 }); }
  s += poly([[ax - 190, floorY], [ax + 190, floorY], [ax + 380, H + 100], [ax - 380, H + 100]], { fill: '#b8342c' });
  s += path(`M${ax - 160},${floorY + 4} L${ax - 330},${H + 100} M${ax + 160},${floorY + 4} L${ax + 330},${H + 100}`, { sw: 6, stroke: '#e8c46a' });
  return s;
}
// small trophy cup for shelves. Origin = bottom centre (about 120 tall).
function miniCup(col) {
  return rect(-36, -24, 72, 24, { fill: '#5a311d', sw: 5 }) + path('M-10,-24 L-6,-52 L6,-52 L10,-24 Z', { fill: col, sw: 5 }) +
    path('M-38,-118 L38,-118 C38,-80 22,-56 0,-54 C-22,-56 -38,-80 -38,-118 Z', { fill: col, sw: 5 }) + path('M-36,-106 C-62,-104 -58,-70 -24,-70 M36,-106 C62,-104 58,-70 24,-70', { sw: 6 });
}

// Spot lamps on the truss: lamp at (lx, 222) aiming at (tx, ty). Beam drawn after the subject (it tints it).
export function aimedLamp(lx, tx, ty, { on = 1, beam = true, ly = 236 } = {}) {
  const dx = tx - lx, dy = ty - (ly + 70), ang = -Math.atan2(dx, dy) * 180 / Math.PI, len = Math.hypot(dx, dy);
  let s = '';
  if (beam && on > 0) s += at({ x: lx, y: ly, r: ang }, at({ y: 70 }, poly([[-40, 0], [40, 0], [170, len], [-170, len]], { fill: '#fff2b0', stroke: 'none', op: 0.2 * on }) + ellipse(0, len, 170, 34, { fill: '#fff2b0', stroke: 'none', op: 0.24 * on })));
  s += at({ x: lx, y: ly, r: ang }, path('M-34,-20 L34,-20 L44,70 L-44,70 Z', { fill: C.grey5 }) + rect(-14, -32, 28, 16, { fill: C.grey4, sw: 5 }) + ellipse(0, 70, 44, 12, { fill: on > 0.3 ? '#fff4c2' : C.grey3, sw: 6 }));
  s += circle(lx, ly, 10, { fill: C.grey3, sw: 5 });
  return s;
}

// Three-step winners' podium. Origin = floor under the middle of step 1. Steps 2 (left) and 3 (right).
export const POD = { w: 250, h1: 300, h2: 196, h3: 128 };
export function podium3({ color = '#f1e7d0', trim = '#d9b25a' } = {}) {
  const { w, h1, h2, h3 } = POD;
  const step = (x, h, num, size) => rect(x - w / 2, -h, w, h, { fill: color }) +
    flat(`M${x + w / 2 - 46},${-h + 34} H${x + w / 2 - 4} V-4 H${x + w / 2 - 46} Z`, 'rgba(0,0,0,0.1)') +
    rect(x - w / 2, -h, w, 34, { fill: '#fbf6e8', sw: 6 }) + line(x - w / 2 + 12, -h + 48, x + w / 2 - 12, -h + 48, { stroke: trim, sw: 6 }) +
    text(num, x, -h / 2 + 34 + size * 0.36, { size, font: 'Fredoka', weight: 700, fill: trim, outline: INK, ow: 9 });
  let s = ellipse(0, 6, w * 1.9, 26, { fill: C.shadow, stroke: 'none' });
  s += step(-w, h2, '2', 100) + step(w, h3, '3', 84) + step(0, h1, '1', 130);
  return s;
}

// A trophy cup with a company's logo engraved on the bowl. Origin = bottom centre; h = total height.
// logo 'spacex' | 'aramco' | ''; metal 'gold' | 'silver' | 'bronze'; shine 0..1 adds a glint.
export function trophy({ h = 340, logo = 'spacex', metal = 'gold', shine = 0 } = {}) {
  const M = { gold: ['#f2c23c', '#c48a1c', '#ffe48a'], silver: ['#d5d8de', '#9aa0aa', '#f4f6f8'], bronze: ['#d39a55', '#9c6430', '#f0c48e'] }[metal];
  const k = h / 340;
  let s = ellipse(0, 4, 150 * k, 16 * k, { fill: C.shadow, stroke: 'none' });
  s += rect(-110 * k, -64 * k, 220 * k, 64 * k, { fill: '#5a311d', r: 6 }) + rect(-82 * k, -52 * k, 164 * k, 38 * k, { fill: M[0], sw: 4, r: 4 });
  s += line(-60 * k, -40 * k, 60 * k, -40 * k, { sw: 3, op: 0.35 }) + line(-60 * k, -28 * k, 30 * k, -28 * k, { sw: 3, op: 0.35 });
  s += path(`M${-72 * k},${-64 * k} L${72 * k},${-64 * k} L${46 * k},${-92 * k} L${-46 * k},${-92 * k} Z`, { fill: M[1] });
  s += path(`M${-20 * k},${-92 * k} C${-14 * k},${-126 * k} ${-12 * k},${-146 * k} ${-30 * k},${-172 * k} L${30 * k},${-172 * k} C${12 * k},${-146 * k} ${14 * k},${-126 * k} ${20 * k},${-92 * k} Z`, { fill: M[0] });
  s += ellipse(0, -132 * k, 30 * k, 11 * k, { fill: M[1] });
  // handles (behind the bowl): an ink loop with the metal inside
  for (const d of [-1, 1]) {
    const hd = `M${d * 100 * k},${-300 * k} C${d * 178 * k},${-300 * k} ${d * 172 * k},${-196 * k} ${d * 62 * k},${-192 * k}`;
    s += path(hd, { sw: 30 * k }) + path(hd, { stroke: M[0], sw: 15 * k });
  }
  // bowl
  s += path(`M${-118 * k},${-322 * k} L${118 * k},${-322 * k} C${118 * k},${-232 * k} ${72 * k},${-176 * k} 0,${-170 * k} C${-72 * k},${-176 * k} ${-118 * k},${-232 * k} ${-118 * k},${-322 * k} Z`, { fill: M[0] });
  s += flat(`M${40 * k},${-316 * k} L${108 * k},${-316 * k} C${104 * k},${-240 * k} ${70 * k},${-186 * k} ${20 * k},${-176 * k} C${60 * k},${-210 * k} ${60 * k},${-270 * k} ${40 * k},${-316 * k} Z`, 'rgba(0,0,0,0.12)');
  s += path(`M${-92 * k},${-300 * k} C${-92 * k},${-260 * k} ${-78 * k},${-228 * k} ${-56 * k},${-206 * k}`, { stroke: M[2], sw: 10 * k });
  s += ellipse(0, -322 * k, 118 * k, 20 * k, { fill: M[1], sw: 6 }) + ellipse(0, -318 * k, 96 * k, 11 * k, { fill: tone(M[1], -0.25), stroke: 'none' });
  // the logo engraved on the bowl
  if (logo === 'spacex') s += at({ x: -6 * k, y: -262 * k }, spacexLogo(19 * k, { color: INK }));
  if (logo === 'aramco') s += at({ x: 10 * k, y: -262 * k }, aramcoLogo(25 * k, { color: '#24436b' }));
  if (shine > 0) s += at({ x: -70 * k, y: -290 * k, s: shine, r: shine * 45 }, sparkle(26 * k));
  return s;
}

// ------------------------------------------------------------------------------------------------ shot 'aramco'
// The measuring wall: a cream lobby wall ruled like a height chart (a line every `unit` px from the floor), a
// ruler strip at the left, marble columns at both ends, a cornice at the top and a chequered marble floor.
export function heightWall({ floorY = 1180, unit = 94, base = 1146 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#ece3cd', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 140) s += rect(x, -300, 60, floorY + 300, { fill: 'rgba(0,0,0,0.025)', stroke: 'none' });
  // chart lines from the top of the pallets up (honest scale for the cash towers)
  for (let i = 1; base - i * unit > 120; i++) {
    const y = base - i * unit;
    s += line(X0, y, X0 + XW, y, { sw: i % 5 === 0 ? 6 : 4, stroke: '#b9ae96', op: i % 5 === 0 ? 0.9 : 0.7 });
    for (let j = 1; j < 4; j++) s += line(150, y + (unit * j) / 4, 182, y + (unit * j) / 4, { sw: 3, stroke: '#b9ae96' });
  }
  // the ruler strip
  s += rect(120, 0, 70, floorY, { fill: '#f6efdd', sw: 6 });
  for (let i = 0; base - i * unit > 40; i++) { const y = base - i * unit; s += line(120, y, 176, y, { sw: 6 }); for (let j = 1; j < 4; j++) s += line(120, y - (unit * j) / 4, j === 2 ? 158 : 145, y - (unit * j) / 4, { sw: 4 }); }
  // cornice
  s += rect(X0, -300, XW, 420, { fill: '#d8ccb0', stroke: 'none' }) + line(X0, 120, X0 + XW, 120, { sw: 7 }) + rect(X0, 120, XW, 26, { fill: '#c9bb9b', sw: 5 });
  for (let x = -240; x < W + 260; x += 60) s += rect(x, 74, 30, 34, { fill: '#e6dcc2', sw: 4 });
  // columns at both ends (in front of the wall)
  for (const cx of [20, 1060]) {
    s += rect(cx - 70, 146, 140, floorY - 146, { fill: '#f1ead9' }) + rect(cx - 92, 146, 184, 46, { fill: '#e2d7bf', r: 4 }) + rect(cx - 92, floorY - 54, 184, 54, { fill: '#e2d7bf', r: 4 });
    for (const dx of [-42, -14, 14, 42]) s += line(cx + dx, 214, cx + dx, floorY - 74, { sw: 4, op: 0.3 });
    s += flat(`M${cx + 30},192 H${cx + 66} V${floorY - 54} H${cx + 30} Z`, 'rgba(0,0,0,0.08)');
  }
  // marble floor
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#d9d0bd', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let i = 0; i < 7; i++) { const y = floorY + 30 + i * i * 18; s += line(X0, y, X0 + XW, y, { sw: 4, op: 0.2 }); }
  for (let x = -600; x < W + 700; x += 160) s += line(540 + (x - 540) * 0.35, floorY, x, H + 100, { sw: 4, op: 0.18 });
  return s;
}

// Oil barrel in Aramco blue with a green band. Origin = bottom centre.
export function oilBarrel({ w = 96, h = 120 } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#2468a8', r: 8 });
  s += rect(-w / 2, -h * 0.58, w, h * 0.16, { fill: '#5aa832', stroke: 'none' }) + line(-w / 2, -h * 0.58, w / 2, -h * 0.58, { sw: 4 }) + line(-w / 2, -h * 0.42, w / 2, -h * 0.42, { sw: 4 });
  s += line(-w / 2, -h * 0.82, w / 2, -h * 0.82, { sw: 4 }) + line(-w / 2, -h * 0.18, w / 2, -h * 0.18, { sw: 4 });
  s += flat(`M${w * 0.18},${-h + 6} H${w / 2 - 6} V-6 H${w * 0.18} Z`, 'rgba(0,0,0,0.15)') + line(-w / 2 + 14, -h + 16, -w / 2 + 14, -16, { stroke: 'rgba(255,255,255,0.4)', sw: 6 });
  s += ellipse(0, -h, w / 2, 10, { fill: '#2f78b8', sw: 5 }) + circle(w * 0.2, -h, 6, { fill: INK, stroke: 'none' });
  return s;
}
// A small oil derrick (lattice tower). Origin = bottom centre.
export function derrick({ h = 170, w = 90 } = {}) {
  let s = path(`M${-w / 2},0 L-8,${-h} L8,${-h} L${w / 2},0`, { sw: 8, fill: 'none' });
  for (let i = 1; i < 5; i++) { const y = -h * i / 5, hw = lerp(w / 2, 8, i / 5), hw2 = lerp(w / 2, 8, (i - 1) / 5); s += line(-hw, y, hw, y, { sw: 4 }) + line(-hw2, y + h / 5, hw, y, { sw: 3 }) + line(hw2, y + h / 5, -hw, y, { sw: 3 }); }
  s += rect(-16, -h - 16, 32, 18, { fill: C.grey4, sw: 5 });
  return s;
}

// A brick of banknotes seen from the front (one cell of a cash tower). Origin = top-left. w x bh.
function brick(x, y, w, bh, col) {
  return rect(x, y, w, bh, { fill: col, sw: 5, r: 3 }) + line(x + 6, y + bh * 0.35, x + w - 6, y + bh * 0.35, { sw: 2.5, stroke: MONEY.billDark, op: 0.55 }) +
    line(x + 6, y + bh * 0.68, x + w - 6, y + bh * 0.68, { sw: 2.5, stroke: MONEY.billDark, op: 0.55 }) + rect(x + w / 2 - 12, y - 1, 24, bh + 2, { fill: '#fbf8f0', sw: 3.5 });
}
// A tower of cash bricks on a pallet. Origin = floor under its middle. cash = height of the cash in px (the value
// times the wall's unit), w = width. The pallet (34 px) sits below the cash so the cash heights compare honestly.
// top: svg drawn on the top of the cash (origin = top centre). plate: svg drawn on a plaque on the front (origin =
// plaque centre); plateY = plaque height above the pallet.
export function cashTower({ cash = 300, w = 240, top = '', plate = '', plateY = 120, seed = 1 } = {}) {
  let s = ellipse(0, 4, w * 0.7, 18, { fill: C.shadow, stroke: 'none' });
  s += rect(-w / 2 - 14, -34, w + 28, 34, { fill: '#b07a4e', sw: 6 }) + rect(-w / 2 - 4, -26, 30, 26, { fill: '#5c3a26', stroke: 'none' }) + rect(-15, -26, 30, 26, { fill: '#5c3a26', stroke: 'none' }) + rect(w / 2 - 26, -26, 30, 26, { fill: '#5c3a26', stroke: 'none' });
  s += line(-w / 2 - 14, -17, w / 2 + 14, -17, { sw: 3, op: 0.35 });
  if (cash > 2) {
    const bh = 34, [defs, id] = clipRect(-w / 2, -34 - cash, w, cash);
    let b = '';
    const cols = [MONEY.bill, MONEY.bill2, MONEY.bill3];
    for (let r = 0, y = -34 - bh; y > -34 - cash - bh; r++, y -= bh) {
      const off = r % 2 ? -w / 4 : 0;
      for (let x = -w / 2 + off - w / 2; x < w / 2; x += w / 2) b += brick(x, y, w / 2, bh, cols[Math.floor(rnd(seed * 7 + r * 3 + x) * 3)]);
    }
    s += defs + at({ clip: id }, b + flat(`M${w * 0.2},${-34 - cash} H${w / 2} V-34 H${w * 0.2} Z`, 'rgba(0,0,0,0.1)'));
    s += rect(-w / 2, -34 - cash, w, cash, { sw: 7 });
  }
  if (plate && cash > plateY + 50) s += at({ y: -34 - plateY }, rect(-126, -40, 252, 80, { fill: '#fbf8f0', sw: 6, r: 10 }) + plate);
  if (top) s += at({ y: -34 - cash }, top);
  return s;
}

// A red "record" tape stretched across the wall from x0 to x1 at y; snap (0..1) breaks it at bx and lets the
// two ends hang down. p (0..1) draws it from the left.
export function recordTape(x0, x1, y, { p = 1, snap = 0, bx = 700 } = {}) {
  if (p <= 0) return '';
  const xe = lerp(x0, x1, p);
  let s = '';
  const seg = (a, b, droop) => path(`M${a},${y} Q${(a + b) / 2},${y + droop} ${b},${y}`, { stroke: INK, sw: 16 }) + path(`M${a},${y} Q${(a + b) / 2},${y + droop} ${b},${y}`, { stroke: C.red, sw: 8, dash: '22 10' });
  if (snap <= 0) s += seg(x0, xe, 6);
  else {
    const k = ease.out(clamp(snap));
    const hang = (a, ex, ey) => path(`M${a},${y} Q${lerp((a + bx) / 2, a, k * 0.6)},${y + 30 * k} ${ex},${ey}`, { stroke: INK, sw: 16 }) + path(`M${a},${y} Q${lerp((a + bx) / 2, a, k * 0.6)},${y + 30 * k} ${ex},${ey}`, { stroke: C.red, sw: 8, dash: '22 10' });
    s += hang(x0, lerp(bx - 30, x0 + 30, k), y + 190 * k);
    if (x1 > bx + 40) s += hang(x1, lerp(bx + 30, x1 - 30, k), y + 150 * k) + circle(x1, y, 12, { fill: C.red, sw: 5 });
  }
  // the pin at the left end
  s += circle(x0, y, 12, { fill: C.red, sw: 5 });
  return s;
}

// A generic Gulf executive: white thobe (long robe), white ghutra headcloth held by a black agal. Unnamed.
export const GULF_EXEC = { skin: C.skin3, hair: 'bald', hairColor: '#2a2420', beard: true, outfit: { type: 'shirt', color: '#f7f4ec' } };
export function ghutra({ color = '#fbf8f0' } = {}) {
  let s = path('M-100,34 C-118,-62 -64,-126 0,-126 C64,-126 118,-62 100,34 L124,150 L62,140 L80,36 C82,-22 48,-60 0,-60 C-48,-60 -82,-22 -80,36 L-62,140 L-124,150 Z', { fill: color, sw: 6 });
  s += path('M-98,44 L-112,138 M-86,60 L-82,136 M98,44 L112,138 M86,60 L82,136', { sw: 4, op: 0.28 });
  s += flat('M60,-100 C96,-70 104,-20 100,34 L80,36 C82,-16 70,-46 48,-62 Z', 'rgba(0,0,0,0.08)');
  // agal: two black cords round the crown (front half bold, back half thinner)
  s += path('M-96,-82 Q0,-124 96,-82', { sw: 9 }) + path('M-98,-72 Q0,-36 98,-72', { sw: 14 }) + path('M-98,-90 Q0,-56 98,-90', { sw: 14 });
  return s;
}
// the whole figure; p = person() pose (keep lean 0: the robe does not follow a lean). Origin = feet.
export function gulfExec(p = {}) {
  let s = ellipse(0, 4, 100, 15, { fill: C.shadow, stroke: 'none' });
  s += ellipse(-32, -6, 28, 10, { fill: '#7a4a2c', sw: 5 }) + ellipse(32, -6, 28, 10, { fill: '#7a4a2c', sw: 5 });
  s += path('M-80,-150 L-98,-14 C-40,-6 40,-6 98,-14 L80,-150 Z', { fill: '#f7f4ec' });
  s += path('M-34,-110 L-44,-22 M10,-110 L12,-18 M50,-110 L62,-22', { sw: 4, op: 0.22 }) + flat('M40,-150 L80,-150 L98,-14 L52,-10 Z', 'rgba(0,0,0,0.08)');
  s += person(GULF_EXEC, { ...p, legs: false, shadow: false });
  s += onHead(p, ghutra());
  return s;
}

// ------------------------------------------------------------------------------------------------ shot 'dayone'
// The Nasdaq MarketSite studio: a wall of blue video panels with live mini charts, a white header band with the
// Nasdaq logo, an LED ticker strip, a big central screen (content drawn by the scene, screen centred on (540, 650),
// 820 x 460) and a long trading desk in front (top at deskY).
export const MS = { cx: 540, cy: 660, w: 820, h: 440 };
export function marketSite({ t = 0, deskY = 1190, red = 0 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#0f1d3a', stroke: 'none' });
  // panel wall
  for (let r = 0; r < 9; r++) for (let c = -2; c < 9; c++) {
    const x = -40 + c * 150, y = 120 + r * 130, k = rnd(r * 13 + c * 7);
    s += rect(x, y, 140, 120, { fill: k < 0.3 ? '#173c70' : '#14305c', sw: 4, stroke: '#0a1428' });
    const ph = t * 1.4 + k * 6;
    if (k < 0.45) { let d = `M${x + 14},${y + 90}`; for (let i = 1; i <= 6; i++) d += ` L${x + 14 + i * 19},${y + 90 - 50 * clamp(0.3 + 0.5 * rnd(r * 31 + c * 11 + i) + 0.1 * Math.sin(ph + i))}`; s += path(d, { stroke: '#6fe08a', sw: 4, op: 0.75 }); }
    else if (k < 0.7) for (let i = 0; i < 4; i++) s += rect(x + 20 + i * 28, y + 96 - (20 + 50 * rnd(r * 5 + c * 3 + i)), 18, 20 + 50 * rnd(r * 5 + c * 3 + i), { fill: '#4fa8e8', stroke: 'none', op: 0.7 });
    else s += circle(x + 70, y + 60, 30, { stroke: '#4fa8e8', sw: 6, op: 0.55 }) + path(`M${x + 70},${y + 60} L${x + 70 + 30 * Math.cos(ph)},${y + 60 + 30 * Math.sin(ph)}`, { stroke: '#6fe08a', sw: 5, op: 0.8 });
  }
  if (red > 0) s += rect(X0, -300, XW, H + 600, { fill: '#ff3b30', stroke: 'none', op: 0.1 * red });
  // header band with the Nasdaq logo, on a curve like the MarketSite tower
  s += path(`M${X0},250 Q540,214 ${X0 + XW},250 L${X0 + XW},380 Q540,344 ${X0},380 Z`, { fill: '#f6f3ec' });
  s += path(`M${X0},380 Q540,344 ${X0 + XW},380`, { stroke: '#0996c7', sw: 10 });
  s += at({ x: 560, y: 312 }, nasdaqLogo(56, { color: '#1c1b22' }));
  // ticker strip under the band: up arrows scrolling (no words)
  s += rect(X0, 396, XW, 44, { fill: '#08101f', sw: 5 });
  const off = (t * 220) % 180;
  for (let i = -2; i < 9; i++) { const x = i * 180 - off; s += path(`M${x},430 l14,-24 l14,24 Z`, { fill: '#6fe08a', stroke: 'none' }) + rect(x + 36, 410, 70, 8, { fill: '#6fe08a', stroke: 'none', op: 0.7, r: 3 }) + rect(x + 36, 424, 46, 8, { fill: '#6fe08a', stroke: 'none', op: 0.5, r: 3 }); }
  // the big screen's bezel
  const { cx, cy, w, h } = MS;
  s += rect(cx - w / 2 - 26, cy - h / 2 - 26, w + 52, h + 52, { fill: '#2a2f3d', r: 14 }) + rect(cx - w / 2, cy - h / 2, w, h, { fill: '#08101f', sw: 5 });
  return s;
}
// the desk in front of the traders (drawn after them). Origin-free; top at deskY.
export function tradeDesk({ deskY = 1190, t = 0 } = {}) {
  let s = rect(X0, deskY, XW, 40, { fill: '#3a4258', sw: 6 }) + rect(X0, deskY + 40, XW, H, { fill: '#232a3c', stroke: 'none' }) + line(X0, deskY + 40, X0 + XW, deskY + 40, { sw: 6 });
  s += rect(X0, deskY + 60, XW, 14, { fill: '#0996c7', stroke: 'none', op: 0.7 });
  for (let x = -200; x < W + 200; x += 260) s += rect(x, deskY + 110, 200, 300, { sw: 5, stroke: '#3a4258', r: 8 });
  return s;
}
// price chart for the big screen in screen-centred coordinates (MS.w x MS.h). vals in price ($); p = how much of
// the series is drawn (0..1, fractional); lo/hi = price range; base = a dashed reference price with its label.
export function priceChart(vals, { w = MS.w, h = MS.h, p = 1, lo = 125, hi = 172, base = 135, baseLabel = '$135', title = 'SPCX', color = '#5fd35a', glow = 1 } = {}) {
  const L = -w / 2 + 120, R = w / 2 - 60, T = -h / 2 + 90, B = h / 2 - 40;
  const X = i => lerp(L, R, i / (vals.length - 1)), Y = v => lerp(B, T, (v - lo) / (hi - lo));
  let s = '';
  for (let i = 0; i < 4; i++) s += line(L, lerp(B, T, i / 3), R, lerp(B, T, i / 3), { stroke: 'rgba(255,255,255,0.08)', sw: 3 });
  s += text(title, -w / 2 + 40, -h / 2 + 66, { size: 58, font: 'marker', fill: '#fbf8f0', anchor: 'start' });
  s += at({ x: w / 2 - 150, y: -h / 2 + 46 }, spacexLogo(17, { color: '#fbf8f0' }));
  if (base) { s += line(L, Y(base), R, Y(base), { stroke: '#fbf8f0', sw: 4, dash: '14 12', op: 0.6 }); if (baseLabel) s += text(baseLabel, L - 12, Y(base) + 14, { size: 40, font: 'print', fill: '#fbf8f0', anchor: 'end', op: 0.85 }); }
  const n = vals.length - 1, up = clamp(p) * n, i0 = Math.floor(up), fr = up - i0;
  const P = [];
  for (let i = 0; i <= i0; i++) P.push([X(i), Y(vals[i])]);
  if (i0 < n && fr > 0) P.push([lerp(X(i0), X(i0 + 1), fr), Y(lerp(vals[i0], vals[i0 + 1], fr))]);
  if (P.length >= 2) {
    const d = P.map((q, i) => (i ? 'L' : 'M') + f1(q[0]) + ',' + f1(q[1])).join(' ');
    s += path(d, { stroke: color, sw: 22, op: 0.18 * glow }) + path(d, { stroke: color, sw: 10 });
  }
  const hd = P[P.length - 1];
  if (hd) s += circle(hd[0], hd[1], 20, { fill: color, stroke: 'none', op: 0.3 }) + circle(hd[0], hd[1], 9, { fill: '#fff', stroke: 'none' });
  return s;
}
export function chartHead(vals, p, { w = MS.w, h = MS.h, lo = 125, hi = 172 } = {}) {
  const L = -w / 2 + 120, R = w / 2 - 60, T = -h / 2 + 90, B = h / 2 - 40, n = vals.length - 1, up = clamp(p) * n, i0 = Math.min(n - 1, Math.floor(up)), fr = up - i0;
  return [lerp(L, R, (i0 + fr) / n), lerp(B, T, (lerp(vals[i0], vals[i0 + 1], fr) - lo) / (hi - lo))];
}

// a sheet of paper tossed in the air. Origin = centre.
export function tossedSheet(r = 0, flip = 1) {
  return at({ r, sx: Math.abs(flip) < 0.1 ? 0.1 : flip }, rect(-36, -46, 72, 92, { fill: '#fbf8f0', sw: 5, r: 3 }) + line(-22, -26, 22, -26, { sw: 3, op: 0.4 }) + line(-22, -10, 22, -10, { sw: 3, op: 0.4 }) + line(-22, 6, 12, 6, { sw: 3, op: 0.4 }));
}

// ------------------------------------------------------------------------------------------------ shot 'worth'
// Gold coins falling through the frame from t = 0 (seconds since the shower started). Origin = frame top-left.
export function coinShower(t, { n = 34, w = 1180, h = 1500, seed = 4, speed = 900, x0 = -50 } = {}) {
  if (t <= 0) return '';
  let s = '';
  for (let i = 0; i < n; i++) {
    const delay = rnd(seed + i * 2.3) * 0.9, tt = t - delay;
    if (tt <= 0) continue;
    const v = speed * (0.75 + 0.5 * rnd(seed + i * 4.1));
    const y = -80 + tt * v + 220 * tt * tt;
    if (y > h + 100) continue;
    const x = x0 + rnd(seed + i * 7.7) * w + Math.sin(tt * 3 + i) * 24;
    s += at({ x, y, r: (rnd(i) - 0.5) * 40 }, coin({ r: 26 + 12 * rnd(i * 3.3), spin: Math.cos(tt * (5 + rnd(i * 9) * 5) + i) }));
  }
  return s;
}

// ------------------------------------------------------------------------------------------------ shots 'trillionaire' / 'fell'
// Summit sky: soft blue with drawn clouds, a few distant peaks; gold rays (0..1) behind the summit at (rx, ry).
// grey (0..1) cools it towards an overcast blue-grey.
export function summitSky({ t = 0, gold = 0, rx = 540, ry = 700, grey = 0 } = {}) {
  const sky = grey > 0 ? mix('#9fd0ea', '#9aa7b8', grey) : '#9fd0ea';
  let s = rect(X0, -300, XW, H + 600, { fill: sky, stroke: 'none' });
  s += rect(X0, -300, XW, 560, { fill: grey > 0 ? mix('#86c2e2', '#8794a8', grey) : '#86c2e2', stroke: 'none' });
  if (gold > 0) s += rays(rx, ry, 120, 1500, 20, '#fff1b8', t * 0.25, 0.42 * gold) + circle(rx, ry, 260, { fill: '#fff3c4', stroke: 'none', op: 0.4 * gold });
  for (const [x, y, k, sp] of [[150, 380, 1, 0.1], [900, 300, 0.85, 0.07], [780, 640, 0.6, 0.12], [230, 760, 0.55, 0.09]]) {
    const dx = wob(t, sp, x) * 16 + t * 8;
    s += at({ x: x + dx, y, s: k }, path('M-150,30 C-160,-10 -110,-40 -70,-24 C-50,-70 30,-74 50,-30 C90,-50 150,-20 140,30 Z', { fill: grey > 0 ? mix('#fbf8f0', '#d9dde4', grey) : '#fbf8f0', sw: 6 }) + flat('M-140,30 C-60,16 60,16 140,30 Z', 'rgba(60,100,140,0.15)'));
  }
  // distant blue peaks
  s += path(`M${X0},1080 L-40,900 L120,980 L300,820 L460,960 L640,850 L820,990 L980,860 L${X0 + XW},1000 L${X0 + XW},1400 L${X0},1400 Z`, { fill: grey > 0 ? mix('#7fa6c4', '#8592a6', grey) : '#7fa6c4', sw: 6 });
  s += path('M300,820 L262,872 L288,866 L306,884 L330,858 Z M640,850 L608,894 L632,888 L650,904 L668,880 Z M980,860 L948,902 L972,896 L992,912 Z', { fill: '#eef4f8', sw: 4 });
  return s;
}
const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };

// A SpaceX share certificate: cream paper with a guilloche border, the SpaceX wordmark, two lines and a gold seal.
// Origin = centre.
export function shareCert({ w = 136, h = 92, sw = 5 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fbf3dc', sw, r: 4 });
  s += rect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, { stroke: '#7f9c86', sw: 3, r: 3 }) + rect(-w / 2 + 13, -h / 2 + 13, w - 26, h - 26, { stroke: '#b89b5c', sw: 2, r: 2, dash: '3 4' });
  s += at({ y: -h * 0.17 }, spacexLogo(h * 0.11, { color: '#2a3550' }));
  s += line(-w * 0.3, h * 0.1, w * 0.3, h * 0.1, { sw: 3, stroke: '#6b6458', op: 0.7 }) + line(-w * 0.3, h * 0.23, w * 0.08, h * 0.23, { sw: 3, stroke: '#6b6458', op: 0.7 });
  s += circle(w * 0.3, h * 0.24, h * 0.11, { fill: '#e0b23e', sw: 3 });
  return s;
}

// A summit pile that is money (moneyMountain's layout and profile) and turns into SpaceX share certificates in a
// wave spreading down from the peak: flip = the wave's radius in local units (0 = all money, >= w = all paper).
// Origin = bottom centre, peak at (0, -h). xmin/xmax limit the detail to what is on screen.
export function flipMountain({ w = 2000, h = 900, seed = 3, xmin = -1e9, xmax = 1e9, t = 0, rowStep = 40, flip = 0, band = 150 } = {}) {
  const hw = w / 2, top = 0.07, ex = 1.15;
  const prof = u => 1 - Math.pow(Math.max(0, u - top) / (1 - top), ex);
  const yAt = x => -h * prof(Math.min(1, Math.abs(x) / hw));
  let d = `M${-hw},40`;
  for (let i = 0; i <= 80; i++) { const x = -hw + (i * w) / 80; d += ` L${f1(x)},${f1(yAt(x))}`; }
  d += ` L${hw},40 Z`;
  let s = path(d, { fill: MONEY.pile });
  if (flip > 0) { const [cd, cid] = clipPathD(`M${-flip},${-h} a${flip},${flip} 0 1 0 ${2 * flip},0 a${flip},${flip} 0 1 0 ${-2 * flip},0 Z`); s += cd + at({ clip: cid }, path(d, { fill: '#e9dfc4' })); }
  const items = [], glints = [];
  let k = seed * 1000;
  for (let y = -h + 14, row = 0; y < 60; y += rowStep, row++) {
    const f = clamp(-y / h, 0, 1), u = top + (1 - top) * Math.pow(1 - f, 1 / ex), half = u * hw - 26;
    let x = -half + rnd(k++) * 50;
    while (x < half) {
      const r = rnd(k++), rot = (rnd(k++) - 0.5) * 70, jy = (rnd(k++) - 0.5) * 14, extra = rnd(k++);
      if (x > xmin && x < xmax) {
        const dist = Math.hypot(x, y + jy + h), q = clamp((flip - dist) / band);
        const fl = Math.cos(q * Math.PI), lift = Math.sin(q * Math.PI) * 26, sx = Math.max(0.06, Math.abs(fl));
        let item;
        if (q < 0.5) {
          if (r < 0.62) item = bill({ w: 132, h: 64, color: [MONEY.bill, MONEY.bill2, MONEY.bill3][Math.floor(extra * 3)] });
          else if (r < 0.84) item = coinFlat({ r: 28 });
          else if (r < 0.93) item = at({ y: 12 }, coin({ r: 30, spin: 0.55 + extra * 0.45 }));
          else item = at({ y: 14 }, coinStack({ n: 3 + Math.floor(extra * 4), r: 28 }));
          if (q === 0 && r >= 0.62 && extra < 0.4) glints.push([x - 6, y + jy - 6]);
        } else item = r < 0.85 ? shareCert({ w: 130, h: 86 }) : at({ y: 6 }, shareCert({ w: 130, h: 86 }) + at({ x: 8, y: -12 }, shareCert({ w: 130, h: 86 })));
        items.push(at({ x, y: y + jy - lift, r: rot * (r < 0.62 || q >= 0.5 ? 1 : 0.4) }, at({ sx }, item)));
      }
      x += 92 + rnd(k++) * 46;
    }
  }
  s += items.join('');
  let sh = `M0,${-h}`;
  for (let i = 0; i <= 40; i++) { const x = (i * hw) / 40; sh += ` L${f1(x)},${f1(yAt(x))}`; }
  sh += ` L${hw},40 L${hw * 0.15},40 Z`;
  s += flat(sh, 'rgba(10,40,20,0.14)');
  glints.forEach(([gx, gy], i) => {
    const v = Math.pow(clamp(Math.sin(t * 3.1 + i * 2.39)), 6);
    if (v > 0.05) s += at({ x: gx, y: gy, s: v, r: t * 40 + i * 20 }, sparkle(22, { sw: 3.5 }));
  });
  return s;
}
// surface height of flipMountain at local x (negative = up)
export function flipMountainY(x, { w = 2000, h = 900 } = {}) {
  const u = Math.min(1, Math.abs(x) / (w / 2)), top = 0.07;
  return -h * (1 - Math.pow(Math.max(0, u - top) / (1 - top), 1.15));
}

// A small gold crown. Origin = bottom centre of the band (sit it on top of the head: head-local y about -92).
export function crown({ w = 130, glow = 0 } = {}) {
  const hw = w / 2;
  let s = '';
  if (glow > 0) s += circle(0, -40, 90, { fill: '#fff3b0', stroke: 'none', op: 0.35 * glow });
  s += path(`M${-hw},0 L${-hw - 6},${-70} L${-hw * 0.45},${-34} L0,${-88} L${hw * 0.45},${-34} L${hw + 6},${-70} L${hw},0 Z`, { fill: '#f4c43a', sw: 6 });
  s += rect(-hw - 4, -20, w + 8, 24, { fill: '#e0a92a', sw: 5, r: 4 });
  s += circle(0, -8, 8, { fill: C.red, sw: 3 }) + circle(-hw * 0.6, -8, 6, { fill: C.blue, sw: 3 }) + circle(hw * 0.6, -8, 6, { fill: C.green, sw: 3 });
  for (const [x, y] of [[-hw - 6, -70], [0, -88], [hw + 6, -70]]) s += circle(x, y, 8, { fill: '#fff3c4', sw: 4 });
  s += path(`M${-hw * 0.55},-26 L${-hw * 0.2},-56`, { stroke: '#fff7d0', sw: 5 });
  return s;
}

// A flag with the SpaceX wordmark planted in the summit. Origin = foot of the pole; cloth flies to the right.
export function logoFlag({ pole = 360, w = 260, h = 150, t = 0, color = '#22305e' } = {}) {
  const P = -pole + 14, s1 = Math.sin(t * 6), s2 = Math.sin(t * 6 + 1.4), a = s2 * 8;
  let s = line(0, 0, 0, -pole, { sw: 16 }) + line(0, 0, 0, -pole, { sw: 7, stroke: '#cfd4dc' });
  const d = `M0,${P} C${w * 0.33},${P - 16 * s1} ${w * 0.66},${P + 16 * s1} ${w},${P + a} L${w + 5 * s2},${P + h + a} C${w * 0.66},${P + h + 16 * s1} ${w * 0.33},${P + h - 16 * s1} 0,${P + h} Z`;
  const [cd, cid] = clipPathD(d);
  s += path(d, { fill: color });
  s += cd + at({ clip: cid }, at({ x: w * 0.47, y: P + h * 0.52 + 4 * s1 }, spacexLogo(20, { color: '#fbf8f0' })));
  s += path(d, { sw: 7 });
  s += circle(0, -pole - 6, 13, { fill: '#cfd4dc', sw: 5 });
  return s;
}

// Wall calendar with a two-week grid that gets crossed off one day at a time (no dates). Origin = centre.
// days = how many boxes are crossed (fractional: the last cross is being drawn).
export function crossCalendar({ w = 200, h = 230, days = 0, header = C.red } = {}) {
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 8 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fbf8f0', r: 8 }) + rect(-w / 2, -h / 2, w, 54, { fill: header, r: 8 }) + line(-w / 2, -h / 2 + 54, w / 2, -h / 2 + 54, { sw: 6 });
  for (const x of [-w * 0.27, w * 0.27]) s += rect(x - 7, -h / 2 - 22, 14, 40, { fill: C.grey4, sw: 4, r: 7 });
  const cols = 4, rows = 4, gx = -w / 2 + 18, gy = -h / 2 + 72, cw = (w - 36) / cols, ch = (h - 90) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, x = gx + c * cw, y = gy + r * ch;
    s += rect(x + 3, y + 3, cw - 6, ch - 6, { fill: C.grey1, stroke: 'none', r: 3 });
    const k = clamp(days - i);
    if (k > 0) {
      const a = clamp(k * 2), b = clamp(k * 2 - 1);
      s += line(x + 8, y + 8, lerp(x + 8, x + cw - 8, a), lerp(y + 8, y + ch - 8, a), { stroke: C.red, sw: 6 });
      if (b > 0) s += line(x + cw - 8, y + 8, lerp(x + cw - 8, x + 8, b), lerp(y + 8, y + ch - 8, b), { stroke: C.red, sw: 6 });
    }
  }
  return s;
}

// A big stock billboard on two legs. Origin = centre of the screen; content drawn in screen-centred coordinates.
// legs = how far the legs reach down (px).
export function stockBoard({ w = 640, h = 330, content = '', legs = 700, flash = 0 } = {}) {
  let s = '';
  for (const x of [-w * 0.3, w * 0.3]) s += rect(x - 16, h / 2, 32, legs, { fill: C.grey5, sw: 6 }) + line(x - 16, h / 2 + 80, x + 16, h / 2 + 130, { sw: 4, op: 0.5 });
  s += rect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, { fill: '#2a2f3d', r: 14 }) + rect(-w / 2, -h / 2, w, h, { fill: '#0b0f18', sw: 5 });
  if (flash > 0) s += rect(-w / 2, -h / 2, w, h, { fill: '#ff3b30', stroke: 'none', op: 0.22 * flash });
  const [cd, cid] = clipRect(-w / 2, -h / 2, w, h, 4);
  s += cd + at({ clip: cid }, content);
  for (const x of [-w * 0.36, 0, w * 0.36]) s += rect(x - 26, -h / 2 - 40, 52, 22, { fill: C.grey4, sw: 5, r: 4 });
  return s;
}
