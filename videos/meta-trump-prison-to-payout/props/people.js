// Loose caricature of Mark Zuckerberg: the house rig plus what it has no option for: short, close-cropped dark curls
// with a straight fringe line, and (in the tee) the thin gold chain he wore in 2024-25. zuckerberg(pose, {suit}) works
// like person(cfg, pose).
import { INK, path, circle, at } from '../../../engine/core.js';
import { person, tone } from '../../../engine/character.js';
import { zuck, zuckSuit } from '../cast.js';

const HAIR = '#4a3224';
function curls(face = 0) {
  const sh = face * 10;
  const o = { fill: HAIR, sw: 6 };
  // scalloped cap: a smooth bump every few degrees along a circle of r 104 over the top of the head
  const n = 10, A0 = Math.PI * 1.04, A1 = Math.PI * 1.96;
  const pt = (a, r) => [Math.cos(a) * r + sh * 0.3, Math.sin(a) * r - 2];
  let [x0, y0] = pt(A0, 102), d = `M${x0.toFixed(1)},${y0.toFixed(1)} `;
  for (let i = 1; i <= n; i++) {
    const a = A0 + (A1 - A0) * i / n, am = A0 + (A1 - A0) * (i - 0.5) / n;
    const [x, y] = pt(a, 104), [cx, cy] = pt(am, 124);
    d += `Q${cx.toFixed(1)},${cy.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)} `;
  }
  // fringe back from right to left with little curl bumps
  const fr = [[96, -24], [80, -46], [58, -60], [34, -64], [8, -66], [-18, -66], [-44, -62], [-68, -52], [-88, -34], [-100, -14]];
  for (const [x, y] of fr) d += `Q${(x + sh - 6).toFixed(1)},${(y + 12).toFixed(1)} ${(x + sh).toFixed(1)},${y} `;
  d += 'Z';
  let s = path(d, o);
  const lo = tone(HAIR, -0.35), hi = tone(HAIR, 0.35);
  for (const [x, y, r] of [[-70, -78, 11], [-40, -100, 12], [-6, -110, 12], [30, -104, 12], [62, -86, 11], [-20, -80, 9], [14, -84, 9], [46, -70, 9], [-52, -60, 8], [84, -56, 8], [-86, -48, 8]])
    s += path(`M${x + sh - r},${y} a${r},${r} 0 1 1 ${r},${r}`, { stroke: x < 0 ? hi : lo, sw: 4, op: 0.75 });
  return s;
}
const chain = path('M-46,-282 Q-34,-236 0,-226 Q34,-236 46,-282', { stroke: '#d9b25a', sw: 5 }) +
  [-30, -12, 12, 30].map((x, i) => circle(x, [-246, -230, -230, -246][i], 3.5, { fill: '#f2d27a', stroke: 'none' })).join('');

export function zuckerberg(p = {}, { suit = false } = {}) {
  const cfg = { ...(suit ? zuckSuit : zuck), hair: 'bald', outfit: { ...(suit ? zuckSuit : zuck).outfit, print: false } };
  let s = person(cfg, p);
  if (p.view === 'back') return s;
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  s += `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})">${suit ? '' : chain}<g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${curls(p.face ?? 0)}</g></g>`;
  return s;
}
