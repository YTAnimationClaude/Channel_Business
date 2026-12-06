// Channel art for Sketchy Business, drawn with the house rig and palette.
//   node channel/render.cjs            -> channel/avatar.png (800 x 800), channel/banner.png + banner.jpg (2560 x 1440)
//   node channel/render.cjs banner_guides   -> banner with YouTube's safe areas drawn on top (for checking only)
// Banner: everything that must be read sits inside the box x 507-2053, y 508-931 (shown on every device).
import { C, INK, at, rect, circle, line, path, text, rays, flat } from '../engine/core.js';
import { person } from '../engine/character.js';
import { coin, coinStack, moneyBag, bill } from '../engine/props/money.js';
import { chip } from '../engine/props/tech.js';

const boss = { skin: C.skin2, hair: 'side', hairColor: '#1c1b22', outfit: { type: 'suit', color: C.navy, shirt: '#fbf8f0', tie: C.red } };
const founder = { skin: C.skin1, hair: 'curly', hairColor: '#a8763e', glasses: 'round', outfit: { type: 'hoodie', color: C.teal } };
const YELLOW = '#f6c945';

export function avatar() {
  const w = 800, h = 800;
  const svg = [
    rect(0, 0, w, h, { fill: YELLOW, stroke: 'none' }),
    rays(400, 430, 120, 900, 14, '#f9d970', 8, 1),
    // the boss, close up, giving a sideways look: head centre lands near the middle of the circle crop
    at({ x: 400, y: 1250, s: 2.3 }, person(boss, { mood: 'smug', mouth: 'smirk', lookX: 0.9, lookY: -0.1, face: 0.25, armL: 'down', armR: 'down', legs: false, shadow: false, tilt: -3 })),
  ].join('');
  return { w, h, svg };
}

function skyline(y, seed) {
  let out = '', x = -40, i = seed;
  while (x < 2600) {
    const bw = 120 + ((i * 53) % 110), bh = 150 + ((i * 97) % 260);
    out += rect(x, y - bh, bw, bh + 20, { fill: i % 3 ? '#e9dfc6' : '#e2d6b8', stroke: '#cbbd9a', sw: 5 });
    for (let wy = y - bh + 30; wy < y - 30; wy += 54) for (let wx = x + 22; wx < x + bw - 30; wx += 44) out += rect(wx, wy, 20, 28, { fill: '#d6c9a6', stroke: 'none' });
    x += bw + 14; i++;
  }
  return out;
}

export function banner() {
  const w = 2560, h = 1440;
  const svg = [
    rect(0, 0, w, h, { fill: C.paper, stroke: 'none' }),
    // faint sketch grid, like graph paper
    ...Array.from({ length: 33 }, (_, i) => line(i * 80, 0, i * 80, h, { stroke: '#eadfc4', sw: 3 })),
    ...Array.from({ length: 19 }, (_, i) => line(0, i * 80, w, i * 80, { stroke: '#eadfc4', sw: 3 })),
    skyline(1010, 3),
    rect(-10, 1010, w + 20, 440, { fill: '#d9cba6', stroke: '#cbbd9a', sw: 5 }),
    // a rising sketched chart line behind the title
    path('M 520 900 L 760 860 L 930 885 L 1140 800 L 1330 830 L 1560 700 L 1760 730 L 2030 560', { stroke: '#e8893a', sw: 12, op: 0.35 }),
    // left: the founder with a chip; right: the boss with the money
    at({ x: 640, y: 915, s: 0.76 }, person(founder, { mood: 'determined', mouth: 'grin', lookX: 0.6, armL: 'hip', armR: [120, -250], shadow: false, holdR: at({ s: 0.9 }, chip({ size: 110 })) })),
    at({ x: 1930, y: 915, s: 0.76 }, person(boss, { mood: 'smug', mouth: 'smirk', lookX: -0.7, face: -0.2, armL: [-120, -250], armR: 'hip', shadow: false, holdL: at({ s: 0.75 }, moneyBag({})) })),
    at({ x: 800, y: 908, s: 0.9 }, coinStack({ n: 4 })),
    at({ x: 1790, y: 908, s: 0.9 }, coinStack({ n: 6 })),
    // title block
    text('SKETCHY', 1280, 672, { font: 'caption', weight: 700, size: 190, fill: YELLOW, outline: INK, ow: 34, ls: 6 }),
    text('BUSINESS', 1280, 830, { font: 'caption', weight: 700, size: 190, fill: '#fbf8f0', outline: INK, ow: 34, ls: 6 }),
    text('Every giant started as a sketch.', 1280, 908, { font: 'hand', weight: 700, size: 64, fill: INK }),
    // extras outside the safe box (seen on TV and desktop only)
    at({ x: 250, y: 1150, s: 1.5 }, moneyBag({})), at({ x: 2330, y: 1160, s: 1.3 }, coinStack({ n: 7 })),
    at({ x: 2120, y: 1230, s: 1.4, r: -12 }, bill({})), at({ x: 470, y: 1250, s: 1.4, r: 9 }, bill({})),
    text('one company · one turning point · under a minute', 1280, 1170, { font: 'hand', weight: 700, size: 60, fill: '#8a7a55' }),
  ].join('');
  return { w, h, svg };
}

export function banner_guides() {
  const b = banner();
  b.svg += rect(507, 508, 1546, 423, { stroke: '#d9483b', sw: 6, dash: '24 16' }) + rect(0, 508, 2560, 423, { stroke: '#4a7fc1', sw: 4, dash: '10 14' });
  return b;
}
