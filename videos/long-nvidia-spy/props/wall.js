// Props for the "wall" chapter of long-nvidia-spy (horizontal frame). One function per prop; origin stated per prop.
// All drawn here in code for this video (built for the wall chapter, 2026-12-08). Reusable: nothing reads a clock.
import { C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, rnd, wob, clamp, lerp, ease } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';

// Brick wall that can rise row by row. Origin = bottom-left; spans w to the right, about h tall.
// rise 0..1: how many rows are built (a partial row drops in). cap: stone coping on top once fully built.
export function brickWall(w = 1200, h = 420, { rise = 1, seed = 1, color = '#b8664c', bw = 104, bh = 46, cap = true } = {}) {
  const rows = Math.max(1, Math.round(h / bh)), shown = rise * rows, mort = tone(color, -0.4);
  let s = '';
  for (let r = 0; r < rows; r++) {
    const k = clamp(shown - r); if (k <= 0) break;
    const y = -(r + 1) * bh, drop = -(1 - ease.out(k)) * 90;
    const off = r % 2 ? -bw / 2 : 0;
    for (let x = off, i = 0; x < w; x += bw, i++) {
      const x0 = Math.max(0, x), x1 = Math.min(w, x + bw);
      if (x1 - x0 < 6) continue;
      const v = rnd(seed * 13 + r * 31 + i * 7);
      const fill = v < 0.22 ? tone(color, -0.1) : v > 0.86 ? tone(color, 0.14) : color;
      s += rect(x0, y + drop, x1 - x0, bh, { fill, stroke: mort, sw: 4, op: k < 1 ? k : undefined });
      if (v > 0.93) s += line(x0 + 14, y + drop + 12, x0 + 34, y + drop + 22, { stroke: mort, sw: 3 }); // a crack here and there
    }
  }
  const top = Math.min(shown, rows) * bh;
  if (rise >= 1) {
    s += flat(`M0,${-top} H${w} V${-top + 26} H0 Z`, 'rgba(0,0,0,0.12)');
    if (cap) s += rect(-16, -top - 30, w + 32, 34, { fill: '#b3ada3', r: 4 }) + line(0, -top - 12, w, -top - 12, { stroke: 'rgba(255,255,255,0.35)', sw: 4 });
    s += line(0, 0, 0, -top) + line(w, 0, w, -top);
  }
  return s;
}

// Iron gate between two stone pillars. Origin = ground centre of the opening (opening w wide, h tall).
// open 0..1 swings the leaves back; lock 0..1 pops a chain and padlock across the middle. Draw the view behind it first.
export function gate({ w = 300, h = 360, open = 0, lock = 0, iron = '#34333c', pillar = '#b3ada3', lamp = true } = {}) {
  let s = '';
  const lw = w / 2, k = 1 - open * 0.82;
  const leaf = () => {
    let g = '';
    for (let i = 1; i <= 5; i++) { const x = (lw * i) / 6; g += line(x, -h + 10, x, 0, { stroke: iron, sw: 10 }) + line(x, -h + 10, x, 0, { sw: 3, op: 0.5 }) + poly([[x - 9, -h + 12], [x, -h - 16], [x + 9, -h + 12]], { fill: iron, sw: 4 }); }
    g += rect(0, -h + 10, lw, h - 10, { sw: 8 }) + rect(0, -h * 0.55, lw, 14, { fill: iron, sw: 4 }) + rect(0, -h * 0.16, lw, 14, { fill: iron, sw: 4 });
    g += path(`M${lw * 0.2},${-h * 0.55} q${lw * 0.3},-60 ${lw * 0.6},0`, { stroke: iron, sw: 8 });
    return g;
  };
  s += at({ x: -lw, sx: k }, leaf()) + at({ x: lw, sx: -k }, leaf());
  for (const d of [-1, 1]) {
    const px = d < 0 ? -lw - 90 : lw;
    s += rect(px, -h - 70, 90, h + 70, { fill: pillar }) + rect(px - 12, -h - 96, 114, 30, { fill: tone(pillar, -0.12), r: 4 }) + flat(`M${px + 60},${-h - 66} h30 v${h + 66} h-30 Z`, 'rgba(0,0,0,0.12)');
    for (let y = -h + 20; y < 0; y += 80) s += line(px + 6, y, px + 84, y, { sw: 3, op: 0.3 });
    if (lamp) s += at({ x: px + 45, y: -h - 96 }, rect(-6, -40, 12, 40, { fill: iron, sw: 4 }) + path('M-26,-40 L26,-40 L18,-100 L-18,-100 Z', { fill: '#ffe9a8' }) + path('M-30,-100 L30,-100 L0,-124 Z', { fill: iron, sw: 5 }));
  }
  if (lock > 0) {
    const L = clamp(lock);
    s += at({ y: -h * 0.42, s: L }, chain(-lw * 0.42, -26, lw * 0.42, 26) + chain(-lw * 0.42, 26, lw * 0.42, -26) + at({ y: 34 }, padlock()));
  }
  return s;
}

// A run of chain links from (x1,y1) to (x2,y2). Origin = the caller's.
export function chain(x1, y1, x2, y2, { color = '#8d8a86', r = 15 } = {}) {
  const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / (r * 1.5))), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  let s = '';
  for (let i = 0; i <= n; i++) s += at({ x: lerp(x1, x2, i / n), y: lerp(y1, y2, i / n), r: ang + (i % 2 ? 90 : 0) }, ellipse(0, 0, r, r * 0.6, { stroke: INK, sw: 9 }) + ellipse(0, 0, r, r * 0.6, { stroke: color, sw: 4 }));
  return s;
}

// Padlock. Origin = centre of the body. open 0..1 lifts the shackle.
export function padlock({ open = 0, body = '#d9b25a' } = {}) {
  const up = open * 22;
  return path(`M-20,-20 L-20,${-46 - up} A20,20 0 0 1 20,${-46 - up} L20,${-20 - up}`, { stroke: INK, sw: 18 }) + path(`M-20,-20 L-20,${-46 - up} A20,20 0 0 1 20,${-46 - up} L20,${-20 - up}`, { stroke: '#a9a9b4', sw: 8 }) +
    rect(-36, -26, 72, 58, { fill: body, r: 10 }) + flat('M-30,-20 h16 v46 h-16 Z', 'rgba(255,255,255,0.3)') + circle(0, -2, 8, { fill: INK, stroke: 'none' }) + rect(-3, 0, 6, 16, { fill: INK, stroke: 'none' });
}

// US flag on a pole. Origin = foot of the pole. t = time for the wave. pole = pole height.
export function usFlag({ t = 0, pole = 560, w = 230, h = 140, side = 1 } = {}) {
  const x0 = 0, y0 = -pole + 20, N = 7, seg = 8;
  const ys = (x, y) => y + Math.sin(x * 0.03 - t * 4) * 7 * (x / w);
  let s = line(0, 0, 0, -pole, { sw: 12, stroke: '#c8a24a' }) + line(0, 0, 0, -pole) + circle(0, -pole - 10, 14, { fill: '#d9b25a', sw: 5 });
  let g = '';
  for (let i = 0; i < N; i++) {
    const a = (h * i) / N, b = (h * (i + 1)) / N; let d = '';
    for (let j = 0; j <= seg; j++) { const x = (w * j) / seg; d += (j ? 'L' : 'M') + `${x.toFixed(1)},${ys(x, a).toFixed(1)} `; }
    for (let j = seg; j >= 0; j--) { const x = (w * j) / seg; d += `L${x.toFixed(1)},${ys(x, b).toFixed(1)} `; }
    g += flat(d + 'Z', i % 2 ? '#fbf8f0' : C.red);
  }
  let cd = '';
  for (let j = 0; j <= 4; j++) { const x = (w * 0.44 * j) / 4; cd += (j ? 'L' : 'M') + `${x.toFixed(1)},${ys(x, 0).toFixed(1)} `; }
  for (let j = 4; j >= 0; j--) { const x = (w * 0.44 * j) / 4; cd += `L${x.toFixed(1)},${ys(x, h * 4 / N).toFixed(1)} `; }
  g += flat(cd + 'Z', '#2c4a78');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 14 + c * 24; g += circle(x, ys(x, 14 + r * 22), 4.5, { fill: '#fbf8f0', stroke: 'none' }); }
  let od = '';
  for (let j = 0; j <= seg; j++) { const x = (w * j) / seg; od += (j ? 'L' : 'M') + `${x.toFixed(1)},${ys(x, 0).toFixed(1)} `; }
  for (let j = seg; j >= 0; j--) { const x = (w * j) / seg; od += `L${x.toFixed(1)},${ys(x, h).toFixed(1)} `; }
  g += path(od + 'Z', { sw: 6 });
  return s + at({ x: x0, y: y0, sx: side }, g);
}

// Nvidia's logo, redrawn by hand (simplified eye on a green tile, hand-lettered name). Origin = centre of the tile.
// Used only where it says whose place or product it is.
export function nvidiaLogo({ s = 1, word = true, color = '#76b900', wordColor = INK, size = 66 } = {}) {
  let g = rect(-58, -48, 116, 96, { fill: color, r: 10, sw: 6 });
  g += path('M-44,6 C-24,-28 22,-32 46,-2 C22,28 -22,32 -44,6 Z', { fill: '#fbf8f0', sw: 5 });
  g += path('M-16,4 C-16,-12 12,-14 16,0 C18,14 -2,18 -6,8 C-8,0 2,-4 6,1', { stroke: color, sw: 8 });
  if (word) g += text('NVIDIA', 78, size * 0.36, { anchor: 'start', size, font: 'print', fill: wordColor, ls: 5 });
  return at({ s }, g);
}

// Telephone handset held to the ear. Origin = earpiece centre; the handle runs down toward the mouth. side 1 = right ear.
export function handset({ color = '#2f2e36', side = 1 } = {}) {
  const d = 'M0,0 C-6,40 -22,86 -44,118';
  return at({ sx: side }, path(d, { stroke: INK, sw: 44 }) + path(d, { stroke: color, sw: 30 }) +
    ellipse(2, -4, 30, 24, { fill: color, sw: 6 }) + ellipse(-46, 120, 30, 22, { fill: color, sw: 6 }) +
    path('M-46,142 c-10,14 6,22 -4,36 c-10,14 6,22 -4,36 c-10,14 6,22 -4,36', { sw: 5 }));
}

// Balance scale. Origin = centre of the foot. tilt in degrees (> 0: the right pan goes down).
// left / right: svg drawn on each pan (origin = middle of the pan's rim).
export function balanceScale({ tilt = 0, left = '', right = '', h = 470, arm = 300, drop = 190, gold = '#c8a24a' } = {}) {
  const a = tilt * Math.PI / 180, py = -h;
  const L = [-Math.cos(a) * arm, py - Math.sin(a) * arm], R = [Math.cos(a) * arm, py + Math.sin(a) * arm];
  const pan = (p, content) => {
    const x = p[0], y = p[1] + drop;
    return line(p[0], p[1], x - 120, y, { sw: 4 }) + line(p[0], p[1], x + 120, y, { sw: 4 }) +
      at({ x, y }, content) +
      path(`M${x - 130},${y} L${x + 130},${y} Q${x + 110},${y + 54} ${x},${y + 56} Q${x - 110},${y + 54} ${x - 130},${y} Z`, { fill: gold }) +
      path(`M${x - 110},${y + 14} Q${x},${y + 30} ${x + 110},${y + 14}`, { stroke: 'rgba(255,255,255,0.4)', sw: 4 });
  };
  let s = ellipse(0, 0, 170, 26, { fill: tone(gold, -0.2) }) + rect(-110, -40, 220, 40, { fill: gold, r: 10 }) + rect(-16, py, 32, -py - 40, { fill: gold });
  s += pan(L, left) + pan(R, right);
  s += line(L[0], L[1], R[0], R[1], { stroke: INK, sw: 22 }) + line(L[0], L[1], R[0], R[1], { stroke: gold, sw: 10 });
  s += circle(L[0], L[1], 10, { fill: gold, sw: 5 }) + circle(R[0], R[1], 10, { fill: gold, sw: 5 }) + circle(0, py, 22, { fill: gold, sw: 6 }) + path(`M-6,${py - 22} L0,${py - 64} L6,${py - 22}`, { fill: gold, sw: 5 });
  return s;
}

// Hard suitcase lying on its back, seen from the front and a little above. Origin = bottom centre of the front band.
// open 0..1 swings the lid up; inside = svg drawn on the foam tray (origin = tray centre).
export function suitcase({ open = 0, w = 480, d = 170, band = 96, color = '#3d5a80', lining = '#5b6f94', inside = '' } = {}) {
  const th = open * 1.9, yh = -band - d;
  const ye = yh + d * Math.cos(th) - d * 1.25 * Math.sin(th);
  let s = '';
  const latch = (x) => rect(x - 18, -band + 10, 36, 26, { fill: '#c9c6c0', sw: 4, r: 4 });
  if (ye < yh - 2) {   // lid open: we see its lining
    s += rect(-w / 2, ye, w, yh - ye, { fill: tone(color, -0.25), r: 14 }) + rect(-w / 2 + 16, ye + 14, w - 32, Math.max(0, yh - ye - 22), { fill: lining, r: 10, sw: 4 });
    if (yh - ye > 80) s += rect(-w / 2 + 50, ye + 30, w - 100, (yh - ye) * 0.45, { fill: tone(lining, -0.15), r: 8, sw: 4 }) + line(-w / 2 + 50, ye + 30 + (yh - ye) * 0.12, w / 2 - 50, ye + 30 + (yh - ye) * 0.12, { sw: 3, op: 0.5 });
    s += rect(-w / 2, yh, w, d, { fill: tone(color, -0.1), r: 6 }) + rect(-w / 2 + 18, yh + 14, w - 36, d - 26, { fill: '#46454f', r: 8, sw: 4 });
    s += at({ x: 0, y: yh + d / 2 }, inside);
    s += rect(-w / 2, -band, w, band, { fill: color, r: 10 }) + line(-w / 2, -band + 6, w / 2, -band + 6, { sw: 4, op: 0.4 });
  } else {             // closed or nearly: the shell covers the tray
    s += rect(-w / 2, -band, w, band, { fill: color, r: 10 });
    s += rect(-w / 2, yh, w, ye - yh + 30, { fill: tone(color, 0.12), r: 14 }) + line(-w / 2 + 30, yh + 30, w / 2 - 30, yh + 30, { stroke: 'rgba(255,255,255,0.3)', sw: 6 });
    s += line(-w / 2 + 8, ye + 30, w / 2 - 8, ye + 30, { sw: 5 });
    s += path(`M-60,${yh + d * 0.45} q0,-40 30,-40 h60 q30,0 30,40`, { sw: 14, stroke: INK }) + path(`M-60,${yh + d * 0.45} q0,-40 30,-40 h60 q30,0 30,40`, { sw: 6, stroke: '#2a2932' });
  }
  s += latch(-w * 0.3) + latch(w * 0.3) + flat(`M${-w / 2 + 10},-14 h${w - 20} v8 h${-w + 20} Z`, 'rgba(0,0,0,0.2)');
  return s;
}

// Server rack full of GPU trays with blinking lights. Origin = bottom centre. t = time (for the lights).
export function serverRack({ w = 300, h = 640, t = 0, units = 8, badge = true } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#2a2932', r: 10 }) + rect(-w / 2 + 6, -h + 6, 14, h - 12, { fill: '#3a3942', stroke: 'none' });
  const uh = (h - 80) / units;
  for (let i = 0; i < units; i++) {
    const y = -h + 50 + i * uh;
    s += rect(-w / 2 + 24, y, w - 48, uh - 10, { fill: '#3e3d47', r: 4, sw: 4 });
    for (let k = 0; k < 6; k++) s += line(-w / 2 + 44 + k * 18, y + 12, -w / 2 + 44 + k * 18, y + uh - 22, { stroke: '#22212a', sw: 6 });
    for (let k = 0; k < 3; k++) { const on = rnd(i * 7 + k * 3 + Math.floor(t * 5 + k)) > 0.35; s += circle(w / 2 - 44 - k * 22, y + uh / 2 - 5, 6, { fill: on ? '#9be35a' : '#2f4a2a', stroke: 'none' }); }
    s += rect(-w / 2 + 160, y + 10, 26, uh - 30, { fill: '#76b82a', stroke: 'none', op: 0.75 });
  }
  if (badge) s += at({ x: 0, y: -h + 26, s: 0.3 }, nvidiaLogo({ word: false }));
  s += rect(-w / 2 + 10, -6, 40, 10, { fill: INK, stroke: 'none' }) + rect(w / 2 - 50, -6, 40, 10, { fill: INK, stroke: 'none' });
  return s;
}

// Suburban house. Origin = bottom centre. About 520 wide, 460 tall.
export function house({ wall = '#f1e3c4', roof = '#b0503c', door = '#4a7fc1' } = {}) {
  let s = rect(160, -470, 50, 120, { fill: '#a8643f' }) + rect(150, -480, 70, 22, { fill: '#8a5a3a', r: 4 });
  s += rect(-220, -260, 440, 260, { fill: wall });
  s += poly([[-260, -250], [0, -440], [260, -250]], { fill: roof }) + line(-200, -294, 200, -294, { stroke: tone(roof, -0.25), sw: 4 }) + line(-140, -340, 140, -340, { stroke: tone(roof, -0.25), sw: 4 }) + line(-80, -386, 80, -386, { stroke: tone(roof, -0.25), sw: 4 });
  s += rect(-40, -150, 80, 150, { fill: door }) + circle(24, -72, 6, { fill: '#d9b25a', sw: 3 });
  for (const x of [-150, 100]) s += rect(x, -190, 70, 70, { fill: '#bfe3f2' }) + line(x + 35, -190, x + 35, -120, { sw: 5 }) + line(x, -155, x + 70, -155, { sw: 5 }) + rect(x - 8, -122, 86, 12, { fill: '#fbf8f0', r: 3, sw: 4 });
  s += rect(-60, -14, 120, 14, { fill: C.grey2, sw: 5 });
  for (const x of [-180, 170]) s += circle(x - 20, -26, 30, { fill: '#4f8a3a' }) + circle(x + 16, -30, 34, { fill: '#3d6f2e' });
  return s;
}

// Price tag, flat on its side (easier to read). Origin = the hole end of the tag (left), tag extends right.
export function sideTag(str, { size = 64, w, color = '#fbf8f0', ink = INK } = {}) {
  const tw = w || Math.max(150, str.length * size * 0.5 + 80), th = size * 1.35;
  return path(`M0,0 L38,${-th / 2} L${tw},${-th / 2} L${tw},${th / 2} L38,${th / 2} Z`, { fill: color }) + circle(26, 0, 9, { fill: '#d9d2c2', sw: 4 }) +
    text(str, 38 + (tw - 38) / 2, size * 0.34, { size, font: 'marker', fill: ink });
}

// Delivery van, side view. Origin = ground under the middle. back 0..1 opens the rear door (on the left).
export function van({ color = '#e3ded2', back = 0 } = {}) {
  let s = ellipse(0, 4, 300, 18, { fill: 'rgba(0,0,0,0.3)', stroke: 'none' });
  s += path('M-280,-40 L-280,-300 L120,-300 L200,-200 L280,-170 L280,-40 Z', { fill: color });
  s += path('M130,-284 L190,-206 L130,-206 Z', { fill: '#3a4a64', sw: 5 }) + line(-20, -290, -20, -60, { sw: 4, op: 0.4 }) + rect(-250, -280, 210, 120, { fill: tone(color, -0.08), sw: 4, r: 6 });
  if (back > 0) s += poly([[-280, -300], [-280 - 160 * back, -310], [-280 - 160 * back, -30], [-280, -40]], { fill: tone(color, -0.2) }) + rect(-282, -296, 10, 252, { fill: '#2a2932', stroke: 'none' });
  for (const x of [-170, 170]) s += circle(x, -40, 52, { fill: '#2a2932' }) + circle(x, -40, 22, { fill: C.grey2, sw: 5 });
  s += rect(250, -150, 34, 22, { fill: '#ffe9a8', sw: 4, r: 4 });
  return s;
}

// A tiny chip riding a skateboard (for the limbo gag). Origin = ground under the board. flat 0..1 squashes the chip lower.
export function chipBoard({ size = 120, flat: fl = 0, glow = 0 } = {}) {
  const hgt = size * (1 - fl * 0.55);
  let s = '';
  if (glow > 0) s += `<ellipse cx="0" cy="${-hgt / 2 - 30}" rx="${size}" ry="${hgt}" fill="#c8f58a" opacity="${0.5 * glow}" filter="url(#glow)"/>`;
  s += path(`M${-size * 0.8},-22 L${size * 0.8},-22 Q${size * 0.98},-22 ${size},-34`, { sw: 12, stroke: INK }) + rect(-size * 0.8, -30, size * 1.6, 14, { fill: '#d9483b', r: 7, sw: 5 });
  for (const x of [-size * 0.5, size * 0.5]) s += circle(x, -10, 12, { fill: '#e3ded2', sw: 5 });
  // the chip: a dark package with gold pins and a green die
  const cw = size * 1.2, y0 = -30 - hgt;
  for (let i = 0; i < 6; i++) { const x = -cw / 2 + 12 + i * (cw - 24) / 5; s += rect(x - 6, y0 - 12, 12, 14, { fill: '#d9b25a', sw: 3 }); }
  s += rect(-cw / 2, y0, cw, hgt, { fill: '#2a2932', r: 10 }) + rect(-cw * 0.28, y0 + hgt * 0.22, cw * 0.56, hgt * 0.56, { fill: '#76b82a', r: 6, sw: 5 });
  s += line(-cw * 0.18, y0 + hgt * 0.5, cw * 0.18, y0 + hgt * 0.5, { sw: 3, op: 0.45 });
  return s;
}

// Tea cup on a saucer. Origin = bottom centre of the saucer.
export function teaCup({ steam = 0, color = '#fbf8f0' } = {}) {
  let s = ellipse(0, -4, 58, 12, { fill: color, sw: 5 }) + path('M-40,-60 L40,-60 Q38,-10 0,-10 Q-38,-10 -40,-60 Z', { fill: color }) + path('M38,-50 q26,0 22,18 q-4,14 -24,10', { sw: 6 }) + ellipse(0, -60, 40, 8, { fill: '#b07a4e', sw: 5 });
  if (steam) for (const dx of [-12, 10]) s += path(`M${dx},-74 q${8 * Math.sin(steam * 3 + dx)},-16 0,-30 t0,-26`, { stroke: 'rgba(255,255,255,0.8)', sw: 5 });
  return s;
}

// Chessboard on a small table seen from the front. Origin = centre of the table top's front edge.
export function chessTable({ w = 520, d = 120, top = '#8a5a3a' } = {}) {
  let s = path(`M${-w / 2 + 40},${-d} L${w / 2 - 40},${-d} L${w / 2},0 L${-w / 2},0 Z`, { fill: top });
  const bw = w * 0.62, b0 = -bw / 2;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const v0 = r / 4, v1 = (r + 1) / 4, sh = (v) => lerp(0.78, 1, v);
    const y0 = -d + 10 + v0 * (d - 20), y1 = -d + 10 + v1 * (d - 20);
    const xa = (c / 8 - 0.5) * bw, xb = ((c + 1) / 8 - 0.5) * bw;
    s += poly([[xa * sh(v0), y0], [xb * sh(v0), y0], [xb * sh(v1), y1], [xa * sh(v1), y1]], { fill: (r + c) % 2 ? '#2a2932' : '#efe8da', stroke: 'none' });
  }
  s += poly([[b0 * 0.78, -d + 10], [-b0 * 0.78, -d + 10], [-b0, -10], [b0, -10]], { sw: 5 });
  s += rect(-w / 2 - 10, 0, w + 20, 26, { fill: tone(top, -0.15), r: 6 }) + rect(-14, 26, 28, 300, { fill: tone(top, -0.3) }) + path('M-120,330 L0,300 L120,330', { sw: 12 });
  return s;
}

// A chess pawn shaped like a little chip on a stand. Origin = base centre.
export function chipPawn({ color = '#fbf8f0', s = 1 } = {}) {
  return at({ s }, ellipse(0, -4, 34, 9, { fill: color, sw: 5 }) + path('M-22,-6 L-14,-52 L14,-52 L22,-6 Z', { fill: color, sw: 5 }) +
    rect(-28, -96, 56, 44, { fill: '#2a2932', r: 6, sw: 5 }) + rect(-12, -84, 24, 20, { fill: '#76b82a', stroke: 'none' }));
}
