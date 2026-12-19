// Sets and props for "musk-openai-two-hour-verdict" outside the courtroom: the small 2015 nonprofit lab, the charity jar,
// the lab that grows into a tower with a for-profit wing, a chat window, Microsoft's money crate, the torn promise
// scroll, the deadline door, the higher court on a hill, a phone with a post. Origins are named in each comment.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clamp, lerp, rnd, wob, ease, ramp } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { bill } from '../../../engine/props/money.js';
import { openaiBadge, openaiBlossom, microsoftMark } from './logos.js';

// a red heart (the charity sign). Origin = centre. r = half width.
export function heart(r = 40, { fill = '#e0505a', sw } = {}) {
  const k = r / 40;
  return path(`M0,${30 * k} C${-50 * k},${-4 * k} ${-44 * k},${-46 * k} ${-18 * k},${-44 * k} C${-6 * k},${-43 * k} 0,${-34 * k} 0,${-26 * k} C0,${-34 * k} ${6 * k},${-43 * k} ${18 * k},${-44 * k} C${44 * k},${-46 * k} ${50 * k},${-4 * k} 0,${30 * k} Z`, { fill, sw: sw ?? Math.max(4, 6 * k) }) +
    path(`M${-26 * k},${-28 * k} q8,-8 16,-4`, { stroke: 'rgba(255,255,255,0.7)', sw: 5 * k });
}

// The small 2015 lab: a plain room with whiteboards, desks with old monitors, a window, plants. Origin = top-left of frame.
export function labRoom({ floorY = 1260, t = 0, logo = { x: 540, y: 360 }, heartP = 0 } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: '#e3ddcf', stroke: 'none' });
  for (let i = 0; i < 16; i++) s += line(-300 + i * 110, -300, -300 + i * 110, floorY, { stroke: 'rgba(0,0,0,0.035)', sw: 30 });
  s += rect(-300, floorY - 40, W + 600, 40, { fill: '#c9c0ae', sw: 6 });
  s += rect(-300, floorY, W + 600, 800, { fill: '#a89a84', stroke: 'none' }) + line(-300, floorY, W + 300, floorY);
  for (let i = 0; i < 8; i++) s += line(-300 + i * 220, floorY, -900 + i * 380, H + 200, { stroke: 'rgba(0,0,0,0.08)', sw: 5 });
  // window right with city
  const wx = 760, wy = 520, ww = 300, wh = 360;
  s += rect(wx - 14, wy - 14, ww + 28, wh + 28, { fill: '#f6f2ea', r: 6 }) + rect(wx, wy, ww, wh, { fill: '#bfe3f2' });
  for (let i = 0; i < 5; i++) { const bx = wx + 10 + i * 60, bh = 80 + rnd(i + 3) * 140; s += rect(bx, wy + wh - bh, 50, bh, { fill: '#a8a9bf', sw: 4 }); }
  s += line(wx + ww / 2, wy, wx + ww / 2, wy + wh, { sw: 6 }) + line(wx, wy + wh / 2, wx + ww, wy + wh / 2, { sw: 6 });
  // whiteboard left with doodles of a neural net
  s += rect(40, 520, 380, 270, { fill: '#fbfbf8', r: 6, sw: 7 }) + rect(40, 790, 380, 16, { fill: '#c9c4b8', sw: 5 });
  const nodes = [[110, 590], [110, 720], [230, 560], [230, 655], [230, 750], [350, 655]];
  for (const [a, b] of [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]]) s += line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], { stroke: '#4a7fc1', sw: 4 });
  for (const [x, y] of nodes) s += circle(x, y, 16, { fill: '#fbfbf8', stroke: '#4a7fc1', sw: 5 });
  // the sign: the OpenAI badge with the name on a plaque, a heart popping above
  if (logo) {
    s += at({ x: logo.x, y: logo.y }, rect(-220, -66, 440, 132, { r: 16, fill: '#fbf8f0', sw: 7 }) + at({ x: -150 }, openaiBadge(48)) + text('OpenAI', 40, 22, { size: 64, font: 'print', weight: 700, anchor: 'middle' }));
    if (heartP > 0) s += at({ x: logo.x + 210, y: logo.y - 70, s: heartP, r: 10 }, heart(44));
  }
  return s;
}

// A big glass charity jar with a heart label. Origin = bottom centre. fill 0..1 = how full of bills.
export function charityJar({ w = 300, h = 380, fill = 0, seed = 2, logo = false } = {}) {
  let s = ellipse(0, -4, w / 2 + 10, 18, { fill: C.shadow, stroke: 'none' });
  const body = `M${-w / 2 + 20},${-h + 50} C${-w / 2},${-h + 90} ${-w / 2},${-30} ${-w / 2 + 30},0 L${w / 2 - 30},0 C${w / 2},${-30} ${w / 2},${-h + 90} ${w / 2 - 20},${-h + 50} Z`;
  s += path(body, { fill: 'rgba(214,236,244,0.55)', sw: 7 });
  const fh = (h - 70) * clamp(fill);
  if (fh > 4) {
    let b = '';
    for (let i = 0; i < 16 * fill + 2; i++) { const y = -20 - (i / (16 * fill + 2)) * fh, x = (rnd(seed + i) - 0.5) * (w - 110); b += at({ x, y, r: (rnd(seed + i * 3) - 0.5) * 60 }, bill({ w: 110, h: 54 })); }
    s += `<g clip-path="url(#jarclip${seed})">${b}</g><defs><clipPath id="jarclip${seed}"><path d="${body}"/></clipPath></defs>`;
  }
  s += path(body, { sw: 7 }) + rect(-w / 2 + 6, -h + 10, w - 12, 46, { r: 12, fill: '#c9c4b8', sw: 6 });
  s += flat(`M${-w / 2 + 40},${-h + 80} C${-w / 2 + 22},${-h + 160} ${-w / 2 + 24},${-90} ${-w / 2 + 44},${-40} L${-w / 2 + 60},${-40} C${-w / 2 + 42},${-120} ${-w / 2 + 44},${-h + 160} ${-w / 2 + 58},${-h + 80} Z`, 'rgba(255,255,255,0.55)');
  // label
  s += rect(-90, -h / 2 - 60, 180, 130, { r: 14, fill: '#fbf8f0', sw: 5 }) + at({ x: 0, y: -h / 2 + 4 }, logo ? openaiBadge(44) : heart(46));
  return s;
}

// The building that grows: a small brick lab (the nonprofit, with a heart) that becomes a glass tower with a wide
// for-profit wing carrying a $ sign. Origin = bottom centre. grow 0..1 tower height; wing 0..1 the side wing grows.
export function growingHQ({ grow = 0, wing = 0, t = 0, glow = 0 } = {}) {
  let s = '';
  // the for-profit wing (behind, to the right)
  if (wing > 0) {
    const wh = lerp(0, 600, ease.out(wing)), wx = 150;
    s += rect(wx, -wh, 330, wh, { fill: '#3c6a5a' });
    for (let r = 0; r < Math.floor(wh / 90); r++) for (let c2 = 0; c2 < 3; c2++) s += rect(wx + 30 + c2 * 100, -wh + 40 + r * 90, 70, 50, { fill: '#9fd8c0', sw: 4, r: 4 });
    if (wing > 0.6) s += at({ x: wx + 165, y: -wh - 80, s: ramp(wing, 0.6, 1, ease.back) }, circle(0, 0, 70, { fill: '#f6c945', sw: 7 }) + text('$', 0, 30, { size: 96, font: 'marker', anchor: 'middle', fill: '#2f7a3a' }));
  }
  // main tower
  const th = lerp(320, 720, ease.inOut(grow)), tw = lerp(300, 340, grow);
  s += rect(-tw / 2, -th, tw, th, { fill: '#c76f4f' });
  for (let r = 0; r < th / 40; r++) s += line(-tw / 2 + 4, -th + r * 40, tw / 2 - 4, -th + r * 40, { stroke: 'rgba(0,0,0,0.08)', sw: 4 });
  const rows = Math.floor((th - 60) / 80);
  for (let r = 0; r < rows; r++) for (let c2 = 0; c2 < 3; c2++) {
    const lit = glow > 0 && rnd(r * 7 + c2) < glow;
    if (r === 0 && c2 === 1) continue;
    s += rect(-tw / 2 + 26 + c2 * (tw - 52) / 3, -th + 50 + r * 80, (tw - 52) / 3 - 18, 50, { fill: lit ? '#ffe6a0' : '#f3e5c8', sw: 4, r: 3 });
  }
  // door, cornice and badge
  s += rect(-50, -120, 100, 120, { fill: '#5c3a26', sw: 6, r: 6 }) + at({ x: 0, y: -th + 0 }, rect(-90, -26, 180, 26, { fill: tone('#8fb4d6', -0.3), sw: 6 }));
  s += at({ x: 0, y: -th - 90 }, openaiBadge(66));
  // the nonprofit heart stays on the main building
  s += at({ x: 0, y: -th + 72 }, heart(36));
  return s;
}

// A simple chat window (ChatGPT-like, no copied UI): a rounded screen with bubbles typing in. Origin = centre.
export function chatWindow({ w = 460, h = 340, p = 1, t = 0 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { r: 22, fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { r: 22, fill: '#fbfbf8', sw: 7 });
  s += rect(-w / 2, -h / 2, w, 56, { r: 22, fill: '#e8e6df', sw: 7 }) + rect(-w / 2 + 4, -h / 2 + 30, w - 8, 26, { fill: '#e8e6df', stroke: 'none' }) + line(-w / 2, -h / 2 + 56, w / 2, -h / 2 + 56, { sw: 5 });
  s += at({ x: -w / 2 + 40, y: -h / 2 + 28 }, openaiBlossom(16, { bg: '#e8e6df' }));
  const b1 = clamp(p * 3), b2 = clamp(p * 3 - 1), b3 = clamp(p * 3 - 2);
  if (b1 > 0) s += at({ x: w / 2 - 130, y: -h / 2 + 110, s: b1 }, rect(-100, -26, 200, 52, { r: 24, fill: '#cfe3f5', sw: 5 }) + line(-70, 0, 60, 0, { stroke: '#4a7fc1', sw: 6 }));
  if (b2 > 0) s += at({ x: -w / 2 + 170, y: -h / 2 + 190, s: b2 }, rect(-140, -30, 280, 60, { r: 24, fill: '#efeee9', sw: 5 }) + line(-110, -8, 100, -8, { stroke: C.grey3, sw: 6 }) + line(-110, 10, 40, 10, { stroke: C.grey3, sw: 6 }));
  if (b3 > 0) s += at({ x: -w / 2 + 150, y: -h / 2 + 270, s: b3 }, rect(-120, -22, 240, 44, { r: 20, fill: '#efeee9', sw: 5 }) + line(-90, 0, 50 + Math.sin(t * 6) * 20, 0, { stroke: C.grey3, sw: 6 }));
  return s;
}

// A wooden crate of cash with the Microsoft mark on its side, hanging from a crane hook when hook = true. Origin = bottom centre.
export function moneyCrate({ w = 320, h = 200, hook = false, rope = 600 } = {}) {
  let s = '';
  if (hook) s += line(-w / 2 + 30, -h, 0, -h - 140, { sw: 5 }) + line(w / 2 - 30, -h, 0, -h - 140, { sw: 5 }) + line(0, -h - 140, 0, -h - 140 - rope, { sw: 6 }) + path(`M-14,${-h - 150} q14,-30 28,0`, { sw: 7 });
  // bills poking over the top
  for (let i = 0; i < 5; i++) s += at({ x: -w / 2 + 50 + i * (w - 100) / 4, y: -h + 6, r: (i - 2) * 9 }, bill({ w: 100, h: 50 }));
  s += rect(-w / 2, -h, w, h, { fill: '#c99a62', r: 6 });
  for (let i = 1; i < 4; i++) s += line(-w / 2 + 6, -h + i * h / 4, w / 2 - 6, -h + i * h / 4, { stroke: '#8a5a3a', sw: 4 });
  s += line(-w / 2, -h, w / 2, 0, { stroke: '#8a5a3a', sw: 8 }) + rect(-w / 2, -h, w, h, { r: 6, sw: 7 });
  s += at({ x: 0, y: -h / 2 }, rect(-64, -64, 128, 128, { r: 10, fill: '#fbf8f0', sw: 5 }) + microsoftMark(96));
  return s;
}

// The promise scroll (an old paper with a heart seal); torn 0..1 rips it in two halves apart. Origin = centre.
export function promiseScroll({ w = 360, h = 460, torn = 0 } = {}) {
  const page = (clipLeft) => {
    let p = rect(-w / 2, -h / 2, w, h, { r: 10, fill: '#fbf3df', sw: 7 });
    for (let i = 0; i < 4; i++) p += path(`M${-w / 2 + 40},${-h / 2 + 140 + i * 40} q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0`, { sw: 4, op: 0.4 });
    p += at({ x: 0, y: -h / 2 + 70 }, heart(44));
    p += ellipse(0, -h / 2, w / 2 + 14, 22, { fill: '#e8d9b4', sw: 6 }) + ellipse(0, h / 2, w / 2 + 14, 22, { fill: '#e8d9b4', sw: 6 });
    return p;
  };
  if (torn <= 0) return page();
  const zig = Array.from({ length: 11 }, (_, i) => `${(i % 2 ? 14 : -14)},${-h / 2 - 30 + i * (h + 60) / 10}`).join(' L');
  const L = `M${-w},${-h} L0,${-h} L${zig} L0,${h} L${-w},${h} Z`, R = `M${w},${-h} L0,${-h} L${zig} L0,${h} L${w},${h} Z`;
  const d = lerp(0, 46, ease.out(torn)), r = lerp(0, 9, torn);
  return `<defs><clipPath id="tornL"><path d="${L}"/></clipPath><clipPath id="tornR"><path d="${R}"/></clipPath></defs>` +
    at({ x: -d, r: -r }, `<g clip-path="url(#tornL)">${page()}</g>`) + at({ x: d, r }, `<g clip-path="url(#tornR)">${page()}</g>`);
}

// The deadline door: a tall door in a stone frame with a clock above it; shut 0..1 slides a heavy gate down. Origin = bottom centre.
export function deadlineDoor({ w = 380, h = 640, shut = 0, min = 0, lock = 0 } = {}) {
  let s = rect(-w / 2 - 50, -h - 60, w + 100, h + 60, { fill: '#cfc8b8', r: 8 }) + rect(-w / 2, -h, w, h, { fill: '#ffe9a8' });
  s += flat(`M${-w / 2},0 L${w / 2},0 L${w / 2 + 200},120 L${-w / 2 - 200},120 Z`, 'rgba(255,233,168,0.35)');
  const gh = h * ease.in(clamp(shut));
  if (gh > 0) {
    s += rect(-w / 2, -h, w, gh, { fill: '#5b5a60' });
    for (let i = 1; i < 6; i++) s += line(-w / 2 + i * w / 6, -h, -w / 2 + i * w / 6, -h + gh, { stroke: '#3a3942', sw: 8 });
    for (let j = 1; j < 8; j++) if (j * h / 8 < gh) s += line(-w / 2, -h + j * h / 8, w / 2, -h + j * h / 8, { stroke: '#3a3942', sw: 6 });
    s += rect(-w / 2, -h, w, gh, { sw: 7 });
  }
  if (lock > 0) s += at({ x: 0, y: -h / 2, s: lock }, rect(-50, -30, 100, 80, { r: 10, fill: '#d9b25a', sw: 6 }) + path('M-30,-30 v-30 a30,30 0 0 1 60,0 v30', { sw: 12 }) + circle(0, 8, 10, { fill: INK }));
  s += rect(-w / 2 - 50, -h - 60, w + 100, h + 60, { sw: 7, r: 8 }) + rect(-w / 2, -h, w, h, { sw: 7 });
  return s;
}

// The higher court on a hill: a white columned building far up a staircase. Origin = bottom centre of the stairs.
export function higherCourt({ w = 520, steps = 9 } = {}) {
  let s = '';
  for (let i = 0; i < steps; i++) { const sw2 = w + 260 - i * 26; s += rect(-sw2 / 2, -40 - i * 40, sw2, 40, { fill: i % 2 ? '#e9e4d8' : '#dcd6c8', sw: 5 }); }
  const by = -40 * steps;
  s += rect(-w / 2, by - 300, w, 300, { fill: '#f1ede2' });
  for (let i = 0; i < 6; i++) { const cx = -w / 2 + 40 + i * (w - 80) / 5; s += rect(cx - 18, by - 280, 36, 270, { fill: '#fbf8f0', sw: 5 }) + line(cx - 6, by - 270, cx - 6, by - 20, { stroke: 'rgba(0,0,0,0.12)', sw: 5 }); }
  s += rect(-w / 2 - 20, by - 320, w + 40, 30, { fill: '#e9e4d8', sw: 6 });
  s += poly([[-w / 2 - 40, by - 320], [0, by - 460], [w / 2 + 40, by - 320]], { fill: '#f1ede2', sw: 7 });
  s += circle(0, by - 380, 30, { fill: '#d9b25a', sw: 5 });
  return s;
}

// A phone with a post being typed. Origin = centre. p 0..1 how much is typed.
export function phonePost({ w = 260, h = 470, p = 1, angry = 0 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { r: 36, fill: '#1c1b22' }) + rect(-w / 2 + 16, -h / 2 + 50, w - 32, h - 100, { r: 14, fill: '#fbfbf8', sw: 4 });
  s += circle(-w / 2 + 56, -h / 2 + 100, 24, { fill: '#c9c4b8', sw: 4 }) + line(-w / 2 + 92, -h / 2 + 92, w / 2 - 40, -h / 2 + 92, { sw: 7, op: 0.8 }) + line(-w / 2 + 92, -h / 2 + 112, w / 2 - 90, -h / 2 + 112, { sw: 5, op: 0.35 });
  const n = Math.round(6 * clamp(p));
  for (let i = 0; i < n; i++) s += line(-w / 2 + 40, -h / 2 + 160 + i * 34, w / 2 - 40 - (i % 3) * 30, -h / 2 + 160 + i * 34, { sw: 6, op: 0.55, stroke: angry && i < 2 ? '#c8322b' : INK });
  return s;
}
