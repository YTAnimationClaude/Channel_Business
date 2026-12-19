// Sets for spirit-airlines-last-flight, drawn for this video: the airport gate, the departure board, the apron at dawn,
// the bankruptcy court and the lenders' meeting room. Every set fills the frame (X0..X0+XW) so a slow push-in never
// shows an edge. Origins are stated on each function.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, flat, at, clipRect, wob, rnd, clamp, lerp, ease, ramp } from '../../../engine/core.js';
import { spiritPlane } from './plane.js';
import { spiritSign, spiritWord, SPIRIT_YELLOW } from './logos.js';

export const X0 = -260, XW = W + 520;

// sky colours by time of day: 0 night .. 1 dawn .. 2 day
export function skyFill(k = 2) {
  if (k <= 1) return k < 0.5 ? '#1d2342' : '#3a3f6e';
  return '#bfe3f2';
}
// a dawn sky: deep blue at the top, warm band at the horizon (flat bands, no gradient)
export function dawnSky(x, y, w, h, { p = 1 } = {}) {
  const bands = ['#2a2f5a', '#3e3f72', '#6a4f7e', '#b0607a', '#e88a5c', '#f6c06a'];
  let s = '';
  bands.forEach((c, i) => { const y0 = y + (h * i) / bands.length; s += rect(x, y0, w, h / bands.length + 2, { fill: c, stroke: 'none' }); });
  if (p > 0) s += at({ x: x + w * 0.62, y: y + h - 10 }, circle(0, 0, 90, { fill: '#ffd27a', stroke: 'none', op: 0.5 * p }) + circle(0, 0, 60, { fill: '#ffe7a8', sw: 5 }));
  return s;
}

// the apron seen through glass: parked yellow planes, a jet bridge, a service truck. y = ground line inside the view.
export function apronView(w, h, { t = 0, sky = 'day', planes = [[0, 0.62]], groundY = null, lit = 0 } = {}) {
  const gy = groundY ?? h * 0.72;
  let s = '';
  if (sky === 'dawn') s += dawnSky(-w / 2, -h / 2, w, gy - h / 2 + h * 0.08);
  else if (sky === 'night') s += rect(-w / 2, -h / 2, w, h, { fill: '#1d2342', stroke: 'none' }) + [[-0.3, 0.12], [0.1, 0.2], [0.35, 0.08], [-0.1, 0.3]].map(([a, b]) => circle(a * w, -h / 2 + b * h, 3, { fill: '#fff6c8', stroke: 'none' })).join('');
  else s += rect(-w / 2, -h / 2, w, h, { fill: '#bfe3f2', stroke: 'none' }) + at({ x: -w * 0.25 + wob(t, 0.2, 2) * 8, y: -h * 0.3 }, path('M-70,14 C-80,-12 -50,-32 -30,-22 C-24,-46 20,-48 28,-24 C52,-36 82,-12 66,14 Z', { fill: '#fbf8f0', sw: 5 }));
  // far runway lights and distant tower
  const ground = sky === 'day' ? '#8f9aa0' : sky === 'dawn' ? '#5d5a6e' : '#2b2f44';
  s += at({ x: w * 0.36, y: gy - h * 0.5 + h * 0.36 }, rect(-16, -120, 32, 120, { fill: '#cfd4d8', sw: 4 }) + rect(-34, -160, 68, 44, { fill: '#3a4a5c', sw: 4 }) + rect(-40, -170, 80, 14, { fill: '#cfd4d8', sw: 4 }));
  s += rect(-w / 2, gy - h / 2, w, h, { fill: ground, stroke: 'none' }) + line(-w / 2, gy - h / 2, w / 2, gy - h / 2, { sw: 5 });
  for (let i = 0; i < 9; i++) s += rect(-w / 2 + i * w / 8 - 30, gy - h / 2 + 40, 60, 8, { fill: '#e9e4d8', stroke: 'none', op: 0.5 });
  for (const [x, sc, opt] of planes) s += at({ x: x * w, y: gy - h / 2 + 70, s: sc }, spiritPlane({ lit, ...(opt || {}) }));
  return s;
}

// The gate: big window wall onto the apron, Spirit gate counter with its sign, departure board, seats, carpet.
// board: svg drawn in the board's frame (use departureBoard()). Origin = frame (0,0). floorY = where the carpet starts.
export function gate({ t = 0, sky = 'day', floorY = 1250, board = '', planes = [[-0.08, 0.68]], counter = true, signGlow = 0, lit = 0, dim = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#cfd2d6', stroke: 'none' });
  // ceiling with light strips
  s += rect(X0, -300, XW, 330, { fill: '#e6e7e9', stroke: 'none' }) + line(X0, 30, X0 + XW, 30, { sw: 5 });
  for (let x = -200; x < W + 200; x += 260) s += rect(x, -10, 180, 22, { fill: '#fffbe6', sw: 4, r: 6 });
  // window wall: three big panes
  const wy = 120, wh = 640;
  const [cd, cid] = clipRect(X0, wy, XW, wh);
  s += cd + at({ clip: cid }, at({ x: W / 2, y: wy + wh / 2 }, apronView(XW, wh, { t, sky, planes, lit })));
  for (let x = X0 + 40; x < X0 + XW; x += 330) s += rect(x, wy, 22, wh, { fill: '#5b5a60', sw: 5 });
  s += rect(X0, wy - 14, XW, 20, { fill: '#5b5a60', sw: 5 }) + rect(X0, wy + wh, XW, 26, { fill: '#5b5a60', sw: 5 });
  s += flat(`M${X0},${wy} L${X0 + 300},${wy} L${X0 + 120},${wy + wh} L${X0 - 60},${wy + wh} Z`, 'rgba(255,255,255,0.12)');
  s += flat(`M${600},${wy} L${700},${wy} L${560},${wy + wh} L${460},${wy + wh} Z`, 'rgba(255,255,255,0.1)');
  // lower wall
  s += rect(X0, wy + wh + 26, XW, floorY - wy - wh - 26, { fill: '#b8bcc2', stroke: 'none' });
  // departure board on a post, left
  if (board) s += at({ x: 250, y: 300 }, board);
  // counter with the sign
  if (counter) {
    s += at({ x: 780, y: 620 }, spiritSign({ w: 330, h: 110, glow: signGlow }));
    s += at({ x: 780, y: floorY - 40 }, rect(-210, -230, 420, 230, { fill: '#2a2932' }) + rect(-230, -250, 460, 30, { fill: SPIRIT_YELLOW, r: 6 }) +
      rect(-150, -180, 300, 90, { fill: '#3a3942', sw: 4, r: 6 }));
  }
  // carpet
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#5a5f7a', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let i = 0; i < 40; i++) s += circle(X0 + rnd(i * 3.1) * XW, floorY + 30 + rnd(i * 7.7) * 700, 5, { fill: 'rgba(255,255,255,0.08)', stroke: 'none' });
  if (dim) s += rect(X0, -300, XW, H + 600, { fill: '#0b1020', stroke: 'none', op: dim });
  return s;
}

// a row of joined gate seats. Origin = floor under the middle. n seats.
export function seatRow(n = 4, { color = '#3a4a6c', w = 120 } = {}) {
  let s = rect(-n * w / 2 - 10, -140, n * w + 20, 18, { fill: '#8d8a86', sw: 5 });
  s += line(-n * w / 2 + 20, -122, -n * w / 2 + 20, 0, { sw: 8 }) + line(n * w / 2 - 20, -122, n * w / 2 - 20, 0, { sw: 8 });
  for (let i = 0; i < n; i++) {
    const x = -n * w / 2 + i * w;
    s += rect(x + 8, -300, w - 16, 150, { fill: color, r: 18 }) + rect(x + 6, -170, w - 12, 40, { fill: color, r: 12 });
  }
  return s;
}

// the departure board. rows [[city, time, status]] where status is 'ON TIME' | 'CANCELLED'; flip 0..1 per row turns it to
// CANCELLED (red). Origin = top centre.
export function departureBoard(rows, { w = 440, flips = [], title = 'DEPARTURES' } = {}) {
  const rh = 62, h = 90 + rows.length * rh + 24;
  let s = line(-120, -300, -120, 0, { sw: 10 }) + line(120, -300, 120, 0, { sw: 10 });
  s += rect(-w / 2 - 12, -12, w + 24, h + 24, { fill: '#3a3942', r: 14 }) + rect(-w / 2, 0, w, h, { fill: '#111522', sw: 4, r: 8 });
  s += text(title, 0, 60, { size: 44, font: 'print', fill: '#ffd86a', ls: 3 });
  rows.forEach(([city, time, status], i) => {
    const y = 90 + i * rh, f = clamp(flips[i] ?? 0);
    s += rect(-w / 2 + 14, y, w - 28, rh - 10, { fill: '#1c2234', stroke: 'none', r: 4 });
    s += text(city, -w / 2 + 28, y + 38, { size: 32, font: 'print', fill: '#e9e4d8', anchor: 'start' });
    // the status flap: squashes and comes back with the new word
    const sq = f > 0 && f < 1 ? Math.abs(Math.cos(f * Math.PI)) : 1;
    const st = f >= 0.5 ? 'CANCELLED' : status, col = st === 'CANCELLED' ? '#ff5d5d' : '#7be07b';
    s += at({ x: w / 2 - 96, y: y + 26, sy: Math.max(0.05, sq) }, rect(-78, -22, 156, 44, { fill: '#232a40', stroke: 'none', r: 4 }) + text(st, 0, 11, { size: 28, font: 'print', fill: col }));
  });
  return s;
}

// The bankruptcy court: wood panelling, the judge's bench with a seal, two flags. Origin = frame. benchY = top of the bench.
export function courtroom({ t = 0, floorY = 1250, benchY = 760 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#8a5a3c', stroke: 'none' });
  for (let x = X0; x < X0 + XW; x += 150) s += rect(x + 14, 60, 122, floorY - 120, { stroke: 'rgba(0,0,0,0.22)', sw: 5, r: 6 }) + line(x + 30, 80, x + 30, floorY - 80, { stroke: 'rgba(255,255,255,0.08)', sw: 6 });
  s += rect(X0, -300, XW, 330, { fill: '#6e432b', stroke: 'none' }) + rect(X0, 30, XW, 22, { fill: '#c8a24a', sw: 5 });
  // seal on the wall: a generic eagle-less circle seal (no real court seal)
  s += at({ x: 850, y: 420, s: 0.8 }, circle(0, 0, 120, { fill: '#d9b25a', sw: 7 }) + circle(0, 0, 92, { fill: '#2c4a78', sw: 5 }) + circle(0, 0, 92, { stroke: '#f1e3b0', sw: 3, dash: '4 10' }) +
    path('M-46,10 L0,-48 L46,10 Z', { fill: '#f1e3b0', sw: 4 }) + rect(-36, 10, 72, 34, { fill: '#f1e3b0', sw: 4 }) + line(-20, 10, -20, 44, { sw: 3 }) + line(0, 10, 0, 44, { sw: 3 }) + line(20, 10, 20, 44, { sw: 3 }));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#6b3f2a', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 80; y < H + 200; y += 120) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(0,0,0,0.15)', sw: 5 });
  return s;
}
// the judge's bench (draw over the judge). Origin = centre of its top edge.
export function bench(w = 760, h = 520) {
  return rect(-w / 2 - 30, -30, w + 60, 36, { fill: '#7a4a2c' }) + rect(-w / 2, 6, w, h, { fill: '#5c3a26' }) +
    rect(-w / 2 + 40, 50, w - 80, h - 100, { stroke: 'rgba(0,0,0,0.25)', sw: 6, r: 8 }) + line(-w / 2 + 60, 70, w / 2 - 60, 70, { stroke: 'rgba(255,255,255,0.1)', sw: 6 });
}

// the lenders' meeting room: glass wall with a night skyline, long dark table. Origin = frame.
export function lendersRoom({ t = 0, floorY = 1250, night = 1 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#2c3138', stroke: 'none' });
  const [cd, cid] = clipRect(X0, 80, XW, 700);
  let view = rect(X0, 80, XW, 700, { fill: night ? '#1d2342' : '#bfe3f2', stroke: 'none' });
  for (let i = 0; i < 14; i++) {
    const bx = X0 + i * 130 + rnd(i) * 30, bh = 200 + rnd(i * 3) * 380, bw = 100 + rnd(i * 5) * 40;
    view += rect(bx, 780 - bh, bw, bh, { fill: '#2c3460', sw: 4 });
    for (let r = 0; r < bh / 50 - 1; r++) for (let c = 0; c < 3; c++) if (rnd(i * 31 + r * 7 + c) > 0.55) view += rect(bx + 14 + c * 30, 780 - bh + 20 + r * 50, 16, 22, { fill: '#ffe6a0', stroke: 'none' });
  }
  s += cd + at({ clip: cid }, view);
  for (let x = X0 + 60; x < X0 + XW; x += 300) s += rect(x, 80, 16, 700, { fill: '#5b5a60', sw: 4 });
  s += rect(X0, 66, XW, 18, { fill: '#5b5a60', sw: 4 }) + rect(X0, 780, XW, 20, { fill: '#5b5a60', sw: 4 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#3a3530', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}
// long table seen from the front. Origin = centre of the top's front edge.
export function longTable(w = 1200, { h = 500, top = '#2a2525', front = '#3a3232' } = {}) {
  return path(`M${-w / 2 + 40},-50 L${w / 2 - 40},-50 L${w / 2},0 L${-w / 2},0 Z`, { fill: top }) + rect(-w / 2, 0, w, 30, { fill: top }) +
    rect(-w / 2 + 30, 30, w - 60, h, { fill: front }) + line(-w / 2 + 60, 30 + h * 0.4, w / 2 - 60, 30 + h * 0.4, { sw: 4, op: 0.3 });
}

// a price gauge for jet fuel: green on the cheap side, red on the expensive side, "$" marks; value 0..1 (1 = very
// expensive), warn 0..1 lights the lamp. Origin = needle pivot. (A tank gauge from E to F would read "full, all good".)
export function priceGauge({ value = 0.1, label = 'FUEL', r = 120, warn = 0 } = {}) {
  const R = r, A = v => Math.PI + v * Math.PI;
  const arc = (a0, a1, col, rr = R - 18) => {
    const p = a => [Math.cos(a) * rr, Math.sin(a) * rr];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return path(`M${x0.toFixed(1)},${y0.toFixed(1)} A${rr},${rr} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`, { stroke: col, sw: 26, cap: 'butt' });
  };
  let s = circle(0, 30, R + 34, { fill: '#5b5a60', sw: 7 }) + circle(0, 30, R + 18, { fill: '#f6f0e0', sw: 6 });
  s += arc(A(0), A(0.55), C.green) + arc(A(0.55), A(0.8), C.yellow) + arc(A(0.8), A(1), C.red);
  for (let i = 0; i <= 8; i++) { const a = A(i / 8); s += line(Math.cos(a) * (R - 36), Math.sin(a) * (R - 36), Math.cos(a) * (R - 52), Math.sin(a) * (R - 52), { sw: 4 }); }
  s += text('$', -R + 50, -14, { size: 40, font: 'marker', fill: C.greenDark }) + text('$$$', R - 58, -14, { size: 40, font: 'marker', fill: C.redDark });
  if (warn > 0) s += circle(0, -R * 0.42, 16, { fill: warn > 0.5 ? '#ff5a3c' : '#7a2a22', sw: 5 }) + (warn > 0.5 ? circle(0, -R * 0.42, 30, { fill: '#ff5a3c', stroke: 'none', op: 0.3 }) : '');
  const a = A(clamp(value, -0.02, 1.02));
  s += line(0, 0, Math.cos(a) * (R - 30), Math.sin(a) * (R - 30), { sw: 13 }) + line(0, 0, Math.cos(a) * (R - 30), Math.sin(a) * (R - 30), { sw: 6, stroke: C.red });
  s += circle(0, 0, 16, { fill: INK, stroke: 'none' }) + text(label, 0, 82, { size: 46, font: 'marker', fill: INK });
  return s;
}
