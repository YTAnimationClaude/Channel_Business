// More props for "paramount-steals-warner-bros": the Paramount blimp, the Netflix office, the boardroom, the street
// rally, the shredder, the gavel. Each returns SVG around the origin named in its comment.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, flat, text, clipRect, lerp, clamp, rnd } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { netflixN, netflixTile, paramountBadge, wbShield, hboMark, cnnLogo } from './logos.js';

// The Paramount blimp: a long silver-blue envelope with fins, a gondola and the mountain badge on its side.
// Origin = centre of the envelope. w = length. lights 0..1 turns on two searchlight beams pointing down.
export function blimp({ w = 620, t = 0, lights = 0 } = {}) {
  const h = w * 0.34, k = w / 620;
  let s = '';
  if (lights > 0) for (const dx of [-60, 60]) s += path(`M${dx * k},${h * 0.62} L${dx * k - 170 * k},${h * 0.62 + 900 * k} L${dx * k + 170 * k},${h * 0.62 + 900 * k} Z`, { fill: '#fff2b0', stroke: 'none', op: 0.22 * lights });
  // fins
  s += path(`M${w * 0.34},${-h * 0.18} L${w * 0.52},${-h * 0.62} L${w * 0.56},${-h * 0.58} L${w * 0.5},${-h * 0.08} Z`, { fill: '#0a3a8c', sw: 6 });
  s += path(`M${w * 0.34},${h * 0.18} L${w * 0.52},${h * 0.62} L${w * 0.56},${h * 0.58} L${w * 0.5},${h * 0.08} Z`, { fill: '#0a3a8c', sw: 6 });
  // envelope
  s += ellipse(0, 0, w / 2, h / 2, { fill: '#c9d3e6', sw: 7 });
  s += flat(`M${-w / 2 + 20},${h * 0.1} Q0,${h * 0.62} ${w / 2 - 20},${h * 0.1} Q0,${h * 0.42} ${-w / 2 + 20},${h * 0.1} Z`, 'rgba(10,40,100,0.18)');
  for (const u of [-0.25, 0, 0.25]) s += path(`M${u * w},${-h / 2 + 6} Q${u * w * 1.1},0 ${u * w},${h / 2 - 6}`, { stroke: '#9aa8c4', sw: 3 });
  s += path(`M${-w * 0.36},${-h * 0.26} Q${-w * 0.1},${-h * 0.46} ${w * 0.2},${-h * 0.4}`, { stroke: '#ffffff', sw: 9, op: 0.6 });
  // blue band and the badge
  s += at({ x: -w * 0.08, y: 0 }, paramountBadge(h * 0.4));
  // gondola
  s += rect(-70 * k, h / 2 - 8 * k, 140 * k, 48 * k, { fill: '#5b5a68', r: 14 * k, sw: 6 });
  for (let i = 0; i < 4; i++) s += rect(-56 * k + i * 30 * k, h / 2 + 4 * k, 20 * k, 18 * k, { fill: '#ffe6a0', r: 4, sw: 3 });
  // propellers spinning
  for (const dx of [-90, 90]) s += at({ x: dx * k, y: h / 2 + 16 * k }, line(0, -26 * k * Math.cos(t * 40), 0, 26 * k * Math.cos(t * 40), { sw: 6 }) + circle(0, 0, 6 * k, { fill: '#3a3942', sw: 3 }));
  return s;
}

// ---------------------------------------------------------------- the Netflix office
// Black-and-red office wall with the big N tile, a wreath (December), a long shelf. Full frame. floorY = skirting.
export function netflixOffice({ floorY = 1240, t = 0, wreath = 1, tileX = 300, tileY = 560, tileS = 250, wreathX = 820, wreathY = 520 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#2b2a30', stroke: 'none' });
  for (let x = -40; x < W + 80; x += 140) s += flat(`M${x},-100 H${x + 70} V${floorY} H${x} Z`, '#232228', 0.8);
  s += rect(-100, floorY, W + 200, H, { fill: '#6b5a52', stroke: 'none' });
  for (let y = floorY + 60, k = 0; y < H + 40; y += 70 + k * 12, k++) s += line(-100, y, W + 100, y, { sw: 4, stroke: '#4e413b', op: 0.7 });
  s += rect(-100, floorY - 24, W + 200, 30, { fill: '#1b1a20' });
  // red glow strip
  s += rect(-100, 330, W + 200, 16, { fill: '#e50914', stroke: 'none', op: 0.8 });
  s += at({ x: tileX, y: tileY }, netflixTile(tileS));
  if (wreath > 0) {
    s += at({ x: wreathX, y: wreathY, s: wreath }, circle(0, 0, 86, { fill: 'none', stroke: '#2f6b3a', sw: 40 }) + circle(0, 0, 86, { fill: 'none', stroke: INK, sw: 4, op: 0.0 }) +
      Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return ellipse(Math.cos(a) * 86, Math.sin(a) * 86, 24, 12, { fill: i % 2 ? '#3d8a48' : '#2f6b3a', sw: 3, extra: `transform="rotate(${a * 57.3 + 90} ${Math.cos(a) * 86} ${Math.sin(a) * 86})"` }); }).join('') +
      [0.5, 2.1, 3.7, 5.2].map(a => circle(Math.cos(a) * 92, Math.sin(a) * 92, 11, { fill: '#e50914', sw: 3 })).join('') +
      path('M-26,96 L0,80 L26,96 L14,130 M-14,130 L0,80', { fill: '#e50914', sw: 4 }));
  }
  return s;
}
// A wall shelf (origin = left end, top of board), w long.
export function shelf(w = 520) {
  return rect(0, 0, w, 24, { fill: '#5c3a26', sw: 6 }) + path(`M40,24 v40 h30 M${w - 40},24 v40 h-30`, { sw: 6 });
}
// A small trophy model of the Warner Bros. water tower on a plinth (origin = plinth bottom centre).
export function towerModel(s = 1) {
  return at({ s }, rect(-70, -30, 140, 30, { fill: '#d9b25a', sw: 5 }) + line(-40, -30, -26, -150, { sw: 8 }) + line(40, -30, 26, -150, { sw: 8 }) + line(-34, -90, 34, -90, { sw: 5 }) +
    rect(-56, -230, 112, 84, { fill: '#e9e2d0', r: 8, sw: 6 }) + path('M-64,-226 L0,-280 L64,-226 Z', { fill: '#7b7f9c', sw: 6 }) + at({ y: -188 }, wbShield(70)));
}

// ---------------------------------------------------------------- the boardroom
// Wood-panelled boardroom wall with tall windows onto the hills and a WB shield plaque. Full frame.
export function boardroomWall({ floorY = 1240, night = 0 } = {}) {
  let s = rect(-100, -100, W + 200, floorY + 100, { fill: '#8a5a3c', stroke: 'none' });
  for (let x = -60; x < W + 80; x += 180) s += rect(x, 120, 150, floorY - 200, { fill: 'none', stroke: '#6e4530', sw: 6 });
  // two windows
  for (const x of [70, 740]) {
    s += rect(x, 300, 270, 520, { fill: night ? '#2a305a' : '#bfe0ee', sw: 8 });
    s += path(`M${x},${700} Q${x + 80},${640} ${x + 150},${680} Q${x + 220},${640} ${x + 270},${670} V${820} H${x} Z`, { fill: '#b7a98c', stroke: 'none' });
    s += line(x + 135, 300, x + 135, 820, { sw: 6 }) + line(x, 560, x + 270, 560, { sw: 6 });
  }
  s += at({ x: 540, y: 470 }, circle(0, 0, 150, { fill: '#e9e2d0', sw: 8 }) + wbShield(200));
  s += rect(-100, floorY, W + 200, H, { fill: '#4a3a3a', stroke: 'none' });
  s += rect(-100, floorY - 24, W + 200, 30, { fill: '#5c3a26' });
  return s;
}
// The long boardroom table seen from the front. Origin = front edge centre, top surface y = -depth..0.
export function boardTable(w = 1000, { top = '#5c3a26', front = '#4a2c1c', depth = 70 } = {}) {
  return path(`M${-w / 2 + 50},${-depth} H${w / 2 - 50} L${w / 2},0 H${-w / 2} Z`, { fill: top, sw: 7 }) + path(`M${-w / 2 + 120},${-depth + 14} H${w / 2 - 120} L${w / 2 - 90},-12 H${-w / 2 + 90} Z`, { fill: tone(top, 0.12), stroke: 'none', op: 0.6 }) +
    rect(-w / 2, 0, w, 320, { fill: front, sw: 7 }) + line(-w / 2 + 30, 40, w / 2 - 30, 40, { stroke: tone(front, -0.3), sw: 5 });
}
// A paper shredder with a bin: feed 0..1 pulls the sheet in, strips fall out below. Origin = bottom centre.
export function shredder({ feed = 0, t = 0 } = {}) {
  let s = rect(-110, -260, 220, 260, { fill: '#8d8a96', r: 16, sw: 7 }) + rect(-110, -260, 220, 30, { fill: '#5b5a68', r: 10, sw: 6 });
  s += rect(-80, -250, 160, 10, { fill: INK, stroke: 'none' });
  // sheet above the slot
  if (feed < 1) s += rect(-70, -250 - 200 * (1 - feed), 140, 200 * (1 - feed), { fill: '#fffdf6', sw: 5 }) + (feed < 0.6 ? line(-46, -230 - 200 * (1 - feed) + 30, 40, -230 - 200 * (1 - feed) + 30, { sw: 4, op: 0.4 }) : '');
  // strips in the window
  s += rect(-80, -200, 160, 150, { fill: '#c9d3e6', r: 8, sw: 5 });
  const n = Math.round(clamp(feed) * 12);
  for (let i = 0; i < n; i++) s += path(`M${-70 + i * 12},${-198} q${Math.sin(i + t * 6) * 8},60 ${Math.sin(i * 2.3) * 10},${120 + (i % 3) * 8}`, { stroke: '#fffdf6', sw: 6 });
  s += circle(80, -244, 6, { fill: feed > 0 && feed < 1 ? '#7cd36a' : '#3a3942', sw: 3 });
  return s;
}

// ---------------------------------------------------------------- the street rally
// A wooden soapbox crate (origin = bottom centre).
export function crate(w = 260, h = 160) {
  return rect(-w / 2, -h, w, h, { fill: '#b98a5a', sw: 7 }) + line(-w / 2, -h / 2, w / 2, -h / 2, { sw: 5, stroke: '#7a5a3a' }) + line(-w / 2 + 20, -h + 10, w / 2 - 20, -10, { sw: 5, stroke: '#7a5a3a' });
}
// A megaphone pointing right (origin = handle end). s = size.
export function megaphone(s = 1, { color = '#e8e2d0' } = {}) {
  return at({ s }, path('M0,-16 L60,-22 L150,-60 L150,60 L60,22 L0,16 Z', { fill: color, sw: 6 }) + ellipse(150, 0, 16, 60, { fill: tone(color, -0.25), sw: 6 }) + rect(30, 14, 18, 40, { fill: '#5b5a68', r: 4, sw: 4 }));
}
// A tall billboard on posts showing the whole company's logos (studio shield, HBO, CNN). Origin = ground centre.
// show: [0..1 x3] how far each tile has popped; ring 0..1 draws a red ring round all three.
export function companyBoard({ w = 820, h = 360, show = [1, 1, 1], post = 300 } = {}) {
  let s = line(-w / 3, 0, -w / 3, -post, { sw: 16, stroke: '#6e6a62' }) + line(w / 3, 0, w / 3, -post, { sw: 16, stroke: '#6e6a62' });
  s += rect(-w / 2, -post - h, w, h, { fill: '#fbf8f0', r: 12, sw: 8 });
  const cy = -post - h / 2, xs = [-w / 3, 0, w / 3];
  const tiles = [wbShield(200), rect(-120, -60, 240, 120, { fill: '#fbf8f0', stroke: 'none' }) + hboMark(64), cnnLogo(210)];
  tiles.forEach((tile, i) => { if (show[i] > 0) s += at({ x: xs[i], y: cy, s: show[i] }, tile); });
  return s;
}

// A judge's gavel and block (origin = block centre). swing 0..1: 0 raised, 1 struck.
export function gavel({ swing = 1 } = {}) {
  const a = lerp(-55, 0, clamp(swing));
  return ellipse(0, 20, 120, 26, { fill: '#5c3a26', sw: 6 }) + ellipse(0, 10, 120, 26, { fill: '#8a5a3c', sw: 6 }) +
    at({ x: 160, y: -10, r: a }, line(0, 0, -150, -40, { sw: 14, stroke: '#6e4530' }) + line(0, 0, -150, -40, { sw: 4 }) + at({ x: -160, y: -42, r: -15 }, rect(-34, -52, 68, 104, { fill: '#8a5a3c', r: 14, sw: 6 }) + rect(-38, -20, 76, 16, { fill: '#d9b25a', sw: 4 })));
}
// A thick legal complaint (origin = centre), with a blue backing sheet.
export function lawsuit({ w = 300, h = 380 } = {}) {
  return rect(-w / 2 + 14, -h / 2 + 14, w, h, { fill: '#2c4a78', r: 6, sw: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 6 }) +
    rect(-w / 2 - 6, -h / 2 - 6, w + 12, 30, { fill: '#2c4a78', r: 6, sw: 5 }) +
    Array.from({ length: 8 }, (_, i) => rect(-w / 2 + 30, -h / 2 + 70 + i * 34, (i % 3 === 2 ? 0.5 : 0.8) * w, 12, { fill: '#c9c2b2', stroke: 'none', r: 6 })).join('') +
    path(`M${w / 2 - 110},${h / 2 - 50} q20,-30 34,-4 t30,-8 t30,6`, { stroke: '#2a3a8a', sw: 4 });
}

// A briefcase lying open toward the viewer, full of banknote bundles. Origin = bottom centre. open 0..1.
export function cashCase({ w = 300, open = 1 } = {}) {
  const h = w * 0.62, lid = h * open;
  let s = rect(-w / 2, -h, w, h, { fill: '#5c3a26', r: 14, sw: 7 });
  s += rect(-w / 2 + 16, -h + 16, w - 32, h - 32, { fill: '#7a9a5a', r: 8, sw: 5 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += rect(-w / 2 + 26 + c * (w - 52) / 4, -h + 26 + r * (h - 52) / 3, (w - 52) / 4 - 8, (h - 52) / 3 - 8, { fill: '#a9cf8a', r: 4, sw: 3 }) + rect(-w / 2 + 26 + c * (w - 52) / 4 + (w - 52) / 8 - 10, -h + 26 + r * (h - 52) / 3, 12, (h - 52) / 3 - 8, { fill: '#e9e2d0', stroke: 'none' });
  if (open > 0.02) s += path(`M${-w / 2},${-h} L${-w / 2 + 20},${-h - lid} L${w / 2 - 20},${-h - lid} L${w / 2},${-h} Z`, { fill: '#6e4530', sw: 7 });
  s += rect(-36, -h - lid - 22, 72, 22, { fill: 'none', sw: 8, r: 8, op: open > 0.5 ? 1 : 0 });
  return s;
}
// A crumpled paper ball. Origin = centre. r = radius.
export function paperBall(r = 40) {
  return circle(0, 0, r, { fill: '#fffdf6', sw: 5 }) + path(`M${-r * 0.6},${-r * 0.2} l${r * 0.4},${r * 0.3} l${r * 0.3},${-r * 0.5} M${r * 0.1},${r * 0.5} l${r * 0.4},${-r * 0.3}`, { sw: 3.5, op: 0.6 });
}
// An offer letter with the Paramount badge at the top. Origin = centre.
export function offerLetter({ w = 220, h = 290 } = {}) {
  return rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 5 }) + at({ x: 0, y: -h / 2 + 52 }, paramountBadge(36, { word: false })) +
    Array.from({ length: 5 }, (_, i) => rect(-w / 2 + 26, -h / 2 + 112 + i * 28, (i === 4 ? 0.4 : 0.78) * w, 10, { fill: '#c9c2b2', stroke: 'none', r: 5 })).join('');
}
