// Small staging helpers for this video: camera, name tags with arrows, date tags, sweat drops, dust.
import { W, H, C, INK, at, cam, path, circle, text, rect, flat, pop, clamp, ease, ramp, rnd } from '../../../engine/core.js';
import { nameTag } from '../../../engine/character.js';
import { labelTag } from '../../../engine/props/stagecraft.js';

// camera that zooms about the frame point (fx, fy) without moving it; dx/dy pan
export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// name tag with a hand-drawn arrow from the label at (x, y) to (ax, ay); k = pop scale
export function tag(str, x, y, ax, ay, k = 1, o = {}) {
  if (k <= 0) return '';
  const size = o.size || 52, lines = String(str).split('\n');
  const sx = o.fromX ?? x, sy = o.fromY ?? (ay > y ? y + 26 + (lines.length - 1) * size * 0.95 : y - size * 0.95);
  const mx = (sx + ax) / 2 + (o.bend ?? 40), my = (sy + ay) / 2;
  const ang = Math.atan2(ay - my, ax - mx), hl = 26;
  const head = `M${ax - Math.cos(ang - 0.5) * hl},${ay - Math.sin(ang - 0.5) * hl} L${ax},${ay} L${ax - Math.cos(ang + 0.5) * hl},${ay - Math.sin(ang + 0.5) * hl}`;
  const arrow = path(`M${sx},${sy} Q${mx},${my} ${ax},${ay}`, { stroke: '#fff', sw: 16 }) + path(head, { stroke: '#fff', sw: 16 }) +
    path(`M${sx},${sy} Q${mx},${my} ${ax},${ay}`, { sw: 7 }) + path(head, { sw: 7 });
  const label = lines.map((l, i) => nameTag(l, 0, i * size * 0.95, { size: i ? size * 0.8 : size })).join('');
  return at({ x, y, s: k }, at({ x: -x, y: -y }, arrow), label);
}

// date / fact tag (pill) popping in at t0
export const dateTag = (str, x, y, t, t0, o = {}) => { const k = pop(t, t0, 0.34); return k > 0 ? at({ x, y, s: k }, labelTag(str, { size: o.size || 58, fill: o.fill || C.red, rot: o.rot ?? -6, color: o.color })) : ''; };

// big marker word popping in (e.g. "$0")
export const bigWord = (str, x, y, t, t0, o = {}) => { const k = pop(t, t0, 0.32); return k > 0 ? at({ x, y, s: k, r: o.rot || 0 }, text(str, 0, 0, { size: o.size || 150, font: 'marker', fill: o.fill || '#fff', outline: INK, ow: o.ow || 20 })) : ''; };

// sweat drops around a head (head centre hx, hy in frame px; s = character scale)
export const sweatDrops = (hx, hy, s, t, n = 2, k = 1) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? -1 : 1, ph = (t * 0.9 + i * 0.37) % 1;
    out += at({ x: hx + side * (90 + i * 6) * s, y: hy + (-70 + i * 26 + ph * 50) * s, s: s * k * 0.95 }, path('M0,-14 q-12,20 0,28 q12,-8 0,-28 Z', { fill: '#9fd3ee', sw: 4 }));
  }
  return out;
};

// "?" marks floating around a point
export const qMarks = (x, y, t, t0, n = 3, size = 90) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const k = pop(t, t0 + i * 0.12, 0.3); if (k <= 0) continue;
    const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.75, r = 130 + 10 * Math.sin(t * 3 + i);
    s += at({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r * 0.8, s: k, r: (i - 1) * 12 }, text('?', 0, 0, { size, font: 'marker', fill: C.yellow, outline: INK, ow: 14 }));
  }
  return s;
};

// a dust puff (p 0..1) around a point
export const dust = (x, y, p, o = {}) => {
  if (p <= 0 || p >= 1) return '';
  let s = '';
  for (let i = 0; i < (o.n || 7); i++) {
    const a = Math.PI + (i / ((o.n || 7) - 1)) * Math.PI, r = (o.r || 140) * ease.out(p);
    s += circle(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 0.35, (o.size || 34) * (1 - p) + 6, { fill: o.color || '#e9e2d2', sw: 4, op: 1 - p });
  }
  return s;
};

// motion lines behind something moving left->right (x, y = trailing edge)
export const speedLines = (x, y, k = 1, n = 4, len = 120) => {
  let s = '';
  for (let i = 0; i < n; i++) s += path(`M${x - 20 - (i % 2) * 30},${y - 60 + i * 40} h${-len * k}`, { sw: 7, op: 0.6 * k });
  return s;
};
