// Sets and props drawn for "paramount-steals-warner-bros". Each function returns SVG around the origin named in its comment.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, flat, text, clipRect, lerp, clamp, rnd, rays } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { wbShield, netflixN, paramountBanner } from './logos.js';

// ---------------------------------------------------------------- the studio lot
// The Warner Bros. water tower: four splayed legs with cross braces, a round tank with the WB shield, a cone roof
// with a finial. Origin = the foot of the legs (ground, centre). h = total height. flag: '' | 'netflix' | 'paramount'
// with flagUp 0..1 (how far up the pole) and t (flap).
export function waterTower({ h = 900, flag = '', flagUp = 1, t = 0, tank = '#e9e2d0', shield = 1 } = {}) {
  const k = h / 900, legTop = -470 * k, tw = 360 * k, th = 250 * k, tankY = legTop - th;
  let s = '';
  // legs and braces
  const legs = [[-200, -130], [-90, -60], [90, 60], [200, 130]];
  for (const [x0, x1] of legs) s += line(x0 * k, 0, x1 * k, legTop, { sw: 12 * k, stroke: '#6e6a62' }) + line(x0 * k, 0, x1 * k, legTop, { sw: 4 * k, stroke: INK, op: 0.0 });
  for (const [x0, x1] of legs) s += path(`M${x0 * k - 8 * k},0 L${x1 * k - 7 * k},${legTop} L${x1 * k + 7 * k},${legTop} L${x0 * k + 8 * k},0 Z`, { fill: '#8d887e', sw: 5 * k });
  for (let i = 0; i < 3; i++) {
    const y0 = -i * 150 * k - 20 * k, y1 = y0 - 150 * k, f0 = 1 - (i * 150 + 20) / 470, f1 = 1 - (i * 150 + 170) / 470;
    const xa = (f) => lerp(130, 200, f) * k;
    s += line(-xa(f0), y0, xa(f1), y1, { sw: 5 * k, stroke: '#5b5a60' }) + line(xa(f0), y0, -xa(f1), y1, { sw: 5 * k, stroke: '#5b5a60' });
    s += line(-xa(f1), y1, xa(f1), y1, { sw: 6 * k, stroke: '#5b5a60' });
  }
  // ladder up the right
  s += line(150 * k, 0, 105 * k, legTop, { sw: 4 * k }) + line(170 * k, 0, 125 * k, legTop, { sw: 4 * k });
  for (let i = 1; i < 12; i++) { const f = i / 12; s += line(lerp(150, 105, f) * k, -470 * k * f, lerp(170, 125, f) * k, -470 * k * f, { sw: 3 * k }); }
  // catwalk
  s += rect(-tw / 2 - 30 * k, legTop - 14 * k, tw + 60 * k, 18 * k, { fill: '#5b5a60', sw: 5 * k });
  for (let x = -tw / 2 - 24 * k; x <= tw / 2 + 26 * k; x += 34 * k) s += line(x, legTop - 14 * k, x, legTop - 56 * k, { sw: 3 * k });
  s += line(-tw / 2 - 30 * k, legTop - 56 * k, tw / 2 + 30 * k, legTop - 56 * k, { sw: 4 * k });
  // tank: cylinder with a curved bottom and plank lines
  s += path(`M${-tw / 2},${tankY} V${legTop - 20 * k} Q0,${legTop + 18 * k} ${tw / 2},${legTop - 20 * k} V${tankY} Z`, { fill: tank, sw: 7 * k });
  s += flat(`M${tw / 2 - 70 * k},${tankY} V${legTop - 12 * k} Q${tw / 2 - 30 * k},${legTop - 14 * k} ${tw / 2},${legTop - 20 * k} V${tankY} Z`, 'rgba(0,0,0,0.12)');
  for (let i = 1; i < 4; i++) s += path(`M${-tw / 2},${tankY + i * th / 4} Q0,${tankY + i * th / 4 + 12 * k} ${tw / 2},${tankY + i * th / 4}`, { sw: 3 * k, stroke: tone(tank, -0.3) });
  // roof
  s += path(`M${-tw / 2 - 16 * k},${tankY + 4 * k} L0,${tankY - 140 * k} L${tw / 2 + 16 * k},${tankY + 4 * k} Q0,${tankY + 22 * k} ${-tw / 2 - 16 * k},${tankY + 4 * k} Z`, { fill: '#7b7f9c', sw: 7 * k });
  s += flat(`M0,${tankY - 140 * k} L${tw / 2 + 16 * k},${tankY + 4 * k} Q${tw / 4},${tankY + 16 * k} ${60 * k},${tankY + 18 * k} Z`, 'rgba(0,0,0,0.15)');
  // the shield on the tank
  if (shield) s += at({ x: 0, y: tankY + th * 0.52, s: shield }, wbShield(200 * k));
  // flag pole on the finial
  const poleTop = tankY - 140 * k - 170 * k;
  s += line(0, tankY - 130 * k, 0, poleTop, { sw: 6 * k }) + circle(0, poleTop, 8 * k, { fill: C.yellow, sw: 4 * k });
  if (flag) {
    const fy = lerp(tankY - 170 * k, poleTop + 10 * k, flagUp), fw = 170 * k, fh = 110 * k;
    const wv = (u) => Math.sin(t * 7 + u * 5) * 9 * k * u;
    const d = `M0,${fy} C${fw * 0.33},${fy + wv(0.33) - 6 * k} ${fw * 0.66},${fy + wv(0.66) + 6 * k} ${fw},${fy + wv(1)} L${fw},${fy + fh + wv(1)} C${fw * 0.66},${fy + fh + wv(0.66) + 6 * k} ${fw * 0.33},${fy + fh + wv(0.33) - 6 * k} 0,${fy + fh} Z`;
    if (flag === 'netflix') s += path(d, { fill: '#141414', sw: 5 * k }) + at({ x: fw * 0.5, y: fy + fh / 2 + wv(0.5), s: 1 }, netflixN(80 * k, { sw: 0 }));
    else {
      const [cd, cid] = [`<clipPath id="pf${Math.round(fy)}"><path d="${d}"/></clipPath>`, `pf${Math.round(fy)}`];
      s += path(d, { fill: '#0a3a8c', sw: 5 * k }) + cd + at({ clip: cid }, at({ x: fw * 0.5, y: fy + fh / 2 + wv(0.5) }, paramountBanner(fw, fh))) + path(d, { sw: 5 * k });
    }
  }
  return s;
}

// A Hollywood soundstage: a long building with an arched (barrel) roof seen end-on, a big sliding door and a number.
// Origin = bottom centre. w x h.
export function soundstage({ w = 420, h = 360, color = '#e6dcc4', num = '', door = 0.0 } = {}) {
  const k = w / 420, roof = 90 * k;
  let s = path(`M${-w / 2},0 V${-h + roof} Q0,${-h - roof * 0.7} ${w / 2},${-h + roof} V0 Z`, { fill: color, sw: 7 });
  s += flat(`M${w / 2 - 50 * k},0 V${-h + roof * 1.06} Q${w / 2 - 20 * k},${-h + roof * 0.86} ${w / 2},${-h + roof} V0 Z`, 'rgba(0,0,0,0.1)');
  s += path(`M${-w / 2},${-h + roof} Q0,${-h - roof * 0.7} ${w / 2},${-h + roof}`, { stroke: tone(color, -0.35), sw: 14 });
  // elephant door
  const dw = w * 0.46, dh = h * 0.62;
  s += rect(-dw / 2, -dh, dw, dh, { fill: tone(color, -0.18), sw: 6 });
  s += rect(-dw / 2 + door * dw, -dh, dw * (1 - door), dh, { fill: tone(color, -0.08), sw: 5 });
  for (let i = 1; i < 4; i++) s += line(-dw / 2 + door * dw, -dh + i * dh / 4, dw / 2, -dh + i * dh / 4, { sw: 3, stroke: tone(color, -0.4) });
  if (door > 0.05) s += rect(-dw / 2, -dh, dw * door, dh, { fill: '#2a2932', stroke: 'none', op: 0.9 });
  // small side door with a lamp
  s += rect(w / 2 - 80 * k, -110 * k, 50 * k, 110 * k, { fill: '#7b4a34', sw: 5 }) + circle(w / 2 - 55 * k, -130 * k, 9 * k, { fill: '#ffe6a0', sw: 4 });
  if (num) s += text(num, -w / 2 + 50 * k, -h + roof + 40 * k, { size: 54 * k, font: 'marker', fill: '#3a3942' });
  return s;
}

// A palm tree. Origin = foot of the trunk. h = height. sway in -1..1.
export function palm({ h = 520, sway = 0, seed = 1 } = {}) {
  const k = h / 520, bend = 40 * k + sway * 12 * k;
  const topX = bend, topY = -h;
  let s = path(`M${-12 * k},0 Q${bend * 0.2},${-h * 0.5} ${topX - 6 * k},${topY} L${topX + 6 * k},${topY} Q${bend * 0.2 + 22 * k},${-h * 0.5} ${12 * k},0 Z`, { fill: '#a07a52', sw: 6 });
  for (let i = 1; i < 9; i++) { const f = i / 9, x = lerp(0, topX, f * f), y = -h * f; s += path(`M${x - 12 * k},${y} q${12 * k},${8 * k} ${24 * k},0`, { stroke: '#6e5034', sw: 4 }); }
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.55 + sway * 0.08 + Math.sin(i + seed) * 0.05, L = (150 + rnd(i + seed) * 40) * k;
    const ex = topX + Math.cos(a) * L, ey = topY + Math.sin(a) * L * 0.6 + 60 * k;
    const mx = topX + Math.cos(a) * L * 0.5, my = topY + Math.sin(a) * L * 0.5 - 30 * k;
    s += path(`M${topX},${topY} Q${mx},${my - 20 * k} ${ex},${ey} Q${mx},${my + 26 * k} ${topX},${topY} Z`, { fill: i % 2 ? '#4f8a3a' : '#3d6f2e', sw: 5 });
  }
  return s;
}

// Sky, hills and the lot behind: soundstages, palms, the street. Full frame. groundY = where the lot street starts.
export function studioLot({ t = 0, groundY = 1180, sky = '#bfe0ee', hills = '#b7a98c', dusk = 0, stages = true } = {}) {
  let s = rect(-100, -100, W + 200, groundY + 100, { fill: sky, stroke: 'none' });
  if (dusk > 0) s += rect(-100, -100, W + 200, groundY + 100, { fill: '#f2a35e', stroke: 'none', op: 0.35 * dusk });
  // sun + clouds (no smoke anywhere; these are sky clouds)
  s += circle(860, 260, 70, { fill: '#fff1b8', sw: 6 });
  for (const [x, y, r] of [[170, 300, 60], [240, 280, 70], [310, 305, 52]]) s += circle(x + Math.sin(t * 0.3) * 10, y, r, { fill: '#fbf8f0', stroke: 'none' });
  // hills
  s += path(`M-100,${groundY - 330} Q120,${groundY - 470} 330,${groundY - 360} Q520,${groundY - 440} 700,${groundY - 350} Q900,${groundY - 460} ${W + 100},${groundY - 340} V${groundY} H-100 Z`, { fill: hills, sw: 6 });
  s += path(`M-100,${groundY - 250} Q200,${groundY - 330} 420,${groundY - 270} Q680,${groundY - 330} ${W + 100},${groundY - 260} V${groundY} H-100 Z`, { fill: tone(hills, -0.12), sw: 6 });
  if (stages) {
    s += at({ x: 120, y: groundY - 20, s: 0.8 }, soundstage({ color: '#e6dcc4', num: '16' }));
    s += at({ x: 960, y: groundY - 20, s: 0.8 }, soundstage({ color: '#dccfb2', num: '21' }));
  }
  // street
  s += rect(-100, groundY, W + 200, H, { fill: '#a9a397', stroke: 'none' });
  s += rect(-100, groundY, W + 200, 26, { fill: '#cfc8b8', sw: 5 });
  return s;
}

// ---------------------------------------------------------------- a signing table
// A table with a cloth, the contract, a pen stand. Origin = front edge centre (top surface at y=0). w = width.
export function signingTable({ w = 900, cloth = '#2c4a78', doc = '', amount = '', sig = 0 } = {}) {
  let s = path(`M${-w / 2},0 L${-w / 2 + 40},-70 L${w / 2 - 40},-70 L${w / 2},0 Z`, { fill: '#7a5a3a', sw: 7 });
  s += path(`M${-w / 2 - 10},0 H${w / 2 + 10} V900 H${-w / 2 - 10} Z`, { fill: cloth, sw: 7 });
  for (let i = 1; i < 6; i++) s += path(`M${-w / 2 - 10 + i * (w + 20) / 6},6 q-6,300 4,890`, { stroke: tone(cloth, -0.3), sw: 4 });
  s += rect(-w / 2 - 10, 0, w + 20, 40, { fill: tone(cloth, 0.12), sw: 6 });
  return s;
}

// The contract on the table, seen from above at a slant. amount: the big number line; sig 0..1 signs it.
// Origin = centre.
export function contract({ w = 300, h = 200, amount = '', sig = 0, seal = '' } = {}) {
  let s = at({ skew: -12 }, rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 5 }) +
    [0, 1, 2].map(i => rect(-w / 2 + 24, -h / 2 + 26 + i * 26, (0.8 - i * 0.12) * w, 10, { fill: '#c9c2b2', stroke: 'none', r: 5 })).join('') +
    (amount ? text(amount, 0, h * 0.18, { size: h * 0.3, font: 'marker', fill: INK }) : '') +
    line(-w / 2 + 24, h / 2 - 26, w / 2 - 110, h / 2 - 26, { sw: 3, stroke: '#8d8a86' }) +
    (sig > 0 ? path(`M${-w / 2 + 30},${h / 2 - 34} q20,-26 34,-4 t30,-6 t34,4 t30,-10`, { stroke: '#2a3a8a', sw: 4, extra: `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - sig}"` }) : ''));
  if (seal) s += at({ x: w / 2 - 50, y: h / 2 - 40 }, seal);
  return s;
}

// ---------------------------------------------------------------- rooms
// Office wall + floor (vertical wall panels, skirting). floorY = skirting line. Full frame.
export function room({ wall = '#dfe3dc', wall2 = '#cfd5cc', floor = '#a9b0b8', floorY = 1240, planks = true } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: wall, stroke: 'none' });
  for (let x = -40; x < W + 80; x += 120) s += flat(`M${x},-100 H${x + 60} V${floorY} H${x} Z`, wall2, 0.35);
  s += rect(-100, floorY, W + 200, H, { fill: floor, stroke: 'none' });
  if (planks) for (let y = floorY + 60, k = 0; y < H + 40; y += 70 + k * 12, k++) s += line(-100, y, W + 100, y, { sw: 4, stroke: tone(floor, -0.2), op: 0.6 });
  s += rect(-100, floorY - 24, W + 200, 30, { fill: tone(wall, -0.25) });
  return s;
}

// The Paramount lot's arched gate (the studio's famous entrance): two stucco pillars, an ornate iron arch with the
// mountain badge on top. Origin = ground centre. w = gap between pillars.
export function studioGate({ w = 620, h = 620, badge = '' } = {}) {
  const pw = 130;
  let s = '';
  for (const k of [-1, 1]) {
    const x = k * (w / 2 + pw / 2);
    s += rect(x - pw / 2, -h, pw, h, { fill: '#efe3c8', sw: 7 }) + rect(x - pw / 2 - 14, -h - 40, pw + 28, 44, { fill: '#e0cfa8', sw: 7 }) + rect(x - pw / 2 + 10, -h + 60, pw - 20, h - 120, { fill: 'none', stroke: '#c9b48c', sw: 5 });
    s += circle(x, -h - 70, 26, { fill: '#e9c45a', sw: 6 }) + flat(`M${x + 6},-${h + 90} a20,20 0 0 1 14,24 Z`, '#fff6c8', 0.7);
  }
  // iron arch
  const top = -h - 160;
  s += path(`M${-w / 2},${-h + 30} Q0,${top - 40} ${w / 2},${-h + 30}`, { stroke: '#2a2932', sw: 14 });
  s += path(`M${-w / 2},${-h + 80} Q0,${top + 20} ${w / 2},${-h + 80}`, { stroke: '#2a2932', sw: 8 });
  for (let i = 1; i < 12; i++) { const u = i / 12, x = lerp(-w / 2, w / 2, u), y1 = -h + 30 - Math.sin(u * Math.PI) * (h * 0 + 190) * 0.98, y2 = -h + 80 - Math.sin(u * Math.PI) * 140; s += line(x, y2, x, y1, { sw: 5, stroke: '#2a2932' }); s += circle(x, (y1 + y2) / 2, 7, { stroke: '#2a2932', sw: 4 }); }
  // the gates (open, swung to the sides)
  for (const k of [-1, 1]) {
    let gate = rect(k > 0 ? -w * 0.18 : 0, -h + 120, w * 0.18, h - 140, { fill: 'none', stroke: '#2a2932', sw: 9 });
    for (let i = 1; i < 6; i++) gate += line(-k * w * 0.18 * i / 6, -h + 120, -k * w * 0.18 * i / 6, -20, { stroke: '#2a2932', sw: 6 });
    s += at({ x: k * w / 2 }, gate);
  }
  if (badge) s += at({ x: 0, y: top + 10 }, badge);
  return s;
}

// A share-price board (like an auction paddle board): a dark panel with a big price, rolling. Origin = centre.
export function priceBoard({ w = 520, h = 300, value = '$30', sub = '', color = '#f6c945', roll = 0 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 22 }) + rect(-w / 2, -h / 2, w, h, { fill: '#232a44', r: 22 });
  s += rect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48, { fill: '#141a2e', r: 12, sw: 5 });
  const [cd, cid] = clipRect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 12);
  s += cd + at({ clip: cid }, at({ y: -roll * h }, text(value, 0, h * 0.18 + (sub ? -10 : 0), { size: h * 0.5, font: 'marker', fill: color })));
  if (sub) s += text(sub, 0, h / 2 - 44, { size: 40, font: 'print', fill: '#c9c6c0' });
  return s;
}
