// Logos for "spacex-75-billion-ipo", redrawn by hand in our ink style (no image files): the SpaceX wordmark with its
// trajectory swoosh through the X, the Nasdaq wordmark, the xAI mark and the Aramco wordmark. Each is drawn where it
// tells whose place or product it is (the rocket, the exchange tower, the data hall, the oil tower), never as branding.
import { INK, path, rect, circle, text, at, line, flat } from '../../../engine/core.js';

// SpaceX wordmark: squared geometric capitals S P A C E, then an X whose rising stroke is a long tapering arc
// (the "trajectory") that sweeps from under the E up past the top right. Origin = centre of the word; h = cap height.
export function spacexLogo(h = 60, { color = INK, outline = '' } = {}) {
  const sw = h * 0.2, w = h * 1.0, gap = h * 0.36, step = w + gap;
  const x0 = -(5 * step + w * 1.05) / 2, y0 = -h / 2;
  const L = (i) => x0 + i * step;
  const P = (x, y) => `${(x).toFixed(1)},${(y).toFixed(1)}`;
  const top = y0 + sw / 2, bot = y0 + h - sw / 2, mid = y0 + h / 2;
  const d = [];
  // S
  { const a = L(0) + sw / 2, b = L(0) + w - sw / 2; d.push(`M${P(b, top)} H${a.toFixed(1)} V${mid.toFixed(1)} H${b.toFixed(1)} V${bot.toFixed(1)} H${a.toFixed(1)}`); }
  // P
  { const a = L(1) + sw / 2, b = L(1) + w - sw / 2; d.push(`M${P(a, bot + sw / 2)} V${top.toFixed(1)} H${b.toFixed(1)} V${mid.toFixed(1)} H${a.toFixed(1)}`); }
  // A (pointed, with a bar)
  { const a = L(2) + sw * 0.4, b = L(2) + w - sw * 0.4, c = L(2) + w / 2; d.push(`M${P(a, y0 + h)} L${P(c, y0 + sw * 0.3)} L${P(b, y0 + h)}`); d.push(`M${P(a + w * 0.2, y0 + h * 0.66)} H${(b - w * 0.2).toFixed(1)}`); }
  // C
  { const a = L(3) + sw / 2, b = L(3) + w; d.push(`M${P(b, top)} H${a.toFixed(1)} V${bot.toFixed(1)} H${b.toFixed(1)}`); }
  // E
  { const a = L(4) + sw / 2, b = L(4) + w; d.push(`M${P(b, top)} H${a.toFixed(1)} V${bot.toFixed(1)} H${b.toFixed(1)} M${P(a, mid)} H${(b - w * 0.12).toFixed(1)}`); }
  const X = L(5), xw = w * 1.05;
  const strokes = d.join(' ') + ` M${P(X + sw * 0.3, y0 + sw * 0.3)} L${P(X + xw - sw * 0.3, y0 + h)}`;
  // the swoosh: from below-left of the X (under the E), curving up through the X and past its top right, tapering
  const sx0 = X - w * 1.5, sy0 = y0 + h * 1.12, ex = X + xw + w * 0.65, ey = y0 - h * 0.55;
  const swoosh = `M${P(sx0, sy0)} C${P(X - w * 0.2, y0 + h * 1.05)} ${P(X + xw * 0.55, y0 + h * 0.25)} ${P(ex, ey)}` +
    ` C${P(X + xw * 0.45, y0 - h * 0.08)} ${P(X - w * 0.35, y0 + h * 0.8)} ${P(sx0, sy0)} Z`;
  let s = '';
  if (outline) s += path(strokes, { stroke: outline, sw: sw + h * 0.14, cap: 'square' }) + path(swoosh, { fill: outline, stroke: outline, sw: h * 0.14 });
  s += `<path d="${strokes}" fill="none" stroke="${color}" stroke-width="${sw.toFixed(1)}" stroke-linejoin="miter" stroke-linecap="butt"/>`;
  s += `<path d="${swoosh}" fill="${color}" stroke="none"/>`;
  return s;
}

// Nasdaq wordmark: "Nasdaq" in lower case with a capital N, and the three slanted bars of its chevron mark before it.
// Origin = centre. h = letter height.
export function nasdaqLogo(h = 60, { color = INK, mark = '#0996c7' } = {}) {
  let s = '';
  const mx = -h * 2.35;
  // the chevron: two short slanted bars meeting a longer one (a stylised rising "N")
  s += path(`M${mx - h * 0.55},${h * 0.42} L${mx - h * 0.2},${-h * 0.42} L${mx + h * 0.06},${-h * 0.42} L${mx - h * 0.29},${h * 0.42} Z`, { fill: mark, stroke: 'none' });
  s += path(`M${mx - h * 0.12},${h * 0.42} L${mx + h * 0.23},${-h * 0.42} L${mx + h * 0.49},${-h * 0.42} L${mx + h * 0.14},${h * 0.42} Z`, { fill: mark, stroke: 'none', op: 0.75 });
  s += text('Nasdaq', mx + h * 0.66, h * 0.4, { size: h * 1.3, font: 'Fredoka', weight: 600, fill: color, anchor: 'start' });
  return s;
}

// xAI wordmark (the 2023-2026 mark, before the July 2026 SpaceXAI rename): geometric, built from slanted solid
// strokes: an "x" of one thick back-slash stroke and one thin forward stroke that runs on past the cap height, an "A"
// drawn as two slanted legs meeting in a point with no crossbar, and a plain upright bar for the "I".
// Origin = centre. h = cap height.
export function xaiLogo(h = 60, { color = INK } = {}) {
  const P = (pts) => `<path d="M${pts.map(([x, y]) => `${(x * h).toFixed(1)},${(y * h).toFixed(1)}`).join(' L')} Z" fill="${color}"/>`;
  const y0 = -0.5, y1 = 0.5, t = 0.19;     // top, bottom, thick stroke width (in h)
  let s = '';
  // x: thick "\" stroke
  s += P([[-1.32, y0], [-1.32 + t * 1.15, y0], [-0.62, y1], [-0.62 - t * 1.15, y1]]);
  // x: thin "/" stroke, longer, running above the cap line
  s += P([[-1.36, y1], [-1.36 + 0.09, y1], [-0.5, y0 - 0.32], [-0.5 - 0.09, y0 - 0.32]]);
  // A: two legs meeting in a point, no crossbar
  s += P([[-0.36, y1], [-0.36 + t * 1.1, y1], [0.06 + t * 0.55, y0], [0.06 - t * 0.55, y0]]);
  s += P([[0.06 - t * 0.55, y0], [0.06 + t * 0.55, y0], [0.48, y1], [0.48 - t * 1.1, y1]]);
  // I
  s += P([[0.72, y0], [0.72 + t, y0], [0.72 + t, y1], [0.72, y1]]);
  return at({ x: 0.2 * h }, s);
}

// Aramco wordmark: lower-case "aramco" and its round star mark in blue and green. Origin = centre. h = letter height.
export function aramcoLogo(h = 60, { color = '#24436b', mark = true } = {}) {
  let s = '';
  if (mark) {
    const cx = -h * 2.25, r = h * 0.62;
    s += circle(cx, 0, r, { fill: '#fff', stroke: 'none' });
    // a four-armed spark, half blue half green
    s += path(`M${cx},${-r} C${cx + r * 0.15},${-r * 0.15} ${cx + r * 0.15},${-r * 0.15} ${cx + r},0 C${cx + r * 0.15},${r * 0.15} ${cx + r * 0.15},${r * 0.15} ${cx},${r} Z`, { fill: '#00a3e0', stroke: 'none' });
    s += path(`M${cx},${-r} C${cx - r * 0.15},${-r * 0.15} ${cx - r * 0.15},${-r * 0.15} ${cx - r},0 C${cx - r * 0.15},${r * 0.15} ${cx - r * 0.15},${r * 0.15} ${cx},${r} Z`, { fill: '#84bd00', stroke: 'none' });
  }
  s += text('aramco', -h * 1.4, h * 0.38, { size: h * 1.25, font: 'Fredoka', weight: 600, fill: color, anchor: 'start' });
  return s;
}
