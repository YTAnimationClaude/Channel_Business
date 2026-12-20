// Tesla's logo, redrawn by hand in our style (docs/STYLE.md, Lettering: real silhouette, proportions and colour):
// the stylised "T" whose crossbar is a bow curving down at both tips, a thinner arc above it, and a stem with a flared
// top that sits just under the crossbar (a small gap) and tapers to a point. Tesla red #e31937 or white on red.
import { C, INK, path, rect, circle, at } from '../../../engine/core.js';

export const TESLA_RED = '#e31937';

// The bare mark. Origin = centre; h = total height (about 0.92 of the width).
export function teslaT(h = 100, { color = TESLA_RED, sw = 0, stroke = INK } = {}) {
  const k = h / 200;
  const o = { fill: color, stroke: sw ? stroke : 'none', sw: sw };
  // the thin upper arc
  const arc = 'M-104,-86 C-60,-104 60,-104 104,-86 C98,-80 96,-78 92,-74 C52,-88 -52,-88 -92,-74 C-96,-78 -98,-80 -104,-86 Z';
  // the crossbar: a bow, its tips curling down
  const bar = 'M-108,-66 C-62,-84 62,-84 108,-66 C104,-58 98,-50 90,-44 C82,-52 70,-56 58,-58 C30,-62 -30,-62 -58,-58 C-70,-56 -82,-52 -90,-44 C-98,-50 -104,-58 -108,-66 Z';
  // the stem with a flared top, tapering to a point
  const stem = 'M-40,-52 C-20,-55 20,-55 40,-52 C30,-46 20,-40 15,-30 L8,90 C6,98 2,102 0,104 C-2,102 -6,98 -8,90 L-15,-30 C-20,-40 -30,-46 -40,-52 Z';
  return at({ s: k }, path(arc, o) + path(bar, o) + path(stem, o));
}

// A round badge: the white T on Tesla red, ink rim. Origin = centre.
export function teslaBadge(r = 60, { fill = TESLA_RED, mark = '#ffffff' } = {}) {
  return circle(0, 0, r, { fill, sw: Math.max(4, r * 0.08) }) + teslaT(r * 1.2, { color: mark });
}

// A wall sign: the red T on a white panel. Origin = centre.
export function teslaSign({ w = 220, h = 240, fill = '#fbf8f0' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 10, w, h, { r: 18, fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { r: 18, fill, sw: 7 }) + teslaT(h * 0.7);
}

// The Texas flag (colours and star only): blue hoist band with a white five-point star, white over red. Origin = top-left
// of the cloth; wave (0..1) bends the fly edge.
export function texasFlag(w = 300, h = 200, { t = 0, wave = 1 } = {}) {
  const b = Math.sin(t * 2.4) * 10 * wave;
  const cloth = (y0, y1, x0, x1) => `M${x0},${y0 + (x0 / w) * b} C${x0 + (x1 - x0) * 0.33},${y0 - b * 0.5} ${x0 + (x1 - x0) * 0.66},${y0 + b} ${x1},${y0 + b} L${x1},${y1 + b} C${x0 + (x1 - x0) * 0.66},${y1 + b} ${x0 + (x1 - x0) * 0.33},${y1 - b * 0.5} ${x0},${y1 + (x0 / w) * b} Z`;
  let s = path(cloth(0, h / 2, w / 3, w), { fill: '#fbf8f0', stroke: 'none' }) + path(cloth(h / 2, h, w / 3, w), { fill: '#c8232c', stroke: 'none' });
  s += path(`M0,0 L${w / 3},0 L${w / 3},${h} L0,${h} Z`, { fill: '#1f3f8a', stroke: 'none' });
  const R = h * 0.2, cx = w / 6, cy = h / 2;
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.4 : R; return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`; });
  s += path('M' + pts.join(' L') + ' Z', { fill: '#fbf8f0', sw: 3 });
  s += path(cloth(0, h, 0, w), { sw: 6 });
  return s;
}

// The Delaware state flag, colours and shape only (colonial blue field, a buff diamond; no emblem). Origin = top-left.
export function delawareFlag(w = 260, h = 170, { t = 0 } = {}) {
  const b = Math.sin(t * 2.1) * 8;
  let s = path(`M0,0 C${w * 0.33},${-b * 0.5} ${w * 0.66},${b} ${w},${b} L${w},${h + b} C${w * 0.66},${h + b} ${w * 0.33},${h - b * 0.5} 0,${h} Z`, { fill: '#3b6aa0', sw: 6 });
  s += path(`M${w / 2},${h * 0.16 + b * 0.4} L${w * 0.78},${h / 2 + b * 0.5} L${w / 2},${h * 0.84 + b * 0.6} L${w * 0.22},${h / 2 + b * 0.2} Z`, { fill: '#e3c99a', sw: 4 });
  return s;
}
