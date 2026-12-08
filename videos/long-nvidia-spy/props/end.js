// Props for the "end" chapter (lines end01-end07) of long-nvidia-spy. Horizontal frame (1920 x 1080).
// One function per prop; the origin is stated in the comment above each. All drawn fresh for this chapter.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, rnd, wob, clamp, lerp, ease, ramp } from '../../../engine/core.js';
import { crate } from './common.js';
import { serverBox, serverRack, dataCenter } from './smugglers.js';
import { chipIcon } from '../../../engine/props/stagecraft.js';

// Plain wooden chair seen from the front, empty. Origin = floor centre.
export function woodChair({ wood = '#8a5a3a', dark = '#6e3f26' } = {}) {
  return rect(-110, -470, 18, 470, { fill: dark, sw: 5 }) + rect(92, -470, 18, 470, { fill: dark, sw: 5 }) + rect(-110, -470, 220, 40, { fill: wood, r: 8 }) + rect(-110, -400, 220, 26, { fill: wood, r: 6 }) +
    rect(-90, -330, 16, 140, { fill: dark, sw: 4 }) + rect(74, -330, 16, 140, { fill: dark, sw: 4 }) + path('M-140,-200 L140,-200 L126,-170 L-126,-170 Z', { fill: wood }) + rect(-126, -170, 252, 26, { fill: dark }) +
    rect(-120, -144, 18, 144, { fill: dark, sw: 5 }) + rect(102, -144, 18, 144, { fill: dark, sw: 5 });
}
// Grey metal table seen from the front. Origin = centre of the top's front edge. Draw OVER anything behind it.
export function metalTable({ w = 700, legs = 300, top = '#a9adb5' } = {}) {
  return path(`M${-w / 2 + 40},-50 L${w / 2 - 40},-50 L${w / 2},0 L${-w / 2},0 Z`, { fill: top }) + rect(-w / 2, 0, w, 24, { fill: '#8d9199' }) +
    rect(-w / 2 + 20, 24, 22, legs, { fill: '#7b7f87', sw: 5 }) + rect(w / 2 - 42, 24, 22, legs, { fill: '#7b7f87', sw: 5 });
}
// Big hand-lettered question mark with a white outline and drop shadow. Origin = centre of the glyph's baseline.
export function bigQuestion({ size = 300, color = '#f6c945' } = {}) {
  return text('?', 10, 12, { size, font: 'marker', fill: 'rgba(0,0,0,0.35)' }) + text('?', 0, 0, { size, font: 'marker', fill: color, outline: INK, ow: size * 0.06 });
}
// Pile of case folders, the top one open with papers. Origin = bottom centre. n folders; open 0..1 opens the top one.
export function folderPile({ n = 7, open = 1, seed = 1 } = {}) {
  let s = ellipse(0, 6, 360, 26, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' });
  for (let i = 0; i < n; i++) {
    const y = -i * 30, dx = (rnd(seed + i) - 0.5) * 60, r = (rnd(seed + i * 3) - 0.5) * 6, col = ['#e3c27a', '#d9b25a', '#c9d3a0', '#e8a87c'][i % 4];
    s += at({ x: dx, y, r }, rect(-300, -26, 600, 26, { fill: col, sw: 5 }) + rect(-280, -34, 560, 10, { fill: '#fbf8f0', sw: 3 }) + rect(150, -40, 90, 16, { fill: col, sw: 4 }));
  }
  const y0 = -n * 30 - 10;
  // the open top folder: back cover lies flat, papers on it, front cover lifts
  s += at({ y: y0 }, path('M-320,0 L320,0 L290,-60 L-290,-60 Z', { fill: '#e3c27a' }) + path('M-260,-8 L250,-8 L230,-52 L-240,-52 Z', { fill: '#fffdf6', sw: 4 }) +
    path('M-190,-18 L-20,-18 M-180,-30 L-40,-30 M-170,-42 L-60,-42 M30,-18 L200,-18 M40,-30 L180,-30', { sw: 3, stroke: C.grey3 }) +
    at({ x: 0, y: -60, sy: lerp(1, -1, clamp(open)) }, path('M-290,0 L290,0 L270,-140 L-270,-140 Z', { fill: '#d9b25a' }) + rect(120, -170, 110, 34, { fill: '#d9b25a', sw: 4 })));
  return s;
}
// Big month calendar page. Origin = centre. About w x h. first = weekday of day 1 (0 = Sunday); crossed = days crossed out;
// circles = [[day, progress 0..1]]; marks = {day: svg drawn in the cell centre}.
export function monthCalendar({ w = 980, h = 780, title = 'DECEMBER 2026', days = 31, first = 2, crossed = 0, circles = [], marks = {}, color = C.red } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 16, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 10 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fbf8f0', r: 10 });
  s += rect(-w / 2, -h / 2, w, 120, { fill: color, r: 10 }) + text(title, 0, -h / 2 + 84, { size: 72, font: 'marker', fill: '#fff' });
  for (const x of [-w * 0.3, w * 0.3]) s += circle(x, -h / 2, 14, { fill: C.grey2, sw: 5 });
  const cw = (w - 40) / 7, top = -h / 2 + 140, ch = (h - 160 - 50) / 5;
  'SMTWTFS'.split('').forEach((d, i) => { s += text(d, -w / 2 + 20 + cw * (i + 0.5), top + 34, { size: 38, font: 'print', fill: C.grey4 }); });
  const cell = d => { const k = d - 1 + first; return [-w / 2 + 20 + cw * (k % 7), top + 50 + ch * Math.floor(k / 7)]; };
  for (let d = 1; d <= days; d++) {
    const [x, y] = cell(d);
    s += rect(x + 4, y + 4, cw - 8, ch - 8, { fill: d <= crossed ? '#efe9dc' : '#fffdf6', sw: 3, stroke: C.grey2 }) + text(String(d), x + 16, y + 44, { size: 40, font: 'print', anchor: 'start', fill: INK });
    if (d <= crossed) s += line(x + 18, y + 18, x + cw - 18, y + ch - 18, { stroke: color, sw: 6, op: 0.7 }) + line(x + cw - 18, y + 18, x + 18, y + ch - 18, { stroke: color, sw: 6, op: 0.7 });
    if (marks[d]) s += at({ x: x + cw * 0.62, y: y + ch * 0.62 }, marks[d]);
  }
  for (const [d, p] of circles) {
    if (p <= 0) continue;
    const [x, y] = cell(d), cx = x + cw / 2, cy = y + ch / 2, rx = cw * 0.62, ry = ch * 0.62, L = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
    s += path(`M${cx},${cy - ry} C${cx + rx * 1.1},${cy - ry} ${cx + rx},${cy + ry} ${cx},${cy + ry} C${cx - rx},${cy + ry} ${cx - rx * 1.1},${cy - ry} ${cx + 12},${cy - ry - 6}`, { stroke: color, sw: 9, dash: `${L * 1.1 * clamp(p)} ${L * 2}` });
  }
  return s;
}
// Tiny capitol sketch for a calendar cell. Origin = centre.
export function capitolIcon({ s = 1 } = {}) {
  return at({ s }, rect(-40, -6, 80, 26, { fill: '#f2efe6', sw: 4 }) + path('M-22,-6 Q-22,-40 0,-42 Q22,-40 22,-6 Z', { fill: '#f2efe6', sw: 4 }) + line(0, -42, 0, -54, { sw: 4 }) + line(-26, 2, -26, 18, { sw: 3 }) + line(0, 2, 0, 18, { sw: 3 }) + line(26, 2, 26, 18, { sw: 3 }));
}
// Blank name card pinned up, with a question mark. Origin = centre. About 220 x 150.
export function unknownCard({ rot = 0 } = {}) {
  return at({ r: rot }, rect(-110, -75, 220, 150, { fill: '#fbf8f0', sw: 5 }) + circle(-50, -10, 34, { fill: C.grey2, sw: 4 }) + path('M-90,55 Q-90,20 -50,20 Q-10,20 -10,55', { fill: C.grey2, sw: 4 }) +
    text('?', 50, 30, { size: 90, font: 'marker', fill: C.red }) + circle(0, -70, 12, { fill: C.red, sw: 4 }));
}

// ---------------------------------------------------------------- the hearing room
// Raised committee dais seen from the front. Origin = centre of its front top edge. Draw OVER the seated members.
export function dais({ w = 1700, h = 330 } = {}) {
  let s = rect(-w / 2 - 20, -24, w + 40, 30, { fill: '#5a311d' }) + rect(-w / 2, 6, w, h, { fill: '#6e3f26' });
  for (let i = 0; i < 6; i++) s += rect(-w / 2 + 30 + i * ((w - 60) / 6), 40, (w - 60) / 6 - 30, h - 70, { stroke: 'rgba(0,0,0,0.25)', sw: 5, r: 6 });
  return s;
}
// Gooseneck table microphone. Origin = base centre; the head sits at about (-60, -230) (mirror with flip = -1).
export function tableMic({ flip = 1, on = 1 } = {}) {
  return at({ sx: flip }, ellipse(0, -6, 46, 12, { fill: '#3a3942', sw: 5 }) + path('M0,-10 C0,-120 -10,-180 -60,-220', { sw: 9, stroke: '#3a3942' }) + path('M0,-10 C0,-120 -10,-180 -60,-220', { sw: 4, stroke: '#6b6a74' }) +
    at({ x: -64, y: -226, r: -40 }, rect(-14, -30, 28, 50, { fill: '#2a2932', r: 12, sw: 5 })) + circle(18, -12, 5, { fill: on ? C.red : C.grey3, stroke: 'none' }));
}
// Easel with an exhibit board. Origin = floor centre. content drawn with (0,0) at the board centre (board w x h).
export function exhibitEasel({ w = 640, h = 720, content = '' } = {}) {
  const top = -h - 140;
  return path(`M-220,0 L-60,${top - 40} M220,0 L60,${top - 40} M0,${top + h / 2} L0,0`, { sw: 14, stroke: '#8a5a3a' }) + path(`M-220,0 L-60,${top - 40} M220,0 L60,${top - 40}`, { sw: 4, stroke: '#5c3a26' }) +
    rect(-w / 2 + 10, top + 14, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, top, w, h, { fill: '#fbf8f0', sw: 6 }) + rect(-w / 2 - 20, top + h, w + 40, 26, { fill: '#8a5a3a', r: 6 }) +
    at({ y: top + h / 2 }, content);
}
// The "layers down the supply chain" diagram: tiles that step down and to the right. Origin = board centre.
// k 0..6 = how many tiles are shown (fractions pop the next one in).
export function supplyLayers(k = 6, { t = 0 } = {}) {
  const icons = [
    at({ s: 0.75 }, chipIcon({ s: 80 })),
    at({ x: -14, y: 36, s: 0.5 }, serverBox({ w: 200, h: 100, label: 'BOX' })),
    at({ x: -18, y: 36, s: 0.44 }, serverBox({ w: 260, h: 110, seed: 2, label: 'SERVER' })),
    at({ y: 40, s: 0.15 }, serverRack({ t })) + at({ x: -34, y: 40, s: 0.15 }, serverRack({ t, seed: 2 })) + at({ x: 34, y: 40, s: 0.15 }, serverRack({ t, seed: 4 })),
    at({ y: 34, s: 0.5 }, dataCenter({})),
    text('?', 0, 34, { size: 100, font: 'marker', fill: C.red }),
  ];
  let s = text('THE SUPPLY CHAIN', 0, -290, { size: 52, font: 'print', weight: 700 });
  for (let i = 0; i < 6; i++) {
    const p = clamp(k - i); if (p <= 0) continue;
    const x = -170 + i * 64, y = -200 + i * 98, sc = ease.back(clamp(p * 1.2));
    if (i > 0) s += path(`M${x - 64 - 60},${y - 98 + 44} q0,44 34,54`, { sw: 5, op: clamp(p * 2) }) + path(`M${x - 102},${y - 6} l14,4 l-12,10`, { sw: 5, op: clamp(p * 2) });
    s += at({ x, y, s: sc }, rect(-100, -44, 200, 88, { fill: i === 5 ? '#2a2932' : '#e9e4d8', r: 18, sw: 5 }) + icons[i]);
  }
  return s;
}

// ---------------------------------------------------------------- the empty warehouse
// One bay of pallet racking full of crates. Origin = bottom-left; about 400 wide, 640 tall.
export function rackBay({ seed = 0, levels = 3 } = {}) {
  let s = '';
  for (let l = 0; l < levels; l++) for (let c = 0; c < 3; c++) if (rnd(seed * 13 + l * 3 + c) > 0.08) s += at({ x: 10 + c * 128, y: -14 - l * 210 }, crate({ w: 122, h: 92 + (rnd(seed + l + c) > 0.6 ? 40 : 0), seed: seed + l * 3 + c }));
  for (let l = 0; l <= levels; l++) s += rect(0, -l * 210 - 14, 400, 14, { fill: '#3e6fb0', sw: 4 });
  s += rect(-8, -levels * 210 - 40, 18, levels * 210 + 40, { fill: '#e8893a', sw: 4 }) + rect(392, -levels * 210 - 40, 18, levels * 210 + 40, { fill: '#e8893a', sw: 4 });
  return s;
}
// Clipboard lying on a desk, its checklist blank. Origin = centre. About 300 x 380 (flat; squash with sy for perspective).
export function blankClipboard() {
  let s = rect(-150, -190, 300, 380, { fill: '#8a5a3a', r: 16, sw: 6 }) + rect(-130, -160, 260, 330, { fill: '#fffdf6', sw: 4 }) + rect(-60, -206, 120, 40, { fill: '#a9a9b4', r: 8, sw: 5 });
  s += text('INSPECTION', 0, -110, { size: 38, font: 'print', weight: 700 });
  for (let i = 0; i < 3; i++) s += rect(-110, -70 + i * 52, 30, 30, { fill: '#fff', sw: 4 }) + line(-66, -54 + i * 52, 100 - i * 30, -54 + i * 52, { sw: 3, stroke: C.grey2 });
  s += text('CHECKED BY:', -110, 120, { size: 30, font: 'print', anchor: 'start', fill: C.grey4 }) + line(-110, 150, 110, 150, { sw: 4, stroke: C.grey3 });
  return s;
}
