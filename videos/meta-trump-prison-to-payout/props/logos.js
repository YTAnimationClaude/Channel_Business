// The companies' marks, redrawn by hand in INK outline (CLAUDE.md, logos; docs/STYLE.md, Lettering).
// Meta: the blue "infinity" ribbon, taller at its outer ends, lighter blue on the right loop as on the real mark.
// Facebook: the blue disc with the white lowercase f whose foot runs off the bottom of the disc.
import { C, INK, path, circle, rect, text, at, clipRect } from '../../../engine/core.js';

export const META_BLUE = '#0668e1', META_BLUE2 = '#0a84ff', FB_BLUE = '#0866ff';

// Meta mark. Origin = centre; h = height. One ribbon traced as a figure eight whose outer ends rise a little taller
// (the real mark's lobes lean outward); ink under, blue over, the right loop a lighter blue.
function metaPts(k) {
  const pts = [];
  for (let i = 0; i <= 96; i++) {
    const u = (i / 96) * Math.PI * 2, x = Math.sin(u), y = Math.sin(u) * Math.cos(u);
    pts.push([x * 92 * k, (-y * 1.55 * 52 - Math.abs(x) * x * x * 0 - Math.abs(x) * 10 + 6) * k]);
  }
  return pts;
}
export function metaMark(h = 100, { outline = true, mono = null } = {}) {
  const k = h / 100, sw = 21 * k, P = metaPts(k);
  const d = (a, b) => 'M' + P.slice(a, b + 1).map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' L');
  const right = d(0, 48), left = d(48, 96);
  let s = '';
  if (outline) s += path(right, { stroke: INK, sw: sw + 10 * k }) + path(left, { stroke: INK, sw: sw + 10 * k });
  s += path(left, { stroke: mono || META_BLUE, sw }) + path(right, { stroke: mono || META_BLUE2, sw });
  // the crossing: the right ribbon passes over, as on the real mark
  s += path(d(44, 52), { stroke: mono || META_BLUE2, sw });
  return s;
}
// "Meta" word mark next to the mark. Origin = centre of the whole sign line.
export function metaLogo(h = 80, { word = true, ink = INK } = {}) {
  if (!word) return metaMark(h);
  return at({ x: -h * 1.05 }, metaMark(h)) + text('Meta', h * 0.05, h * 0.36, { size: h * 1.0, font: 'print', fill: ink, anchor: 'start', weight: 700 });
}
// Facebook badge. Origin = centre; r = radius.
export function fbBadge(r = 60, { sw = 6 } = {}) {
  const k = r / 60;
  const [d, id] = clipRect(-r, -r, 2 * r, 2 * r, r);
  const f = `M${8 * k},${62 * k} L${8 * k},${4 * k} L${26 * k},${4 * k} L${29 * k},${-16 * k} L${8 * k},${-16 * k} L${8 * k},${-28 * k} C${8 * k},${-36 * k} ${12 * k},${-40 * k} ${20 * k},${-40 * k} L${30 * k},${-40 * k} L${30 * k},${-58 * k} L${16 * k},${-58 * k} C${-4 * k},${-58 * k} ${-14 * k},${-46 * k} ${-14 * k},${-28 * k} L${-14 * k},${-16 * k} L${-30 * k},${-16 * k} L${-30 * k},${4 * k} L${-14 * k},${4 * k} L${-14 * k},${62 * k} Z`;
  return d + circle(0, 0, r, { fill: FB_BLUE, stroke: 'none' }) + `<g clip-path="url(#${id})">${path(f, { fill: '#ffffff', stroke: 'none' })}</g>` + circle(0, 0, r, { sw });
}
