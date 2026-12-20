// Sets and props for "tesla-musk-pay-cancelled-twice". New for this video: the Delaware Court of Chancery courtroom
// (cherry panelling, an arched colonial window that can show December snow, the judge's raised bench), the colonial brick
// courthouse outside, the grander Delaware Supreme Court with its five-seat bench, Tesla's 2018 boardroom, the twelve
// locked tranche steps up to $650B with a red Tesla car driving up them, the giant cheque that tears and is taped back,
// a gavel, the shareholder meeting, the moving truck to Texas, Musk's phone post, stock certificates and a one-dollar bill.
// Every prop names its origin in its comment. Generic drawings: no real court seals.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clamp, lerp, rnd, clipPathD, ease, ramp } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { teslaT, teslaBadge, teslaSign, delawareFlag, texasFlag, TESLA_RED } from './logos.js';

export const DC = { plaster: '#efe4cc', plasterDark: '#e0d2b4', cherry: '#7e3f2a', cherryLite: '#93533a', cherryDark: '#5e2c1d',
  carpet: '#3f6b58', carpetDark: '#355c4b', brass: '#d9b25a', marble: '#e8e3d8', marbleDark: '#cfc8ba', drape: '#8a2433', drapeDark: '#6a1a27' };

// ---------- the Chancery courtroom ----------
// Back wall across the frame, top to floorY, plus the carpet. Origin = frame top-left.
// win: [x, w] arched window centre and width; snow 0..1 shows December (grey sky, falling snow, snow on the sill).
export function chanceryRoom({ t = 0, floorY = 1240, rail = 760, win = [830, 250], snow = 0, flag = 150 } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: DC.plaster, stroke: 'none' });
  for (let i = 0; i < 12; i++) s += flat(`M${-280 + i * 140},-300 h60 V${rail} h-60 Z`, 'rgba(255,255,255,0.08)');
  // crown moulding
  s += rect(-300, 120, W + 600, 22, { fill: DC.plasterDark, sw: 5 }) + rect(-300, 142, W + 600, 12, { fill: DC.cherryDark, stroke: 'none' });
  // arched window with mullions
  const [wx, ww] = win, y0 = 250, wh = rail - y0 - 50;
  const arch = (x, y, w, h) => `M${x - w / 2},${y + h} L${x - w / 2},${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y + w / 2} L${x + w / 2},${y + h} Z`;
  s += path(arch(wx, y0 - 16, ww + 32, wh + 32), { fill: '#fbf8f0', sw: 7 });
  const sky = snow > 0 ? '#c9ced6' : '#bfe0ee';
  s += path(arch(wx, y0, ww, wh), { fill: sky, sw: 6 });
  if (!snow) s += flat(`M${wx - ww / 2 + 30},${y0 + wh} L${wx - ww / 2 + 90},${y0 + ww / 2} L${wx - ww / 2 + 130},${y0 + ww / 2} L${wx - ww / 2 + 70},${y0 + wh} Z`, 'rgba(255,255,255,0.4)');
  // a bare tree outside in winter, a leafy one otherwise
  s += path(`M${wx + 50},${y0 + wh} L${wx + 46},${y0 + wh - 160} M${wx + 47},${y0 + wh - 110} L${wx + 10},${y0 + wh - 190} M${wx + 47},${y0 + wh - 140} L${wx + 90},${y0 + wh - 220}`, { stroke: '#5a4636', sw: 9 });
  if (!snow) s += circle(wx + 48, y0 + wh - 200, 70, { fill: '#6fa257', stroke: 'none', op: 0.85 });
  if (snow > 0) {
    // falling snow inside the window
    const [defs, id] = clipPathD(arch(wx, y0, ww, wh));
    let flakes = '';
    for (let i = 0; i < 26; i++) {
      const fx = wx - ww / 2 + rnd(i * 3.1) * ww, sp = 60 + rnd(i * 7.7) * 60, fy = y0 + ((rnd(i * 1.3) * wh + t * sp) % wh);
      flakes += circle(fx + Math.sin(t * 2 + i) * 8, fy, 4 + rnd(i) * 4, { fill: '#ffffff', stroke: 'none', op: snow });
    }
    s += `<defs>${defs}</defs><g clip-path="url(#${id})">${flakes}</g>`;
    s += path(`M${wx - ww / 2},${y0 + wh} C${wx - 60},${y0 + wh - 20} ${wx + 60},${y0 + wh - 24} ${wx + ww / 2},${y0 + wh} Z`, { fill: '#ffffff', sw: 5, op: snow });
  }
  s += line(wx, y0, wx, y0 + wh, { sw: 6 }) + line(wx - ww / 2, y0 + wh * 0.55, wx + ww / 2, y0 + wh * 0.55, { sw: 6 });
  s += rect(wx - ww / 2 - 30, y0 + wh + 10, ww + 60, 22, { fill: '#fbf8f0', sw: 6 });
  // brass sconces
  for (const x of [wx - ww / 2 - 110, wx + ww / 2 + 110]) s += at({ x, y: 430 }, sconce());
  // cherry panelling below the rail
  s += rect(-300, rail, W + 600, floorY - rail, { fill: DC.cherry, stroke: 'none' });
  const cols = 6, pw = (W + 120) / cols;
  for (let i = 0; i < cols; i++) {
    const x = -60 + i * pw + 20;
    s += rect(x, rail + 40, pw - 40, floorY - rail - 84, { r: 4, fill: DC.cherryLite, sw: 4.5 }) + flat(`M${x + 10},${rail + 48} h16 v${floorY - rail - 100} h-16 Z`, 'rgba(255,255,255,0.13)');
  }
  s += rect(-300, rail - 18, W + 600, 32, { fill: DC.cherryDark, sw: 6 });
  // the Delaware flag on a pole
  if (flag !== null) s += at({ x: flag, y: floorY }, flagPole({ t }));
  // carpet
  s += rect(-300, floorY, W + 600, H - floorY + 400, { fill: DC.carpet, stroke: 'none' });
  for (let i = 0; i < 9; i++) s += line(-300, floorY + 40 + i * i * 14, W + 300, floorY + 40 + i * i * 14, { stroke: 'rgba(255,255,255,0.05)', sw: 6 });
  s += line(-300, floorY, W + 300, floorY);
  return s;
}

// Brass wall sconce with a little lamp. Origin = wall plate centre.
export function sconce() {
  return rect(-16, -30, 32, 60, { r: 8, fill: DC.brass, sw: 5 }) + path('M0,0 C30,0 40,-20 40,-46', { sw: 6 }) +
    path('M14,-46 L66,-46 L56,-96 L24,-96 Z', { fill: '#f6e3b0', sw: 5 }) + circle(40, -110, 46, { fill: '#fff3c4', stroke: 'none', op: 0.25 });
}

// Flag pole with the Delaware flag hanging from a crossbar (colours only). Origin = base on the floor.
export function flagPole({ t = 0, h = 760 } = {}) {
  let s = ellipse(0, -6, 46, 12, { fill: DC.brass }) + line(0, -10, 0, -h, { sw: 12 }) + line(0, -10, 0, -h, { sw: 5, stroke: DC.brass });
  s += circle(0, -h - 14, 15, { fill: DC.brass, sw: 5 });
  s += at({ x: 4, y: -h + 20 }, delawareFlag(170, 230, { t }));
  return s;
}

// The judge's raised bench. Origin = centre of the bench's top edge; the front runs down by h.
export function judgeBench({ w = 640, h = 420, wood = DC.cherry } = {}) {
  let s = rect(-w / 2 + 14, 10, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none' });
  s += rect(-w / 2, 0, w, h, { fill: wood, sw: 7 });
  const n = 3, pw = (w - 60) / n;
  for (let i = 0; i < n; i++) s += rect(-w / 2 + 30 + i * pw + 10, 60, pw - 20, h - 100, { r: 4, fill: tone(wood, 0.12), sw: 4.5 }) + flat(`M${-w / 2 + 48 + i * pw},${68} h14 v${h - 116} h-14 Z`, 'rgba(255,255,255,0.12)');
  s += rect(-w / 2 - 24, -26, w + 48, 36, { r: 6, fill: tone(wood, -0.25), sw: 7 });
  s += line(-w / 2 - 20, -14, w / 2 + 20, -14, { stroke: 'rgba(255,255,255,0.18)', sw: 5 });
  // brass rail of the bench lamp
  s += at({ x: w / 2 - 70, y: -26 }, line(0, 0, 0, -90, { sw: 6 }) + path('M-50,-90 L50,-90 L36,-130 L-36,-130 Z', { fill: '#2f6b47', sw: 5 }));
  return s;
}

// A gavel. Origin = the grip end of the handle; the handle runs along +x, the head across its far end.
export function gavel({ len = 190, head = 120, color = '#6e3f26' } = {}) {
  let s = rect(0, -10, len, 20, { r: 10, fill: color, sw: 6 });
  s += rect(len - 40, -head / 2, 80, head, { r: 16, fill: tone(color, 0.08), sw: 7 });
  s += rect(len - 40, -head / 2 + 14, 80, 14, { fill: DC.brass, sw: 4 }) + rect(len - 40, head / 2 - 28, 80, 14, { fill: DC.brass, sw: 4 });
  return s;
}
// Round sound block under the gavel. Origin = top centre.
export const soundBlock = (r = 80) => ellipse(0, 16, r, r * 0.3, { fill: '#5a311d' }) + ellipse(0, 0, r, r * 0.3, { fill: '#7a4a2c' });
// Impact lines round a point (p 0..1). Origin = centre.
export function impact(p, { r = 90, n = 8, color = INK, rot = 0 } = {}) {
  if (p <= 0 || p >= 1) return '';
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = rot + i / n * Math.PI * 2, r0 = r * (0.6 + p * 0.6), r1 = r0 + r * 0.5 * (1 - p);
    s += line(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1, { stroke: color, sw: 9 * (1 - p) + 3 });
  }
  return s;
}

// ---------- the giant cheque ----------
// The cheque face. Origin = centre. amount: the big figure; T logo top-left; "PAY TO ELON MUSK".
export function payCheque({ w = 820, h = 400, amount = '$56,000,000,000', glow = 0, paper = '#e7f1dc' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: paper, r: 12 });
  for (let i = 0; i < 4; i++) s += path(`M${-w / 2 + 24},${-h / 2 + 34 + i * 12} ` + Array.from({ length: 14 }, () => `q${w / 56},${i % 2 ? 7 : -7} ${w / 28},0`).join(' '), { sw: 2, stroke: '#a9c896', op: 0.8 });
  s += rect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, { stroke: '#9fc08a', sw: 3, r: 8 });
  s += at({ x: -w / 2 + 84, y: -h / 2 + 108 }, teslaT(96));
  s += text('PAY TO', -w / 2 + 40, 34, { size: 40, font: 'print', anchor: 'start', op: 0.75 });
  s += text('ELON MUSK', -w / 2 + 180, 40, { size: 66, font: 'marker', anchor: 'start' });
  s += line(-w / 2 + 170, 54, w / 2 - 40, 54, { sw: 3, op: 0.6 });
  // amount box
  const bw = w - 230;
  if (glow > 0) s += rect(w / 2 - 34 - bw - 12, -h / 2 + 22, bw + 24, 132, { r: 14, fill: '#fff3a0', stroke: 'none', op: 0.8 * glow });
  s += rect(w / 2 - 34 - bw, -h / 2 + 34, bw, 108, { fill: '#fffdf6', sw: 5, r: 8 });
  s += text(amount, w / 2 - 34 - bw / 2, -h / 2 + 112, { size: 64, font: 'marker', fill: '#2f6a32' });
  // signature
  s += path(`M${w / 2 - 300},${h / 2 - 58} c20,-40 30,-40 26,-6 c-4,30 24,-44 40,-30 c14,12 -6,30 14,20 c20,-10 30,-28 50,-12 c14,12 40,-10 70,-14`, { sw: 4, stroke: C.blueDark });
  s += line(w / 2 - 320, h / 2 - 40, w / 2 - 40, h / 2 - 40, { sw: 3, op: 0.6 });
  s += line(-w / 2 + 40, h / 2 - 40, -w / 2 + 300, h / 2 - 40, { sw: 3, op: 0.6 });
  return s;
}

// A jagged tear line through the cheque. vertical: from top to bottom near x = x0; else left to right near y = y0.
function tearPts(vertical, c0, len, n, seed) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = -len / 2 + i * len / n, j = (rnd(seed + i * 1.7) - 0.5) * 34 + (i % 2 ? 9 : -9);
    pts.push(vertical ? [c0 + j, u] : [u, c0 + j]);
  }
  return pts;
}
const ptsD = (pts) => pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');

// The cheque torn into pieces. pieces: 1 (whole), 2 (left/right) or 4 (quarters). apart 0..1 moves them apart and lets
// them fall (fall 0..1 extra drop). tape: 0..1 shows tape strips over the first tear (taped back together). Origin = centre.
export function tornCheque({ w = 820, h = 400, pieces = 1, apart = 0, fall = 0, tape = 0, amount, glow = 0, seed = 3 } = {}) {
  const face = payCheque({ w, h, amount, glow });
  const shadow = (d) => path(d, { fill: 'rgba(0,0,0,0.22)', stroke: 'none' });
  const outline = (d) => path(d, { sw: 7 });
  const X = w / 2 + 4, Y = h / 2 + 4;
  const vt = tearPts(true, 18, h + 8, 10, seed), ht = tearPts(false, 10, w + 8, 16, seed + 9);
  let shapes;
  if (pieces <= 1) shapes = [{ d: `M${-X},${-Y} L${X},${-Y} L${X},${Y} L${-X},${Y} Z`, dx: 0, dy: 0, r: 0 }];
  else if (pieces === 2) {
    shapes = [
      { d: `M${-X},${-Y} L${ptsD(vt)} L${-X},${Y} Z`, dx: -1, dy: 0.2, r: -1 },
      { d: `M${X},${-Y} L${ptsD(vt)} L${X},${Y} Z`, dx: 1, dy: 0.5, r: 1 },
    ];
  } else {
    // quarters: split each half again along the horizontal tear
    const hl = ht.filter(p => p[0] <= 18), hr = ht.filter(p => p[0] >= 18);
    const midL = hl[hl.length - 1], midR = hr[0];
    const vtTop = vt.filter(p => p[1] <= 10), vtBot = vt.filter(p => p[1] >= 10);
    shapes = [
      { d: `M${-X},${-Y} L${ptsD(vtTop)} L${midL[0]},${midL[1]} L${ptsD([...hl].reverse())} Z`, dx: -1, dy: -0.6, r: -1.4 },
      { d: `M${X},${-Y} L${ptsD(vtTop)} L${midR[0]},${midR[1]} L${ptsD(hr)} Z`, dx: 1, dy: -0.4, r: 1.2 },
      { d: `M${-X},${Y} L${ptsD([...vtBot].reverse())} L${midL[0]},${midL[1]} L${ptsD([...hl].reverse())} Z`, dx: -1, dy: 0.8, r: 1.1 },
      { d: `M${X},${Y} L${ptsD([...vtBot].reverse())} L${midR[0]},${midR[1]} L${ptsD(hr)} Z`, dx: 1, dy: 1, r: -1.3 },
    ];
  }
  let s = '';
  shapes.forEach((p, i) => {
    const [defs, id] = clipPathD(p.d);
    const ox = p.dx * apart * 120, oy = p.dy * apart * 60 + fall * (380 + i * 60), r = p.r * apart * 14 + p.r * fall * 18;
    s += `<defs>${defs}</defs>` + at({ x: ox, y: oy, r }, at({ x: 12, y: 14 }, shadow(p.d)) + `<g clip-path="url(#${id})">${face}</g>` + outline(p.d));
  });
  if (tape > 0 && pieces <= 1) {
    for (const [ty, rr] of [[-120, -8], [10, 6], [130, -4]]) s += at({ x: 18, y: ty, r: rr, op: tape }, rect(-70, -26, 140, 52, { fill: 'rgba(236,226,190,0.85)', stroke: 'rgba(120,110,80,0.6)', sw: 3 }));
    s += path(`M${ptsD(vt)}`, { sw: 3, stroke: 'rgba(60,50,40,0.45)', dash: '10 8' });
  }
  return s;
}

// An easel holding a board. Origin = floor centre; the board sits at y = -top.
export function easel({ top = 700, spread = 200 } = {}) {
  return line(-spread, 0, -30, -top - 120, { sw: 12, stroke: '#8a5a3a' }) + line(spread, 0, 30, -top - 120, { sw: 12, stroke: '#8a5a3a' }) +
    line(0, -60, 0, -top - 140, { sw: 12, stroke: '#7a4a2c' }) + rect(-spread * 0.8, -top + 210, spread * 1.6, 22, { fill: '#8a5a3a', sw: 6 });
}

// ---------- the colonial courthouse outside ----------
// Frame-filling exterior: sky, red-brick building with white trim, a portico of four columns under a pediment, a
// cupola, tall windows with shutters, wide steps, lawn, trees and a lamp post. Origin = frame top-left. door 0..1 opens.
export function courthouse({ t = 0, groundY = 1330, door = 0 } = {}) {
  let s = rect(-300, -300, W + 600, groundY + 300, { fill: '#bfe3f2', stroke: 'none' });
  for (const [x, y, r] of [[160, 260, 70], [900, 200, 90]]) s += at({ x: x + Math.sin(t * 0.2) * 10, y }, ellipse(0, 0, r * 1.6, r * 0.6, { fill: '#fbf8f0', stroke: 'none', op: 0.9 }) + ellipse(-r * 0.6, -r * 0.3, r * 0.8, r * 0.5, { fill: '#fbf8f0', stroke: 'none', op: 0.9 }));
  const bx0 = -120, bx1 = W + 120, roofY = 520, wallY = 600;
  // cupola
  s += rect(480, 300, 120, 150, { fill: '#fbf8f0', sw: 6 }) + path('M470,300 L540,220 L610,300 Z', { fill: '#4a6a5a', sw: 6 }) + line(540, 220, 540, 150, { sw: 6 }) + circle(540, 146, 10, { fill: DC.brass, sw: 4 });
  s += path('M505,440 L505,350 A35,35 0 0 1 575,350 L575,440 Z', { fill: '#2a3446', sw: 5 });
  // roof
  s += path(`M${bx0},${wallY} L${bx0 + 80},${roofY - 40} L${bx1 - 80},${roofY - 40} L${bx1},${wallY} Z`, { fill: '#5a5f6a', sw: 7 });
  for (let i = 0; i < 6; i++) s += line(bx0 + 40 + i * 8, wallY - 16 - i * 14, bx1 - 40 - i * 8, wallY - 16 - i * 14, { stroke: 'rgba(255,255,255,0.12)', sw: 4 });
  // brick wall
  s += rect(bx0, wallY, bx1 - bx0, groundY - wallY, { fill: '#b5533c', sw: 7 });
  for (let r = 0; r < 18; r++) for (let c = 0; c < 22; c++) if (rnd(r * 31 + c) > 0.7) s += rect(bx0 + c * 64 + (r % 2) * 32 + 6, wallY + 12 + r * 38, 50, 24, { fill: 'rgba(120,40,30,0.25)', stroke: 'none' });
  s += rect(bx0, wallY, bx1 - bx0, 30, { fill: '#fbf8f0', sw: 6 });
  // windows with shutters
  for (const x of [60, 240, 840, 1020]) for (const y of [700, 960]) {
    s += rect(x - 70, y - 20, 22, 190, { fill: '#2f4a3a', sw: 4 }) + rect(x + 48, y - 20, 22, 190, { fill: '#2f4a3a', sw: 4 });
    s += rect(x - 46, y - 20, 92, 190, { fill: '#cfe6f0', sw: 5 }) + line(x, y - 20, x, y + 170, { sw: 4 }) + line(x - 46, y + 75, x + 46, y + 75, { sw: 4 });
    s += rect(x - 56, y + 168, 112, 14, { fill: '#fbf8f0', sw: 4 });
  }
  // portico: pediment and four columns
  const px0 = 330, px1 = 750;
  s += path(`M${px0 - 30},${wallY + 40} L540,${wallY - 110} L${px1 + 30},${wallY + 40} Z`, { fill: '#fbf8f0', sw: 7 });
  s += path(`M${px0 + 20},${wallY + 22} L540,${wallY - 76} L${px1 - 20},${wallY + 22} Z`, { fill: '#ece5d6', sw: 4 });
  s += circle(540, wallY - 10, 30, { fill: '#e9dfc8', sw: 4 });
  s += rect(px0 - 30, wallY + 40, px1 - px0 + 60, 36, { fill: '#fbf8f0', sw: 6 });
  // the door between the columns
  const dw = 150, dh = 330, dy = groundY - 150 - dh;
  s += rect(540 - dw / 2 - 16, dy - 16, dw + 32, dh + 16, { fill: '#fbf8f0', sw: 6 }) + rect(540 - dw / 2, dy, dw, dh, { fill: '#2a2230', sw: 6 });
  s += flat(`M${540 - dw / 2 + 6},${dy + 6} h${dw - 12} v${dh - 6} h${-(dw - 12)} Z`, '#ffe9a8', door * 0.9);
  const dwid = (dw / 2) * (1 - door * 0.8);
  for (const k of [-1, 1]) s += rect(k < 0 ? 540 - dw / 2 : 540 + dw / 2 - dwid, dy, dwid, dh, { fill: '#2f4a3a', sw: 6 });
  for (const x of [px0 + 20, px0 + 140, px1 - 140, px1 - 20]) {
    s += rect(x - 26, wallY + 76, 52, groundY - 150 - wallY - 76, { fill: '#fbf8f0', sw: 6 });
    for (const k of [-12, 0, 12]) s += line(x + k, wallY + 90, x + k, groundY - 166, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
    s += rect(x - 34, groundY - 170, 68, 22, { fill: '#fbf8f0', sw: 5 });
  }
  // steps
  for (let i = 0; i < 5; i++) s += rect(300 - i * 30, groundY - 150 + i * 30, 480 + i * 60, 30, { fill: i % 2 ? '#d8d2c2' : '#e3ded2', sw: 5 });
  // lawn
  s += rect(-300, groundY, W + 600, H - groundY + 400, { fill: '#7aa65a', stroke: 'none' }) + line(-300, groundY, W + 300, groundY);
  s += path(`M380,${groundY} L700,${groundY} L860,${H + 50} L220,${H + 50} Z`, { fill: '#d8d2c2', sw: 6 });
  // trees and lamp
  for (const [x, k] of [[-30, 1], [1110, -1]]) s += at({ x, y: groundY + 40 }, line(0, 0, 0, -330, { sw: 26, stroke: '#6a4a32' }) + circle(0, -420, 170, { fill: '#5f8f48', sw: 7 }) + circle(k * 70, -330, 110, { fill: '#6fa257', sw: 6 }));
  s += at({ x: 250, y: groundY + 10 }, line(0, 0, 0, -330, { sw: 12 }) + path('M-30,-330 L30,-330 L20,-390 L-20,-390 Z', { fill: '#fff3c4', sw: 6 }));
  return s;
}

// ---------- the Delaware Supreme Court ----------
// A grander courtroom: marble wall, fluted columns, deep red drapes behind a long high bench for five. Origin = frame
// top-left. Draw the justices between supremeRoom() and supremeBench().
export function supremeRoom({ t = 0, floorY = 1300 } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: DC.marble, stroke: 'none' });
  for (let i = 0; i < 10; i++) s += path(`M${-200 + i * 150},-300 q30,400 -10,900`, { stroke: 'rgba(150,140,120,0.15)', sw: 5 });
  // drapes
  s += rect(60, 160, 960, 620, { fill: DC.drape, sw: 7 });
  for (let i = 0; i < 12; i++) s += line(90 + i * 80, 170, 90 + i * 80 + Math.sin(t + i) * 2, 770, { stroke: DC.drapeDark, sw: 10, op: 0.7 });
  s += path('M60,160 L1020,160 L1020,230 C860,280 700,200 540,250 C380,200 220,280 60,230 Z', { fill: '#a32e3e', sw: 6 });
  s += line(60, 160, 1020, 160, { sw: 10, stroke: DC.brass });
  // columns at the sides
  for (const x of [-10, 1090]) {
    s += rect(x - 70, 80, 140, floorY - 80, { fill: '#f3efe6', sw: 7 });
    for (const k of [-36, -12, 12, 36]) s += line(x + k, 110, x + k, floorY - 40, { stroke: 'rgba(0,0,0,0.12)', sw: 5 });
    s += rect(x - 90, 60, 180, 40, { fill: '#f3efe6', sw: 6 }) + rect(x - 90, floorY - 40, 180, 40, { fill: '#f3efe6', sw: 6 });
  }
  s += rect(-300, 40, W + 600, 30, { fill: DC.marbleDark, sw: 6 });
  // floor
  s += rect(-300, floorY, W + 600, H - floorY + 400, { fill: '#7a2a34', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += line(-300, floorY + 40 + i * i * 14, W + 300, floorY + 40 + i * i * 14, { stroke: 'rgba(255,255,255,0.05)', sw: 6 });
  s += line(-300, floorY, W + 300, floorY);
  return s;
}
// The long high bench. Origin = centre of the top edge.
export function supremeBench({ w = 1000, h = 380 } = {}) {
  let s = rect(-w / 2 + 14, 10, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none' }) + rect(-w / 2, 0, w, h, { fill: '#5a2a1c', sw: 7 });
  for (let i = 0; i < 5; i++) s += rect(-w / 2 + 30 + i * (w - 60) / 5 + 10, 50, (w - 60) / 5 - 20, h - 90, { r: 4, fill: '#6e3624', sw: 4.5 });
  s += rect(-w / 2 - 20, -24, w + 40, 34, { r: 6, fill: '#43200f', sw: 7 });
  s += at({ y: h * 0.45 }, circle(0, 0, 54, { fill: DC.brass, sw: 6 }) + circle(0, 0, 36, { fill: '#e8c872', sw: 4 }));
  return s;
}
// High-backed leather chair seen behind a bench. Origin = top centre of the back.
export const highChair = (w = 150, h = 260, color = '#3a2430') => rect(-w / 2, 0, w, h, { r: 30, fill: color, sw: 6 }) + rect(-w / 2 + 18, 18, w - 36, h - 50, { r: 22, fill: tone(color, 0.12), sw: 4 });

// ---------- Tesla's 2018 boardroom ----------
// Light modern room: a wide window onto the factory (long white hall with the red T), the Tesla sign on the wall, a pendant
// lamp. Origin = frame top-left.
export function boardroom({ t = 0, floorY = 1240 } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: '#dfe1de', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += line(-200 + i * 170, -300, -200 + i * 170, floorY, { stroke: 'rgba(255,255,255,0.25)', sw: 8 });
  // window
  const wx = 420, wy = 260, ww = 620, wh = 520;
  s += rect(wx - 14, wy - 14, ww + 28, wh + 28, { fill: '#5b5a60', sw: 7 }) + rect(wx, wy, ww, wh, { fill: '#cfe8f2', sw: 5 });
  // hills and the factory outside
  s += path(`M${wx},${wy + 300} C${wx + 160},${wy + 230} ${wx + 300},${wy + 290} ${wx + 420},${wy + 240} C${wx + 520},${wy + 210} ${wx + 580},${wy + 250} ${wx + ww},${wy + 240} L${wx + ww},${wy + wh} L${wx},${wy + wh} Z`, { fill: '#c6b98a', stroke: 'none' });
  s += rect(wx + 40, wy + 300, 540, 170, { fill: '#fbf8f0', sw: 5 });
  for (let i = 0; i < 9; i++) s += rect(wx + 60 + i * 58, wy + 330, 40, 24, { fill: '#9fb7c8', sw: 3 });
  s += rect(wx + 40, wy + 290, 540, 16, { fill: '#b8bcc4', sw: 4 });
  s += at({ x: wx + 310, y: wy + 410 }, teslaT(70));
  s += rect(wx, wy + wh - 30, ww, 30, { fill: '#9aa1a6', stroke: 'none' });
  s += line(wx + ww / 2, wy, wx + ww / 2, wy + wh, { sw: 6 }) + flat(`M${wx + 40},${wy + wh} L${wx + 140},${wy} L${wx + 200},${wy} L${wx + 100},${wy + wh} Z`, 'rgba(255,255,255,0.3)');
  // the Tesla sign on the wall at the left
  s += at({ x: 200, y: 470 }, teslaSign({ w: 230, h: 250 }));
  // pendant lamp
  s += line(700, -300, 700, 150, { sw: 4 }) + path('M620,150 L780,150 L760,190 L640,190 Z', { fill: '#2a2932', sw: 5 });
  // floor
  s += rect(-300, floorY, W + 600, H - floorY + 400, { fill: '#8f8b84', stroke: 'none' }) + line(-300, floorY, W + 300, floorY);
  for (let i = 0; i < 9; i++) s += line(-300, floorY + 40 + i * i * 14, W + 300, floorY + 40 + i * i * 14, { stroke: 'rgba(255,255,255,0.06)', sw: 6 });
  return s;
}
// A long table seen from the front. Origin = centre of the top edge.
export const longTable = (w = 900, h = 260, top = '#e6e6e2', leg = '#3a3942') => rect(-w / 2, 0, w, 34, { r: 8, fill: top, sw: 7 }) + rect(-w / 2 + 40, 34, 26, h, { fill: leg, sw: 5 }) + rect(w / 2 - 66, 34, 26, h, { fill: leg, sw: 5 });

// A stock certificate: cream paper, ornate green border, a seal; no lettering. Origin = centre.
export function certificate({ w = 220, h = 150, color = '#3f7a4a', seal = true } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { r: 6, fill: '#f6f0dc', sw: Math.max(3, w * 0.025) });
  s += rect(-w / 2 + w * 0.06, -h / 2 + h * 0.08, w * 0.88, h * 0.84, { r: 4, stroke: color, sw: Math.max(2, w * 0.03) });
  for (let i = 0; i < 3; i++) s += line(-w * 0.3, -h * 0.14 + i * h * 0.16, w * 0.18, -h * 0.14 + i * h * 0.16, { stroke: 'rgba(0,0,0,0.35)', sw: Math.max(2, w * 0.018) });
  if (seal) s += circle(w * 0.3, h * 0.12, h * 0.16, { fill: '#d9b25a', sw: Math.max(2, w * 0.018) });
  return s;
}
// A tall leaning stack of certificates on a cart. Origin = floor centre. n = number of sheets, grow 0..1.
export function certStack({ n = 26, w = 300, grow = 1, seed = 2 } = {}) {
  let s = ellipse(0, 4, w * 0.7, 16, { fill: C.shadow, stroke: 'none' });
  s += rect(-w / 2 - 20, -70, w + 40, 40, { r: 6, fill: '#5b5a60', sw: 6 }) + circle(-w / 2 + 20, -18, 18, { fill: '#2a2932', sw: 5 }) + circle(w / 2 - 20, -18, 18, { fill: '#2a2932', sw: 5 });
  const m = Math.round(n * grow);
  for (let i = 0; i < m; i++) s += at({ x: (rnd(seed + i) - 0.5) * 24 + Math.sin(i * 0.3) * 8, y: -88 - i * 22, r: (rnd(seed + i * 3) - 0.5) * 5 }, rect(-w / 2, -12, w, 24, { r: 4, fill: i % 2 ? '#f6f0dc' : '#efe6cc', sw: 5 }) + rect(-w / 2 + 10, -6, w - 20, 12, { stroke: '#3f7a4a', sw: 3 }));
  return s;
}

// ---------- the twelve tranche steps ----------
// A staircase of 12 locked steps up to a summit flag reading $650B. Origin = frame top-left. open: how many locks are
// open (0..12, fractional pops the next); flagP: the summit flag's pop. Returns { svg, pos(i) } via stairs().
export const STEP = { x0: 70, y0: 1190, dx: 62, dy: -56, w: 150, h: 56 };
export function stepPos(i) { return [STEP.x0 + i * STEP.dx, STEP.y0 + i * STEP.dy]; }
export function stairs({ open = 0, flagP = 1, t = 0 } = {}) {
  let s = '';
  for (let i = 11; i >= 0; i--) {
    const [x, y] = stepPos(i);
    // the block of the step, down to the floor behind
    s += rect(x, y, STEP.w, 1300 - y, { fill: i % 2 ? '#e6dcc6' : '#ddd1b8', sw: 6 });
    s += rect(x, y, STEP.w, 18, { fill: '#c9bb9c', sw: 5 });
  }
  for (let i = 0; i < 12; i++) {
    const [x, y] = stepPos(i), o = clamp(open - i);
    s += at({ x: x + STEP.w / 2, y: y + 70 }, lockIcon(o, 0.8));
  }
  // the summit flag
  const [fx, fy] = stepPos(11);
  if (flagP > 0) s += at({ x: fx + STEP.w / 2, y: fy, s: flagP }, line(0, 0, 0, -250, { sw: 10 }) + circle(0, -256, 10, { fill: '#d9b25a', sw: 4 }) +
    path(`M0,-246 C-90,${-236 + Math.sin(t * 3) * 6} -180,${-256 + Math.sin(t * 3 + 1) * 6} -290,-236 L-290,-120 C-180,-140 -90,-120 0,-130 Z`, { fill: TESLA_RED, sw: 7 }) +
    text('$650B', -145, -160, { size: 74, font: 'marker', fill: '#fff' }));
  return s;
}
// Padlock (o 0..1: 0 shut, 1 open and green). Origin = body centre.
export function lockIcon(o = 0, s = 1) {
  const col = o >= 1 ? '#76b82a' : '#e0b44c', lift = o * 22;
  return at({ s }, path(`M-22,-14 L-22,${-38 - lift} A22,22 0 0 1 22,${-38 - lift} L22,${-30 - lift}`, { sw: 9 }) + rect(-34, -16, 68, 52, { r: 10, fill: col, sw: 6 }) + circle(0, 6, 7, { fill: INK, stroke: 'none' }));
}

// A red Tesla sedan in profile (sleek low roof, the T badge on the nose), facing +x. Origin = ground under the middle.
export function teslaCar({ w = 360, spin = 0, color = TESLA_RED } = {}) {
  const k = w / 360;
  let s = ellipse(0, 4, 170 * k, 14 * k, { fill: C.shadow, stroke: 'none' });
  const body = 'M-176,-34 C-178,-62 -160,-74 -128,-78 C-96,-120 -40,-138 20,-136 C70,-134 104,-112 134,-84 C166,-80 182,-66 180,-40 C180,-28 176,-22 168,-20 L-168,-20 C-174,-22 -176,-28 -176,-34 Z';
  s += at({ s: k }, path(body, { fill: color, sw: 7 }) +
    path('M-112,-80 C-80,-114 -36,-126 16,-124 C56,-122 88,-104 112,-82 Z', { fill: '#2a3446', sw: 5 }) + line(0, -126, -4, -80, { sw: 5 }) +
    flat('M-96,-86 C-70,-108 -40,-116 -12,-116 L-20,-86 Z', 'rgba(255,255,255,0.35)') +
    path('M-170,-46 L176,-46', { stroke: 'rgba(0,0,0,0.25)', sw: 4 }) + rect(150, -62, 26, 10, { r: 4, fill: '#fff3c4', sw: 3 }) +
    at({ x: 160, y: -36 }, teslaT(18, { color: '#fbf8f0' })));
  for (const x of [-110, 110]) s += at({ x: x * k, y: -20 * k, r: spin * 57 }, circle(0, 0, 36 * k, { fill: '#2a2932', sw: 6 }) + circle(0, 0, 20 * k, { fill: '#b8bcc4', sw: 4 }) + line(-18 * k, 0, 18 * k, 0, { sw: 4 }) + line(0, -18 * k, 0, 18 * k, { sw: 4 }));
  return s;
}

// ---------- the shareholder meeting ----------
// A hall with a stage, a big screen and a ballot box. Origin = frame top-left. screen: svg shown on the screen.
export function meetingHall({ t = 0, floorY = 1080, screen = '' } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: '#2f3346', stroke: 'none' });
  for (let i = 0; i < 8; i++) s += circle(80 + i * 135, 150, 16, { fill: '#fff3c4', stroke: 'none', op: 0.8 }) + path(`M${80 + i * 135 - 50},${floorY} L${80 + i * 135 - 14},160 L${80 + i * 135 + 14},160 L${80 + i * 135 + 50},${floorY} Z`, { fill: 'rgba(255,240,190,0.04)', stroke: 'none' });
  s += rect(150, 230, 780, 470, { r: 10, fill: '#141a2e', sw: 8 }) + rect(170, 250, 740, 430, { fill: '#e9ecef', stroke: 'none' });
  s += at({ x: 540, y: 465 }, screen);
  s += rect(-300, floorY - 40, W + 600, 50, { fill: '#5a311d', sw: 6 });
  s += rect(-300, floorY, W + 600, H - floorY + 400, { fill: '#3a2f3e', stroke: 'none' });
  return s;
}
// Ballot box with a slot and the T badge. Origin = bottom centre. drop 0..1: a ballot slides into the slot.
export function ballotBox({ w = 260, h = 220, drop = 0 } = {}) {
  let s = rect(-w / 2, -h, w, h, { r: 8, fill: '#c9a477', sw: 7 }) + rect(-w / 2 - 12, -h - 26, w + 24, 30, { r: 6, fill: '#a8835a', sw: 6 }) + rect(-60, -h - 18, 120, 12, { r: 4, fill: INK, stroke: 'none' });
  s += at({ y: -h / 2 + 6 }, teslaBadge(48));
  if (drop > 0 && drop < 1) s += at({ y: -h - 12 - (1 - drop) * 120 }, rect(-46, -70, 92, 70, { fill: '#fbf8f0', sw: 5 }) + path('M-24,-36 L-6,-20 L24,-54', { stroke: C.greenDark, sw: 7 }));
  return s;
}

// ---------- the road to Texas ----------
// A road band with a landscape that turns from green (Delaware) to desert (Texas). Origin = frame top-left. scroll =
// how far the land has moved (px), so the truck looks like it drives.
export function roadScene({ t = 0, scroll = 0, roadY = 1120 } = {}) {
  let s = rect(-300, -300, W + 600, roadY + 300, { fill: '#f6d7a0', stroke: 'none' });
  s += circle(860, 330, 90, { fill: '#ffd166', sw: 6 });
  // hills scrolling
  const off = -(scroll * 0.4) % 600;
  for (let i = -1; i < 4; i++) s += path(`M${off + i * 600 - 100},${roadY} C${off + i * 600 + 60},${roadY - 260} ${off + i * 600 + 260},${roadY - 280} ${off + i * 600 + 500},${roadY} Z`, { fill: i % 2 ? '#d9a066' : '#c98f58', sw: 6 });
  // cacti scrolling
  const off2 = -(scroll * 0.8) % 420;
  for (let i = -1; i < 4; i++) s += at({ x: off2 + i * 420 + 120, y: roadY + 4 }, cactus(0.8 + rnd(i + 9) * 0.3));
  s += rect(-300, roadY, W + 600, 330, { fill: '#4b4a52', sw: 7 });
  const off3 = -(scroll) % 200;
  for (let i = -1; i < 8; i++) s += rect(off3 + i * 200, roadY + 150, 110, 18, { fill: '#f6c945', stroke: 'none' });
  s += rect(-300, roadY + 330, W + 600, H, { fill: '#c98f58', sw: 7 });
  return s;
}
// Saguaro-ish cactus. Origin = base.
export const cactus = (k = 1) => at({ s: k }, path('M-18,0 L-18,-200 A18,18 0 0 1 18,-200 L18,0 Z', { fill: '#5f8f48', sw: 6 }) + path('M-18,-90 L-50,-90 L-50,-150 A14,14 0 0 1 -22,-150 L-22,-110', { fill: '#5f8f48', sw: 6 }) + path('M18,-120 L50,-120 L50,-170 A14,14 0 0 0 22,-170 L22,-140', { fill: '#5f8f48', sw: 6 }));
// Box truck carrying a crate with the Tesla T, facing +x. Origin = ground under the middle. spin = wheel turn.
export function movingTruck({ spin = 0, bounce = 0 } = {}) {
  let s = ellipse(0, 4, 300, 18, { fill: C.shadow, stroke: 'none' });
  s += at({ y: bounce }, rect(-300, -360, 420, 300, { r: 10, fill: '#fbf8f0', sw: 7 }) + rect(-280, -340, 380, 26, { fill: '#e3ded2', stroke: 'none' }) +
    at({ x: -90, y: -210 }, teslaT(150)) +
    path('M120,-260 L210,-260 C250,-260 270,-220 290,-170 L300,-120 L300,-60 L120,-60 Z', { fill: '#4a7fc1', sw: 7 }) +
    path('M150,-240 L205,-240 C230,-240 245,-210 258,-170 L150,-170 Z', { fill: '#cfe8f2', sw: 5 }) + rect(-310, -74, 620, 26, { r: 8, fill: '#5b5a60', sw: 6 }));
  for (const x of [-210, -110, 210]) s += at({ x, y: -36, r: spin * 57 }, circle(0, 0, 40, { fill: '#2a2932', sw: 6 }) + circle(0, 0, 20, { fill: '#b8bcc4', sw: 4 }) + line(-18, 0, 18, 0, { sw: 4 }));
  return s;
}
// A road sign post holding a flag panel (svg). Origin = base.
export const signPost = (panel, h = 520) => rect(-10, -h, 20, h, { fill: '#8d8a86', sw: 5 }) + at({ x: -150, y: -h - 10 }, panel);

// ---------- Musk's phone post ----------
// A big phone showing one post: a round avatar, grey name bars and the post text typed so far. Origin = centre.
export function phonePost({ w = 560, h = 900, str = '', caret = 0, avatar = '' } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 16, w, h, { r: 60, fill: 'rgba(0,0,0,0.28)', stroke: 'none' });
  s += rect(-w / 2, -h / 2, w, h, { r: 60, fill: '#2a2932', sw: 8 }) + rect(-w / 2 + 24, -h / 2 + 60, w - 48, h - 120, { r: 22, fill: '#fbfbf8', sw: 5 });
  s += rect(-50, -h / 2 + 22, 100, 18, { r: 9, fill: '#111', stroke: 'none' });
  const x0 = -w / 2 + 60, y0 = -h / 2 + 140;
  s += circle(x0 + 44, y0, 44, { fill: '#cfd6e2', sw: 5 }) + at({ x: x0 + 44, y: y0 + 4 }, avatar);
  s += rect(x0 + 110, y0 - 30, 200, 24, { r: 12, fill: '#2a2932', stroke: 'none' }) + rect(x0 + 110, y0 + 10, 140, 18, { r: 9, fill: '#b9bcc4', stroke: 'none' });
  // wrap the text at ~16 characters a line
  const words = str.split(' '), lines = []; let cur = '';
  for (const wd of words) { if ((cur + ' ' + wd).trim().length > 17) { lines.push(cur.trim()); cur = wd; } else cur += ' ' + wd; }
  if (cur.trim()) lines.push(cur.trim());
  lines.forEach((l, i) => { s += text(l, x0, y0 + 130 + i * 74, { size: 60, font: 'print', anchor: 'start', fill: '#1c1b22' }); });
  if (caret) { const li = Math.max(0, lines.length - 1), lw = (lines[li] || '').length * 27; s += rect(x0 + lw + 6, y0 + 82 + li * 74, 6, 60, { fill: '#2c6fd6', stroke: 'none', op: caret }); }
  // action icons row
  for (let i = 0; i < 4; i++) s += circle(x0 + 30 + i * 120, h / 2 - 140, 16, { stroke: '#9aa0aa', sw: 5 });
  return s;
}

// The one-dollar bill: pale green, a portrait oval, "1" in the corners. Origin = centre. flip -1..1 squashes it as it flutters.
export function oneDollar({ w = 300, h = 130, flip = 1 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { r: 6, fill: '#cfe3c0', sw: 6 });
  s += rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, { r: 4, stroke: '#4f7a4a', sw: 4 });
  s += ellipse(0, 0, h * 0.3, h * 0.36, { fill: '#a9cc96', sw: 4 }) + circle(0, -6, h * 0.12, { fill: '#7da86a', stroke: 'none' }) + path(`M${-h * 0.2},${h * 0.28} C${-h * 0.14},${h * 0.08} ${h * 0.14},${h * 0.08} ${h * 0.2},${h * 0.28}`, { fill: '#7da86a', stroke: 'none' });
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += text('1', x * (w / 2 - 34), y * (h / 2 - 30) + 16, { size: 46, font: 'marker', fill: '#3f6a3a' });
  s += circle(-w * 0.27, 6, h * 0.14, { stroke: '#4f7a4a', sw: 3 }) + circle(w * 0.27, 6, h * 0.14, { stroke: '#4f7a4a', sw: 3 });
  return `<g transform="scale(1 ${flip.toFixed(3)})">${s}</g>`;
}

// A spotlight cone from above. Origin = the pool's centre on the floor.
export function spotCone({ top = -1500, w0 = 80, w1 = 360, op = 0.25 } = {}) {
  return path(`M${-w0},${top} L${w0},${top} L${w1},0 L${-w1},0 Z`, { fill: '#fff3c4', stroke: 'none', op }) + ellipse(0, 0, w1, w1 * 0.18, { fill: '#fff3c4', stroke: 'none', op: op * 1.4 });
}

// A heart (for the "too close" board). Origin = centre.
export const heart = (r = 30, fill = '#e8556a') => path(`M0,${r * 0.9} C${-r * 1.6},${-r * 0.2} ${-r * 0.8},${-r * 1.4} 0,${-r * 0.5} C${r * 0.8},${-r * 1.4} ${r * 1.6},${-r * 0.2} 0,${r * 0.9} Z`, { fill, sw: 5 });

// A magnifying glass. Origin = lens centre; the handle runs down-right.
export const magnifier = (r = 70) => line(r * 0.7, r * 0.7, r * 1.7, r * 1.7, { sw: 18, stroke: '#6e3f26' }) + circle(0, 0, r, { fill: 'rgba(200,230,250,0.35)', sw: 9 }) + path(`M${-r * 0.5},${-r * 0.3} A${r * 0.6},${r * 0.6} 0 0 1 ${-r * 0.1},${-r * 0.6}`, { stroke: '#fff', sw: 6 });
