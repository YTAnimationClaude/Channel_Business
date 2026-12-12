// Full-frame sets for "spacex-fourth-launch" (1080 x 1920 with overscan for camera moves). Each returns the
// background of a shot in frame coordinates; characters and the rocket are drawn by the scenes.
import { W, H, C, INK, at, path, rect, circle, ellipse, line, poly, flat, text, lerp, clamp, rnd, wob } from '../../../engine/core.js';
import { waves } from '../../../engine/props/drama.js';

const X0 = -300, XW = W + 600;

// palm tree, origin at the foot of the trunk; lean in degrees-ish (x offset of the top), sway = time
export function palm({ h = 360, lean = 60, t = 0, seed = 1, trunk = '#9a6b45', leaf = '#4f8a3a', leaf2 = '#3d6f2e' } = {}) {
  const tx = lean, ty = -h, sw = wob(t, 0.5, seed) * 6;
  let s = path(`M-16,0 Q${tx * 0.2 - 10},${-h * 0.55} ${tx - 12},${ty} L${tx + 12},${ty + 4} Q${tx * 0.2 + 14},${-h * 0.5} 16,0 Z`, { fill: trunk, sw: 6 });
  for (let i = 1; i < 7; i++) { const k = i / 7, x = lerp(0, tx, k * k * 0.6 + k * 0.4), y = -h * k; s += path(`M${x - 14},${y} q14,8 28,0`, { sw: 4, op: 0.55 }); }
  const fronds = [[-170, 40], [-120, -60], [-30, -110], [70, -90], [160, 10], [190, 70], [-200, 110]];
  fronds.forEach(([fx, fy], i) => {
    const ex = tx + fx + sw * (i % 2 ? 1 : -1), ey = ty + fy + sw;
    const mx = tx + fx * 0.5, my = ty + fy * 0.5 - 60;
    s += path(`M${tx},${ty} Q${mx},${my - 20} ${ex},${ey} Q${mx + 10},${my + 30} ${tx},${ty + 6} Z`, { fill: i % 2 ? leaf : leaf2, sw: 6 });
    s += path(`M${tx},${ty} Q${mx},${my} ${ex},${ey}`, { sw: 3, op: 0.5 });
  });
  s += circle(tx - 10, ty + 14, 14, { fill: '#6b4a2c', sw: 5 }) + circle(tx + 12, ty + 18, 13, { fill: '#6b4a2c', sw: 5 });
  return s;
}

// sky palettes
const SKIES = {
  day: { sky: '#9fd6ee', band: '#c4e7f4', sea: '#2f8fb0', sea2: '#3aa4c2', far: '#2a7c9c' },
  dusk: { sky: '#f2b27a', band: '#f7cf9a', sea: '#2f6f96', sea2: '#3d84a8', far: '#28597d' },
  night: { sky: '#232a44', band: '#2f3a5e', sea: '#1d3d5c', sea2: '#24496b', far: '#18324d' },
};

// The launch island: tiny atoll island, palms, a hangar, the pad in the middle. horizon = where the sea starts.
// pad (x, y) is where the scene stands the rocket. Returns svg; drawn under the rocket.
export function islandSet({ t = 0, sky = 'day', horizon = 960, padX = 540, padY = 1080, clouds = true, island = true } = {}) {
  const P = SKIES[sky];
  let s = rect(X0, -300, XW, horizon + 300, { fill: P.sky, stroke: 'none' });
  s += rect(X0, horizon - 260, XW, 260, { fill: P.band, stroke: 'none', op: 0.8 });
  if (sky === 'night') for (let i = 0; i < 40; i++) { const x = rnd(i * 3.1) * W, y = rnd(i * 7.7) * (horizon - 200); s += circle(x, y, 2 + 3 * rnd(i), { fill: '#fffbe6', stroke: 'none', op: 0.5 + 0.5 * Math.sin(t * 2 + i) ** 2 }); }
  if (sky === 'dusk') s += circle(860, horizon - 120, 110, { fill: '#ffe3a0', stroke: 'none' }) + circle(860, horizon - 120, 150, { fill: '#ffe3a0', stroke: 'none', op: 0.3 });
  if (clouds) for (const [cx, cy, sc, sp] of [[160, 360, 1.1, 8], [760, 250, 1.4, 5], [1020, 520, 0.8, 11], [420, 640, 0.7, 7]]) {
    const x = ((cx + t * sp + 300) % (W + 600)) - 300;
    s += at({ x, y: cy, s: sc }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill: sky === 'night' ? '#3a4466' : '#fbf8f0', sw: 6 }));
  }
  // sea
  s += rect(X0, horizon, XW, H - horizon + 300, { fill: P.sea, stroke: 'none' }) + line(X0, horizon, X0 + XW, horizon, { sw: 6 });
  // far islets of the atoll on the horizon
  for (const [x, w] of [[70, 160], [930, 220]]) s += path(`M${x - w / 2},${horizon} Q${x},${horizon - 26} ${x + w / 2},${horizon} Z`, { fill: '#e8d8a8', sw: 5 }) + at({ x: x - 20, y: horizon - 14, s: 0.22 }, palm({ t, seed: x }));
  for (let i = 0; i < 14; i++) { const y = horizon + 40 + i * 70 + (i % 3) * 8, x = ((rnd(i * 2.3) * 1200 + t * 20 * (i % 2 ? 1 : -1)) % 1300) - 100; s += path(`M${x},${y} q30,-12 60,0 q30,12 60,0`, { stroke: P.sea2, sw: 6 }); }
  if (!island) return s;
  s += islet({ t, padX, padY });
  return s;
}

// the island itself (sand strip, grass, hangar, tanks, palms, the pad apron), centred on the pad (padX, padY)
export function islet({ t = 0, padX = 540, padY = 1080 } = {}) {
  let s = '';
  // the island: long sand strip with grass, centred on the pad
  const iy = padY + 30;
  s += path(`M${padX - 520},${iy + 40} C${padX - 470},${iy - 70} ${padX - 300},${iy - 100} ${padX - 100},${iy - 104} L${padX + 160},${iy - 104} C${padX + 360},${iy - 98} ${padX + 500},${iy - 60} ${padX + 540},${iy + 40} Q${padX},${iy + 90} ${padX - 520},${iy + 40} Z`, { fill: '#ead9a6', sw: 7 });
  s += flat(`M${padX - 500},${iy + 36} Q${padX},${iy + 84} ${padX + 520},${iy + 36} L${padX + 520},${iy + 50} Q${padX},${iy + 100} ${padX - 500},${iy + 50} Z`, '#f6eccb');
  s += path(`M${padX - 420},${iy - 40} C${padX - 360},${iy - 96} ${padX - 240},${iy - 104} ${padX - 140},${iy - 100} L${padX - 140},${iy - 60} Q${padX - 300},${iy - 40} ${padX - 420},${iy - 40} Z`, { fill: '#8fba6e', sw: 5 });
  s += path(`M${padX + 220},${iy - 100} C${padX + 340},${iy - 98} ${padX + 440},${iy - 70} ${padX + 470},${iy - 30} Q${padX + 340},${iy - 50} ${padX + 220},${iy - 60} Z`, { fill: '#8fba6e', sw: 5 });
  // hangar on the left, fuel tanks on the right
  s += at({ x: padX - 330, y: iy - 92 }, rect(-110, -120, 220, 120, { fill: '#e9e4d8', sw: 6 }) + path('M-120,-120 Q0,-190 120,-120 Z', { fill: '#bdb8ae', sw: 6 }) + rect(-50, -80, 100, 80, { fill: '#8d8a86', sw: 5 }) + line(-50, -60, 50, -60, { sw: 3, op: 0.4 }) + line(-50, -40, 50, -40, { sw: 3, op: 0.4 }) + line(-50, -20, 50, -20, { sw: 3, op: 0.4 }));
  s += at({ x: padX + 300, y: iy - 96 }, ellipse(0, -36, 70, 36, { fill: '#fbf8f0', sw: 6 }) + rect(-50, -8, 12, 12, { fill: C.grey3, sw: 4 }) + rect(38, -8, 12, 12, { fill: C.grey3, sw: 4 }) + ellipse(120, -30, 46, 30, { fill: '#fbf8f0', sw: 6 }));
  for (const [x, h, l, sd] of [[padX - 470, 300, -50, 1], [padX - 200, 250, 40, 2], [padX + 420, 320, 60, 3], [padX + 200, 210, -30, 4]]) s += at({ x, y: iy - 70, s: 0.75 }, palm({ h, lean: l, t, seed: sd }));
  // the pad: concrete apron
  s += path(`M${padX - 170},${iy - 104} L${padX + 170},${iy - 104} L${padX + 200},${iy - 76} L${padX - 200},${iy - 76} Z`, { fill: '#c8c3b8', sw: 6 });
  return s;
}

// the foreground beach with an observer's spot (drawn after the island): sand bank at the bottom of the frame
export function beachFront({ y = 1420, t = 0 } = {}) {
  let s = path(`M${X0},${y} C200,${y - 60} 700,${y - 40} ${X0 + XW},${y - 70} V${H + 300} H${X0} Z`, { fill: '#ead9a6', sw: 7 });
  s += flat(`M${X0},${y + 60} C300,${y} 700,${y + 20} ${X0 + XW},${y - 10} V${H + 300} H${X0} Z`, '#e1cc92');
  for (let i = 0; i < 10; i++) s += circle(rnd(i * 4.4) * W, y + 80 + rnd(i * 2.2) * 300, 6, { fill: '#c9b27a', stroke: 'none' });
  // foam line
  s += path(`M${X0},${y + 4} C200,${y - 56} 700,${y - 36} ${X0 + XW},${y - 66}`, { stroke: '#fbf8f0', sw: 10, op: 0.6 + 0.3 * Math.sin(t * 2) });
  return s;
}

// space: dark sky, stars, the curve of the Earth at the bottom (top of the curve at earthY)
export function spaceSet({ t = 0, earthY = 1340, rot = 0 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#171b30', stroke: 'none' });
  for (let i = 0; i < 70; i++) { const x = rnd(i * 5.3) * (W + 200) - 100, y = rnd(i * 9.1) * (earthY + 100) - 50, r = 2 + 4 * rnd(i * 1.3); s += circle(x, y, r, { fill: '#fffbe6', stroke: 'none', op: 0.45 + 0.55 * Math.abs(Math.sin(t * 1.5 + i * 0.7)) }); }
  for (const [x, y] of [[180, 420], [900, 300], [760, 780]]) s += at({ x, y, s: 0.8 + 0.2 * Math.sin(t * 3 + x) }, path('M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5 Z', { fill: '#fffbe6', sw: 3 }));
  const R = 1500, cx = 540, cy = earthY + R;
  s += circle(cx, cy, R + 46, { fill: '#5aa9d6', stroke: 'none', op: 0.35 }) + circle(cx, cy, R + 20, { fill: '#7cc3e6', stroke: 'none', op: 0.5 });
  s += circle(cx, cy, R, { fill: '#2f78b4', sw: 8 });
  // land masses drifting slowly round
  const lands = [[-700, 40, 260, 70], [-260, 110, 320, 90], [260, 30, 240, 60], [700, 120, 300, 80], [1100, 60, 220, 70]];
  for (const [lx, ly, lw, lh] of lands) {
    const x = ((lx + rot + 1400) % 2800) - 1400 + cx;
    s += path(`M${x - lw / 2},${earthY + ly} C${x - lw / 3},${earthY + ly - lh} ${x + lw / 4},${earthY + ly - lh * 0.8} ${x + lw / 2},${earthY + ly - 10} C${x + lw / 3},${earthY + ly + lh * 0.5} ${x - lw / 4},${earthY + ly + lh * 0.6} ${x - lw / 2},${earthY + ly} Z`, { fill: '#6fae5a', sw: 6 });
  }
  for (const [lx, ly] of [[-500, 60], [100, 150], [500, 70]]) { const x = ((lx + rot * 1.3 + 1400) % 2800) - 1400 + cx; s += path(`M${x - 90},${earthY + ly} q40,-30 90,-10 q50,-20 90,10 q-90,30 -180,0 Z`, { fill: '#fbf8f0', sw: 5, op: 0.9 }); }
  s += flat(`M${cx + 300},${earthY + 30} A${R},${R} 0 0 1 ${cx + R},${cy} L${cx + R + 300},${cy} L${cx + R + 300},${earthY - 300} Z`, 'rgba(10,12,30,0.0)');
  return s;
}

// Rocket factory (a big shed): corrugated wall, high windows, overhead crane rail, floor with lane markings.
export function factorySet({ t = 0, floorY = 1180, dim = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#cfd6da', stroke: 'none' });
  for (let x = -280; x < W + 300; x += 46) s += rect(x, -300, 6, floorY + 300, { fill: 'rgba(0,0,0,0.06)', stroke: 'none' });
  // roof trusses
  for (let x = -200; x < W + 300; x += 360) s += path(`M${x},300 L${x + 180},180 L${x + 360},300`, { sw: 8, stroke: '#7b8794' }) + line(x + 180, 180, x + 180, 300, { sw: 6, stroke: '#7b8794' });
  s += rect(X0, 290, XW, 26, { fill: '#7b8794', sw: 6 });
  // high windows
  for (let x = -120; x < W + 200; x += 300) { s += rect(x, 380, 220, 170, { fill: '#bfe3f2', sw: 7 }) + line(x + 110, 380, x + 110, 550, { sw: 5 }) + line(x, 465, x + 220, 465, { sw: 5 }) + flat(`M${x + 20},540 L${x + 70},390 L${x + 100},390 L${x + 50},540 Z`, '#fff', 0.45); }
  // crane rail and hook
  s += rect(X0, 610, XW, 30, { fill: C.yellow, sw: 6 });
  for (let x = -260; x < W + 260; x += 80) s += path(`M${x},612 l40,26`, { sw: 4, stroke: INK, op: 0.6 });
  s += at({ x: 860 + Math.sin(t * 0.8) * 6, y: 640 }, rect(-40, 0, 80, 40, { fill: '#5b5a60', sw: 6 }) + line(0, 40, 0, 180, { sw: 5 }) + path('M0,180 q-26,0 -26,24 q0,24 20,20', { sw: 9 }));
  // wall details: safety sign (no text), fire extinguisher, workbenches
  s += at({ x: 120, y: 820 }, path('M0,-74 L70,52 L-70,52 Z', { fill: C.yellow, sw: 7 }) + line(0, -30, 0, 10, { sw: 10 }) + circle(0, 32, 6, { fill: INK, stroke: 'none' }));
  s += at({ x: 1000, y: 900 }, rect(-26, -90, 52, 110, { fill: C.red, sw: 6, r: 18 }) + rect(-12, -112, 24, 24, { fill: C.grey5, sw: 5 }));
  // floor
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#a9aaa6', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += rect(X0, floorY - 26, XW, 26, { fill: '#8f918d', sw: 5 });
  for (let x = -260; x < W + 260; x += 180) s += path(`M${x},${floorY + 200} l90,0`, { stroke: C.yellow, sw: 14 });
  s += flat(`M${X0},${floorY + 360} H${X0 + XW} V${H + 300} H${X0} Z`, 'rgba(0,0,0,0.08)');
  if (dim) s += rect(X0, -300, XW, H + 600, { fill: `rgba(20,20,40,${dim})`, stroke: 'none' });
  return s;
}

// mission control: a low room with a big screen on the wall (screen = svg in a 760x430 box centred at 0,0)
export function controlRoom({ t = 0, floorY = 1260, screen = '', screenOn = 1, glow = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#4b5068', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 140) s += rect(x, -300, 4, floorY + 300, { fill: 'rgba(255,255,255,0.06)', stroke: 'none' });
  s += rect(X0, 250, XW, 22, { fill: '#3a3f55', sw: 5 });
  // ceiling lamps
  for (const x of [120, 960]) s += rect(x - 80, 270, 160, 26, { fill: '#e9e4d8', sw: 5 }) + flat(`M${x - 80},296 L${x - 160},520 L${x + 160},520 L${x + 80},296 Z`, 'rgba(255,240,190,0.08)');
  // the big screen
  s += at({ x: 540, y: 640 }, rect(-420, -260, 840, 520, { fill: '#2a2932', r: 18, sw: 8 }) + rect(-390, -232, 780, 464, { fill: screenOn ? '#101428' : '#1a1a22', r: 8, sw: 5 }) +
    (screenOn ? `<g>${screen}</g>` : '') + flat('M-380,-222 L-300,-222 L-380,-120 Z', '#fff', 0.08));
  // side clocks (no text), a status light column
  s += at({ x: 60, y: 520 }, rect(-50, -110, 100, 220, { fill: '#2a2932', r: 10, sw: 6 }) + [0, 1, 2].map(i => circle(0, -60 + i * 60, 20, { fill: ['#7be36a', C.yellow, '#ff5d4d'][i], sw: 4, op: i === 0 ? 1 : 0.35 })).join(''));
  s += at({ x: 1020, y: 520 }, rect(-50, -110, 100, 220, { fill: '#2a2932', r: 10, sw: 6 }) + [0, 1, 2].map(i => circle(0, -60 + i * 60, 20, { fill: ['#7be36a', C.yellow, '#ff5d4d'][i], sw: 4, op: i === 0 ? 1 : 0.35 })).join(''));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#3a3942', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  if (glow) s += rect(X0, -300, XW, H + 600, { fill: `rgba(255,236,170,${0.12 * glow})`, stroke: 'none' });
  return s;
}

// a console desk front (origin: centre of the desk top edge), with a monitor and knobs. Drawn in front of seated people.
export function consoleDesk(w = 1100, h = 420, { screens = 3, t = 0, lit = 1 } = {}) {
  let s = path(`M${-w / 2 - 20},0 L${w / 2 + 20},0 L${w / 2},${h} L${-w / 2},${h} Z`, { fill: '#6d7088', sw: 7 });
  s += rect(-w / 2 - 30, -26, w + 60, 34, { fill: '#8d90a8', sw: 7, r: 8 });
  s += flat(`M${-w / 2 + 20},60 H${w / 2 - 20} V${h - 30} H${-w / 2 + 20} Z`, 'rgba(0,0,0,0.12)');
  for (let i = 0; i < 9; i++) s += circle(-w / 2 + 80 + i * (w - 160) / 8, 40, 10, { fill: [C.red, C.yellow, '#7be36a'][i % 3], sw: 4, op: 0.5 + 0.5 * lit * (Math.sin(t * 3 + i * 1.7) > 0 ? 1 : 0.3) });
  return s;
}

// a flat monitor standing on the desk (origin: bottom centre)
export function deskMonitor({ w = 220, h = 150, content = '', color = '#2a2932' } = {}) {
  return rect(-14, -40, 28, 40, { fill: color, sw: 5 }) + rect(-60, -10, 120, 14, { fill: color, sw: 5, r: 4 }) + rect(-w / 2, -40 - h, w, h, { fill: color, sw: 6, r: 8 }) +
    rect(-w / 2 + 12, -28 - h, w - 24, h - 24, { fill: '#123048', sw: 4, r: 4 }) + at({ x: 0, y: -40 - h / 2 }, content);
}

// a small office corner in the factory: partition wall, wall calendar spot, filing cabinet (floorY = floor line)
export function officeCorner({ t = 0, floorY = 1240, lamp = 1 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#d8d2c2', stroke: 'none' });
  s += rect(X0, floorY - 280, XW, 280, { fill: '#c9c1ae', stroke: 'none' }) + rect(X0, floorY - 290, XW, 16, { fill: '#e9e4d8', sw: 5 });
  // framed picture of a rocket and a small window strip
  s += at({ x: 560, y: 390 }, rect(-80, -60, 160, 120, { fill: '#9fd6ee', sw: 7 }) + rect(-80, 20, 160, 40, { fill: '#e8d8a8', stroke: 'none' }) + at({ y: 30, s: 0.09 }, rect(-52, -900, 104, 900, { fill: '#f3efe4', sw: 30 })) + rect(-80, -60, 160, 120, { sw: 7 }));
  // shelf with binders
  s += at({ x: 860, y: 330 }, rect(-170, 0, 340, 18, { fill: C.woodDark, sw: 6 }) + [0, 1, 2, 3, 4, 5].map(i => rect(-150 + i * 50, -110 + (i % 2) * 14, 40, 110 - (i % 2) * 14, { fill: [C.blue, C.red, C.yellow, C.green, C.grey4, C.orange][i], sw: 5, r: 4 })).join(''));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#8f8676', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  return s;
}
