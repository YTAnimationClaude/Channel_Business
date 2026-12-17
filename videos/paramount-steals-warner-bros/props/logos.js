// The company logos of this story, redrawn by hand in the channel's ink style (owner, 2026-12-08: the story's companies
// show their real logos where they tell whose place or product it is; 2026-12-12: they must look like the real mark).
// Simplified drawings, not copies of the official artwork. Every prop is drawn around its centre; place with at().
import { C, INK, path, rect, circle, ellipse, line, poly, text, at } from '../../../engine/core.js';

const ID = { n: 0 };

// ---------------------------------------------------------------- Netflix
// The red "N": two dark-red uprights and the bright diagonal ribbon laid over them, the bottom edge bowed like a
// banner. h = height. Origin = centre.
export function netflixN(h = 120, { sw } = {}) {
  const k = h / 200, w = 54 * k, gap = 140 * k - w, x0 = -70 * k, x1 = x0 + gap, top = -100 * k, bot = 100 * k, bow = 10 * k;
  const o = { sw: sw ?? Math.max(2.5, 5 * k) };
  // uprights (the right one's bottom curls up a touch, like the real ribbon)
  let s = path(`M${x0},${top} H${x0 + w} V${bot - bow * 0.2} Q${x0 + w * 0.5},${bot - bow * 0.6} ${x0},${bot} Z`, { fill: '#b1060f', ...o });
  s += path(`M${x1},${top} H${x1 + w} V${bot} Q${x1 + w * 0.5},${bot - bow * 0.6} ${x1},${bot - bow * 0.2} Z`, { fill: '#b1060f', ...o });
  // the diagonal ribbon from the top of the left upright to the bottom of the right one
  s += path(`M${x0},${top} H${x0 + w} L${x1 + w},${bot} Q${x1 + w * 0.5},${bot - bow * 0.6} ${x1},${bot - bow * 0.2} Z`, { fill: '#e50914', ...o });
  // a faint shadow where the ribbon crosses the uprights
  s += path(`M${x0 + w},${top + 4 * k} L${x0 + w + 16 * k},${top + 46 * k}`, { stroke: 'rgba(0,0,0,0.25)', sw: 6 * k });
  return s;
}
// A black tile with the N (app icon look): for walls, signs and a badge. s = side. Origin = centre.
export function netflixTile(s = 120, { fill = '#141414' } = {}) {
  return rect(-s / 2, -s / 2, s, s, { fill, r: s * 0.16, sw: Math.max(4, s * 0.05) }) + netflixN(s * 0.72, { sw: 0 });
}
// The NETFLIX wordmark: bright red letters, the band bowed (taller at the ends). w = width. Origin = centre.
export function netflixWord(w = 420, { fill = '#e50914' } = {}) {
  const size = w * 0.27;
  // condensed heavy capitals, like the real wordmark
  let s = at({ sx: 0.72, sy: 1 }, text('NETFLIX', 0, size * 0.36, { size, font: 'caption', weight: 700, fill, outline: INK, ow: size * 0.07, ls: size * 0.02 }));
  return s;
}

// ---------------------------------------------------------------- Warner Bros.
// The WB shield: wide top with two shoulders and a dip in the middle, sides curving in to a point. Blue field,
// gold rim, white "W" and "B". h = height. Origin = centre.
export function shieldPath(h) {
  const k = h / 200;
  const P = (x, y) => `${x * k},${y * k}`;
  return `M${P(-80, -92)} Q${P(-40, -104)} ${P(0, -86)} Q${P(40, -104)} ${P(80, -92)} C${P(86, -20)} ${P(80, 50)} ${P(0, 100)} C${P(-80, 50)} ${P(-86, -20)} ${P(-80, -92)} Z`;
}
export function wbShield(h = 140, { field = '#1d5bbf', rim = '#e3b341', letters = '#fbf8f0', sw } = {}) {
  const k = h / 200;
  let s = path(shieldPath(h), { fill: rim, sw: sw ?? Math.max(3, 6 * k) });
  s += at({ s: 0.86, y: -2 * k }, path(shieldPath(h), { fill: field, stroke: 'none' }));
  // the W (wide, with the middle peak) and the B, set close like the mark
  const o = { fill: letters, stroke: INK, sw: Math.max(2, 3.5 * k) };
  const W_ = [[-66, -60], [-40, -60], [-30, -8], [-18, -44], [-2, -44], [8, -8], [18, -60], [42, -60], [22, 26], [2, 26], [-10, -14], [-24, 26], [-44, 26]];
  s += path('M' + W_.map(([x, y]) => `${x * k},${y * k}`).join(' L') + ' Z', o);
  s += path(`M${10 * k},${-6 * k} H${38 * k} C${60 * k},${-6 * k} ${60 * k},${22 * k} ${42 * k},${26 * k} C${64 * k},${30 * k} ${62 * k},${64 * k} ${36 * k},${64 * k} H${10 * k} Z`, o);
  s += path(`M${24 * k},${6 * k} H${36 * k} C${44 * k},${6 * k} ${44 * k},${20 * k} ${36 * k},${20 * k} H${24 * k} Z M${24 * k},${32 * k} H${36 * k} C${46 * k},${32 * k} ${46 * k},${52 * k} ${36 * k},${52 * k} H${24 * k} Z`, { fill: field, stroke: INK, sw: Math.max(1.5, 2.5 * k) });
  return s;
}

// ---------------------------------------------------------------- Paramount
// The mountain inside its ring of stars: a dark blue disc, the snowy peak, 22 small stars on an arc, and the
// "Paramount" script across the mountain. r = radius of the badge. Origin = centre.
export function paramountBadge(r = 90, { field = '#0a3a8c', word = true, ring = true, sw } = {}) {
  const k = r / 100;
  let s = circle(0, 0, r, { fill: field, sw: sw ?? Math.max(3, 6 * k) });
  // mountain: main peak a little left of centre, a lower shoulder on the right
  s += path(`M${-92 * k},${46 * k} L${-34 * k},${-16 * k} L${-8 * k},${-50 * k} L${18 * k},${-14 * k} L${36 * k},${-24 * k} L${92 * k},${46 * k} Z`, { fill: '#5d8fd6', stroke: 'none' });
  // snow and ridges
  s += path(`M${-24 * k},${-36 * k} L${-8 * k},${-50 * k} L${8 * k},${-28 * k} L${0},${-30 * k} L${-6 * k},${-22 * k} L${-14 * k},${-30 * k} Z`, { fill: '#fbf8f0', stroke: 'none' });
  s += path(`M${-8 * k},${-50 * k} L${-20 * k},${0} L${-36 * k},${40 * k} M${36 * k},${-24 * k} L${44 * k},${10 * k}`, { stroke: '#2d5fae', sw: 4 * k });
  // ring of stars: an arc over the top, open at the bottom
  if (ring) for (let i = 0; i < 22; i++) {
    const a = Math.PI * (0.92 + (i / 21) * 1.16), rr = 78 * k;
    s += star(Math.cos(a) * rr, Math.sin(a) * rr, 6.5 * k);
  }
  if (word) s += text('Paramount', 0, 32 * k, { size: 36 * k, font: 'hand', weight: 700, fill: '#fbf8f0' });
  return s;
}
function star(x, y, r) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ',' + (y + Math.sin(a) * q).toFixed(1); }
  return path(d + 'Z', { fill: '#fbf8f0', stroke: 'none' });
}
// A flag-sized version: just the mountain and stars on blue (for banners where a disc would look odd). w x h, origin = centre.
export function paramountBanner(w = 220, h = 150) {
  return rect(-w / 2, -h / 2, w, h, { fill: '#0a3a8c', stroke: 'none' }) + at({ s: Math.min(w, h * 1.2) / 200 }, paramountBadge(90, { word: false, sw: 0, field: '#0a3a8c' }));
}

// ---------------------------------------------------------------- HBO
// HBO: heavy black H and B, then the O as a ring with a dot in its middle. h = letter height. Origin = centre.
export function hboMark(h = 80, { fill = '#1c1b22', bg = '#fbf8f0' } = {}) {
  const k = h / 100, o = { fill, stroke: 'none' };
  let s = '';
  // H
  s += rect(-150 * k, -50 * k, 24 * k, 100 * k, o) + rect(-104 * k, -50 * k, 24 * k, 100 * k, o) + rect(-130 * k, -12 * k, 30 * k, 22 * k, o);
  // B
  s += path(`M${-66 * k},${-50 * k} H${-24 * k} C${8 * k},${-50 * k} ${8 * k},${-6 * k} ${-12 * k},${-2 * k} C${12 * k},${2 * k} ${12 * k},${50 * k} ${-24 * k},${50 * k} H${-66 * k} Z`, o);
  s += path(`M${-44 * k},${-30 * k} H${-28 * k} C${-16 * k},${-30 * k} ${-16 * k},${-12 * k} ${-28 * k},${-12 * k} H${-44 * k} Z M${-44 * k},${8 * k} H${-26 * k} C${-12 * k},${8 * k} ${-12 * k},${30 * k} ${-26 * k},${30 * k} H${-44 * k} Z`, { fill: bg, stroke: 'none' });
  // O: ring with a dot
  s += circle(60 * k, 0, 50 * k, o) + circle(60 * k, 0, 27 * k, { fill: bg, stroke: 'none' }) + circle(60 * k, 0, 10 * k, o);
  return at({ x: 20 * k }, s);
}

// ---------------------------------------------------------------- CNN
// CNN: the red block with the white, ink-edged joined letters. w = width. Origin = centre.
export function cnnLogo(w = 200, { sw } = {}) {
  const h = w * 0.5;
  return rect(-w / 2, -h / 2, w, h, { fill: '#cc0000', r: h * 0.08, sw: sw ?? Math.max(3, w * 0.025) }) +
    text('CNN', 0, h * 0.27, { size: h * 0.78, font: 'caption', weight: 700, fill: '#fbf8f0', outline: INK, ow: h * 0.08, ls: -w * 0.01 });
}

// ---------------------------------------------------------------- Oracle
// ORACLE: red capitals (Larry Ellison's company). w = width. Origin = centre.
export function oracleWord(w = 260, { fill = '#c74634' } = {}) {
  const size = w * 0.26;
  return text('ORACLE', 0, size * 0.36, { size, font: 'caption', weight: 700, fill, ls: size * 0.06 });
}
