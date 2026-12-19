// spacex-75-billion-ipo: the custom thumbnail (CLAUDE.md, "Thumbnails"): the main players face to face with the key
// object between them. Musk (left, smug, arms open) and an eager Wall Street investor (right) shoving a huge money
// bag at him; between them the SpaceX Falcon 9 firing banknotes that burn (the loss). Behind Musk's side a red arrow
// falls (the loss); behind the investor's side a green arrow climbs (the demand). No text.
// Render: node tools/render.cjs videos/spacex-75-billion-ipo --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { C, INK, at, rect, path, rays } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { moneyBag } from '../../engine/props/money.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { padSet, padDeck, launchMount } from './props/sets.js';
import { falcon9, cashBurn } from './props/rocket.js';
import { musk, investors } from './cast.js';

const arrow = (pts, color) => path(pts, { stroke: INK, sw: 44 }) + path(pts, { stroke: color, sw: 28 });

export function thumbnail() {
  let s = padSet({ t: 0.6, padX: 540, padY: 1060, towerX: 860 });
  s += rays(540, 560, 80, 1300, 18, '#fff2b0', 4, 0.2);
  // the loss arrow (left, red, falling) and the demand arrow (right, green, climbing)
  s += arrow('M60,330 L170,470 L250,420 L360,640', '#e0453a') + at({ x: 360, y: 640, r: 62 }, path('M-40,-30 L40,0 L-40,30 Z', { fill: '#e0453a', sw: 8 }));
  s += arrow('M720,690 L800,560 L880,600 L1000,380', '#5fc04a') + at({ x: 1000, y: 380, r: -60 }, path('M-40,-30 L40,0 L-40,30 Z', { fill: '#5fc04a', sw: 8 }));
  // the rocket, big, firing and spitting burning notes
  s += at({ x: 540, y: 960, s: 0.62 }, falcon9({ flame: 0.9, t: 0.35 }));
  s += padDeck({ floorY: 1060 }) + at({ x: 540, y: 1060 }, launchMount({ w: 280 }));
  s += at({ x: 540, y: 1000 }, cashBurn(3.2, { rate: 16, s: 0.6, spread: 520, fall: 160, life: 1.4, seed: 7 }));
  for (const [x, y, r] of [[420, 360, 30], [680, 260, 24]]) s += at({ x, y }, sparkle(r, {}));
  // Musk, left, smug, arms open
  s += at({ x: 215, y: 1560, s: 1.6 }, person(musk, { face: 0.5, lookX: 0.7, lookY: -0.1, mood: 'smug', mouth: 'smirk', armL: [-150, -330], armR: [160, -300] }));
  // the investor, right, eager, holding out a huge money bag
  s += at({ x: 880, y: 1580, s: 1.55 }, person(investors[0], { face: -0.5, lookX: -0.7, lookY: -0.1, mood: 'happy', mouth: 'grin', armL: [-150, -300], armR: [-40, -260],
    holdL: at({ x: 10, y: 100, s: 0.8 }, moneyBag({ size: 1 })) }));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings: { ...timings, duration: 0.5 }, scenes: [{ id: 'thumb', from: 0, captions: false, render: () => thumbnail() }] });
