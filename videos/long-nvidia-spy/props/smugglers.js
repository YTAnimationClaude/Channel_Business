// Props for the "smugglers" chapter (lines smugglers01-14) of long-nvidia-spy. Horizontal frame (1920 x 1080).
// One function per prop; the origin is stated in the comment above each. All drawn fresh for this chapter.
// The end chapter reuses worldMap / MAP / arcPath / mapPin / chip icons from here.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, rnd, wob, clamp, lerp, ease, ramp } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { crate } from './common.js';

// ---------------------------------------------------------------- people configs (generic, faceless)
// Accused people are never shown with a face: dark figures drawn from behind (view: 'back').
export const shadowCfg = (i = 0) => ({ skin: ['#4b4a55', '#55545e', '#45444e', '#5b5a64'][i % 4], hair: ['short', 'parted', 'bald', 'short'][i % 4], hairColor: '#24232b',
  shoeColor: '#24232b', outfit: { type: 'tee', print: false, color: ['#34333c', '#3c3b45', '#2f2e37', '#393842'][i % 4] } });
// Generic police officer (Singapore case). Peaked cap, light-blue uniform shirt with a badge.
export const policeCfg = { skin: C.skin3, hair: 'cap', hairColor: '#232a44', outfit: { type: 'shirt', color: '#6d8fb8', badge: true } };

// ---------------------------------------------------------------- map
// Smooth closed (or open) path through points (Catmull-Rom turned into cubic Beziers).
export function smooth(pts, closed = true) {
  const n = pts.length, P = i => pts[(i + n) % n];
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = closed ? P(i - 1) : pts[Math.max(0, i - 1)], p1 = P(i), p2 = P(i + 1), p3 = closed ? P(i + 2) : pts[Math.min(n - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d + (closed ? ' Z' : '');
}
// Where things are on worldMap (frame coordinates).
export const MAP = { usa: [330, 360], texas: [372, 468], florida: [496, 552], ny: [590, 318], malaysia: [1452, 672], singapore: [1458, 712], thailand: [1430, 590], china: [1520, 380], edge: [1880, 60] };
const LANDS = [
  // North America (with Florida)
  [[150, 250], [300, 170], [470, 150], [610, 190], [660, 260], [610, 320], [560, 390], [530, 450], [512, 520], [506, 586], [490, 600], [470, 545], [430, 530], [380, 520], [320, 470], [240, 410], [170, 340]],
  // Central + South America
  [[400, 545], [450, 585], [520, 660], [600, 700], [660, 760], [640, 840], [590, 930], [540, 985], [515, 940], [520, 860], [490, 760], [440, 650]],
  // Europe + Africa
  [[840, 210], [950, 165], [1060, 200], [1070, 290], [1020, 330], [1080, 400], [1065, 520], [1020, 640], [970, 760], [910, 810], [865, 730], [830, 610], [795, 480], [830, 395], [885, 350], [850, 300]],
  // Asia with the Malay peninsula
  [[1090, 190], [1250, 140], [1450, 150], [1640, 180], [1785, 250], [1770, 335], [1690, 380], [1650, 455], [1590, 510], [1530, 540], [1490, 556], [1470, 600], [1466, 650], [1464, 700], [1446, 706], [1438, 650], [1420, 596], [1380, 566], [1300, 545], [1220, 522], [1150, 445], [1095, 380], [1105, 290]],
  // islands and Australia
  [[1520, 690], [1590, 676], [1618, 715], [1575, 748], [1528, 730]],
  [[1490, 770], [1560, 780], [1640, 795], [1600, 812], [1500, 800]],
  [[1590, 845], [1700, 820], [1785, 870], [1765, 952], [1650, 965], [1585, 925]],
  [[1700, 330], [1730, 300], [1745, 345], [1715, 395]],
];
// Hand-drawn world map pinned to a wall. Origin = frame (0,0); fills the frame. t animates the little sea marks.
export function worldMap({ t = 0, wall = '#cdbfa3', ocean = '#b9d8de', land = '#eadcb5', sheet = '#f3ead2' } = {}) {
  let s = rect(-200, -200, W + 400, H + 400, { fill: wall, stroke: 'none' });
  // cork texture specks
  for (let i = 0; i < 70; i++) s += circle(rnd(i) * W, rnd(i + 40) * H, 3 + rnd(i + 9) * 3, { fill: 'rgba(90,60,30,0.18)', stroke: 'none' });
  s += rect(70, 44, W - 140, H - 88, { fill: 'rgba(0,0,0,0.18)', stroke: 'none', r: 6 });
  s += rect(56, 30, W - 140, H - 88, { fill: sheet, r: 6 });
  s += rect(92, 64, W - 212, H - 156, { fill: ocean, sw: 5 });
  // grid
  for (let x = 92 + 170; x < W - 120; x += 170) s += line(x, 64, x, H - 92, { sw: 2, stroke: 'rgba(40,70,90,0.22)' });
  for (let y = 64 + 150; y < H - 92; y += 150) s += line(92, y, W - 120, y, { sw: 2, stroke: 'rgba(40,70,90,0.22)' });
  // sea marks
  for (let i = 0; i < 14; i++) { const x = 140 + rnd(i * 3 + 1) * 1600, y = 120 + rnd(i * 3 + 2) * 800, dx = wob(t, 0.6, i) * 6; s += path(`M${x + dx},${y} q12,-10 24,0 t24,0`, { sw: 3, stroke: 'rgba(40,90,110,0.45)' }); }
  for (const L of LANDS) s += path(smooth(L), { fill: land, sw: 5 }) + path(smooth(L), { stroke: 'rgba(120,90,40,0.25)', sw: 14, op: 0.5 });
  // land shading and a few hills
  for (let i = 0; i < 9; i++) { const [x, y] = [[300, 300], [420, 230], [560, 800], [930, 260], [960, 560], [1300, 260], [1600, 260], [1250, 430], [1680, 900]][i]; s += path(`M${x - 22},${y + 8} q22,-28 44,0`, { sw: 4, stroke: 'rgba(110,80,40,0.5)' }); }
  // compass rose
  s += at({ x: 250, y: 820 }, circle(0, 0, 58, { fill: 'rgba(255,255,255,0.5)', sw: 4 }) + poly([[0, -72], [12, 0], [0, 72], [-12, 0]], { fill: C.red, sw: 4 }) + poly([[-72, 0], [0, 12], [72, 0], [0, -12]], { fill: '#fbf8f0', sw: 4 }) + text('N', 0, -84, { size: 38, font: 'print' }));
  // pins in the corners of the sheet
  for (const [x, y] of [[84, 56], [W - 112, 56], [84, H - 86], [W - 112, H - 86]]) s += circle(x, y, 12, { fill: C.red, sw: 4 }) + circle(x - 3, y - 4, 3, { fill: '#fff', stroke: 'none' });
  return s;
}
// Point k (0..1) along a bowed arc from p0 to p1 (bend = how far the middle bows up, in px).
export function arcAt(p0, p1, bend, k) {
  const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 - bend, u = 1 - k;
  return [u * u * p0[0] + 2 * u * k * mx + k * k * p1[0], u * u * p0[1] + 2 * u * k * my + k * k * p1[1]];
}
// Dotted travel line along that arc, drawn from 0 to k. Origin = frame.
export function arcPath(p0, p1, bend, k = 1, { color = C.red, sw = 8, dash = '2 18' } = {}) {
  if (k <= 0) return '';
  const pts = []; for (let i = 0; i <= 40; i++) pts.push(arcAt(p0, p1, bend, (i / 40) * k));
  return path('M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L'), { stroke: color, sw, dash });
}
// Map pin. Origin = the needle tip.
export function mapPin({ color = C.red } = {}) {
  return line(0, 0, 0, -46, { sw: 6 }) + circle(0, -62, 22, { fill: color, sw: 5 }) + circle(-7, -69, 6, { fill: 'rgba(255,255,255,0.7)', stroke: 'none' });
}
// Little pennant flag with a smiley face ("somewhere friendly"). Origin = bottom of the pole.
export function friendlyFlag({ t = 0, color = '#76b82a' } = {}) {
  const w = wob(t, 2.2, 3) * 6;
  return line(0, 0, 0, -150, { sw: 6 }) + path(`M0,-150 Q${50},${-150 + w} 100,${-128 + w} Q50,${-106 - w} 0,-96 Z`, { fill: color, sw: 5 }) +
    circle(30, -132 + w * 0.5, 4, { fill: INK, stroke: 'none' }) + circle(52, -128 + w * 0.5, 4, { fill: INK, stroke: 'none' }) + path(`M26,${-118 + w * 0.5} q16,10 30,2`, { sw: 4 });
}
// Small data-centre building icon. Origin = bottom centre. About 200 wide.
export function dataCenter({ w = 200, h = 120, lit = 1 } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#dfe3e8', sw: 5 }) + rect(-w / 2 - 10, -h - 16, w + 20, 18, { fill: '#9aa3ad', sw: 5 });
  for (let i = 0; i < 4; i++) { const x = -w / 2 + 18 + i * ((w - 36) / 4); s += rect(x, -h + 18, (w - 36) / 4 - 10, h - 36, { fill: '#3a3f4a', sw: 4 }); for (let j = 0; j < 4; j++) s += circle(x + 10, -h + 34 + j * 18, 3.5, { fill: (i + j) % 3 ? '#8fd14f' : (lit ? '#ffd36b' : '#555'), stroke: 'none' }); }
  return s;
}
// Crate under a parachute. Origin = bottom centre of the crate. sway in degrees.
export function parachuteCrate({ sway = 0, chute = 1, seed = 0 } = {}) {
  let s = '';
  if (chute > 0) s += at({ y: -90, r: sway, op: chute }, line(-50, 0, -110, -140, { sw: 3 }) + line(50, 0, 110, -140, { sw: 3 }) + line(0, 0, 0, -160, { sw: 3 }) +
    path('M-130,-140 Q-120,-240 0,-250 Q120,-240 130,-140 Q100,-160 65,-140 Q32,-162 0,-140 Q-32,-162 -65,-140 Q-100,-160 -130,-140 Z', { fill: seed % 2 ? '#fbf8f0' : '#e8893a', sw: 5 }) +
    path('M-65,-140 Q-60,-210 0,-250 M65,-140 Q60,-210 0,-250', { sw: 3, op: 0.5 }));
  return s + at({ x: -62 }, crate({ w: 124, h: 90, seed }));
}

// ---------------------------------------------------------------- paperwork
// Export form on a clipboard. Origin = centre. About 700 x 860. fill 0..1 writes the answers; stamp 0..1 pops the stamp.
export function exportForm({ fill = 1, stamp = 0, title = 'EXPORT DECLARATION', rows = [['END USER', 'Data center'], ['FINAL DESTINATION', 'Malaysia'], ['CONTENTS', 'Servers']] } = {}) {
  let s = rect(-340, -420, 680, 860, { fill: '#8a5a3a', r: 26 }) + rect(-310, -380, 620, 800, { fill: '#fffdf6', sw: 5 });
  s += rect(-110, -446, 220, 70, { fill: '#a9a9b4', r: 14 }) + rect(-60, -462, 120, 36, { fill: '#a9a9b4', r: 10, sw: 5 });
  s += text(title, 0, -300, { size: 56, font: 'print', weight: 700 });
  rows.forEach(([k, v], i) => {
    const y = -190 + i * 150, chars = Math.round(clamp(fill * rows.length - i) * v.length);
    s += text(k + ':', -270, y, { size: 38, font: 'print', anchor: 'start', fill: C.grey4 }) + line(-270, y + 76, 270, y + 76, { sw: 3, stroke: C.grey3 });
    if (chars > 0) s += text(v.slice(0, chars), -250, y + 64, { size: 62, font: 'hand', weight: 700, anchor: 'start', fill: '#2a3a8a' });
  });
  for (let i = 0; i < 2; i++) s += rect(-270, 270 + i * 56, 34, 34, { sw: 4, fill: '#fff' }) + line(-220, 287 + i * 56, 60 - i * 80, 287 + i * 56, { sw: 4, stroke: C.grey2 }) +
    (fill >= 1 ? path(`M-264,${286 + i * 56} l12,14 l24,-30`, { sw: 6, stroke: '#2a3a8a' }) : '');
  if (stamp > 0) s += at({ x: 150, y: 300, s: stamp, r: -12 }, rect(-150, -50, 300, 100, { r: 14, stroke: '#2f8a4a', sw: 10, fill: 'rgba(255,255,255,0.2)' }) + text('APPROVED', 0, 22, { size: 58, font: 'marker', fill: '#2f8a4a' }));
  return s;
}

// ---------------------------------------------------------------- customs hall
// Server shipping box (long, flat). Origin = bottom centre. label = stencil word.
export function serverBox({ w = 250, h = 110, d = 50, color = '#c99a62', label = 'SERVER', seed = 0 } = {}) {
  const top = tone(color, 0.18), side = tone(color, -0.2);
  let s = path(`M${-w / 2},${-h} L${-w / 2 + d},${-h - d * 0.55} L${w / 2 + d},${-h - d * 0.55} L${w / 2},${-h} Z`, { fill: top, sw: 5 }) +
    path(`M${w / 2},${-h} L${w / 2 + d},${-h - d * 0.55} L${w / 2 + d},${-d * 0.55} L${w / 2},0 Z`, { fill: side, sw: 5 }) + rect(-w / 2, -h, w, h, { fill: color, sw: 5 });
  s += rect(-w / 2 + 16, -h + 16, 46, 46, { fill: '#2a2932', sw: 3, r: 4 }) + rect(-w / 2 + 28, -h + 28, 22, 22, { fill: '#76b82a', stroke: 'none' });
  s += text(label, 24, -h * 0.38, { size: Math.min(44, h * 0.42), font: 'marker', fill: 'rgba(28,27,34,0.75)' });
  s += path(`M${w / 2 - 40},${-h + 50} l12,-22 l12,22 M${w / 2 - 28},${-h + 28} v34`, { sw: 4, op: 0.6 });
  return s;
}
// Two-wheel hand truck. Origin = bottom of the wheel. Loads stand on its nose plate (y -10, x 0..150).
export function handTruck() {
  return path('M-10,-30 L-30,-430 L-70,-470', { sw: 12, stroke: C.grey4 }) + path('M14,-30 L-6,-430', { sw: 12, stroke: C.grey4 }) + rect(-12, -22, 170, 14, { fill: C.grey4, sw: 5 }) +
    circle(-6, -24, 26, { fill: '#2a2932', sw: 5 }) + circle(-6, -24, 9, { fill: C.grey2, sw: 3 });
}
// Hanging sign with hand-lettered words. Origin = centre of the board.
export function hangingSign(str, { w = 520, h = 110, size = 70, fill = '#2c4a78', ink = '#fbf8f0', chain = 200 } = {}) {
  return line(-w * 0.32, -h / 2, -w * 0.32, -h / 2 - chain, { sw: 5, stroke: C.grey4 }) + line(w * 0.32, -h / 2, w * 0.32, -h / 2 - chain, { sw: 5, stroke: C.grey4 }) +
    rect(-w / 2, -h / 2, w, h, { fill, r: 14 }) + rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, { stroke: 'rgba(255,255,255,0.4)', sw: 4, r: 8 }) +
    text(str, 0, size * 0.36, { size, font: 'print', weight: 700, fill: ink, ls: 4 });
}
// Window onto a container port: sky, sea, cranes, stacked containers. Origin = centre.
export function portWindow({ w = 640, h = 380, t = 0 } = {}) {
  let v = rect(-w / 2, -h / 2, w, h, { fill: '#bfe3f2', stroke: 'none' }) + rect(-w / 2, h * 0.12, w, h, { fill: '#5d93a8', stroke: 'none' });
  const cols = ['#d9483b', '#4a7fc1', '#e8893a', '#3d8f8a', '#f6c945'];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2 + (i % 3 === 0 ? 1 : 0); j++) v += rect(-w / 2 + 20 + i * 62, h * 0.12 - 34 - j * 34, 58, 32, { fill: cols[(i * 3 + j) % 5], sw: 3 });
  for (const [x, k] of [[-w * 0.22, 1], [w * 0.2, 0.85]]) v += at({ x, y: h * 0.12 - 30, s: k }, path('M-40,0 L-40,-230 M40,0 L40,-230 M-40,-230 L40,-230 M-40,-120 L40,-120 M-40,-230 L-150,-250 M40,-230 L160,-240 L160,-220 L40,-200', { sw: 7, stroke: '#d9483b' }) + line(120, -230, 120, -160 + wob(t, 1, x) * 10, { sw: 3 }));
  v += cargoBoatTiny(-w * 0.05 + ((t * 18) % (w * 1.4)) - w * 0.7, h * 0.3);
  const id = 'pw' + Math.round(w + h);
  return `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${v}</g>` +
    rect(-w / 2, -h / 2, w, h, { sw: 10, stroke: '#e9e4d8' }) + rect(-w / 2, -h / 2, w, h, { sw: 5 }) + line(0, -h / 2, 0, h / 2, { sw: 12, stroke: '#e9e4d8' }) + line(0, -h / 2, 0, h / 2, { sw: 4 }) +
    rect(-w / 2 - 18, h / 2, w + 36, 22, { fill: '#e9e4d8', r: 5, sw: 5 });
}
function cargoBoatTiny(x, y) { return at({ x, y }, path('M-60,0 L60,0 L48,20 L-50,20 Z', { fill: '#34446a', sw: 4 }) + rect(-46, -18, 30, 18, { fill: '#d9483b', sw: 3 }) + rect(-14, -18, 30, 18, { fill: '#4a7fc1', sw: 3 }) + rect(26, -30, 20, 30, { fill: '#fbf8f0', sw: 3 })); }
// Queue barrier post with a strap to the right (len). Origin = floor centre of the post.
export function stanchion({ len = 0 } = {}) {
  return (len ? path(`M0,-150 Q${len / 2},-110 ${len},-150`, { sw: 14, stroke: '#2c4a78' }) : '') + ellipse(0, -4, 40, 12, { fill: C.grey4, sw: 5 }) + rect(-8, -170, 16, 166, { fill: '#c8c4bc', sw: 5 }) + circle(0, -176, 14, { fill: '#c8c4bc', sw: 5 });
}
// Customs counter seen from the front. Origin = centre of the top's front edge. Draw OVER the clerk.
export function customsCounter({ w = 900, h = 300 } = {}) {
  let s = path(`M${-w / 2 + 20},-60 L${w / 2 - 20},-60 L${w / 2},0 L${-w / 2},0 Z`, { fill: '#e8e2d4' }) + rect(-w / 2 - 10, 0, w + 20, 26, { fill: '#d8d0bd', r: 4 }) + rect(-w / 2, 26, w, h, { fill: '#5a6f86' });
  for (let i = 0; i < 4; i++) s += rect(-w / 2 + 30 + i * ((w - 60) / 4), 56, (w - 60) / 4 - 20, h - 70, { stroke: 'rgba(255,255,255,0.18)', sw: 5, r: 6 });
  return s;
}
// Desk bell. Origin = base centre.
export function deskBell() { return rect(-40, -12, 80, 12, { fill: '#5b5a60', sw: 4 }) + path('M-32,-12 Q-32,-62 0,-62 Q32,-62 32,-12 Z', { fill: '#e2c35a', sw: 5 }) + circle(0, -68, 7, { fill: '#e2c35a', sw: 4 }) + path('M-16,-48 q8,-8 16,-6', { stroke: '#fff7cf', sw: 4 }); }
// Rubber stamp on its handle. Origin = bottom centre of the stamp pad.
export function rubberStamp({ color = C.red } = {}) { return rect(-34, -20, 68, 20, { fill: color, sw: 5 }) + rect(-26, -40, 52, 20, { fill: C.woodDark, sw: 5 }) + rect(-8, -86, 16, 46, { fill: C.wood, sw: 5 }) + circle(0, -96, 18, { fill: C.wood, sw: 5 }); }
// Flat-panel monitor seen from the side-back (a counter computer). Origin = base centre.
export function counterMonitor() { return rect(-40, -10, 80, 10, { fill: C.grey4, sw: 4 }) + rect(-8, -70, 16, 60, { fill: C.grey4, sw: 4 }) + path('M-120,-200 L110,-210 L120,-70 L-110,-62 Z', { fill: '#3a3942' }) + path('M-100,-186 L96,-194 L104,-82 L-94,-76 Z', { fill: '#4b6b8a', sw: 4 }); }

// ---------------------------------------------------------------- the four cases
// Simplified hand-redrawn Nvidia "eye" mark (says whose product it is). Origin = centre. size = width.
export function nvEye({ size = 120, color = '#76b82a' } = {}) {
  const k = size / 120;
  return at({ s: k }, rect(-60, -40, 120, 80, { fill: color, r: 6, sw: 5 }) + path('M-50,6 C-30,-30 20,-34 50,-6 C24,24 -24,30 -50,6 Z', { fill: '#fbf8f0', sw: 5 }) +
    circle(4, 0, 16, { fill: color, sw: 5 }) + path('M-20,-2 C-10,-16 14,-18 26,-6', { sw: 4 }));
}
// Retail GPU box, front face, with a printed label that can be peeled off and a sticker slapped on. Origin = bottom centre.
// peel 0..1 (label curls away from the top-right corner and flies off), sticker 0..1 (made-up brand stamped on).
export function gpuBox({ w = 760, h = 520, peel = 0, sticker = 0, brand = 'SANDKYAN' } = {}) {
  let s = path(`M${-w / 2},${-h} L${-w / 2 + 60},${-h - 50} L${w / 2 + 60},${-h - 50} L${w / 2},${-h} Z`, { fill: '#3b3a44' }) + path(`M${w / 2},${-h} L${w / 2 + 60},${-h - 50} L${w / 2 + 60},-50 L${w / 2},0 Z`, { fill: '#1f1e26' });
  s += rect(-w / 2, -h, w, h, { fill: '#2a2932' }) + path(`M${-w / 2},${-h * 0.18} L${w / 2},${-h * 0.42}`, { stroke: '#76b82a', sw: 18 }) + path(`M${-w / 2},${-h * 0.1} L${w / 2},${-h * 0.34}`, { stroke: '#3f7a2c', sw: 8 });
  // the bare cardboard patch the label leaves behind
  const lw = w * 0.74, lh = h * 0.46, lx = -lw / 2, ly = -h * 0.84;
  s += rect(lx, ly, lw, lh, { fill: '#b98a55', sw: 4, r: 8 }) + path(`M${lx + 20},${ly + 30} l40,6 M${lx + lw - 80},${ly + lh - 30} l50,-4`, { sw: 3, op: 0.35 });
  if (peel < 1) {
    const p = ease.in(clamp(peel));
    const label = rect(lx, ly, lw, lh, { fill: '#fbf8f0', r: 8, sw: 5 }) + at({ x: lx + 120, y: ly + lh / 2 }, nvEye({ size: 150 })) + text('NVIDIA', lx + 220, ly + lh / 2 + 34, { size: 104, font: 'print', weight: 700, anchor: 'start' }) +
      text('H100  80GB', lx + lw / 2, ly + lh - 20, { size: 36, font: 'print', fill: C.grey4 });
    // pivot round the bottom-left corner, lift and fly up-right
    s += at({ x: lx + p * 520, y: ly + lh - p * 640, r: -p * 38 }, at({ x: -lx, y: -(ly + lh), sy: 1 - p * 0.25 }, label));
  }
  if (sticker > 0) {
    const k = sticker;
    s += at({ x: 0, y: ly + lh / 2, s: 1 + (1 - ease.out(clamp(k))) * 0.5, r: -4, op: clamp(k * 2) }, rect(-lw * 0.45, -lh * 0.4, lw * 0.9, lh * 0.8, { fill: '#f6c945', r: 26, sw: 6 }) +
      rect(-lw * 0.45 + 14, -lh * 0.4 + 14, lw * 0.9 - 28, lh * 0.8 - 28, { stroke: C.red, sw: 4, r: 16 }) + text(brand, 0, 30, { size: 96, font: 'marker', fill: C.red }) + text('™', lw * 0.38, -30, { size: 40, font: 'print', fill: C.red }));
  }
  return s;
}
// Wooden gavel lying on its sound block. Origin = bottom centre of the block. lift 0..1 raises the head (tap).
export function gavel({ lift = 0 } = {}) {
  let s = ellipse(0, 4, 230, 26, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-170, -50, 340, 50, { fill: '#6e3f26', r: 20 }) + rect(-150, -70, 300, 28, { fill: '#8a5a3a', r: 14 });
  const r = -lift * 28;
  s += at({ x: 230, y: -110, r }, rect(-420, -14, 380, 28, { fill: '#8a5a3a', r: 14 }) + rect(-110, -66, 110, 132, { fill: '#6e3f26', r: 18 }) +
    rect(-118, -46, 126, 18, { fill: '#d9b25a', r: 6, sw: 4 }) + rect(-118, 28, 126, 18, { fill: '#d9b25a', r: 6, sw: 4 }));
  return s;
}
// Server rack on castors. Origin = bottom centre. About 170 x 520.
export function serverRack({ w = 170, h = 520, seed = 0, t = 0 } = {}) {
  let s = rect(-w / 2, -h, w, h - 20, { fill: '#2a2932' }) + circle(-w / 2 + 20, -10, 12, { fill: C.grey4, sw: 4 }) + circle(w / 2 - 20, -10, 12, { fill: C.grey4, sw: 4 });
  for (let i = 0; i < 9; i++) {
    const y = -h + 20 + i * ((h - 60) / 9);
    s += rect(-w / 2 + 14, y, w - 28, (h - 60) / 9 - 8, { fill: '#3e3d48', sw: 3 });
    for (let j = 0; j < 3; j++) s += circle(-w / 2 + 30 + j * 16, y + 14, 4, { fill: Math.sin(t * 5 + i * 1.7 + j + seed) > 0.2 ? '#8fd14f' : '#2f4a2a', stroke: 'none' });
    s += line(w / 2 - 70, y + 14, w / 2 - 26, y + 14, { sw: 3, stroke: '#6b6a74' });
  }
  return s;
}

// ---------------------------------------------------------------- dark infographic icons (glowing outlines)
// Case folder outline. Origin = centre. About 150 x 112.
export function folderIcon({ color = '#8fd14f', fill = '#13261a' } = {}) {
  return path('M-75,-56 L-20,-56 L-6,-40 L75,-40 L75,56 L-75,56 Z', { fill, stroke: color, sw: 6 }) + line(-50, 0, 50, 0, { stroke: color, sw: 4, op: 0.6 }) + line(-50, 24, 20, 24, { stroke: color, sw: 4, op: 0.6 });
}
// Little person icon (head + shoulders). Origin = bottom centre. About 70 x 100.
export function personIcon({ color = '#8fd14f', fill = '#13261a' } = {}) {
  return circle(0, -74, 22, { fill, stroke: color, sw: 5 }) + path('M-34,0 Q-34,-46 0,-46 Q34,-46 34,0 Z', { fill, stroke: color, sw: 5 });
}

// ---------------------------------------------------------------- press room
// Lectern with a hand-lettered company name and its logo. Origin = bottom centre. About 300 x 440.
export function lectern({ name = 'NVIDIA' } = {}) {
  return path('M-150,-440 L150,-440 L120,0 L-120,0 Z', { fill: '#2a2932' }) + rect(-170, -470, 340, 40, { fill: '#3a3942', r: 8 }) +
    at({ x: 0, y: -330 }, nvEye({ size: 110 })) + text(name, 0, -210, { size: 64, font: 'print', weight: 700, fill: '#fbf8f0', ls: 3 }) + line(-90, -150, 90, -150, { stroke: '#76b82a', sw: 6 });
}
// Bunch of press microphones with coloured cubes. Origin = bottom centre (where they gather). spread in px.
export function micCluster({ spread = 1 } = {}) {
  const cols = ['#d9483b', '#4a7fc1', '#f6c945', '#fbf8f0', '#3d8f8a'];
  let s = '';
  [[-90, -150, -16], [-45, -175, -7], [0, -185, 0], [45, -172, 8], [92, -148, 17]].forEach(([x, y, r], i) => {
    s += at({ x: x * spread, y, r }, line(0, 0, 0, 150, { sw: 10, stroke: '#3a3942' }) + rect(-26, 20, 52, 52, { fill: cols[i], sw: 5, r: 6 }) + ellipse(0, -4, 22, 30, { fill: '#5b5a60', sw: 5 }) + path('M-14,-16 h28 M-16,-2 h32 M-14,12 h28', { sw: 3, stroke: '#8d8a86' }));
  });
  return s;
}
// Press camera on a tripod, seen from behind-side. Origin = floor centre. flash 0..1 shows a flash burst.
export function pressCamera({ flash = 0 } = {}) {
  let s = path('M0,-300 L-80,0 M0,-300 L80,0 M0,-300 L0,0', { sw: 8 }) + rect(-70, -400, 140, 100, { fill: '#2a2932', r: 10 }) + rect(-110, -380, 50, 60, { fill: '#3a3942', r: 6 }) + rect(30, -440, 40, 40, { fill: '#3a3942', r: 6 });
  if (flash > 0) s += circle(50, -420, 40 + 60 * flash, { fill: '#fffbe0', stroke: 'none', op: 0.35 * flash }) + circle(50, -420, 16 + 12 * flash, { fill: '#ffffff', stroke: 'none', op: flash });
  return s;
}
// Step-and-repeat backdrop with small logos. Origin = top-left; spans w x h.
export function stepRepeat(w, h, { bg = '#23293a' } = {}) {
  let s = rect(0, 0, w, h, { fill: bg, stroke: 'none' });
  for (let r = 0, y = 70; y < h; r++, y += 150) for (let x = (r % 2) * 170 + 60; x < w; x += 340) s += at({ x, y, op: 0.55 }, nvEye({ size: 70 })) + text('NVIDIA', x + 60, y + 14, { size: 34, font: 'print', weight: 700, fill: 'rgba(251,248,240,0.4)', anchor: 'start' });
  return s;
}

// ---------------------------------------------------------------- memory board
// Push pin. Origin = point where it sticks in.
export function pushPin({ color = C.red } = {}) { return circle(0, -6, 18, { fill: color, sw: 5 }) + circle(-6, -12, 5, { fill: 'rgba(255,255,255,0.7)', stroke: 'none' }); }
// Instant photo frame around a picture. Origin = centre of the picture. pw x ph = picture size.
export function photoFrame(pw, ph, pic, { id = 'ph', border = 26 } = {}) {
  return rect(-pw / 2 - border + 10, -ph / 2 - border + 14, pw + border * 2, ph + border * 3.4, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) +
    rect(-pw / 2 - border, -ph / 2 - border, pw + border * 2, ph + border * 3.4, { fill: '#fbf8f0', sw: 5 }) +
    `<clipPath id="${id}"><rect x="${-pw / 2}" y="${-ph / 2}" width="${pw}" height="${ph}"/></clipPath><g clip-path="url(#${id})">${pic}</g>` + rect(-pw / 2, -ph / 2, pw, ph, { sw: 4 });
}
// Cork board texture filling the frame. Origin = frame.
export function corkWall() {
  let s = rect(-200, -200, W + 400, H + 400, { fill: '#c49a64', stroke: 'none' });
  for (let i = 0; i < 160; i++) s += circle(rnd(i * 1.3) * W, rnd(i * 2.1 + 5) * H, 2 + rnd(i + 3) * 4, { fill: i % 3 ? 'rgba(110,70,30,0.25)' : 'rgba(255,230,180,0.25)', stroke: 'none' });
  return s + rect(-10, -10, W + 20, H + 20, { stroke: '#7a5233', sw: 40 });
}
