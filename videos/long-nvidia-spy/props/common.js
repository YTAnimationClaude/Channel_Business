// Shared props for the long-form video (horizontal frame). One function per prop; origin stated per prop.
import { C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, rnd, wob } from '../../../engine/core.js';

// dark infographic stage colours (statistics, charts), after the reference videos' dark green chart scenes
export const DARK = { bg: '#0f1a12', glow: '#1d3a22', green: '#8fd14f', soft: '#7fa58a', red: '#ff6b5e', grid: '#1b2b1f' };

// Small tropical island seen from the side. Origin = waterline centre. About 520 wide.
export function island({ t = 0, mailbox = false } = {}) {
  let s = ellipse(0, 6, 300, 40, { fill: 'rgba(0,0,0,0.18)', stroke: 'none' }) +
    path('M-260,0 Q-150,-110 0,-104 Q160,-108 260,0 Z', { fill: '#e9cf8f' }) + path('M-180,-52 Q-60,-120 40,-104 Q130,-98 200,-44', { fill: '#76b82a' });
  // a few tiny towers and one palm
  [[-70, 64, 150], [-10, 54, 210], [54, 60, 170], [112, 48, 120]].forEach(([x, w, h], i) => { s += rect(x, -96 - h, w, h, { fill: i % 2 ? '#bfd3e0' : '#a9c4d6', sw: 5 }); for (let y = -96 - h + 18; y < -110; y += 30) s += rect(x + 10, y, w - 20, 12, { fill: '#e8f4f8', stroke: 'none' }); });
  const sway = wob(t, 1.4, 5) * 5;
  s += path(`M-190,-60 q${10 + sway},-70 ${4 + sway},-130`, { sw: 9 }) + path(`M${-186 + sway},-190 q-50,-30 -84,8 M${-186 + sway},-190 q10,-52 60,-50 M${-186 + sway},-190 q50,-10 76,26`, { stroke: '#3f7a2c', sw: 10 });
  if (mailbox) s += at({ x: 214, y: -52 }, rect(-6, 0, 12, 50, { fill: C.grey4, sw: 4 }) + rect(-34, -40, 68, 44, { fill: C.red, r: 10, sw: 5 }) + rect(-18, -58, 40, 30, { fill: '#fffdf6', sw: 4 }) + rect(-8, -70, 40, 30, { fill: '#fffdf6', sw: 4 }));
  return s;
}

// Wooden shipping crate with a chip stencil. Origin = bottom-left.
export function crate({ w = 124, h = 90, seed = 0, color = '#c99a62' } = {}) {
  const c = rnd(seed) > 0.5 ? color : '#b98a55';
  return rect(0, -h, w, h, { fill: c, sw: 5 }) + line(0, -h * 0.5, w, -h * 0.5, { sw: 3, stroke: 'rgba(0,0,0,0.25)' }) +
    rect(w * 0.36, -h * 0.72, w * 0.28, h * 0.42, { fill: '#2a2932', sw: 3, r: 4 }) + rect(w * 0.43, -h * 0.62, w * 0.14, h * 0.22, { fill: '#76b82a', stroke: 'none' });
}

// Container ship seen from the side. Origin = waterline centre. About 620 long.
export function cargoShip({ crates = 6, hull = '#34446a' } = {}) {
  let s = '';
  for (let i = 0; i < crates; i++) s += at({ x: -250 + (i % 4) * 110, y: -64 - Math.floor(i / 4) * 78 }, crate({ w: 104, h: 76, seed: i }));
  s += path('M-320,-64 H250 L330,-64 L270,20 H-280 Z', { fill: hull }) + line(-300, -30, 290, -30, { stroke: '#fbf8f0', sw: 6 });
  s += rect(200, -190, 90, 126, { fill: '#fbf8f0', sw: 6 }) + rect(214, -176, 62, 24, { fill: '#9fd3ee', sw: 4 }) + rect(226, -240, 26, 50, { fill: C.red, sw: 5 });
  s += path('M-330,24 q40,-18 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0', { stroke: '#e8f4f8', sw: 7 });
  return s;
}

// A sheet of paper headed INVOICE. Origin = centre.
export function invoiceSheet({ w = 220, h = 290, to = 'SINGAPORE' } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 5 }) + text('INVOICE', 0, -h / 2 + 46, { font: 'hand', weight: 700, size: 40 });
  for (let i = 0; i < 5; i++) s += line(-w / 2 + 24, -h / 2 + 84 + i * 30, w / 2 - 24 - (i % 2) * 40, -h / 2 + 84 + i * 30, { sw: 4, stroke: C.grey3 });
  return s + text(to, 0, h / 2 - 26, { font: 'hand', weight: 700, size: 30, fill: C.red });
}

// Small one-room office front with a name board. Origin = ground centre. About 420 wide, 330 tall.
export function storefront({ name = 'MEGASPEED', wall = '#e9e4d8', lit = true } = {}) {
  return rect(-210, -300, 420, 300, { fill: wall }) + rect(-230, -340, 460, 56, { fill: '#34446a' }) +
    text(name, 0, -298, { font: 'hand', weight: 700, size: 50, fill: '#fbf8f0' }) +
    rect(-170, -240, 150, 150, { fill: lit ? '#ffe9a8' : '#9fb3c4', sw: 6 }) + line(-95, -240, -95, -90, { sw: 5 }) +
    rect(40, -220, 120, 220, { fill: '#6e3f26', sw: 6 }) + circle(140, -110, 9, { fill: '#d9b25a', sw: 4 });
}

// Capitol building. Origin = ground centre. About 900 wide, 520 tall. dark: night / storm version.
export function capitol({ dark = false } = {}) {
  const f = dark ? '#8d8fa6' : '#f2efe6', sh = dark ? '#6c6e86' : '#d9d5c8';
  let s = rect(-450, -170, 900, 170, { fill: f }) + rect(-180, -230, 360, 60, { fill: f }) + poly([[-210, -230], [0, -300], [210, -230]], { fill: sh });
  for (let i = 0; i < 16; i++) s += rect(-430 + i * 56, -150, 22, 150, { fill: sh, sw: 4 });
  s += rect(-110, -340, 220, 50, { fill: f }) + path('M-100,-340 Q-100,-470 0,-480 Q100,-470 100,-340 Z', { fill: f }) + rect(-16, -520, 32, 44, { fill: f, sw: 5 }) + circle(0, -532, 14, { fill: sh, sw: 5 });
  for (let i = 0; i < 7; i++) s += line(-84 + i * 28, -350, -84 + i * 28, -440 + Math.abs(i - 3) * 12, { sw: 4, stroke: sh });
  return s;
}

// Folded newspaper with a hand-lettered headline. Origin = centre. About 520 x 330.
export function newspaper({ head = 'HEADLINE', name = 'THE DAILY PAPER' } = {}) {
  let s = rect(-260, -165, 520, 330, { fill: '#f4efe2', sw: 6 }) + text(name, 0, -116, { font: 'print', size: 34, fill: C.grey4 }) + line(-236, -98, 236, -98, { sw: 4 });
  const words = head.split(' '), mid = Math.ceil(words.length / 2);
  s += text(words.slice(0, mid).join(' '), 0, -38, { font: 'hand', weight: 700, size: 58 }) + text(words.slice(mid).join(' '), 0, 24, { font: 'hand', weight: 700, size: 58 });
  for (let i = 0; i < 4; i++) s += line(-236, 62 + i * 26, -20, 62 + i * 26, { sw: 4, stroke: C.grey2 }) + line(20, 62 + i * 26, 236 - (i % 2) * 50, 62 + i * 26, { sw: 4, stroke: C.grey2 });
  return s;
}

// Coat rack; jacket: the CEO's black leather jacket hangs on it. Origin = floor centre. About 520 tall.
export function coatRack({ jacket = true, sway = 0 } = {}) {
  let s = path('M-70,0 L0,-30 L70,0', { sw: 12 }) + rect(-8, -520, 16, 500, { fill: C.woodDark }) + path('M-60,-470 q30,-40 60,-20 q30,-20 60,20', { sw: 10 });
  if (jacket) s += `<g transform="rotate(${sway} 60 -452)">` + path('M10,-452 q50,-22 100,0 l44,120 l-36,16 l-12,-50 l0,180 h-92 l0,-180 l-12,50 l-36,-16 Z', { fill: '#2a2932' }) + line(60, -448, 60, -186, { sw: 4, stroke: '#4b4a55' }) + '</g>';
  return s;
}
