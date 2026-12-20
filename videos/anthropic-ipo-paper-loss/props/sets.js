// Sets and props for "anthropic-ipo-paper-loss" (How Anthropic Lost $80 Billion). Drawn new for this video.
// Every prop is drawn around the origin named in its comment; place with at({x, y, s}, prop()).
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clipRect, lerp, clamp, rnd, wob } from '../../../engine/core.js';
import { skyline, bigWindow, plant, hangingLamp } from '../../../engine/props/office.js';
import { bill, billStack, coinFlat } from '../../../engine/props/money.js';
import { anthropicMark, anthropicSign, amazonLogo, amazonSmile, CLAY, CREAM } from './logos.js';

const X0 = -300, XW = W + 600;
export const RED = '#d9302b', GREEN = '#3fae4a', LIME = '#6ee06a';

// ---------------------------------------------------------------------------------------------------------
// Anthropic's office: warm cream walls with clay panels, a big window onto a hilly city, the logo sign, a bookshelf,
// a plant and a pendant lamp. Full set. floorY = where the wall meets the floor. view: extra svg in the window
// (window-local coordinates, origin = window centre).
export function hqOffice({ t = 0, floorY = 1250, winX = 640, winY = 600, winW = 600, winH = 520, sign = { x: 250, y: 330 }, shelfX = 120, view = '', sepia = 0, lamp = true, plantX = 930 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#efe3cd', stroke: 'none' });
  // clay wainscot panels
  s += rect(X0, floorY - 330, XW, 330, { fill: '#e2c9a8', stroke: 'none' }) + line(X0, floorY - 330, X0 + XW, floorY - 330, { sw: 6 });
  for (let x = -260; x < W + 300; x += 190) s += rect(x, floorY - 300, 150, 260, { stroke: 'rgba(28,27,34,0.25)', sw: 4, r: 6 });
  // the window
  const v = at({ y: winH / 2 }, skyline(winW + 60, winH * 0.62, { seed: 11, far: '#c9b8d6', near: '#9a8bb2', tower: false, litShare: 0.15 }));
  const hills = path(`M${-winW / 2 - 40},${winH * 0.2} C${-winW / 4},${winH * 0.02} ${winW / 6},${winH * 0.12} ${winW / 2 + 40},${-winH * 0.02} L${winW / 2 + 40},${winH / 2} L${-winW / 2 - 40},${winH / 2} Z`, { fill: '#b9c79a', sw: 5 });
  const sun = circle(winW * 0.28, -winH * 0.22, 46, { fill: '#ffe3a0', sw: 5 });
  s += at({ x: winX, y: winY }, bigWindow(winW, winH, { sky: '#f6d7b8', view: sun + hills + v + view, cols: 3, frame: '#f8f1e3' }));
  // the bookshelf on the left wall
  if (shelfX !== null) {
    s += at({ x: shelfX, y: floorY - 330 }, rect(-110, -430, 220, 430, { fill: '#a8714a', r: 6 }) +
      [0, 1, 2].map(i => line(-100, -300 + i * 120 + 120 - 120, 100, -300 + i * 120, { sw: 5 })).join('') +
      [0, 1, 2].map(i => [0, 1, 2, 3, 4, 5].map(j => { const x = -92 + j * 30 + (j > 3 ? 8 : 0), hh = 70 + rnd(i * 7 + j) * 30, col = [CLAY, '#3d6f8a', '#e8b54a', '#6f8f5a', '#7a5aa6', '#c94f4f'][(i + j) % 6];
        return j === 4 && i === 1 ? '' : rect(x, -300 + i * 120 - 120 + 120 - hh + 0, 24, hh, { fill: col, sw: 4 }); }).join('')).join(''));
  }
  // logo sign
  if (sign) s += at({ x: sign.x, y: sign.y }, anthropicSign({ w: 400, h: 92, size: 52 }));
  if (lamp) s += at({ x: 540, y: -60 }, hangingLamp({ drop: 150, on: 1, shade: CLAY, cone: 0 }));
  if (plantX !== null) s += at({ x: plantX, y: floorY + 10 }, plant({ h: 380, pot: CLAY, sway: Math.sin(t * 1.3) * 0.6 }));
  // floor
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b89a78', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let i = 1; i < 7; i++) s += line(X0, floorY + i * i * 14, X0 + XW, floorY + i * i * 14, { sw: 3, op: 0.18 });
  if (sepia > 0) s += rect(X0, -300, XW, H + 600, { fill: '#c08a4a', stroke: 'none', op: 0.22 * sepia });
  return s;
}

// A wide wooden desk seen from the front. Origin = centre of the top's front edge.
export function deskFront(w = 860, h = 330, { top = '#c98f5c', front = '#a5703f' } = {}) {
  return rect(-w / 2 - 14, -26, w + 28, 30, { fill: top, r: 8 }) + rect(-w / 2, 4, w, h, { fill: front }) +
    rect(-w / 2 + 30, 36, w * 0.36, h - 70, { stroke: 'rgba(28,27,34,0.35)', sw: 4, r: 6 }) + rect(w / 2 - 30 - w * 0.36, 36, w * 0.36, h - 70, { stroke: 'rgba(28,27,34,0.35)', sw: 4, r: 6 }) +
    circle(-w / 2 + 30 + w * 0.18, 36 + (h - 70) / 2, 8, { fill: '#e0b44c', sw: 3 }) + circle(w / 2 - 30 - w * 0.18, 36 + (h - 70) / 2, 8, { fill: '#e0b44c', sw: 3 });
}

// The S-1 filing, closed: a thick bound document with its cover. Origin = centre of the cover. open 0..1 flips the cover
// up and back (squashes it).
export function s1Doc({ w = 380, h = 480, thick = 46, open = 0 } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 6 });
  // the page block (side)
  s += path(`M${w / 2},${-h / 2} L${w / 2 + thick * 0.5},${-h / 2 + thick * 0.4} L${w / 2 + thick * 0.5},${h / 2 + thick * 0.4} L${w / 2},${h / 2} Z`, { fill: '#f2ecde', sw: 5 });
  for (let i = 1; i < 5; i++) s += line(w / 2 + i * thick * 0.1, -h / 2 + i * thick * 0.08, w / 2 + i * thick * 0.1, h / 2 + i * thick * 0.08, { sw: 2, op: 0.4 });
  // the first page under the cover
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 6, r: 4 });
  for (let i = 0; i < 9; i++) s += rect(-w / 2 + 34, -h / 2 + 60 + i * 42, (w - 68) * (0.5 + 0.5 * rnd(i + 3)), 12, { fill: '#cfc8b8', stroke: 'none', r: 5 });
  // the cover
  const k = 1 - clamp(open);
  if (k > 0.02) {
    s += at({ x: -w / 2, sx: k }, at({ x: w / 2 },
      rect(-w / 2, -h / 2, w, h, { fill: '#fbf6ea', sw: 6, r: 4 }) + rect(-w / 2, -h / 2, w, 70, { fill: CLAY, sw: 0, stroke: 'none' }) + line(-w / 2, -h / 2 + 70, w / 2, -h / 2 + 70, { sw: 5 }) +
      text('FORM S-1', 0, -h / 2 + 50, { size: 46, font: 'print', weight: 700, fill: '#fffdf6', ls: 4 }) +
      at({ y: -h * 0.06 }, anthropicMark(h * 0.2)) + text('ANTHROPIC, PBC', 0, h * 0.14, { size: 40, font: 'print', weight: 700, ls: 2 }) +
      rect(-w * 0.3, h * 0.24, w * 0.6, 10, { fill: '#cfc8b8', stroke: 'none', r: 5 }) + rect(-w * 0.22, h * 0.3, w * 0.44, 10, { fill: '#cfc8b8', stroke: 'none', r: 5 }) +
      rect(-w / 2, -h / 2, w, h, { sw: 6, r: 4 })));
  }
  return s;
}

// A long statement page hanging down (the income statement). Origin = top centre. len = length. rows of grey bars with
// right-aligned number bars; the bottom line (last row) shows `bottom` in red when red > 0, with a double rule.
export function statement({ w = 520, len = 1500, red = 0, bottom = '-$80.7B', rows = 22, roll = 1 } = {}) {
  const L = len * clamp(roll);
  const [d, id] = clipRect(-w / 2 - 10, -10, w + 20, L + 20);
  let s = rect(-w / 2 + 12, 10, w, L, { fill: 'rgba(0,0,0,0.18)', stroke: 'none' });
  let body = rect(-w / 2, 0, w, len, { fill: '#fffdf6', sw: 6 });
  for (let i = 0; i < rows; i++) {
    const y = 70 + i * ((len - 260) / rows);
    body += rect(-w / 2 + 34, y, (w * 0.42) * (0.55 + 0.45 * rnd(i * 3.3)), 13, { fill: '#cfc8b8', stroke: 'none', r: 6 });
    body += rect(w / 2 - 34 - 110 * (0.6 + 0.4 * rnd(i * 5.1)), y, 110 * (0.6 + 0.4 * rnd(i * 5.1)), 13, { fill: i % 5 === 4 ? '#9a9386' : '#bdb6a6', stroke: 'none', r: 6 });
    if (i % 5 === 4) body += line(w / 2 - 160, y + 26, w / 2 - 34, y + 26, { sw: 3, op: 0.5 });
  }
  // bottom line
  const by = len - 120;
  body += line(-w / 2 + 30, by - 50, w / 2 - 30, by - 50, { sw: 4 });
  if (red > 0) {
    body += rect(-w / 2 + 16, by - 38, w - 32, 110, { fill: '#ffd9d2', stroke: 'none', op: red, r: 10 });
    body += at({ x: 0, y: by + 40, s: lerp(1.6, 1, clamp(red)) }, text(bottom, 0, 0, { size: 92, font: 'marker', fill: RED, op: clamp(red * 2) }));
    body += line(-w / 2 + 50, by + 66, w / 2 - 50, by + 66, { stroke: RED, sw: 5, op: red }) + line(-w / 2 + 50, by + 78, w / 2 - 50, by + 78, { stroke: RED, sw: 5, op: red });
  }
  // the roll at the bottom end while unrolling
  s += d + at({ clip: id }, body);
  if (roll < 1) s += at({ y: L }, ellipse(0, 0, w / 2 + 8, 26, { fill: '#f2ecde', sw: 6 }) + ellipse(-w / 2 + 6, 0, 10, 24, { fill: '#d8d0bf', sw: 4 }));
  return s;
}

// An easel whiteboard with a two-bar chart. Origin = bottom centre (feet). a = small bar 0..1, b = tall bar growth
// 0..1.25 (over 1 it bursts past the board's top). glow = sparkle around the tall bar.
export function chartBoard({ w = 620, h = 560, a = 1, b = 1, legH = 380 } = {}) {
  let s = line(-w * 0.3, 0, -w * 0.2, -legH - 40, { sw: 10 }) + line(w * 0.3, 0, w * 0.2, -legH - 40, { sw: 10 }) + line(0, -legH + 20, 0, -40, { sw: 9 });
  const top = -legH - h;
  s += rect(-w / 2 - 14, top - 14, w + 28, h + 28, { fill: '#9aa3ad', r: 10 }) + rect(-w / 2, top, w, h, { fill: '#fbfbf6', sw: 5 });
  s += rect(-w / 2, -legH - 6, w, 20, { fill: '#9aa3ad', sw: 5 });
  // axes
  const bx = -w / 2 + 70, by = -legH - 50;
  s += line(bx, by, w / 2 - 40, by, { sw: 6 }) + line(bx, by, bx, top + 50, { sw: 6 });
  for (let i = 1; i < 5; i++) s += line(bx + 8, by - i * (h - 120) / 5, w / 2 - 50, by - i * (h - 120) / 5, { stroke: '#d8dde3', sw: 3 });
  // small bar (last year)
  const bw = 150;
  const ha = 32 * a;
  if (ha > 0) s += rect(bx + 60, by - ha, bw, ha, { fill: '#b7aea0', sw: 5 });
  // the tall bar (this half-year), in clay, can burst through the top
  const hb = (h - 100) * b;
  if (hb > 0) s += rect(bx + 290, by - hb, bw, hb, { fill: CLAY, sw: 6 }) + rect(bx + 300, by - hb + 10, 30, Math.max(0, hb - 20), { fill: '#fff', stroke: 'none', op: 0.25 });
  return s;
}

// A big balloon with Anthropic's mark, a knot and a string down to (0, string). Origin = balloon centre. r = radius.
export function logoBalloon({ r = 200, string = 420, t = 0, squash = 0 } = {}) {
  const sx = 1 + squash * 0.06, sy = 1.08 - squash * 0.06;
  let s = path(`M0,${r * sy} C${18},${r * sy + string * 0.3} ${-22},${r * sy + string * 0.6} ${8 * Math.sin(t * 2)},${r * sy + string}`, { sw: 5, stroke: INK });
  s += at({ sx, sy }, circle(0, 0, r, { fill: CLAY, sw: 8 }) + flat(`M${-r * 0.55},${-r * 0.45} C${-r * 0.4},${-r * 0.75} ${-r * 0.05},${-r * 0.8} ${r * 0.1},${-r * 0.72} C${-r * 0.15},${-r * 0.6} ${-r * 0.4},${-r * 0.5} ${-r * 0.55},${-r * 0.45} Z`, '#fff', 0.35) +
    at({ y: r * 0.05 }, anthropicMark(r * 0.62, { color: '#2a1d18' })));
  s += poly([[-16, r * sy - 2], [16, r * sy - 2], [0, r * sy + 22]], { fill: CLAY, sw: 5 });
  return s;
}

// A convertible note: a cream bond with a green guilloche border, a ribbon seal and an IOU look. Origin = centre.
// share 0..1 morphs it into a share certificate (blue border, Anthropic mark).
export function notePaper({ w = 300, h = 190, share = 0, rot = 0 } = {}) {
  const col = share > 0.5 ? '#3d64a8' : '#3f8a55', fill = share > 0.5 ? '#eef3fb' : '#f6f1df';
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill, sw: 5, r: 6 });
  s += rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, { stroke: col, sw: 6, r: 4 });
  s += path(Array.from({ length: 12 }, (_, i) => `M${-w / 2 + 24 + i * (w - 48) / 11},${-h / 2 + 22} q${(w - 48) / 22},10 ${(w - 48) / 11},0`).join(' '), { stroke: col, sw: 3, op: 0.7 });
  if (share > 0.5) {
    s += at({ x: -w * 0.22, y: 4 }, anthropicMark(h * 0.36));
    s += rect(-w * 0.02, -h * 0.14, w * 0.34, 12, { fill: '#9fb2d6', stroke: 'none', r: 6 }) + rect(-w * 0.02, h * 0.06, w * 0.26, 12, { fill: '#9fb2d6', stroke: 'none', r: 6 });
  } else {
    for (let i = 0; i < 3; i++) s += rect(-w * 0.34, -h * 0.18 + i * 30, w * (0.5 - i * 0.08), 11, { fill: '#c9c0a2', stroke: 'none', r: 5 });
    // ribbon seal
    s += at({ x: w * 0.28, y: h * 0.12 }, path('M-14,10 L-24,52 L-6,42 L4,58 L10,14 Z', { fill: '#c94f4f', sw: 4 }) + circle(0, 0, 30, { fill: '#e0b44c', sw: 5 }) + circle(0, 0, 18, { stroke: '#a07a28', sw: 3 }));
  }
  return at({ r: rot }, s);
}

// A pile of notes stacked like a paper tower. Origin = bottom centre. n = how many sheets (can be fractional while
// growing). Each sheet is drawn edge-on with the green border showing.
export function notePile(n = 8, { w = 300, sheet = 13, seed = 1, wobble = 0, t = 0 } = {}) {
  let s = ellipse(0, 6, w * 0.65, 18, { fill: C.shadow, stroke: 'none' });
  const N = Math.floor(n);
  for (let i = 0; i < N; i++) {
    const dx = (rnd(seed + i * 1.7) - 0.5) * 26 + wobble * Math.sin(t * 6 + i * 0.4) * (i / Math.max(1, N)) * 18;
    s += rect(-w / 2 + dx, -(i + 1) * sheet, w, sheet, { fill: i % 2 ? '#f6f1df' : '#efe7cc', sw: 4 });
    s += line(-w / 2 + dx + 10, -(i + 0.5) * sheet, w / 2 + dx - 10, -(i + 0.5) * sheet, { stroke: '#3f8a55', sw: 3, op: 0.7 });
  }
  // top sheet seen from above
  const ty = -N * sheet, dx = (rnd(seed + N * 1.7) - 0.5) * 26;
  s += at({ x: dx, y: ty - 4, sy: 0.32 }, notePaper({ w, h: w * 0.62 }));
  return s;
}

// A tall heavy door with a round porthole. Used as the door the parcel comes through. Origin = bottom centre.
export function officeDoor({ w = 300, h = 620, open = 0 } = {}) {
  let s = rect(-w / 2 - 20, -h - 20, w + 40, h + 20, { fill: '#c9a47a', sw: 6 });
  s += rect(-w / 2, -h, w, h, { fill: '#3a2a22', stroke: 'none' });
  const k = 1 - open * 0.8;
  s += at({ x: -w / 2, sx: k }, rect(0, -h, w, h, { fill: '#b07a4e', sw: 6 }) + rect(30, -h + 40, w - 60, h * 0.36, { stroke: 'rgba(28,27,34,0.35)', sw: 4, r: 4 }) +
    rect(30, -h * 0.5, w - 60, h * 0.42, { stroke: 'rgba(28,27,34,0.35)', sw: 4, r: 4 }) + circle(w - 40, -h * 0.48, 12, { fill: '#e0b44c', sw: 4 }));
  return s;
}

// An Amazon delivery van seen from the side, for a window view. Origin = bottom centre (wheels on y = 0).
export function amazonVan({ w = 420, h = 230 } = {}) {
  let s = path(`M${-w / 2},-24 L${-w / 2},${-h} L${w * 0.22},${-h} L${w * 0.32},${-h * 0.62} L${w / 2},${-h * 0.52} L${w / 2},-24 Z`, { fill: '#2b3a55', sw: 6 });
  s += path(`M${w * 0.24},${-h + 12} L${w * 0.31},${-h * 0.64} L${w * 0.42},${-h * 0.6} L${w * 0.42},${-h + 12} Z`, { fill: '#a9d3e8', sw: 4 });
  s += rect(-w / 2, -40, w, 18, { fill: '#1f2a40', sw: 5 });
  s += at({ x: -w * 0.12, y: -h * 0.56 }, amazonLogo(48, { ink: '#fbf8f0' }));
  for (const x of [-w * 0.3, w * 0.3]) s += circle(x, -14, 34, { fill: '#2a2932', sw: 6 }) + circle(x, -14, 13, { fill: '#9aa3ad', sw: 4 });
  return s;
}

// Wall Street: a stock-exchange video wall in deep blue with a curved top, an LED ticker band and a balcony rail.
// Full set. content = svg for the big screen (centre (540, 620), 860 x 460 inside). glow = how lit the wall is.
export function exchangeWall({ t = 0, floorY = 1270, content = '', glow = 1, flash = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#14244a', stroke: 'none' });
  // vertical light panels
  for (let i = 0; i < 9; i++) { const x = -260 + i * 200; s += rect(x, -300, 150, floorY + 300, { fill: '#1b3166', stroke: 'none' }) + rect(x + 64, -300, 22, floorY + 300, { fill: '#2a4a8f', stroke: 'none', op: 0.5 * glow }); }
  // LED ticker band
  s += rect(X0, 205, XW, 70, { fill: '#0a1430', sw: 6 });
  let tx = -((t * 150) % 220) - 220;
  for (let k = 0; k < 9; k++) {
    const x = tx + k * 220, up = (k % 3) !== 1, col = up ? LIME : '#ff6a5f';
    s += (up ? path(`M${x},258 L${x + 18},228 L${x + 36},258 Z`, { fill: col, stroke: 'none' }) : path(`M${x},228 L${x + 18},258 L${x + 36},228 Z`, { fill: col, stroke: 'none' }));
    s += rect(x + 48, 236, 60 + (k % 3) * 18, 14, { fill: col, stroke: 'none', r: 6, op: 0.75 }) + rect(x + 48, 254, 40, 8, { fill: col, stroke: 'none', r: 4, op: 0.4 });
  }
  // the big screen with a curved top
  s += path('M70,400 Q540,300 1010,400 L1010,880 L70,880 Z', { fill: '#0b1226', sw: 8 });
  const [d, id] = clipRect(96, 380, 888, 480, 8);
  s += d + at({ clip: id }, rect(96, 340, 888, 540, { fill: '#08101f', stroke: 'none' }) +
    Array.from({ length: 6 }, (_, i) => line(96, 420 + i * 80, 984, 420 + i * 80, { stroke: 'rgba(120,170,255,0.08)', sw: 3 })).join('') + content +
    (flash > 0 ? rect(96, 340, 888, 540, { fill: '#ffffff', stroke: 'none', op: 0.5 * flash }) : ''));
  // balcony rail and the trading desks
  s += rect(X0, floorY - 250, XW, 250, { fill: '#0f1b38', stroke: 'none' }) + rect(X0, floorY - 260, XW, 24, { fill: '#c8a24a', sw: 6 });
  for (let i = 0; i < 12; i++) s += line(-240 + i * 140, floorY - 236, -240 + i * 140, floorY - 120, { sw: 8, stroke: '#c8a24a' });
  s += rect(X0, floorY - 120, XW, 24, { fill: '#c8a24a', sw: 6 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#23324f', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let i = 1; i < 7; i++) s += line(X0, floorY + i * i * 14, X0 + XW, floorY + i * i * 14, { sw: 3, op: 0.25, stroke: '#0a1430' });
  return s;
}

// The price shown on the exchange screen: "ANT" and a price, with an up arrow in green. Origin = centre of the screen.
// price = string, col = colour. pop = scale of the price.
export function quote({ price = '$83.00', col = LIME, pop = 1, arrow = 1, chart = 0, t = 0 } = {}) {
  let s = text('ANT', -190, -110, { size: 110, font: 'Fredoka', weight: 700, fill: '#e8eefc', ls: 6 });
  s += at({ x: -370, y: -148 }, anthropicMark(64, { color: '#e8eefc' }));
  s += at({ x: 120, y: 70, s: pop }, text(price, 0, 0, { size: 170, font: 'Fredoka', weight: 700, fill: col }));
  if (arrow > 0) s += at({ x: 300, y: -150, s: arrow }, path('M-40,30 L0,-30 L40,30 Z', { fill: col, stroke: 'none' }) + rect(-14, 28, 28, 40, { fill: col, stroke: 'none' }));
  if (chart > 0) {
    const pts = [[-400, 200], [-300, 185], [-200, 192], [-100, 160], [0, 170], [100, 130], [200, 140], [300, 90], [400, 60]];
    const k = Math.max(2, Math.ceil(chart * pts.length));
    s += `<polyline points="${pts.slice(0, k).map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>`;
  }
  return s;
}

// A big red paper cut-out of a number hanging on two strings, light as paper. Origin = top centre of the card.
// sway = degrees. crumple 0..1 folds it away.
export function paperNumber(str = '-$72B', { w = 520, h = 210, sway = 0, crumple = 0, size = 140, strings = 260 } = {}) {
  const k = 1 - clamp(crumple);
  let s = line(-w * 0.35, -strings, -w * 0.35, 0, { sw: 4 }) + line(w * 0.35, -strings, w * 0.35, 0, { sw: 4 });
  const card = rect(-w / 2 + 10, 12, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 8 }) + rect(-w / 2, 0, w, h, { fill: '#fff1ec', sw: 6, r: 8 }) +
    path(`M${-w / 2 + 20},${h - 20} l30,0 M${w / 2 - 60},${h - 20} l40,0`, { sw: 3, op: 0.3 }) +
    text(str, 0, h * 0.5 + size * 0.36, { size, font: 'marker', fill: RED });
  s = at({ r: sway }, s + at({ sx: k, sy: lerp(1, 0.2, crumple), r: crumple * 40 }, card));
  return s;
}

// A vault full of money: a round vault door swung open and shelves stacked with bill bricks and coin piles.
// Origin = bottom centre. door 0..1 open. glow = shine inside.
export function fullVault({ w = 560, h = 620, door = 1, glow = 1, t = 0 } = {}) {
  let s = ellipse(0, 6, w * 0.62, 22, { fill: C.shadow, stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { fill: '#8d96a3', r: 26 }) + rect(-w / 2 + 28, -h + 28, w - 56, h - 56, { fill: '#2c3038', r: 14, sw: 6 });
  // inside: three shelves of money
  for (let r = 0; r < 3; r++) {
    const y = -h + 28 + (r + 1) * (h - 56) / 3;
    s += line(-w / 2 + 30, y, w / 2 - 30, y, { stroke: '#6b7380', sw: 8 });
    for (let c = 0; c < 3; c++) s += at({ x: -w / 2 + 110 + c * 170, y: y - 8 }, billStack({ w: 140, h: 40 }) + at({ y: -40 }, billStack({ w: 140, h: 40 })) + (r !== 1 ? at({ y: -80 }, billStack({ w: 140, h: 40 })) : ''));
  }
  if (glow > 0) s += flat(`M${-w / 2 + 30},${-h + 30} L${w / 2 - 30},${-h + 30} L${w / 2 - 30},-30 L${-w / 2 + 30},-30 Z`, '#ffe9a0', 0.12 * glow);
  // the round door swinging open to the left
  const k = 1 - door * 0.82;
  s += at({ x: -w / 2 + 10, y: -h / 2, sx: k }, at({ x: -w * 0.45 },
    circle(0, 0, w * 0.45, { fill: '#a9b2be', sw: 8 }) + circle(0, 0, w * 0.36, { stroke: '#7d8794', sw: 6 }) +
    at({ r: t * 20 }, circle(0, 0, 60, { fill: '#7d8794', sw: 6 }) + [0, 60, 120].map(a => at({ r: a }, line(-95, 0, 95, 0, { sw: 12, stroke: '#5b6470' }))).join('')) +
    circle(0, 0, 20, { fill: '#c8a24a', sw: 5 })));
  return s;
}

// A green accountant's visor, drawn over a person()'s head (head centre (0, -372), radius 96). Origin = feet, as person.
export function visor({ color = '#3f9a6a' } = {}) {
  return path('M-104,-408 C-60,-450 60,-450 104,-408 L120,-386 C60,-412 -60,-412 -120,-386 Z', { fill: color, sw: 5, op: 0.92 }) +
    path('M-96,-430 C-40,-470 40,-470 96,-430', { stroke: '#2a6a48', sw: 5, fill: 'none' });
}

// A thick rule book lying flat, front cover up, seen at an angle. Origin = centre.
export function ruleBook({ w = 260, h = 70, color = '#2c4a78' } = {}) {
  return rect(-w / 2, -h / 2, w, h, { fill: color, sw: 6, r: 6 }) + rect(-w / 2 + 10, h / 2 - 22, w - 20, 14, { fill: '#f2ecde', sw: 3 }) +
    rect(-w / 2 + 40, -h / 2 + 12, w * 0.4, 10, { fill: '#e0b44c', stroke: 'none', r: 4 });
}

// A cash rain overlay: bills fluttering down from above. t = time since it began. Returns svg in frame coordinates.
export function billRain(t, { n = 22, seed = 3, x0 = 60, x1 = 1020, y0 = -120, speed = 560, scale = 1 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const d = rnd(seed + i * 2.3) * 0.9, tt = t - d;
    if (tt < 0) continue;
    const x = lerp(x0, x1, rnd(seed + i * 5.7)) + Math.sin(tt * 3 + i) * 40;
    const y = y0 + tt * speed * (0.8 + rnd(seed + i) * 0.4);
    if (y > 1900) continue;
    s += at({ x, y, r: Math.sin(tt * 4 + i) * 35, s: scale * (0.8 + rnd(seed + i * 9) * 0.4), sy: scale * (0.8 + 0.2 * Math.sin(tt * 7 + i)) }, bill({ w: 130, h: 64, flip: Math.sin(tt * 5 + i) }));
  }
  return s;
}

// A big money sack with Anthropic's mark, bulging. Origin = bottom centre. fill 0..1 swells it.
export function moneySack({ size = 1, fill = 1 } = {}) {
  const k = 0.8 + 0.2 * fill;
  let s = ellipse(0, 6, 180 * size, 22 * size, { fill: C.shadow, stroke: 'none' });
  s += at({ s: size * k }, path('M-150,0 C-210,-80 -190,-260 -70,-310 L-50,-350 C-80,-380 -40,-400 0,-372 C40,-400 80,-380 50,-350 L70,-310 C190,-260 210,-80 150,0 Z', { fill: '#d9b77e', sw: 8 }) +
    path('M-62,-330 C-20,-345 20,-345 62,-330', { stroke: '#8a5a3a', sw: 12, fill: 'none' }) +
    flat('M-120,-60 C-150,-140 -120,-220 -60,-250 C-90,-200 -110,-130 -100,-60 Z', '#fff', 0.25) +
    at({ y: -150 }, circle(0, 0, 78, { fill: '#f3ead8', sw: 6 }) + anthropicMark(70)));
  // bills peeking out of the top
  s += at({ y: -350 * size * k, s: size }, at({ x: -40, r: -24 }, bill({ w: 110, h: 54 })) + at({ x: 34, r: 18 }, bill({ w: 110, h: 54 })));
  return s;
}

// A row of five equal stacks of cash. Origin = bottom-left of the first stack. n = how many shown (fractional pops).
export function cashStack({ h = 300, w = 130 } = {}) {
  let s = ellipse(0, 6, w * 0.6, 12, { fill: C.shadow, stroke: 'none' });
  const n = Math.round(h / 22);
  for (let i = 0; i < n; i++) s += rect(-w / 2, -(i + 1) * 22, w, 22, { fill: i % 2 ? '#8fc27a' : '#a6d18c', sw: 4 }) + rect(-w * 0.14, -(i + 1) * 22 + 2, w * 0.28, 18, { fill: '#e9e2c6', stroke: 'none', op: 0.8 });
  return s;
}
