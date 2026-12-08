// Long-form helpers (horizontal 1920 x 1080 videos; script.json has "format": "wide").
// The look follows the owner's reference videos: no word-by-word captions; spoken dialogue appears as a
// handwritten subtitle or in a speech bubble; black cards with handwritten white text mark the title and time jumps.
import { W, H, INK, FONT, esc, ramp, ease, typed, rect, text } from './core.js';

// Handwritten subtitle for a spoken line of dialogue. Centre-bottom by default; pass y for another height.
export function subtitle(str, o = {}) {
  if (!str) return '';
  const size = o.size || 62, y = o.y ?? H - 120, x = o.x ?? W / 2, max = o.maxChars || 58;
  const words = String(str).split(' '), rows = ['']; // wrap on words
  for (const w of words) { if ((rows[rows.length - 1] + ' ' + w).trim().length > max) rows.push(w); else rows[rows.length - 1] = (rows[rows.length - 1] + ' ' + w).trim(); }
  const lh = size * 1.08, y0 = y - (rows.length - 1) * lh;
  return rows.map((r, i) => `<text x="${x}" y="${(y0 + i * lh).toFixed(1)}" font-family="${FONT.hand}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${o.fill || '#ffffff'}" stroke="${INK}" stroke-width="${size * 0.16}" stroke-linejoin="round" paint-order="stroke fill" opacity="${o.op ?? 1}">${esc(r)}</text>`).join('');
}

// Subtitle that follows narration timing: shows `str` word by word from t0 (seconds, scene time) until t1.
export function spoken(str, t, t0, t1, o = {}) {
  if (t < t0 - 0.05 || t > t1 + (o.hold ?? 0.35)) return '';
  const n = String(str).split(' ').length, k = Math.max(1, Math.ceil(n * ramp(t, t0, Math.max(t0 + 0.2, t1 - 0.25), ease.linear)));
  return subtitle(String(str).split(' ').slice(0, k).join(' '), o);
}

// Black card with handwritten white text that writes itself in (title card, "Six months later...").
export function card(str, t, o = {}) {
  const size = o.size || 84, cps = o.cps || 26;
  const shown = o.instant ? str : typed(str, t, o.t0 ?? 0.15, cps);
  const rows = String(shown).split('\n'), lh = size * 1.25, y0 = H / 2 - ((String(str).split('\n').length - 1) * lh) / 2 + size * 0.3;
  return rect(-10, -10, W + 20, H + 20, { fill: o.bg || '#000000', stroke: 'none' }) +
    rows.map((r, i) => `<text x="${W / 2}" y="${(y0 + i * lh).toFixed(1)}" font-family="${FONT.hand}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${o.fill || '#ffffff'}">${esc(r)}</text>`).join('');
}

// A big figure that counts up (cold-open statistics). value(t) should already be eased by the caller.
export function bigNumber(label, value, o = {}) {
  const color = o.color || '#8fd14f', x = o.x ?? W / 2, y = o.y ?? H / 2;
  return (label ? text(label, x, y - 120, { font: 'hand', weight: 700, size: o.labelSize || 90, fill: color }) : '') +
    text(value, x, y + 40, { font: 'hand', weight: 700, size: o.size || 170, fill: color });
}

// ---- dialogue driven by the narration timings ----
// The spoken line (of the given ids) that is being said at ctx.T, or null. A line stays "on" for `hold` s after its last word.
export function activeLine(ctx, ids, hold = 0.3) {
  for (const id of ids) { const l = ctx.n.lines.find(x => x.id === id); if (l && ctx.T >= l.start - 0.05 && ctx.T <= l.end + hold) return l; }
  return null;
}
// Handwritten subtitle of whichever of these dialogue lines is being spoken now, written word by word with the voice.
export function lineSub(ctx, ids, o = {}) {
  const l = activeLine(ctx, ids, o.hold ?? 0.3); if (!l) return '';
  const said = l.words.filter(w => ctx.T >= w.start - 0.04).map(w => w.w);
  return subtitle(said.join(' '), o);
}
// 0..1 mouth openness for a character who speaks line `id` (0 when that line is not being spoken).
export function mouth(ctx, id) {
  const l = ctx.n.lines.find(x => x.id === id); if (!l || ctx.T < l.start || ctx.T > l.end) return 0;
  const w = l.words.find(w => ctx.T >= w.start && ctx.T <= w.end); if (!w) return 0.08;
  return 0.25 + 0.75 * Math.abs(Math.sin((ctx.T - w.start) * 16));
}
