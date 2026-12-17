// Flights and breakups without smoke (owner, 2026-12-10, spacex-fourth-launch: first "I don't like the circles that
// indicate the rocket smoke", then "Smoke still looks bad just remove it completely"). Nothing in the channel draws smoke,
// exhaust trails, smoke banks, puffs or steam: rockets, planes and cars show their flame or motion lines only. Where a
// picture needs a past flight's route, it is a thin dashed flight-path line (like a route on a map); a breakup or crash is
// a hot flash star with metal shards flying off (play it with the `breakup` sound of tools/audio.py).
import { C, INK, at, path, clamp, rnd, ease } from '../core.js';

const fx = v => Math.round(v * 10) / 10;
// a smooth open path through points (Catmull-Rom as cubic Beziers)
export function smoothOpen(P) {
  const n = P.length, q = i => P[Math.max(0, Math.min(n - 1, i))];
  let d = `M${fx(P[0][0])},${fx(P[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = q(i - 1), p1 = q(i), p2 = q(i + 1), p3 = q(i + 2);
    d += ` C${fx(p1[0] + (p2[0] - p0[0]) / 6)},${fx(p1[1] + (p2[1] - p0[1]) / 6)} ${fx(p2[0] - (p3[0] - p1[0]) / 6)},${fx(p2[1] - (p3[1] - p1[1]) / 6)} ${fx(p2[0])},${fx(p2[1])}`;
  }
  return d;
}

// a dashed flight-path line through [[x,y],...] (a route, not smoke): a faint INK under-stroke and light dashes.
// Draw it growing behind the flying thing (pass the points flown so far).
export function flightPath(pts, { color = '#fff7e4', sw = 8, dash = '18 16', op = 1 } = {}) {
  if (pts.length < 2) return '';
  const d = smoothOpen(pts);
  return path(d, { stroke: INK, sw: sw + 7, op: 0.3 * op, dash }) + path(d, { stroke: color, sw, dash, op });
}

// a breakup: a jagged hot flash star and n metal shards flung outwards and falling (origin 0,0); p 0..1.4 plays it.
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
