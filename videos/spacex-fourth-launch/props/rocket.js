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

// ---- smoke (owner, 2026-12-10: no circles for rocket smoke). Smoke is drawn as one continuous ribbon that
// widens and billows with age, as a low smoke bank on the ground, or as one ragged cloud, never as rows of dots.

const fx = v => Math.round(v * 10) / 10;
// a smooth closed path through points (Catmull-Rom as cubic Beziers)
export function smoothClosed(P) {
  const n = P.length, q = i => P[(i + n) % n];
  let d = `M${fx(P[0][0])},${fx(P[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = q(i - 1), p1 = q(i), p2 = q(i + 1), p3 = q(i + 2);
    d += ` C${fx(p1[0] + (p2[0] - p0[0]) / 6)},${fx(p1[1] + (p2[1] - p0[1]) / 6)} ${fx(p2[0] - (p3[0] - p1[0]) / 6)},${fx(p2[1] - (p3[1] - p1[1]) / 6)} ${fx(p2[0])},${fx(p2[1])}`;
  }
  return d + ' Z';
}
export function smoothOpen(P) {
  const n = P.length, q = i => P[Math.max(0, Math.min(n - 1, i))];
  let d = `M${fx(P[0][0])},${fx(P[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = q(i - 1), p1 = q(i), p2 = q(i + 1), p3 = q(i + 2);
    d += ` C${fx(p1[0] + (p2[0] - p0[0]) / 6)},${fx(p1[1] + (p2[1] - p0[1]) / 6)} ${fx(p2[0] - (p3[0] - p1[0]) / 6)},${fx(p2[1] - (p3[1] - p1[1]) / 6)} ${fx(p2[0])},${fx(p2[1])}`;
  }
  return d;
}
// resample a polyline [[x,y,age],...] to n points evenly spread along its length (age interpolated)
function resample(pts, n) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  if (L < 1) return null;
  const out = [];
  for (let k = 0; k < n; k++) {
    let want = (k / (n - 1)) * L, i = 0;
    while (i < seg.length - 1 && want > seg[i]) { want -= seg[i]; i++; }
    const f = seg[i] ? Math.min(1, want / seg[i]) : 0, A = pts[i], B = pts[i + 1];
    out.push([lerp(A[0], B[0], f), lerp(A[1], B[1], f), lerp(A[2] ?? 1, B[2] ?? 1, f)]);
  }
  return out;
}

// exhaust ribbon through [[x,y,age],...]: age 0 = fresh (thin, at the nozzle), 1 = old (wide, billowing).
// w0/w1 = half-width fresh/old; wave = how lumpy the edges get with age; t moves the billows slowly.
export function contrail(pts, { w0 = 8, w1 = 40, color = '#f4f0e6', shade = 'rgba(0,0,0,0.13)', seed = 1, t = 0, sw = 6, wave = 0.22, steps = 26, op = 1 } = {}) {
  const P = pts.length >= 2 && resample(pts, steps);
  if (!P) return '';
  const Lf = [], Rt = [], Sh = [], Hi = [];
  for (let i = 0; i < P.length; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
    const nx = -dy, ny = dx, age = clamp(P[i][2]);
    const half = lerp(w0, w1, Math.sqrt(age));
    const hl = half * (1 + wave * age * Math.sin(i * 1.7 + seed * 2.3 + t * 2.2));
    const hr = half * (1 + wave * age * Math.sin(i * 1.3 + seed * 4.1 - t * 1.9 + 1.4));
    const [x, y] = P[i];
    Lf.push([x + nx * hl, y + ny * hl]); Rt.push([x - nx * hr, y - ny * hr]);
    Sh.push([x - nx * hr * 0.15, y - ny * hr * 0.15]);
    Hi.push([x + nx * hl * 0.5, y + ny * hl * 0.5]);
  }
  // rounded caps: one point beyond each end
  const cap = (i, j, k) => { const [x, y] = P[i], [px, py] = P[j], d = Math.hypot(x - px, y - py) || 1, h = (Math.hypot(Lf[i][0] - Rt[i][0], Lf[i][1] - Rt[i][1]) / 2) * k; return [x + (x - px) / d * h, y + (y - py) / d * h]; };
  const last = P.length - 1;
  const outline = [cap(0, 1, 0.8), ...Lf, cap(last, last - 1, 0.6), ...Rt.slice().reverse()];
  let s = path(smoothClosed(outline), { fill: color, sw, op });
  s += `<path d="${smoothClosed([...Sh, ...Rt.slice().reverse()])}" fill="${shade}" opacity="${op}"/>`;
  // soft highlight along the lit side of the older part
  const k0 = Math.floor(P.length * 0.35);
  const hi = Hi.slice(0, Math.max(2, P.length - k0)).filter((_, i) => P[i][2] > 0.25);
  if (hi.length >= 2) s += path(smoothOpen(hi), { stroke: 'rgba(255,255,255,0.7)', sw: Math.max(3, w1 * 0.18), fill: 'none', op });
  return s;
}

// compatibility name used by the older shots: a ribbon instead of the old row of puffs
export function smoke(pts, o = {}) {
  return contrail(pts, { w0: o.r0 ?? 10, w1: o.r1 ?? 40, color: o.color, shade: o.shade, seed: o.seed, t: o.t });
}

// a low bank of exhaust smoke rolling out sideways from a pad (origin: ground at the rocket axis). k 0..1 grows it.
export function smokeBank(k = 1, { w = 320, h = 90, color = '#f4f0e6', t = 0, seed = 2 } = {}) {
  if (k <= 0) return '';
  const W2 = w * (0.3 + 0.7 * k), H2 = h * k, P = [];
  const n = 13;
  for (let i = 0; i <= n; i++) {
    const u = -1 + (2 * i) / n, top = Math.pow(1 - u * u, 0.6);
    P.push([u * W2, -H2 * top * (1 + 0.16 * Math.sin(i * 2.1 + seed + t * 2.5)) ]);
  }
  P.push([W2 * 0.9, 8], [-W2 * 0.9, 8]);
  let s = path(smoothClosed(P), { fill: color, sw: 6 });
  s += flat(`M${-W2 * 0.85},6 Q0,${-H2 * 0.35} ${W2 * 0.85},6 Z`, 'rgba(0,0,0,0.12)');
  return s;
}

// a jagged blast star (hot) and one ragged smoke cloud around (0,0); p 0..1.4 plays it
export function blast(p = 0, { r = 150, seed = 2, color = '#5b5a60', hot = true, t = 0 } = {}) {
  if (p <= 0 || p >= 1.4) return '';
  const op = clamp(1.4 - p), k = ease.out(clamp(p)), n = 12, P = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.2 * Math.sin(seed + i), rr = r * (0.35 + 0.65 * k) * (0.7 + 0.35 * rnd(seed + i * 3.1)) * (1 + 0.06 * Math.sin(t * 3 + i));
    P.push([Math.cos(a) * rr, Math.sin(a) * rr - 0.25 * r * k]);
  }
  let s = path(smoothClosed(P), { fill: color, sw: 6, op });
  s += `<path d="${smoothClosed(P.map(([x, y]) => [x * 0.55 + r * 0.12, y * 0.55 + r * 0.1]))}" fill="rgba(0,0,0,0.18)" opacity="${op}"/>`;
  if (hot && p < 0.7) {
    const h = r * 0.75 * (1 - p / 0.7) + r * 0.2, star = [];
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, rr = (i % 2 ? 0.45 : 1) * h * (0.85 + 0.3 * rnd(seed + i)); star.push(`${fx(Math.cos(a) * rr)},${fx(Math.sin(a) * rr)}`); }
    s += `<polygon points="${star.join(' ')}" fill="${C.orange}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    s += `<polygon points="${star.map(q => q.split(',').map(v => fx(v * 0.5)).join(',')).join(' ')}" fill="${C.yellow}"/>`;
  }
  return s;
}
export const burst = (p, o = {}) => blast(p, o);

// rising steam: wavy strokes that drift up and fade (origin at the source); p loops 0..1
export function steam(t, { n = 3, h = 160, spread = 60, seed = 1, color = '#e9e4d8' } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.9 + i / n) % 1, x = (i - (n - 1) / 2) * spread * 0.6, y = -h * ph;
    const d = `M${fx(x)},${fx(y)} c-18,-20 18,-40 0,-60 c-18,-20 18,-40 0,-60`;
    s += path(d, { stroke: INK, sw: 14, op: 0.8 * (1 - ph) }) + path(d, { stroke: color, sw: 7, op: 1 - ph });
  }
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
