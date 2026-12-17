// Nvidia's mark, hand-drawn in the channel's ink style (owner, 2026-12-08: the story's companies show their real logos,
// redrawn by hand; 2026-12-12: true silhouette, proportions and colour). Simplified drawing, not a copy of the artwork file.
// The mark: a green block whose left part holds a white spiral "eye"; the eye's two lids run out past the block's
// left edge and meet in a point. Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { INK, path, rect, text, at } from '../../../engine/core.js';

export const NV_GREEN = '#76b900';

// s = height of the green block. Origin = centre of the whole mark (eye + block).
export function nvidiaEye(s = 100, { green = NV_GREEN, white = '#ffffff', outline = true } = {}) {
  const k = s / 100, f = v => Math.round(v * k * 10) / 10;
  const fx = v => f(v < -20 ? -20 + (v + 20) * 0.62 : v);   // x: the eye runs out past the block by about 45% of its width
  // the block spans x -20..90 (110 wide, 100 tall); the eye's point sits at x -95
  const block = rect(f(-20), f(-50), f(110), f(100), { fill: green, stroke: outline ? INK : 'none', sw: Math.max(3, 5 * k), r: f(3) });
  // outer eye (lids), from the point at the left to the block's middle
  const lids = `M${fx(-95)},${f(0)} C${fx(-60)},${f(-46)} ${fx(10)},${f(-58)} ${fx(52)},${f(-30)} L${fx(52)},${f(30)} C${fx(10)},${f(58)} ${fx(-60)},${f(46)} ${fx(-95)},${f(0)} Z`;
  // the white of the eye: a lens inside the lids, open to the right where the spiral curls in
  const whiteLens = `M${fx(-74)},${f(0)} C${fx(-48)},${f(-34)} ${fx(4)},${f(-42)} ${fx(40)},${f(-20)} C${fx(14)},${f(-30)} ${fx(-26)},${f(-22)} ${fx(-36)},${f(2)} C${fx(-28)},${f(22)} ${fx(4)},${f(30)} ${fx(30)},${f(22)} C${fx(4)},${f(40)} ${fx(-48)},${f(34)} ${fx(-74)},${f(0)} Z`;
  // the spiral's inner curl (green) and the pupil hook (white)
  const pupil = `M${fx(-18)},${f(2)} C${fx(-14)},${f(-12)} ${fx(8)},${f(-14)} ${fx(16)},${f(-4)} C${fx(6)},${f(-8)} ${fx(-4)},${f(-4)} ${fx(-6)},${f(4)} C${fx(-4)},${f(10)} ${fx(6)},${f(12)} ${fx(12)},${f(8)} C${fx(4)},${f(18)} ${fx(-20)},${f(16)} ${fx(-18)},${f(2)} Z`;
  return path(lids, { fill: green, stroke: outline ? INK : 'none', sw: Math.max(3, 5 * k) }) + block +
    path(lids, { fill: green, stroke: 'none' }) +
    path(whiteLens, { fill: white, stroke: 'none' }) + path(pupil, { fill: white, stroke: 'none' });
}

// The full logo: eye mark and the NVIDIA wordmark to its right. h = height of the mark. Origin = centre.
export function nvidiaLogo(h = 100, { ink = INK, green = NV_GREEN, white = '#ffffff' } = {}) {
  return at({ x: -h * 1.55 }, nvidiaEye(h, { green, white })) +
    text('NVIDIA', h * 0.75, h * 0.3, { size: h * 0.8, font: 'caption', weight: 700, fill: ink, ls: h * 0.02 });
}

// A wall sign: dark panel with the logo in white letters (the company's own building). Origin = centre.
export function nvidiaSign({ w = 560, h = 150, fill = '#1f1e26' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 12 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 12 }) +
    at({ x: 0, s: 1 }, nvidiaLogo(h * 0.52, { ink: '#ffffff', white: fill }));
}
