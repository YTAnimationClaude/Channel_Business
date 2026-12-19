// The two company logos of this story (OpenAI, Microsoft), hand-drawn in the channel's ink style (owner, 2026-12-08: "add the anthropic and open ai
// logos wherever you see fit"). Simplified drawings, not copies of the official artwork files.
// Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { C, INK, path, rect, circle, text, at } from '../../../engine/core.js';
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

// xAI's mark: a slanted "X" made of one long thin slash (bottom-left to top-right) and a thick stroke from the top-left
// broken by a gap where it crosses the slash. h = height. Origin = centre.
export function xaiMark(h = 100, { color = INK } = {}) {
  const k = h / 100;
  let s = path(`M${-34 * k},${50 * k} L${44 * k},${-50 * k}`, { stroke: color, sw: 9 * k, cap: 'butt' });
  s += path(`M${-44 * k},${-50 * k} L${-24 * k},${-50 * k} L${-4 * k},${-18 * k} L${-14 * k},${-4 * k} Z`, { fill: color, stroke: 'none' });
  s += path(`M${8 * k},${4 * k} L${18 * k},${-10 * k} L${46 * k},${50 * k} L${26 * k},${50 * k} Z`, { fill: color, stroke: 'none' });
  return s;
}
// xAI wordmark card: the slashed x and the letters "AI" in black on a white card (as the company writes its name). Origin = centre.
export function xaiBadge(s = 120) {
  return rect(-s * 0.9, -s / 2, s * 1.8, s, { r: s * 0.14, fill: '#ffffff', sw: Math.max(4, s * 0.05) }) + at({ x: -s * 0.38 }, xaiMark(s * 0.6)) +
    text('AI', s * 0.36, s * 0.22, { size: s * 0.62, font: 'Fredoka', weight: 700, anchor: 'middle' });
}
