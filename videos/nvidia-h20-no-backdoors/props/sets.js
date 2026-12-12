// Props and set pieces for "nvidia-h20-no-backdoors" (the H20 chip caught between two governments).
// Every prop returns an SVG string around the local origin named in its comment; place with at({x, y, s}, prop()).
// Animated props take a time or a 0..1 progress and never read a clock themselves.
import { C, INK, W, H, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, clipRect, lerp, rnd, clamp } from '../../../engine/core.js';

// Soft green halo for a chip of width w (draw it BEHIND characters when the chip is held in front of one).
export const chipGlow = (w, k = 1) => `<ellipse cx="0" cy="0" rx="${w * 0.62}" ry="${w * 0.48}" fill="#c8f58a" opacity="${(0.45 * k).toFixed(2)}" filter="url(#glow)"/>`;

// ---------------------------------------------------------------------------------------------------------
// The H20 accelerator module seen from above: green board, a big metal lid over the die, memory stacks,
// small parts and gold contacts. Origin = centre. glow 0..1 = soft halo. speed 0..1 = little speed lines.
export function h20({ w = 380, glow = 0, label = 'H20', board = '#2f8a4a', lid = '#c9c6c0', sub = '' } = {}) {
  const h = w * 0.66, x0 = -w / 2, y0 = -h / 2;
  let s = '';
  if (glow > 0) s += chipGlow(w, glow);
  s += rect(x0 + 10, y0 + 14, w, h, { fill: 'rgba(20,18,28,0.3)', stroke: 'none', r: 16 });
  s += rect(x0, y0, w, h, { fill: board, r: 16 });
  // traces
  for (let i = 0; i < 6; i++) {
    const y = y0 + h * (0.14 + i * 0.145);
    s += path(`M${x0 + 18},${y} h${w * 0.08} l${w * 0.04},${h * 0.05}`, { stroke: 'rgba(255,255,255,0.22)', sw: 3 });
    s += path(`M${-x0 - 18},${y} h${-w * 0.08} l${-w * 0.04},${-h * 0.05}`, { stroke: 'rgba(255,255,255,0.22)', sw: 3 });
  }
  // gold contacts along the bottom edge
  for (let i = 0; i < 14; i++) s += rect(x0 + w * 0.12 + i * w * 0.054, -y0 - 18, w * 0.034, 14, { fill: '#d9b25a', sw: 2.5 });
  // memory stacks either side of the lid
  for (const sx of [-1, 1]) for (const k of [-1, 1]) s += rect(sx * w * 0.3 - w * 0.055, k * h * 0.17 - h * 0.12, w * 0.11, h * 0.24, { fill: '#3a3942', r: 5, sw: 4 });
  // small capacitors
  for (let i = 0; i < 8; i++) s += rect(x0 + w * 0.2 + i * w * 0.075, y0 + 12, 10, 16, { fill: '#c58a3a', sw: 2.5 });
  // the lid
  s += rect(-w * 0.2, -h * 0.3, w * 0.4, h * 0.6, { fill: lid, r: 10 });
  s += rect(-w * 0.2 + 8, -h * 0.3 + 8, w * 0.4 - 16, h * 0.6 - 16, { stroke: 'rgba(255,255,255,0.55)', sw: 4, r: 6 });
  s += flat(`M${-w * 0.18},${-h * 0.28} L${-w * 0.05},${-h * 0.28} L${-w * 0.16},${h * 0.28} L${-w * 0.19},${h * 0.28} Z`, '#fff', 0.35);
  if (label) s += text(label, 0, w * 0.06, { size: w * 0.16, font: 'marker', fill: INK });
  if (sub) s += text(sub, 0, h * 0.46 + w * 0.13, { size: w * 0.1, font: 'print', fill: '#fff', outline: INK, ow: 7 });
  s += circle(x0 + 22, y0 + 22, 7, { fill: '#fbf8f0', stroke: 'none' });
  return s;
}

// Small table flag on a stand. Origin = base. kind 'us' or 'cn'. t = time for a gentle ripple.
export function deskFlag({ kind = 'us', t = 0, pole = 300, w = 170, h = 110 } = {}) {
  const P = -pole + 8, s1 = Math.sin(t * 3.2), a = s1 * 4;
  const d = `M0,${P} C${w * 0.33},${P - 8 * s1} ${w * 0.66},${P + 8 * s1} ${w},${P + a} L${w},${P + h + a} C${w * 0.66},${P + h + 8 * s1} ${w * 0.33},${P + h - 8 * s1} 0,${P + h} Z`;
  const [defs, id] = clipRect(-2, P - 30, w + 4, h + 60);
  let cloth = '';
  if (kind === 'us') {
    cloth += rect(-2, P - 30, w + 4, h + 60, { fill: '#f4ecd8', stroke: 'none' });
    for (let i = 0; i < 7; i++) cloth += rect(-2, P - 30 + 30 + i * (h / 6.5) - 4, w + 4, h / 13, { fill: C.red, stroke: 'none' });
    cloth += rect(-2, P - 30, w * 0.45, 30 + h * 0.55, { fill: C.blueDark, stroke: 'none' });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cloth += circle(10 + c * w * 0.1, P + 10 + r * h * 0.15, 3.4, { fill: '#fbf8f0', stroke: 'none' });
  } else {
    cloth += rect(-2, P - 30, w + 4, h + 60, { fill: '#d63a2f', stroke: 'none' });
    const star = (cx, cy, r) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return poly(pts, { fill: C.yellow, stroke: 'none' }); };
    cloth += star(w * 0.2, P + h * 0.3, h * 0.17);
    for (const [k, dx, dy] of [[0, 0.36, 0.12], [1, 0.43, 0.26], [2, 0.43, 0.44], [3, 0.36, 0.58]]) cloth += star(w * dx, P + h * dy, h * 0.06);
  }
  const [defs2, id2] = [`<clipPath id="fl${id}"><path d="${d}"/></clipPath>`, 'fl' + id];
  let s = defs + defs2;
  s += line(0, 0, 0, -pole, { sw: 12 }) + line(0, 0, 0, -pole, { sw: 5, stroke: '#d8c7a6' });
  s += `<g clip-path="url(#${id2})">${cloth}</g>` + path(d, { sw: 5 });
  s += circle(0, -pole - 6, 10, { fill: C.yellow, sw: 5 });
  s += path('M-46,0 Q0,-30 46,0 Z', { fill: '#3a3942', sw: 5 });
  return s;
}

// A domed government building (generic, our own drawing) for a window view. Origin = bottom centre.
export function domeBuilding({ w = 520, col = '#efe9dc', shade = '#cfc6b4' } = {}) {
  const s1 = w / 520;
  let s = '';
  // wings
  s += rect(-w / 2, -120 * s1, w, 120 * s1, { fill: col, sw: 5 });
  for (let i = 0; i < 12; i++) s += rect(-w / 2 + 18 + i * (w - 36) / 12, -100 * s1, (w - 36) / 12 - 14, 70 * s1, { fill: shade, stroke: 'none' });
  // centre block + columns
  s += rect(-w * 0.2, -190 * s1, w * 0.4, 190 * s1, { fill: col, sw: 5 });
  for (let i = 0; i < 6; i++) s += rect(-w * 0.17 + i * w * 0.068, -170 * s1, 10 * s1, 150 * s1, { fill: '#fbf8f0', sw: 3 });
  s += poly([[-w * 0.22, -190 * s1], [w * 0.22, -190 * s1], [0, -232 * s1]], { fill: col, sw: 5 });
  // drum + dome + lantern
  s += rect(-w * 0.14, -300 * s1, w * 0.28, 70 * s1, { fill: col, sw: 5 });
  for (let i = 0; i < 7; i++) s += line(-w * 0.12 + i * w * 0.04, -292 * s1, -w * 0.12 + i * w * 0.04, -240 * s1, { sw: 3, op: 0.5 });
  s += path(`M${-w * 0.15},${-300 * s1} C${-w * 0.15},${-420 * s1} ${w * 0.15},${-420 * s1} ${w * 0.15},${-300 * s1} Z`, { fill: col, sw: 5 });
  s += path(`M${-w * 0.07},${-305 * s1} C${-w * 0.07},${-380 * s1} ${w * 0.02},${-395 * s1} ${w * 0.03},${-398 * s1}`, { stroke: shade, sw: 6 });
  s += rect(-12 * s1, -440 * s1, 24 * s1, 34 * s1, { fill: col, sw: 4 }) + line(0, -440 * s1, 0, -470 * s1, { sw: 4 });
  return s;
}

// Wooden crate stencilled with a label. Origin = bottom centre.
export function crate({ w = 200, h = 150, label = 'H20', color = '#c99a62', sub = '' } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: color, r: 4 });
  s += rect(-w / 2, -h, w, 22, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' }) + rect(-w / 2, -22, w, 22, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' });
  s += line(-w / 2, -h + 22, w / 2, -h + 22, { sw: 4 }) + line(-w / 2, -22, w / 2, -22, { sw: 4 });
  s += line(-w / 2 + 12, -h + 26, w / 2 - 12, -26, { sw: 4, op: 0.35 });
  if (label) s += text(label, 0, -h / 2 + w * 0.06, { size: w * 0.2, font: 'marker', fill: '#3a2a1a', op: 0.85 });
  if (sub) s += text(sub, 0, -h / 2 + w * 0.17, { size: w * 0.09, font: 'print', fill: '#3a2a1a', op: 0.8 });
  return s;
}

// Steel warehouse shelving, two bays. Origin = bottom-left; levels = shelf heights from the floor.
export function shelving({ w = 900, h = 760, levels = [0, 260, 520], post = '#e07a2e', beam = '#3d6f9e' } = {}) {
  let s = '';
  for (const x of [0, w / 2, w]) s += rect(x - 14, -h, 28, h, { fill: post, sw: 5 });
  for (const lv of levels.slice(1)) s += rect(-14, -lv - 22, w + 28, 26, { fill: beam, sw: 5 });
  s += rect(-14, -h, w + 28, 20, { fill: beam, sw: 5 });
  return s;
}

// Official letter with a crest, a title and a big red stamp (stampK 0..1 drives the stamp in).
// Origin = centre.
export function officialLetter({ w = 420, h = 540, head = 'U.S. DEPT. OF COMMERCE', title = 'LICENCE\nREQUIRED', stampWord = '', stampK = 0, date = '', seal = C.blueDark, rot = 0 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(20,18,28,0.25)', stroke: 'none', r: 6 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 });
  s += circle(0, -h / 2 + 70, 38, { fill: seal, sw: 5 }) + circle(0, -h / 2 + 70, 24, { stroke: '#f4ecd8', sw: 3 }) + circle(0, -h / 2 + 70, 8, { fill: '#f4ecd8', stroke: 'none' });
  s += text(head, 0, -h / 2 + 140, { size: w * 0.062, font: 'print', fill: C.grey5 });
  s += line(-w / 2 + 30, -h / 2 + 160, w / 2 - 30, -h / 2 + 160, { sw: 3, op: 0.5 });
  if (date) s += text(date, w / 2 - 30, -h / 2 + 196, { size: w * 0.06, font: 'print', fill: C.grey5, anchor: 'end' });
  s += textBlock(title, 0, -h / 2 + 270, { size: w * 0.12, font: 'print', fill: INK, lh: 1.0 });
  let y = -h / 2 + 360;
  for (let i = 0; i < 4; i++, y += 34) s += path(`M${-w / 2 + 34},${y} q14,-8 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 ${i % 2 ? '' : 't28,0 t28,0 t28,0'}`, { sw: 4, op: 0.4 });
  s += path(`M${w / 2 - 150},${h / 2 - 50} q20,-30 34,0 t30,-6 t30,4`, { sw: 4, op: 0.7 });
  if (stampWord && stampK > 0) {
    const k = stampK, sc = lerp(2.2, 1, clamp(k)), op = clamp(k * 2);
    const sw = stampWord.length * 54 + 60;
    s += at({ x: 0, y: h * 0.12, s: sc, r: -12, op }, rect(-sw / 2, -60, sw, 120, { r: 14, stroke: C.red, sw: 11 }) + text(stampWord, 0, 30, { size: 86, font: 'marker', fill: C.red }));
  }
  return at({ r: rot }, s);
}

// Big speed dial with a red limit mark. Origin = centre. v 0..1 = needle, limit 0..1 = red line.
export function speedDial({ r = 200, v = 0.5, limit = 0.45, face = '#fbf8f0', label = '', limitLabel = 'LIMIT' } = {}) {
  const ang = k => Math.PI * (1 - k);         // 0 = left, 1 = right (upper half)
  let s = path(`M${-r},0 A${r},${r} 0 0 1 ${r},0 Z`, { fill: face });
  // ticks
  for (let i = 0; i <= 10; i++) { const a = ang(i / 10), r0 = r * (i % 5 ? 0.86 : 0.78); s += line(Math.cos(a) * r0, -Math.sin(a) * r0, Math.cos(a) * r * 0.95, -Math.sin(a) * r * 0.95, { sw: i % 5 ? 4 : 6 }); }
  // forbidden zone past the limit
  const aL = ang(limit);
  s += path(`M${Math.cos(aL) * r * 0.96},${-Math.sin(aL) * r * 0.96} A${r * 0.96},${r * 0.96} 0 0 1 ${r * 0.96},0 L${r * 0.7},0 A${r * 0.7},${r * 0.7} 0 0 0 ${Math.cos(aL) * r * 0.7},${-Math.sin(aL) * r * 0.7} Z`, { fill: 'rgba(217,72,59,0.35)', stroke: 'none' });
  s += line(Math.cos(aL) * r * 0.55, -Math.sin(aL) * r * 0.55, Math.cos(aL) * r * 1.08, -Math.sin(aL) * r * 1.08, { stroke: C.red, sw: 10 });
  if (limitLabel) s += text(limitLabel, Math.cos(aL) * r * 1.3, -Math.sin(aL) * r * 1.22, { size: r * 0.2, font: 'marker', fill: C.red, outline: '#fff', ow: 8 });
  const a = ang(clamp(v, -0.05, 1.05));
  s += path(`M${Math.cos(a + 1.57) * 12},${-Math.sin(a + 1.57) * 12} L${Math.cos(a) * r * 0.82},${-Math.sin(a) * r * 0.82} L${Math.cos(a - 1.57) * 12},${-Math.sin(a - 1.57) * 12} Z`, { fill: C.red, sw: 5 });
  s += circle(0, 0, 22, { fill: C.grey5, sw: 5 });
  s += rect(-r - 16, -4, 2 * r + 32, 30, { fill: '#5b5a60', r: 8, sw: 5 });
  if (label) s += text(label, -r * 0.5, -r * 0.18, { size: r * 0.16, font: 'print', fill: C.grey5 });
  return s;
}

// Road barrier gate with a striped boom. Origin = the post base; the boom points right. up 0..1 lifts it.
export function boomGate({ len = 620, up = 0, color = C.red } = {}) {
  const a = -80 * clamp(up);
  let boom = rect(0, -16, len, 32, { fill: '#fbf8f0', r: 14 });
  for (let x = 40; x < len - 20; x += 100) boom += rect(x, -16, 50, 32, { fill: color, stroke: 'none' });
  boom += rect(0, -16, len, 32, { r: 14 });
  let s = rect(-40, -230, 80, 230, { fill: C.grey4, r: 8 }) + rect(-52, -20, 104, 26, { fill: C.grey5, r: 6 });
  s += at({ x: 0, y: -190, r: a }, boom) + circle(0, -190, 22, { fill: C.grey2, sw: 6 });
  s += circle(0, -120, 20, { fill: up > 0.5 ? C.green : C.red, sw: 5 });
  return s;
}

// A big red "kill switch" box. Origin = bottom centre. on 0..1 = lever position (1 = up / on).
export function killSwitch({ on = 1, label = 'OFF' } = {}) {
  let s = rect(-110, -260, 220, 260, { fill: '#f0c93a', r: 14 });
  for (let i = 0; i < 5; i++) s += path(`M${-96 + i * 40},-14 l26,-40`, { stroke: INK, sw: 7, op: 0.85 });
  s += rect(-80, -230, 160, 150, { fill: C.grey5, r: 10 });
  const a = lerp(60, -60, clamp(on));
  s += at({ x: 0, y: -150, r: a }, rect(-12, -110, 24, 110, { fill: C.grey2, r: 8 }) + circle(0, -112, 28, { fill: C.red, sw: 6 }) + circle(-8, -120, 8, { fill: 'rgba(255,255,255,0.6)', stroke: 'none' }));
  s += circle(0, -150, 22, { fill: C.grey3, sw: 5 });
  if (label) s += text(label, 0, -170 - 0, { size: 0, font: 'marker', fill: INK, op: 0 });
  return s;
}

// Map pin. Origin = the point at the bottom.
export function mapPin({ r = 46, color = C.red } = {}) {
  return ellipse(0, 2, r * 0.6, r * 0.18, { fill: C.shadow, stroke: 'none' }) + path(`M0,0 C${-r * 0.35},${-r * 0.8} ${-r},${-r * 1.2} ${-r},${-r * 1.9} A${r},${r} 0 1 1 ${r},${-r * 1.9} C${r},${-r * 1.2} ${r * 0.35},${-r * 0.8} 0,0 Z`, { fill: color }) +
    circle(0, -r * 1.9, r * 0.38, { fill: '#fbf8f0', sw: 5 });
}

// Magnifying glass. Origin = lens centre; the handle goes down-right.
export function magnifier({ r = 120, lens = '' } = {}) {
  const [defs, id] = clipRect(-r, -r, 2 * r, 2 * r, r);
  return defs + at({ r: 40 }, rect(r - 6, -22, r * 1.25, 44, { fill: C.woodDark, r: 18 })) +
    at({ clip: id }, circle(0, 0, r, { fill: 'rgba(220,240,250,0.35)', stroke: 'none' }) + lens) +
    circle(0, 0, r, { stroke: C.grey4, sw: 22 }) + circle(0, 0, r, { sw: 6 }) + circle(0, 0, r + 11, { sw: 5 }) +
    path(`M${-r * 0.55},${-r * 0.3} A${r * 0.62},${r * 0.62} 0 0 1 ${-r * 0.15},${-r * 0.6}`, { stroke: '#fff', sw: 9, op: 0.8 });
}

// Browser window showing a blog post. Origin = centre. title shown typed (pass the visible substring).
export function blogWindow({ w = 860, h = 620, title = '', by = '', body = 0 } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { fill: 'rgba(20,18,28,0.3)', stroke: 'none', r: 22 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 22 });
  s += path(`M${-w / 2},${-h / 2 + 70} V${-h / 2 + 22} Q${-w / 2},${-h / 2} ${-w / 2 + 22},${-h / 2} H${w / 2 - 22} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 22} V${-h / 2 + 70} Z`, { fill: C.grey2 });
  for (const [i, c] of [[0, C.red], [1, C.yellow], [2, C.green]]) s += circle(-w / 2 + 40 + i * 40, -h / 2 + 35, 12, { fill: c, sw: 4 });
  s += rect(-w / 2 + 170, -h / 2 + 16, w - 210, 38, { fill: '#fbf8f0', r: 19, sw: 4 });
  s += text('blog', -w / 2 + 200, -h / 2 + 46, { size: 30, font: 'print', fill: C.grey4, anchor: 'start' });
  // green brand stripe (our own, no logo)
  s += rect(-w / 2 + 40, -h / 2 + 100, 120, 16, { fill: C.green, stroke: 'none', r: 8 });
  s += textBlock(title, 0, -h / 2 + 250, { size: w * 0.085, font: 'marker', fill: INK, lh: 1.12 });
  if (by) s += text(by, -w / 2 + 40, h / 2 - 170, { size: 30, font: 'print', fill: C.grey4, anchor: 'start' });
  let y = h / 2 - 120;
  for (let i = 0; i < 3; i++, y += 34) { const len = (w - 80) * clamp(body * 3 - i); if (len > 4) s += line(-w / 2 + 40, y, -w / 2 + 40 + len, y, { sw: 8, stroke: C.grey2 }); }
  return s;
}

// Laptop seen from the front, screen facing the viewer. Origin = bottom centre of the base.
export function laptop({ w = 420, screen = '#21324a', content = '' } = {}) {
  const sh = w * 0.62;
  let s = path(`M${-w / 2 - 30},0 L${w / 2 + 30},0 L${w / 2},-24 L${-w / 2},-24 Z`, { fill: C.grey2 });
  s += rect(-w / 2, -24 - sh, w, sh, { fill: C.grey4, r: 14 }) + rect(-w / 2 + 18, -24 - sh + 18, w - 36, sh - 36, { fill: screen, sw: 4, r: 4 });
  s += at({ x: 0, y: -24 - sh / 2 }, content);
  return s;
}

// Conveyor belt section. Origin = top-left of the belt. t moves the rollers.
export function conveyor({ w = 900, t = 0, speed = 1 } = {}) {
  let s = rect(0, 0, w, 36, { fill: '#3a3942', r: 18 });
  const off = ((t * speed * 120) % 60 + 60) % 60;
  for (let x = off; x < w - 10; x += 60) s += line(x, 6, x + 18, 6, { stroke: '#77767e', sw: 4 });
  for (let x = 30; x < w; x += 110) s += circle(x, 18, 12, { fill: C.grey3, sw: 4 });
  s += rect(30, 36, 30, 200, { fill: C.grey4, sw: 5 }) + rect(w - 60, 36, 30, 200, { fill: C.grey4, sw: 5 });
  return s;
}

// Rope for a tug of war, sagging between (x1,y1) and (x2,y2) in the caller's coordinates.
export function rope(x1, y1, x2, y2, { sag = 30 } = {}) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag;
  return path(`M${x1},${y1} Q${mx},${my} ${x2},${y2}`, { stroke: INK, sw: 22 }) + path(`M${x1},${y1} Q${mx},${my} ${x2},${y2}`, { stroke: '#c9a46a', sw: 13 }) +
    path(`M${x1},${y1} Q${mx},${my} ${x2},${y2}`, { stroke: '#8a6a3a', sw: 13, dash: '6 16' });
}
