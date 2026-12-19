// Spirit Airlines' mark, redrawn by hand in the channel's style (owner, 2026-12-08: the story's companies show their real
// logos, redrawn; 2026-12-12: true silhouette, proportions and colour). The real mark is the word "spirit" in heavy,
// rounded, lowercase letters, black on Spirit's bright yellow (or yellow / white on black). Drawn here with the house's
// heavy rounded face, tightly spaced, never a copied artwork file. Origin = centre of the baseline.
import { INK, rect, text, at } from '../../../engine/core.js';

export const SPIRIT_YELLOW = '#ffe100';

// the wordmark; h = x-height-ish size (font size). fill = letter colour
export function spiritWord(h = 100, { fill = INK, outline = null, ow } = {}) {
  return text('spirit', 0, 0, { size: h * 1.25, font: 'caption', weight: 700, fill, ls: -h * 0.04, outline, ow });
}

// a yellow sign with the black wordmark (counter, gate, building). Origin = centre.
export function spiritSign({ w = 420, h = 140, fill = SPIRIT_YELLOW, ink = INK, glow = 0 } = {}) {
  let s = rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 14 });
  if (glow) s += rect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, { fill: fill, stroke: 'none', r: 24, op: 0.25 * glow });
  s += rect(-w / 2, -h / 2, w, h, { fill, r: 14 });
  s += at({ y: h * 0.2 }, spiritWord(h * 0.5, { fill: ink }));
  return s;
}
