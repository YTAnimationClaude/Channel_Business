// The poster picture shared by the first shot and the last shot (loop): SpaceX's Falcon 9 on the pad at dusk,
// its engines firing banknotes that burn up (the loss), while a long queue of investors with money bags and cash
// pushes up to the pad (they still lined up). Musk stands at the front of the queue, arms open, welcoming them.
import { C, INK, at, lerp, clamp, ease, ellipse, rect, path, line } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { moneyBag, bill, billStack } from '../../../engine/props/money.js';
import { padSet, padDeck, launchMount } from '../props/sets.js';
import { falcon9, cashBurn } from '../props/rocket.js';
import { musk, investors } from '../cast.js';

export const P = { padX: 470, padY: 1000, rocketS: 0.62 };
export const QUEUE = [[625, 1070, 0.5, 'notes'], [670, 1128, 0.57, 'bag'], [722, 1196, 0.64, 'stack'], [782, 1278, 0.73, 'bag'], [848, 1374, 0.82, 'notes'], [910, 1486, 0.92, 'bag']];

// one investor in the queue, facing left toward the rocket, holding up a bag or a fan of notes
export function queuer(i, c, { x, y, s = 1.0, eager = 1, hold = 'bag', walk = 0 } = {}) {
  const cfg = investors[i % investors.length];
  const bounce = -Math.abs(Math.sin(c * 6 + i * 1.3)) * 8 * eager;
  const item = hold === 'bag' ? at({ y: 50, s: 0.62 }, moneyBag({ size: 1 })) : hold === 'notes' ? at({ y: -6 }, at({ r: -14, x: -16 }, bill({ w: 120, h: 60 })) + at({ r: 6 }, bill({ w: 120, h: 60 })) + at({ r: 22, x: 18 }, bill({ w: 120, h: 60 }))) : at({ y: 30 }, billStack({ w: 120, h: 50 }));
  return at({ x, y, s }, person(cfg, { ...idle(c, i + 2), face: -0.5, lookX: -0.7, lookY: -0.4, mood: 'happy', mouth: i % 2 ? 'grin' : 'smile', bob: bounce,
    stride: walk ? Math.sin(c * 12 + i) * 0.8 : 0, armL: [-140, -420], armR: i % 3 === 0 ? 'hip' : [110, -300], holdL: item }));
}

// st: { clock, burn (cash rate 0..1), flame (0..1), queue (0..1 how far the queue has walked in), wave (Musk's arms),
//       pile (0..1 burnt-note heap) }
export function poster(st = {}) {
  const c = st.clock ?? 0, { padX, padY, rocketS } = P;
  const flame = st.flame ?? 1, ex = padY - 150 * rocketS - 4;
  let s = padSet({ t: c, padX, padY, towerX: 800 });
  s += at({ x: padX, y: ex, s: rocketS }, falcon9({ flame: 0.6 * flame, t: c, fins: 0 }));
  s += padDeck({ floorY: padY });
  s += at({ x: padX, y: padY }, launchMount({ w: 280 }));
  // notes pour out of the engines, catch fire and burn away over the deck
  if ((st.burn ?? 1) > 0) s += at({ x: padX, y: ex + 60 * rocketS }, cashBurn(c + 3, { rate: 10 * (st.burn ?? 1), s: 0.5, spread: 300, fall: 260, life: 1.4 }));
  // the queue, back to front, walking in from the right on "lined up"
  const q = st.queue ?? 1;
  QUEUE.forEach(([x, y, k, hold], i) => {
    const qi = ease.out(clamp(q * 1.6 - (QUEUE.length - 1 - i) * 0.1));
    if (qi <= 0) return;
    s += queuer(i, c, { x: x + (1 - qi) * 760, y, s: k, hold, walk: qi < 1 });
  });
  // Musk at the front left, arms open toward the queue
  const wv = st.wave ?? 1;
  s += at({ x: 215, y: 1500, s: 1.02 }, person(musk, { ...idle(c, 1), face: 0.45, lookX: 0.6, lookY: -0.1, mood: 'smug', mouth: 'smirk',
    armL: [lerp(-96, -160, wv), lerp(-132, -360, wv)], armR: [lerp(96, 170, wv), lerp(-132, -330, wv) + Math.sin(c * 3) * 10] }));
  return s;
}
