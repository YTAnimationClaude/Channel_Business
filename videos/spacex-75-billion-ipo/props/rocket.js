// The rocket for "spacex-75-billion-ipo": a Falcon 9 drawn in our style (white body, black interstage, grid fins,
// folded landing legs, the SpaceX wordmark running up the side as on the real one), and "burning cash": banknotes
// spat out of the engine that catch fire and curl away (no smoke, owner 2026-12-10).
// Local origin of falcon9(): bottom centre of the first-stage body (engines hang below to y = +60). About 1250 tall.
import { C, INK, at, path, rect, circle, ellipse, line, flat, text, clamp, lerp, rnd, ease, clipRect } from '../../../engine/core.js';
import { bill } from '../../../engine/props/money.js';
import { spacexLogo } from './logos.js';

const BODY = '#f5f2ea', SH = 'rgba(0,0,0,0.12)', BAND = '#24232b';
export const F9 = { r: 48, s1: 760, inter: 110, s2: 250, fair: 300, fairR: 62 };

// flame below a nozzle exit at (0,0); k 0..1 size, t time
export function flame(k = 1, t = 0, { w = 120, len = 340, seed = 1 } = {}) {
  if (k <= 0) return '';
  const f = 1 + 0.12 * Math.sin(t * 41 + seed) + 0.08 * Math.sin(t * 67 + seed * 2);
  const L = len * k * f, Wd = w * (0.7 + 0.3 * k);
  const shape = (a, l) => `M${-Wd * a},0 C${-Wd * a * 1.5},${l * 0.35} ${-Wd * a * 0.5},${l * 0.75} 0,${l} C${Wd * a * 0.5},${l * 0.75} ${Wd * a * 1.5},${l * 0.35} ${Wd * a},0 Z`;
  return path(shape(0.5, L), { fill: C.orange, sw: 6 }) + flat(shape(0.34, L * 0.78), C.yellow) + flat(shape(0.18, L * 0.5), '#fffbe6');
}

function tube(y0, h, r, fill = BODY) {
  return rect(-r, y0 - h, 2 * r, h, { fill }) + flat(`M${r * 0.35},${y0 - h + 4} H${r - 4} V${y0 - 4} H${r * 0.35} Z`, SH) +
    flat(`M${-r + 9},${y0 - h + 8} H${-r + 20} V${y0 - 8} H${-r + 9} Z`, 'rgba(255,255,255,0.6)');
}

// one grid fin (origin = hinge on the body side), dir -1 left / +1 right, open 0..1
function gridFin(dir, open = 0) {
  const a = lerp(-90, 0, open) * dir;
  return at({ r: a }, rect(dir > 0 ? 0 : -44, -22, 44, 44, { fill: '#8d8a86', sw: 5 }) + path(dir > 0 ? 'M8,-22 V22 M22,-22 V22 M36,-22 V22 M0,-8 H44 M0,8 H44' : 'M-8,-22 V22 M-22,-22 V22 M-36,-22 V22 M0,-8 H-44 M0,8 H-44', { sw: 3, op: 0.6 }));
}

// the whole Falcon 9. flame 0..1, t time, legs 0 folded .. 1 deployed, fins 0..1, logo true
export function falcon9({ flame: fk = 0, t = 0, legs = 0, fins = 0, logo = true, scorch = 0 } = {}) {
  const { r, s1, inter, s2, fair, fairR } = F9;
  let s = '';
  // nine engines under an octaweb skirt
  s += at({ y: 58 }, flame(fk, t, { w: 120, len: 380 }));
  s += path(`M${-r - 6},0 L${-r + 2},34 L${r - 2},34 L${r + 6},0 Z`, { fill: '#4a4950', sw: 6 });
  for (const x of [-30, 0, 30]) s += path(`M${x - 12},32 L${x - 17},58 L${x + 17},58 L${x + 12},32 Z`, { fill: '#8d8a86', sw: 5 });
  // legs: folded flat along the body, or swung out
  for (const dir of [-1, 1]) {
    const ang = lerp(0, 52, legs) * dir;
    s += at({ x: dir * r, y: -230, r: -ang }, rect(dir > 0 ? -2 : -16, 0, 18, 250, { fill: BAND, sw: 5, r: 4 }));
  }
  s += tube(0, s1, r);
  if (scorch > 0) s += flat(`M${-r},0 H${r} V${-260 * scorch} Q0,${-330 * scorch} ${-r},${-220 * scorch} Z`, 'rgba(40,30,30,0.35)');
  // the SpaceX wordmark running up the side
  if (logo) { const [defs, id] = clipRect(-r + 5, -s1 + 10, 2 * r - 10, s1 - 20); s += defs + at({ clip: id }, at({ x: 4, y: -s1 * 0.5, r: -90 }, spacexLogo(40))); }
  s += line(-r, -s1 * 0.18, r, -s1 * 0.18, { sw: 3, op: 0.35 });
  // interstage (black) with grid fins at its foot
  s += rect(-r, -s1 - inter, 2 * r, inter, { fill: BAND });
  s += at({ x: -r, y: -s1 - inter + 26 }, gridFin(-1, fins)) + at({ x: r, y: -s1 - inter + 26 }, gridFin(1, fins));
  // second stage and the fairing
  const y2 = -s1 - inter;
  s += tube(y2, s2, r);
  s += path(`M${-r},${y2 - s2} L${-fairR},${y2 - s2 - 40} L${-fairR},${y2 - s2 - fair * 0.55} C${-fairR},${y2 - s2 - fair * 0.9} ${-fairR * 0.4},${y2 - s2 - fair} 0,${y2 - s2 - fair - 4} C${fairR * 0.4},${y2 - s2 - fair} ${fairR},${y2 - s2 - fair * 0.9} ${fairR},${y2 - s2 - fair * 0.55} L${fairR},${y2 - s2 - 40} L${r},${y2 - s2} Z`, { fill: BODY });
  s += flat(`M${fairR * 0.35},${y2 - s2 - 30} L${fairR - 5},${y2 - s2 - 40} L${fairR - 5},${y2 - s2 - fair * 0.55} C${fairR - 5},${y2 - s2 - fair * 0.85} ${fairR * 0.4},${y2 - s2 - fair * 0.95} 0,${y2 - s2 - fair} C${fairR * 0.35},${y2 - s2 - fair * 0.8} ${fairR * 0.35},${y2 - s2 - fair * 0.5} ${fairR * 0.35},${y2 - s2 - 30} Z`, SH);
  s += line(0, y2 - s2 - 36, 0, y2 - s2 - fair + 10, { sw: 3, op: 0.3 });
  return s;
}
export const F9_TOP = F9.s1 + F9.inter + F9.s2 + F9.fair;

// Burning cash: banknotes thrown down and out of the engine; each catches fire from one end, curls and is gone.
// Origin = engine exit. t = time, rate = notes per second, spread = sideways speed, life = seconds a note lives.
export function cashBurn(t, { rate = 8, life = 1.5, spread = 380, fall = 380, seed = 3, s = 0.62 } = {}) {
  let out = '';
  const n = Math.ceil(rate * life) + 1;
  const k0 = Math.floor(t * rate);
  for (let k = k0 - n; k <= k0; k++) {
    if (k < 0) continue;
    const born = k / rate, age = t - born;
    if (age < 0 || age > life) continue;
    const r1 = rnd(seed + k * 3.1), r2 = rnd(seed + k * 5.7), r3 = rnd(seed + k * 8.3);
    const vx = (r1 - 0.5) * 2 * spread, p = age / life;
    const x = vx * age, y = 40 + fall * age + 80 * age * age;
    const rot = (r2 - 0.5) * 720 * age + (r1 - 0.5) * 60;
    const burn = clamp((p - 0.15) / 0.75);      // 0 whole .. 1 gone
    const sc = s * (0.85 + 0.3 * r3) * (1 - 0.25 * burn);
    if (burn >= 1) continue;
    // the note, cut back from its burning end
    const w = 150 * (1 - burn);
    let note = at({ x: -75 + w / 2 }, `<g clip-path="none">` + at({ sx: Math.max(0.05, w / 150) }, bill({ w: 150, h: 74 })) + `</g>`);
    // char edge and flame on the burning end
    if (burn > 0) {
      const fx = -75 + w + 2, fh = 46 + 18 * Math.sin(t * 30 + k);
      note += path(`M${fx - 6},-38 Q${fx + 4},-20 ${fx - 4},0 Q${fx + 6},18 ${fx - 6},38`, { stroke: '#3a2a22', sw: 10, fill: 'none' });
      note += path(`M${fx - 4},-30 C${fx + 30},-34 ${fx + fh},-6 ${fx + fh + 10},0 C${fx + fh},8 ${fx + 30},34 ${fx - 4},30 Z`, { fill: C.orange, sw: 5 }) +
        flat(`M${fx},-16 C${fx + 18},-18 ${fx + fh * 0.6},-4 ${fx + fh * 0.7},0 C${fx + fh * 0.6},4 ${fx + 18},18 ${fx},16 Z`, C.yellow);
    }
    out += at({ x, y, r: rot, s: sc, op: clamp((1 - burn) * 3) }, note);
  }
  return out;
}
