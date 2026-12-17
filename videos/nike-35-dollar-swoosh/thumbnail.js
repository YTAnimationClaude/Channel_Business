// nike-35-dollar-swoosh: the custom thumbnail (CLAUDE.md, "Thumbnails"): the student and Knight face to face, the
// pencil Swoosh between them on a big sheet with its $35 tag, her pencil on one side, his three bills on the other,
// and below them the shoe it ended up on, with the finished red Swoosh.
// Not part of the video. Render: node tools/render.cjs videos/nike-35-dollar-swoosh --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { C, INK, at, path, rect, circle, ellipse, text, flat } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { bill } from '../../engine/props/money.js';
import { studioSet } from './props/sets.js';
import { sketchSheet, pencil, runningShoe, swoosh } from './props/items.js';
import { twinkle } from './props/ui.js';
import { knight, carolyn } from './cast.js';

export function thumbnail() {
  let s = studioSet({ t: 0.6, pinned: 8 });
  s += rect(-300, -300, 1700, 2600, { fill: '#1c1b22', stroke: 'none', op: 0.18 });
  // spotlight onto the sheet
  s += flat('M470,-300 L610,-300 L900,1300 L180,1300 Z', '#fff6c8', 0.28);
  const py = 1800, ps = 2.05;
  // Carolyn (left) holds the sheet's left edge and raises her pencil; Knight (right) holds out the bills
  s += at({ x: 215, y: py, s: ps }, carolyn({ face: 0.6, lookX: 1, lookY: -0.1, mood: 'happy', mouth: 'grin', legs: false, lean: 4, armL: 'hip', armR: [140, -430] }));
  s += at({ x: 215 + 140 * ps, y: py - 430 * ps, r: -70, s: 0.75 }, pencil({}));
  s += at({ x: 865, y: py, s: ps }, person(knight, { face: -0.6, lookX: -1, lookY: -0.1, mood: 'happy', mouth: 'smirk', legs: false, lean: -4, armL: [-170, -330], armR: 'hip' }));
  const bx = 865 - 170 * ps, by = py - 330 * ps;
  for (const [dx, dy, r] of [[-40, -24, -20], [-14, -8, -6], [12, 6, 10]]) s += at({ x: bx + dx, y: by + dy, r, s: 1.25 }, bill({ w: 150, h: 74 }));
  // a desk front across the bottom (they sit behind it)
  s += rect(-300, 1560, 1700, 50, { fill: C.wood }) + rect(-300, 1610, 1700, 600, { fill: C.woodDark });
  // what the sketch became: a white running shoe with the red Swoosh, standing on the desk
  s += ellipse(540, 1592, 400, 34, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  s += at({ x: 540, y: 1590, r: -2 }, runningShoe({ w: 800, col: '#fbf8f0', trim: C.blue, side: at({ x: -10, y: -6, s: 0.65 }, swoosh({ col: C.red, flip: true, sw: 8 })) }));
  // the sketch, big, between them
  s += at({ x: 540, y: 560, r: -3 }, sketchSheet({ w: 700, h: 440, kind: 'tick' }) + circle(-300, -195, 13, { fill: C.red, sw: 4 }) + circle(300, -195, 13, { fill: C.red, sw: 4 }));
  // the $35 tag on a string from the sheet's corner
  s += path('M820,360 q40,40 20,110', { sw: 6 });
  s += at({ x: 845, y: 465, r: -10, s: 1.6 }, path('M-34,0 L34,0 L60,40 L60,150 L-60,150 L-60,40 Z', { fill: '#f6e8c0' }) + circle(0, 22, 10, { fill: '#fbf8f0', sw: 4 }) + text('$35', 0, 110, { size: 64, font: 'marker', fill: C.red }));
  for (const [x, y, r] of [[150, 330, 32], [470, 270, 22], [640, 830, 24]]) s += at({ x, y }, twinkle(r));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
