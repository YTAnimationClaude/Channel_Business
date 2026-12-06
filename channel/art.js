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

// Profile picture: a dollar sign being sketched by a pencil. Everything stays inside YouTube's circle crop.
const S_CURVE = 'M 505 318 C 492 222 300 212 298 318 C 296 410 502 388 502 488 C 502 592 312 588 295 486';
function pencil() { // origin = the tip, pointing down-left along -x; drawn lying on the x axis, then rotated
  return [
    path('M 0 0 L 62 -30 L 62 30 Z', { fill: '#f1d2a4', sw: 9 }),                       // sharpened wood
    path('M 0 0 L 22 -11 L 22 11 Z', { fill: INK, sw: 4 }),                              // lead
    rect(62, -30, 250, 60, { fill: '#e8893a', sw: 9 }),                                  // body
    line(62, -10, 312, -10, { stroke: '#c96f24', sw: 5 }), line(62, 10, 312, 10, { stroke: '#c96f24', sw: 5 }),
    rect(312, -30, 34, 60, { fill: C.grey2, sw: 9 }),                                    // ferrule
    rect(346, -30, 46, 60, { fill: C.pink, sw: 9, r: 12 }),                              // eraser
  ].join('');
}
export function avatar() {
  // Same look as the banner: graph paper, pale skyline, and the title's lettering (yellow, thick ink outline).
  const w = 800, h = 800;
  const svg = [
    rect(0, 0, w, h, { fill: C.paper, stroke: 'none' }),
    ...Array.from({ length: 11 }, (_, i) => line(i * 80, 0, i * 80, h, { stroke: '#eadfc4', sw: 3 })),
    ...Array.from({ length: 11 }, (_, i) => line(0, i * 80, w, i * 80, { stroke: '#eadfc4', sw: 3 })),
    at({ x: -60, y: 0, s: 1 }, skyline(640, 5)),
    rect(-10, 640, w + 20, 200, { fill: '#d9cba6', stroke: '#cbbd9a', sw: 5 }),
    path('M 110 560 L 250 520 L 360 545 L 480 440 L 600 465 L 720 330', { stroke: '#e8893a', sw: 12, op: 0.35 }),
    // pencil guide lines, then the dollar sign in the title's lettering
    text('$', 358, 586, { font: 'caption', weight: 700, size: 450, fill: 'none', outline: C.grey2, ow: 6, rot: -3 }),
    text('$', 370, 580, { font: 'caption', weight: 700, size: 450, fill: YELLOW, outline: INK, ow: 44 }),
    // the pencil finishing the top stroke
    at({ x: 452, y: 318, r: -45, s: 0.62 }, at({ x: 4, y: 0 }, pencil())),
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
  ].join('');
  return { w, h, svg };
}

export function banner_guides() {
  const b = banner();
  b.svg += rect(507, 508, 1546, 423, { stroke: '#d9483b', sw: 6, dash: '24 16' }) + rect(0, 508, 2560, 423, { stroke: '#4a7fc1', sw: 4, dash: '10 14' });
  return b;
}
