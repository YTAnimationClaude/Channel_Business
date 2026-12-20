// Logos and flags for "ea-55-billion-buyout", redrawn by hand in INK outline (docs/STYLE.md, Lettering).
// Each is drawn around its centre (origin = centre) unless a comment says otherwise.
import { C, INK, at, rect, circle, line, path, poly, flat, clipPathD } from '../../../engine/core.js';

// The EA mark: the circled italic monogram, an E made of three stacked bars with no stem (like a slanted Ξ) and an
// A with no crossbar (a slanted Λ). d = diameter. fg = letters, bg = disc.
export function eaLogo(d = 200, { bg = '#1c1b22', fg = '#fbf8f0', ring = true, sw } = {}) {
  const r = d / 2, k = d / 200, sk = 0.26;                 // sk = italic slant (x shift per unit of y)
  const P = (x, y) => [(x * 1.12 - 12 - y * sk) * k, y * 1.12 * k];
  const bar = (x0, x1, y0, y1) => poly([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)], { fill: fg, stroke: 'none' });
  let s = circle(0, 0, r, { fill: bg, sw: sw ?? Math.max(3, 6 * k) });
  if (ring) s += circle(0, 0, r - 9 * k, { stroke: fg, sw: 3.2 * k, op: 0.85 });
  // E: top and bottom bars long, middle bar a little shorter
  s += bar(-66, 4, -40, -24) + bar(-60, -6, -8, 8) + bar(-72, -2, 24, 40);
  // A: two legs meeting at a sharp top, open at the bottom
  s += poly([P(26, 40), P(48, -40), P(70, -40), P(92, 40), P(74, 40), P(59, -14), P(44, 40)], { fill: fg, stroke: 'none' });
  return s;
}

// A plain shield/badge with the EA disc, for the wall plaque and the pedestal (w x h, origin centre).
export function eaPlaque(w = 220, h = 220, { face = '#c9a24a', disc = '#1c1b22' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: face, r: 18, sw: 7 });
  s += rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, { r: 12, stroke: '#7d5f22', sw: 4 });
  s += eaLogo(Math.min(w, h) * 0.72, { bg: disc });
  return s;
}

// Flag of Saudi Arabia, simplified: green field, a white line of script (drawn as a flowing hand stroke, not
// readable text) and a white sword under it. w x h, origin centre.
export function saudiFlag(w = 150, h = 100, { sw = 5 } = {}) {
  const k = w / 150;
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#0f7a3e', sw });
  const sc = { stroke: '#fbf8f0', sw: 3.6 * k, fill: 'none' };
  s += path(`M${-48 * k},${-6 * k} q6,-16 12,-2 q4,10 10,-10 q4,14 12,0 q6,-12 10,4 q6,-14 12,-4 q8,-12 14,2 q6,10 14,-12`, sc);
  s += path(`M${-44 * k},${-20 * k} l2,-8 M${-14 * k},${-22 * k} l0,-9 M${12 * k},${-20 * k} l3,-8 M${34 * k},${-22 * k} l0,-8`, sc);
  // sword: blade with a curved tip to the left, hilt on the right
  s += path(`M${-46 * k},${22 * k} L${36 * k},${22 * k} M${-46 * k},${22 * k} q-6,-6 -2,-12`, { stroke: '#fbf8f0', sw: 4.2 * k });
  s += line(36 * k, 15 * k, 36 * k, 29 * k, { stroke: '#fbf8f0', sw: 4 * k }) + line(36 * k, 22 * k, 48 * k, 22 * k, { stroke: '#fbf8f0', sw: 5 * k });
  return s;
}

// Flag of the United States, simplified: 13 stripes, a blue canton with rows of white dots. w x h, origin centre.
export function usFlag(w = 150, h = 100, { sw = 5 } = {}) {
  const [defs, id] = clipPathD(`M${-w / 2},${-h / 2} H${w / 2} V${h / 2} H${-w / 2} Z`);
  let inner = rect(-w / 2, -h / 2, w, h, { fill: '#fbf8f0', stroke: 'none' });
  const sh = h / 13;
  for (let i = 0; i < 13; i += 2) inner += rect(-w / 2, -h / 2 + i * sh, w, sh, { fill: '#c8342e', stroke: 'none' });
  const cw = w * 0.42, ch = sh * 7;
  inner += rect(-w / 2, -h / 2, cw, ch, { fill: '#2a3f7a', stroke: 'none' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) inner += circle(-w / 2 + cw * (0.12 + c * 0.19), -h / 2 + ch * (0.15 + r * 0.23), Math.max(1.6, w / 75), { fill: '#fbf8f0', stroke: 'none' });
  return defs + `<g clip-path="url(#${id})">${inner}</g>` + rect(-w / 2, -h / 2, w, h, { sw });
}

// A small table flag on a stand: origin = the base on the table. kind 'saudi' | 'us'. wave = 0..1 flutter.
export function tableFlag(kind = 'us', { h = 170, w = 96, wave = 0 } = {}) {
  const fh = w * 0.66;
  let s = rect(-26, -10, 52, 12, { fill: '#c9a24a', r: 5, sw: 4 }) + line(0, -10, 0, -h, { sw: 5 }) + circle(0, -h - 6, 7, { fill: '#c9a24a', sw: 3 });
  const f = kind === 'saudi' ? saudiFlag(w, fh, { sw: 4 }) : usFlag(w, fh, { sw: 4 });
  s += at({ x: w / 2 + 2, y: -h + fh / 2 + 4, sy: 1 + Math.sin(wave * 6.28) * 0.04, r: Math.sin(wave * 6.28) * 2 }, f);
  return s;
}

// A tiny flag lapel pin (origin centre).
export const flagPin = (kind = 'us', w = 34) => at({ r: -4 }, kind === 'saudi' ? saudiFlag(w, w * 0.66, { sw: 2.5 }) : usFlag(w, w * 0.66, { sw: 2.5 }));
