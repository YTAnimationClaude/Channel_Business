// Shots for L1-L3: hook (poster), factory, island, nut, crash.
import { W, H, C, INK, at, tween, ramp, keys, pop, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { poster } from './shared.js';
import { islandSet, islet, factorySet, palm } from '../props/sets.js';
import { falcon, stage1, launchStand, launchTower, flame, contrail, smokeBank, blast, steam } from '../props/rocket.js';
import { zcam, riseLines } from '../props/extras.js';
import { musk, crew } from '../cast.js';

const bump = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin(((t - t0) / d) * Math.PI));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. On "three" the three failure puffs pulse one by one, on "failed" the red crosses
  //    hit again, on "orbit" the dashed orbit line lights up and both watchers look up at it.
  {
    const from = 0, w = W_(from);
    const t3 = w('L1', 'three'), tF = w('L1', 'failed'), tO = w('L1', 'orbit');
    out.push({
      id: 'hook', from,
      sfx: [[t3 - 0.04, 'whoosh', 0.45], [t3 + 0.22, 'whoosh', 0.45], [t3 + 0.48, 'whoosh', 0.45], [t3 + 0.48, 'boom', 0.35], [t3 + 0.74, 'boom', 0.35], [t3 + 1.0, 'boom', 0.35], [tF, 'fail', 0.6], [tO, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        // the three flights replay one after another on "three rockets": rewind, fly, fail
        const f0 = [0, 1, 2].map(i => t3 - 0.12 + i * 0.26), fd = 0.6;
        const fly = f0.map(a => (t < a ? null : (t - a) / fd));
        const boom = f0.map(a => (t < a + fd ? -1 : t - a - fd));
        const xs = [0, 1, 2].map(i => (boom[i] >= 0 ? pop(boom[i], 0.05, 0.25) : 1) * (1 + 0.35 * bump(t, tF + i * 0.08, 0.3)));
        const og = ramp(t, tO, tO + 0.3, ease.out) * (0.7 + 0.3 * Math.sin((t - tO) * 6));
        return zcam({ zoom, fx: 540, fy: 820 }, poster({ clock: t, fly, boom, xs, orbitGlow: t > tO ? og : 0, look: t > tO ? -0.95 : -0.7 }));
      },
    });
  }

  // 2. factory: the first Falcon 1 stands finished in the shed; on "Elon" Musk steps in and presents it,
  //    on "SpaceX" the crew on the scaffold cheer, sparks from a welder.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tY = w('L2', '2006'), tE = w('L2', 'Elon'), tS = w('L2', 'SpaceX');
    const dur = w('L2', 'Falcon') - 0.1;
    out.push({
      id: 'factory', from,
      sfx: [[tY, 'scribble', 0.4], [tE - 0.2, 'whoosh', 0.4], [tS, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = factorySet({ t, floorY: 1200 });
        // the rocket upright in a work stand, scaffold tower on its left
        const rx = 720, ry = 1150, rs = 0.86;
        s += at({ x: rx, y: ry + 20, s: rs }, launchStand());
        s += at({ x: rx, y: ry - 120 * rs + 20 - 60 * rs, s: rs }, falcon({ t }));
        // scaffold
        const sx = 470;
        let sc = '';
        for (const y of [1290, 1010, 730]) sc += rect(sx - 110, y - 20, 220, 22, { fill: C.yellow, sw: 6 });
        sc += line(sx - 100, 1290, sx - 100, 670, { sw: 9 }) + line(sx + 100, 1290, sx + 100, 670, { sw: 9 });
        for (const y of [1170, 890]) sc += line(sx - 100, y + 100, sx + 100, y - 100, { sw: 5, op: 0.7 }) + line(sx + 100, y + 100, sx - 100, y - 100, { sw: 5, op: 0.7 });
        s += sc;
        // crew on the scaffold: one welding the rocket (top), one with a clipboard (middle)
        const cheer = t > tS + 0.1;
        s += at({ x: sx + 30, y: 710, s: 0.8 }, person(crew[0], { ...idle(t, 2), face: 0.6, lookX: cheer ? 0.2 : 0.9, mood: cheer ? 'happy' : 'determined', armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : [170, -250] }));
        s += at({ x: sx - 20, y: 990, s: 0.8 }, person(crew[3], { ...idle(t, 4), face: 0.3, lookX: 0.6, lookY: -0.3, mood: cheer ? 'happy' : 'neutral', armL: 'chest', armR: cheer ? 'up' : 'chin' }));
        // welding sparks at the rocket skin (stop when they cheer)
        if (!cheer) for (let i = 0; i < 7; i++) { const ph = (t * 3 + i / 7) % 1, a = -1.2 + i * 0.5; s += circle(670 + Math.cos(a) * 80 * ph, 470 + Math.sin(a) * 40 * ph + 120 * ph * ph, 6 * (1 - ph) + 2, { fill: C.yellow, stroke: 'none' }); }
        // Musk steps in from the left on "Elon" and presents the rocket
        const tin = ramp(t, tE - 0.3, tE + 0.15, ease.out);
        const mx = lerp(-200, 230, tin);
        s += at({ x: mx, y: 1430, s: 1.5 }, person(musk, { ...idle(t, 1), face: tin < 1 ? 0.6 : 0.2, lookX: t > tS ? 0.2 : 0.5, mood: 'happy', mouth: t > tS ? 'grin' : 'smile', stride: tin > 0 && tin < 1 ? Math.sin(t * 16) * 0.7 : 0, armL: 'hip', armR: t > tE + 0.1 ? 'point' : 'down' }));
        // toolbox and a gas bottle on the floor for depth
        s += at({ x: 980, y: 1330 }, rect(-80, -70, 160, 70, { fill: C.red, sw: 6, r: 6 }) + path('M-40,-70 v-24 h80 v24', { sw: 7 }) + line(-80, -40, 80, -40, { sw: 4, op: 0.5 }));
        return zcam({ zoom, fx: 560, fy: 860 }, s);
      },
    });
  }

  // 3. island: from a close look at the rocket on its pad the camera pulls far back: a speck of an island in a huge sea.
  {
    const from = n.word('L2', 'Falcon') - 0.1, w = W_(from);
    const tF = w('L2', 'Falcon'), tP = w('L2', 'Pacific'), tI = w('L2', 'island');
    out.push({
      id: 'island', from,
      sfx: [[tF + 0.1, 'whoosh', 0.5], [tI, 'splash', 0.35]],
      render(t, ctx) {
        let s = islandSet({ t, sky: 'day', horizon: 640, island: false });
        // gulls
        for (let i = 0; i < 3; i++) { const x = ((200 + i * 260 + t * 60) % 1300) - 100, y = 520 + i * 60 + Math.sin(t * 3 + i) * 10; s += path(`M${x - 24},${y} q12,-14 24,0 q12,-14 24,0`, { sw: 5 }); }
        const ix = 540, iy = 1060, is = 0.42;
        s += at({ x: ix, y: iy, s: is }, at({ x: -540, y: -1080 }, islet({ t, padX: 540, padY: 1080 })) +
          at({ x: 0, y: -10 }, launchStand()) + at({ x: 0, y: -60, s: 0.62 }, falcon({ t })) + at({ x: 0, y: -10, s: 0.62 }, launchTower({ h: 1150, x: 150 })));
        // ripples round the island
        for (let k = 0; k < 2; k++) { const ph = ((t * 0.5 + k * 0.5) % 1); s += ellipse(ix, iy + 30, 260 + 160 * ph, 40 + 26 * ph, { stroke: '#fbf8f0', sw: 5, op: 0.6 * (1 - ph) }); }
        // pull back: zoom from the rocket to the whole sea
        const zoom = keys(t, [[0, 3.1], [tP, 1.6, ease.inOut], [tI + 0.4, 1.0, ease.out]]);
        const fy = keys(t, [[0, 900], [tI + 0.4, 960]]);
        return zcam({ zoom, fx: ix, fy }, s);
      },
    });
  }

  // 4. nut: close-up inside the engine bay. A rusty nut on the fuel line; on "leaked" fuel drips out,
  //    on "engine" the drops land on the hot engine and sizzle.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tC = w('L3', 'corroded'), tL = w('L3', 'leaked'), tE = w('L3', 'engine');
    const dur = w('L3', 'It') - 0.1;
    out.push({
      id: 'nut', from,
      sfx: [[tC, 'scribble', 0.4], [tL, 'tick', 0.6], [tL + 0.35, 'tick', 0.5], [tE, 'splash', 0.4], [tE + 0.1, 'fail', 0.3]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.1, ease.linear);
        // engine bay: dark metal walls with rivets and pipes
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#3e4152', stroke: 'none' });
        for (let x = -200; x < W + 200; x += 240) s += rect(x, -300, 220, H + 600, { fill: '#464a5c', stroke: 'rgba(0,0,0,0.35)', sw: 5 });
        for (let x = -190; x < W + 200; x += 240) for (let y = 120; y < H; y += 160) s += circle(x + 18, y, 7, { fill: '#5b5f72', sw: 3 }) + circle(x + 202, y, 7, { fill: '#5b5f72', sw: 3 });
        // background pipes
        s += path('M-100,420 H300 Q360,420 360,480 V620', { stroke: INK, sw: 44 }) + path('M-100,420 H300 Q360,420 360,480 V620', { stroke: '#8d8a86', sw: 30 });
        s += path('M1200,980 H860 Q800,980 800,920 V760', { stroke: INK, sw: 44 }) + path('M1200,980 H860 Q800,980 800,920 V760', { stroke: '#a9a6a0', sw: 30 });
        // the fuel line, big, across the frame, with the nut
        s += rect(-200, 640, 640, 90, { fill: '#c9c2b2', sw: 8, r: 10 }) + rect(-200, 650, 640, 20, { fill: 'rgba(255,255,255,0.4)', stroke: 'none' });
        s += rect(640, 640, 640, 90, { fill: '#c9c2b2', sw: 8, r: 10 }) + rect(640, 650, 640, 20, { fill: 'rgba(255,255,255,0.4)', stroke: 'none' });
        const nk = 1 + 0.12 * Math.sin(clamp((t - tC) / 0.4) * Math.PI);
        let nut = '';
        const hex = (r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.85).toFixed(1)}`; }).join(' ');
        nut += `<polygon points="${hex(150)}" fill="#b9a98a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
        nut += `<polygon points="${hex(110)}" fill="#cbbd9e" stroke="${INK}" stroke-width="5" stroke-linejoin="round" opacity="0.9"/>`;
        // rust patches grow on "corroded"
        const rk = ramp(t, tC - 0.1, tC + 0.5, ease.out);
        for (const [x, y, r] of [[-80, -40, 44], [60, 50, 38], [90, -60, 28], [-40, 70, 30], [10, -90, 22]]) nut += circle(x, y, r * rk, { fill: '#b5652e', stroke: 'none', op: 0.85 }) + circle(x + 8, y - 6, r * rk * 0.5, { fill: '#8a4a22', stroke: 'none', op: 0.8 });
        nut += path(`M-20,-110 l20,50 l-24,40 l30,60`, { sw: 7, op: rk });
        s += at({ x: 540, y: 685, s: nk }, nut);
        // drips of fuel from the crack to the engine below
        if (t > tL - 0.05) for (let i = 0; i < 6; i++) {
          const t0 = tL + i * 0.32, ph = (t - t0) / 0.6;
          if (ph < 0 || ph > 1) continue;
          const y = lerp(800, 1120, ease.in(ph));
          s += path(`M540,${y - 26} q-18,30 0,40 q18,-10 0,-40 Z`, { fill: '#c9b04a', sw: 5 });
        }
        // the drip forming at the crack
        if (t > tL - 0.2) s += path(`M540,770 q-20,34 0,46 q20,-12 0,-46 Z`, { fill: '#c9b04a', sw: 5 });
        // the engine top (hot), bottom of frame above the caption band
        s += path('M200,1220 L340,1080 L740,1080 L880,1220 Z', { fill: '#6d6b72', sw: 8 }) + rect(330, 1050, 420, 40, { fill: '#5b5a60', sw: 7, r: 8 });
        const hot = 0.5 + 0.5 * Math.sin(t * 5);
        s += path('M230,1210 L350,1094 L730,1094 L850,1210', { stroke: '#ff8a3a', sw: 10, op: 0.5 + 0.3 * hot });
        // sizzle puffs where the drops land
        if (t > tE) s += at({ x: 540, y: 1060 }, steam(t - tE, { n: 3, h: 180, spread: 110, seed: 2 }));
        if (t > tE + 0.1) s += at({ x: 540, y: 1075 }, flame(clamp((t - tE - 0.1) * 2) * 0.5, t, { w: 120, len: -200 }));
        return zcam({ zoom, fx: 540, fy: 820, dx: shake(t, tE, 6, 0.3) }, s);
      },
    });
  }

  // 5. crash: wide view of the island. Lift-off, flames at the engine on "fire", it pitches over on "crashed"
  //    and comes down on the reef beside the island.
  {
    const from = n.word('L3', 'It') - 0.1, w = W_(from);
    const tFi = w('L3', 'fire'), tCr = w('L3', 'crashed'), tR = w('L3', 'reef');
    out.push({
      id: 'crash', from,
      sfx: [[0.05, 'rise', 0.6], [tFi, 'fail', 0.5], [tCr, 'whoosh', 0.6], [tR + 0.05, 'boom', 0.8], [tR + 0.15, 'splash', 0.7]],
      render(t, ctx) {
        let s = islandSet({ t, sky: 'day', horizon: 900, padX: 600, padY: 1160 });
        const padY = 1100;
        s += at({ x: 600, y: padY, s: 0.55 }, launchTower({ h: 1100, x: 150, arms: 1 - ramp(t, 0, 0.2) }) + launchStand());
        // flight: straight up with a shudder, then on "crashed" it arcs over to the left (a curve, not a line),
        // tumbling nose down onto the reef at (330, 1150). F(tt) gives the rocket centre and angle at any time.
        const F = (tt) => {
          const up = ramp(tt, 0.1, tCr, ease.in) * 380, fall = ramp(tt, tCr, tR + 0.05, ease.in);
          const x0 = 600, y0 = padY - 40 - 240 - up;
          // quadratic arc from the top of the climb over to the reef
          const cx = 520, cy = y0 - 130, x1 = 330, y1 = 960, u = fall;
          const x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
          const ang = lerp(0, -165, ramp(tt, tCr - 0.15, tR, ease.inOut)) + Math.sin(tt * 20) * 3 * ramp(tt, tFi, tFi + 0.3) + (tt > tFi ? Math.sin(tt * 47) * 1.5 : 0);
          return [x + (tt > 0.1 && tt < tCr ? Math.sin(tt * 53) * 3 : 0), y, ang];
        };
        const [x, y, ang] = F(t);
        // smoke ribbon from the nozzle: white while it climbs, dark and thick once it is on fire
        const nz = (tt) => { const [xx, yy, aa] = F(tt), r = aa * Math.PI / 180; return [xx - Math.sin(r) * 245, yy + Math.cos(r) * 245]; };
        const tEnd = Math.min(t, tR);
        if (t > 0.12) {
          const N = 34, pts = [];
          for (let k = 0; k < N; k++) { const tt = lerp(0.08, tEnd, 1 - Math.pow(1 - k / (N - 1), 2)); const [px, py] = nz(tt); pts.push([px, py, clamp((tEnd - tt) / 1.6)]); }
          if (t >= tR) pts.push([330, 960, 0], [270, 1110, 0]);   // the body came down here: the ribbon reaches the reef
          s += contrail(pts, { w0: 12, w1: 64, wave: 0.3, seed: 4, t, color: '#f4f0e6' });
          if (t > tFi) {
            const dk = [];
            for (let k = 0; k < 24; k++) { const tt = lerp(tFi, tEnd, 1 - Math.pow(1 - k / 23, 2)); const [px, py] = nz(tt); dk.push([px, py, clamp((tEnd - tt) / 1.2)]); }
            if (t >= tR) dk.push([330, 960, 0], [270, 1110, 0]);
            if (tEnd - tFi > 0.05) s += contrail(dk, { w0: 5, w1: 26, wave: 0.35, seed: 8, t, color: '#8a8790', shade: 'rgba(0,0,0,0.18)', sw: 5 });
          }
        }
        if (t < tR + 0.05) {
          let r = at({ y: 480 - 60 }, falcon({ t, flame: t > 0.05 ? (t > tCr ? 0.4 : 1) : 0 }));
          // fire round the engine on "fire"
          const fk = ramp(t, tFi - 0.05, tFi + 0.25, ease.out);
          if (fk > 0) for (let i = 0; i < 5; i++) r += at({ x: -60 + i * 30, y: 480 - 70 - (i % 2) * 40, s: fk * (0.8 + 0.3 * Math.sin(t * 17 + i)) }, flame(1, t + i, { w: 70, len: -170, seed: i }));
          s += at({ x, y, s: 0.5, r: ang }, r);
        }
        // a puff of smoke on the pad at lift-off, rolling out sideways
        if (t > 0.05) s += at({ x: 600, y: padY - 20 }, smokeBank(ramp(t, 0.05, 0.8, ease.out) * (1 - 0.4 * ramp(t, 1.2, 2.2)), { w: 260, h: 80, t, seed: 3 }));
        // impact on the reef: splash and smoke burst
        if (t > tR) {
          const p = (t - tR) / 0.9;
          s += at({ x: 230, y: 1170 }, blast(p, { r: 220, color: '#6d6b72', t }));
          // the splash: water spurts flung out as teardrops
          for (let i = 0; i < 8; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 7), d = 150 + 200 * ease.out(clamp(p)), dx = Math.cos(a) * d, dy = Math.sin(a) * d + 300 * p * p, k2 = 1 - clamp(p) * 0.7, ra = Math.atan2(Math.sin(a) * 260 + 600 * p, Math.cos(a)) * 180 / Math.PI - 90; s += at({ x: 230 + dx, y: 1170 + dy, r: ra, s: k2 }, path('M0,-30 C14,-8 16,8 0,14 C-16,8 -14,-8 0,-30 Z', { fill: '#cfe8f4', sw: 4 })); }
        }
        const zoom = tween(t, 0, ctx.dur, 1.12, 1.0, ease.out);
        return zcam({ zoom, fx: 540, fy: lerp(900, 980, ramp(t, tCr, tR)), dx: shake(t, tR + 0.05, 16, 0.5), dy: shake(t, tR + 0.05, 10, 0.5) }, s);
      },
    });
  }
  return out;
}
