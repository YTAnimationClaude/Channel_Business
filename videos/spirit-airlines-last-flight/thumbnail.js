// spirit-airlines-last-flight: the custom thumbnail (a composed picture, not the poster frame). Trump (left, US flag on his
// side of the table) holds out the $500 million cheque; a lender (right, money bag on his side) sits with his arms crossed;
// Spirit's yellow model plane stands on the table between them; through the window a grounded yellow jet at night.
// Render: node tools/render.cjs videos/spirit-airlines-last-flight --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, circle, line, path, zoomAt } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { moneyBag } from '../../engine/props/money.js';
import { lendersRoom, longTable, X0, XW } from './props/sets.js';
import { deskFlag } from './props/borrowed.js';
import { trump } from './props/trump.js';
import { spiritPlane } from './props/plane.js';
import { spiritSign } from './props/logos.js';
import { bigCheque, modelPlane } from './scenes/open.js';
import { lenders } from './cast.js';

export function thumbnail() {
  return zoomAt({ zoom: 1.17, fx: 540, fy: 330 }, inner());
}
function inner() {
  let s = lendersRoom({ t: 0.5 });
  s += at({ x: 540, y: 760, s: 0.95 }, spiritPlane({ dim: 0.25, lit: 0 }));
  s += at({ x: 540, y: 330 }, spiritSign({ w: 440, h: 150, glow: 1 }));
  s += `<ellipse cx="540" cy="1000" rx="420" ry="360" fill="#fff2b0" opacity="0.18" filter="url(#glow)"/>`;
  // the two of them, face to face across the table
  s += at({ x: 230, y: 1660, s: 1.75 }, trump({ face: 0.5, lookX: 0.9, mood: 'happy', mouth: 'smile', legs: false, armL: 'down', armR: [190, -300] }));
  s += at({ x: 850, y: 1660, s: 1.75 }, person(lenders[1], { face: -0.5, lookX: -0.9, mood: 'angry', mouth: 'frown', legs: false, armL: 'cross', armR: 'cross', bendL: 1, bendR: 1 }));
  s += at({ x: 540, y: 1430 }, longTable(1400, { h: 700 }));
  s += at({ x: 110, y: 1395, s: 0.9 }, deskFlag({ kind: 'us', t: 0.4, pole: 300, w: 170, h: 110 }));
  s += at({ x: 975, y: 1405, s: 1.1 }, moneyBag({ size: 1 }));
  s += at({ x: 545, y: 1395 }, modelPlane(0.4));
  s += at({ x: 540, y: 1090, r: -6, s: 0.33 }, bigCheque());
  for (const [x, y, r] of [[400, 990, 24], [690, 1010, 20], [660, 1170, 16]]) s += at({ x, y }, sparkle(r));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
