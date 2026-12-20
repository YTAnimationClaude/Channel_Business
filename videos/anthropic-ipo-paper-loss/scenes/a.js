// Shots for L1-L6: hook (poster), filing, sales, bottom, five, valuable.
import { W, H, C, INK, at, tween, ramp, pop, popInOut, shake, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { poster, zcam, lossCard } from './shared.js';
import { hqOffice, deskFront, s1Doc, statement, chartBoard, logoBalloon, paperNumber, cashStack, RED } from '../props/sets.js';
import { dario, staff, traders } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. On "lost" the red bottom line on Dario's card pulses and shakes; on "Wall Street" the exchange
  //    screen flashes and its line redraws; on "bought" bills rain into the money sack, which swells on "$81".
  {
    const from = 0, w = W_(from);
    const tLost = w('L1', 'lost'), t80 = w('L1', '$80'), tWall = w('L1', 'Wall'), tBo = w('L1', 'bought'), t81 = w('L1', '$81');
    out.push({
      id: 'hook', from,
      sfx: [[t80, 'stamp', 0.7], [tLost, 'thud', 0.4], [tWall, 'whoosh', 0.4], [tBo, 'cash', 0.7], [t81, 'cash', 0.6], [t81 + 0.1, 'cheer', 0.35]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.03, 1.1, ease.linear);
        const pulse = t > t80 ? Math.exp(-(t - t80) * 4) * Math.abs(Math.sin((t - t80) * 9)) : 0;
        const chart = t < tWall ? 1 : ramp(t, tWall, tWall + 0.9, ease.out);
        const flash = t > tWall ? Math.max(0, 1 - (t - tWall) * 4) : 0;
        const swell = t > t81 ? Math.exp(-(t - t81) * 3) * Math.abs(Math.sin((t - t81) * 8)) : 0;
        const s = poster({ clock: t, pulse, shake: shake(t, t80, 12, 0.4), chart: Math.max(0.12, chart), flash, rain: t > tBo ? t - tBo : -1, swell });
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, t80, 8, 0.3) }, s);
      },
    });
  }

  // 2. filing: Anthropic's office. Dario at his desk; on "October" the thick S-1 drops into his hands; on "opened" its
  //    cover swings open; on "public" faces pop up at the window to look in.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tOct = w('L2', 'October'), tOp = w('L2', 'opened'), tBo = w('L2', 'books'), tPub = w('L2', 'public');
    out.push({
      id: 'filing', from,
      sfx: [[tOct - 0.2, 'whoosh', 0.5], [tOct + 0.1, 'thud', 0.7], [tOp, 'swish', 0.6], [tPub, 'pop', 0.5], [tPub + 0.15, 'pop', 0.4], [tPub + 0.3, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const peek = [0, 0.15, 0.3].map(d => ramp(t, tPub - 0.1 + d, tPub + 0.25 + d, ease.back));
        const view = [[-110, staff[0], 0.4], [10, traders[3], -0.1], [130, traders[1], -0.4]].map(([x, cfg, f], i) =>
          at({ x, y: lerp(560, 330, peek[i]), s: 0.62 }, person(cfg, { ...idle(t, i + 3), legs: false, face: f, lookX: -0.6, lookY: 0.3, mood: 'surprised', mouth: 'o', wide: true, shadow: false }))).join('');
        let s = hqOffice({ t, floorY: 1250, winX: 820, winY: 580, winW: 400, winH: 520, sign: { x: 270, y: 330 }, shelfX: null, plantX: null, view });
        // Dario, waist-up behind the desk, holding the filing
        const land = ramp(t, tOct - 0.25, tOct + 0.1, ease.in);
        const got = t > tOct + 0.05;
        const open = ramp(t, tOp - 0.05, tBo + 0.1, ease.inOut);
        s += at({ x: 430, y: 1490, s: 2.0 }, person(dario, { ...idle(t, 1), legs: false, face: t > tPub ? 0.5 : 0.1, lookX: t > tPub ? 0.9 : 0.1, lookY: t > tPub ? -0.1 : 0.6,
          mood: t > tPub ? 'surprised' : (got ? 'determined' : 'neutral'), mouth: t > tPub ? 'o' : undefined,
          armL: got ? [-60, -210] : [-90, -170], armR: got ? [150, -205] : [90, -170] }));
        const dy = lerp(-900, 0, land) + (t > tOct + 0.1 ? shake(t, tOct + 0.1, 8, 0.25) : 0);
        s += at({ x: 560, y: 1080 + dy, s: 0.72 }, s1Doc({ open }));
        s += at({ x: 540, y: 1320 }, deskFront(940, 360));
        s += at({ x: 140, y: 1292, s: 0.9 }, path('M-40,0 L-30,-90 L30,-90 L40,0 Z', { fill: '#fbf8f0', sw: 6 }) + path('M30,-70 q30,0 30,25 q0,25 -30,25', { sw: 6 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 3. sales: the chart on the easel. On "exploded" the clay bar shoots up past the board's top with sparkles and Dario
  //    cheers; on "one billion" he points down at last year's tiny grey bar.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tEx = w('L3', 'exploded'), t16 = w('L3', '$16'), tUp = w('L3', 'up'), tOne = w('L3', 'one');
    out.push({
      id: 'sales', from,
      sfx: [[tEx, 'rise', 0.7], [tEx + 0.45, 'pop', 0.5], [t16, 'sparkle', 0.6], [t16 + 0.1, 'cheer', 0.4], [tOne, 'tick', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = hqOffice({ t, floorY: 1270, winX: 250, winY: 560, winW: 380, winH: 480, sign: { x: 760, y: 250 }, shelfX: null, plantX: 980 });
        const b = t < tEx ? 0.02 : keysB(t, tEx);
        s += at({ x: 640, y: 1300 }, chartBoard({ a: 1, b, legH: 300 }));
        if (t > tEx + 0.45) for (const [dx, dy, r] of [[-110, -980, 34], [120, -900, 26], [60, -1060, 22]]) s += at({ x: 765 + dx, y: 470 + dy + 960, s: pop(t, tEx + 0.45) * (0.8 + 0.2 * Math.sin(t * 6 + dx)) }, sparkle(r, {}));
        // Dario at the left
        const cheer = t > tEx + 0.2 && t < tUp;
        const point = t > tUp - 0.1;
        s += at({ x: 180, y: 1560, s: 1.4 }, person(dario, { ...idle(t, 1), face: 0.55, lookX: 0.8, lookY: point ? 0.2 : -0.5, mood: cheer ? 'happy' : (point ? 'smug' : 'surprised'), mouth: cheer ? 'grin' : (point ? 'smirk' : 'o'),
          armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : (point ? [230, -420] : [110, -200]), bob: cheer ? -Math.abs(Math.sin((t - tEx) * 8)) * 12 : 0 }));
        // a glow ring around the tiny bar on "one billion"
        const ring = ramp(t, tOne - 0.1, tOne + 0.25, ease.back);
        if (ring > 0) s += ellipse(535, 925, 120 * ring, 60 * ring, { stroke: C.yellow, sw: 8 });
        return zcam({ zoom, fx: 560, fy: 860 + 60 * ramp(t, tUp, tOne + 0.3) }, s);
      },
    });
  }

  // 4. bottom: the statement unrolls from the top of the frame down past the camera; on "loss" its bottom line turns red
  //    and on "$80.7" the number slams in; Dario, at the right, gasps.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tBot = w('L4', 'bottom'), tLoss = w('L4', 'loss'), tNum = w('L4', '$80.7');
    out.push({
      id: 'bottom', from,
      sfx: [[0.05, 'whoosh', 0.5], [tBot, 'swish', 0.5], [tLoss, 'thud', 0.5], [tNum, 'stamp', 0.9]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = hqOffice({ t, floorY: 1250, winX: 860, winY: 520, winW: 360, winH: 440, sign: null, shelfX: 110, plantX: null });
        s += rect(-300, -300, W + 600, H + 600, { fill: '#1c1b22', stroke: 'none', op: 0.18 });
        const roll = ramp(t, 0.05, tLoss - 0.05, ease.out);
        const red = ramp(t, tLoss, tNum + 0.05);
        s += at({ x: 470, y: -330 + shake(t, tNum, 6, 0.3) }, statement({ w: 540, len: 1440, roll, red: red, bottom: '-$80.7B' }));
        const gasp = t > tNum;
        s += at({ x: 880, y: 1600, s: 1.3 }, person(dario, { ...idle(t, 1), face: -0.5, lookX: -0.8, lookY: gasp ? 0.1 : -0.4, mood: gasp ? 'surprised' : 'neutral', mouth: gasp ? 'gasp' : undefined, wide: gasp, sweat: gasp,
          armL: gasp ? 'face' : [-90, -200], armR: 'hip', lean: gasp ? 0.08 : 0 }));
        return zcam({ zoom, fx: 540, fy: 880, dx: shake(t, tNum, 10, 0.35) }, s);
      },
    });
  }

  // 5. five: under the red number hanging from the ceiling, five equal stacks of cash pop up on the table one by one,
  //    "five times" Anthropic's sales; Dario scratches his head.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tHow = w('L5', 'How'), tFive = w('L5', 'five'), tSales = w('L5', 'sales');
    const pops = [0, 1, 2, 3, 4].map(i => lerp(tFive - 0.05, tSales, i / 4));
    out.push({
      id: 'five', from,
      sfx: [[0.02, 'whoosh', 0.3], ...pops.map(p => [p, 'pop', 0.55]), [tSales + 0.1, 'ding', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = hqOffice({ t, floorY: 1200, winX: 860, winY: 470, winW: 320, winH: 380, sign: { x: 250, y: 260 }, shelfX: null, plantX: null, lamp: false });
        s += at({ x: 600, y: 420 }, paperNumber('-$80.7B', { w: 600, h: 220, size: 140, sway: Math.sin(t * 2.2) * 2.5, strings: 500 }));
        // the table
        s += rect(150, 1060, 900, 26, { fill: '#c98f5c', r: 8 }) + rect(170, 1086, 860, 200, { fill: '#a5703f' });
        pops.forEach((p, i) => { const k = pop(t, p); if (k > 0) s += at({ x: 250 + i * 175, y: 1062, sy: k, sx: lerp(0.6, 1, Math.min(1, k)) }, cashStack({ h: 220, w: 140 })); });
        // Dario in front at the left, puzzled
        s += at({ x: 160, y: 1640, s: 1.35 }, person(dario, { ...idle(t, 1), face: 0.4, lookX: 0.5, lookY: -0.7, mood: 'worried', mouth: 'wavy', armL: 'head', armR: 'hip' }));
        if (t > tHow + 0.1) s += at({ x: 120, y: 960, s: pop(t, tHow + 0.1) }, text('?', 0, 0, { size: 150, font: 'marker', fill: '#fffdf6', outline: INK, ow: 14 }));
        return zcam({ zoom, fx: 560, fy: 860 }, s);
      },
    });
  }

  // 6. valuable: Dario holds a balloon with Anthropic's mark; it swells and swells until it lifts him off the floor.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tBy = w('L6', 'by'), tToo = w('L6', 'too'), tVal = w('L6', 'valuable');
    out.push({
      id: 'valuable', from,
      sfx: [[tBy, 'rise', 0.6], [tVal, 'pop', 0.5], [tVal + 0.2, 'whoosh', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        let s = hqOffice({ t, floorY: 1250, winX: 760, winY: 560, winW: 480, winH: 500, sign: { x: 250, y: 300 }, shelfX: null, plantX: 960 });
        const grow = ramp(t, tBy - 0.2, tVal + 0.3, ease.inOut);
        const r = lerp(110, 300, grow);
        const lift = 160 * ramp(t, tVal, tVal + 0.8, ease.out);
        const bx = 715, by = 780 - lift - (r - 110) * 1.25;
        s += at({ x: bx, y: by }, logoBalloon({ r, string: Math.max(40, (1560 - lift - 648) - (by + r * 1.08)), t, squash: Math.sin(t * 9) * (1 - grow) }));
        const up = lift > 10;
        s += at({ x: 540, y: 1560 - lift, s: 1.35 }, person(dario, { ...idle(t, 1), face: 0.1, lookX: 0.1, lookY: -0.8, mood: up ? 'surprised' : 'happy', mouth: up ? 'o' : 'smile', wide: up,
          armR: [130, -480], armL: up ? 'out' : 'hip', legs: true, shadow: !up, stride: up ? Math.sin(t * 14) * 0.6 : 0 }));
        if (up) s += ellipse(540, 1570, 120 * (1 - lift / 400), 16, { fill: C.shadow, stroke: 'none' });
        if (t > tVal) for (const [dx, dy, rr] of [[-r - 30, -r * 0.4, 26], [r + 20, -r * 0.6, 30], [r * 0.6, r * 0.6, 20]]) s += at({ x: bx + dx, y: by + dy, s: pop(t, tVal) }, sparkle(rr, {}));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }
  return out;
}

// the tall bar: shoots past the top (1.2) and settles at 1.1 with a wobble
function keysB(t, t0) {
  const k = ramp(t, t0, t0 + 0.45, ease.out);
  const over = t > t0 + 0.45 ? 0.06 * Math.exp(-(t - t0 - 0.45) * 5) * Math.sin((t - t0 - 0.45) * 20) : 0;
  return lerp(0.02, 1.12, k) + over;
}
