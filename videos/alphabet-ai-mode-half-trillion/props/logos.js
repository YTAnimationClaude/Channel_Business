// Google's marks for "alphabet-ai-mode-half-trillion", redrawn by hand in the channel's ink style (owner, 2026-12-08:
// the story's companies show their real logos where they tell whose place or product it is; 2026-12-12: the logo must
// look like the real mark). Simplified drawings, not copies of the official artwork files.
// Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { INK, at, path, rect, text } from '../../../engine/core.js';

export const GC = { blue: '#4285f4', red: '#ea4335', yellow: '#fbbc05', green: '#34a853' };

const P = (a, r) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r];
const f = v => Math.round(v * 100) / 100;
// annular sector from angle a0 to a1 (degrees, SVG: 0 = right, clockwise), outer R, inner r
function sector(a0, a1, R, r) {
  const [x0, y0] = P(a0, R), [x1, y1] = P(a1, R), [x2, y2] = P(a1, r), [x3, y3] = P(a0, r), big = a1 - a0 > 180 ? 1 : 0;
  return `M${f(x0)},${f(y0)} A${R},${R} 0 ${big} 1 ${f(x1)},${f(y1)} L${f(x2)},${f(y2)} A${r},${r} 0 ${big} 0 ${f(x3)},${f(y3)} Z`;
}

// The four-colour "G". R = outer radius. Origin = centre. The outline is drawn once around the whole letter
// (fat strokes first, fills on top), so the colours meet without ink seams, like the real mark.
export function googleG(R = 100, { sw } = {}) {
  const w = R * 0.4, r = R - w, k = sw ?? Math.max(3, R * 0.07);
  // the crossbar: from just right of the centre out to the rim, sitting on the centre line
  const barTop = -w * 0.5, barBot = w * 0.5, bx0 = R * 0.02;
  const bar = `M${f(bx0)},${f(barTop)} L${f(Math.sqrt(R * R - barTop * barTop))},${f(barTop)} A${R},${R} 0 0 1 ${f(R)},0 L${f(R)},${f(barBot)} L${f(bx0)},${f(barBot)} Z`;
  const parts = [
    [sector(-0.5, 44, R, r), GC.blue], [bar, GC.blue],
    [sector(44, 138, R, r), GC.green],
    [sector(138, 212, R, r), GC.yellow],
    [sector(212, 316, R, r), GC.red],
  ];
  let s = '';
  for (const [d] of parts) s += path(d, { stroke: INK, sw: k * 2, fill: INK });
  for (const [d, c] of parts) s += path(d, { fill: c, stroke: c, sw: 1.5 });
  return s;
}

// The "Google" wordmark in its six colours (rounded sans like the real one). size = cap height-ish font size.
// Origin = centre of the baseline.
export function googleWord(size = 120, { ink = INK, ow } = {}) {
  const cols = [GC.blue, GC.red, GC.yellow, GC.blue, GC.green, GC.red];
  const letters = 'Google'.split('');
  // advance widths for Fredoka SemiBold, in em
  const adv = [0.74, 0.6, 0.6, 0.6, 0.27, 0.58];
  const total = adv.reduce((a, b) => a + b, 0) * size;
  let x = -total / 2, s = '';
  letters.forEach((ch, i) => {
    s += text(ch, x + adv[i] * size / 2, 0, { size, font: 'Fredoka', weight: 600, fill: cols[i], outline: ink, ow: ow ?? size * 0.09 });
    x += adv[i] * size;
  });
  return s;
}

// A round white badge with the G (for a lapel, a phone icon, an app tile). r = badge radius. Origin = centre.
export function googleBadge(r = 60, { fill = '#ffffff', sw } = {}) {
  return at({}, rect(-r, -r, 2 * r, 2 * r, { r, fill, sw: sw ?? Math.max(4, r * 0.09) }) + googleG(r * 0.62, { sw: Math.max(2, r * 0.045) }));
}

// Building sign: a white panel with the wordmark. Origin = centre.
export function googleSign({ w = 560, h = 170, fill = '#fbfbf8', size } = {}) {
  return rect(-w / 2 + 10, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 18 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 18 }) +
    at({ y: h * 0.2 }, googleWord(size ?? h * 0.62));
}

// Nvidia's mark, simplified: the green "eye" panel (a white swirl that wraps round a green centre) beside the NVIDIA
// wordmark. h = height of the green panel. Origin = centre of the whole sign.
export function nvidiaEye(h = 100) {
  const k = h / 100, g = '#76b900';
  let s = rect(-50 * k, -50 * k, 100 * k, 100 * k, { fill: g, sw: 5 * k, r: 4 * k });
  // the white lens: an almond eye drawn as two arcs, opened on the right like the real swirl
  s += path(`M${-44 * k},${4 * k} C${-24 * k},${-30 * k} ${18 * k},${-36 * k} ${42 * k},${-8 * k} C${20 * k},${-24 * k} ${-14 * k},${-20 * k} ${-30 * k},${4 * k} C${-14 * k},${26 * k} ${18 * k},${28 * k} ${36 * k},${14 * k} C${16 * k},${40 * k} ${-24 * k},${36 * k} ${-44 * k},${4 * k} Z`, { fill: '#ffffff', stroke: 'none' });
  s += path(`M${-18 * k},${4 * k} C${-8 * k},${-12 * k} ${12 * k},${-14 * k} ${22 * k},${-2 * k} C${10 * k},${-6 * k} ${-4 * k},${-4 * k} ${-8 * k},${6 * k} C${0},${14 * k} ${10 * k},${14 * k} ${16 * k},${10 * k} C${6 * k},${22 * k} ${-12 * k},${18 * k} ${-18 * k},${4 * k} Z`, { fill: '#ffffff', stroke: 'none' });
  return s;
}
export function nvidiaSign({ w = 520, h = 130, fill = '#1c1b22' } = {}) {
  return rect(-w / 2 + 10, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 14 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 14 }) +
    at({ x: -w / 2 + h * 0.62 }, nvidiaEye(h * 0.7)) + text('NVIDIA', h * 0.42, h * 0.2, { size: h * 0.52, font: 'Fredoka', weight: 700, fill: '#ffffff', ls: 3 });
}
