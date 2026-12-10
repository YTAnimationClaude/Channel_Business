// Smoke, exhaust and steam (owner, 2026-12-10, spacex-fourth-launch: "I don't like the circles that indicate the rocket
// smoke"). Smoke is one continuous ribbon that widens and billows with age (contrail), a low bank rolling out over the
// ground (smokeBank), one ragged cloud with a hot blast star (blast), or wavy rising strokes (steam); never rows or
// rings of circles. All take a time or progress parameter; none reads a clock.
import { C, INK, path, flat, clamp, lerp, rnd, ease } from '../core.js';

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
