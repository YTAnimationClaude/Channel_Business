// The poster picture shared by the first shot and the loop shot: Carolyn at her drafting table with the finished
// pencil tick on the board, Knight beside it holding out her pay, a $35 tag hanging from the board.
import { W, H, C, INK, at, path, rect, circle, line, text, lerp, clamp, ease, ramp } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { bill } from '../../../engine/props/money.js';
import { studioSet } from '../props/sets.js';
import { draftingTable, swooshSketch, pencil } from '../props/items.js';
import { twinkle } from '../props/ui.js';
import { knight, carolyn } from '../cast.js';

export const P = { floorY: 1270, tableX: 540, tableY: 1400, tableS: 1.25 };

// the shoe outline Carolyn drew over (board-local: origin at the board centre)
export const shoeUnderlay = (op = 0.35) => at({ op }, path('M-230,90 L230,90 C250,90 252,60 236,54 C230,10 180,-10 120,-26 C60,-40 0,-60 -40,-90 C-70,-110 -110,-112 -140,-100 C-190,-80 -220,-20 -236,40 C-246,70 -244,90 -230,90 Z', { stroke: '#9a9aa6', sw: 5, dash: '14 10' }));

// st: { clock, tagK (tag bounce 0..1), billK (bills pop), shine, lookK }
export function poster(st = {}) {
  const c = st.clock ?? 0, { floorY } = P;
  let s = studioSet({ t: c, floorY, pinned: 8, crossed: 0 });
  // the drafting table with the tick on the board
  const top = shoeUnderlay(0.3) + at({ x: 0, y: -8, s: 1.18 }, swooshSketch({ p: 1, sw: 9 }));
  s += at({ x: P.tableX, y: P.tableY, s: P.tableS }, draftingTable({ top, t: c }));
  // twinkles around the sketch
  for (const [dx, dy, r, ph] of [[-330, -1000, 26, 0], [200, -1100, 20, 1.9], [-360, -820, 16, 3.3]]) s += at({ x: P.tableX + dx, y: P.tableY + dy, s: 0.7 + 0.3 * Math.sin(c * 5 + ph) }, twinkle(r));
  // the $35 tag hangs on a string from the board's top-right corner
  const sw = Math.sin(c * 2.2) * 3 + (st.tagK || 0) * 10 * Math.sin(c * 14);
  const tagX = P.tableX + 262 * P.tableS, tagY = P.tableY - 806 * P.tableS;
  s += path(`M${tagX},${tagY} q30,40 10,90`, { sw: 5 });
  s += at({ x: tagX + 10, y: tagY + 88, r: -8 + sw, s: 1.25 + 0.2 * (st.tagK || 0) },
    path('M-34,0 L34,0 L60,40 L60,150 L-60,150 L-60,40 Z', { fill: '#f6e8c0' }) + circle(0, 22, 10, { fill: '#fbf8f0', sw: 4 }) +
    text('$35', 0, 110, { size: 64, font: 'marker', fill: C.red }));
  // Carolyn on the left, pencil raised, proud
  const fl = st.flourish || 0, fx = 150 + 40 * Math.sin(fl * Math.PI * 2) * Math.sin(fl * Math.PI), fy = -330 - 50 * Math.sin(fl * Math.PI);
  const cp = { ...idle(c, 2), face: 0.45, lookX: 0.8, lookY: -0.3, mood: 'happy', mouth: fl > 0 && fl < 1 ? 'grin' : undefined, armL: 'hip', armR: [fx, fy], lean: 2 };
  s += at({ x: 185, y: P.tableY + 40, s: 1.5 }, carolyn(cp));
  s += at({ x: 185 + fx * 1.5, y: P.tableY + 40 + fy * 1.5, r: -60 + 25 * Math.sin(fl * Math.PI * 3), s: 0.6 }, pencil({}));
  // Knight on the right, holding out three bills
  const bk = st.billK ?? 1;
  const rc = st.reach || 0;
  const kp = { ...idle(c, 5), face: -0.4, lookX: -0.7, lookY: -0.2, mood: 'happy', mouth: rc > 0.3 ? 'grin' : 'smile', armL: [-150 - 50 * rc, -250 - 20 * rc], armR: 'hip', lean: -4 * rc };
  s += at({ x: 885, y: P.tableY + 40, s: 1.5 }, person(knight, kp));
  const bx = 885 - (150 + 50 * rc) * 1.5, by = P.tableY + 40 - (250 + 20 * rc) * 1.5;
  for (const [dx, dy, r] of [[-30, -18, -18], [-10, -6, -6], [10, 4, 8]]) s += at({ x: bx + dx * bk, y: by + dy * bk, r: r * bk, s: 0.8 + 0.2 * bk }, bill({ w: 150, h: 74 }));
  return s;
}
