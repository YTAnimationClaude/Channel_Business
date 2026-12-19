// Nvidia's mark, hand-drawn in the channel's ink style (owner, 2026-12-08: the story's companies show their real logos,
// redrawn by hand; 2026-12-12: true silhouette, proportions and colour). Simplified drawing, not a copy of the artwork file.
// The mark: a green block whose left part holds a white spiral "eye"; the eye's two lids run out past the block's
// left edge and meet in a point. Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { C, INK, path, rect, circle, text, at } from "../../../engine/core.js";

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

// OpenAI's blossom: six rounded links woven into a hexagonal knot. r = outer radius. Origin = centre.
// bg = the colour of the gaps where the links cross.
const P = { dx: 0, dy: -48, rot: 0, L: 100, Wd: 42, sw: 12, a0: -95, a1: -165 };
let clipN = 0;
export function openaiBlossom(r = 60, { color = INK, bg = '#ffffff' } = {}) {
  const k = r / 100, L = P.L * k, Wd = P.Wd * k, sw = P.sw * k;
  const link = (i) => at({ r: i * 60 }, at({ x: P.dx * k, y: P.dy * k, r: P.rot }, rect(-L / 2, -Wd / 2, L, Wd, { r: Wd / 2, stroke: bg, sw: sw * 1.9, fill: 'none' }) + rect(-L / 2, -Wd / 2, L, Wd, { r: Wd / 2, stroke: color, sw, fill: 'none' })));
  let s = '';
  for (let i = 0; i < 6; i++) s += link(i);
  // weave: the first link goes back over the last one where they cross
  const id = `oaw${clipN++}`, R = 3 * r, rad = (a) => a * Math.PI / 180;
  s += `<defs><clipPath id="${id}"><path d="M0,0 L${R * Math.cos(rad(P.a0))},${R * Math.sin(rad(P.a0))} L${R * Math.cos(rad(P.a1))},${R * Math.sin(rad(P.a1))} Z"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${link(0)}</g>`;
  return s;
}

// A round badge with the blossom (for walls, towers, kiosks). r = badge radius. Origin = centre.
export function openaiBadge(r = 70, { fill = '#ffffff' } = {}) {
  return circle(0, 0, r, { fill, sw: Math.max(4, r * 0.08) }) + openaiBlossom(r * 0.78, { bg: fill });
}

// OpenAI office wall sign: a dark band with the blossom badge and the name. Origin = centre.
export function openaiSign({ w = 400, h = 124 } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 14 }) + rect(-w / 2, -h / 2, w, h, { fill: '#2a2932', r: 14 }) +
    at({ x: -w / 2 + h / 2 + 4 }, openaiBadge(h * 0.4)) + text('OpenAI', h * 0.42, h * 0.17, { size: h * 0.46, font: 'print', fill: '#ffffff', weight: 700, ls: 2 });
}

// Microsoft's mark: four squares in a 2 x 2 grid (red, green, blue, yellow). s = side of the whole mark. Origin = centre.
export function microsoftMark(s = 100, { sw = 0 } = {}) {
  const g = s * 0.06, q = (s - g) / 2, o = -s / 2, w = sw || Math.max(3, s * 0.045);
  const sq = (x, y, fill) => rect(o + x, o + y, q, q, { fill, sw: w });
  return sq(0, 0, '#e8553a') + sq(q + g, 0, '#7cb83a') + sq(0, q + g, '#3a9be0') + sq(q + g, q + g, '#f6bb2a');
}

// A sign plaque with the four squares and the name (over a door). Origin = centre.
export function microsoftSign({ w = 560, h = 120, fill = '#fbf8f0', ink = '#3a3942' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 12 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 12 }) +
    at({ x: -w / 2 + h * 0.62 }, microsoftMark(h * 0.6)) + text('Microsoft', h * 0.5, h * 0.17, { size: h * 0.5, font: 'print', fill: ink, weight: 700, ls: 2 });
}

// A framed Microsoft plaque for an office wall: just the four squares on a light mat. Origin = centre.
export function microsoftPlaque(s = 150, { fill = '#fbf8f0' } = {}) {
  return rect(-s / 2 + 8, -s / 2 + 8, s, s, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 10 }) + rect(-s / 2, -s / 2, s, s, { fill, r: 10, sw: 6 }) + microsoftMark(s * 0.6);
}
