// The story's two company logos, redrawn by hand in the channel's ink style (owner, 2026-12-08: real logos where they
// tell whose place or product it is). Anthropic: the "A\" monogram and the name (as in the earlier Anthropic videos).
// Amazon: the lowercase black wordmark with the orange smile arrow running from under the "a" to under the "z".
// Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { INK, path, rect, text, at } from '../../../engine/core.js';

export const AMZ_ORANGE = '#ff9900';
export const CLAY = '#d97757', CREAM = '#f3ead8';

// Anthropic's monogram: a bold "A" and a backslash beside it. h = height in px. Origin = centre.
export function anthropicMark(h = 100, { color = INK } = {}) {
  const k = h / 100, sw = 19 * k;
  const o = { stroke: color, sw, fill: 'none', cap: 'butt' };
  return path(`M${-62 * k},${50 * k} L${-22 * k},${-50 * k} L${18 * k},${50 * k}`, o) +
    path(`M${-44 * k},${18 * k} L0,${18 * k}`, o) +
    path(`M${22 * k},${-50 * k} L${62 * k},${50 * k}`, o);
}

// The monogram and the name side by side. size = letter height. Origin = centre.
export function anthropicLogo(size = 50, { color = INK } = {}) {
  const wW = size * 5.6;
  return at({ x: -wW / 2 - size * 0.25 }, anthropicMark(size * 1.05, { color })) +
    text('ANTHROPIC', size * 0.95, size * 0.36, { size, font: 'print', fill: color, weight: 700, ls: size * 0.08 });
}

// A cream sign board with the Anthropic logo and a clay inner rim. Origin = centre.
export function anthropicSign({ w = 420, h = 96, size = 54 } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 12 }) + rect(-w / 2, -h / 2, w, h, { fill: CREAM, r: 12 }) +
    rect(-w / 2 + 11, -h / 2 + 11, w - 22, h - 22, { stroke: CLAY, sw: 4, r: 7 }) + at({ x: 8 }, anthropicLogo(size * 0.8));
}

// Amazon's smile arrow alone: from (x0) under the "a" sweeping down and up to the arrowhead under the "z".
// w = span. Origin = left end of the smile (top of the stroke).
export function amazonSmile(w = 300, { color = AMZ_ORANGE, sw } = {}) {
  const k = w / 300, s = sw ?? 15 * k;
  const ex = w * 0.93, ey = -10 * k;
  let o = path(`M0,0 C${w * 0.28},${36 * k} ${w * 0.66},${34 * k} ${ex},${ey}`, { stroke: color, sw: s, fill: 'none' });
  // the arrowhead: a short barb hooked up-right at the end
  o += path(`M${ex - 26 * k},${ey - 8 * k} L${ex + 8 * k},${ey - 4 * k} L${ex - 2 * k},${ey + 24 * k}`, { stroke: color, sw: s * 0.82, fill: 'none' });
  return o;
}

// Amazon's wordmark: lowercase "amazon" in black with the orange smile beneath it. size = letter height.
// Origin = centre of the word.
export function amazonLogo(size = 80, { ink = INK, smile = AMZ_ORANGE, outline = null } = {}) {
  const w = size * 3.05;   // measured width of "amazon" in Fredoka 700 at this size
  let s = text('amazon', 0, size * 0.32, { size, font: 'Fredoka', weight: 700, fill: ink, ls: -size * 0.02, outline: outline || undefined, ow: outline ? size * 0.12 : undefined });
  s += at({ x: -w * 0.44, y: size * 0.5 }, amazonSmile(w * 0.8, { color: smile, sw: size * 0.13 }));
  return s;
}

// A cardboard parcel side with the smile printed on it (Amazon's boxes carry the smile, not the word). Origin = centre
// of the front face. w x h front, d = depth of the top.
export function amazonBox({ w = 360, h = 250, d = 80, open = 0, tape = true } = {}) {
  const col = '#c99a62', top = '#dbb07a', side = '#a87a48';
  let s = '';
  s += path(`M${-w / 2},${-h / 2} L${-w / 2 + d * 0.6},${-h / 2 - d * 0.6} L${w / 2 + d * 0.6},${-h / 2 - d * 0.6} L${w / 2},${-h / 2} Z`, { fill: top, sw: 6 });
  s += path(`M${w / 2},${-h / 2} L${w / 2 + d * 0.6},${-h / 2 - d * 0.6} L${w / 2 + d * 0.6},${h / 2 - d * 0.6} L${w / 2},${h / 2} Z`, { fill: side, sw: 6 });
  s += rect(-w / 2, -h / 2, w, h, { fill: col, sw: 6 });
  if (tape && open < 0.05) s += path(`M${-w / 2 + d * 0.3},${-h / 2 - d * 0.3} L${w / 2 + d * 0.3},${-h / 2 - d * 0.3}`, { stroke: '#e9d3a8', sw: 16, op: 0.9 });
  // the smile printed on the front
  s += at({ x: -w * 0.3, y: -h * 0.05 }, amazonSmile(w * 0.6, { color: INK, sw: w * 0.04 }));
  // flaps opening
  if (open > 0) {
    const a = open * 110;
    s += at({ x: -w / 2 + d * 0.3, y: -h / 2 - d * 0.3, r: -a }, rect(0, -6, w * 0.5, 12, { fill: top, sw: 5 }));
    s += at({ x: w / 2 + d * 0.3, y: -h / 2 - d * 0.3, r: a }, rect(-w * 0.5, -6, w * 0.5, 12, { fill: top, sw: 5 }));
  }
  return s;
}
