// Sets for "spacex-75-billion-ipo". Each is a full-frame background (wall/sky to floor). Origins are frame pixels.
import { W, H, C, INK, at, path, rect, circle, ellipse, line, flat, text, clamp, lerp, rnd, wob, ease, rays } from '../../../engine/core.js';
import { spacexLogo, nasdaqLogo } from './logos.js';

export const X0 = -260, XW = W + 520;

// The launch pad at dusk on the Texas coast: orange-pink sky with a low sun, the sea line, a concrete pad deck with
// a flame trench, the black launch tower on the right with its arms, floodlight masts, a fence and dunes.
// The rocket stands at (padX, padY) (drawn by the scene). floorY = pad deck front edge.
export function padSet({ t = 0, padX = 540, padY = 1120, towerX = 800, dusk = 1 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#f4b27a', stroke: 'none' });
  // sky bands
  s += rect(X0, -300, XW, 520, { fill: '#e98a6a', stroke: 'none' }) + rect(X0, 220, XW, 260, { fill: '#f19f74', stroke: 'none' }) + rect(X0, 480, XW, 280, { fill: '#f7c08a', stroke: 'none' });
  s += rays(300, 880, 140, 1500, 18, '#fff1c9', t * 2, 0.18);
  // sun on the horizon and a few drawn clouds
  s += circle(300, 880, 120, { fill: '#ffe4a3', sw: 6 }) + circle(300, 880, 86, { fill: '#fff3cc', stroke: 'none' });
  for (const [x, y, k] of [[140, 360, 1], [880, 250, 0.8], [700, 560, 0.6]]) {
    const dx = wob(t, 0.08, x) * 14;
    s += at({ x: x + dx, y, s: k }, path('M-150,30 C-160,-10 -110,-40 -70,-24 C-50,-70 30,-74 50,-30 C90,-50 150,-20 140,30 Z', { fill: '#fde6cf', sw: 6 }) + flat('M-140,30 C-60,14 60,14 140,30 Z', 'rgba(232,137,58,0.25)'));
  }
  // the sea and the far shore
  s += rect(X0, 880, XW, 80, { fill: '#5d8fb0', stroke: 'none' }) + line(X0, 880, X0 + XW, 880, { sw: 6 });
  for (let i = 0; i < 9; i++) { const x = -200 + i * 170 + (t * 20 % 170); s += path(`M${x},${910 + (i % 3) * 14} q20,-10 40,0`, { stroke: '#cfe6f2', sw: 4, op: 0.8 }); }
  s += path(`M${X0},960 C200,930 420,950 640,935 C820,925 980,945 ${X0 + XW},930 L${X0 + XW},1010 L${X0},1010 Z`, { fill: '#e2c48e', sw: 6 });
  // floodlight masts (left and far right)
  for (const [x, h] of [[90, 560], [1010, 480]]) {
    s += line(x, 1010, x, 1010 - h, { sw: 9 }) + line(x, 1010, x, 1010 - h, { sw: 3, stroke: '#8d8a86' });
    s += rect(x - 46, 1010 - h - 54, 92, 54, { fill: '#4a4950', sw: 6, r: 6 });
    for (const dx of [-24, 0, 24]) s += circle(x + dx, 1010 - h - 27, 9, { fill: '#fff6c8', sw: 3, op: 0.6 + 0.4 * dusk });
  }
  // ground behind the pad, a chain fence
  s += rect(X0, 1000, XW, 140, { fill: '#c9b48a', stroke: 'none' }) + line(X0, 1000, X0 + XW, 1000, { sw: 6 });
  for (let x = -240; x < W + 260; x += 60) s += line(x, 1000, x, 1050, { sw: 4, op: 0.55 });
  s += line(X0, 1012, X0 + XW, 1012, { sw: 4, op: 0.55 }) + line(X0, 1036, X0 + XW, 1036, { sw: 4, op: 0.55 });
  // the launch tower: black steel lattice with an orange crown light and two arms reaching to the rocket
  const th = 1000, tw = 120;
  s += rect(towerX - tw / 2, padY - th, tw, th, { fill: '#2f2e36' });
  for (let y = padY - th + 40; y < padY; y += 80) s += path(`M${towerX - tw / 2},${y} L${towerX + tw / 2},${y + 70} M${towerX + tw / 2},${y} L${towerX - tw / 2},${y + 70}`, { stroke: '#5b5a62', sw: 5 }) + line(towerX - tw / 2, y, towerX + tw / 2, y, { sw: 4 });
  s += rect(towerX - tw / 2 - 16, padY - th - 40, tw + 32, 44, { fill: '#24232b', r: 6 }) + circle(towerX, padY - th - 58, 14, { fill: '#ff6a3d', sw: 5, op: 0.6 + 0.4 * Math.abs(Math.sin(t * 3)) });
  return s;
}

// The pad deck in front: concrete slab with the flame trench, painted lines and pipes. Drawn after the rocket's
// bottom part if the rocket should sit "in" it; floorY = deck top.
export function padDeck({ floorY = 1120 } = {}) {
  let s = rect(X0, floorY, XW, H - floorY + 300, { fill: '#b7b2a6', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += rect(X0, floorY, XW, 30, { fill: '#a19c90', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 220) s += line(x, floorY + 30, x - 120, H + 100, { sw: 4, op: 0.25 });
  s += line(X0, floorY + 260, X0 + XW, floorY + 260, { sw: 4, op: 0.25 });
  // the painted pad mark far in front: a wide ring with a cross, seen flat
  s += ellipse(540, floorY + 640, 470, 130, { stroke: 'rgba(255,255,255,0.55)', sw: 22 }) + ellipse(540, floorY + 640, 470, 130, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  s += path(`M380,${floorY + 590} L700,${floorY + 690} M700,${floorY + 590} L380,${floorY + 690}`, { stroke: 'rgba(255,255,255,0.55)', sw: 22 });
  // yellow safety stripe along the deck front
  for (let x = -240; x < W + 260; x += 120) s += path(`M${x},${floorY + 8} l60,0 l-20,16 l-60,0 Z`, { fill: C.yellow, stroke: 'none', op: 0.85 });
  return s;
}

// a launch mount under the rocket (origin: deck top at the rocket axis)
export function launchMount({ w = 300 } = {}) {
  return rect(-w / 2, -24, w, 48, { fill: '#6d6b72', sw: 7, r: 6 }) + path(`M${-w / 2 + 24},-24 L${-70},-110 M${w / 2 - 24},-24 L70,-110`, { sw: 14 }) +
    path(`M${-w / 2 + 24},-24 L${-70},-110 M${w / 2 - 24},-24 L70,-110`, { sw: 5, stroke: '#a9a6a0' }) + rect(-90, -122, 180, 22, { fill: '#4a4950', sw: 6, r: 4 });
}

// Times Square at dusk around the Nasdaq tower: a tall rounded corner building whose whole front is one curved video
// screen (content drawn into a w x h box centred at (towerX, screenY)), the Nasdaq sign on its crown, neighbouring
// buildings with blank coloured billboards and lit windows, a street with a yellow cab and a crowd line.
export function timesSquare({ t = 0, towerX = 540, screen = '', screenW = 560, screenH = 780, screenY = 700, floorY = 1260 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#3a3f6e', stroke: 'none' });
  s += rect(X0, -300, XW, 500, { fill: '#2e3260', stroke: 'none' }) + rect(X0, 500, XW, 400, { fill: '#4a4f80', stroke: 'none' });
  // stars
  for (let i = 0; i < 18; i++) s += circle(rnd(i * 3.3) * W, 120 + rnd(i * 7.7) * 300, 3, { fill: '#fffbe6', stroke: 'none', op: 0.4 + 0.4 * Math.abs(Math.sin(t * 2 + i)) });
  // neighbouring buildings (left and right), with billboards of plain colour and lit windows
  const bldg = (x, w, top, col, boards) => {
    let b = rect(x, top, w, floorY - top + 20, { fill: col });
    for (let yy = top + 40; yy < floorY - 60; yy += 70) for (let xx = x + 24; xx < x + w - 40; xx += 56) b += rect(xx, yy, 26, 36, { fill: rnd(xx * 0.37 + yy * 0.11) > 0.45 ? '#ffe6a0' : '#2a2d4a', stroke: 'none', op: 0.9 });
    for (const [by, bh, bc, wob2] of boards) {
      b += rect(x + 16, by, w - 32, bh, { fill: bc, sw: 6, r: 6 });
      b += rect(x + 30, by + 14, (w - 60) * (0.5 + 0.3 * Math.sin(t * 1.5 + wob2)), 18, { fill: 'rgba(255,255,255,0.55)', stroke: 'none', r: 8 });
      b += circle(x + w - 60, by + bh - 40, 22, { fill: 'rgba(255,255,255,0.4)', stroke: 'none' });
    }
    return b;
  };
  s += bldg(-160, 360, 120, '#5b4a6e', [[300, 220, '#e8893a', 1], [620, 180, '#3d8f8a', 2]]);
  s += bldg(870, 360, 60, '#4a5a7a', [[260, 260, '#d9483b', 3], [640, 200, '#f6c945', 4]]);
  // the tower: rounded corner building, screen wrapping its front
  const tw = screenW + 120, tx = towerX - tw / 2, top = screenY - screenH / 2 - 190;
  s += path(`M${tx},${floorY} L${tx},${top + 60} Q${tx},${top} ${towerX},${top - 20} Q${tx + tw},${top} ${tx + tw},${top + 60} L${tx + tw},${floorY} Z`, { fill: '#5d6a8a' });
  s += flat(`M${towerX + tw * 0.28},${top} L${tx + tw - 8},${top + 60} L${tx + tw - 8},${floorY} L${towerX + tw * 0.28},${floorY} Z`, 'rgba(0,0,0,0.18)');
  // crown sign with the Nasdaq wordmark
  s += rect(towerX - 250, top + 40, 500, 110, { fill: '#fbf8f0', r: 14 }) + at({ x: towerX + 20, y: top + 95 }, nasdaqLogo(56));
  // the curved screen
  s += rect(towerX - screenW / 2 - 14, screenY - screenH / 2 - 14, screenW + 28, screenH + 28, { fill: '#1c1b22', r: 22 });
  s += `<clipPath id="tsq"><rect x="${towerX - screenW / 2}" y="${screenY - screenH / 2}" width="${screenW}" height="${screenH}" rx="12"/></clipPath>`;
  s += `<g clip-path="url(#tsq)">` + rect(towerX - screenW / 2, screenY - screenH / 2, screenW, screenH, { fill: '#0f1a3a', stroke: 'none' }) + at({ x: towerX, y: screenY }, screen) +
    flat(`M${towerX - screenW / 2},${screenY - screenH / 2} L${towerX - screenW / 2 + 140},${screenY - screenH / 2} L${towerX - screenW / 2},${screenY - screenH / 2 + 300} Z`, '#fff', 0.07) + `</g>`;
  for (let i = 1; i < 6; i++) s += line(towerX - screenW / 2 + i * screenW / 6, screenY - screenH / 2, towerX - screenW / 2 + i * screenW / 6, screenY + screenH / 2, { stroke: 'rgba(0,0,0,0.18)', sw: 2 });
  // street: pavement, road, a yellow cab
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#55576a', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  s += rect(X0, floorY, XW, 40, { fill: '#8d8a86', stroke: 'none' }) + line(X0, floorY + 40, X0 + XW, floorY + 40, { sw: 5 });
  for (let x = -240; x < W + 260; x += 200) s += rect(x, floorY + 300, 110, 18, { fill: '#e9e4d8', stroke: 'none', op: 0.8 });
  return s;
}

// a yellow cab, side view, origin = bottom centre (wheels on y = 0), facing right
export function cab({ t = 0 } = {}) {
  let s = path('M-200,-50 L-200,-110 L-120,-120 L-70,-180 L80,-180 L130,-120 L200,-110 L200,-50 Z', { fill: '#f6c945' });
  s += path('M-58,-168 L70,-168 L112,-122 L-100,-122 Z', { fill: '#bfe3f2', sw: 5 }) + line(6, -168, 6, -122, { sw: 5 });
  s += rect(-36, -214, 72, 34, { fill: '#fbf8f0', sw: 5, r: 6 });
  for (let x = -180; x < 180; x += 40) s += rect(x, -86, 20, 14, { fill: INK, stroke: 'none' });
  for (const x of [-120, 120]) s += circle(x, -40, 40, { fill: '#2a2932' }) + circle(x, -40, 16, { fill: '#8d8a86', sw: 4 });
  return s;
}
