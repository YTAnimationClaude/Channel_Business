// The two company logos of this story (Nvidia, Valeo), hand-drawn in the channel's ink style (owner, 2026-12-08: real
// logos where they tell whose place or product it is; 2026-12-12: true silhouette, proportions and colour). Simplified
// drawings, not copies of the official artwork files. Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { INK, path, rect, ellipse, circle, line, text, at } from '../../../engine/core.js';

export const NV_GREEN = '#76b900';
export const VALEO_GREEN = '#82d000';

// Nvidia's eye: a green block whose left part holds a white almond "eye" with a green spiral; the eye's outer
// edge reaches out past the block on the left. s = height of the mark (width 1.4 s). Origin = centre.
export function nvidiaEye(s = 100, { outline = true } = {}) {
  const k = s / 100, sw = outline ? Math.max(2.5, 4 * k) : 0, o = outline ? { sw } : { stroke: 'none' };
  // the solid green block: right part of the mark
  let g = rect(-30 * k, -50 * k, 100 * k, 100 * k, { fill: NV_GREEN, ...o });
  // the eye's outer edge: a green almond reaching out to the left
  g += path(`M${-70 * k},${0} C${-50 * k},${-34 * k} ${-14 * k},${-46 * k} ${24 * k},${-38 * k} L${24 * k},${38 * k} C${-14 * k},${46 * k} ${-50 * k},${34 * k} ${-70 * k},${0} Z`, { fill: NV_GREEN, ...o });
  // the white lens: a thinner band inside it
  g += path(`M${-58 * k},${0} C${-42 * k},${-22 * k} ${-12 * k},${-30 * k} ${16 * k},${-24 * k} L${16 * k},${24 * k} C${-12 * k},${30 * k} ${-42 * k},${22 * k} ${-58 * k},${0} Z`, { fill: '#ffffff', stroke: 'none' });
  // the spiral: a green swirl from the top right round the left, and a green core
  g += path(`M${12 * k},${-15 * k} C${-10 * k},${-21 * k} ${-36 * k},${-12 * k} ${-36 * k},${1 * k} C${-36 * k},${15 * k} ${-10 * k},${18 * k} ${4 * k},${9 * k}`, { stroke: NV_GREEN, sw: 8 * k, fill: 'none' });
  g += path(`M${-20 * k},${1 * k} C${-14 * k},${-8 * k} ${2 * k},${-10 * k} ${12 * k},${-4 * k} L${12 * k},${6 * k} C${2 * k},${10 * k} ${-14 * k},${9 * k} ${-20 * k},${1 * k} Z`, { fill: NV_GREEN, stroke: 'none' });
  return g;
}

// The full Nvidia logo: eye + NVIDIA wordmark with a clear gap, about 4.1 h wide. h = height of the eye.
// Origin = centre of the whole lockup. ink = wordmark colour (dark on light backgrounds, white on dark ones).
export function nvidiaLogo(h = 80, { ink = INK, word = true } = {}) {
  if (!word) return nvidiaEye(h);
  const x0 = -2.05 * h;
  return at({ x: x0 + 0.7 * h }, nvidiaEye(h)) + text('NVIDIA', x0 + 1.4 * h + 0.24 * h, h * 0.27, { size: h * 0.74, font: 'caption', weight: 700, fill: ink, ls: h * 0.03, anchor: 'start' });
}

// A dark Nvidia sign plate (over a door, on a wall). Origin = centre.
export function nvidiaSign({ w = 340, h = 110, fill = '#24232b' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 12 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 12 }) +
    nvidiaLogo(h * 0.54, { ink: '#ffffff' });
}

// Valeo's wordmark: lower-case "valeo" in bright green. h = cap-free letter height scale. Origin = centre.
export function valeoLogo(h = 80, { color = VALEO_GREEN, outline = '' } = {}) {
  return text('valeo', 0, h * 0.36, { size: h * 1.1, font: 'caption', weight: 700, fill: color, ls: -h * 0.02, ...(outline ? { outline, ow: h * 0.08 } : {}) });
}

// A light Valeo sign plate. Origin = centre.
export function valeoSign({ w = 300, h = 110, fill = '#fbf8f0' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 12 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 12 }) + valeoLogo(h * 0.6);
}

// A small German flag on a short pole (black, red, gold stripes), waving. Origin = foot of the pole.
export function deFlag({ pole = 150, w = 120, h = 76, t = 0 } = {}) {
  const wv = Math.sin(t * 3) * 5, y0 = -pole;
  const band = (i, fill) => path(`M4,${y0 + i * h / 3} Q${w / 2},${y0 + i * h / 3 - wv} ${w},${y0 + i * h / 3 + wv * 0.4} L${w},${y0 + (i + 1) * h / 3 + wv * 0.4} Q${w / 2},${y0 + (i + 1) * h / 3 - wv} 4,${y0 + (i + 1) * h / 3} Z`, { fill, stroke: 'none' });
  return line(0, 0, 0, y0 - 10, { sw: 7 }) + band(0, '#1c1b22') + band(1, '#dd3b2f') + band(2, '#f2c230') +
    path(`M4,${y0} Q${w / 2},${y0 - wv} ${w},${y0 + wv * 0.4} L${w},${y0 + h + wv * 0.4} Q${w / 2},${y0 + h - wv} 4,${y0 + h} Z`, { fill: 'none', sw: 5 }) + circle(0, y0 - 12, 8, { fill: '#d9b25a', sw: 4 });
}
