// Sets and props for "nvidia-ceo-eleven-days" (Nvidia's board accepts Jensen Huang's resignation, then takes him back).
// Sets return a full-frame background in frame coordinates (1080 x 1920, overscan for camera moves); characters and
// foreground props are drawn by the scenes. Props are drawn around the local origin named in their comment.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clipRect, wob, rnd, lerp, clamp } from '../../../engine/core.js';
import { bigWindow, plant, wallClock, hangingLamp, skyline } from '../../../engine/props/office.js';
import { nvidiaSign, nvidiaEye, nvidiaLogo, NV_GREEN } from './logos.js';

export const X0 = -260, XW = W + 520;
const pts = a => a.map(p => p.map(v => Math.round(v * 10) / 10).join(',')).join(' ');

// ---------------------------------------------------------------------------------------------------------
// Santa Clara view for windows: blue sky, palm trees and Nvidia's headquarters with its triangle-pattern roof
// (our own simplified drawing of the building). Origin = bottom centre of the view; spans about w.
export function hqView(w = 700, { t = 0, sky = '#bfe3f2', night = 0 } = {}) {
  let s = rect(-w, -900, w * 2, 900, { fill: sky, stroke: 'none' });
  if (night > 0) s += rect(-w, -900, w * 2, 900, { fill: '#1d2342', stroke: 'none', op: night });
  // hills
  s += path(`M${-w},-150 C${-w * 0.4},-230 ${w * 0.1},-170 ${w},-240 V0 H${-w} Z`, { fill: night > 0.5 ? '#2d3a4a' : '#a9c99a', stroke: 'none' });
  // the triangle building: a long low hall with a saw-tooth glass roof of triangles
  const bw = w * 0.9, bh = 150;
  let b = rect(-bw / 2, -bh, bw, bh, { fill: night > 0.5 ? '#3a4150' : '#e9eef0', sw: 5 });
  const n = 9, tw = bw / n;
  for (let i = 0; i < n; i++) {
    const x0 = -bw / 2 + i * tw;
    b += poly([[x0, -bh], [x0 + tw / 2, -bh - 70], [x0 + tw, -bh]], { fill: i % 2 ? '#9fd3ee' : '#7fbfe0', sw: 5 });
    b += poly([[x0 + tw * 0.25, -bh - 8], [x0 + tw / 2, -bh - 54], [x0 + tw * 0.75, -bh - 8]], { fill: 'rgba(255,255,255,0.35)', stroke: 'none' });
  }
  for (let i = 0; i < 12; i++) b += rect(-bw / 2 + 20 + i * (bw - 40) / 12, -bh + 30, (bw - 40) / 12 - 12, 70, { fill: night > 0.5 ? (rnd(i) > 0.4 ? '#ffe6a0' : '#2a3040') : '#9fc6da', sw: 3 });
  b += rect(-bw / 2 - 10, -24, bw + 20, 24, { fill: NV_GREEN, sw: 4 });
  s += at({ x: 0, y: -60 }, b);
  // palms
  const palm = (x, h, sd) => {
    const sway = wob(t, 0.4, sd) * 6;
    let p = path(`M${x},0 Q${x + 10},${-h / 2} ${x + sway},${-h}`, { sw: 16, stroke: '#7a5a3a' }) + path(`M${x},0 Q${x + 10},${-h / 2} ${x + sway},${-h}`, { sw: 6, stroke: '#9a7a5a' });
    for (let k = 0; k < 6; k++) {
      const a = -Math.PI + k * Math.PI / 5 + 0.1, L = 90;
      const ex = x + sway + Math.cos(a) * L, ey = -h + Math.sin(a) * L * 0.6 + 30;
      p += path(`M${x + sway},${-h} Q${(x + sway + ex) / 2},${-h - 40} ${ex},${ey}`, { sw: 14, stroke: night > 0.5 ? '#2f4a3a' : '#4f8a3a' });
    }
    return p;
  };
  s += palm(-w * 0.62, 330, 1) + palm(w * 0.58, 380, 2) + palm(w * 0.82, 300, 3);
  s += rect(-w, -60, w * 2, 60, { fill: night > 0.5 ? '#25303a' : '#8fb27a', stroke: 'none' });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Nvidia boardroom: dark green-grey walls with a green light strip, the Nvidia sign, a big window on Santa Clara,
// a wall screen (content optional) and a long table. The table is drawn by boardTable(); this is the room only.
// night 0..1 darkens the view.
export function boardroom({ t = 0, floorY = 1240, night = 0, screen = '', screenOn = 0, signX = 760, winX = 300 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#3b4446', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 150) s += rect(x, -300, 70, floorY + 300, { fill: 'rgba(255,255,255,0.03)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V160 Q${W / 2},300 ${X0},160 Z`, 'rgba(0,0,0,0.12)');
  s += rect(X0, 236, XW, 14, { fill: NV_GREEN, stroke: 'none' }) + rect(X0, 250, XW, 6, { fill: 'rgba(0,0,0,0.3)', stroke: 'none' });
  // window
  s += at({ x: winX, y: 560 }, bigWindow(460, 520, { sky: night > 0.5 ? '#1d2342' : '#bfe3f2', view: at({ x: 0, y: 250 }, hqView(300, { t, night })), cols: 2, frame: '#cfd5cc' }));
  // the sign and the screen
  s += at({ x: signX, y: 360 }, nvidiaSign({ w: 400, h: 108 }));
  if (screen || screenOn) {
    s += at({ x: signX, y: 640 }, rect(-200, -150, 400, 300, { fill: '#22262e', r: 10 }) + rect(-184, -134, 368, 268, { fill: '#141a2e', sw: 4 }) +
      `<g opacity="${clamp(screenOn).toFixed(2)}">${screen}</g>`);
  } else {
    s += '';
  }
  // wainscot and floor
  s += rect(X0, floorY - 60, XW, 60, { fill: '#2c3335', stroke: 'none' }) + line(X0, floorY - 60, X0 + XW, floorY - 60, { sw: 5 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#5a4a3e', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 70; y < H + 200; y += 110) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(0,0,0,0.12)', sw: 5 });
  s += at({ x: 1020, y: floorY }, plant({ h: 440, sway: wob(t, 0.5, 2) }));
  return s;
}

// The long boardroom table seen from the front. Origin = centre of the table top's front edge. w wide, top depth d.
export function boardTable(w = 1200, { d = 90, h = 300, top = '#2f2a2a', front = '#3d3434', edge = NV_GREEN } = {}) {
  let s = path(`M${-w / 2 + 40},${-d} L${w / 2 - 40},${-d} L${w / 2},0 L${-w / 2},0 Z`, { fill: top });
  s += flat(`M${-w / 2 + 120},${-d + 16} L${w / 2 - 300},${-d + 16} L${w / 2 - 330},-14 L${-w / 2 + 100},-14 Z`, 'rgba(255,255,255,0.06)');
  s += rect(-w / 2 - 10, 0, w + 20, 26, { fill: top, r: 6 }) + rect(-w / 2 - 10, 18, w + 20, 6, { fill: edge, stroke: 'none' });
  s += rect(-w / 2 + 10, 26, w - 20, h, { fill: front });
  s += flat(`M${-w / 2 + 10},26 H${w / 2 - 10} V44 H${-w / 2 + 10} Z`, 'rgba(0,0,0,0.3)');
  return s;
}

// Paper sheets, water glass, laptop for the table top. Origin = on the table top.
export function tablePaper({ r = 0 } = {}) {
  return at({ r }, path('M-60,-8 L50,-8 L66,8 L-44,8 Z', { fill: '#fffdf6', sw: 4 }) + line(-30, -2, 30, -2, { sw: 2, op: 0.4 }));
}
export function waterGlass() {
  return path('M-16,-56 L16,-56 L12,0 L-12,0 Z', { fill: 'rgba(190,225,240,0.75)', sw: 4 }) + rect(-12, -28, 24, 26, { fill: 'rgba(140,200,230,0.6)', stroke: 'none' });
}
export function tableMic({ on = 0 } = {}) {
  return ellipse(0, 0, 40, 10, { fill: '#2a2932', sw: 4 }) + path('M0,-6 Q4,-60 -30,-96', { sw: 7 }) + ellipse(-34, -102, 14, 10, { fill: on ? C.red : '#3a3942', sw: 4 });
}

// A cardboard box of desk things: framed photo, a plant, a mug and a folded black jacket on top. Origin = bottom centre.
export function exitBox({ w = 220, h = 140 } = {}) {
  let s = rect(-w * 0.32, -h - 60, w * 0.3, 70, { fill: '#e9e2d2', sw: 5, r: 4 }) + rect(-w * 0.3 + 10, -h - 50, w * 0.3 - 20, 50, { fill: '#9fc6da', stroke: 'none' });
  s += path(`M${w * 0.12},${-h} C${w * 0.1},${-h - 80} ${w * 0.2},${-h - 110} ${w * 0.26},${-h - 70} C${w * 0.3},${-h - 120} ${w * 0.4},${-h - 90} ${w * 0.36},${-h}`, { fill: '#4f8a3a', sw: 5 });
  s += rect(-w * 0.06, -h - 40, 60, 46, { fill: NV_GREEN, sw: 5, r: 6 });
  s += path(`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 8},0 L${-w / 2 + 8},0 Z`, { fill: '#c99a62' });
  s += path(`M${-w / 2},${-h} L${-w / 2 - 30},${-h - 36} L${-w / 2 + 40},${-h - 30} Z`, { fill: '#b8864f', sw: 5 }) + path(`M${w / 2},${-h} L${w / 2 + 30},${-h - 36} L${w / 2 - 40},${-h - 30} Z`, { fill: '#b8864f', sw: 5 });
  s += rect(-w * 0.2, -h * 0.62, w * 0.4, h * 0.3, { fill: 'rgba(0,0,0,0.08)', stroke: 'none', r: 6 });
  return s;
}

// A black leather jacket hanging (on a chair back or a hook). Origin = the hook / top centre.
export function hangingJacket({ w = 170, h = 220, color = '#2a2932' } = {}) {
  let s = path(`M0,0 L${-w / 2},${30} L${-w / 2 - 10},${h} L${-w * 0.1},${h} L0,${60} L${w * 0.1},${h} L${w / 2 + 10},${h} L${w / 2},${30} Z`, { fill: color });
  s += path(`M${-w * 0.18},${12} L0,${70} L${w * 0.18},${12}`, { fill: '#3e3d48', sw: 5 });
  s += line(-w * 0.32, 90, -w * 0.34, h - 20, { stroke: 'rgba(255,255,255,0.15)', sw: 5 }) + line(w * 0.3, 70, w * 0.34, h - 40, { stroke: 'rgba(255,255,255,0.15)', sw: 5 });
  s += circle(0, -4, 8, { fill: '#8d8a86', sw: 4 });
  return s;
}

// A coat stand with optional jacket. Origin = foot centre.
export function coatStand({ jacket = true } = {}) {
  let s = line(0, 0, 0, -600, { sw: 14 }) + line(0, 0, 0, -600, { sw: 5, stroke: '#8a5a3a' });
  s += path('M-70,0 L0,-40 L70,0', { sw: 10 }) + path('M-50,-560 L0,-600 L50,-560', { sw: 8 });
  if (jacket) s += at({ x: 30, y: -560 }, hangingJacket({ w: 150, h: 230 }));
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Stock chart for a screen: a polyline of values 0..1 over w x h, drawn up to p (0..1) with a glowing head dot.
// Origin = bottom-left of the plot area. color by default green rising / red falling at the head.
export function stockLine(vals, { w = 600, h = 300, p = 1, color = null, sw = 10, grid = true, dash = null } = {}) {
  let s = '';
  if (grid) for (let i = 1; i < 4; i++) s += line(0, -h * i / 4, w, -h * i / 4, { stroke: 'rgba(255,255,255,0.1)', sw: 3 });
  const n = vals.length - 1, upto = clamp(p) * n;
  const P = [];
  for (let i = 0; i <= Math.floor(upto); i++) P.push([w * i / n, -h * vals[i]]);
  const fr = upto - Math.floor(upto);
  if (fr > 0 && Math.floor(upto) < n) { const i = Math.floor(upto); P.push([w * (i + fr) / n, -h * lerp(vals[i], vals[i + 1], fr)]); }
  if (P.length < 2) return s;
  const last = P[P.length - 1], prev = P[P.length - 2];
  const col = (color && color !== 'seg') ? color : (last[1] <= prev[1] ? '#5fd35a' : '#ff5a4f');
  if (color === 'seg') {   // each segment green when it rises, red when it falls; the head takes the last segment's colour
    for (let i = 1; i < P.length; i++) { const c = P[i][1] <= P[i - 1][1] ? '#5fd35a' : '#ff5a4f'; s += line(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], { stroke: c, sw }); }
    s += circle(last[0], last[1], sw * 2.2, { fill: col, stroke: 'none', op: 0.3 }) + circle(last[0], last[1], sw * 0.9, { fill: '#fff', stroke: 'none' });
    return s;
  }
  s += `<polyline points="${pts(P)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  s += circle(last[0], last[1], sw * 2.2, { fill: col, stroke: 'none', op: 0.3 }) + circle(last[0], last[1], sw * 0.9, { fill: '#fff', stroke: 'none' });
  return s;
}
// head point of the line at p (for arrows and markers), in the same coordinates
export function stockHead(vals, { w = 600, h = 300, p = 1 } = {}) {
  const n = vals.length - 1, upto = clamp(p) * n, i = Math.min(n - 1, Math.floor(upto)), fr = upto - i;
  return [w * (i + fr) / n, -h * lerp(vals[i], vals[Math.min(n, i + 1)], fr)];
}

// Trading floor wall: a big ticker screen (content inside), LED ticker strip, rows of desks with monitors.
// Origin-free full set. screen centre at (540, 600).
export function tradingFloor({ t = 0, floorY = 1260, content = '', tickerCol = '#5fd35a', red = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#232836', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 180) s += rect(x, -300, 6, floorY + 300, { fill: 'rgba(255,255,255,0.04)', stroke: 'none' });
  // big screen
  s += rect(70, 330, 940, 560, { fill: '#11151f', r: 14 }) + rect(90, 350, 900, 520, { fill: '#0b0f18', sw: 4 });
  if (red > 0) s += rect(90, 350, 900, 520, { fill: '#ff3b30', stroke: 'none', op: 0.12 * red });
  s += content;
  // ticker strip
  s += rect(X0, 250, XW, 56, { fill: '#0b0f18', sw: 5 });
  // ticker tiles: little up/down arrows, no lettering (the owner's "little text" lesson)
  let tx = -((t * 120) % 1280) - 200;
  for (let k = 0; k < 18; k++) { const up = (k * 7) % 3 !== 0, col = k % 8 === 0 ? tickerCol : (up ? '#5fd35a' : '#ff5a4f'), x = tx + k * 160;
    s += rect(x - 50, 262, 100, 32, { fill: '#1b2130', stroke: 'none', r: 6 }) + (up ? path(`M${x - 14},286 L${x},268 L${x + 14},286 Z`, { fill: col, stroke: 'none' }) : path(`M${x - 14},268 L${x},286 L${x + 14},268 Z`, { fill: col, stroke: 'none' })) + rect(x + 22, 274, 22, 8, { fill: col, stroke: 'none', r: 3, op: 0.7 }); }
  // desks with monitors (back row)
  s += rect(X0, floorY - 220, XW, 220, { fill: '#1b1f2b', stroke: 'none' });
  for (let i = 0; i < 7; i++) {
    const x = -60 + i * 190;
    s += rect(x - 70, floorY - 330, 140, 92, { fill: '#2a2f3d', r: 6, sw: 5 }) + rect(x - 60, floorY - 322, 120, 76, { fill: i % 2 ? '#1f3a2a' : '#3a1f22', stroke: 'none' });
    s += stockLine([0.6, 0.4, 0.5, 0.2, 0.3, 0.1].map(v => i % 2 ? 1 - v : v), { w: 110, h: 60, sw: 4, grid: false }).replace(/^/, `<g transform="translate(${x - 55} ${floorY - 254})">`) + '</g>';
    s += rect(x - 8, floorY - 238, 16, 20, { fill: '#2a2f3d', sw: 4 });
  }
  s += rect(X0, floorY - 220, XW, 30, { fill: '#3a4152', sw: 5 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#2f3546', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Newspaper, folded, front page up. Origin = centre. head = headline lines, photo = svg drawn in the photo box.
export function newspaper({ w = 520, h = 680, name = 'THE DAILY SKETCH', head = 'OFFICIALS\nSUSPECT\nSPY LINK', photo = '', paper = '#f3eee0' } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 4 }) + rect(-w / 2, -h / 2, w, h, { fill: paper, r: 4 });
  s += text(name, 0, -h / 2 + 66, { size: 54, font: 'marker', fill: INK }) + line(-w / 2 + 24, -h / 2 + 90, w / 2 - 24, -h / 2 + 90, { sw: 4 }) + line(-w / 2 + 24, -h / 2 + 100, w / 2 - 24, -h / 2 + 100, { sw: 2 });
  const nl = head.split('\n').length;
  s += textBlock(head, 0, -h / 2 + 180 + (nl - 1) * 35, { size: 66, font: 'caption', weight: 700, lh: 1.06 });
  const py = -h / 2 + 180 + (nl - 1) * 70 + 40;
  s += rect(-w / 2 + 30, py, w * 0.5, h / 2 - py - 30, { fill: '#cfc8b6', sw: 4 }) + photo;
  for (let i = 0; i < 9; i++) { const yy = py + 16 + i * 26; if (yy < h / 2 - 34) s += line(w * 0.06, yy, w / 2 - 30, yy, { sw: 5, stroke: 'rgba(28,27,34,0.35)' }); }
  return s;
}

// Folder stamped CLASSIFIED with papers; open 0..1 shows the inside page with a blank question-mark portrait. Origin = centre.
export function secretFolder({ w = 460, h = 340, open = 0, color = '#c9a46a' } = {}) {
  let s = rect(-w / 2 + 8, -h / 2 + 10, w, h, { fill: 'rgba(0,0,0,0.3)', stroke: 'none', r: 8 });
  s += rect(-w / 2, -h / 2, w, h, { fill: color, r: 8 }) + rect(-w / 2 + 20, -h / 2 - 26, 150, 34, { fill: color, r: 8, sw: 5 });
  // inner page
  s += rect(-w / 2 + 26, -h / 2 + 22, w - 52, h - 44, { fill: '#fffdf6', sw: 4 });
  s += rect(-w / 2 + 50, -h / 2 + 46, 130, 160, { fill: '#d9d3c4', sw: 4 }) + text('?', -w / 2 + 115, -h / 2 + 160, { size: 110, font: 'marker', fill: '#8d8a86' });
  for (let i = 0; i < 6; i++) s += line(-w / 2 + 210, -h / 2 + 60 + i * 34, w / 2 - 50, -h / 2 + 60 + i * 34, { sw: 6, stroke: i === 2 ? '#1c1b22' : 'rgba(28,27,34,0.3)' });
  // the cover swings up as it opens (scaled in y)
  const k = 1 - clamp(open);
  if (k > 0.4) s += at({ y: -h / 2, sy: k }, at({ y: h / 2 }, rect(-w / 2, -h / 2, w, h, { fill: tone2(color), r: 8 }) +
    rect(-w / 2 + 40, -h / 2 + 40, 150, 26, { fill: '#fffdf6', sw: 4, r: 4 }) + circle(0, h / 2 - 30, 14, { fill: C.red, sw: 4 })));
  return s;
}
const tone2 = c => c === '#c9a46a' ? '#d6b47a' : c;

// Corkboard with a few pinned papers, a simple world-map scrap and red strings to a pin. p = string drawn 0..1. Origin = centre.
export function corkboard({ w = 520, h = 380, p = 0 } = {}) {
  let s = rect(-w / 2 - 16, -h / 2 - 16, w + 32, h + 32, { fill: '#8a5a3a', r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#c79a6a', sw: 4 });
  for (let i = 0; i < 30; i++) s += circle(-w / 2 + rnd(i) * w, -h / 2 + rnd(i + 40) * h, 3, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' });
  const papers = [[-170, -90, -6], [150, -100, 5], [-150, 100, 4], [160, 90, -5]];
  papers.forEach(([x, y, r], i) => { s += at({ x, y, r }, rect(-70, -55, 140, 110, { fill: '#fffdf6', sw: 4 }) + line(-50, -20, 50, -20, { sw: 4, op: 0.3 }) + line(-50, 4, 40, 4, { sw: 4, op: 0.3 }) + line(-50, 28, 30, 28, { sw: 4, op: 0.3 })); });
  // strings from each paper to the centre pin
  const cx = 0, cy = 0;
  papers.forEach(([x, y], i) => { const k = clamp(p * 1.3 - i * 0.1); if (k > 0) s += line(x, y, lerp(x, cx, k), lerp(y, cy, k), { stroke: '#d63a2f', sw: 5 }); });
  papers.forEach(([x, y]) => { s += circle(x, y - 40, 9, { fill: C.red, sw: 3 }); });
  s += circle(cx, cy, 16, { fill: '#d63a2f', sw: 4 }) + circle(cx - 4, cy - 4, 5, { fill: '#fff', stroke: 'none', op: 0.6 });
  return s;
}

// Dark office for the officials: navy wall, blinds with light stripes, corkboard, filing cabinet. Full set.
export function intelRoom({ t = 0, floorY = 1240, p = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#2b3348', stroke: 'none' });
  // window with blinds at left, light bars on the wall
  s += rect(40, 380, 300, 420, { fill: '#cfe3ef', sw: 7 });
  for (let i = 0; i < 12; i++) s += rect(40, 390 + i * 34, 300, 18, { fill: '#9aa6b8', stroke: 'none' });
  for (let i = 0; i < 6; i++) s += flat(`M340,${420 + i * 60} L700,${560 + i * 70} L700,${582 + i * 70} L340,${436 + i * 60} Z`, '#fffbe6', 0.07);
  s += at({ x: 720, y: 560 }, corkboard({ w: 520, h: 380, p }));
  // filing cabinet
  s += at({ x: 120, y: floorY }, rect(-90, -360, 180, 360, { fill: '#7b8394', r: 4 }) + [0, 1, 2].map(i => rect(-74, -344 + i * 116, 148, 100, { fill: '#8d95a6', sw: 4, r: 3 }) + rect(-24, -300 + i * 116, 48, 12, { fill: '#c9c6c0', sw: 3, r: 4 })).join(''));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#1f2536', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Press briefing room in Beijing style: a deep-blue wall with a pale emblem-like rosette (generic, no text), a
// podium front centre is drawn by the scene. Full set.
export function briefingRoom({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#2f5f9e', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 120) s += rect(x, -300, 3, floorY + 300, { fill: 'rgba(255,255,255,0.08)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V200 Q${W / 2},330 ${X0},200 Z`, 'rgba(0,0,0,0.12)');
  // a pale globe-like rosette (generic)
  s += at({ x: 540, y: 520 }, circle(0, 0, 150, { fill: 'rgba(255,255,255,0.10)', stroke: 'rgba(255,255,255,0.25)', sw: 6 }) + ellipse(0, 0, 70, 150, { stroke: 'rgba(255,255,255,0.22)', sw: 5 }) +
    line(-150, 0, 150, 0, { stroke: 'rgba(255,255,255,0.22)', sw: 5 }) + path('M-130,-70 Q0,-40 130,-70 M-130,70 Q0,40 130,70', { stroke: 'rgba(255,255,255,0.22)', sw: 5 }));
  s += rect(X0, floorY - 40, XW, 40, { fill: '#244a7c', stroke: 'none' });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#6a3a30', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}

// Wooden podium front. Origin = bottom centre. badge = svg drawn on the front panel.
export function podium({ w = 320, h = 420, color = '#7a4a2c', badge = '', mics = 2 } = {}) {
  let s = path(`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 30},0 L${-w / 2 + 30},0 Z`, { fill: color });
  s += rect(-w / 2 - 16, -h - 30, w + 32, 34, { fill: '#5c3a26', r: 6 });
  s += rect(-w / 2 + 40, -h + 40, w - 80, h - 90, { fill: 'rgba(0,0,0,0.12)', sw: 4, r: 6 });
  s += badge ? at({ y: -h / 2 - 10 }, badge) : '';
  for (let i = 0; i < mics; i++) { const x = (i - (mics - 1) / 2) * 50; s += path(`M${x},${-h - 30} Q${x + 6},${-h - 90} ${x - 10},${-h - 130}`, { sw: 6 }) + ellipse(x - 12, -h - 138, 14, 18, { fill: '#2a2932', sw: 4 }); }
  return s;
}

// White House-style briefing backdrop: blue curtain with a pale oval and stars; generic, no seal. Full set.
export function pressBackdrop({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#1f3a6b', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 70) s += path(`M${x},-300 Q${x + 20},${floorY / 2} ${x},${floorY}`, { stroke: 'rgba(0,0,0,0.12)', sw: 18 });
  // a gold trim band with a row of stars high on the curtain (kept away from the speaker's head)
  s += rect(X0, 330, XW, 12, { fill: '#d9b25a', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += at({ x: 60 + i * 120, y: 300 }, star5(14, '#d9b25a'));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#2f3f63', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}
export function star5(r, fill) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return poly(p, { fill, stroke: 'none' }); }

// ---------------------------------------------------------------------------------------------------------
// Nvidia HQ lobby: triangle-pattern glass wall, the big sign, glass doors (open 0..1). Full set. doorX = door centre.
export function hqLobby({ t = 0, floorY = 1240, open = 0, doorX = 300 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#e9eef0', stroke: 'none' });
  // triangle glass wall
  const tw = 180, th = 156;
  for (let r = 0; r < 6; r++) for (let c = -2; c < 9; c++) {
    const x = c * tw + (r % 2 ? tw / 2 : 0), y = -60 + r * th;
    s += poly([[x, y + th], [x + tw / 2, y], [x + tw, y + th]], { fill: (r + c) % 3 ? '#cfe6f2' : '#b7dbee', stroke: '#9aa6b0', sw: 5 });
    s += poly([[x + tw / 2, y], [x + tw, y + th], [x + tw * 1.5, y]], { fill: (r + c) % 2 ? '#dbeef7' : '#c6e2f0', stroke: '#9aa6b0', sw: 5 });
  }
  s += rect(X0, 700, XW, floorY - 700, { fill: '#dfe3e6', stroke: 'none' }) + line(X0, 700, X0 + XW, 700, { sw: 6 });
  s += at({ x: 760, y: 500 }, nvidiaSign({ w: 460, h: 124 }));
  // glass doors
  const dw = 320, dh = 520, dx = doorX;
  s += rect(dx - dw / 2 - 20, floorY - dh - 20, dw + 40, dh + 20, { fill: '#5a6470', r: 4 });
  s += rect(dx - dw / 2, floorY - dh, dw, dh, { fill: '#fff7df', stroke: 'none' });
  const leaf = (sx) => { const k = 1 - open * 0.8; return at({ x: dx + sx * dw / 2, sx: k }, rect(sx < 0 ? 0 : -dw / 2, -0, dw / 2, dh, { fill: 'rgba(160,205,230,0.75)', sw: 6 }) + line(sx < 0 ? dw / 2 - 30 : -dw / 2 + 30, dh * 0.45, sx < 0 ? dw / 2 - 30 : -dw / 2 + 30, dh * 0.62, { sw: 8, stroke: '#c9c6c0' })); };
  s += at({ y: floorY - dh }, leaf(-1) + leaf(1));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b9bcc0', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -200; x < W + 200; x += 160) s += line(x, floorY, x - 120, H + 100, { stroke: 'rgba(0,0,0,0.08)', sw: 4 });
  s += at({ x: 960, y: floorY }, plant({ h: 380, sway: wob(t, 0.5, 4) }));
  return s;
}

// Open-plan office: wall with windows and the logo, rows of desks drawn by scenes. Full set.
export function openOffice({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#dfe7df', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V200 Q${W / 2},320 ${X0},200 Z`, 'rgba(0,0,0,0.06)');
  for (let i = 0; i < 3; i++) s += at({ x: 180 + i * 360, y: 520 }, bigWindow(260, 360, { sky: '#bfe3f2', view: at({ x: -130, y: 180 }, skyline(260, 140, { seed: 5 + i, tower: false })), cols: 1, frame: '#f4efe4' }));
  s += rect(X0, 250, XW, 12, { fill: NV_GREEN, stroke: 'none' });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#9aa3ad', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}

// Desk with a monitor seen from behind-ish (screen facing camera), screen content optional. Origin = desk top centre.
export function staffDesk({ w = 300, screen = '#21324a', content = '' } = {}) {
  let s = rect(-80, -170, 160, 110, { fill: '#2a2932', r: 8 }) + rect(-70, -160, 140, 90, { fill: screen, stroke: 'none' }) + content;
  s += rect(-10, -60, 20, 50, { fill: '#2a2932', sw: 4 }) + rect(-40, -14, 80, 14, { fill: '#2a2932', sw: 4, r: 4 });
  s += rect(-w / 2, 0, w, 24, { fill: '#e0d4bc', r: 4 }) + rect(-w / 2 + 10, 24, w - 20, 200, { fill: '#c9bba0' });
  return s;
}

// Laptop seen from the front, screen facing camera. Origin = base centre. content drawn in screen coords (centre 0,-120).
export function laptopFront({ w = 360, content = '', screen = '#fbf8f0' } = {}) {
  const h = w * 0.62;
  let s = rect(-w / 2, -h - 10, w, h, { fill: '#3a3942', r: 12 }) + rect(-w / 2 + 16, -h + 6, w - 32, h - 32, { fill: screen, stroke: 'none' });
  s += at({ y: -h / 2 - 10 }, content);
  s += path(`M${-w / 2 - 40},10 L${w / 2 + 40},10 L${w / 2},-10 L${-w / 2},-10 Z`, { fill: '#8d8a86' });
  return s;
}

// The staff letter on a screen: a heading and lines typing in (p 0..1). Origin = centre. Fits a w x h screen.
export function letterScreen({ w = 300, h = 180, p = 1, title = 'A Message to\nOur Company' } = {}) {
  let s = rect(-w / 2, -h / 2, w, 36, { fill: '#e9e4d8', stroke: 'none' }) + [0, 1, 2].map(i => circle(-w / 2 + 18 + i * 20, -h / 2 + 18, 6, { fill: [C.red, C.yellow, C.green][i], stroke: 'none' })).join('');
  s += at({ x: -w / 2 + 24, y: -h / 2 + 50 }, nvidiaEye(26, { outline: false }));
  s += textBlock(title, 14, -h / 2 + 86, { size: 40, font: 'caption', weight: 700, lh: 1.0 });
  const n = 4;
  for (let i = 0; i < 3; i++) { const k = clamp(p * 3 - i); if (k > 0) s += line(-w / 2 + 24, -h / 2 + 150 + i * 22, -w / 2 + 24 + (w - 48) * k * (i === 2 ? 0.6 : 1), -h / 2 + 150 + i * 22, { sw: 6, stroke: 'rgba(28,27,34,0.4)' }); }
  return s;
}

// Phone held up, screen facing camera, with a social post: avatar, a short line and hearts. Origin = centre.
export function postPhone({ w = 300, h = 540, text: str = 'Rehire\nJensen!', size = 64, hearts = 0, p = 1 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#2a2932', r: 36 }) + rect(-w / 2 + 16, -h / 2 + 40, w - 32, h - 80, { fill: '#fbf8f0', stroke: 'none', r: 10 });
  s += rect(-30, -h / 2 + 14, 60, 12, { fill: '#555', stroke: 'none', r: 6 });
  s += circle(-w / 2 + 60, -h / 2 + 96, 30, { fill: '#f2b67c', sw: 4 }) + path(`M${-w / 2 + 34},${-h / 2 + 90} Q${-w / 2 + 60},${-h / 2 + 50} ${-w / 2 + 88},${-h / 2 + 84}`, { fill: '#f0c35a', sw: 4 });
  s += rect(-w / 2 + 104, -h / 2 + 76, 110, 14, { fill: '#2a2932', stroke: 'none', r: 6 }) + rect(-w / 2 + 104, -h / 2 + 100, 70, 10, { fill: '#b9b6b0', stroke: 'none', r: 5 });
  if (p > 0) s += `<g opacity="${clamp(p * 2).toFixed(2)}">` + textBlock(str, 0, 10, { size, font: 'caption', weight: 700, lh: 1.08 }) + '</g>';
  for (let i = 0; i < hearts; i++) s += at({ x: -w / 2 + 60 + i * 64, y: h / 2 - 70 }, thumbsUp(22));
  return s;
}
// A thumbs-up "like" badge: blue circle with a raised thumb shape. Origin = centre.
export function thumbsUp(r = 22) {
  return circle(0, 0, r * 1.25, { fill: '#3a7bd5', sw: 4 }) + path(`M${-r * 0.55},${-r * 0.05} L${-r * 0.55},${r * 0.6} L${r * 0.5},${r * 0.6} L${r * 0.62},${-r * 0.05} L${r * 0.05},${-r * 0.05} L${r * 0.15},${-r * 0.7} L${-r * 0.1},${-r * 0.75} Z`, { fill: '#fbf8f0', sw: 3 });
}
export function heart(r = 20, fill = '#e8453c') {
  return path(`M0,${r * 0.9} C${-r * 1.6},${-r * 0.2} ${-r * 0.8},${-r * 1.4} 0,${-r * 0.5} C${r * 0.8},${-r * 1.4} ${r * 1.6},${-r * 0.2} 0,${r * 0.9} Z`, { fill, sw: 4 });
}

// Conference speakerphone (three-legged). Origin = centre on the table. ring 0..1 pulses rings.
export function speakerphone({ ring = 0, t = 0 } = {}) {
  let s = '';
  if (ring > 0) for (let k = 0; k < 3; k++) { const u = ((t * 1.4 + k / 3) % 1); s += ellipse(0, -10, 90 + u * 160, 26 + u * 48, { stroke: NV_GREEN, sw: 5, op: ring * (1 - u) }); }
  s += path('M-120,0 L-60,-30 L60,-30 L120,0 L60,22 L-60,22 Z', { fill: '#2a2932' }) + ellipse(0, -10, 40, 12, { fill: '#3e3d48', sw: 4 }) + circle(0, -10, 6, { fill: ring > 0 ? NV_GREEN : '#555', stroke: 'none' });
  return s;
}

// Day/night window for the empty-office shot: sun or moon crossing, sky colour from phase 0..1 (0 day, 1 night). Origin = centre.
export function dayNightWindow(w, h, phase, k) {
  const night = clamp(Math.sin(phase * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5);
  const sky = night > 0.5 ? '#1d2342' : '#bfe3f2';
  const sunX = -w / 2 + ((phase % 1) * (w + 200)) - 100, sunY = -h * 0.15 - Math.sin((phase % 1) * Math.PI) * h * 0.2;
  const orb = night > 0.5 ? circle(sunX, sunY, 34, { fill: '#f3efd8', sw: 5 }) + circle(sunX + 14, sunY - 8, 30, { fill: sky, stroke: 'none' }) : circle(sunX, sunY, 40, { fill: '#ffd84a', sw: 5 });
  return bigWindow(w, h, { sky, view: orb + at({ x: 0, y: h / 2 - 20 }, hqView(w / 2 + 20, { night: night > 0.5 ? 1 : 0 })), cols: 2, frame: '#cfd5cc' });
}

// Cobweb in a corner (chair back). Origin = corner point; grows with k 0..1.
export function cobweb(k = 1, r = 90) {
  if (k <= 0) return '';
  let s = '';
  for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; s += line(0, 0, Math.cos(a) * r * k, Math.sin(a) * r * k, { stroke: 'rgba(255,255,255,0.7)', sw: 3 }); }
  for (let j = 1; j < 4; j++) { const rr = r * k * j / 4; let d = ''; for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; d += `${i ? 'L' : 'M'}${Math.cos(a) * rr},${Math.sin(a) * rr} `; } s += path(d, { stroke: 'rgba(255,255,255,0.6)', sw: 2.5 }); }
  return s;
}
