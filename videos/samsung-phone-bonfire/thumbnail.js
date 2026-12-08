// samsung-phone-bonfire: the custom thumbnail. Two halves of one picture: on the left the chairman in his office,
// on the right a headbanded worker in the Gumi yard with his sledgehammer raised, the phone mountain blazing behind
// him; between them, on one table, the broken phone. (Lee is never drawn at the fire: no source puts him there.)
// Not part of the video. Render: node tools/render.cjs videos/samsung-phone-bonfire --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { H, C, at, rect, line, flat, clipRect } from '../../engine/core.js';
import { execDesk } from '../../engine/props/office.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { chairmanOffice, factoryYard } from './props/sets.js';
import { phone95, phonePile, pileTop, fire, fireGlow, smoke, hammer, impact } from './props/phones.js';
import { lee, worker } from './props/lee.js';
import { workers } from './cast.js';
import { BANNER } from './scenes/shared.js';
import { BAND } from './scenes/mid.js';

export function thumbnail(t = 0.4) {
  const deskY = 1440, px = 545, py = 1215;
  const [d1, c1] = clipRect(-300, -300, 540 + 300, H + 600), [d2, c2] = clipRect(540, -300, 900, H + 600);
  let right = factoryYard({ t, floorY: 1000, dusk: 1, banner: null });
  right += at({ x: 830, y: 1300 }, fireGlow(700, 900, 1), phonePile({ w: 900, h: 640, seed: 3, scale: 1.7, density: 0.42, burn: 0.3 }), fire(t, { w: 760, h: 900, seed: 4, base: (x) => pileTop(x, 900, 640) * 0.75 }));
  right += at({ x: 900, y: 360 }, smoke(t, { r: 80, rise: 500, drift: 120 }));
  right += rect(540, -300, 900, H + 600, { fill: '#ff8a3a', stroke: 'none', op: 0.12 });
  let s = d1 + d2 + at({ clip: c1 }, chairmanOffice({ t, winX: 270, winY: 560, winW: 420, winH: 480, clock: false })) + at({ clip: c2 }, right);
  s += line(540, -300, 540, deskY, { sw: 9 });
  // the chairman points hard at the phone; the worker has the hammer raised over it
  s += at({ x: 235, y: 1600, s: 2.15 }, lee({ face: 0.55, lookX: 0.9, lookY: 0.35, mood: 'angry', mouth: 'frown', legs: false, lean: 5, armR: [175, -300], armL: 'hip', brow: 10 }));
  s += at({ x: 855, y: 1610, s: 2.15 }, worker(workers[3], { face: -0.55, lookX: -0.9, lookY: 0.35, mood: 'determined', legs: false, lean: -5, armR: [-20, -430], armL: [10, -400],
    holdR: at({ r: -25 }, hammer({ len: 200 })) }, { band: BAND }));
  s += at({ x: 540, y: deskY }, execDesk(1160, 380, { top: '#8a6a4a', front: '#6b4a34', inlay: '#5a4a3a' }));
  // the broken phone, big, between them
  s += `<ellipse cx="${px}" cy="${py}" rx="230" ry="260" fill="#fff3b0" opacity="0.35" filter="url(#glow)"/>`;
  s += at({ x: px, y: py, r: -8 }, phone95({ w: 215, broken: 1 }));
  for (const [dx, dy, r] of [[-170, -260, 26], [180, -200, 22]]) s += at({ x: px + dx, y: py + dy }, sparkle(r));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
