// Props and sets for the middle shots of "spacex-75-billion-ipo" (filing, xai, starlink, demand, price, slice, raised).
// Every function returns an SVG string. Sets are full-frame (origins are frame pixels); props are drawn around the
// local origin named in their comment. Animated props take a time or a 0..1 progress, never a clock of their own.
import { W, H, C, INK, at, path, rect, circle, ellipse, line, flat, text, clamp, lerp, rnd, wob, ease, ramp, rays, clipRect, clipPathD } from '../../../engine/core.js';
import { tone, ARM_W } from '../../../engine/character.js';
import { bill, coin, MONEY } from '../../../engine/props/money.js';
import { skyline } from '../../../engine/props/office.js';
import { spacexLogo, nasdaqLogo, xaiLogo } from './logos.js';

const X0 = -260, XW = W + 520;
const P = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;

// An extra arm line in frame coordinates, for arms that must be drawn over furniture in front of the character
// (the rig draws arms inside the figure). From (x1,y1) to (x2,y2), bulging sideways by `bulge`; w = line width.
export function armLine(x1, y1, x2, y2, { w = ARM_W, bulge = 30 } = {}) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bulge, cy = (y1 + y2) / 2 + (dx / L) * bulge;
  return path(`M${P(x1, y1)} Q${P(cx, cy)} ${P(x2, y2)}`, { sw: w });
}

// ================================================================== 1. filing
// A lawyer's office late at night: navy panelled wall, a window on the lit city and the moon, a shelf of fat
// binders, a clock just before midnight, and the big desk top that fills the lower frame (top edge at deskY).
export function nightOffice({ t = 0, deskY = 820 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#2c3452', stroke: 'none' });
  // wall panels
  for (let x = -120; x < W + 200; x += 260) s += rect(x, 300, 220, deskY - 330, { stroke: 'rgba(0,0,0,0.25)', sw: 5, r: 6 }) + line(x + 8, 308, x + 212, 308, { stroke: 'rgba(255,255,255,0.07)', sw: 4 });
  s += rect(X0, 240, XW, 22, { fill: '#232a44', stroke: 'none' }) + line(X0, 262, X0 + XW, 262, { sw: 5, op: 0.6 });
  // window with the night city and the moon
  const [wd, wid] = clipRect(40, 300, 400, 430, 4);
  let view = rect(40, 300, 400, 430, { fill: '#1b2342', stroke: 'none' });
  for (let i = 0; i < 14; i++) view += circle(50 + rnd(i * 2.1) * 380, 310 + rnd(i * 4.7) * 200, 2.5 + rnd(i) * 2, { fill: '#fffbe6', stroke: 'none', op: 0.5 + 0.5 * Math.abs(Math.sin(t * 2 + i)) });
  view += circle(350, 380, 44, { fill: '#fff3cc', sw: 5 }) + circle(334, 372, 9, { fill: 'rgba(0,0,0,0.08)', stroke: 'none' }) + circle(362, 396, 6, { fill: 'rgba(0,0,0,0.08)', stroke: 'none' });
  view += at({ x: 30, y: 740 }, skyline(440, 330, { seed: 7, far: '#36406a', near: '#4a5482', lit: '#ffd97a', unlit: 'rgba(10,12,28,0.45)', tower: false, litShare: 0.45 }));
  s += wd + rect(18, 278, 444, 474, { fill: '#5a3a2a', r: 6 }) + at({ clip: wid }, view) + rect(40, 300, 400, 430, { r: 4 });
  s += rect(232, 300, 14, 430, { fill: '#5a3a2a', sw: 5 }) + rect(40, 508, 400, 14, { fill: '#5a3a2a', sw: 5 }) + rect(10, 744, 460, 24, { fill: '#6e4a36', r: 5 });
  // bookshelf with binders (right), clock above it, nearly midnight
  s += rect(700, 460, 320, deskY - 460, { fill: '#4a2f22', r: 6 });
  for (const y of [610, 760]) s += rect(710, y - 10, 300, 20, { fill: '#6e4a36', sw: 5 });
  const bc = ['#7a2a34', '#2c4a78', '#3d6f4a', '#8a6a2a', '#5b5a60', '#2c4a78', '#7a2a34'];
  for (let r = 0; r < 2; r++) {
    let x = 722;
    for (let i = 0; x < 990; i++) {
      const bw = 34 + rnd(r * 9 + i) * 22, bh = 100 + rnd(r * 5 + i * 3) * 24, lean = i === 4 && r === 1 ? 10 : 0;
      if (x + bw > 1000) break;
      s += at({ x: x + bw / 2, y: 600 + r * 150, r: lean }, rect(-bw / 2, -bh, bw, bh, { fill: bc[(i + r * 2) % bc.length], sw: 5, r: 3 }) + rect(-bw / 2 + 7, -bh + 18, bw - 14, 18, { fill: '#f1ece0', sw: 3, r: 2 }) + circle(0, -26, 6, { fill: '#f1ece0', sw: 3 }));
      x += bw + 4;
    }
  }
  s += at({ x: 860, y: 370 }, circle(0, 0, 62, { fill: '#3a3942' }) + circle(0, 0, 50, { fill: '#fbf8f0', sw: 5 }) + line(0, 0, -6, -28, { sw: 7 }) + line(0, 0, -3, -40, { sw: 5 }) + line(0, 0, Math.sin(t * 6) * 38, -Math.cos(t * 6) * 38, { sw: 3, stroke: C.red }) + circle(0, 0, 6, { fill: C.red, sw: 3 }));
  // the desk top: dark polished wood, seen from above, with a leather blotter
  s += path(`M${X0},${deskY} H${X0 + XW} V${H + 300} H${X0} Z`, { fill: '#6e3f26' });
  for (let i = 0; i < 7; i++) s += path(`M${X0},${deskY + 60 + i * 90} C300,${deskY + 40 + i * 92} 700,${deskY + 80 + i * 88} ${X0 + XW},${deskY + 54 + i * 90}`, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  s += path(`M120,${deskY + 50} L960,${deskY + 50} L1010,${deskY + 440} L70,${deskY + 440} Z`, { fill: '#2f4a3a', sw: 6 }) + path(`M140,${deskY + 66} L940,${deskY + 66} L986,${deskY + 424} L94,${deskY + 424} Z`, { stroke: 'rgba(255,255,255,0.18)', sw: 3 });
  // desk front edge (calm caption band) and front panel
  s += rect(X0, deskY + 470, XW, 40, { fill: '#8a5236' }) + rect(X0, deskY + 510, XW, H, { fill: '#5a311d' });
  s += rect(80, deskY + 560, 400, 200, { stroke: 'rgba(0,0,0,0.25)', sw: 5, r: 4 }) + rect(600, deskY + 560, 400, 200, { stroke: 'rgba(0,0,0,0.25)', sw: 5, r: 4 });
  return s;
}

// The IPO prospectus, a thick bound book lying on the desk. Origin = the spine's middle. Pages run x 0..PW to the
// right; open 0..1 swings the cover from the right page over to the left; chart 0..1 drops the red loss line on the
// right page; flash 0..1 tints the right page red.
export const BOOK = { PW: 360, PH: 290, T: 34 };
function pageLines(x0, y0, w, rows, seed, gap = 24) {
  let s = '';
  for (let i = 0; i < rows; i++) {
    const L = w * (0.55 + 0.45 * rnd(seed + i * 1.7));
    s += line(x0, y0 + i * gap, x0 + L, y0 + i * gap, { stroke: '#9a958a', sw: 5 });
  }
  return s;
}
function rightPage({ chart = 0, flash = 0 } = {}) {
  const { PW, PH } = BOOK;
  let s = rect(0, -PH / 2, PW, PH, { fill: '#fffdf6', r: 3, sw: 6 });
  s += flat(`M0,${-PH / 2} H22 V${PH / 2} H0 Z`, 'rgba(0,0,0,0.08)');
  s += pageLines(40, -PH / 2 + 30, PW - 80, 2, 3);
  // the chart: axes, then quarter bars sinking below the zero line; the last bar and the line plunge red
  const ox = 52, oy = -40, cw = PW - 90;
  s += line(ox, oy - 70, ox, oy + 150, { sw: 5 }) + line(ox, oy, ox + cw, oy, { sw: 4, op: 0.7 });
  const bars = [0.18, 0.1, -0.1, -0.32, -1];
  bars.forEach((v, i) => {
    const bw = cw / bars.length - 14, x = ox + 12 + i * (cw / bars.length);
    const k = i < 4 ? 1 : ease.out(clamp(chart * 1.4));
    const h = v * 140 * k;
    s += rect(x, Math.min(oy, oy - h), bw, Math.abs(h) + 0.01, { fill: i < 2 ? '#9fc98a' : (i < 4 ? '#e9a08f' : C.red), sw: 4, r: 2 });
  });
  if (chart > 0) {
    const pts = [[ox + 30, oy - 50], [ox + 90, oy - 30], [ox + 150, oy + 10], [ox + 205, oy + 40], [ox + 262, oy + 140]];
    const k = ease.inOut(clamp(chart));
    let d = `M${P(...pts[0])}`, last = pts[0];
    for (let i = 1; i < pts.length; i++) { const u = clamp(k * (pts.length - 1) - (i - 1)); if (u <= 0) break; last = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; d += ` L${P(...last)}`; }
    s += path(d, { stroke: '#fffdf6', sw: 20 }) + path(d, { stroke: C.redDark, sw: 11 });
    if (k > 0.9) { const a = Math.atan2(pts[4][1] - pts[3][1], pts[4][0] - pts[3][0]) * 180 / Math.PI; s += at({ x: last[0], y: last[1], r: a }, path('M8,0 L-26,-20 L-20,0 L-26,20 Z', { fill: C.redDark, sw: 4 })); }
  }
  if (flash > 0) s += rect(0, -PH / 2, PW, PH, { fill: C.red, stroke: 'none', op: 0.35 * flash, r: 3 });
  return s;
}
function leftPage() {
  const { PW, PH } = BOOK;
  let s = rect(-PW, -PH / 2, PW, PH, { fill: '#fffdf6', r: 3, sw: 6 });
  s += flat(`M-22,${-PH / 2} H0 V${PH / 2} H-22 Z`, 'rgba(0,0,0,0.08)');
  s += at({ x: -PW / 2, y: -PH / 2 + 46 }, spacexLogo(22));
  s += pageLines(-PW + 36, -PH / 2 + 94, PW - 80, 4, 11);
  // a little table of figures (blank rows, the numbers are spoken)
  for (let i = 0; i < 3; i++) s += rect(-PW + 36, 34 + i * 30, PW - 82, 24, { stroke: '#bdb8ae', sw: 3 }) + line(-PW + 36 + (PW - 82) * 0.62, 34 + i * 30, -PW + 36 + (PW - 82) * 0.62, 58 + i * 30, { stroke: '#bdb8ae', sw: 3 });
  return s;
}
export function prospectus({ open = 0, chart = 0, flash = 0 } = {}) {
  const { PW, PH, T } = BOOK;
  const navy = '#1f2b4d', navyLo = '#16203a';
  let s = '';
  const c = Math.cos(open * Math.PI);        // cover width factor: 1 closed on the right, -1 open to the left
  // back cover board + page block on the right
  s += rect(-6, -PH / 2 - 8, PW + 14, PH + 16 + T, { fill: navyLo, r: 8 });
  s += rect(0, PH / 2, PW, T - 4, { fill: '#efe8d6', sw: 5 }) + pageLines(8, PH / 2 + 8, PW - 16, 2, 2, 9).replace(/#9a958a/g, '#bdb8ae');
  // left side: once open, the front board lies under the left page
  if (c < 0.2) s += rect(-PW - 8, -PH / 2 - 8, PW + 14, PH + 16 + T * 0.4, { fill: navyLo, r: 8 }) + rect(-PW, PH / 2, PW, T * 0.4 - 4, { fill: '#efe8d6', sw: 4 });
  s += rightPage({ chart, flash });
  // the cover (or, past halfway, the inside page) swinging about the spine
  const lift = Math.sin(open * Math.PI) * 46;
  if (c > 0.02) {
    const cover = rect(0, -PH / 2 - 8, PW + 8, PH + 16, { fill: navy, r: 8 }) + flat(`M0,${-PH / 2 - 4} H26 V${PH / 2 + 4} H0 Z`, 'rgba(0,0,0,0.25)') +
      rect(40, -PH / 2 + 18, PW - 60, PH - 36, { stroke: '#c8a24a', sw: 4, r: 4 }) + at({ x: PW / 2 + 14, y: -8 }, spacexLogo(46, { color: '#f4f1e8' })) +
      line(70, 70, PW - 50, 70, { stroke: '#c8a24a', sw: 4, op: 0.8 });
    s += at({ y: -lift, sx: c }, cover);
  } else if (c < -0.02) {
    s += at({ y: -lift, sx: -c }, leftPage());
  }
  return s;
}

// ================================================================== 2. xai
// The AI data hall: dark ceiling with cable trays, glowing floor grid, two walls of server racks running to a far
// wall where the xAI mark hangs. glow 0..1 lights the mark up. Vanishing point (540, 700).
export function dataHall({ t = 0, glow = 0 } = {}) {
  const vx = 540, vy = 700;
  let s = rect(X0, -300, XW, H + 600, { fill: '#151a2c', stroke: 'none' });
  // floor
  s += path(`M${X0},${H + 300} L${X0},1500 L310,760 L770,760 L${X0 + XW},1500 L${X0 + XW},${H + 300} Z`, { fill: '#1e2538', stroke: 'none' });
  for (let i = -8; i <= 8; i++) s += line(vx + i * 30, 760, vx + i * 260, H + 200, { stroke: '#3c6fa8', sw: 3, op: 0.35 });
  for (const k of [0.06, 0.16, 0.3, 0.5, 0.78, 1.15]) { const y = 760 + k * 1100; s += line(X0, y, X0 + XW, y, { stroke: '#3c6fa8', sw: 3, op: 0.3 }); }
  // ceiling trays converging
  for (const k of [-1, 1]) for (const off of [0, 70]) s += line(vx + k * (120 + off * 0.3), 330, vx + k * (900 + off * 2), -200, { stroke: '#2c3550', sw: 22 }) + line(vx + k * (120 + off * 0.3), 330, vx + k * (900 + off * 2), -200, { stroke: '#f4c945', sw: 3, op: 0.25 });
  // far wall with the xAI mark
  s += rect(300, 320, 480, 450, { fill: '#1b2133', sw: 6 });
  if (glow > 0) s += circle(540, 470, 190, { fill: '#8fb8ff', stroke: 'none', op: 0.12 * glow }) + circle(540, 470, 120, { fill: '#c8dcff', stroke: 'none', op: 0.14 * glow });
  s += at({ x: 548, y: 470 }, xaiLogo(110, { color: glow > 0 ? `rgb(${Math.round(lerp(80, 250, glow))},${Math.round(lerp(88, 248, glow))},${Math.round(lerp(120, 240, glow))})` : '#50587a' }));
  // the two walls of racks in perspective (near edge off frame, far edge at the far wall)
  for (const side of [-1, 1]) {
    const nearX = side < 0 ? -120 : W + 120, farX = side < 0 ? 300 : 780;
    const nTop = 120, nBot = 1560, fTop = 330, fBot = 770;
    const N = 9;
    for (let i = N - 1; i >= 0; i--) {
      const u0 = Math.pow(i / N, 0.55), u1 = Math.pow((i + 1) / N, 0.55);   // 0 = far, 1 = near
      const xa = lerp(farX, nearX, u0), xb = lerp(farX, nearX, u1);
      const ta = lerp(fTop, nTop, u0), tb = lerp(fTop, nTop, u1), ba = lerp(fBot, nBot, u0), bb = lerp(fBot, nBot, u1);
      s += path(`M${P(xa, ta)} L${P(xb, tb)} L${P(xb, bb)} L${P(xa, ba)} Z`, { fill: i % 2 ? '#232a3e' : '#262e44', sw: 5 });
      // LED rows
      const rows = 7;
      for (let r = 0; r < rows; r++) {
        const v = (r + 0.6) / (rows + 0.4);
        const ya = lerp(ta, ba, v), yb = lerp(tb, bb, v);
        s += line(lerp(xa, xb, 0.12), lerp(ya, yb, 0.12), lerp(xa, xb, 0.88), lerp(ya, yb, 0.88), { stroke: '#323b55', sw: Math.max(3, (u1 * 26)) });
        for (let j = 0; j < 3; j++) {
          const on = rnd(side * 17 + i * 31 + r * 7 + j + Math.floor(t * 5 + rnd(i + r + j) * 5)) > 0.4;
          const q = 0.2 + j * 0.12;
          s += circle(lerp(xa, xb, q), lerp(ya, yb, q), Math.max(2, u1 * 7), { fill: on ? (j === 1 ? '#7cd67c' : '#6fb6ff') : '#3a4058', stroke: 'none' });
        }
      }
    }
  }
  return s;
}

// The rack in front with the big intake fan that swallows the money. Origin = bottom centre; about 420 x 640.
// spin = fan angle (deg); plate 0..1 = the SpaceX plate slapped on its top (scale/drop-in done by the caller).
export const FANRACK = { w: 420, h: 640, fanY: -330, fanR: 150 };
export function fanRack({ t = 0, spin = 0 } = {}) {
  const { w, h, fanY, fanR } = FANRACK;
  let s = ellipse(0, 6, w * 0.62, 22, { fill: 'rgba(0,0,0,0.4)', stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { fill: '#2a3046', r: 12 }) + rect(-w / 2 + 16, -h + 16, w - 32, h - 32, { stroke: '#3c4560', sw: 5, r: 8 });
  // status strip on top
  s += rect(-w / 2 + 34, -h + 40, w - 68, 70, { fill: '#1a1f30', sw: 5, r: 6 });
  for (let j = 0; j < 8; j++) { const on = rnd(j * 5 + Math.floor(t * 6)) > 0.35; s += circle(-w / 2 + 60 + j * 40, -h + 75, 8, { fill: on ? (j % 3 ? '#6fb6ff' : '#7cd67c') : '#3a4058', stroke: 'none' }); }
  // fan housing with a dark throat and spinning blades
  s += circle(0, fanY, fanR + 26, { fill: '#3c4560' }) + circle(0, fanY, fanR, { fill: '#0c0f1a', sw: 6 });
  for (let i = 0; i < 6; i++) {
    const a = spin + i * 60;
    s += at({ x: 0, y: fanY, r: a }, path(`M0,0 C${fanR * 0.2},${-fanR * 0.25} ${fanR * 0.65},${-fanR * 0.45} ${fanR * 0.9},${-fanR * 0.18} C${fanR * 0.6},${-fanR * 0.02} ${fanR * 0.25},${fanR * 0.04} 0,0 Z`, { fill: '#4a5472', sw: 4 }));
  }
  s += circle(0, fanY, 28, { fill: '#5b6585', sw: 5 });
  for (const r of [fanR * 0.45, fanR * 0.78]) s += circle(0, fanY, r, { stroke: '#8790a0', sw: 3, op: 0.6 });
  s += line(-fanR, fanY, fanR, fanY, { stroke: '#8790a0', sw: 3, op: 0.6 }) + line(0, fanY - fanR, 0, fanY + fanR, { stroke: '#8790a0', sw: 3, op: 0.6 });
  // vent slots below
  for (let i = 0; i < 5; i++) s += rect(-w / 2 + 50, -120 + i * 22 - 20, w - 100, 10, { fill: '#151a28', stroke: 'none', r: 4 });
  return s;
}
// The metal plate with the SpaceX wordmark that is slapped onto the rack. Origin = centre.
export function spacexPlate({ w = 360, h = 104 } = {}) {
  let s = rect(-w / 2 + 6, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.35)', stroke: 'none', r: 10 });
  s += rect(-w / 2, -h / 2, w, h, { fill: '#e9ecf1', r: 10 });
  for (const [x, y] of [[-w / 2 + 18, -h / 2 + 18], [w / 2 - 18, -h / 2 + 18], [-w / 2 + 18, h / 2 - 18], [w / 2 - 18, h / 2 - 18]]) s += circle(x, y, 6, { fill: '#b9bfca', sw: 3 });
  s += at({ x: 4, y: 4 }, spacexLogo(h * 0.42));
  return s;
}
// The whirlpool of money: notes leave (sx, sy) (relative to the drain centre) and spiral into the centre, shrinking.
// Origin = drain centre. t = time, rate notes/s, life seconds per note.
export function moneyDrain(t, { sx = -340, sy = 140, rate = 7, life = 1.4, seed = 5, s = 0.8, spread = 0.5, start = 0 } = {}) {
  let out = '';
  const R0 = Math.hypot(sx, sy), a0 = Math.atan2(sy, sx);
  const k0 = Math.floor(t * rate), nAlive = Math.ceil(rate * life) + 1;
  for (let k = k0 - nAlive; k <= k0; k++) {
    const born = k / rate; if (born < start) continue;
    const age = t - born; if (age < 0 || age > life) continue;
    const u = age / life, r1 = rnd(seed + k * 3.3), r2 = rnd(seed + k * 7.1);
    const R = R0 * (0.85 + 0.3 * r1) * Math.pow(1 - u, 1.25);
    const a = a0 + (r2 - 0.5) * spread - u * Math.PI * 1.7;     // counter-clockwise swirl into the throat
    const x = Math.cos(a) * R, y = Math.sin(a) * R * 0.9;
    const sc = s * (1 - 0.85 * u);
    out += at({ x, y, r: (a * 180 / Math.PI) + 90 + age * 200, s: sc, op: clamp((1 - u) * 6) }, bill({ w: 150, h: 74, flip: Math.cos(age * 9 + k) }));
  }
  return out;
}
// faint swirl lines of the air pulled into a drain. Origin = drain centre.
export function swirl(t, { r = 330, n = 3, color = '#9cc4ff', op = 0.35 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const base = -t * 5 + i * (Math.PI * 2 / n);
    let d = '';
    for (let j = 0; j <= 22; j++) { const u = j / 22, a = base + u * 2.6, R = r * (1 - u * 0.78); d += (j ? ' L' : 'M') + P(Math.cos(a) * R, Math.sin(a) * R * 0.9); }
    s += path(d, { stroke: color, sw: 5, op, dash: '18 16' });
  }
  return s;
}

// ================================================================== 3. starlink
// Space above the curve of the Earth. Earth centre (540, ey), radius er; houses stand on its rim (drawn by the caller).
export function spaceView({ t = 0, ey = 2700, er = 1720 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#121a33', stroke: 'none' });
  for (let i = 0; i < 46; i++) {
    const x = rnd(i * 3.7) * 1200 - 60, y = rnd(i * 8.1) * 980 - 20, tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
    s += (i % 7 === 0) ? at({ x, y, s: 0.5 + tw * 0.5 }, path('M0,-14 Q2,-2 14,0 Q2,2 0,14 Q-2,2 -14,0 Q-2,-2 0,-14 Z', { fill: '#fffbe6', stroke: 'none' })) : circle(x, y, 2 + rnd(i) * 2.5, { fill: '#fffbe6', stroke: 'none', op: 0.35 + 0.5 * tw });
  }
  // the Earth: atmosphere halo, ocean, land masses, night shade at the edges
  s += circle(540, ey, er + 50, { fill: '#5aa3d8', stroke: 'none', op: 0.18 }) + circle(540, ey, er + 22, { fill: '#7cc3e6', stroke: 'none', op: 0.3 });
  const [cd, cid] = clipPathD(`M${540 - er},${ey} A${er},${er} 0 1 1 ${540 + er},${ey} A${er},${er} 0 1 1 ${540 - er},${ey} Z`);
  let e = circle(540, ey, er, { fill: '#2f78b4', stroke: 'none' });
  // a continent along the rim (where the houses stand), its coast waving below, islands and cloud streaks in the sea
  let coast = `M-200,900 L1300,900 L1300,1150`;
  for (let x = 1300; x >= -200; x -= 50) coast += ` L${x},${(1130 + Math.sin(x / 120) * 34 + Math.sin(x / 47) * 10).toFixed(1)}`;
  e += path(coast + ' Z', { fill: '#5f9a4a', sw: 6 });
  e += path('M60,1310 C110,1268 220,1280 250,1310 C300,1300 330,1336 300,1370 C250,1414 150,1400 110,1380 C70,1370 40,1340 60,1310 Z', { fill: '#5f9a4a', sw: 5 });
  e += path('M690,1290 C760,1262 840,1276 880,1300 C940,1306 960,1340 920,1366 C870,1392 790,1376 760,1350 C720,1340 676,1316 690,1290 Z', { fill: '#5f9a4a', sw: 5 });
  for (const [x, y, w] of [[460, 1250, 90], [560, 1400, 120], [160, 1480, 120], [880, 1470, 110]]) e += path(`M${x - w},${y} q${w * 0.5},-26 ${w},0 q${w * 0.5},-22 ${w},0`, { stroke: '#fbf8f0', sw: 6, op: 0.55 });
  e += flat(`M-200,1080 C100,1150 300,1200 540,1210 C780,1200 980,1150 1300,1080 L1300,1900 L-200,1900 Z`, 'rgba(10,20,50,0.25)');
  s += cd + at({ clip: cid }, e) + circle(540, ey, er, { sw: 7 });
  return s;
}
// Earth-rim position at angle a (radians, 0 = top) for the default spaceView.
export const rimAt = (a, { ey = 2700, er = 1720 } = {}) => [540 + Math.sin(a) * er, ey - Math.cos(a) * er];

// A Starlink satellite: flat slab body with one long solar wing (blue cells). Origin = body centre. dir = wing side.
export function starlinkSat({ glow = 0, dir = -1 } = {}) {
  let s = '';
  // wing on its boom
  const wx = dir * 60;
  s += line(dir * 46, 0, wx, 0, { sw: 6 });
  const ww = 250, wh = 62, x0 = dir < 0 ? wx - ww : wx;
  s += rect(x0, -wh / 2, ww, wh, { fill: '#2c4a9a', r: 4 });
  for (let i = 1; i < 8; i++) s += line(x0 + (ww * i) / 8, -wh / 2 + 3, x0 + (ww * i) / 8, wh / 2 - 3, { stroke: '#8fb2ff', sw: 3, op: 0.7 });
  s += line(x0 + 3, 0, x0 + ww - 3, 0, { stroke: '#8fb2ff', sw: 3, op: 0.7 });
  s += flat(`M${x0 + 8},${-wh / 2 + 6} L${x0 + 40},${-wh / 2 + 6} L${x0 + 24},${wh / 2 - 6} L${x0 - 6},${wh / 2 - 6} Z`, '#fff', 0.18);
  // body: a flat grey slab with a thruster nub and antenna panels
  s += rect(-48, -26, 96, 52, { fill: '#c9cdd6', r: 6 }) + rect(-48, 8, 96, 18, { fill: '#9aa0ad', sw: 4, r: 4 });
  s += rect(-30, -18, 26, 20, { fill: '#e9ecf1', sw: 3 }) + rect(4, -18, 26, 20, { fill: '#e9ecf1', sw: 3 });
  if (glow > 0) s += circle(0, 30, 12 * glow, { fill: '#d7f5c8', stroke: 'none', op: 0.9 });
  return s;
}
// A small house with a Starlink dish on the roof. Origin = ground centre. lit 0..1 = windows lit and dish glowing.
export function dishHouse({ lit = 0, wall = '#e9dfc8', roof = C.red, w = 120 } = {}) {
  const h = w * 0.62;
  let s = rect(-w / 2, -h, w, h, { fill: wall, sw: 6 });
  s += path(`M${-w / 2 - 14},${-h} L0,${-h - w * 0.45} L${w / 2 + 14},${-h} Z`, { fill: roof, sw: 6 });
  const win = lit > 0.5 ? '#ffd86a' : '#5a6a8a';
  s += rect(-w * 0.36, -h * 0.72, w * 0.26, h * 0.34, { fill: win, sw: 4 }) + rect(w * 0.1, -h * 0.72, w * 0.26, h * 0.34, { fill: win, sw: 4 });
  s += rect(-w * 0.1, -h * 0.42, w * 0.2, h * 0.42, { fill: '#7a4a2e', sw: 4 });
  // the dish: a flat white rectangle on a short mast, tilted up
  s += line(w * 0.18, -h - w * 0.2, w * 0.18, -h - w * 0.36, { sw: 5 });
  s += at({ x: w * 0.18, y: -h - w * 0.4, r: -20 }, rect(-w * 0.16, -w * 0.08, w * 0.32, w * 0.12, { fill: lit > 0.5 ? '#fbfff4' : '#e3ded2', sw: 4, r: 3 }));
  if (lit > 0) s += circle(w * 0.18, -h - w * 0.42, w * 0.26 * lit, { fill: '#d7f5c8', stroke: 'none', op: 0.35 * lit });
  return s;
}
// A light-beam cone from a satellite (x1,y1) down to a dish (x2,y2). p 0..1 how far it has reached.
export function beam(x1, y1, x2, y2, p = 1, { w0 = 10, w1 = 60, color = '#c8f0ff', op = 0.35 } = {}) {
  if (p <= 0) return '';
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p), wE = lerp(w0, w1, p);
  return path(`M${P(x1 - w0, y1)} L${P(ex - wE, ey)} L${P(ex + wE, ey)} L${P(x1 + w0, y1)} Z`, { fill: color, stroke: 'none', op }) +
    line(x1, y1, ex, ey, { stroke: '#e8fbff', sw: 3, op: 0.6, dash: '10 12' });
}

// ================================================================== 4. demand
// The exchange hall: Nasdaq-blue wall with a ticker strip and screens, a marble floor (floorY).
export function exchangeHall({ t = 0, floorY = 1150 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#173c64', stroke: 'none' });
  s += rect(X0, -300, XW, 560, { fill: '#122f50', stroke: 'none' }) + line(X0, 260, X0 + XW, 260, { sw: 6 });
  // ticker strip: scrolling coloured blips (no words)
  s += rect(X0, 290, XW, 70, { fill: '#0b1426', sw: 6 });
  for (let i = 0; i < 22; i++) {
    const x = ((i * 120 - t * 220) % 1440 + 1440) % 1440 - 180, up = rnd(i * 3.1) > 0.35;
    s += path(up ? `M${x},340 l14,-24 l14,24 Z` : `M${x},316 l14,24 l14,-24 Z`, { fill: up ? '#7cd67c' : '#ff6a5a', stroke: 'none' }) + line(x + 36, 328, x + 90, 328, { stroke: '#f6c945', sw: 8, op: 0.8 });
  }
  // the Nasdaq sign on the wall
  s += rect(600, 400, 430, 120, { fill: '#f4f1e8', r: 12 }) + at({ x: 845, y: 460 }, nasdaqLogo(52));
  // tall screens with rising lines, back wall columns
  for (const x of [80, 1040]) s += rect(x - 50, 380, 100, 780, { fill: '#1d4a78', sw: 6 }) + line(x - 30, 400, x - 30, 1140, { stroke: 'rgba(255,255,255,0.12)', sw: 6 });
  s += rect(620, 560, 380, 230, { fill: '#0f1a2e', r: 10 });
  let d = '';
  for (let i = 0; i <= 12; i++) d += (i ? ' L' : 'M') + P(640 + i * 28, 760 - i * 12 - Math.sin(i * 1.3 + t * 2) * 14);
  s += path(d, { stroke: '#7cd67c', sw: 6 });
  // marble floor
  s += rect(X0, floorY, XW, H, { fill: '#c9c3b6', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY, { sw: 7 });
  for (let i = -6; i <= 6; i++) s += line(540 + i * 120, floorY, 540 + i * 420, H + 100, { sw: 3, op: 0.18 });
  for (const k of [60, 170, 330, 560]) s += line(X0, floorY + k, X0 + XW, floorY + k, { sw: 3, op: 0.18 });
  return s;
}
// A share certificate: cream paper, a guilloche border, the SpaceX wordmark and a gold seal. Origin = centre.
export function shareCert({ w = 420, h = 290, logo = true, sw = 6 } = {}) {
  const k = w / 420;
  let s = rect(-w / 2, -h / 2, w, h, { fill: '#f6efd9', r: 6 * k, sw });
  s += rect(-w / 2 + 16 * k, -h / 2 + 16 * k, w - 32 * k, h - 32 * k, { stroke: '#3d7a6a', sw: 5 * k, r: 4 * k });
  s += rect(-w / 2 + 26 * k, -h / 2 + 26 * k, w - 52 * k, h - 52 * k, { stroke: '#3d7a6a', sw: 2.5 * k, r: 3 * k, dash: `${6 * k} ${5 * k}` });
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += circle(x * (w / 2 - 30 * k), y * (h / 2 - 30 * k), 12 * k, { fill: '#9fd0c0', sw: 3 * k });
  if (logo) s += at({ x: 0, y: -h * 0.18 }, spacexLogo(44 * k));
  s += line(-w * 0.3, h * 0.06, w * 0.3, h * 0.06, { stroke: '#9a958a', sw: 5 * k }) + line(-w * 0.22, h * 0.15, w * 0.22, h * 0.15, { stroke: '#9a958a', sw: 5 * k });
  // gold seal with a ribbon
  s += at({ x: w * 0.3, y: h * 0.28 }, path(`M${-14 * k},${10 * k} L${-22 * k},${48 * k} L${-8 * k},${40 * k} L0,${52 * k} L${4 * k},${12 * k} Z`, { fill: C.red, sw: 3 * k }) + circle(0, 0, 30 * k, { fill: '#e8b54a', sw: 4 * k }) + circle(0, 0, 19 * k, { stroke: '#a8771e', sw: 3 * k }));
  s += line(-w * 0.34, h * 0.33, -w * 0.06, h * 0.33, { sw: 3 * k, op: 0.6 }) + path(`M${-w * 0.32},${h * 0.3} q${12 * k},${-18 * k} ${24 * k},0 t${24 * k},0 t${24 * k},-6`, { stroke: '#2c4a78', sw: 3 * k });
  return s;
}
// The ticket-window booth selling the shares. Origin = floor centre; about 420 wide, 860 tall. `inside` is drawn
// behind the glass (the clerk), in booth-local coordinates.
export function shareBooth({ inside = '', w = 420 } = {}) {
  const h = 860, winY = -720, winH = 330;
  let s = ellipse(0, 4, w * 0.62, 20, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  s += rect(-w / 2, -h, w, h, { fill: '#b5865a' });
  for (let x = -w / 2 + 40; x < w / 2; x += 60) s += line(x, -h + 150, x, -10, { stroke: 'rgba(0,0,0,0.15)', sw: 4 });
  // the sign board on top with the SpaceX wordmark
  s += rect(-w / 2 - 24, -h - 120, w + 48, 130, { fill: '#1f2b4d', r: 10 }) + at({ x: 0, y: -h - 52 }, spacexLogo(46, { color: '#f4f1e8' }));
  // the window (glass + whatever is inside)
  const [cd, cid] = clipRect(-w / 2 + 34, winY, w - 68, winH, 8);
  s += cd + rect(-w / 2 + 34, winY, w - 68, winH, { fill: '#e9e2cf', stroke: 'none', r: 8 }) + at({ clip: cid }, inside +
    flat(`M${-w / 2 + 60},${winY + winH} L${-w / 2 + 160},${winY} L${-w / 2 + 210},${winY} L${-w / 2 + 110},${winY + winH} Z`, '#fff', 0.22));
  s += rect(-w / 2 + 34, winY, w - 68, winH, { r: 8 });
  // the hole in the glass and the counter shelf
  s += path(`M-60,${winY + winH} A60,44 0 0 1 60,${winY + winH}`, { fill: 'rgba(30,30,40,0.25)', sw: 5 });
  s += rect(-w / 2 - 20, winY + winH, w + 40, 34, { fill: '#7a4a2e', r: 6 }) + rect(-w / 2 - 10, winY + winH + 34, w + 20, 14, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  // lower panel
  s += rect(-w / 2 + 30, -300, w - 60, 250, { stroke: 'rgba(0,0,0,0.3)', sw: 5, r: 6 });
  return s;
}
export const BOOTH = { counterY: -390 };

// ================================================================== 5. price
// A Wall Street office by day: wood panels, a tall window on the towers, a framed bull painting, a rug and floor.
export function wallStOffice({ t = 0, floorY = 1230 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#7a5238', stroke: 'none' });
  for (let x = -140; x < W + 200; x += 200) s += rect(x, 300, 170, floorY - 360, { stroke: 'rgba(0,0,0,0.22)', sw: 5, r: 5 }) + line(x + 10, 312, x + 160, 312, { stroke: 'rgba(255,255,255,0.1)', sw: 4 });
  s += rect(X0, 240, XW, 30, { fill: '#5c3a26', stroke: 'none' }) + line(X0, 270, X0 + XW, 270, { sw: 5 });
  // tall window with the towers of Wall Street
  const [wd, wid] = clipRect(60, 300, 420, 640, 4);
  let view = rect(60, 300, 420, 640, { fill: '#bfe3f2', stroke: 'none' });
  view += at({ x: 30, y: 960 }, skyline(480, 640, { seed: 12, far: '#a8b4c8', near: '#7d8aa6', lit: '#e9f2f8', unlit: 'rgba(28,27,34,0.25)', tower: false, litShare: 0.2 }));
  view += at({ x: 380 + wob(t, 0.1, 2) * 6, y: 380 }, path('M-60,20 C-66,-6 -36,-22 -14,-12 C-4,-34 34,-34 42,-10 C64,-16 78,6 66,20 Z', { fill: '#fbf8f0', sw: 5 }));
  s += wd + rect(38, 278, 464, 684, { fill: '#e3ded2', r: 6 }) + at({ clip: wid }, view) + rect(60, 300, 420, 640, { r: 4 });
  s += rect(262, 300, 14, 640, { fill: '#e3ded2', sw: 5 }) + rect(60, 560, 420, 14, { fill: '#e3ded2', sw: 5 }) + rect(24, 956, 492, 26, { fill: '#e3ded2', r: 5 });
  // a small stock screen on the right wall, under the shelf line
  s += rect(905, 640, 170, 130, { fill: '#2a2932', r: 8 }) + rect(918, 652, 144, 106, { fill: '#10203a', sw: 4, r: 4 }) +
    path(`M926,740 L950,${724 - Math.sin(t * 2) * 6} L974,732 L998,700 L1022,710 L1050,672`, { stroke: '#7cd67c', sw: 5 });
  s += rect(880, 320, 150, 190, { fill: '#c8a24a', r: 6 }) + rect(894, 334, 122, 162, { fill: '#e9dfc8', sw: 5 }) + circle(955, 400, 34, { fill: '#9fc98a', sw: 4 }) + path('M921,480 q34,-40 68,0', { fill: '#5c3a26', sw: 4 });
  // floor and rug
  s += rect(X0, floorY, XW, H, { fill: '#6b4a3a', stroke: 'none' }) + rect(X0, floorY - 30, XW, 30, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let x = -220; x < W + 240; x += 140) s += line(x, floorY, x - 80, H + 60, { sw: 3, op: 0.2 });
  s += path(`M140,${floorY + 70} L940,${floorY + 70} L1010,${floorY + 260} L70,${floorY + 260} Z`, { fill: '#8a3a34', sw: 6 }) + path(`M170,${floorY + 90} L910,${floorY + 90} L966,${floorY + 240} L114,${floorY + 240} Z`, { stroke: '#d9b25a', sw: 5 });
  return s;
}
// A wooden display easel. Origin = floor centre; the board shelf sits at y = -shelf.
export function easel({ shelf = 520, h = 1000 } = {}) {
  let s = line(-150, 0, -40, -h, { sw: 16 }) + line(-150, 0, -40, -h, { sw: 6, stroke: '#b07a4e' });
  s += line(150, 0, 40, -h, { sw: 16 }) + line(150, 0, 40, -h, { sw: 6, stroke: '#b07a4e' });
  s += line(0, -h + 30, 0, 0, { sw: 14 }) + line(0, -h + 30, 0, 0, { sw: 5, stroke: '#8a5a3a' });
  s += rect(-190, -shelf, 380, 26, { fill: '#b07a4e', r: 4 });
  return s;
}
// A price tag on its string. Origin = the hole (where the string attaches). dir 1: the tag runs to the right of the
// hole, -1: to the left. face 'front' shows the price, 'back' is blank; sx squashes it for a flip.
export function priceTag({ price = '$135', sx = 1, face = 'front', w = 250, h = 124, dir = 1 } = {}) {
  const body = path(`M-26,-${h / 2 - 10} L14,-${h / 2} L${w - 26},-${h / 2} L${w - 26},${h / 2} L14,${h / 2} L-26,${h / 2 - 10} Z`, { fill: face === 'front' ? '#fbe9a6' : '#efe3bd', sw: 7 });
  let s = at({ sx: dir }, body + circle(0, 0, 11, { fill: '#7a5238', sw: 4 }));
  const cx = dir * (w / 2);
  if (face === 'front') s += text(price, cx, 30, { size: 84, font: 'marker', fill: C.redDark });
  else s += line(cx - 80, -12, cx + 80, -12, { sw: 4, op: 0.25 }) + line(cx - 80, 16, cx + 40, 16, { sw: 4, op: 0.25 });
  // flip about the middle of the tag, so it turns in place on its string
  return at({ x: cx }, at({ sx: Math.abs(sx) < 0.05 ? 0.05 : sx }, at({ x: -cx }, s)));
}
// A light bulb (an idea). Origin = centre of the glass. on 0..1.
export function bulb({ on = 1, r = 46 } = {}) {
  let s = '';
  if (on > 0) s += rays(0, 0, r * 1.3, r * 2.3, 10, '#fff1a8', 0, 0.8 * on);
  s += path(`M${-r * 0.45},${r * 0.75} C${-r * 1.2},${r * 0.2} ${-r},${-r} 0,${-r} C${r},${-r} ${r * 1.2},${r * 0.2} ${r * 0.45},${r * 0.75} Z`, { fill: on > 0.5 ? '#fff3a0' : '#f4f1e8' });
  s += rect(-r * 0.45, r * 0.75, r * 0.9, r * 0.5, { fill: '#a9a6a0', sw: 5, r: 4 }) + line(-r * 0.45, r * 1.0, r * 0.45, r * 1.0, { sw: 4 });
  s += path(`M${-r * 0.2},${r * 0.7} L${-r * 0.2},${r * 0.1} L0,${r * 0.3} L${r * 0.2},${r * 0.1} L${r * 0.2},${r * 0.7}`, { sw: 4 });
  return s;
}

// ================================================================== 6. slice
// SpaceX's hall for the slice: grey steel wall with ribs, a big window on a rocket at its tower, a banner light,
// a long table with a white cloth (top at tableY).
export function pieHall({ t = 0, tableY = 960 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#c9ccd4', stroke: 'none' });
  for (let x = -200; x < W + 260; x += 110) s += line(x, -200, x, tableY, { stroke: 'rgba(0,0,0,0.1)', sw: 8 });
  s += rect(X0, -300, XW, 560, { fill: '#b3b7c2', stroke: 'none' }) + line(X0, 260, X0 + XW, 260, { sw: 6 });
  // big round window on the launch site
  const [wd, wid] = clipPathD('M560,560 m-250,0 a250,250 0 1 0 500,0 a250,250 0 1 0 -500,0');
  let view = rect(300, 300, 520, 520, { fill: '#f7c08a', stroke: 'none' }) + rect(300, 300, 520, 200, { fill: '#e98a6a', stroke: 'none' });
  view += circle(420, 720, 70, { fill: '#ffe4a3', sw: 5 }) + rect(300, 700, 520, 140, { fill: '#5d8fb0', stroke: 'none' }) + line(300, 700, 820, 700, { sw: 5 });
  view += rect(300, 760, 520, 80, { fill: '#e2c48e', sw: 5 });
  // tiny rocket and tower far away
  view += rect(640, 470, 30, 300, { fill: '#2f2e36', sw: 4 }) + rect(590, 520, 26, 240, { fill: '#f5f2ea', sw: 4 }) + path('M590,520 Q603,480 616,520 Z', { fill: '#f5f2ea', sw: 4 }) + rect(590, 600, 26, 26, { fill: '#24232b', stroke: 'none' });
  s += wd + circle(560, 560, 276, { fill: '#5b5a60' }) + at({ clip: wid }, view) + circle(560, 560, 250, { sw: 7 });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += circle(560 + Math.cos(a) * 263, 560 + Math.sin(a) * 263, 7, { fill: '#a9a6a0', sw: 3 }); }
  // hanging pendant lights
  for (const x of [130, 990]) s += line(x, -100, x, 360, { sw: 5 }) + path(`M${x - 56},420 Q${x},336 ${x + 56},420 Z`, { fill: '#3a3942' }) + ellipse(x, 422, 40, 9, { fill: '#fff3c0', sw: 4 });
  // the table: cloth top seen from above, front drape (calm caption band)
  s += path(`M${X0},${tableY} H${X0 + XW} V${tableY + 300} H${X0} Z`, { fill: '#f4f1e8' });
  s += rect(X0, tableY + 300, XW, H, { fill: '#e3ded2' }) + line(X0, tableY + 300, X0 + XW, tableY + 300);
  for (let x = -180; x < W + 200; x += 150) s += path(`M${x},${tableY + 310} q10,200 -6,400`, { stroke: 'rgba(0,0,0,0.12)', sw: 6 });
  return s;
}
// The SpaceX pie: a big round pie seen from slightly above. Origin = centre of the top surface; rx, ry the top
// ellipse, th the thickness. The slice between angles a0..a1 (degrees, 0 = right, 90 = toward the viewer) is drawn
// by pieSlice; here `cut` 0..1 hides it (gap) and `marks` 0..1 draws the knife cuts.
const PIE = { rx: 300, ry: 118, th: 74, crust: '#d9a35a', crustLo: '#b97f3a', top: '#f6efd9', fill: '#c8343a' };
export { PIE };
const ePt = (a, rx = PIE.rx, ry = PIE.ry) => [Math.cos(a * Math.PI / 180) * rx, Math.sin(a * Math.PI / 180) * ry];
function arcPts(a0, a1, rx, ry, dy = 0, n = 24) { const out = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); const [x, y] = ePt(a, rx, ry); out.push([x, y + dy]); } return out; }
const poly2d = pts => 'M' + pts.map(p => P(p[0], p[1])).join(' L') + ' Z';
export function pie({ a0 = 38, a1 = 55, gap = 0, marks = 0 } = {}) {
  const { rx, ry, th, crust, crustLo, top, fill } = PIE;
  let s = ellipse(0, th + 14, rx * 1.12, ry * 1.1, { fill: 'rgba(0,0,0,0.18)', stroke: 'none' });
  // a cake stand plate
  s += ellipse(0, th + 4, rx * 1.1, ry * 1.08, { fill: '#e9ecf1' });
  // side band (front half), split around the gap
  const sideArc = (b0, b1) => { const up = arcPts(b0, b1, rx, ry), dn = arcPts(b1, b0, rx, ry, th); return path(poly2d([...up, ...dn]), { fill: crustLo }); };
  if (gap > 0) { s += sideArc(0, a0) + sideArc(a1, 180); } else s += sideArc(0, 180);
  // the exposed cut faces inside the gap (filling with a crust rim)
  if (gap > 0) {
    const [x0, y0] = ePt(a0), [x1, y1] = ePt(a1);
    s += path(poly2d([[0, 0], [x1, y1], [x1, y1 + th], [0, th]]), { fill, sw: 5 }) + path(poly2d([[0, 0], [x0, y0], [x0, y0 + th], [0, th]]), { fill: tone(fill, -0.15), sw: 5 });
    s += line(0, th * 0.25, x1, y1 + th * 0.25, { stroke: crust, sw: 8 });
  }
  // top surface (with the wedge missing when gap)
  const topPath = gap > 0 ? poly2d([[0, 0], ...arcPts(a1, a0 + 360, rx, ry, 0, 60)]) : `M${-rx},0 A${rx},${ry} 0 1 0 ${rx},0 A${rx},${ry} 0 1 0 ${-rx},0 Z`;
  s += path(topPath, { fill: crust });
  const [cd, cid] = clipPathD(topPath);
  let tp = ellipse(0, 0, rx - 34, ry - 16, { fill: top, sw: 5 });
  // crust scallops
  for (let i = 0; i < 28; i++) { const a = i * 360 / 28, [x, y] = ePt(a, rx - 16, ry - 8); tp += ellipse(x, y, 16, 8, { fill: tone(crust, 0.12), sw: 3 }); }
  // the SpaceX wordmark piped in navy icing, lying flat on the top
  tp += at({ x: 4, y: -4, sy: 0.42 }, spacexLogo(66, { color: '#1f2b4d' }));
  for (const [x, y] of [[-150, -50], [150, 52], [-90, 64], [120, -66]]) tp += circle(x, y, 9, { fill: '#e8b54a', sw: 3 });
  s += cd + at({ clip: cid }, tp) + path(topPath);
  // knife marks before the slice comes out
  if (marks > 0 && gap === 0) for (const a of [a0, a1]) { const [x, y] = ePt(a); s += line(0, 0, x * marks, y * marks, { stroke: '#7a2a2a', sw: 6 }); }
  return s;
}
// The thin slice itself, in pie coordinates (same origin), so the caller can lift and move it.
export function pieSlice({ a0 = 38, a1 = 55 } = {}) {
  const { rx, ry, th, crust, crustLo, top, fill } = PIE;
  const [x0, y0] = ePt(a0), [x1, y1] = ePt(a1);
  let s = path(poly2d([[0, 0], [x1, y1], [x1, y1 + th], [0, th]]), { fill, sw: 5 });
  s += path(poly2d([...arcPts(a0, a1, rx, ry), ...arcPts(a1, a0, rx, ry, th)]), { fill: crustLo });
  s += path(poly2d([[0, 0], ...arcPts(a0, a1, rx, ry, 0, 8)]), { fill: crust });
  s += path(poly2d([[18, 6], ...arcPts(a0 + 2, a1 - 2, rx - 30, ry - 14, 0, 8)]), { fill: top, sw: 4 });
  return s;
}
// A big chef's knife, blade pointing down. Origin = blade tip.
export function knife({ len = 360 } = {}) {
  return path(`M0,0 C-30,-${len * 0.3} -44,-${len * 0.7} -40,-${len} L22,-${len} L22,-${len * 0.2} C20,-${len * 0.08} 12,-${len * 0.02} 0,0 Z`, { fill: '#dfe3ea' }) +
    line(-14, -len * 0.82, 14, -len * 0.82, { stroke: '#fff', sw: 4, op: 0.7 }) + path(`M-8,-${len * 0.15} C-22,-${len * 0.4} -26,-${len * 0.6} -24,-${len * 0.9}`, { stroke: '#fff', sw: 5, op: 0.6 }) +
    rect(-48, -len - 26, 78, 26, { fill: '#8d8a86', r: 5 }) + rect(-36, -len - 190, 54, 168, { fill: '#2a2932', r: 14 }) + circle(-9, -len - 70, 6, { fill: '#c8a24a', sw: 3 }) + circle(-9, -len - 140, 6, { fill: '#c8a24a', sw: 3 });
}
// A small dessert plate held out flat. Origin = centre.
export function plate({ r = 90 } = {}) {
  return ellipse(0, 6, r, r * 0.34, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + ellipse(0, 0, r, r * 0.34, { fill: '#fbf8f0' }) + ellipse(0, -2, r * 0.66, r * 0.22, { stroke: '#bdb8ae', sw: 4 });
}

// ================================================================== 7. raised
// SpaceX's vault hangar: steel trusses up top, riveted vault walls, a giant round vault door swung open on the
// left, gold shelves and the SpaceX wordmark on the back wall, a concrete floor at floorY.
export function vaultHangar({ t = 0, floorY = 1180, light = 0 } = {}) {
  let s = rect(X0, -300, XW, H + 600, { fill: '#5b6272', stroke: 'none' });
  // truss roof
  s += rect(X0, -300, XW, 580, { fill: '#3d4352', stroke: 'none' });
  for (let x = -200; x < W + 260; x += 180) s += path(`M${x},120 L${x + 90},260 L${x + 180},120`, { stroke: '#7a8294', sw: 9 });
  s += line(X0, 120, X0 + XW, 120, { stroke: '#7a8294', sw: 12 }) + line(X0, 270, X0 + XW, 270, { sw: 7 });
  // back wall: riveted steel panels
  for (let x = -160; x < W + 200; x += 240) for (let y = 300; y < floorY; y += 220) {
    s += rect(x, y, 230, 210, { fill: '#646b7c', sw: 4, r: 4 });
    for (const [dx, dy] of [[14, 14], [216, 14], [14, 196], [216, 196]]) s += circle(x + dx, y + dy, 5, { fill: '#8790a0', stroke: 'none' });
  }
  // gold shelves at the right
  for (const y of [760, 920]) { s += rect(780, y, 300, 20, { fill: '#3a3942', sw: 5 }); for (let i = 0; i < 4; i++) s += at({ x: 820 + i * 66, y }, path('M-28,0 L28,0 L20,-26 L-20,-26 Z', { fill: MONEY.gold, sw: 4 })); }
  // the SpaceX wordmark on a plaque high on the back wall
  s += rect(330, 620, 420, 110, { fill: '#1f2b4d', r: 10 }) + at({ x: 540, y: 676 }, spacexLogo(44, { color: '#f4f1e8' }));
  if (light > 0) s += circle(540, 900, 520, { fill: '#ffe9a8', stroke: 'none', op: 0.12 * light });
  // floor
  s += rect(X0, floorY, XW, H, { fill: '#8d8a86', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let i = -6; i <= 6; i++) s += line(540 + i * 140, floorY, 540 + i * 460, H + 100, { sw: 3, op: 0.15 });
  return s;
}
// The open vault door (round, thick, bolted), seen swung toward us at the left. Origin = hinge middle.
export function vaultDoor({ r = 380 } = {}) {
  let s = ellipse(-40, 0, r * 0.42, r, { fill: '#4a4f5c' });
  s += ellipse(0, 0, r * 0.38, r, { fill: '#9aa0ad' }) + ellipse(0, 0, r * 0.3, r * 0.82, { stroke: '#6d7382', sw: 6 }) + ellipse(0, 0, r * 0.18, r * 0.48, { fill: '#b9bfca', sw: 5 });
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += line(0, 0, Math.cos(a) * r * 0.16, Math.sin(a) * r * 0.44, { sw: 8 }); }
  s += ellipse(0, 0, r * 0.06, r * 0.14, { fill: '#e8b54a', sw: 5 });
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; s += ellipse(Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.94, 10, 14, { fill: '#c9ccd4', sw: 4 }); }
  return s;
}
// The counter board: "$NN BILLION" in marker on a navy board hanging on two cables. Origin = centre.
export function counterBoard({ value = 0, w = 860, h = 220, flash = 0 } = {}) {
  let s = line(-w * 0.34, -h / 2, -w * 0.4, -h / 2 - 300, { sw: 6 }) + line(w * 0.34, -h / 2, w * 0.4, -h / 2 - 300, { sw: 6 });
  s += rect(-w / 2 + 10, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.3)', stroke: 'none', r: 24 });
  s += rect(-w / 2, -h / 2, w, h, { fill: flash > 0 ? `rgb(${Math.round(lerp(31, 60, flash))},${Math.round(lerp(43, 110, flash))},${Math.round(lerp(77, 60, flash))})` : '#1f2b4d', r: 24 });
  s += rect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, { stroke: '#e8b54a', sw: 4, r: 16, op: 0.7 });
  const str = String(Math.round(value));
  // tiles for the two digits
  const tw = 100, tx0 = -285;
  s += text('$', -330, 48, { size: 124, font: 'marker', fill: C.yellow });
  for (let i = 0; i < 2; i++) {
    const ch = str.length === 2 ? str[i] : (i === 0 ? '' : str);
    s += rect(tx0 + i * (tw + 10), -80, tw, 160, { fill: '#fbf8f0', r: 12, sw: 6 }) + line(tx0 + i * (tw + 10) + 8, 0, tx0 + i * (tw + 10) + tw - 8, 0, { sw: 3, op: 0.3 });
    if (ch) s += text(ch, tx0 + i * (tw + 10) + tw / 2, 52, { size: 140, font: 'marker', fill: INK });
  }
  s += text('BILLION', -46, 38, { size: 84, font: 'marker', fill: C.yellow, anchor: 'start' });
  return s;
}
// A falling cash item for the pour: 0 note, 1 bag, 2 gold bar, 3 coin. Origin = centre.
export { coin };
