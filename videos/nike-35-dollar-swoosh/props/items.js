// Props for "nike-35-dollar-swoosh". Each returns an SVG string around the local origin named in its comment.
// The Swoosh has the real mark's silhouette everywhere (owner, 2026-12-12: "make the nike logo look like the real
// thing and put it on the shoes too"): Carolyn's 1971 drawings are pencil sketches of that shape (swooshSketch);
// once it is Nike's logo it is the finished, filled mark (swoosh) on shoes, shirts, banners and the ring.
import { C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, lerp, clamp, rnd, clipPathD } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';

export const PENCIL = '#4a4a55';
export const GRAPHITE = '#6f6e78';

// The Swoosh, redrawn by hand to the real mark's silhouette: a pointed hook at the left, a full rounded belly at the
// bottom left, a long straight blade tapering to a sharp tip at the upper right. About 400 x 140 (2.86 : 1) at s = 1,
// centre at the origin.
export const SWOOSH = 'M200,-70 L-92.6,54.6 C-116.9,64.9 -137.3,70 -153.8,70 C-172.5,70 -186,63.5 -194.4,50.4 ' +
  'C-199.7,42 -201.2,31.3 -199,18.4 C-196.8,5.4 -191,-8.3 -181.8,-22.9 C-174,-34.7 -161.3,-50.3 -143.5,-69.5 ' +
  'Q-153,-58 -156.6,-38.7 C-161.3,-18.8 -157.1,-4.2 -144,5.1 C-137.8,9.5 -129.2,11.7 -118.3,11.7 ' +
  'C-109.6,11.7 -99.8,10.3 -88.9,7.5 Z';
export const TICK = SWOOSH;

// The finished Swoosh: filled with col, INK outline. flip = mirrored (on a shoe whose toe points right the hook sits
// at the toe and the blade sweeps back to the heel, as on the real shoes). Origin = centre.
export function swoosh({ col = INK, sw = 6, flip = false, line: ln = INK } = {}) {
  return at({ sx: flip ? -1 : 1 }, path(SWOOSH, { fill: col, stroke: ln, sw }));
}

// Pencil sketch of the tick. p = how much is drawn (0..1); hatch = graphite shading inside; col = line colour.
// Origin = centre.
export function swooshSketch({ p = 1, hatch = 1, col = PENCIL, sw = 7, fill = 'none', wobble = 0 } = {}) {
  let s = '';
  if (fill !== 'none') s += flat(TICK, fill, clamp(p * 1.4 - 0.4));
  if (hatch > 0 && p > 0.6) {
    const [defs, id] = clipPathD(TICK);
    let h = '';
    for (let x = -220; x < 220; x += 18) h += line(x, 90, x + 70, -90, { stroke: GRAPHITE, sw: 3 });
    s += defs + `<g clip-path="url(#${id})" opacity="${(clamp((p - 0.6) / 0.4) * 0.55 * hatch).toFixed(3)}">${h}</g>`;
  }
  // main outline drawn on with a dash, plus a second, slightly offset sketch pass
  const dash = (k) => `pathLength="1" stroke-dasharray="${k.toFixed(3)} 1.2"`;
  s += `<path d="${TICK}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${dash(p)}/>`;
  s += `<g transform="translate(${3 + wobble} ${-3})"><path d="${TICK}" fill="none" stroke="${col}" stroke-width="${sw * 0.45}" stroke-linecap="round" stroke-linejoin="round" opacity="0.55" ${dash(clamp(p * 1.15 - 0.15))}/></g>`;
  return s;
}

// A loose sheet of drawing paper with one sketch on it. kind: 'tick' | 'stripes' | 'star' | 'wing' | 'circle' | 'bolt'.
// Origin = centre. p = drawing progress of the sketch. cross = red cross-out (0..1).
export function sketchSheet({ w = 300, h = 220, kind = 'tick', p = 1, cross = 0, paperCol = '#fffdf6', rot = 0, tape = false } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: paperCol, sw: 5, r: 3 });
  s += flat(`M${w / 2 - 34},${h / 2} L${w / 2},${h / 2 - 34} L${w / 2},${h / 2} Z`, 'rgba(0,0,0,0.12)');
  const k = Math.min(w / 460, h / 260);
  let d = '';
  if (kind === 'tick') d = at({ s: k * 0.95 }, swooshSketch({ p, sw: 9 }));
  else if (kind === 'stripes') d = at({ s: k }, [-60, 0, 60].map((y, i) => `<path d="M-170,${y + 30} L160,${y - 30}" stroke="${PENCIL}" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="${clamp(p * 3 - i).toFixed(3)} 1.2" fill="none"/>`).join(''));
  else if (kind === 'star') d = at({ s: k }, `<path d="M0,-100 L28,-30 L100,-28 L44,16 L64,90 L0,48 L-64,90 L-44,16 L-100,-28 L-28,-30 Z" fill="none" stroke="${PENCIL}" stroke-width="9" stroke-linejoin="round" pathLength="1" stroke-dasharray="${p.toFixed(3)} 1.2"/>`);
  else if (kind === 'wing') d = at({ s: k }, `<path d="M-160,60 C-80,-90 80,-110 170,-60 C90,-50 40,-20 20,10 C80,0 120,10 140,20 C40,40 -60,50 -160,60 Z" fill="none" stroke="${PENCIL}" stroke-width="9" stroke-linejoin="round" pathLength="1" stroke-dasharray="${p.toFixed(3)} 1.2"/>`);
  else if (kind === 'circle') d = at({ s: k }, `<path d="M0,-90 A90,90 0 1 1 -1,-90 M-50,10 L50,10" fill="none" stroke="${PENCIL}" stroke-width="9" pathLength="1" stroke-dasharray="${p.toFixed(3)} 1.2"/>`);
  else if (kind === 'bolt') d = at({ s: k }, `<path d="M30,-110 L-60,10 L0,10 L-30,110 L70,-20 L10,-20 Z" fill="none" stroke="${PENCIL}" stroke-width="9" stroke-linejoin="round" pathLength="1" stroke-dasharray="${p.toFixed(3)} 1.2"/>`);
  s += d;
  if (cross > 0) {
    const c = clamp(cross * 2), c2 = clamp(cross * 2 - 1);
    s += `<path d="M${-w * 0.36},${-h * 0.32} L${w * 0.36},${h * 0.32}" stroke="${C.red}" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="${c.toFixed(3)} 1.2"/>`;
    if (c2 > 0) s += `<path d="M${w * 0.36},${-h * 0.32} L${-w * 0.36},${h * 0.32}" stroke="${C.red}" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="${c2.toFixed(3)} 1.2"/>`;
  }
  if (tape) s += at({ y: -h / 2, r: -4 }, rect(-40, -14, 80, 28, { fill: 'rgba(246,230,170,0.85)', stroke: 'none' }));
  return at({ r: rot }, s);
}

// Pencil (yellow, hexagonal look). Origin = the graphite tip; it points down-left at r = 0 along +x.
export function pencil({ len = 260 } = {}) {
  return at({}, path(`M0,0 L34,-12 L34,12 Z`, { fill: '#e9c9a0', sw: 5 }) + path('M0,0 L12,-4 L12,4 Z', { fill: INK, stroke: 'none' }) +
    rect(34, -14, len - 70, 28, { fill: C.yellow, sw: 5 }) + line(40, -4, len - 40, -4, { stroke: '#d9a92a', sw: 4 }) +
    rect(len - 36, -15, 18, 30, { fill: '#c8c2b4', sw: 5 }) + rect(len - 18, -14, 26, 28, { fill: C.pink, sw: 5, r: 8 }));
}

// Drafting table seen from the front-left: a tilted board on a wooden stand, with a clamp lamp. Origin = floor centre.
// top = svg drawn on the board surface (board-local: origin at board centre, 560 x 380, before the tilt).
export function draftingTable({ top = '', lampOn = 1, t = 0 } = {}) {
  let s = '';
  // legs and crossbar
  s += path('M-230,0 L-180,-470 M230,0 L180,-470 M-200,-180 L200,-180', { sw: 14, stroke: C.woodDark });
  s += path('M-230,0 L-180,-470 M230,0 L180,-470 M-200,-180 L200,-180', { sw: 6, stroke: INK, op: 0.35 });
  s += rect(-250, -12, 80, 18, { fill: C.woodDark, r: 6, sw: 5 }) + rect(170, -12, 80, 18, { fill: C.woodDark, r: 6, sw: 5 });
  // the board (a trapezoid to suggest the tilt)
  s += path('M-310,-470 L310,-470 L280,-820 L-280,-820 Z', { fill: '#d9c39a' });
  s += path('M-292,-484 L292,-484 L266,-806 L-266,-806 Z', { fill: '#f4ecd8', sw: 5 });
  s += rect(-320, -476, 640, 22, { fill: '#a07850', r: 6 });                      // pencil ledge
  s += at({ x: 0, y: -645, sy: 0.88 }, top);
  // parallel rule
  s += rect(-300, -560, 600, 14, { fill: '#7a8aa0', sw: 4, r: 4 });
  // clamp lamp on the right
  s += path('M300,-480 L330,-900 L190,-1010', { sw: 10, stroke: C.grey5 }) + circle(330, -900, 12, { fill: C.grey4, sw: 5 });
  s += at({ x: 190, y: -1010, r: -30 }, path('M-70,0 L70,0 L44,-80 L-44,-80 Z', { fill: '#2f6b47' }) + ellipse(0, 0, 70, 14, { fill: lampOn ? '#fff4c8' : C.grey3, sw: 5 }));
  if (lampOn) s += flat('M140,-990 L270,-1010 L330,-560 L-120,-560 Z', '#fff2b0', 0.16 * lampOn);
  return s;
}

// A running shoe of the early 1970s seen from the side, toe to the right. Origin = middle of the sole bottom.
// side = svg drawn on the side panel (origin at the panel centre, about 300 x 120). col = upper colour.
export function runningShoe({ w = 520, col = '#fbf8f0', trim = C.red, sole = '#e9dfc8', side = '' } = {}) {
  const k = w / 520;
  let s = '';
  s += at({ s: k }, path('M-250,0 L250,0 C280,0 282,-40 258,-48 L-244,-48 C-268,-44 -270,0 -250,0 Z', { fill: sole }) +
    path('M-240,-24 L250,-24', { stroke: tone(sole, -0.25), sw: 4 }) +
    path('M-244,-48 C-262,-120 -238,-190 -190,-210 C-160,-222 -120,-216 -100,-196 C-40,-170 40,-150 120,-130 C200,-112 256,-90 258,-48 Z', { fill: col }) +
    path('M-190,-210 C-176,-180 -170,-120 -176,-48', { stroke: tone(col, -0.2), sw: 5 }) +
    path('M-100,-196 C-60,-200 -20,-180 10,-160', { stroke: INK, sw: 6 }) +
    // laces
    [0, 1, 2, 3].map(i => line(-80 + i * 34, -192 + i * 12, -64 + i * 34, -172 + i * 12, { sw: 6 })).join('') +
    // toe cap and heel tab in the trim colour
    path('M150,-122 C210,-104 256,-86 258,-48 L170,-48 C176,-80 170,-104 150,-122 Z', { fill: trim, sw: 5 }) +
    path('M-244,-48 C-262,-120 -238,-190 -200,-206 L-200,-48 Z', { fill: trim, sw: 5 }) +
    at({ x: 10, y: -96 }, side));
  return s;
}

// Shoe box (front face + top), lid in a colour. Origin = bottom centre. mark = svg on the lid side (origin at its centre).
export function shoeBox({ w = 260, h = 110, d = 50, col = '#e8893a', lid = '#fbf8f0', mark = '' } = {}) {
  let s = path(`M${-w / 2},${-h} L${-w / 2 + d * 0.6},${-h - d * 0.5} L${w / 2 + d * 0.6},${-h - d * 0.5} L${w / 2},${-h} Z`, { fill: tone(col, 0.25), sw: 5 });
  s += path(`M${w / 2},0 L${w / 2 + d * 0.6},${-d * 0.5} L${w / 2 + d * 0.6},${-h - d * 0.5} L${w / 2},${-h} Z`, { fill: tone(col, -0.25), sw: 5 });
  s += rect(-w / 2, -h, w, h, { fill: col, sw: 5 });
  s += rect(-w / 2, -h, w, h * 0.38, { fill: lid, sw: 5 });
  s += at({ x: 0, y: -h * 0.6 }, mark);
  return s;
}

// a dashed empty "logo goes here" spot with a question mark. Origin = centre.
export const blankSpot = (w = 120, h = 56, q = 1) => rect(-w / 2, -h / 2, w, h, { stroke: INK, sw: 4, dash: '10 8', r: 8, fill: 'rgba(255,255,255,0.5)' }) + (q ? text('?', 0, h * 0.3, { size: h * 0.9, font: 'marker', fill: C.red, op: q }) : '');

// Invoice on lined paper. Origin = centre. total = shown text; p = how much of the writing is visible (0..1).
export function invoice({ w = 520, h = 640, p = 1, rows = [['LOGO DESIGN', ''], ['17.5 HRS × $2', '']], total = '$35.00', paid = 0 } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 });
  for (let y = -h / 2 + 170; y < h / 2 - 30; y += 52) s += line(-w / 2 + 20, y, w / 2 - 20, y, { stroke: '#9fc3e0', sw: 3 });
  s += line(-w / 2 + 70, -h / 2 + 10, -w / 2 + 70, h / 2 - 10, { stroke: '#e8a0a0', sw: 3 });
  const vis = (i) => clamp(p * 4 - i);
  s += text('INVOICE', 0, -h / 2 + 100, { size: 76, font: 'print', op: vis(0) });
  rows.forEach(([a, b], i) => { s += text(a, -w / 2 + 92, -h / 2 + 210 + i * 104, { size: 64, font: 'hand', weight: 700, anchor: 'start', fill: '#2a3a8a', op: vis(1 + i * 0.6) }); });
  s += line(-w / 2 + 92, h / 2 - 180, w / 2 - 40, h / 2 - 180, { sw: 5, op: vis(2.4) });
  s += text('TOTAL', -w / 2 + 92, h / 2 - 104, { size: 48, font: 'print', anchor: 'start', op: vis(2.6) });
  s += text(total, w / 2 - 30, h / 2 - 98, { size: 80, font: 'marker', anchor: 'end', fill: C.red, op: vis(3) });
  return s;
}

// Ring box, open, with a gold ring standing in it. Origin = bottom centre of the box. shine = sparkle phase.
export function ringBox({ w = 260, open = 1, shine = 0, ring = true } = {}) {
  const k = w / 260;
  let s = '';
  // lid (hinged at the back, rotates up)
  const lidH = 120 * open;
  s += path(`M-120,-150 L120,-150 L112,${-150 - lidH} L-112,${-150 - lidH} Z`, { fill: '#7a1f35' });
  if (open > 0.3) s += path(`M-104,-156 L104,-156 L98,${-150 - lidH + 12} L-98,${-150 - lidH + 12} Z`, { fill: '#f0e6d2', sw: 4 });
  // base
  s += path('M-130,0 L130,0 L130,-150 L-130,-150 Z', { fill: '#8e2640' }) + rect(-130, -150, 260, 22, { fill: '#a73752', sw: 5 });
  s += flat('M60,-128 L130,-128 L130,0 L60,0 Z', 'rgba(0,0,0,0.15)');
  // velvet cushion with a slot
  s += ellipse(0, -150, 110, 22, { fill: '#3a1a2a', sw: 5 }) + line(-60, -150, 60, -150, { sw: 4, op: 0.6 });
  if (ring) s += at({ x: 0, y: -160 }, goldRing({ shine }));
  return at({ s: k }, s);
}

// Gold ring standing up, with a tiny tick-shaped crest and a diamond. Origin = bottom of the band.
export function goldRing({ r = 62, shine = 0 } = {}) {
  let s = '';
  s += ellipse(0, -r, r, r, { fill: 'none', stroke: INK, sw: 30 }) + ellipse(0, -r, r, r, { fill: 'none', stroke: '#e3b341', sw: 18 });
  s += path(`M${-r * 0.7},${-r * 1.7} A${r},${r} 0 0 1 ${r * 0.5},${-r * 1.86}`, { stroke: '#fff3b8', sw: 6 });
  // crest: a small gold Swoosh with a diamond set where the sweep starts
  s += at({ x: 0, y: -2 * r - 6, s: 0.28 }, path(SWOOSH, { fill: '#e3b341', sw: 20 }) + path('M-150,40 L150,-40', { stroke: '#fff3b8', sw: 10, op: 0.8 }));
  s += at({ x: -26, y: -2 * r - 14 }, poly([[0, -16], [14, -2], [0, 16], [-14, -2]], { fill: '#dff4ff', sw: 5 }) + line(-14, -2, 14, -2, { sw: 3, op: 0.5 }));
  // sparkle
  const sp = 0.6 + 0.4 * Math.sin(shine * 6);
  s += at({ x: -60, y: -2 * r - 50, s: sp }, path('M0,-26 Q4,-4 26,0 Q4,4 0,26 Q-4,4 -26,0 Q-4,-4 0,-26 Z', { fill: '#fffbe6', sw: 4 }));
  return s;
}

// Manila envelope with stock certificates peeking out. Origin = centre. out = how far the certificates slide out (0..1).
export function shareEnvelope({ w = 460, h = 300, out = 0.4, company = 'NIKE, INC.' } = {}) {
  let s = '';
  // certificates behind (slide up)
  const cy = -h * 0.15 - out * h * 0.55;
  s += at({ x: 18, y: cy - 10, r: 4 }, certificate({ w: w * 0.86, h: h * 0.9, company }));
  s += at({ x: 0, y: cy }, certificate({ w: w * 0.86, h: h * 0.9, company }));
  // envelope body and open flap (flap behind the certificates is implied)
  s += rect(-w / 2, -h / 2, w, h, { fill: '#d9b57a', r: 6 });
  s += path(`M${-w / 2},${-h / 2} L0,${h * 0.08} L${w / 2},${-h / 2}`, { stroke: tone('#d9b57a', -0.35), sw: 5 });
  s += path(`M${-w / 2},${h / 2} L${-w * 0.1},${-h * 0.02} M${w / 2},${h / 2} L${w * 0.1},${-h * 0.02}`, { stroke: tone('#d9b57a', -0.25), sw: 4 });
  s += flat(`M${w * 0.2},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2} L${w * 0.35},${h / 2} Z`, 'rgba(0,0,0,0.08)');
  return s;
}

// Stock certificate. Origin = centre.
export function certificate({ w = 400, h = 270, company = 'NIKE, INC.' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#eef3e2', r: 4, sw: 5 });
  s += rect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, { stroke: '#4f7a5a', sw: 6, r: 4 });
  s += rect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48, { stroke: '#4f7a5a', sw: 2, r: 2 });
  s += text(company, 0, -h / 2 + 74, { size: Math.min(46, w * 0.11), font: 'print', fill: '#2f5a3a' });
  s += text('SHARES', 0, -h / 2 + 118, { size: Math.min(34, w * 0.08), font: 'print', fill: '#2f5a3a', ls: 4 });
  for (let i = 0; i < 2; i++) s += path(`M${-w / 2 + 50},${-h / 2 + 152 + i * 26} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0`, { stroke: '#4f7a5a', sw: 3, op: 0.6 });
  s += circle(w / 2 - 62, h / 2 - 58, 30, { fill: '#c8a24a', sw: 4 }) + circle(w / 2 - 62, h / 2 - 58, 18, { stroke: '#8a6a2a', sw: 3 });
  return s;
}

// Chalkboard with a T-account of numbers. Origin = centre. p = writing progress.
export function chalkboard({ w = 820, h = 460, p = 1 } = {}) {
  let s = rect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, { fill: C.woodDark, r: 8 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#2f4a3e', sw: 5 });
  s += flat(`M${-w / 2 + 40},${h / 2 - 20} q120,-40 260,-10 q140,30 300,-20`, 'rgba(255,255,255,0.05)');
  const chalk = { stroke: '#eef0e6', sw: 6 };
  const vis = (i) => clamp(p * 5 - i);
  // T-account
  s += `<path d="M${-w * 0.36},${-h * 0.22} H${w * 0.12} M${-w * 0.12},${-h * 0.22} V${h * 0.36}" fill="none" stroke="#eef0e6" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${vis(0).toFixed(3)} 1.2"/>`;
  const nums = [['$1,200', '$450'], ['$880', '$95'], ['$310', '$2,040']];
  nums.forEach(([a, b], i) => {
    s += text(a, -w * 0.15, -h * 0.06 + i * 74, { size: 52, font: 'hand', weight: 700, fill: '#eef0e6', anchor: 'end', op: vis(1 + i * 0.7) });
    s += text(b, -w * 0.08, -h * 0.06 + i * 74, { size: 52, font: 'hand', weight: 700, fill: '#eef0e6', anchor: 'start', op: vis(1.3 + i * 0.7) });
  });
  // a little sum on the right
  s += text('+', w * 0.24, -h * 0.1, { size: 64, font: 'hand', fill: '#eef0e6', op: vis(3.4) }) + line(w * 0.2, h * 0.04, w * 0.38, h * 0.04, { ...chalk, op: vis(3.6) });
  s += text('=', w * 0.29, h * 0.2, { size: 64, font: 'hand', fill: '#f6e08a', op: vis(4) });
  // chalk tray
  s += rect(-w / 2 - 10, h / 2 + 18, w + 20, 18, { fill: C.wood, sw: 5 }) + rect(-w * 0.3, h / 2 + 6, 46, 12, { fill: '#fbf8f0', sw: 3 }) + rect(-w * 0.2, h / 2 + 6, 30, 12, { fill: '#fbf8f0', sw: 3 });
  return s;
}

// Rotary desk phone style alarm clock / telegram are not needed; a wall calendar page with days crossed out.
// Origin = centre. crossed = how many days are crossed (0..n).
export function deadlineCalendar({ w = 300, h = 330, crossed = 0, ring = -1, header = C.red } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6 });
  s += rect(-w / 2, -h / 2, w, 70, { fill: header, r: 6 });
  for (const x of [-w * 0.25, w * 0.25]) s += circle(x, -h / 2, 12, { fill: C.grey3, sw: 4 });
  const cols = 5, rows = 4, cw = (w - 40) / cols, ch = (h - 110) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, x = -w / 2 + 20 + c * cw, y = -h / 2 + 88 + r * ch;
    s += rect(x + 3, y + 3, cw - 6, ch - 6, { stroke: C.grey2, sw: 3 });
    const k = clamp(crossed - i);
    if (k > 0) s += `<path d="M${x + 10},${y + 10} L${x + cw - 10},${y + ch - 10} M${x + cw - 10},${y + 10} L${x + 10},${y + ch - 10}" stroke="${C.redDark}" stroke-width="6" stroke-linecap="round" pathLength="2" stroke-dasharray="${(k * 2).toFixed(3)} 3" fill="none"/>`;
    if (i === ring) s += ellipse(x + cw / 2, y + ch / 2, cw * 0.62, ch * 0.62, { stroke: C.red, sw: 6 });
  }
  return s;
}
