// The rocket for "spacex-fourth-launch": a small two-stage launcher drawn in our own style (not a copy of any
// real livery; the only lettering is the product's own name). Local origin: bottom centre of the first-stage body
// (the engine bell hangs below it, to y = +70). Full stack is about 960 units tall at s = 1.
import { C, INK, at, path, rect, circle, ellipse, line, flat, text, clamp, lerp, rnd, wob } from '../../../engine/core.js';

const BODY = '#f3efe4', BODY_SH = '#d9d3c4', BAND = '#2f2e38', METAL = '#8d8a86';
export const ROCKET = { r: 52, s1: 520, inter: 70, s2: 190, nose: 150 };

// engine flame below a nozzle exit at (0,0); k = 0..1 size, t = time for flicker
export function flame(k = 1, t = 0, { w = 64, len = 260, seed = 1 } = {}) {
  if (k <= 0) return '';
  const f = 1 + 0.12 * Math.sin(t * 41 + seed) + 0.08 * Math.sin(t * 67 + seed * 2);
  const L = len * k * f, Wd = w * (0.7 + 0.3 * k);
  const outer = `M${-Wd / 2},0 C${-Wd * 0.75},${L * 0.35} ${-Wd * 0.25},${L * 0.75} 0,${L} C${Wd * 0.25},${L * 0.75} ${Wd * 0.75},${L * 0.35} ${Wd / 2},0 Z`;
  const mid = `M${-Wd * 0.34},0 C${-Wd * 0.48},${L * 0.3} ${-Wd * 0.16},${L * 0.6} 0,${L * 0.78} C${Wd * 0.16},${L * 0.6} ${Wd * 0.48},${L * 0.3} ${Wd * 0.34},0 Z`;
  const core = `M${-Wd * 0.18},0 C${-Wd * 0.24},${L * 0.2} ${-Wd * 0.08},${L * 0.4} 0,${L * 0.5} C${Wd * 0.08},${L * 0.4} ${Wd * 0.24},${L * 0.2} ${Wd * 0.18},0 Z`;
  return path(outer, { fill: C.orange, sw: 6 }) + flat(mid, C.yellow) + flat(core, '#fffbe6');
}

function nozzle(w = 86, h = 70, col = METAL) {
  return path(`M${-w * 0.3},0 L${-w / 2},${h} L${w / 2},${h} L${w * 0.3},0 Z`, { fill: col, sw: 6 }) +
    flat(`M${w * 0.1},0 L${w * 0.28},${h} L${w / 2},${h} L${w * 0.3},0 Z`, 'rgba(0,0,0,0.25)') + line(-w / 2 + 4, h, w / 2 - 4, h, { sw: 8 });
}

// a cylinder section from y0 (bottom) up h units; shade on the right
function tube(y0, h, r, fill = BODY, o = {}) {
  let s = rect(-r, y0 - h, 2 * r, h, { fill, sw: o.sw ?? 7 });
  s += flat(`M${r * 0.35},${y0 - h + 4} H${r - 4} V${y0 - 4} H${r * 0.35} Z`, 'rgba(0,0,0,0.12)');
  s += flat(`M${-r + 10},${y0 - h + 8} H${-r + 22} V${y0 - 8} H${-r + 10} Z`, 'rgba(255,255,255,0.55)');
  return s;
}

// first stage (with the interstage on top). o.flame 0..1, o.t time, o.dented (0..1 crumpled top after a bump)
export function stage1({ flame: fk = 0, t = 0, label = true, scorch = 0 } = {}) {
  const { r, s1, inter } = ROCKET;
  let s = '';
  s += at({ x: 0, y: 70 }, flame(fk, t, { w: 80, len: 320 }));
  s += nozzle(92, 72);
  s += tube(0, s1, r, BODY);
  // ring bands and panel lines
  s += rect(-r, -40, 2 * r, 18, { fill: BAND, sw: 5 }) + line(-r, -s1 * 0.52, r, -s1 * 0.52, { sw: 4, op: 0.5 });
  if (label) s += text('FALCON 1', -6, -s1 * 0.55, { size: 52, font: 'print', fill: INK, rot: -90 });
  if (scorch > 0) s += flat(`M${-r},0 H${r} V${-140 * scorch} Q0,${-190 * scorch} ${-r},${-120 * scorch} Z`, 'rgba(40,30,30,0.45)');
  // interstage (dark)
  s += rect(-r, -s1 - inter, 2 * r, inter, { fill: BAND, sw: 7 }) + line(-r + 6, -s1 - inter / 2, r - 6, -s1 - inter / 2, { stroke: '#5b5a60', sw: 4 });
  return s;
}

// second stage + nose fairing. Origin at the bottom of the second-stage tank (its small nozzle hangs below).
export function stage2({ flame: fk = 0, t = 0, fairing = 1, nozzleShow = true, payload = null } = {}) {
  const { r, s2, nose } = ROCKET;
  let s = '';
  if (nozzleShow) s += at({ x: 0, y: 46 }, flame(fk, t, { w: 46, len: 200, seed: 3 })) + nozzle(54, 46, '#a9a6a0');
  s += tube(0, s2, r, BODY);
  s += rect(-r, -s2 + 6, 2 * r, 14, { fill: BAND, sw: 5 });
  // fairing (nose) closed or split open (fairing 1 = closed, 0 = gone)
  const nosePath = `M${-r},${-s2} C${-r},${-s2 - nose * 0.6} ${-r * 0.4},${-s2 - nose} 0,${-s2 - nose - 6} C${r * 0.4},${-s2 - nose} ${r},${-s2 - nose * 0.6} ${r},${-s2} Z`;
  if (payload) s += at({ x: 0, y: -s2 }, payload);
  if (fairing >= 1) s += path(nosePath, { fill: BODY, sw: 7 }) + flat(`M${r * 0.3},${-s2 - 4} C${r * 0.4},${-s2 - nose * 0.5} ${r * 0.2},${-s2 - nose * 0.85} 0,${-s2 - nose - 2} C${r * 0.5},${-s2 - nose * 0.85} ${r - 4},${-s2 - nose * 0.5} ${r - 4},${-s2 - 4} Z`, 'rgba(0,0,0,0.12)') + line(0, -s2 - 2, 0, -s2 - nose, { sw: 3, op: 0.35 });
  return s;
}

// the whole rocket. sep = gap between the stages (units), bump (deg) = second stage knocked sideways
export function falcon({ flame: f1 = 0, flame2 = 0, t = 0, sep = 0, rot2 = 0, dx2 = 0, label = true, scorch = 0 } = {}) {
  const { s1, inter } = ROCKET;
  return stage1({ flame: f1, t, label, scorch }) + at({ x: dx2, y: -s1 - inter - sep, r: rot2 }, stage2({ flame: flame2, t, nozzleShow: sep > 0 }));
}

// a rocket standing in a launch stand with a slim service tower (origin: pad surface, rocket centre)
export function launchTower({ h = 1040, x = 170, arms = 1, color = '#c8423a' } = {}) {
  let s = '';
  // lattice tower
  s += rect(x - 34, -h, 68, h, { fill: 'none', sw: 7 });
  for (let y = -h + 60; y < 0; y += 70) s += line(x - 34, y, x + 34, y - 60, { sw: 4 }) + line(x - 34, y, x + 34, y, { sw: 4 });
  s += rect(x - 34, -h, 68, h, { fill: 'none', stroke: color, sw: 3, op: 0.0 });
  s += rect(x - 50, -h - 26, 100, 30, { fill: color, r: 4, sw: 6 }) + circle(x, -h - 40, 10, { fill: C.red, sw: 4 });
  // umbilical arms reaching the rocket
  for (const y of [-300, -620]) s += path(`M${x - 34},${y} L${lerp(x - 34, 56, arms)},${y + 8}`, { sw: 9, stroke: '#5b5a60' }) + path(`M${x - 34},${y} L${lerp(x - 34, 56, arms)},${y + 8}`, { sw: 3, stroke: '#a9a6a0' });
  return s;
}

// launch stand under the rocket (origin: pad surface at the rocket axis)
export function launchStand() {
  return rect(-150, -18, 300, 36, { fill: '#9a978f', r: 4 }) + path('M-120,-18 L-70,-120 M120,-18 L70,-120', { sw: 12 }) + path('M-120,-18 L-70,-120 M120,-18 L70,-120', { sw: 4, stroke: '#c8c3b8' }) +
    rect(-90, -130, 180, 20, { fill: '#6d6b72', r: 4, sw: 6 });
}

// smoke trail through points [[x,y],...] (frame coords); age 0..1 per point grows the puffs; dark for a failure
export function smoke(pts, { r0 = 30, r1 = 90, color = '#f1ede2', shade = 'rgba(0,0,0,0.12)', seed = 1, t = 0 } = {}) {
  let s = '';
  pts.forEach(([x, y, a = 1], i) => {
    const r = lerp(r0, r1, clamp(a)) * (0.8 + 0.4 * rnd(seed + i * 1.7)), wx = wob(t, 0.4, seed + i) * 8 * a;
    s += circle(x + wx, y, r, { fill: color, sw: 6 }) + flat(`M${x + wx + r * 0.2},${y - r * 0.9} A${r},${r} 0 0 1 ${x + wx + r * 0.2},${y + r * 0.9} A${r * 0.8},${r} 0 0 0 ${x + wx + r * 0.2},${y - r * 0.9} Z`, shade);
  });
  return s;
}

// a sputtering puff burst (failure) around (0,0); p 0..1
export function burst(p = 0, { r = 150, n = 9, seed = 2, color = '#5b5a60', hot = true } = {}) {
  if (p <= 0 || p >= 1.4) return '';
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.5, d = r * Math.min(1, p) * (0.6 + 0.5 * rnd(seed + i * 3));
    s += circle(Math.cos(a) * d, Math.sin(a) * d, (40 + 30 * rnd(seed + i * 5)) * (1 - 0.35 * p), { fill: color, sw: 6, op: clamp(1.4 - p) });
  }
  if (hot && p < 0.6) s += circle(0, 0, r * 0.5 * (1 - p), { fill: C.orange, sw: 6 }) + circle(0, 0, r * 0.3 * (1 - p), { fill: C.yellow, stroke: 'none' });
  return s;
}

// a small dummy payload / satellite box (origin bottom centre)
export function payloadBox({ w = 80, h = 70, color = '#d9b25a' } = {}) {
  return rect(-w / 2, -h, w, h, { fill: color, sw: 6, r: 4 }) + line(-w / 2, -h / 2, w / 2, -h / 2, { sw: 3, op: 0.4 }) + rect(-w / 2 - 50, -h * 0.7, 46, h * 0.4, { fill: '#2c4a78', sw: 5 }) + rect(w / 2 + 4, -h * 0.7, 46, h * 0.4, { fill: '#2c4a78', sw: 5 });
}

// a cargo capsule (for the NASA shots), origin bottom centre, ~150 x 170
export function capsule({ w = 150, h = 150, color = '#f3efe4' } = {}) {
  let s = path(`M${-w / 2},0 L${-w * 0.3},${-h} L${w * 0.3},${-h} L${w / 2},0 Z`, { fill: color, sw: 7 });
  s += flat(`M${w * 0.12},0 L${w * 0.1},${-h} L${w * 0.3},${-h} L${w / 2},0 Z`, 'rgba(0,0,0,0.12)');
  s += rect(-w * 0.32, -h - 26, w * 0.64, 26, { fill: '#5b5a60', sw: 6, r: 4 });
  s += circle(-w * 0.08, -h * 0.55, 18, { fill: '#9fd3ee', sw: 5 }) + rect(-w / 2 - 6, -12, w + 12, 18, { fill: '#2f2e38', sw: 5, r: 4 });
  return s;
}
