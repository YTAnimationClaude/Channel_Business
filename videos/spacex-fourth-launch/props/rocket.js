// The rocket for "spacex-fourth-launch": a small two-stage launcher drawn in our own style (not a copy of any
// real livery; the only lettering is the product's own name). Local origin: bottom centre of the first-stage body
// (the engine bell hangs below it, to y = +70). Full stack is about 960 units tall at s = 1.
import { C, INK, at, path, rect, circle, ellipse, line, flat, text, clamp, lerp, rnd, wob, ease } from '../../../engine/core.js';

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

// ---- no smoke (owner, 2026-12-10: "Smoke still looks bad just remove it completely"). Rockets show only their flame;
// nothing draws exhaust, trails, smoke banks, puffs or steam. Where the picture needs a past flight's route, it is a
// thin dashed flight-path line (like the orbit line), and a breakup is a hot flash star with metal shards flying off.

const fx = v => Math.round(v * 10) / 10;
export function smoothOpen(P) {
  const n = P.length, q = i => P[Math.max(0, Math.min(n - 1, i))];
  let d = `M${fx(P[0][0])},${fx(P[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = q(i - 1), p1 = q(i), p2 = q(i + 1), p3 = q(i + 2);
    d += ` C${fx(p1[0] + (p2[0] - p0[0]) / 6)},${fx(p1[1] + (p2[1] - p0[1]) / 6)} ${fx(p2[0] - (p3[0] - p1[0]) / 6)},${fx(p2[1] - (p3[1] - p1[1]) / 6)} ${fx(p2[0])},${fx(p2[1])}`;
  }
  return d;
}

// a dashed flight-path line through [[x,y],...] (a route on a map, not smoke): a faint INK under-stroke and light dashes
export function flightPath(pts, { color = '#fff7e4', sw = 8, dash = '18 16', op = 1 } = {}) {
  if (pts.length < 2) return '';
  const d = smoothOpen(pts);
  return path(d, { stroke: INK, sw: sw + 7, op: 0.3 * op, dash }) + path(d, { stroke: color, sw, dash, op });
}

// a breakup: a jagged hot flash star and metal shards flung outwards and falling (origin 0,0); p 0..1.4 plays it.
// hot = false leaves out the star (shards only).
export function blast(p = 0, { r = 150, seed = 2, hot = true, n = 8 } = {}) {
  if (p <= 0 || p >= 1.4) return '';
  let s = '';
  const k = ease.out(clamp(p / 1.1)), op = clamp((1.4 - p) / 0.4);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.5 * rnd(seed + i * 1.7), d = r * (0.3 + 1.1 * k) * (0.7 + 0.5 * rnd(seed + i * 2.9));
    const x = Math.cos(a) * d, y = Math.sin(a) * d + 160 * p * p, sz = r * 0.16 * (0.7 + 0.6 * rnd(seed + i * 4.3)), rot = (i % 2 ? 1 : -1) * (200 + 300 * rnd(seed + i)) * p;
    s += at({ x, y, r: rot, op }, path(`M${fx(-sz)},${fx(-sz * 0.4)} L${fx(sz * 0.8)},${fx(-sz * 0.7)} L${fx(sz * 0.4)},${fx(sz * 0.6)} Z`, { fill: i % 3 ? '#d8d4cc' : '#9a978f', sw: 4 }));
  }
  if (hot && p < 0.7) {
    const h = r * 0.75 * (1 - p / 0.7) + r * 0.2, star = [];
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, rr = (i % 2 ? 0.45 : 1) * h * (0.85 + 0.3 * rnd(seed + i)); star.push(`${fx(Math.cos(a) * rr)},${fx(Math.sin(a) * rr)}`); }
    s += `<polygon points="${star.join(' ')}" fill="${C.orange}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    s += `<polygon points="${star.map(q => q.split(',').map(v => fx(v * 0.5)).join(',')).join(' ')}" fill="${C.yellow}"/>`;
  }
  return s;
}
export const burst = (p, o = {}) => blast(p, o);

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
