// Small staging helpers for this video: camera, big words, sweat drops, dust, sparkles, speed lines.
import { W, H, C, INK, at, cam, path, circle, text, rect, flat, pop, clamp, ease, ramp, rnd } from '../../../engine/core.js';

// camera that zooms about the frame point (fx, fy) without moving it; dx/dy pan
export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// big marker word popping in at t0 (the key amount, once)
export const bigWord = (str, x, y, t, t0, o = {}) => { const k = pop(t, t0, 0.32); return k > 0 ? at({ x, y, s: k, r: o.rot || 0 }, text(str, 0, 0, { size: o.size || 150, font: 'marker', fill: o.fill || '#fff', outline: INK, ow: o.ow || 20 })) : ''; };

// sweat drops around a head (head centre hx, hy in frame px; s = character scale)
export const sweatDrops = (hx, hy, s, t, n = 2) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? -1 : 1, ph = (t * 0.9 + i * 0.37) % 1;
    out += at({ x: hx + side * (90 + i * 6) * s, y: hy + (-70 + i * 26 + ph * 50) * s, s: s * 0.95 }, path('M0,-14 q-12,20 0,28 q12,-8 0,-28 Z', { fill: '#9fd3ee', sw: 4 }));
  }
  return out;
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

// four-point twinkle
export const twinkle = (r = 30, fill = '#fffbe6') => path(`M0,${-r} Q${r * 0.18},${-r * 0.18} ${r},0 Q${r * 0.18},${r * 0.18} 0,${r} Q${-r * 0.18},${r * 0.18} ${-r},0 Q${-r * 0.18},${-r * 0.18} 0,${-r} Z`, { fill, sw: 4 });

// little motion marks (short arcs) beside something that wiggles or shrugs
export const wiggleMarks = (x, y, k = 1, side = 1) => k <= 0 ? '' : at({ x, y, s: k }, path(`M${side * 10},-30 q${side * 22},10 ${side * 26},34 M${side * 30},-50 q${side * 30},16 ${side * 34},52`, { sw: 6, op: 0.8 }));

// motion lines behind something moving left->right (x, y = trailing edge)
export const speedLines = (x, y, k = 1, n = 4, len = 120) => {
  let s = '';
  for (let i = 0; i < n; i++) s += path(`M${x - 20 - (i % 2) * 30},${y - 60 + i * 40} h${-len * k}`, { sw: 7, op: 0.6 * k });
  return s;
};
