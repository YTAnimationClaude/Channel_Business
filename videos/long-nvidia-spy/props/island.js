// Props for the "island" chapter of long-nvidia-spy (horizontal frame). One function per prop; origin stated per prop.
// All drawn here in code for this video (built for the island chapter, 2026-12-08). The world map is also used by the wall chapter.
import { C, INK, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, rnd, wob, clamp, lerp, clipRect } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';

// ---------------------------------------------------------------- world map
// Rough hand-drawn coastlines as [lon, lat] rings (simplified; a cartoon map, not a survey).
const LAND = [
  // North America
  [[-168, 66], [-156, 71], [-140, 70], [-120, 70], [-95, 72], [-80, 73], [-68, 66], [-62, 58], [-56, 51], [-66, 45], [-70, 42], [-76, 38], [-76, 35], [-81, 31], [-80, 26], [-82, 27], [-84, 30], [-90, 30], [-97, 27], [-97, 22], [-94, 18], [-88, 15], [-83, 10], [-78, 8], [-80, 7], [-86, 12], [-92, 14], [-96, 16], [-105, 20], [-110, 23], [-112, 29], [-115, 30], [-117, 33], [-121, 35], [-124, 40], [-124, 46], [-125, 50], [-131, 54], [-137, 58], [-146, 60], [-152, 58], [-158, 56], [-164, 55], [-162, 58], [-166, 61]],
  // Greenland
  [[-45, 60], [-40, 65], [-22, 70], [-20, 76], [-18, 81], [-40, 83], [-60, 82], [-70, 78], [-58, 75], [-54, 70], [-50, 64]],
  // South America
  [[-78, 8], [-72, 12], [-62, 11], [-52, 5], [-50, 0], [-44, -2], [-35, -6], [-39, -14], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -41], [-65, -46], [-68, -52], [-71, -54], [-74, -50], [-73, -40], [-71, -30], [-70, -18], [-76, -13], [-81, -5], [-80, 0], [-77, 4]],
  // Africa
  [[-17, 21], [-17, 15], [-12, 8], [-8, 5], [-2, 5], [5, 6], [9, 4], [9, 0], [12, -6], [13, -12], [12, -17], [15, -27], [18, -34], [20, -35], [26, -34], [31, -29], [35, -24], [36, -18], [40, -15], [40, -10], [39, -5], [42, 0], [51, 11], [44, 11], [43, 13], [39, 17], [37, 22], [34, 28], [32, 31], [25, 32], [20, 31], [11, 33], [10, 37], [3, 37], [-6, 36], [-10, 30], [-13, 27]],
  // Eurasia
  [[-9, 37], [-9, 43], [-2, 44], [-1, 46], [-4, 48], [2, 51], [5, 53], [8, 54], [8, 57], [6, 59], [5, 62], [10, 64], [15, 68], [20, 70], [28, 71], [35, 69], [41, 67], [44, 68], [55, 69], [60, 70], [70, 73], [80, 73], [100, 77], [112, 74], [130, 72], [140, 72], [160, 70], [170, 70], [180, 67], [178, 64], [170, 60], [163, 58], [160, 54], [156, 51], [156, 57], [150, 60], [142, 59], [137, 54], [140, 48], [135, 43], [130, 42], [129, 36], [126, 35], [126, 38], [122, 40], [119, 39], [121, 37], [119, 35], [121, 32], [122, 30], [120, 26], [116, 23], [110, 21], [108, 21], [106, 18], [109, 12], [105, 9], [103, 11], [100, 13], [100, 8], [103, 3], [104, 1.3], [101, 3], [98, 8], [98, 15], [97, 17], [94, 16], [92, 21], [88, 22], [85, 20], [80, 15], [80, 10], [77, 8], [73, 16], [72, 21], [68, 24], [62, 25], [57, 26], [56, 24], [59, 22], [55, 17], [52, 16], [45, 13], [43, 13], [39, 21], [35, 28], [34, 30], [35, 33], [36, 36], [30, 36], [27, 37], [26, 40], [23, 37], [20, 40], [19, 42], [14, 45], [12, 44], [16, 40], [18, 40], [15, 38], [10, 44], [7, 44], [3, 43], [0, 39], [-2, 37], [-6, 36]],
  // British Isles, Japan, Taiwan, Philippines, Sumatra, Borneo, Java, New Guinea, Australia, New Zealand, Madagascar, Sri Lanka, Iceland
  [[-5, 50], [1, 51], [2, 53], [-2, 56], [-3, 58], [-6, 58], [-5, 55], [-3, 54], [-5, 52]],
  [[130, 31], [132, 34], [136, 34], [140, 35], [141, 38], [142, 42], [145, 44], [141, 45], [140, 41], [138, 37], [133, 35], [130, 33]],
  [[120, 22], [122, 25], [121.5, 22.5]],
  [[120, 18], [122, 18], [126, 7], [124, 7], [122, 13]],
  [[95, 5], [98, 4], [104, -2], [106, -6], [102, -4], [97, 1]],
  [[109, 1], [111, -3], [116, -4], [119, 1], [117, 7], [113, 3]],
  [[106, -6], [114, -7], [114, -8.5], [106, -7.5]],
  [[131, -1], [141, -3], [150, -10], [142, -9], [138, -8], [132, -3]],
  [[114, -22], [114, -34], [118, -35], [123, -34], [129, -32], [135, -34], [138, -35], [141, -38], [147, -38], [150, -37], [153, -30], [153, -25], [146, -19], [142, -11], [141, -17], [136, -12], [131, -11], [126, -14], [122, -18]],
  [[172, -34], [178, -38], [174, -42], [167, -46], [171, -43]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  [[80, 6], [82, 7], [81, 9.5], [79.8, 8]],
  [[-24, 64], [-14, 64], [-16, 66.5], [-22, 66.5]],
];
export const MAP = { top: 80, bottom: -58 };
// Map position of a place. The map spans the whole world, w wide, centred on longitude lon0. Origin = top-left of the map.
export function mapXY(lon, lat, { w = 1600, lon0 = 20 } = {}) {
  let u = (lon - lon0 + 180) / 360; u -= Math.floor(u);
  const h = w * (MAP.top - MAP.bottom) / 360;
  return [u * w, ((MAP.top - lat) / (MAP.top - MAP.bottom)) * h];
}
// Flat world map. Origin = top-left; w wide, w * 0.383 tall. sea / land / coast colours; grid draws lat-lon lines.
export function worldMap({ w = 1600, lon0 = 20, sea = '#bfe3f2', land = '#e9dcb4', coast = INK, sw = 5, grid = true, gridColor = 'rgba(28,27,34,0.12)', shade = true } = {}) {
  const h = w * (MAP.top - MAP.bottom) / 360, k = w / 360;
  const [defs, id] = clipRect(0, 0, w, h, 10);
  let inner = rect(0, 0, w, h, { fill: sea, stroke: 'none' });
  if (grid) { for (let lo = -180; lo < 180; lo += 30) { const x = mapXY(lo, 0, { w, lon0 })[0]; inner += line(x, 0, x, h, { stroke: gridColor, sw: 3 }); } for (let la = -40; la <= 60; la += 20) { const y = mapXY(0, la, { w, lon0 })[1]; inner += line(0, y, w, y, { stroke: gridColor, sw: 3 }); } }
  for (const off of [-w, 0, w]) {
    for (const ring of LAND) {
      const d = ring.map(([lo, la], i) => { const x = (lo - lon0 + 180) * k + off, y = ((MAP.top - la) / (MAP.top - MAP.bottom)) * h; return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }).join(' ') + ' Z';
      inner += path(d, { fill: land, stroke: coast, sw });
      if (shade) inner += path(d, { fill: 'none', stroke: 'rgba(0,0,0,0.08)', sw: sw * 3, extra: 'transform="translate(4 6)"' });
    }
  }
  return defs + at({ clip: id }, inner) + rect(0, 0, w, h, { r: 10, sw: sw + 2, stroke: coast });
}

// ---------------------------------------------------------------- Singapore
// Bay skyline: towers, the three-tower hotel with the long deck on top, the observation wheel, water. Origin = waterline centre. About 1700 wide.
export function baySkyline({ t = 0, far = '#a9bfd3', near = '#8fa9c2', water = '#3d7fa6' } = {}) {
  let s = '';
  // far towers
  [[-820, 120, 300], [-700, 90, 380], [-600, 110, 260], [-470, 80, 440], [-380, 120, 330], [520, 90, 300], [620, 120, 360], [760, 100, 280]].forEach(([x, w, h], i) => {
    s += rect(x, -h, w, h, { fill: far, sw: 5 });
    for (let y = -h + 24; y < -20; y += 34) s += line(x + 14, y, x + w - 14, y, { stroke: 'rgba(255,255,255,0.45)', sw: 5 });
  });
  // three-tower hotel with the deck
  for (const x of [-120, 10, 140]) s += path(`M${x},0 L${x + 14},-420 L${x + 96},-420 L${x + 84},0 Z`, { fill: '#e9e4d8', sw: 6 }) + line(x + 54, -410, x + 50, -10, { stroke: 'rgba(0,0,0,0.12)', sw: 8 });
  s += path('M-180,-420 L290,-438 Q300,-446 290,-452 L-176,-444 Q-196,-436 -180,-420 Z', { fill: '#d8d2c2', sw: 6 }) + flat('M-150,-444 L260,-452 L262,-446 L-150,-438 Z', '#8fd14f', 0.6);
  // near towers
  [[-300, 110, 260], [300, 120, 230], [420, 80, 300]].forEach(([x, w, h], i) => {
    s += rect(x, -h, w, h, { fill: near, sw: 5 });
    for (let r = 0; r * 30 < h - 40; r++) for (let c = 0; c < 3; c++) s += rect(x + 12 + c * ((w - 24) / 3), -h + 18 + r * 30, (w - 24) / 3 - 8, 14, { fill: rnd(i * 9 + r * 3 + c) > 0.6 ? '#ffe6a0' : 'rgba(28,27,34,0.2)', stroke: 'none' });
  });
  // observation wheel
  const wx = 620, wy = -230, R = 170, rot = t * 0.15;
  s += line(wx - 60, 0, wx, wy, { sw: 8 }) + line(wx + 60, 0, wx, wy, { sw: 8 }) + circle(wx, wy, R, { sw: 7 }) + circle(wx, wy, R - 18, { sw: 3, op: 0.5 });
  for (let i = 0; i < 12; i++) { const a = rot + (i / 12) * Math.PI * 2; s += line(wx, wy, wx + Math.cos(a) * R, wy + Math.sin(a) * R, { sw: 3, op: 0.6 }) + circle(wx + Math.cos(a) * R, wy + Math.sin(a) * R, 11, { fill: '#fbf8f0', sw: 4 }); }
  s += circle(wx, wy, 14, { fill: C.grey4, sw: 5 });
  // trees along the promenade and the water
  for (let x = -900; x < 900; x += 70) s += circle(x, -18, 26 + rnd(x) * 10, { fill: rnd(x + 3) > 0.5 ? '#4f8a3a' : '#3d6f2e', sw: 5 });
  s += rect(-1000, 0, 2000, 400, { fill: water, stroke: 'none' }) + line(-1000, 0, 1000, 0, { sw: 6 });
  for (let i = 0; i < 14; i++) { const x = -900 + ((i * 137 + t * 30) % 1800), y = 40 + (i % 5) * 46; s += path(`M${x},${y} q20,-10 40,0 t40,0`, { stroke: 'rgba(255,255,255,0.55)', sw: 5 }); }
  return s;
}

// ---------------------------------------------------------------- accounts office
// Stack of paper (invoices). Origin = bottom centre. n sheets-ish (height ~ n*7), w wide.
export function paperStack({ n = 20, w = 180, seed = 1, color = '#fffdf6' } = {}) {
  const h = n * 7;
  let s = '';
  for (let i = 0; i < Math.min(n, 40); i += 4) { const y = -i * 7, dx = (rnd(seed + i) - 0.5) * 16; s += rect(-w / 2 + dx, y - 30, w, 30, { fill: i % 8 ? color : '#f1ead6', sw: 4, r: 2 }); }
  const top = -h, dx = (rnd(seed + 99) - 0.5) * 14;
  s += rect(-w / 2 + dx, top - 26, w, 26, { fill: color, sw: 4, r: 2 }) + line(-w / 2 + dx + 20, top - 14, w / 2 + dx - 40, top - 14, { sw: 3, op: 0.35 });
  return s;
}

// Wire in-tray with papers. Origin = bottom centre.
export function inTray({ w = 200, papers = 3 } = {}) {
  let s = '';
  for (let i = 0; i < papers; i++) s += rect(-w / 2 + 16 + i * 4, -30 - i * 8, w - 40, 26, { fill: '#fffdf6', sw: 4 });
  return s + path(`M${-w / 2},-44 L${-w / 2 + 10},0 L${w / 2 - 10},0 L${w / 2},-44`, { fill: 'rgba(160,160,170,0.25)', sw: 6 }) + line(-w / 2 + 6, -22, w / 2 - 6, -22, { sw: 4, op: 0.6 });
}

// Rubber stamp on its pad. Origin = bottom centre of the pad. lift = how far the stamp is raised (px).
export function rubberStamp({ lift = 0, ink = C.red } = {}) {
  return rect(-70, -22, 140, 22, { fill: '#3a3942', r: 4 }) + rect(-58, -30, 116, 10, { fill: ink, stroke: 'none' }) +
    at({ y: -30 - lift }, rect(-46, -26, 92, 26, { fill: '#8a5a3a', r: 4 }) + rect(-12, -96, 24, 70, { fill: '#b07a4e' }) + ellipse(0, -104, 34, 22, { fill: '#5c3a26' }));
}

// Grey filing cabinet. Origin = bottom centre. drawers = number of drawers; open = index of an open drawer (-1 none).
export function filingCabinet({ w = 220, h = 520, drawers = 4, color = '#8d939b', open = -1 } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: color, r: 6 });
  const dh = (h - 30) / drawers;
  for (let i = 0; i < drawers; i++) {
    const y = -h + 16 + i * dh, o = i === open ? 40 : 0;
    if (o) s += rect(-w / 2 + 8, y - o * 0.4, w - 16, dh - 12, { fill: '#5b6068' }) + [0, 1, 2, 3].map(k => rect(-w / 2 + 24 + k * 40, y - o * 0.4 - 26, 34, 40, { fill: '#e8dcb8', sw: 3 })).join('');
    s += rect(-w / 2 + 12, y + o * 0.2, w - 24, dh - 14, { fill: tone(color, 0.1), sw: 5, r: 4 }) + rect(-30, y + 22 + o * 0.2, 60, 14, { fill: '#c9c6c0', sw: 4, r: 4 }) + rect(-22, y + 46 + o * 0.2, 44, 20, { fill: '#fbf8f0', sw: 3 });
  }
  return s;
}

// Ceiling fan. Origin = ceiling mount. a = blade angle in radians (spin it with time).
export function ceilingFan({ a = 0, drop = 120 } = {}) {
  let s = line(0, 0, 0, drop, { sw: 8 });
  for (let i = 0; i < 4; i++) { const k = Math.cos(a + i * Math.PI / 2); s += at({ x: 0, y: drop }, path(`M0,0 L${k * 260},${-8} L${k * 260},${12} Z`, { fill: '#8a5a3a', sw: 5 })); }
  return s + ellipse(0, drop + 4, 34, 18, { fill: '#c8a24a', sw: 5 });
}

// Huge thick binder (the annual filing). Origin = bottom centre. Spine faces us.
export function binder({ w = 420, h = 160, color = '#2c4a78', label = 'ANNUAL REPORT' } = {}) {
  let s = path(`M${-w / 2},${-h} L${-w / 2 + 40},${-h - 40} L${w / 2 + 40},${-h - 40} L${w / 2},${-h} Z`, { fill: tone(color, 0.15) });
  s += path(`M${w / 2},${-h} L${w / 2 + 40},${-h - 40} L${w / 2 + 40},-40 L${w / 2},0 Z`, { fill: '#fffdf6' });
  for (let y = -h + 12; y < -10; y += 10) s += line(w / 2 + 4, y, w / 2 + 36, y - 34, { sw: 2, op: 0.3 });
  s += rect(-w / 2, -h, w, h, { fill: color, r: 6 }) + rect(-w / 2 + 40, -h + 30, w - 80, h - 60, { fill: '#fbf8f0', r: 4, sw: 4 });
  s += text(label, 0, -h / 2 + 14, { size: 40, font: 'print', ls: 3 });
  return s;
}

// A page of the annual report, large and readable. Origin = centre. hl1 / hl2 0..1: the highlighter sweeping each key line.
export function reportPage({ w = 1100, h = 820, hl1 = 0, hl2 = 0, ring = 0 } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 16, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 });
  s += text('NVIDIA  ·  ANNUAL REPORT  ·  FISCAL 2025', 0, -h / 2 + 70, { size: 44, font: 'print', fill: C.grey4, ls: 2 }) + line(-w / 2 + 50, -h / 2 + 100, w / 2 - 50, -h / 2 + 100, { sw: 4 });
  const wavy = (y, len) => path(`M${-w / 2 + 70},${y} ` + Array.from({ length: Math.floor(len / 40) }, () => 'q10,-8 20,0 t20,0').join(' '), { sw: 4, op: 0.35 });
  let y = -h / 2 + 160;
  for (let i = 0; i < 3; i++, y += 46) s += wavy(y, w - 140 - (i === 2 ? 300 : 0));
  // key line 1
  y += 30;
  const l1 = '…products are almost always shipped elsewhere.', l1x = -w / 2 + 70;
  s += rect(l1x - 10, y - 44, (w - 140) * clamp(hl1) + 10, 62, { fill: '#f6e15a', stroke: 'none', op: 0.85 });
  s += text(l1, l1x, y, { size: 50, font: 'print', anchor: 'start' });
  y += 80;
  for (let i = 0; i < 3; i++, y += 46) s += wavy(y, w - 140 - (i === 1 ? 200 : 0));
  y += 30;
  const l2 = 'Shipments to Singapore: less than 2% of revenue.';
  s += rect(l1x - 10, y - 44, (w - 140) * clamp(hl2) + 10, 62, { fill: '#f6e15a', stroke: 'none', op: 0.85 });
  s += text(l2, l1x, y, { size: 50, font: 'print', anchor: 'start' });
  if (ring > 0) s += path(`M${l1x + 560},${y - 60} C${l1x + 900},${y - 76} ${l1x + 980},${y + 20} ${l1x + 760},${y + 34} C${l1x + 560},${y + 40} ${l1x + 520},${y - 30} ${l1x + 600},${y - 58}`, { stroke: C.red, sw: 9, extra: `pathLength="1" stroke-dasharray="${clamp(ring).toFixed(3)} 1"` });
  y += 80;
  for (let i = 0; i < 2; i++, y += 46) s += wavy(y, w - 140 - (i === 1 ? 420 : 0));
  return s;
}

// ---------------------------------------------------------------- map icons and nature
// Data centre: a low building with server windows and a blinking light. Origin = bottom centre. About 150 wide.
export function dataCenter({ t = 0, seed = 1, color = '#e3ded2' } = {}) {
  let s = rect(-76, -78, 152, 78, { fill: color, r: 4 }) + rect(-82, -92, 164, 18, { fill: C.grey4, r: 4 });
  for (let i = 0; i < 4; i++) { s += rect(-62 + i * 32, -64, 24, 50, { fill: '#2a2932', sw: 4, r: 2 }); for (let k = 0; k < 3; k++) s += circle(-50 + i * 32, -54 + k * 14, 3.5, { fill: rnd(seed * 11 + i * 3 + k + Math.floor(t * 4)) > 0.4 ? '#9be35a' : '#2f4a2a', stroke: 'none' }); }
  return s + rect(46, -116, 22, 26, { fill: C.grey3, sw: 4 });
}

// Company headquarters tower (generic, unnamed). Origin = bottom centre. About 90 wide.
export function hqTower({ h = 200, color = '#a9c4d6' } = {}) {
  let s = rect(-44, -h, 88, h, { fill: color }) + rect(-30, -h - 22, 60, 24, { fill: tone(color, -0.15) });
  for (let y = -h + 20; y < -16; y += 26) s += line(-30, y, 30, y, { stroke: 'rgba(255,255,255,0.6)', sw: 6 });
  return s;
}

// Conifer tree. Origin = bottom of the trunk. h = height. tint shifts the green (-1 darker .. 1 lighter).
export function pine({ h = 260, tint = 0, sway = 0, tag = false } = {}) {
  const g = tint >= 0 ? tone('#3f7a2c', tint * 0.35) : tone('#3f7a2c', tint * 0.4), hi = tone(g, 0.18);
  let s = rect(-12, -h * 0.2, 24, h * 0.2, { fill: '#7c4f30', sw: 5 });
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const y0 = -h * (0.16 + i * 0.24), y1 = y0 - h * 0.42, wv = h * (0.34 - i * 0.07), dx = sway * (i + 1) * 4;
    s += path(`M${-wv},${y0} Q0,${y0 + 14} ${wv},${y0} L${dx},${y1} Z`, { fill: g }) + flat(`M${dx},${y1 + 10} L${-wv * 0.7},${y0 - 6} L${-wv * 0.3},${y0 - 2} Z`, hi, 0.6);
  }
  if (tag) s += at({ x: h * 0.12, y: -h * 0.42 }, path('M0,0 l22,-8 l26,10 l-26,10 Z', { fill: C.red, sw: 4 }) + line(-14, -2, 2, 0, { sw: 4 }));
  return s;
}
