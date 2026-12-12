// Full-frame sets for "nvidia-h20-no-backdoors". Each returns the background of a shot in frame
// coordinates (1080 x 1920, with overscan for camera moves). Characters and foreground props are drawn by the scenes.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, wob, rnd, lerp, clamp } from '../../../engine/core.js';
import { skyline, bigWindow, curtain, plant, wallClock, sconce, hangingLamp } from '../../../engine/props/office.js';
import { wallCalendar } from '../../../engine/props/stagecraft.js';
import { domeBuilding, deskFlag, crate, shelving, h20 } from './sets.js';

const X0 = -260, XW = W + 520;        // overscan

// ---------------------------------------------------------------------------------------------------------
// Export checkpoint (outdoors, side view). floorY = road edge. t = time (clouds, flag).
export function checkpointSet({ t = 0, floorY = 1250, dusk = 0, signBob = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#bfe3f2', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V420 Q${W / 2},560 ${X0},420 Z`, '#d6eef8', 0.7);
  // clouds
  for (const [cx, cy, sc, sp] of [[140, 330, 1, 9], [780, 250, 1.3, 6], [1100, 470, 0.8, 11]]) {
    const x = ((cx + t * sp + 300) % (W + 600)) - 300;
    s += at({ x, y: cy, s: sc }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill: '#fbf8f0', sw: 6 }));
  }
  // distant hills and the far road sign
  s += path(`M${X0},980 C80,880 240,900 380,950 C520,860 700,870 820,930 C920,880 1100,900 ${X0 + XW},950 V${floorY} H${X0} Z`, { fill: '#a7c98a', sw: 6 });
  s += path(`M${X0},1060 C160,1010 420,1040 640,1050 C820,1020 1000,1030 ${X0 + XW},1060 V${floorY} H${X0} Z`, { fill: '#8fba6e', sw: 6 });
  for (const [x, y, r] of [[60, 1010, 50], [150, 1000, 64], [990, 1000, 56], [1080, 1012, 44]]) s += line(x, y, x, y + 60, { sw: 8, stroke: C.brownDark }) + circle(x, y, r, { fill: '#5e9a4a', sw: 6 });
  // the far road sign: a plain arrow pointing on down the road (no lettering)
  s += line(520, 1100, 520, 900 - signBob, { sw: 8 }) + at({ x: 520, y: 880 - signBob, r: signBob * 0.15 }, rect(-80, -40, 190, 70, { fill: C.greenDark, r: 8, sw: 6 }) + path('M-40,-5 H50 M28,-24 L54,-5 L28,14', { stroke: '#fff', sw: 9 }));
  // ground: verge + road
  s += rect(X0, floorY - 70, XW, 70, { fill: '#7fae5e', stroke: 'none' }) + line(X0, floorY - 70, X0 + XW, floorY - 70, { sw: 6 });
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#6d6b72', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let x = -200; x < W + 200; x += 220) s += rect(x, floorY + 190, 120, 22, { fill: '#e8e2d0', stroke: 'none', r: 6 });
  s += rect(X0, floorY + 420, XW, 400, { fill: '#5d5b62', stroke: 'none' });
  // booth (right)
  s += at({ x: 960, y: floorY }, rect(-150, -470, 300, 470, { fill: '#e9e4d8', sw: 7 }) + rect(-170, -520, 340, 60, { fill: C.blueDark, r: 6 }) +
    text('EXPORTS', 0, -478, { size: 42, font: 'print', fill: '#fff' }) +
    rect(-110, -420, 200, 160, { fill: '#bfe3f2', r: 6 }) + flat('M-90,-280 L-40,-420 L-10,-420 L-60,-280 Z', '#fff', 0.4) + rect(-130, -260, 240, 20, { fill: C.grey2, r: 4 }) +
    rect(-110, -220, 200, 200, { fill: 'rgba(0,0,0,0.1)', stroke: 'none' }) + line(-150, -100, 150, -100, { sw: 4, op: 0.3 }));
  // U.S. flag on a pole behind the booth
  s += at({ x: 640, y: floorY - 70 }, deskFlag({ kind: 'us', t, pole: 760, w: 250, h: 160 }));
  return s;
}

// The striped boom of the checkpoint (drawn over the characters). Origin of the post: (px, floorY).
// down 0..1: 0 = straight up, 1 = across the road (pointing left).
export function checkpointGate({ px = 830, floorY = 1250, down = 0, len = 520, light = null } = {}) {
  const a = lerp(90, 0, clamp(down, -0.1, 1.1));          // degrees above the horizontal, pointing left
  let boom = rect(-len, -18, len, 36, { fill: '#fbf8f0', r: 16 });
  for (let x = -len + 30; x < -40; x += 110) boom += rect(x, -18, 55, 36, { fill: C.red, stroke: 'none' });
  boom += rect(-len, -18, len, 36, { r: 16 }) + circle(-len + 30, 0, 10, { fill: C.yellow, sw: 4 });
  let s = rect(px - 44, floorY - 250, 88, 250, { fill: C.grey4, r: 8 }) + rect(px - 58, floorY - 24, 116, 30, { fill: C.grey5, r: 6 });
  s += at({ x: px, y: floorY - 205, r: a }, boom) + circle(px, floorY - 205, 26, { fill: C.grey2, sw: 6 });
  const lit = light ?? (down > 0.5 ? 'red' : 'green');
  s += rect(px - 26, floorY - 160, 52, 100, { fill: C.grey6, r: 10, sw: 5 }) + circle(px, floorY - 134, 15, { fill: lit === 'red' ? '#ff5d4d' : '#5a2a2a', sw: 4 }) + circle(px, floorY - 88, 15, { fill: lit === 'green' ? '#7be36a' : '#2f4a2a', sw: 4 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Washington office: pale blue walls, wainscot, a tall window onto a domed building, navy curtains, flag,
// bookshelf. floorY = where the carpet starts.
export function washingtonOffice({ t = 0, floorY = 1240, winX = 560, winY = 560, winW = 440, winH = 520, flagX = 140, shelfX = 900 } = {}) {
  const wall = '#c9d3dc', wainTop = floorY - 320;
  let s = rect(X0, -300, XW, floorY + 300, { fill: wall, stroke: 'none' });
  for (let x = -240; x < W + 260; x += 120) s += rect(x, -300, 4, wainTop + 300, { fill: 'rgba(255,255,255,0.35)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V250 Q${W / 2},360 ${X0},250 Z`, 'rgba(0,0,0,0.06)');
  s += rect(X0, 214, XW, 30, { fill: '#f1ece0', sw: 5 }) + rect(X0, 244, XW, 10, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' });
  s += rect(X0, wainTop, XW, floorY - wainTop, { fill: '#eae4d6', stroke: 'none' }) + rect(X0, wainTop - 14, XW, 20, { fill: '#f6f1e6', sw: 5 });
  for (let x = -220; x < W + 220; x += 200) s += rect(x, wainTop + 36, 160, floorY - wainTop - 80, { stroke: 'rgba(0,0,0,0.16)', sw: 4, r: 4 });
  // window with a dome view
  const view = at({ x: 0, y: winH / 2 + 10 }, rect(-winW, -110, winW * 2, 140, { fill: '#9fc07e', stroke: 'none' }) + at({ x: 30, y: -96, s: 0.62 }, domeBuilding({ w: 560 })) +
    path(`M${-winW},-90 C-120,-120 120,-120 ${winW},-90 V40 H${-winW} Z`, { fill: '#86ad66', stroke: 'none' }));
  const cloud = at({ x: -winW * 0.2 + wob(t, 0.2, 3) * 10, y: -winH * 0.3 }, path('M-70,14 C-80,-12 -50,-32 -30,-22 C-24,-46 20,-48 28,-24 C52,-36 82,-12 66,14 Z', { fill: '#fbf8f0', sw: 5 }));
  s += at({ x: winX, y: winY }, bigWindow(winW, winH, { sky: '#cfe8f4', view: cloud + view, cols: 2, frame: '#f4efe4' }));
  s += at({ x: winX - winW / 2 - 50, y: winY - winH / 2 - 50 }, curtain(winH + 150, 120, { side: -1, color: '#2c4a78' }));
  s += at({ x: winX + winW / 2 + 50, y: winY - winH / 2 - 50 }, curtain(winH + 150, 120, { side: 1, color: '#2c4a78' }));
  s += rect(winX - winW / 2 - 130, winY - winH / 2 - 72, winW + 260, 18, { fill: '#c8a24a', r: 8 });
  // bookshelf
  if (shelfX !== null) {
    let b = rect(-120, -560, 240, 560, { fill: '#7a4a2c', r: 4 });
    for (let r = 0; r < 4; r++) {
      const y = -530 + r * 130;
      b += rect(-104, y, 208, 112, { fill: '#5c3a26', stroke: 'none' });
      let x = -100; let i = 0;
      while (x < 96) { const bw = 16 + rnd(r * 9 + i) * 16, bh = 70 + rnd(r * 7 + i * 3) * 34; b += rect(x, y + 112 - bh, bw, bh, { fill: [C.red, C.blueDark, '#d9b25a', C.greenDark, '#e9e4d8'][(r + i) % 5], sw: 3 }); x += bw + 2; i++; }
      b += rect(-112, y + 110, 224, 12, { fill: '#8a5a3a', sw: 4 });
    }
    s += at({ x: shelfX, y: floorY }, b);
  }
  // flag
  if (flagX !== null) s += at({ x: flagX, y: floorY }, deskFlag({ kind: 'us', t, pole: 640, w: 230, h: 150 }));
  // carpet
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#2f3f63', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 60; y < H + 100; y += 90) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(255,255,255,0.05)', sw: 30 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Nvidia chip lab: light green-grey walls, a long window strip, shelves of chips, a server rack, cable trays.
export function labSet({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#d5e0d2', stroke: 'none' });
  s += rect(X0, -300, XW, 300, { fill: '#c4d1c0', stroke: 'none' }) + line(X0, 0, X0 + XW, 0, { sw: 6 });
  // ceiling lights
  for (const x of [120, 540, 960]) s += rect(x - 120, 0, 240, 24, { fill: '#fbf8f0', sw: 5 }) + flat(`M${x - 110},24 L${x + 110},24 L${x + 200},420 L${x - 200},420 Z`, '#fffbe6', 0.18);
  // wall stripe in brand-ish green (our own)
  s += rect(X0, 620, XW, 26, { fill: C.green, stroke: 'none' }) + line(X0, 620, X0 + XW, 620, { sw: 4 }) + line(X0, 646, X0 + XW, 646, { sw: 4 });
  // shelves with chip boxes (left)
  for (const [y, n] of [[330, 5], [500, 4]]) {
    s += rect(-60, y, 380, 18, { fill: C.grey3, sw: 5 });
    for (let i = 0; i < n; i++) s += at({ x: -20 + i * 76, y }, rect(0, -78 + (i % 2) * 10, 64, 78 - (i % 2) * 10, { fill: [C.navy, '#2f8a4a', C.grey5, '#2f8a4a', C.navy][i], sw: 4 }) + rect(10, -60 + (i % 2) * 10, 44, 10, { fill: C.green, stroke: 'none' }));
  }
  // server rack (right) with blinking lights
  s += at({ x: 920, y: floorY }, rect(-130, -900, 260, 900, { fill: C.grey6, r: 6 }) + (() => {
    let r = '';
    for (let i = 0; i < 14; i++) { const y = -870 + i * 60; r += rect(-110, y, 220, 48, { fill: C.grey5, sw: 4 }); for (let k = 0; k < 4; k++) { const on = Math.sin(t * (3 + k) + i * 1.7 + k) > 0.2; r += circle(-80 + k * 24, y + 24, 6, { fill: on ? (k % 2 ? '#7be36a' : C.yellow) : '#3a3942', stroke: 'none' }); } r += rect(30, y + 14, 66, 20, { fill: '#2a2932', stroke: 'none' }); }
    return r;
  })());
  // cable tray
  s += rect(X0, 140, XW, 26, { fill: C.grey2, sw: 5 });
  for (let x = -200; x < W + 200; x += 70) s += path(`M${x},166 q20,40 40,0`, { stroke: ['#5b5a60', '#3a3942', '#77767e'][Math.abs(x / 70 | 0) % 3], sw: 6 });
  // floor
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#a9b3ad', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -260; x < W + 300; x += 180) s += line(x, floorY, x - 160, H + 100, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  s += rect(X0, floorY, XW, 30, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Warehouse with tall shelving full of H20 crates. dim 0..1 darkens it (dusty, unsold). cob = cobwebs.
export function warehouseSet({ t = 0, floorY = 1260, dim = 0, cob = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#b8b0a0', stroke: 'none' });
  // corrugated wall
  for (let x = -260; x < W + 300; x += 46) s += rect(x, -300, 20, floorY + 300, { fill: 'rgba(0,0,0,0.07)', stroke: 'none' });
  // roof trusses
  s += path(`M${X0},120 L${W / 2},-40 L${X0 + XW},120`, { sw: 16, stroke: C.grey5 });
  for (let x = -200; x < W + 200; x += 160) s += line(x, 120 - Math.abs(x - W / 2) * -0 - 20, x + 80, 40, { sw: 7, stroke: C.grey5 });
  s += line(X0, 130, X0 + XW, 130, { sw: 12, stroke: C.grey5 });
  // shelving with crates
  const lv = [0, 300, 600];
  for (const [bx, seed] of [[-120, 1], [560, 7]]) {
    s += at({ x: bx, y: floorY - 6 }, shelving({ w: 640, h: 880, levels: lv }));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      if (r === 0 && c === 1 && bx > 0) continue;
      const w = 130 + rnd(seed + r * 4 + c) * 20, h = 120 + rnd(seed + r * 9 + c * 2) * 40;
      s += at({ x: bx + 80 + c * 160, y: floorY - 6 - lv[r] - (r ? 4 : 0) }, crate({ w, h, label: 'H20' }));
      if (r === 2 && c % 2 === 0) s += at({ x: bx + 80 + c * 160, y: floorY - 10 - lv[r] - h - 4 }, crate({ w: w * 0.8, h: 90, label: 'H20' }));
    }
  }
  // cobwebs in the corners of the shelves
  if (cob > 0) for (const [x, y] of [[-110, floorY - 880], [1180, floorY - 880], [520, floorY - 610]]) {
    const k = cob;
    s += at({ x, y, s: k, op: 0.8 }, path('M0,0 L120,0 M0,0 L0,120 M0,0 L96,70 M0,0 L60,104 M30,0 Q30,22 0,30 M70,0 Q60,52 0,70 M110,0 Q96,86 0,110', { stroke: '#fbf8f0', sw: 3 }));
  }
  // hanging lamps
  for (const x of [200, 860]) s += at({ x, y: 130 }, hangingLamp({ drop: 120, on: 1 - dim * 0.7, cone: 900, coneW: 560 }));
  // floor
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#8d8a86', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  s += rect(X0, floorY + 140, XW, 18, { fill: C.yellow, stroke: 'none', op: 0.8 });
  for (let x = -200; x < W + 200; x += 260) s += rect(x, floorY + 300, 4, 600, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' });
  if (dim > 0) s += rect(X0, -300, XW, H + 600, { fill: '#1d1b28', stroke: 'none', op: 0.32 * dim });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Beijing regulator office: sage walls, a wide window onto a generic skyline, red flag on a stand, filing
// cabinets, wall clock. Generic and respectful: no caricature, no real emblem.
export function regulatorOffice({ t = 0, floorY = 1240, winX = 560, winY = 600, winW = 640, winH = 460, flagX = 900, clockX = 170 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#c7d3c9', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V250 Q${W / 2},360 ${X0},250 Z`, 'rgba(0,0,0,0.06)');
  s += rect(X0, 230, XW, 22, { fill: '#a9b8ad', sw: 5 });
  s += rect(X0, floorY - 200, XW, 200, { fill: '#9fb0a3', stroke: 'none' }) + line(X0, floorY - 200, X0 + XW, floorY - 200, { sw: 5 });
  const view = at({ x: -winW / 2 - 30, y: winH / 2 + 4 }, skyline(winW + 60, winH * 0.75, { seed: 21, far: '#b9c2cf', near: '#8a95a8', tower: false, litShare: 0.25 }));
  s += at({ x: winX, y: winY }, bigWindow(winW, winH, { sky: '#e3ecef', view, cols: 4, frame: '#eef0ea', transom: false }));
  s += rect(winX - winW / 2 - 40, winY + winH / 2 + 20, winW + 80, 20, { fill: '#eef0ea', sw: 5 });
  // vertical blinds pulled to the sides
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) s += rect(winX + sx * (winW / 2 + 10 - i * 26) - 12, winY - winH / 2 - 30, 24, winH + 40, { fill: '#f4f1e8', sw: 4 });
  if (clockX !== null) s += at({ x: clockX, y: 420 }, wallClock(t, { r: 80, hour: 10.2, minute: 9 }));
  // filing cabinet
  s += at({ x: 120, y: floorY }, rect(-90, -360, 180, 360, { fill: '#8d98a3', r: 6 }) + [0, 1, 2].map(i => rect(-74, -340 + i * 114, 148, 96, { fill: '#a3adb7', sw: 4, r: 4 }) + rect(-24, -310 + i * 114, 48, 12, { fill: C.grey5, r: 6, stroke: 'none' })).join(''));
  if (flagX !== null) s += at({ x: flagX, y: floorY }, deskFlag({ kind: 'cn', t, pole: 640, w: 230, h: 150 }));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#8a6f57', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -260; x < W + 300; x += 120) s += line(x, floorY, x - 60, H + 100, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// Nvidia meeting room (dark, green accents) with a big wall screen. The scene puts content on the screen.
export function boardroomSet({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#3b4446', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 150) s += rect(x, -300, 70, floorY + 300, { fill: 'rgba(255,255,255,0.03)', stroke: 'none' });
  s += rect(X0, 250, XW, 14, { fill: C.green, stroke: 'none' });
  s += rect(X0, floorY - 60, XW, 60, { fill: '#2c3335', stroke: 'none' }) + line(X0, floorY - 60, X0 + XW, floorY - 60, { sw: 5 });
  s += at({ x: 980, y: floorY }, plant({ h: 420, sway: wob(t, 0.5, 2) }));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#2a3032', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}

// Nvidia security office: green-grey wall, a shield-and-padlock poster, a server window, desk lamp light.
export function securityOffice({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#cdd8cf', stroke: 'none' });
  s += rect(X0, 600, XW, 20, { fill: C.green, stroke: 'none' });
  // window into a server room
  s += at({ x: 300, y: 430 }, rect(-230, -170, 460, 300, { fill: '#1f2a2c', r: 6 }) + (() => {
    let r = '';
    for (let i = 0; i < 5; i++) { const x = -190 + i * 85; r += rect(x, -150, 64, 260, { fill: '#2f3a3c', sw: 4 }); for (let k = 0; k < 8; k++) r += circle(x + 16 + (k % 2) * 30, -130 + k * 30, 5, { fill: Math.sin(t * 4 + i * 2 + k * 1.3) > 0 ? '#7be36a' : '#34503a', stroke: 'none' }); }
    return r;
  })() + rect(-230, -170, 460, 300, { r: 6 }) + flat('M-200,130 L-120,-170 L-80,-170 L-160,130 Z', '#fff', 0.08) + rect(-250, 130, 500, 22, { fill: '#e9e4d8', r: 4 }));
  // shield poster
  s += at({ x: 820, y: 430 }, rect(-120, -160, 240, 300, { fill: '#fbf8f0', r: 6 }) + path('M0,-120 L80,-90 C80,-10 50,60 0,90 C-50,60 -80,-10 -80,-90 Z', { fill: C.green }) +
    rect(-30, -30, 60, 50, { fill: C.yellow, r: 6, sw: 5 }) + path('M-18,-30 V-50 A18,18 0 0 1 18,-50 V-30', { sw: 6 }) + text('SECURE', 0, 128, { size: 34, font: 'print' }));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#7c8a80', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  return s;
}

// Chinese tech company open office: bright, plants, monitors on the back wall, a whiteboard for the memo.
export function techOffice({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#efe6d2', stroke: 'none' });
  s += rect(X0, -300, XW, 260, { fill: '#e3d8bf', stroke: 'none' }) + line(X0, -40, X0 + XW, -40, { sw: 5 });
  for (const x of [200, 880]) s += rect(x - 100, -40, 200, 20, { fill: '#fbf8f0', sw: 4 });
  // big windows strip
  for (let i = 0; i < 4; i++) s += at({ x: -40 + i * 380, y: 300 }, rect(-150, -150, 300, 300, { fill: '#cfe8f4', sw: 6 }) + flat('M-120,150 L-40,-150 L0,-150 L-80,150 Z', '#fff', 0.35) + line(0, -150, 0, 150, { sw: 5 }));
  s += at({ x: 980, y: floorY }, plant({ h: 460, sway: wob(t, 0.5, 6), pot: '#e8893a' }));
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#b89a74', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -260; x < W + 300; x += 140) s += line(x, floorY, x, H + 100, { stroke: 'rgba(0,0,0,0.1)', sw: 4 });
  return s;
}
