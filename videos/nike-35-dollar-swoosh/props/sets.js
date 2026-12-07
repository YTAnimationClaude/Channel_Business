// Full-frame sets for "nike-35-dollar-swoosh" (1971 Portland and 1983). Each returns the background of a shot in
// frame coordinates (1080 x 1920, with overscan for camera moves). Characters and foreground props come from the scenes.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, flat, at, wob, rnd, lerp, clamp } from '../../../engine/core.js';
import { bigWindow, curtain, plant, wallClock, hangingLamp, skyline } from '../../../engine/props/office.js';
import { chalkboard, sketchSheet, shoeBox, swooshSketch } from './items.js';
import { tone } from '../../../engine/character.js';

const X0 = -260, XW = W + 520;        // overscan

// Portland rain outside a window: falling streaks inside a w x h window (origin at the window centre).
export function rainView(t, w, h, { sky = '#a9b9c6', seed = 3, trees = true } = {}) {
  let s = rect(-w / 2, -h / 2, w, h, { fill: sky, stroke: 'none' });
  if (trees) {
    s += path(`M${-w / 2},${h * 0.2} C${-w * 0.3},${h * 0.05} ${-w * 0.1},${h * 0.12} 0,${h * 0.18} C${w * 0.15},${h * 0.04} ${w * 0.35},${h * 0.08} ${w / 2},${h * 0.16} V${h / 2} H${-w / 2} Z`, { fill: '#6f8f6e', stroke: 'none' });
    for (let i = 0; i < 4; i++) { const x = -w / 2 + (i + 0.5) * w / 4; s += path(`M${x},${h / 2} L${x - 40},${h * 0.2} L${x},${-h * 0.05 - (i % 2) * 40} L${x + 40},${h * 0.2} Z`, { fill: '#4f6f52', stroke: 'none' }); }
  }
  for (let i = 0; i < 26; i++) {
    const x = -w / 2 + rnd(seed + i) * w, ph = (t * 1.6 + rnd(seed + i * 3)) % 1, y = -h / 2 + ph * (h + 80) - 40;
    s += line(x, y, x - 8, y + 34, { stroke: 'rgba(240,246,250,0.7)', sw: 3 });
  }
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Portland State classroom, 1971: pale green walls, chalkboard, clock, tall rainy windows on the right, flag-free.
// The scene adds the teacher and the backs of students in front.
export function classroomSet({ t = 0, floorY = 1260, boardP = 1 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#cfd9c4', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V240 Q${W / 2},360 ${X0},240 Z`, 'rgba(0,0,0,0.06)');
  s += rect(X0, floorY - 300, XW, 300, { fill: '#b9c6ad', stroke: 'none' }) + rect(X0, floorY - 312, XW, 16, { fill: '#a8b59b', sw: 5 });
  // ceiling lights
  for (const x of [200, 760]) s += rect(x - 140, -40, 280, 30, { fill: '#fbf8f0', sw: 5 }) + flat(`M${x - 130},-10 L${x + 130},-10 L${x + 220},360 L${x - 220},360 Z`, '#fffbe6', 0.12);
  // chalkboard
  s += at({ x: 430, y: 610 }, chalkboard({ w: 760, h: 440, p: boardP }));
  // clock above the board, right
  s += at({ x: 930, y: 290 }, wallClock(t, { r: 70, hour: 2.3, minute: 8 }));
  // tall window on the far right with rain
  s += at({ x: 1080, y: 640 }, rect(-150, -330, 300, 660, { fill: '#e9e4d8', r: 4 }) + rainView(t, 260, 620, { seed: 5 }) + rect(-130, -310, 260, 620, { r: 2 }) + line(0, -310, 0, 310, { sw: 8, stroke: '#e9e4d8' }) + line(-130, 0, 130, 0, { sw: 8, stroke: '#e9e4d8' }));
  // teacher's desk edge with a stack of books (left)
  s += at({ x: 40, y: floorY - 40 }, rect(-140, -10, 300, 40, { fill: C.wood, sw: 6 }) + rect(-120, 30, 260, 180, { fill: C.woodDark, sw: 6 }) +
    [0, 1, 2].map(i => rect(-60 + i * 4, -40 - i * 34, 170 - i * 14, 32, { fill: [C.red, C.blueDark, '#d9b25a'][i], sw: 4, r: 3 })).join(''));
  // floor: worn linoleum tiles
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b8ac90', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 70; y < H + 200; y += 110) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(0,0,0,0.08)', sw: 4 });
  for (let x = -260; x < W + 300; x += 150) s += line(x, floorY, x - 140, H + 100, { stroke: 'rgba(0,0,0,0.08)', sw: 4 });
  return s;
}

// A row of students seen from behind, sitting at old one-piece desks (foreground). y = top of the desks.
export function studentRow({ t = 0, y = 1420, seed = 1, n = 4, x0 = 40, dx = 300 } = {}) {
  const hair = ['#3a2a1e', '#c99a4a', '#1c1b22', '#7a4a2c', '#d9b25a'];
  const tops = [C.orange, C.teal, '#b0573a', C.purple, C.blue];
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * dx + (rnd(seed + i) - 0.5) * 40, bob = Math.sin(t * 2 + i * 1.7) * 3, hc = hair[(i + seed) % 5], tc = tops[(i * 2 + seed) % 5];
    // body and head from behind
    s += at({ x, y: y + bob }, path('M-110,10 C-110,-90 -70,-130 0,-130 C70,-130 110,-90 110,10 Z', { fill: tc }) +
      circle(0, -200, 82, { fill: hc }) + path('M-60,-250 C-20,-270 30,-268 62,-246', { stroke: tone(hc, 0.3), sw: 7 }) +
      ((i + seed) % 3 === 1 ? path('M-80,-170 C-90,-120 -86,-90 -70,-70 L70,-70 C86,-90 90,-120 80,-170 Z', { fill: hc }) : ''));
    // desk top
    s += at({ x, y: y + 20 }, rect(-150, 0, 300, 34, { fill: '#c99a62', r: 6 }) + rect(-130, 34, 260, 300, { fill: '#a87a48', sw: 6 }));
  }
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// University hallway: bulletin board covered in flyers, a door with a wired-glass window, wood floor.
export function hallwaySet({ t = 0, floorY = 1260 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#e2d6bd', stroke: 'none' });
  s += rect(X0, floorY - 420, XW, 420, { fill: '#c7b08a', stroke: 'none' }) + rect(X0, floorY - 430, XW, 18, { fill: '#a88d64', sw: 5 });
  s += flat(`M${X0},-300 H${X0 + XW} V240 Q${W / 2},360 ${X0},240 Z`, 'rgba(0,0,0,0.06)');
  for (const x of [260, 820]) s += rect(x - 120, -60, 240, 34, { fill: '#fbf8f0', sw: 5 }) + flat(`M${x - 110},-26 L${x + 110},-26 L${x + 200},300 L${x - 200},300 Z`, '#fffbe6', 0.1);
  // bulletin board (cork) with flyers and pins
  s += at({ x: 330, y: 560 }, (() => {
    let b = rect(-300, -220, 600, 400, { fill: C.woodDark, r: 8 }) + rect(-280, -200, 560, 360, { fill: '#c99a62', sw: 5 });
    const fl = [[-190, -100, 150, 190, '#fbf8f0', -5], [-20, -120, 130, 150, '#f6e08a', 4], [130, -80, 150, 170, '#bfe3f2', -3], [-150, 90, 150, 110, '#f0b8c0', 3], [40, 70, 140, 140, '#fbf8f0', -6], [190, 100, 110, 100, '#cfe8b4', 5]];
    fl.forEach(([x, y, w, h, c, r], i) => {
      b += at({ x, y, r }, rect(-w / 2, -h / 2, w, h, { fill: c, sw: 4 }) + [0, 1, 2].map(k => line(-w / 2 + 18, -h / 2 + 34 + k * 26, w / 2 - 18 - (k % 2) * 30, -h / 2 + 34 + k * 26, { sw: 4, op: 0.35 })).join('') + circle(0, -h / 2 + 12, 9, { fill: [C.red, C.blue, C.green][i % 3], sw: 3 }));
    });
    // one flyer is a little drawn runner (sport) and one an art class palette
    b += at({ x: -190, y: -60 }, circle(0, -40, 16, { fill: INK, stroke: 'none' }) + path('M0,-24 L-6,20 M-6,20 L20,52 M-6,20 L-34,46 M-2,-10 L30,0 M-2,-10 L-30,-20', { sw: 7 }));
    b += at({ x: 130, y: -50 }, path('M-50,0 C-60,-50 40,-60 50,-10 C56,20 20,10 10,30 C0,50 -44,40 -50,0 Z', { fill: '#fbf8f0', sw: 4 }) + circle(-24, -20, 8, { fill: C.red, stroke: 'none' }) + circle(0, -32, 8, { fill: C.yellow, stroke: 'none' }) + circle(24, -22, 8, { fill: C.blue, stroke: 'none' }));
    return b;
  })());
  // classroom door on the right
  s += at({ x: 870, y: floorY }, rect(-170, -760, 340, 760, { fill: '#8a6a44', r: 4 }) + rect(-150, -740, 300, 740, { fill: '#a07850', sw: 5 }) +
    rect(-90, -660, 180, 240, { fill: '#cfe3ea', sw: 6 }) + path('M-90,-600 H90 M-90,-540 H90 M-90,-480 H90 M-30,-660 V-420 M30,-660 V-420', { stroke: 'rgba(28,27,34,0.25)', sw: 3 }) +
    circle(-110, -380, 14, { fill: '#c8a24a', sw: 5 }) + rect(-60, -220, 120, 40, { fill: 'rgba(0,0,0,0.1)', stroke: 'none', r: 4 }));
  // drinking fountain
  s += at({ x: 620, y: floorY - 330 }, rect(-60, -10, 120, 70, { fill: '#d0d4d8', r: 10, sw: 5 }) + rect(-12, 60, 24, 270, { fill: '#b0b4b8', sw: 5 }));
  // floor: polished wood
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b07a4e', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 50; y < H + 200; y += 70) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  s += flat(`M200,${floorY} L620,${floorY} L760,${H + 100} L120,${H + 100} Z`, '#fff', 0.08);
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Carolyn's work corner: a small studio with a rainy window, pinboard full of rejected sketches, shelf with
// ink bottles, a hanging lamp. pinned = how many sketches are on the board (0..8). crossed = how many are crossed out.
export function studioSet({ t = 0, floorY = 1270, pinned = 6, crossed = 0, kinds } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#e8d9bf', stroke: 'none' });
  // wallpaper stripes
  for (let x = -240; x < W + 260; x += 90) s += rect(x, -300, 34, floorY + 300, { fill: 'rgba(160,110,60,0.08)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V240 Q${W / 2},360 ${X0},240 Z`, 'rgba(0,0,0,0.06)');
  // window (left) with Portland rain
  s += at({ x: 170, y: 520 }, rect(-200, -260, 400, 520, { fill: '#f4efe4', r: 4 }) + rainView(t, 350, 470, { seed: 9 }) + rect(-175, -235, 350, 470, { r: 2 }) + line(0, -235, 0, 235, { sw: 9, stroke: '#f4efe4' }) + rect(-215, 250, 430, 22, { fill: '#f4efe4', sw: 5 }));
  s += at({ x: 170 + 250, y: 220 }, curtain(640, 100, { side: 1, color: '#c06a45' }));
  // pinboard with sketches (right)
  const K = kinds || ['stripes', 'star', 'wing', 'circle', 'bolt', 'stripes', 'wing', 'star'];
  s += at({ x: 760, y: 520 }, (() => {
    let b = rect(-260, -250, 520, 470, { fill: '#c99a62', r: 6 }) + rect(-260, -250, 520, 470, { r: 6 });
    const spots = [[-150, -150, -6], [20, -160, 4], [170, -140, -3], [-160, 0, 5], [10, 10, -4], [170, 20, 6], [-90, 140, -2], [100, 150, 3]];
    for (let i = 0; i < Math.min(pinned, 8); i++) {
      const [x, y, r] = spots[i];
      b += at({ x, y }, sketchSheet({ w: 150, h: 112, kind: K[i], rot: r, cross: clamp(crossed - i) }) + circle(0, -50, 8, { fill: C.red, sw: 3 }));
    }
    return b;
  })());
  // shelf with ink bottles and a jar of brushes
  s += at({ x: 760, y: 900 }, rect(-240, 0, 480, 20, { fill: C.woodDark, sw: 5 }) +
    [[-180, '#1c1b22'], [-120, '#2c4a78'], [-60, C.red]].map(([x, c]) => rect(x - 22, -60, 44, 60, { fill: c, r: 6, sw: 5 }) + rect(x - 12, -78, 24, 20, { fill: C.grey3, sw: 4 })).join('') +
    rect(40, -90, 70, 90, { fill: 'rgba(220,240,250,0.6)', sw: 5, r: 6 }) + path('M55,-90 L40,-170 M75,-90 L80,-180 M95,-90 L120,-160', { sw: 6, stroke: C.woodDark }) + circle(40, -170, 8, { fill: C.red, sw: 3 }) + circle(120, -160, 8, { fill: C.blue, sw: 3 }) +
    rect(150, -110, 70, 110, { fill: '#fbf8f0', sw: 5 }) + path('M150,-110 L185,-130 L220,-110', { fill: '#e8e0cc', sw: 5 }));
  // floor
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#9c7a58', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -260; x < W + 300; x += 130) s += line(x, floorY, x - 100, H + 100, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  s += ellipse(540, floorY + 260, 520, 120, { fill: '#7a3f34', sw: 6 }) + ellipse(540, floorY + 260, 440, 90, { stroke: '#d9b25a', sw: 5 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Blue Ribbon Sports back office, 1971: wood panelling, towers of shoe boxes, a calendar, a telephone on the wall,
// a running poster. boxMark = svg on every box lid (blank spot or the sketch).
export function shoeOffice({ t = 0, floorY = 1270, boxMark = '', calendar = '', meeting = false, dark = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: meeting ? '#8fa596' : '#a8774a', stroke: 'none' });
  for (let x = -260; x < W + 300; x += 70) s += rect(x, -300, 6, floorY + 300, { fill: 'rgba(0,0,0,0.14)', stroke: 'none' }) + rect(x + 30, -300, 3, floorY + 300, { fill: 'rgba(255,255,255,0.06)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V240 Q${W / 2},360 ${X0},240 Z`, 'rgba(0,0,0,0.1)');
  s += at({ x: 540, y: 60 }, hangingLamp({ drop: 160, on: 1, cone: 1100, coneW: 760, shade: '#c06a45' }));
  // poster: a runner on a track (no lettering)
  s += at({ x: 840, y: 470 }, rect(-140, -180, 280, 360, { fill: '#fbf8f0', r: 4 }) + rect(-120, -160, 240, 320, { fill: '#f6c945', sw: 4 }) +
    path('M-120,90 C-40,70 40,70 120,90 L120,160 L-120,160 Z', { fill: '#d9483b', sw: 4 }) + path('M-120,120 C-40,100 40,100 120,120', { stroke: '#fbf8f0', sw: 4 }) +
    circle(10, -90, 22, { fill: INK, stroke: 'none' }) + path('M10,-66 L0,0 M0,0 L40,40 L30,80 M0,0 L-40,30 L-70,20 M6,-50 L50,-30 M6,-50 L-40,-60', { sw: 10 }));
  if (calendar) s += at({ x: 840, y: 860 }, calendar);
  if (meeting) {
    // meeting room: rainy window on the left, a framed track photo, a coat rack
    s += rect(X0, floorY - 330, XW, 330, { fill: '#6f8a78', stroke: 'none' }) + rect(X0, floorY - 342, XW, 16, { fill: '#5e7666', sw: 5 });
    s += at({ x: 250, y: 520 }, rect(-190, -250, 380, 500, { fill: '#f4efe4', r: 4 }) + rainView(t, 330, 450, { seed: 13 }) + rect(-165, -225, 330, 450, { r: 2 }) + line(0, -225, 0, 225, { sw: 9, stroke: '#f4efe4' }) + rect(-205, 240, 410, 22, { fill: '#f4efe4', sw: 5 }));
    s += at({ x: 40, y: floorY }, line(0, 0, 0, -620, { sw: 12, stroke: C.woodDark }) + path('M-50,-600 L50,-600 M-40,-560 L40,-560', { sw: 8, stroke: C.woodDark }) + path('M10,-590 C60,-560 70,-430 40,-380 L-20,-380 C-30,-450 -20,-560 10,-590 Z', { fill: '#b0573a' }));
  } else {
  // towers of shoe boxes (left and right edges)
  const cols = ['#e8893a', '#4a7fc1', '#e8893a', '#d9483b', '#4a7fc1'];
  for (const [bx, n, seed] of [[60, 9, 1], [260, 6, 4]]) for (let i = 0; i < n; i++) {
    const dx = (rnd(seed + i) - 0.5) * 24;
    s += at({ x: bx + dx, y: floorY - i * 112 }, shoeBox({ w: 230, h: 112, col: cols[(i + seed) % 5], mark: boxMark }));
  }
  }
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#6f5a46', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 60; y < H + 200; y += 90) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(0,0,0,0.15)', sw: 4 });
  if (dark > 0) s += rect(X0, -300, XW, H + 600, { fill: '#14121c', stroke: 'none', op: 0.6 * dark });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Running track and grandstand (for the "it grew" montage). Origin-free full frame. banner = svg on the big banner.
export function trackSet({ t = 0, floorY = 1180, banner = '', crowd = 1 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#9fd0ea', stroke: 'none' });
  for (const [cx, cy, sc, sp] of [[160, 160, 1, 8], [760, 110, 1.2, 5]]) { const x = ((cx + t * sp + 300) % (W + 600)) - 300; s += at({ x, y: cy, s: sc }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill: '#fbf8f0', sw: 6 })); }
  // grandstand
  s += path(`M${X0},380 L${X0 + XW},380 L${X0 + XW},${floorY - 120} L${X0},${floorY - 120} Z`, { fill: '#8d8a86' });
  for (let r = 0; r < 7; r++) {
    const y = 420 + r * 70;
    s += rect(X0, y, XW, 10, { fill: '#6b6a70', stroke: 'none' });
    for (let i = 0; i < 22; i++) {
      const x = -230 + i * 66 + (r % 2) * 33, bob = crowd * Math.max(0, Math.sin(t * 7 + i * 1.3 + r)) * 8;
      s += circle(x, y + 26 - bob, 20, { fill: [C.skin1, C.skin2, C.skin3, C.skin4][(i + r) % 4], sw: 4 }) + rect(x - 22, y + 44 - bob, 44, 26, { fill: [C.red, C.blue, C.yellow, C.green, '#fbf8f0', C.orange][(i * 3 + r) % 6], sw: 4, r: 8 });
    }
  }
  // banner along the front of the stand
  s += rect(X0, floorY - 260, XW, 140, { fill: '#fbf8f0', sw: 7 }) + at({ x: 540, y: floorY - 190 }, banner);
  s += rect(X0, floorY - 120, XW, 120, { fill: '#5e9a4a', stroke: 'none' }) + line(X0, floorY - 120, X0 + XW, floorY - 120, { sw: 6 });
  // track lanes
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#c0553a', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let i = 1; i < 8; i++) { const y = floorY + i * i * 14 + i * 40; s += line(X0, y, X0 + XW, y, { stroke: '#fbf8f0', sw: 5 }); }
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// A small company celebration, 1983: a bright office with a long window, streamers, a cake on a table.
export function partySet({ t = 0, floorY = 1270 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#e9e0cc', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V240 Q${W / 2},360 ${X0},240 Z`, 'rgba(0,0,0,0.05)');
  // long window with trees
  const view = at({ x: -560, y: 220 }, path('M0,0 C120,-120 260,-80 360,-40 C470,-150 640,-120 760,-30 C860,-120 1020,-100 1120,-20 V100 H0 Z', { fill: '#6f9a5a', stroke: 'none' }) +
    [60, 240, 420, 640, 860, 1040].map((x, i) => line(x, 0, x, -60, { sw: 10, stroke: C.brownDark }) + circle(x, -110 - (i % 2) * 30, 70, { fill: ['#4f8a3a', '#5e9a4a'][i % 2], sw: 6 })).join(''));
  s += at({ x: 540, y: 470 }, bigWindow(1120, 420, { sky: '#cfe8f4', view, cols: 5, frame: '#f4efe4', transom: false }));
  // streamers
  for (const [x0, col, ph] of [[-200, C.red, 0], [240, C.yellow, 1.4], [680, C.blue, 2.6]]) {
    s += path(`M${x0},150 Q${x0 + 110},${260 + 10 * Math.sin(t * 2 + ph)} ${x0 + 220},150 Q${x0 + 330},${260 + 10 * Math.sin(t * 2 + ph + 1)} ${x0 + 440},150`, { stroke: col, sw: 12 });
  }
  for (const [x, col] of [[60, C.red], [1020, C.blue]]) {
    const bob = Math.sin(t * 1.6 + x) * 10;
    s += path(`M${x},${330 + bob} q-14,140 6,260`, { sw: 3, stroke: INK }) + ellipse(x, 260 + bob, 60, 74, { fill: col }) + flat(`M${x - 30},${220 + bob} q10,-20 26,-24`, '#fff', 0.5) + path(`M${x - 8},${334 + bob} l8,-12 l8,12 Z`, { fill: col, sw: 4 });
  }
  s += rect(X0, floorY - 200, XW, 200, { fill: '#d8ccb4', stroke: 'none' }) + line(X0, floorY - 200, X0 + XW, floorY - 200, { sw: 5 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#5f7a8a', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -260; x < W + 300; x += 120) s += line(x, floorY, x - 80, H + 100, { stroke: 'rgba(0,0,0,0.1)', sw: 4 });
  return s;
}
