// The poster picture shared by the first shot and the last shot (the loop): dusk over the launch island, the dashed
// orbit line high in the sky, three smoke trails that fall short of it (each ending in a dark puff and a red cross),
// the fourth rocket waiting on the pad, Musk and an engineer on the beach looking up.
import { C, INK, at, path, line, rect, circle, ellipse, flat, clamp, lerp, wob, pop } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { islandSet, beachFront } from '../props/sets.js';
import { falcon, stage1, stage2, launchStand, launchTower, contrail, blast, flame } from '../props/rocket.js';
import { orbitArc, redX } from '../props/extras.js';
import { musk, crew } from '../cast.js';

export const PO = { padX: 700, padY: 1060, rs: 0.56, orbit: [540, 2440, 2040] };

// sample a polyline into n evenly spread points
export function sample(pts, n) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const out = [];
  for (let k = 0; k < n; k++) {
    let want = (k / (n - 1)) * L, i = 0;
    while (i < seg.length - 1 && want > seg[i]) { want -= seg[i]; i++; }
    const f = seg[i] ? Math.min(1, want / seg[i]) : 0;
    out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]);
  }
  return out;
}

// three failed flight paths (frame coords): points with an age for puff size; end = where it failed
export const TRAILS = [
  { pts: [[700, 990], [692, 900], [676, 830], [646, 786], [606, 784], [578, 812]], end: [560, 800], rot: 150, xo: [-70, -40] },                         // fell back
  { pts: [[700, 990], [650, 890], [590, 780], [520, 690], [452, 620], [400, 586], [366, 588]], end: [340, 590], rot: 240, xo: [-10, -85] },            // wobbled out
  { pts: [[700, 990], [742, 880], [790, 760], [836, 650], [870, 560], [892, 490]], end: [900, 460], rot: 160, xo: [-80, -10] },                         // stages bumped
];

// a small failed rocket at the end of a trail: tumbling, nose down, with a dark puff behind it
export function brokenRocket(x, y, rot, k = 1, c = 0, i = 0) {
  // two halves of a rocket bent apart at the break, a dark puff and a little fire at the break
  const r = rot + Math.sin(c * 2 + i) * 4, sc = 0.24 * k;
  let body = at({ x: 0, y: 0, r: 12 }, at({ y: 260 }, stage1({ t: c, label: false })));          // lower half hangs below the break
  body += at({ x: 0, y: -40, r: -14 }, stage2({ t: c, nozzleShow: false }));                      // upper half above it
  let s = at({ x, y }, blast(0.45, { r: 46 * k, hot: false, color: '#5b5a60', seed: 5 + i * 3, t: c }));
  s += at({ x, y, s: sc, r }, body);
  s += at({ x, y, s: 0.5 * k }, flame(0.8, c + i, { w: 90, len: -150 }));
  return s;
}

// st: { clock, xs: [k1,k2,k3] scale of each cross (default 1), orbitP, orbitGlow, mood, look, puff (extra pulse per trail) }
export function poster(st = {}) {
  const c = st.clock ?? 0, { padX, padY, rs } = PO, [ocx, ocy, orr] = PO.orbit;
  let s = islandSet({ t: c, sky: 'dusk', horizon: 1000, padX, padY: padY + 10 });
  // the orbit line
  const og = st.orbitGlow || 0;
  if (og > 0) s += orbitArc(ocx, ocy, orr, -Math.PI * 0.68, -Math.PI * 0.32, { p: 1, sw: 9 + 14 * og, color: '#fff7d0', op: 0.35 * og, dash: '1 0' });
  s += orbitArc(ocx, ocy, orr, -Math.PI * 0.68, -Math.PI * 0.32, { p: st.orbitP ?? 1, sw: 10 + 3 * og, dash: '6 30' });
  // the three failed flights: smoke ribbons from the pad to where each one failed. st.fly[i] (0..1) replays flight i:
  // the old ribbon rewinds to the pad, then a small rocket flies the path again, drawing a fresh ribbon behind it,
  // and the broken rocket comes back with a blast when it arrives (st.boom[i] = seconds since it arrived).
  TRAILS.forEach((tr, i) => {
    const P = sample(tr.pts, 30), n = P.length, f = st.fly ? st.fly[i] : null;
    let u = 1;
    if (f !== null && f !== undefined && f < 1) u = f < 0.2 ? 1 - f / 0.2 : (f - 0.2) / 0.8;   // rewind, then fly
    const m = Math.max(2, Math.round(u * (n - 1)) + 1);
    if (u > 0.02) s += contrail(P.slice(0, m).map(([x, y], j) => [x, y, 1 - j / (n - 1) * (n - 1) / (m - 1)]), { w0: 5, w1: 36, wave: 0.3, color: '#fbf3e4', shade: 'rgba(120,70,60,0.2)', seed: 3 + i * 9, t: c, sw: 6 });
    if (f !== null && f !== undefined && f >= 0.2 && f < 1) {
      const h = P[m - 1], q = P[Math.max(0, m - 3)], ang = Math.atan2(h[0] - q[0], q[1] - h[1]) * 180 / Math.PI;
      s += at({ x: h[0], y: h[1], r: ang }, at({ s: 0.22, y: -70 * 0.22 }, falcon({ t: c, flame: 1, label: false })));
    }
  });
  TRAILS.forEach((tr, i) => {
    const f = st.fly ? st.fly[i] : null, flying = f !== null && f !== undefined && f < 1;
    const bt = st.boom ? st.boom[i] : -1;
    if (!flying) {
      const k = bt >= 0 ? pop(bt, 0, 0.3) : 1;
      s += brokenRocket(tr.end[0], tr.end[1], tr.rot, 1.2 * k, c, i);
      if (bt >= 0 && bt < 0.9) s += at({ x: tr.end[0], y: tr.end[1] }, blast(bt / 0.6, { r: 90, seed: 11 + i, t: c }));
    }
    const xk = st.xs ? st.xs[i] : 1;
    if (xk > 0 && !flying) s += at({ x: tr.end[0] + tr.xo[0], y: tr.end[1] + tr.xo[1], s: xk, r: -6 + i * 5 }, redX(58, 1, { sw: 14 }));
  });
  // the fourth rocket on the pad
  s += at({ x: padX, y: padY - 6, s: rs }, launchTower({ h: 1120, x: 150 }) + launchStand());
  s += at({ x: padX, y: padY - 66 * rs - 6, s: rs }, falcon({ t: c }));
  // the beach and the two watchers
  s += beachFront({ y: 1430, t: c });
  // beach details: footprints, a cool box with a radio on it, a crab
  for (let i = 0; i < 7; i++) s += ellipse(560 + i * 60 + (i % 2) * 14, 1700 - i * 30 + (i % 2) * 18, 12, 20, { fill: '#c9b27a', stroke: 'none', op: 0.8 });
  s += at({ x: 760, y: 1530 }, ellipse(0, 4, 130, 16, { fill: C.shadow, stroke: 'none' }) + rect(-110, -110, 220, 110, { fill: '#3d8fc4', sw: 7, r: 10 }) + rect(-120, -130, 240, 34, { fill: '#fbf8f0', sw: 7, r: 10 }) + rect(-40, -146, 80, 18, { fill: C.grey4, sw: 5, r: 6 }) + line(-110, -50, 110, -50, { sw: 4, op: 0.3 }) +
    at({ x: 30, y: -130 }, rect(-60, -70, 120, 70, { fill: C.red, sw: 6, r: 10 }) + circle(-26, -35, 20, { fill: C.grey5, sw: 5 }) + rect(10, -52, 36, 10, { fill: C.grey5, stroke: 'none' }) + rect(10, -34, 36, 10, { fill: C.grey5, stroke: 'none' }) + line(40, -70, 60, -130, { sw: 5 })));
  const cr = Math.sin(c * 2) * 10;
  s += at({ x: 150 + cr, y: 1640 }, ellipse(0, 0, 40, 26, { fill: '#e8893a', sw: 6 }) + path('M-30,10 l-20,16 M-24,16 l-14,20 M30,10 l20,16 M24,16 l14,20', { sw: 5 }) + path('M-30,-14 q-30,-30 -10,-40 M30,-14 q30,-30 10,-40', { sw: 6 }) + circle(-40, -54, 12, { fill: '#e8893a', sw: 5 }) + circle(40, -54, 12, { fill: '#e8893a', sw: 5 }) + circle(-10, -26, 5, { fill: INK, stroke: 'none' }) + circle(10, -26, 5, { fill: INK, stroke: 'none' }));
  const look = st.look ?? -0.7;
  s += at({ x: 200, y: 1480, s: 1.12 }, person(crew[1], { ...idle(c, 5), face: 0.3, lookX: 0.5, lookY: look, mood: 'worried', armL: 'chin', armR: 'chest' }));
  s += at({ x: 420, y: 1500, s: 1.2 }, person(musk, { ...idle(c, 1), face: 0.45, lookX: 0.6, lookY: look, mood: st.mood || 'worried', armL: 'hip', armR: 'chin', sweat: st.sweat ?? 1 }));
  return s;
}

// ---------------------------------------------------------------------------------------------------------
// The control room picture (used by the wobble, launch and cheer shots): the big wall screen (screen svg is drawn
// in a 780 x 464 box centred on 0,0), two engineers seen from behind at the console, Musk standing on the right.
// st: { t, screen, react: 'watch'|'tense'|'drop'|'cheer', mk (musk pose overrides), glow, lean }
import { controlRoom, consoleDesk, deskMonitor } from '../props/sets.js';
import { confettiBurst } from '../../../engine/props/stagecraft.js';
export function controlShot(st = {}) {
  const t = st.t || 0, r = st.react || 'watch';
  let s = controlRoom({ t, screen: st.screen || '', glow: st.glow || 0 });
  const arms = {
    watch: [['table', 'table'], ['table', 'chin']],
    tense: [[[-60, -330], [60, -330]], ['chest', 'chin']],
    drop: [['head', 'head'], ['down', 'face']],
    cheer: [['cheer', 'cheer'], ['cheer', 'up']],
  }[r];
  const bob = r === 'cheer' ? Math.abs(Math.sin(t * 9)) * -24 : 0;
  // engineers from behind (left and middle)
  s += at({ x: 250, y: 1380 + bob, s: 1.2 }, person(crew[0], { ...idle(t, 2), view: 'back', legs: false, lean: st.lean || 0, armL: arms[0][0], armR: arms[0][1] }));
  s += at({ x: 590, y: 1390 - bob * 0.7, s: 1.2 }, person(crew[3], { ...idle(t, 4), view: 'back', legs: false, lean: -(st.lean || 0), armL: arms[1][0], armR: arms[1][1] }));
  s += at({ x: 540, y: 1230 }, consoleDesk(1180, 420, { t }));
  s += at({ x: 160, y: 1216 }, deskMonitor({ w: 200, h: 130, content: line(-60, 0, 60, 0, { stroke: '#7be36a', sw: 5 }) }));
  s += at({ x: 420, y: 1216 }, deskMonitor({ w: 170, h: 120, content: circle(0, 0, 30, { stroke: '#7be36a', sw: 5 }) }));
  // Musk standing on the right, three-quarter view, watching the screen
  const mk = { ...idle(t, 1), face: -0.4, lookX: -0.6, lookY: -0.5, mood: 'worried', armL: 'chin', armR: 'hip', ...(st.mk || {}) };
  s += at({ x: 840, y: 1400 + (r === 'cheer' ? bob : 0), s: 1.4 }, person(musk, mk));
  if (r === 'cheer' && st.cheerT !== undefined) s += at({ x: 540, y: 500 }, confettiBurst(st.cheerT, { n: 50, seed: 3, speed: 1300 }));
  return s;
}
