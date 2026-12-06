// nvidia-h20-no-backdoors: the custom thumbnail (owner's request at final check, 2026-12-06): Trump and the Beijing
// regulator at one table, both gripping the H20 between them, a small table flag at each end of the table.
// Not part of the video. Render: node tools/render.cjs videos/nvidia-h20-no-backdoors --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { H, at, rect, line, flat, clipRect } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { execDesk } from '../../engine/props/office.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { washingtonOffice, regulatorOffice } from './props/rooms.js';
import { h20, deskFlag } from './props/sets.js';
import { cnOfficial } from './cast.js';
import { trump } from './props/trump.js';

export const THUMB = { deskY: 1300, chipX: 540, chipY: 1180, chipW: 330, tx: 255, cx: 825, py: 1410, ps: 1.85 };

export function thumbnail() {
  const { deskY, chipX, chipY, chipW, tx, cx, py, ps } = THUMB;
  // two halves of one room: Washington on the left, Beijing on the right (no big wall flags; the table flags say it)
  const [d1, c1] = clipRect(-300, -300, 540 + 300, H + 600), [d2, c2] = clipRect(540, -300, 900, H + 600);
  let s = d1 + d2 + at({ clip: c1 }, washingtonOffice({ t: 0.4, winX: 270, winY: 600, winW: 320, winH: 440, flagX: null, shelfX: null })) +
    at({ clip: c2 }, regulatorOffice({ t: 0.4, winX: 810, winY: 600, winW: 340, winH: 440, flagX: null, clockX: null }));
  s += line(540, -300, 540, deskY, { sw: 9 });
  // a spotlight from above onto the chip
  s += flat(`M${chipX - 70},-300 L${chipX + 70},-300 L${chipX + 260},${deskY} L${chipX - 260},${deskY} Z`, '#fff6c8', 0.22);
  // both lean in and grip the chip's edges, glaring at each other across it (hands are where the arm lines end)
  const grip = (px, side) => [((chipX + side * (chipW * 0.36)) - px) / ps, (chipY - chipW * 0.3 - py) / ps];
  s += at({ x: tx, y: py, s: ps }, trump({ face: 0.55, lookX: 1, lookY: 0.1, mood: 'angry', mouth: 'flat', legs: false, lean: 6, armL: [-118, -118], armR: grip(tx, -1), bendR: 0.6 }));
  s += at({ x: cx, y: py, s: ps }, person(cnOfficial, { face: -0.55, lookX: -1, lookY: 0.1, mood: 'angry', mouth: 'flat', legs: false, lean: -6, armR: [118, -118], armL: grip(cx, 1), bendL: 0.6 }));
  s += at({ x: 540, y: deskY }, execDesk(1160, 380, { top: '#8a6a4a', front: '#6b4a34', inlay: '#5a4a3a' }));
  // the two small table flags, one at each end of the table (the Chinese one mirrored so both fly toward the middle)
  s += at({ x: 66, y: deskY - 22 }, deskFlag({ kind: 'us', t: 0.5, pole: 250, w: 140, h: 92 }));
  s += at({ x: 1014, y: deskY - 22, sx: -1, sy: 1 }, deskFlag({ kind: 'cn', t: 0.9, pole: 250, w: 140, h: 92 }));
  // the H20 on the table between them, glowing
  s += at({ x: chipX, y: chipY }, h20({ w: chipW, glow: 0.9, label: 'H20' }));
  for (const [dx, dy, r] of [[-150, -170, 30], [170, -150, 24], [10, -230, 18]]) s += at({ x: chipX + dx, y: chipY + dy }, sparkle(r, {}));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
