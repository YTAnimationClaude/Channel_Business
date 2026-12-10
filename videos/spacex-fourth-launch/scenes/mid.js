// Shots for L4-L7: climb, wobble, bump, payload, fumes, build, pad4.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { spaceSet, islandSet, islet, factorySet, officeCorner, palm } from '../props/sets.js';
import { falcon, stage1, stage2, flame, contrail, burst, payloadBox, launchStand, launchTower, ROCKET } from '../props/rocket.js';
import { zcam, orbitArc, redX, riseLines, sweatDrops } from '../props/extras.js';
import { execDesk, wallClock } from '../../../engine/props/office.js';
import { musk, crew } from '../cast.js';
import { controlShot } from './shared.js';
import { clipRect } from '../../../engine/core.js';

const mixHex = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
const STAGE_GAP = ROCKET.s1 + ROCKET.inter;   // first-stage height incl. interstage

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 6. climb: flight two rises; the sky darkens to black, the Earth curves in below, stars on "space",
  //    and the dashed orbit line appears far above.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tS = w('L4', 'space'), tSep = tS + 0.25;
    out.push({
      id: 'climb', from,
      sfx: [[0.05, 'rise', 0.6], [tS, 'sparkle', 0.6], [tSep, 'swish', 0.5]],
      render(t, ctx) {
        const p = ramp(t, 0, tS, ease.inOut);
        const earthY = lerp(2200, 1420, p);
        let s = spaceSet({ t, earthY, rot: t * 30 });
        // the blue sky fades away over the space picture
        s += rect(-300, -300, W + 600, H + 600, { fill: mixHex('#9fd6ee', '#171b30', p), stroke: 'none', op: 1 - p });
        if (p < 0.8) for (const [cx, cy, sp] of [[200, 600, 1], [800, 900, 1.3], [400, 1250, 0.8]]) s += at({ x: cx, y: cy + t * 900 * sp, s: 1.2, op: 1 - p }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill: '#fbf8f0', sw: 6 }));
        s += orbitArc(540, 2600, 2150, -Math.PI * 0.68, -Math.PI * 0.32, { p: ramp(t, tS, tS + 0.5), op: ramp(t, tS, tS + 0.3) });
        // rocket climbing from below to the middle
        const RY = tt => lerp(1190, 1000, ramp(tt, 0, tS + 0.3, ease.out)), RX = tt => lerp(800, 600, ramp(tt, 0, tS + 0.6, ease.inOut));
        const ry = RY(t), rx = RX(t) + Math.sin(t * 47) * 2.5 * (t < tSep ? 1 : 0);
        // the rocket leans into its climb (gravity turn), more while it slides left
        const tilt = -7 * ramp(t, 0, tS + 0.6, ease.inOut) - 3 * Math.sin(t * 1.7);
        // exhaust ribbon: streams from the nozzle straight down out of the frame (the camera rides with the rocket),
        // bending where the rocket slid sideways; it thins and fades as the air runs out
        const air = 1 - p * 0.75;
        if (t < tSep + 0.6) {
          const pts = [];
          for (let k = 0; k < 16; k++) { const tt = t - k * 0.12; pts.push([RX(Math.max(0, tt)), ry + 80 + k * 70 + (t - tt) * 60, Math.min(1, k / 9)]); }
          s += contrail(pts, { w0: 9, w1: 70 * air + 14, wave: 0.3, seed: 6, t, op: t > tSep ? 1 - ramp(t, tSep, tSep + 0.6) : 1 });
        }
        const sep = t > tSep ? (t - tSep) * 300 : 0;
        const s1y = ry + (t > tSep ? (t - tSep) * (t - tSep) * 500 : 0);
        let rk = at({ x: rx, y: s1y, s: 0.6, r: t > tSep ? -(t - tSep) * 20 : 0 }, stage1({ t, flame: t < tSep ? 1 : 0 }));
        rk += at({ x: rx, y: ry - STAGE_GAP * 0.6, s: 0.6 }, stage2({ t, flame: t > tSep + 0.15 ? 1 : 0, nozzleShow: t > tSep }));
        s += at({ x: rx, y: ry, r: tilt }, at({ x: -rx, y: -ry }, rk));
        if (t < tSep) s += riseLines(rx, ry + 120, 1, 4, 220);
        return zcam({ zoom: 1.0 + 0.04 * p, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 7. wobble: the upper stage alone above the Earth, below the orbit line. On "wobble" it starts to
  //    swing, more and more; on "shut" the flame coughs out and it tips over and falls away.
  {
    const from = n.word('L4', 'then') - 0.1, w = W_(from);
    const tWb = w('L4', 'wobble'), tSh = w('L4', 'shut'), tEa = w('L4', 'early');
    out.push({
      id: 'wobble', from,
      sfx: [[tWb, 'swish', 0.5], [tWb + 0.45, 'swish', 0.5], [tSh, 'fail', 0.7], [tEa, 'whoosh', 0.4]],
      render(t, ctx) {
        const amp = 4 + 26 * ramp(t, tWb, tSh, ease.in);
        const sway = Math.sin((t - tWb) * 9) * amp * (t > tWb ? 1 : 0.15);
        const fall = ramp(t, tSh + 0.1, ctx.dur, ease.in);
        const fk = t < tSh ? 1 : (t < tSh + 0.35 ? (Math.sin(t * 60) > 0 ? 0.6 : 0.1) : 0);
        // what the wall screen shows: the upper stage over the Earth, below the orbit line
        const [cd, cid] = clipRect(-390, -232, 780, 464, 8);
        let scr = circle(0, 1450, 1300, { fill: '#2f78b4', sw: 6 }) + circle(0, 1450, 1318, { stroke: '#7cc3e6', sw: 8, op: 0.5 });
        for (let i = 0; i < 18; i++) scr += circle(-380 + rnd(i * 3.3) * 760, -220 + rnd(i * 5.1) * 300, 3, { fill: '#fffbe6', stroke: 'none', op: 0.7 });
        scr += orbitArc(0, 1600, 1760, -Math.PI * 0.62, -Math.PI * 0.38, { sw: 6, dash: '4 18' });
        const x = sway * 1.5 + fall * 90, y = 60 + fall * 260;
        scr += at({ x, y: y - 60, s: 0.62, r: sway + fall * 140 }, stage2({ t, flame: fk }));
        if (t > tSh) scr += at({ x: x - 6, y: y + 30 }, burst((t - tSh) / 0.7, { r: 50, n: 7, color: '#6d6b72', hot: false }));
        scr = cd + at({ clip: cid }, scr);
        const react = t < tWb ? 'watch' : (t < tSh ? 'tense' : 'drop');
        const mk = t > tSh ? { mood: 'sad', armL: 'face', armR: 'down', lookY: 0.3 } : (t > tWb ? { mood: 'worried', armL: 'chin', sweat: 1 } : { mood: 'neutral' });
        const s = controlShot({ t, screen: scr, react, mk, lean: t > tWb && t < tSh ? sway * 0.15 : 0 });
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), fx: 540, fy: 760 }, s);
      },
    });
  }

  // 8. bump: flight three. Clean separation, then on "bumped" the spent first stage drifts back up and knocks
  //    into the upper stage: a burst star, the upper stage spins away.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tSp = w('L5', 'spent'), tB = w('L5', 'bumped'), tAb = w('L5', 'above');
    out.push({
      id: 'bump', from,
      sfx: [[tSp - 0.2, 'swish', 0.5], [tB, 'thud', 0.9], [tB + 0.05, 'boom', 0.4], [tAb, 'whoosh', 0.4]],
      render(t, ctx) {
        let s = spaceSet({ t: t + 6, earthY: 1500, rot: 140 + t * 30 });
        s += orbitArc(540, 2600, 2150, -Math.PI * 0.68, -Math.PI * 0.32);
        const sc = 0.66, cx = 540, base = 1180;
        // separation: gap opens, then the lower stage creeps back up and hits at tB
        const gap = keys(t, [[tSp - 0.3, 0], [tSp + 0.2, 90], [tB - 0.05, 120], [tB, 10, ease.in], [tB + 0.6, 260, ease.out]]);
        const hit = t > tB;
        const s2rot = hit ? ease.out(clamp((t - tB) / 1.2)) * 120 : 0;
        const s2dx = hit ? ease.out(clamp((t - tB) / 1.2)) * 160 : 0;
        const s2y = base - STAGE_GAP * sc - gap * sc - (hit ? (t - tB) * 40 : 0);
        s += at({ x: cx - (hit ? (t - tB) * 30 : 0), y: base + (hit ? (t - tB) * 60 : 0), s: sc, r: hit ? -(t - tB) * 12 : 0 }, stage1({ t, flame: t < tSp - 0.3 ? 1 : (t < tB ? 0.15 : 0) }));
        s += at({ x: cx + s2dx, y: s2y, s: sc, r: s2rot }, stage2({ t, nozzleShow: true, flame: t > tSp && t < tB ? 0.8 : 0 }));
        // the impact star
        const k = popInOut(t, tB, tB + 0.5, 0.15);
        if (k > 0) s += at({ x: cx + 10, y: base - STAGE_GAP * sc - 20, s: k }, path('M0,-110 L28,-36 L104,-50 L48,8 L90,76 L14,46 L-30,110 L-36,34 L-108,30 L-50,-16 L-84,-84 L-14,-40 Z', { fill: C.yellow, sw: 7 }) + circle(0, 0, 30, { fill: '#fffbe6', stroke: 'none' }));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), fx: 540, fy: 860, dx: shake(t, tB, 14, 0.4) }, s);
      },
    });
  }

  // 9. payload: the nose splits open and the cargo tumbles down towards the Earth: three satellites popping
  //    out one by one on "three", then a small silver urn on "ashes".
  {
    const from = n.word('L5', 'Down') - 0.1, w = W_(from);
    const t3 = w('L5', 'three'), tAs = w('L5', 'ashes'), tSc = w('L5', 'Scotty');
    out.push({
      id: 'payload', from,
      sfx: [[0.1, 'whoosh', 0.4], [t3, 'pop', 0.6], [t3 + 0.18, 'pop', 0.6], [t3 + 0.36, 'pop', 0.6], [tAs, 'ding', 0.5], [tSc + 0.2, 'fail', 0.4]],
      render(t, ctx) {
        let s = spaceSet({ t: t + 9, earthY: 1180, rot: 220 + t * 40 });
        // falling objects: x, delay, colour; they fall from the top towards the Earth with heat streaks
        const items = [
          { x: 300, t0: t3, kind: 'sat', col: '#d9b25a', r: 30 },
          { x: 560, t0: t3 + 0.18, kind: 'sat', col: '#e9e4d8', r: -20 },
          { x: 800, t0: t3 + 0.36, kind: 'sat', col: '#9fc07e', r: 15 },
          { x: 540, t0: tAs, kind: 'urn', r: 0 },
        ];
        // the broken upper stage tumbling in the top corner
        s += at({ x: 860, y: 420 + t * 30, s: 0.55, r: 60 + t * 40 }, stage2({ t, fairing: 0, nozzleShow: true }));
        for (const it of items) {
          const k = pop(t, it.t0, 0.3);
          if (k <= 0) continue;
          const ft = t - it.t0, y = 380 + ft * 140 + ft * ft * 40, rot = it.r + ft * 50 * (it.r >= 0 ? 1 : -1);
          const fade = 1 - clamp((y - 1000) / 220);
          if (fade <= 0) continue;
          // heat streaks above
          s += riseLines(it.x + 90, y - 330, clamp(ft * 2) * 0.9, 3, 160).replace(/stroke="[^"]+"/g, 'stroke="#ffd27a"');
          if (it.kind === 'sat') s += at({ x: it.x, y, s: k * 1.5 * (0.6 + 0.4 * fade), r: rot, op: fade }, payloadBox({ color: it.col }) + line(0, -70, 0, -110, { sw: 5 }) + circle(0, -114, 8, { fill: C.red, sw: 4 }));
          else s += at({ x: it.x, y: y + 80, s: k * 1.4, r: Math.sin(t * 3) * 12, op: fade }, path('M-34,0 Q-50,-60 -30,-90 L30,-90 Q50,-60 34,0 Z', { fill: '#c9ccd6', sw: 6 }) + rect(-36, -112, 72, 24, { fill: '#a9acb8', sw: 6, r: 6 }) + rect(-12, -128, 24, 18, { fill: '#a9acb8', sw: 5, r: 4 }) + flat('M14,-82 Q30,-50 20,-8 L30,-8 Q40,-50 28,-82 Z', 'rgba(255,255,255,0.6)') + path('M-14,-50 l6,-14 l6,14 l14,2 l-10,10 l3,14 l-13,-7 l-13,7 l3,-14 l-10,-10 Z', { fill: '#fffbe6', sw: 3 }));
        }
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.06, 1.0, ease.linear), fx: 540, fy: 820 }, s);
      },
    });
  }

  // 10. fumes: Musk at his desk in the factory office. The fuel gauge on the wall sinks to empty on "fumes";
  //     on the whiteboard, three rocket doodles are crossed out and the fourth gets circled on "fourth".
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tFu = w('L6', 'fumes'), t4 = w('L6', 'fourth'), tG = w('L6', 'game');
    out.push({
      id: 'fumes', from,
      sfx: [[tFu, 'fail', 0.5], [t4, 'scribble', 0.6], [tG, 'thud', 0.7]],
      render(t, ctx) {
        let s = officeCorner({ t, floorY: 1240 });
        // whiteboard with four rocket doodles (right)
        let wb = rect(-260, -170, 520, 340, { fill: '#fbfbf6', sw: 8, r: 8 }) + rect(-260, 170, 520, 18, { fill: C.grey3, sw: 5 });
        for (let i = 0; i < 4; i++) {
          const x = -195 + i * 130;
          wb += path(`M${x},60 V-60 Q${x},-110 ${x + 22},-130 Q${x + 44},-110 ${x + 44},-60 V60 Z M${x},40 l-18,30 h18 M${x + 44},40 l18,30 h-18`, { sw: 6, stroke: '#2a3a8a' }).replace(/stroke-width="6"/, 'stroke-width="6"');
          if (i < 3) wb += at({ x: x + 22, y: -20 }, redX(110, 1, { sw: 14 }));
        }
        const ck = ramp(t, t4, t4 + 0.4, ease.out);
        if (ck > 0) wb += path(`M${-195 + 3 * 130 + 22 + 80 * Math.cos(-1.6)},${-20 + 120 * Math.sin(-1.6)} ` + Array.from({ length: 30 }, (_, i) => { const a = -1.6 + (i / 29) * Math.PI * 2.1 * ck; return `L${(-195 + 3 * 130 + 22 + 80 * Math.cos(a)).toFixed(1)},${(-20 + 120 * Math.sin(a)).toFixed(1)}`; }).join(' '), { stroke: C.green, sw: 10 });
        // on "game over" a dashed red X hovers over the fourth, then fades
        const gk = popInOut(t, tG, ctx.dur + 1, 0.25);
        if (gk > 0) wb += at({ x: -195 + 3 * 130 + 22, y: -20, s: gk, op: 0.55 + 0.25 * Math.sin(t * 10) }, redX(130, 1, { sw: 12 }));
        s += at({ x: 735, y: 620, s: 0.9 }, wb);
        // the fuel gauge (left wall)
        const v = keys(t, [[0, 0.3], [tFu - 0.2, 0.25], [tFu + 0.3, 0.02, ease.in]]) + (t > tFu + 0.3 ? 0.012 * Math.sin(t * 25) : 0);
        let g = circle(0, 0, 150, { fill: '#fbf8f0', sw: 9 }) + circle(0, 0, 150, { stroke: C.grey5, sw: 20, op: 0.3 });
        g += path('M-110,40 A118,118 0 0 1 110,40', { stroke: C.grey2, sw: 22 }) + path('M-110,40 A118,118 0 0 1 -88,-26', { stroke: C.red, sw: 22 });
        g += text('E', -100, 90, { size: 56, font: 'marker', fill: C.red }) + text('F', 100, 90, { size: 56, font: 'marker', fill: INK });
        const a = lerp(Math.PI * 1.08, Math.PI * 1.92, v);
        g += line(0, 0, Math.cos(a) * 112, Math.sin(a) * 112, { sw: 10, stroke: C.red }) + circle(0, 0, 18, { fill: INK, stroke: 'none' });
        g += path('M-16,-60 h32 v-20 h-32 Z M-10,-80 v-10 h20 v10', { sw: 5, op: 0.7 });
        if (t > tFu + 0.3) g += circle(110, -110, 18, { fill: Math.sin(t * 10) > 0 ? '#ff5d4d' : '#6a2a2a', sw: 5 });
        s += at({ x: 165, y: 420, s: 0.66 }, g);
        // Musk at the desk, sweating
        const mood = t > tG ? 'sad' : 'worried';
        s += at({ x: 390, y: 1270, s: 1.6 }, person(musk, { ...idle(t, 1), legs: false, face: 0.25, lookX: t > t4 ? 0.8 : -0.4, lookY: t > t4 ? -0.3 : -0.5, mood, talk: 0, armL: [-112, -56], armR: t > tFu && t < tG ? 'chin' : [112, -56], sweat: 1 }));
        s += sweatDrops(390, 1270 - 372 * 1.6, 1.6, t, t > tG ? 2 : 1);
        s += at({ x: 540, y: 1190 }, execDesk(1100, 340, { top: '#8a6a4a', front: '#6e5238', inlay: '#5a4430' }));
        // papers and a mug on the desk
        s += at({ x: 820, y: 1162, r: -6 }, rect(-90, -10, 180, 16, { fill: '#fffdf6', sw: 5 }) + rect(-80, -24, 170, 16, { fill: '#f1ece0', sw: 5 }));
        s += at({ x: 180, y: 1160 }, rect(-34, -70, 68, 70, { fill: '#fbf8f0', sw: 6, r: 8 }) + path('M34,-55 q28,0 28,22 q0,22 -28,22', { sw: 6 }));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), fx: 540, fy: 860, dx: shake(t, tG, 8, 0.3) }, s);
      },
    });
  }

  // 11. build: the factory again. The crane lowers the upper stage onto the first stage on "together",
  //     the nose goes on with a pop on "rocket"; crates of parts around, the crew at work.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tTo = w('L7', 'together'), t4 = w('L7', 'fourth'), tR = w('L7', 'rocket');
    out.push({
      id: 'build', from,
      sfx: [[0.1, 'tick', 0.4], [tTo + 0.3, 'thud', 0.6], [tR, 'pop', 0.7], [tR + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        let s = factorySet({ t, floorY: 1200 });
        const rx = 600, ry = 1170, rs = 0.82;
        s += at({ x: rx, y: ry, s: rs }, launchStand());
        s += at({ x: rx, y: ry - 120 * rs - 60 * rs, s: rs }, stage1({ t }));
        // upper stage hangs from the crane hook and comes down
        const drop = ramp(t, 0, tTo + 0.3, ease.inOut);
        const s2y = lerp(ry - 180 * rs - STAGE_GAP * rs - 460, ry - 180 * rs - STAGE_GAP * rs, drop);
        s += line(rx, -100, rx, s2y - (ROCKET.s2 + 20) * rs, { sw: 6 }) + at({ x: rx, y: s2y - (ROCKET.s2 + 20) * rs }, path('M0,0 q-26,0 -26,24 q0,24 20,20', { sw: 9 }) + rect(-60, -10, 120, 20, { fill: C.yellow, sw: 5 }));
        const nk = pop(t, tR - 0.05, 0.3);
        s += at({ x: rx, y: s2y, s: rs }, stage2({ t, fairing: nk > 0 ? 1 : 0 }));
        // crates of parts and an engine on a cart
        for (const [x, y, w2, h2, c] of [[170, 1330, 220, 150, '#c99a62'], [120, 1200, 160, 120, '#b88a52'], [930, 1340, 200, 140, '#c99a62']]) s += at({ x, y }, rect(-w2 / 2, -h2, w2, h2, { fill: c, sw: 6, r: 4 }) + line(-w2 / 2, -h2 * 0.5, w2 / 2, -h2 * 0.5, { sw: 4, op: 0.4 }) + path(`M${-w2 / 2 + 20},${-h2 + 10} l${w2 - 40},${h2 - 20}`, { sw: 4, op: 0.25 }));
        // crew: one guiding the stage (left), one with a wrench (right)
        const done = t > tR;
        s += at({ x: 300, y: 1420, s: 1.35 }, person(crew[0], { ...idle(t, 2), face: 0.5, lookX: 0.7, lookY: -0.8, mood: done ? 'happy' : 'determined', armL: 'hip', armR: done ? 'cheer' : [180, -380 + 20 * Math.sin(t * 5)] }));
        s += at({ x: 870, y: 1420, s: 1.35 }, person(crew[2], { ...idle(t, 3), face: -0.5, lookX: -0.7, lookY: -0.6, mood: done ? 'happy' : 'neutral', armL: done ? 'cheer' : [-170, -300 + 30 * Math.sin(t * 8)], armR: 'hip' }));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.06, 1.0, ease.linear), fx: 560, fy: 820 }, s);
      },
    });
  }

  // 12. pad4: back on the island. The sun races across the sky (days going by) on "less than two months",
  //     and on "stood" the erector swings the fourth rocket upright on the pad.
  {
    const from = n.word('L7', 'In') - 0.1, w = W_(from);
    const tL = w('L7', 'less'), tM = w('L7', 'months'), tSt = w('L7', 'stood');
    out.push({
      id: 'pad4', from,
      sfx: [[tL, 'whoosh', 0.4], [tL + 0.35, 'whoosh', 0.4], [tSt, 'rise', 0.4], [tSt + 0.45, 'thud', 0.6]],
      render(t, ctx) {
        let s = islandSet({ t, sky: 'day', horizon: 900, padX: 560, padY: 1160, clouds: false });
        // the racing sun: a few quick arcs, then it settles high on the right
        const sp = ramp(t, tL - 0.1, tSt - 0.1, ease.inOut) * 3.0 + 0.3;
        const a = Math.PI * (1 + (sp % 1));
        const sx = 540 + Math.cos(a) * 560, sy = 900 + Math.sin(a) * 620;
        s += circle(sx, sy, 70, { fill: '#ffe08a', sw: 7 }) + circle(sx, sy, 100, { fill: '#ffe08a', stroke: 'none', op: 0.3 });
        const racing = t > tL - 0.1 && t < tSt - 0.1;
        if (racing) for (let i = 1; i < 5; i++) { const b = a - i * 0.07; s += circle(540 + Math.cos(b) * 560, 900 + Math.sin(b) * 620, 60 - i * 10, { fill: '#ffe08a', stroke: 'none', op: 0.5 - i * 0.1 }); }
        for (const [cx, cy, sc] of [[160, 380, 1.1], [780, 280, 1.3]]) { const x = ((cx + t * (racing ? 900 : 10) + 300) % (W + 600)) - 300; s += at({ x, y: cy, s: sc }, path('M-110,20 C-130,-20 -80,-50 -50,-34 C-40,-70 30,-74 44,-36 C80,-56 130,-20 104,20 Z', { fill: '#fbf8f0', sw: 6 })); }
        // erector: rocket lies on a strongback, pivoting about its base (pad at 560, 1100)
        const up = ramp(t, tSt - 0.1, tSt + 0.45, ease.out);
        const ang = lerp(-90, 0, up) + (up >= 1 ? 0 : 0);
        const px = 560, py = 1100, rs = 0.56;
        s += at({ x: px, y: py, s: rs }, launchStand() + launchTower({ h: 1100, x: 170, arms: ramp(t, tSt + 0.4, tSt + 0.8) }));
        s += at({ x: px - 60 * rs, y: py - 130 * rs, r: ang }, at({ x: 60 * rs, y: 0, s: rs }, rect(-70, -900, 20, 900, { fill: C.red, sw: 5 }) + at({ y: -66 }, falcon({ t, label: ang > -45 }))));
        s += at({ x: px - 60 * rs, y: py - 130 * rs }, circle(0, 0, 14, { fill: C.grey3, sw: 5 }));
        // a crew member watching from the beach, waving at the end
        s += at({ x: 170, y: 1260, s: 0.9 }, person(crew[1], { ...idle(t, 6), face: 0.6, lookX: 0.8, lookY: -0.5, mood: up >= 1 ? 'happy' : 'neutral', armL: 'hip', armR: up >= 1 ? 'wave' : 'chin' }));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fx: 540, fy: 900 }, s);
      },
    });
  }
  return out;
}
