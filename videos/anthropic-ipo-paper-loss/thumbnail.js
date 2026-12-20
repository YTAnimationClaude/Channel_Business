// anthropic-ipo-paper-loss: the custom thumbnail (a composed picture, not the poster frame). Dario (left) holds up the
// statement with its red bottom line; facing him a Wall Street trader (right, exchange jacket) grins over Anthropic's
// bulging money sack between them, bills raining in; above, the exchange screen with the ANT quote and a green arrow.
// Render: node tools/render.cjs videos/anthropic-ipo-paper-loss --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, at, rect } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { exchangeWall, quote, moneySack, billRain, LIME } from './props/sets.js';
import { lossCard } from './scenes/shared.js';
import { dario, traders } from './cast.js';

export function thumbnail() {
  let s = exchangeWall({ t: 0.6, floorY: 1270, content: at({ x: 540, y: 630 }, quote({ price: '$83.00', col: LIME, chart: 1, arrow: 1 })) });
  s += at({ x: 540, y: 1330 }, moneySack({ size: 1.25 }));
  s += billRain(0.55, { n: 9, seed: 11, x0: 420, x1: 660, y0: 780, speed: 420 });
  for (const [x, y, r] of [[980, 470, 26], [880, 930, 22], [180, 1000, 18]]) s += at({ x, y }, sparkle(r));
  s += at({ x: 250, y: 1660, s: 1.7 }, person(dario, { face: 0.45, lookX: 0.8, mood: 'worried', mouth: 'wavy', sweat: true, armL: 'hip', armR: [10, -520] }));
  s += at({ x: 235, y: 700, r: -6, s: 0.8 }, lossCard({ red: 1 }));
  s += at({ x: 900, y: 1660, s: 1.75 }, person(traders[3], { face: -0.45, lookX: -0.8, mood: 'happy', mouth: 'grin', armL: [-150, -250], armR: 'cheer' }));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
