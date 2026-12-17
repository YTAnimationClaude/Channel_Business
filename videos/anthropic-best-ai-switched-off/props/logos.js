// The two company logos, hand-drawn in the channel's ink style (owner, 2026-12-08: "add the anthropic and open ai
// logos wherever you see fit"). Simplified drawings, not copies of the official artwork files.
// Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { C, INK, path, rect, circle, text, at } from '../../../engine/core.js';

// Anthropic's monogram: a bold "A" and a backslash beside it ("A\"). h = height in px. Origin = centre.
export function anthropicMark(h = 100, { color = INK } = {}) {
  const k = h / 100, sw = 19 * k;
  const o = { stroke: color, sw, fill: 'none', cap: 'butt' };
  return path(`M${-62 * k},${50 * k} L${-22 * k},${-50 * k} L${18 * k},${50 * k}`, { ...o }) +
    path(`M${-44 * k},${18 * k} L${0},${18 * k}`, { ...o }) +
    path(`M${22 * k},${-50 * k} L${62 * k},${50 * k}`, { ...o });
}

// The Anthropic logo: the monogram and the name. size = letter height. Origin = centre.
export function anthropicLogo(size = 50, { color = INK, word = true } = {}) {
  if (!word) return anthropicMark(size * 1.05, { color });
  const wW = size * 5.6;   // approximate width of the word at this size
  return at({ x: -wW / 2 - size * 0.25 }, anthropicMark(size * 1.05, { color })) +
    text('ANTHROPIC', size * 0.95, size * 0.36, { size, font: 'print', fill: color, weight: 700, ls: size * 0.08 });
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

// A framed Anthropic plaque for an office wall: the monogram over the name. Origin = centre, about 230 x 180.
export function anthropicPlaque({ w = 230, h = 180, fill = '#f3e9d6', rim = '#d27a52' } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 12 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 12 }) +
    rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, { stroke: rim, sw: 4, r: 8 }) +
    at({ y: -h * 0.12 }, anthropicMark(h * 0.42)) + text('ANTHROPIC', 0, h * 0.33, { size: h * 0.17, font: 'print', fill: INK, weight: 700, ls: 2 });
}

// The sign on the rival's glass tower: a dark band with the blossom badge and the name. Origin = centre.
export function openaiSign({ w = 400, h = 124 } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 14 }) + rect(-w / 2, -h / 2, w, h, { fill: '#2a2932', r: 14 }) +
    at({ x: -w / 2 + h / 2 + 4 }, openaiBadge(h * 0.4)) + text('OpenAI', h * 0.42, h * 0.17, { size: h * 0.46, font: 'print', fill: '#ffffff', weight: 700, ls: 2 });
}
