// Full-frame sets for "samsung-phone-bonfire". Each returns the background of a shot in frame coordinates
// (1080 x 1920, with overscan for camera moves). Characters and foreground props are drawn by the scenes.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, textBlock, flat, at, wob, rnd, lerp, clamp } from '../../../engine/core.js';
import { bigWindow, curtain, plant, wallClock, execDesk } from '../../../engine/props/office.js';

const X0 = -300, XW = W + 600;        // overscan

// a little cumulus cloud, origin = centre
const cloud = (sc = 1, fill = '#fbf8f0') => at({ s: sc }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill, sw: 6 }));

// ---------------------------------------------------------------------------------------------------------
// The factory yard at Gumi, March 1995: grey-blue spring sky, wooded hills, the long factory hall with a
// sawtooth roof, rows of windows and a chimney, a banner across the front, a concrete yard.
// floorY = where the yard starts. t = time (clouds, banner ripple). dusk 0..1 tints the sky orange (fire light).
// banner = text on the banner (null = no banner). bannerY = its height on the wall.
export function factoryYard({ t = 0, floorY = 1180, dusk = 0, banner = null, bannerSize = 60, bannerDy = 250, hall = true, smokeStack = true } = {}) {
  const sky = dusk > 0 ? lerpHex('#c9dbe6', '#e9b27a', dusk) : '#c9dbe6';
  let s = rect(X0, -400, XW, floorY + 400, { fill: sky, stroke: 'none' });
  s += flat(`M${X0},-400 H${X0 + XW} V380 Q${W / 2},520 ${X0},380 Z`, dusk > 0 ? lerpHex('#dde9f0', '#f2c48c', dusk) : '#dde9f0', 0.8);
  for (const [cx, cy, sc, sp] of [[160, 250, 1, 7], [760, 180, 1.25, 5], [1050, 380, 0.8, 9]]) {
    const x = ((cx + t * sp + 300) % (W + 600)) - 300;
    s += at({ x, y: cy }, cloud(sc));
  }
  // hills: two layers with little trees
  const hy = floorY - 470;
  s += path(`M${X0},${hy + 60} C40,${hy - 90} 260,${hy - 60} 420,${hy + 10} C560,${hy - 120} 820,${hy - 110} 960,${hy - 10} C1060,${hy - 60} 1200,${hy - 30} ${X0 + XW},${hy + 20} V${floorY} H${X0} Z`, { fill: '#8fa98a', sw: 6 });
  s += path(`M${X0},${hy + 140} C120,${hy + 70} 360,${hy + 90} 520,${hy + 130} C700,${hy + 70} 900,${hy + 80} ${X0 + XW},${hy + 120} V${floorY} H${X0} Z`, { fill: '#7b9a72', sw: 6 });
  for (let i = 0; i < 14; i++) { const x = -150 + i * 105 + rnd(i) * 40, y = hy + 120 + rnd(i * 3) * 30; s += path(`M${x - 22},${y + 20} L${x},${y - 40} L${x + 22},${y + 20} Z`, { fill: '#5d7f55', sw: 5 }); }
  if (hall) {
    // the factory hall
    const top = floorY - 430, x0 = -120, x1 = 1200;
    if (smokeStack) s += rect(890, top - 300, 70, 330, { fill: '#b9a89a', sw: 6 }) + rect(882, top - 320, 86, 34, { fill: '#8d7f75', sw: 6 }) + line(890, top - 200, 960, top - 200, { sw: 4, op: 0.4 }) + line(890, top - 100, 960, top - 100, { sw: 4, op: 0.4 });
    // sawtooth roof
    let roof = `M${x0},${top}`;
    for (let x = x0; x < x1; x += 160) roof += ` L${x},${top - 90} L${x + 160},${top}`;
    s += path(roof + ` L${x1},${top + 20} L${x0},${top + 20} Z`, { fill: '#9aa4ad', sw: 6 });
    for (let x = x0; x < x1; x += 160) s += path(`M${x + 8},${top - 78} L${x + 8},${top - 8} L${x + 60},${top - 8} Z`, { fill: '#cfe6ef', sw: 4 });
    s += rect(x0, top, x1 - x0, floorY - top, { fill: '#e6e0d2' });
    s += rect(x0, top, x1 - x0, 26, { fill: '#c9c2b2', sw: 5 });
    // windows
    for (let x = -60; x < 1180; x += 150) {
      s += rect(x, top + 70, 110, 120, { fill: '#a9cbd8', r: 4, sw: 5 }) + line(x + 55, top + 70, x + 55, top + 190, { sw: 4 }) + line(x, top + 130, x + 110, top + 130, { sw: 4 }) +
        flat(`M${x + 10},${top + 180} L${x + 40},${top + 80} L${x + 52},${top + 80} L${x + 22},${top + 180} Z`, '#fff', 0.4);
    }
    // big loading door (right) and a small door (left)
    s += rect(760, floorY - 210, 260, 210, { fill: '#7d8a96', sw: 6 });
    for (let y = floorY - 190; y < floorY; y += 26) s += line(764, y, 1016, y, { sw: 3.5, op: 0.45 });
    s += rect(60, floorY - 170, 100, 170, { fill: '#5a6e82', sw: 6 }) + circle(140, floorY - 85, 7, { fill: C.yellow, sw: 3 });
    s += rect(x0, floorY - 40, x1 - x0, 40, { fill: '#b9b2a2', stroke: 'none' }) + line(x0, floorY - 40, x1, floorY - 40, { sw: 5 });
    if (banner) {
      const by = top + bannerDy, rip = wob(t, 1.2, 4) * 4;
      s += path(`M110,${by - 50} Q540,${by - 42 + rip} 970,${by - 50} L970,${by + 50} Q540,${by + 58 + rip} 110,${by + 50} Z`, { fill: '#fbf8f0', sw: 6 });
      s += line(110, by - 50, 90, by - 80, { sw: 5 }) + line(970, by - 50, 990, by - 80, { sw: 5 });
      s += text(banner, 540, by + bannerSize * 0.36 + rip * 0.5, { size: bannerSize, font: 'marker', fill: '#c8323a' });
    }
  }
  // yard (concrete, with expansion joints in perspective)
  s += rect(X0, floorY, XW, H - floorY + 400, { fill: '#a9a295', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let i = -6; i <= 6; i++) s += line(540 + i * 140, floorY, 540 + i * 420, H + 300, { sw: 4, op: 0.22 });
  for (const y of [floorY + 160, floorY + 420, floorY + 780]) s += line(X0, y, X0 + XW, y, { sw: 4, op: 0.22 });
  if (dusk > 0) s += rect(X0, -400, XW, H + 800, { fill: '#ff8a3a', stroke: 'none', op: 0.1 * dusk });
  return s;
}

// mix two #rrggbb colours
export function lerpHex(a, b, k) {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], clamp(k))).toString(16).padStart(2, '0')).join('');
}

// ---------------------------------------------------------------------------------------------------------
// The chairman's office in Seoul, winter 1995: warm wood panelling, a wide window onto a snowy city, a folding
// screen, a clock. floorY = carpet line. snow = time for falling snow outside.
export function chairmanOffice({ t = 0, floorY = 1240, winX = 540, winY = 600, winW = 700, winH = 520, clock = true } = {}) {
  let s = rect(X0, -400, XW, floorY + 400, { fill: '#c9a982', stroke: 'none' });
  // panelling
  for (let x = -280; x < 1380; x += 180) s += rect(x + 12, 140, 156, floorY - 480, { fill: '#c09d76', r: 4, sw: 4, stroke: 'rgba(28,27,34,0.35)' });
  s += rect(X0, floorY - 300, XW, 300, { fill: '#8a5a3a', stroke: 'none' }) + line(X0, floorY - 300, X0 + XW, floorY - 300, { sw: 6 });
  for (let x = -280; x < 1380; x += 180) s += rect(x + 16, floorY - 270, 148, 230, { fill: '#7a4e32', r: 4, sw: 4, stroke: 'rgba(28,27,34,0.4)' });
  // window onto a snowy city
  const view = (() => {
    let v = rect(-winW / 2, -winH / 2, winW, winH, { fill: '#9fb3c8', stroke: 'none' });
    for (let i = 0; i < 9; i++) { const bx = -winW / 2 + i * (winW / 8) - 20, bh = 120 + rnd(i * 2.3) * 220; v += rect(bx, winH / 2 - bh, winW / 8 - 6, bh + 10, { fill: i % 2 ? '#7f8ea3' : '#6f7d92', sw: 4 }); for (let r = 0; r < 4; r++) v += rect(bx + 14, winH / 2 - bh + 20 + r * 40, 18, 18, { fill: rnd(i * 7 + r) > 0.5 ? '#ffe6a0' : '#56637a', stroke: 'none' }); }
    // N Seoul-tower-like mast far behind? keep generic: a hill with a tower
    v += path(`M${-winW / 2},${winH / 2 - 160} Q${-winW / 4},${winH / 2 - 260} 0,${winH / 2 - 190} Q${winW / 4},${winH / 2 - 120} ${winW / 2},${winH / 2 - 170}`, { stroke: 'none', fill: 'none' });
    for (let i = 0; i < 40; i++) { const x = -winW / 2 + rnd(i * 3.7) * winW, y = ((rnd(i * 1.3) * winH + t * (40 + rnd(i) * 30)) % winH) - winH / 2; v += circle(x + Math.sin(t + i) * 8, y, 4 + rnd(i) * 3, { fill: '#fff', stroke: 'none', op: 0.9 }); }
    return v;
  })();
  s += at({ x: winX, y: winY }, bigWindow(winW, winH, { sky: '#9fb3c8', view, cols: 3, frame: '#e9e2d2' }));
  s += at({ x: winX - winW / 2 - 70, y: winY - winH / 2 - 40 }, curtain(winH + 130, 130, { color: '#7d2e3a', side: -1 })) + at({ x: winX + winW / 2 + 70, y: winY - winH / 2 - 40 }, curtain(winH + 130, 130, { color: '#7d2e3a', side: 1 }));
  if (clock) s += at({ x: 120, y: 330 }, wallClock(t, { r: 70 }));
  // carpet
  s += rect(X0, floorY, XW, H - floorY + 400, { fill: '#6e2f30', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += rect(X0, floorY + 260, XW, 30, { fill: '#5a2425', stroke: 'none' });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// A small Korean phone shop / street stall in 1995 (for the market-share shot): a counter with a glass case
// of phones, a shop sign, posters. floorY = floor line.
export function phoneShop({ t = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -400, XW, floorY + 400, { fill: '#e7dcc4', stroke: 'none' });
  // tiled wall stripe + shelves
  s += rect(X0, 140, XW, 60, { fill: '#2c4a78', stroke: 'none' }) + line(X0, 140, X0 + XW, 140, { sw: 6 }) + line(X0, 200, X0 + XW, 200, { sw: 6 });
  s += rect(X0, floorY, XW, H - floorY + 400, { fill: '#b8a990', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let x = -300; x < 1400; x += 120) s += line(x, floorY, x - 200, H + 300, { sw: 4, op: 0.2 });
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// A stage / big screen for the 2012 world ranking: dark hall, spotlights, a screen frame.
export function rankingHall({ t = 0, floorY = 1260 } = {}) {
  let s = rect(X0, -400, XW, floorY + 400, { fill: '#1f2a44', stroke: 'none' });
  for (let i = 0; i < 7; i++) s += path(`M${-200 + i * 260},-400 L${-120 + i * 260},-400 L${-10 + i * 260},${floorY} L${-330 + i * 260},${floorY} Z`, { fill: 'rgba(255,255,255,0.03)', stroke: 'none' });
  s += rect(X0, floorY, XW, H - floorY + 400, { fill: '#2a2932', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += rect(X0, floorY, XW, 40, { fill: '#3a3942', stroke: 'none' });
  return s;
}
