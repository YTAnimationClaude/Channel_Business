// Shots for L2-L12: stage, statement, minute, quit, badge, three, hire, letter, wall, regret, back.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, zoomAt, cam } from '../../../engine/core.js';
import { person, idle, talk, bubble, tone } from '../../../engine/character.js';
import { execDesk, nameplate, deskLamp, deskPhone, execChair, plant, wallClock, bigWindow, skyline, execDoor, lightSpill, boxOfStuff, workDesk, officeChair, whiteboard, hangingLamp } from '../../../engine/props/office.js';
import { presentationScreen, spotBeam, confettiBurst, confettiRain, sparkle, thoughtCloud } from '../../../engine/props/stagecraft.js';
import { mug } from '../../../engine/props/basics.js';
import { officeRoom, wallSign, keynoteStage, audience, counter, statementScreen, stopwatch, guestBadge, portrait, redCarpet, bigLetter, headWall, dayCalendar, homeOfficeNight } from '../props/sets.js';
import { openaiSign, microsoftSign, microsoftPlaque } from '../props/logos.js';
import { ceo, president, board, msExec, interimA, interimB, staff } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 2. stage: the keynote. Lights hit on "November", the product name lights the screen, the counter rolls to
  //    100 million and the crowd cheers.
  {
    const from = n.start('L2') - 0.12, w = W_(from);
    const tNov = w('L2', 'November'), tGpt = w('L2', 'ChatGPT'), tM = w('L2', '100'), tU = w('L2', 'users');
    out.push({
      id: 'stage', from,
      sfx: [[tNov, 'boom', 0.5], [tGpt, 'pop'], [tM, 'rise', 0.6], [tU, 'cheer', 0.6], [tU + 0.05, 'ding', 0.6]],
      render(t, ctx) {
        const L = ramp(t, tNov - 0.05, tNov + 0.15);
        let s = keynoteStage({ t, lights: L });
        // screen
        const on = ramp(t, tNov - 0.1, tNov + 0.2), tMil = w('L2', 'million');
        const v = keys(t, [[tM - 0.05, 0], [tMil + 0.05, 100e6, ease.out]]);
        let content = (t > tGpt - 0.05 ? '' : '') + text(t > tGpt - 0.05 ? 'ChatGPT' : '', 0, -120, { size: 84, font: 'print', fill: '#fbf8f0', weight: 700 }) +
          at({ x: 0, y: -10, s: pop(t, tGpt, 0.3) }, '') ;
        if (t > tM - 0.05) content += at({ x: 0, y: 90, s: 1 + 0.08 * Math.sin(clamp((t - tMil) / 0.3) * Math.PI) }, counter(v, { size: 92, fill: t > tMil ? C.yellow : '#fbf8f0' }));
        else content += at({ y: 60, s: pop(t, tNov + 0.1, 0.3) }, rect(-150, -70, 300, 120, { r: 40, fill: '#3d8f8a', sw: 6 }) + path('M-60,50 L-90,90 L-20,50 Z', { fill: '#3d8f8a', sw: 6 }) + [-60, 0, 60].map(x => circle(x, -10, 13, { fill: '#fbf8f0', stroke: 'none' })).join(''));
        s += at({ x: 470, y: 500 }, presentationScreen({ w: 780, h: 420, on, content }));
        // spotlights
        if (L > 0) s += at({ x: 940, y: 156 }, spotBeam({ len: 1040, w0: 60, w1: 420, op: 0.22 * L })) + at({ x: 400, y: 156 }, spotBeam({ len: 1040, w0: 50, w1: 260, op: 0.12 * L, pool: false }));
        // the CEO presenting
        const cheer = t > tU;
        s += at({ x: 870, y: 1200, s: 1.3 }, person(ceo, { ...idle(t, 1), face: -0.3, lookX: -0.6, lookY: -0.4, mood: 'happy', mouth: cheer ? 'grin' : undefined,
          armL: cheer ? 'cheer' : (t > tGpt ? 'point' : 'hip'), armR: cheer ? 'cheer' : [70, -170], stride: 0 }));
        s += at({ x: -10, y: 1480 }, audience({ t, rows: 3, cheer: ramp(t, tU, tU + 0.3) }));
        if (cheer) s += at({ x: 540, y: 300 }, confettiBurst(t - tU, { n: 30, seed: 3, speed: 900, up: Math.PI / 2, spread: 1.2 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 600, fy: 760 }, s);
      },
    });
  }

  // 3. statement: staff in the office read the board's statement on the wall screen. The key line types out,
  //    "confidence" gets the red underline, the CEO's photo goes grey on his name.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tB = w('L3', 'board'), tC = w('L3', 'confidence'), tA = w('L3', 'Altman');
    out.push({
      id: 'statement', from,
      sfx: [[tB, 'type', 0.7], [tC + 0.2, 'scribble', 0.8], [tA, 'fail', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#d9dfe6', wall2: '#c9d0da', floor: '#9aa3ad', floorY: 1250 });
        s += at({ x: 90, y: 1260 }, plant({ h: 420, sway: Math.sin(t) }));
        const face = person(ceo, { ...idle(t, 1), mood: 'happy', legs: false });
        s += at({ x: 540, y: 600 }, statementScreen({ type: ramp(t, tB - 0.3, tC + 0.2, ease.linear), under: ramp(t, tC + 0.15, tC + 0.5, ease.out), grey: ramp(t, tA, tA + 0.3), face }));
        // two staff in front, reading their phones, then staring up in shock
        const shock = t > tC;
        const phone = rect(-20, -34, 40, 64, { r: 8, fill: '#2a2932', sw: 5 }) + rect(-13, -26, 26, 44, { r: 4, fill: '#9fd3ee', stroke: 'none' });
        s += at({ x: 230, y: 1640, s: 1.7 }, person(staff[0], { ...idle(t, 2), face: 0.35, lookX: 0.5, lookY: shock ? -0.9 : 0.6, mood: shock ? 'surprised' : 'neutral', mouth: shock ? 'gasp' : undefined, wide: shock, legs: false, armL: 'chest', armR: 'down' }));
        s += at({ x: 850, y: 1640, s: 1.7 }, person(staff[1], { ...idle(t, 5), face: -0.35, lookX: -0.5, lookY: t > tC + 0.3 ? -0.9 : 0.6, mood: t > tC + 0.3 ? 'worried' : 'neutral', mouth: t > tC + 0.3 ? 'o' : undefined, legs: false, armR: 'chest', armL: t > tA ? 'face' : 'down', sweat: t > tA ? t : 0 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 540, fy: 700 }, s);
      },
    });
  }

  // 4. minute: Microsoft's executive at his desk; the phone rings on "Microsoft", a one-minute stopwatch pops up and
  //    races down on "one minute's"; he spills his coffee.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tM = w('L4', 'Microsoft'), tBk = w('L4', 'backer'), tOne = w('L4', 'one'), tWa = w('L4', 'warning');
    out.push({
      id: 'minute', from,
      sfx: [[tM, 'ring', 0.7], [tOne, 'pop'], [tOne + 0.2, 'tick', 0.6], [tOne + 0.6, 'tick', 0.6], [tWa + 0.1, 'splash', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#e4ddd0', wall2: '#d6cebf', floor: '#7b6a5a', floorY: 1240 });
        s += at({ x: 720, y: 520 }, bigWindow(560, 560, { sky: '#a9d2e8', cols: 3, view: at({ x: -300, y: 280 }, skyline(600, 330, { seed: 12, tower: false })) }));
        s += at({ x: 160, y: 640 }, wallClock(t, { r: 74 })) + at({ x: 160, y: 430 }, microsoftPlaque(140));
        const ring = t > tM && t < tOne;
        const lifted = t > tBk;
        const spill = t > tWa;
        s += at({ x: 520, y: 1230, s: 2.0 }, person(msExec, { ...idle(t, 4), face: lifted ? -0.2 : 0.2, lookX: lifted ? 0.6 : -0.5, lookY: lifted ? -0.3 : 0.4,
          mood: spill ? 'surprised' : (lifted ? 'worried' : 'neutral'), mouth: spill ? 'gasp' : undefined, wide: spill, legs: false,
          armL: lifted ? 'phone' : 'table', armR: spill ? [150, -300] : [104, -200], sweat: t > tOne ? t : 0, tilt: ring ? Math.sin(t * 40) * 2 : 0,
          holdL: lifted ? rect(-20, -60, 40, 110, { r: 14, fill: '#3a3942', sw: 5 }) : '' }));
        s += at({ x: 540, y: 1150 }, execDesk(1040, 360, { top: '#7a5a3a', front: '#5c3a26', inlay: '#3a4a5a' }));
        s += at({ x: 420, y: 1150 }, nameplate('MICROSOFT', { w: 340, size: 46 }));
        if (!lifted) s += at({ x: 150, y: 1124, r: ring ? Math.sin(t * 50) * 6 : 0 }, deskPhone({ lifted: 0 }));
        // the mug flies on "warning"
        const fly = ramp(t, tWa, tWa + 0.4, ease.out);
        s += at({ x: 820 + fly * 60, y: 1112 - fly * 120, r: fly * 70 }, mug({ color: '#3a6e9e', steam: t }));
        if (spill) for (let k = 0; k < 5; k++) s += circle(830 + k * 30 + fly * 40, 1060 - fly * (80 + k * 20) + (t - tWa) * 200, 12 - k, { fill: '#6b4226', sw: 3 });
        // stopwatch
        const sk = pop(t, tOne - 0.05, 0.3);
        if (sk > 0) s += at({ x: 820, y: 560, s: sk * 0.95, r: shake(t, tOne, 4, 0.3) }, stopwatch(lerp(60, 52, ramp(t, tOne, ctx.dur, ease.linear))));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 820, }, at({ x: shake(t, tWa, 8, 0.3) }, s));
      },
    });
  }

  // 5. quit: the president walks out of the office with a box of his things; the door swings shut behind him on "quit".
  {
    const from = n.start('L5') - 0.12, w = W_(from);
    const tP = w('L5', 'president'), tQ = w('L5', 'quit');
    out.push({
      id: 'quit', from,
      sfx: [[0.1, 'swish', 0.4], [tQ, 'thud', 0.9], [tQ + 0.05, 'whoosh', 0.4]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#dfe3dc', wall2: '#cfd5cc', floor: '#a9b0b8', floorY: 1240 });
        s += at({ x: 540, y: 140 }, hangingLamp({ drop: 120, on: 1, cone: 0 }));
        s += at({ x: 870, y: 560 }, rect(-120, -150, 240, 300, { fill: '#fbfbf6', r: 6 }) + path('M-80,60 L-40,10 L0,40 L40,-30 L80,-60', { sw: 7, stroke: C.green }) + rect(-128, 150, 256, 14, { fill: C.grey3, r: 4, sw: 5 }));
        // door at left: open while he leaves through it, slams on "quit"
        const open = 1 - ramp(t, tQ - 0.15, tQ, ease.in);
        s += at({ x: 270, y: 1240 }, execDoor({ w: 360, h: 700, open, swing: 1, leaf: '#8a9aa8', leafDark: '#6f7f8c', casing: '#5b6a78', light: '#fff2c8' }));
        // he walks from the right toward the door, box in arms, glancing back
        const x = keys(t, [[0, 820], [tQ - 0.6, 420], [tQ - 0.12, 275]]), ps = keys(t, [[tQ - 0.6, 1.55], [tQ - 0.12, 1.3]]), pop_ = 1 - ramp(t, tQ - 0.3, tQ - 0.12);
        const walking = t < tQ - 0.15;
        const pres = person(president, { ...idle(t, 7), face: t < tP || t > tQ - 0.6 ? -0.5 : 0.5, lookX: t < tP || t > tQ - 0.6 ? -0.6 : 0.7, mood: 'determined', mouth: 'flat', stride: walking ? Math.sin(t * 11) * 0.7 : 0, bob: walking ? Math.abs(Math.sin(t * 11)) * -8 : 0,
          armL: [-40, -170], armR: [40, -170], holdL: '' });
        if (t < tQ - 0.12) s += at({ x, y: keys(t, [[tQ - 0.6, 1340], [tQ - 0.12, 1290]]), s: ps, op: pop_ }, pres + at({ x: 0, y: -130 }, boxOfStuff({ w: 170, h: 110, seed: 2 })));
        s += lightSpill(360, 200, { open: open * 0.6 }).replace('<path', `<path transform="translate(270 1240)"`);
        // papers flutter when the door slams
        if (t > tQ) for (let k = 0; k < 4; k++) { const u = clamp((t - tQ) / 1.2); s += at({ x: 420 + k * 60 + u * (60 + k * 40), y: 1000 + u * (180 + k * 30) - Math.sin(u * 6 + k) * 30, r: u * (120 + k * 60) }, rect(-30, -38, 60, 76, { fill: '#fffdf6', sw: 4 })); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 460, fy: 900 }, at({ x: shake(t, tQ, 10, 0.35) }, s));
      },
    });
  }

  // 6. badge: Sunday. The CEO walks into his own company's lobby; on "guest badge" the camera pushes in on the
  //    visitor badge clipped to his chest.
  {
    const from = n.start('L6') - 0.12, w = W_(from);
    const tWk = w('L6', 'walked'), tOf = w('L6', 'office'), tG = w('L6', 'guest');
    out.push({
      id: 'badge', from,
      sfx: [[tWk, 'swish', 0.4], [tG, 'pop'], [tG + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#f0ece2', wall2: '#e4dfd2', floor: '#c9bfae', floorY: 1250 });
        s += at({ x: 540, y: 420 }, openaiSign({ w: 460, h: 140 }));
        s += at({ x: 960, y: 1250 }, plant({ h: 460, sway: Math.sin(t) }));
        // reception desk with a receptionist who does a double take
        s += at({ x: 330, y: 1250, s: 1.5 }, person(staff[3], { ...idle(t, 9), face: 0.4, lookX: 0.8, mood: t > tOf ? 'surprised' : 'happy', mouth: t > tOf ? 'o' : undefined, legs: false, armL: 'table', armR: 'table' }));
        s += at({ x: 300, y: 1160 }, rect(-250, 0, 500, 260, { fill: '#e9e4d8' }) + rect(-270, -20, 540, 30, { fill: '#c9c2b2', r: 6 }) + line(-250, 80, 250, 80, { sw: 4, op: 0.3 }));
        // the CEO walks in from the right
        const x = lerp(1180, 780, ramp(t, 0, tOf, ease.out)), walking = t < tOf - 0.1;
        const flipK = t < tG - 0.12 ? 1 : Math.abs(Math.cos(ramp(t, tG - 0.12, tG + 0.12) * Math.PI));
        const badge = at({ x: 46, y: -232, sx: Math.max(0.05, flipK), sy: 1 }, t < tG ? guestBadge({ w: 120, h: 92, label: '', color: '#e9e4d8' }) : guestBadge({ w: 120, h: 92 }));
        s += at({ x, y: 1360, s: 1.6 }, person(ceo, { ...idle(t, 1), face: -0.4, lookX: -0.4, lookY: t > tG ? 0.8 : 0, mood: t > tG ? 'smug' : 'neutral', stride: walking ? Math.sin(t * 10) * 0.7 : 0,
          bob: walking ? -Math.abs(Math.sin(t * 10)) * 8 : 0, armL: 'down', armR: 'hip' }) + line(20, -300, 46, -232, { sw: 4, stroke: C.red }) + line(-20, -300, 46, -232, { sw: 4, stroke: C.red }) + badge);
        // push in on the badge on "guest"
        const z = 1 + 0.7 * ramp(t, tG - 0.1, tG + 0.4, ease.inOut);
        const bx = 780 + 46 * 1.6, by = 1360 - 190 * 1.6;
        if (t > tG) s += at({ x: bx + 120, y: by - 120, s: pop(t, tG + 0.1) }, sparkle(30));
        return cam({ zoom: z * push(t, ctx.dur, 1.0, 1.04), fx: lerp(560, bx, ramp(t, tG - 0.1, tG + 0.4)), fy: lerp(860, by, ramp(t, tG - 0.1, tG + 0.4)) }, s);
      },
    });
  }

  // 7. three: the CEO's office. Three portraits pop onto the wall: the CEO, the first interim CEO, then the new one
  //    sits down in the chair on "another"; the count stamps 1, 2, 3 on "third" and "three".
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tN = w('L7', 'night'), tA = w('L7', 'another'), tT = w('L7', 'third'), t3 = w('L7', 'three');
    out.push({
      id: 'three', from,
      sfx: [[tN, 'pop', 0.7], [tN + 0.4, 'pop', 0.7], [tA, 'swish'], [tT, 'stamp'], [t3, 'stamp'], [t3 + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#7f8c96', wall2: '#76838d', floor: '#5c4e44', floorY: 1240 }) + `<circle cx="860" cy="1000" r="260" fill="#ffe9a8" opacity="0.28" filter="url(#glow)"/>`;
        const head = (cfg, seed, mood) => at({ x: 0, y: 190, s: 0.55 }, person(cfg, { ...idle(t, seed), mood: mood || 'happy', legs: false }));
        const P = [[200, 510, ceo, 1, 'happy', tN], [540, 490, interimA, 3, 'neutral', tN + 0.4], [880, 510, interimB, 5, 'surprised', tA]];
        P.forEach(([x, y, cfg, seed, mood, t0], i) => {
          const k = pop(t, t0, 0.3), stamped = [tN + 0.4 > tT ? 0 : 0, 0, 0];
          if (k > 0) s += at({ x, y, s: k, r: (i - 1) * 3 }, portrait(head(cfg, seed, mood), { w: 230, h: 250, bg: ['#c7cde0', '#e3cfc0', '#e6dcb8'][i], num: (i === 2 ? t > t3 : t > tT + (i === 0 ? -0.25 : 0)) ? String(i + 1) : '' }));
        });
        // the chair and desk; the new interim CEO spins into the chair on "another"
        const sit = ramp(t, tA - 0.05, tA + 0.35, ease.back);
        s += at({ x: 540, y: 1240 }, execChair({ top: 520 }));
        if (sit > 0) s += at({ x: lerp(1300, 540, clamp(sit)), y: 1290, s: 1.4 }, person(interimB, { ...idle(t, 5), face: -0.1, lookX: t > t3 ? -0.6 : 0, lookY: t > t3 ? -0.8 : 0, mood: t > tT ? 'worried' : 'surprised', legs: false, armL: 'table', armR: 'table', sweat: t > t3 ? t : 0 }));
        s += at({ x: 540, y: 1150 }, execDesk(980, 360, { top: '#6e3f26', front: '#5a311d' }));
        s += at({ x: 540, y: 1150 }, nameplate('CEO', { w: 220, size: 52 }));
        s += at({ x: 860, y: 1104 }, deskLamp({ on: 1 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 760 }, at({ x: shake(t, t3, 6, 0.3) }, s));
      },
    });
  }

  // 8. hire: Microsoft's big door swings open, the executive steps out and a red carpet unrolls to the CEO.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tM = w('L8', 'Microsoft'), tH = w('L8', 'hire'), tA = w('L8', 'Altman');
    out.push({
      id: 'hire', from,
      sfx: [[tM, 'whoosh', 0.6], [tH - 0.1, 'swish'], [tA, 'sparkle', 0.7]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#d3dbe4', stroke: 'none' });
        for (let x = -40; x < W + 80; x += 160) s += rect(x, -100, 70, 1340, { fill: '#c5cfda', stroke: 'none' });
        s += rect(-100, 1240, W + 200, H, { fill: '#7d8a99', stroke: 'none' }) + rect(-100, 1218, W + 200, 28, { fill: '#9aa6b2' });
        const open = ramp(t, tM - 0.1, tM + 0.4, ease.out);
        s += at({ x: 650, y: 1240 }, execDoor({ w: 380, h: 700, open, swing: -1, leaf: '#3a6e9e', leafDark: '#2c4a78', casing: '#23395e' })) + at({ x: 650, y: 1240 - 700 - 170 }, microsoftSign({ w: 520, h: 120 }));
        s += lightSpill(380, 260, { open }).replace('<path', `<path transform="translate(650 1240)"`);
        // carpet unrolls from the door toward the CEO
        const cp = ramp(t, tH - 0.15, tH + 0.5, ease.out);
        if (cp > 0) s += at({ x: 600, y: 1290 }, redCarpet(cp, { len: 420, w0: 300, w1: 240 }));
        // the executive steps out and gestures
        if (open > 0.3) s += at({ x: 700, y: 1260, s: 1.45 }, person(msExec, { ...idle(t, 4), face: -0.5, lookX: -0.8, mood: 'happy', mouth: t > tH ? 'grin' : 'smile', armL: t > tH ? 'out' : 'wave', armR: 'hip', talk: t > tM && t < tH ? talk(t, 2) : 0 }));
        // the CEO on the left, still with his guest badge, looks over and smiles
        s += at({ x: 200, y: 1380, s: 1.55 }, person(ceo, { ...idle(t, 1), face: 0.4, lookX: 0.8, mood: t > tA ? 'happy' : 'surprised', mouth: t > tA ? 'grin' : undefined, armL: 'down', armR: t > tA ? 'chin' : 'down' }) + at({ x: 46, y: -232 }, guestBadge({ w: 120, h: 92 })) + line(20, -300, 46, -232, { sw: 4, stroke: C.red }) + line(-20, -300, 46, -232, { sw: 4, stroke: C.red }));
        if (t > tA) for (const [dx, dy, r, ph] of [[-120, -640, 26, 0], [120, -600, 20, 1.3]]) s += at({ x: 200 + dx, y: 1380 + dy, s: pop(t, tA + ph * 0.1) }, sparkle(r));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 520, fy: 900 }, s);
      },
    });
  }

  // 9. letter: the open-plan office; staff crowd round a letter pinned to the board while it writes itself; on "quit"
  //    each of them lifts a packing box.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tL = w('L9', 'letter'), tB = w('L9', 'bring'), tQ = w('L9', 'quit');
    out.push({
      id: 'letter', from,
      sfx: [[tL, 'scribble', 0.8], [tB, 'pop', 0.6], [tQ, 'thud', 0.8], [tQ + 0.1, 'cheer', 0.4]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#f0d9b5', wall2: '#e8cda5', floor: '#8a7a6a', floorY: 1240 });
        s += rect(150, 230, 780, 820, { fill: '#c9a477', r: 10 }) + rect(170, 250, 740, 780, { fill: '#b98f62', stroke: 'none' });
        s += at({ x: 540, y: 640, r: -1.5 }, bigLetter({ w: 560, h: 720, p: ramp(t, tL - 0.2, tQ + 0.2, ease.linear) }));
        const boxes = t > tQ;
        const pos = [[150, 1500, 0.35], [380, 1560, 0.2], [700, 1560, -0.2], [930, 1500, -0.35]];
        pos.forEach(([x, y, f], i) => {
          const k = pop(t, tQ + i * 0.06, 0.3);
          s += at({ x, y, s: 1.5 }, person(staff[i + 4], { ...idle(t, 20 + i), face: f, lookX: f > 0 ? 0.6 : -0.6, lookY: -0.6, mood: boxes ? 'determined' : 'angry', mouth: t > tB && t < tQ ? undefined : undefined,
            talk: t > tB && t < tQ ? talk(t, i) : 0, legs: false, armL: boxes ? [-70, -170] : (i % 2 ? 'cross' : 'hip'), armR: boxes ? [70, -170] : (i % 2 ? 'cross' : 'up') }) +
            (k > 0 ? at({ x: 0, y: -90, s: k }, boxOfStuff({ w: 150, h: 96, seed: i })) : ''));
        });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 800 }, s);
      },
    });
  }

  // 10. wall: 770 little heads; they sign one after another, the counter climbs past 700, the last few stay grey.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const t7 = w('L10', '700'), t770 = w('L10', '770'), tS = w('L10', 'signed');
    out.push({
      id: 'wall', from,
      sfx: [[0.1, 'rise', 0.5], [t7, 'ding'], [t770, 'tick', 0.7], [tS, 'stamp', 0.7]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#2b2e3b', stroke: 'none' });
        s += rays(540, 760, 120, 1400, 20, '#33374a', t * 0.05);
        // the letter page holding the grid
        s += rect(55, 425, 970, 790, { fill: '#fffdf6', r: 14 });
        const signed = Math.floor(lerp(0, 702, ramp(t, 0.1, t7, ease.inOut)) + (t > tS ? 0 : 0));
        s += at({ x: 75, y: 445 }, headWall(signed, { cols: 31, rows: 25, total: 770, cell: 30, t, blinkRest: t > t770 ? 1 : 0 }));
        // the counter above
        const k = 1 + 0.15 * Math.sin(clamp((t - t7) / 0.3) * Math.PI);
        s += at({ x: 540, y: 880, s: k * (t > t7 - 0.05 ? 1.25 : 1) }, text(t > t7 - 0.05 ? '700+' : String(signed), 0, 0, { size: 190, font: 'marker', fill: t > t7 - 0.05 ? C.yellow : '#fbf8f0', outline: INK, ow: 26 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 540, fy: 760 }, s);
      },
    });
  }

  // 11. regret: one board member alone at night signs the letter on his laptop, then hides his face; a thought
  //     cloud replays the launch.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tB = w('L11', 'board'), tS = w('L11', 'signed'), tR = w('L11', 'regretted');
    out.push({
      id: 'regret', from,
      sfx: [[tS, 'scribble', 0.9], [tS + 0.3, 'ding', 0.5], [tR, 'fail', 0.5]],
      render(t, ctx) {
        let s = homeOfficeNight({ t });
        s += at({ x: 540, y: 1250, s: 2.0 }, person(board[0], { ...idle(t, 11), face: t > tR ? 0 : 0.1, lookX: 0, lookY: t > tR ? 0.4 : 0.7, mood: t > tR ? 'sad' : 'worried', mouth: t > tR ? 'wavy' : undefined,
          legs: false, armL: t > tR ? 'face' : 'table', armR: t > tR ? 'face' : (t > tS - 0.3 && t < tS + 0.6 ? [70 + 30 * Math.sin(t * 30), -200] : 'table'), sweat: t > tB ? t : 0, blush: t > tR, tear: t > tR + 0.4 }));
        s += at({ x: 540, y: 1160 }, execDesk(1000, 360, { top: '#5c4a6a', front: '#463656', inlay: '#3a2e4a' }));
        // laptop showing the letter
        s += at({ x: 540, y: 1150 }, path('M-180,0 L180,0 L210,26 L-210,26 Z', { fill: C.grey3, sw: 6 }) + rect(-170, -230, 340, 230, { fill: '#2a2932', r: 12 }) + rect(-150, -212, 300, 196, { fill: '#fffdf6', sw: 4 }) +
          [0, 1, 2, 3].map(i => line(-120, -170 + i * 30, 90 - i * 20, -170 + i * 30, { sw: 5, stroke: '#9aa3ad' })).join('') +
          (t > tS ? path(`M-110,-50 q20,-${30 * ramp(t, tS, tS + 0.4)} 40,0 t40,0 t40,0`, { sw: 6, stroke: '#2c4a78' }) : '') + `<ellipse cx="0" cy="-110" rx="240" ry="150" fill="#bfe3f2" opacity="0.12"/>`);
        s += at({ x: 840, y: 1104 }, mug({ color: '#c06a45', steam: t }));
        // thought cloud replaying the rocket chair
        const ck = pop(t, tR + 0.1, 0.35);
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 540, fy: 800 }, s);
      },
    });
  }

  // 12. back: the doors swing open and the CEO walks back in; the staff cheer, confetti falls; the calendar flips to
  //     day 5 on "five".
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tF = w('L12', 'five'), tBk = w('L12', 'back'), tC = w('L12', 'charge');
    out.push({
      id: 'back', from,
      sfx: [[tF, 'tick', 0.8], [tBk, 'whoosh', 0.6], [tBk + 0.1, 'cheer', 0.9], [tBk + 0.1, 'splash', 0.3]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#cfe3ea', wall2: '#c2d8e0', floor: '#9aa3ad', floorY: 1240 });
        // calendar on the wall flips 1 -> 5 quickly up to "five"
        const day = Math.min(5, 1 + Math.floor(ramp(t, 0, tF, ease.linear) * 4.99));
        const fl = (ramp(t, 0, tF, ease.linear) * 4.99) % 1;
        s += at({ x: 870, y: 520, s: 1 + 0.12 * Math.sin(clamp((t - tF) / 0.3) * Math.PI) }, dayCalendar({ day, prev: day < 5 ? day : 0, flip: day < 5 ? fl : 0 }));
        s += at({ x: 205, y: 330 }, openaiSign({ w: 256, h: 84 }));
        const open = ramp(t, tBk - 0.25, tBk + 0.1, ease.out);
        s += at({ x: 540, y: 1240 }, execDoor({ w: 400, h: 720, open, swing: -1, leaf: '#8a9aa8', leafDark: '#6f7f8c', casing: '#5b6a78', light: '#fff2c8' }));
        s += lightSpill(400, 240, { open }).replace('<path', `<path transform="translate(540 1240)"`);
        // staff on both sides cheering
        const ch = t > tBk;
        [[70, 1560, 0.5, 0], [250, 1660, 0.4, 2], [830, 1660, -0.4, 1], [1010, 1560, -0.5, 3]].forEach(([x, y, f, i]) => {
          s += at({ x, y, s: 1.5 }, person(staff[i], { ...idle(t, 30 + i), face: f, lookX: f > 0 ? 0.6 : -0.6, mood: ch ? 'happy' : 'neutral', mouth: ch ? 'grin' : undefined, legs: false, bob: ch ? -Math.abs(Math.sin(t * 9 + i)) * 20 : 0,
            armL: ch ? 'cheer' : 'down', armR: ch ? 'cheer' : 'down' }));
        });
        if (t > tBk - 0.1) {
          const k = ramp(t, tBk - 0.1, tBk + 0.4, ease.out);
          s += at({ x: 540, y: lerp(1250, 1480, k), s: lerp(1.2, 1.75, k) }, person(ceo, { ...idle(t, 1), mood: 'happy', mouth: 'grin', armL: 'cheer', armR: 'cheer', stride: k < 1 ? Math.sin(t * 10) * 0.5 : 0 }));
        }
        if (ch) s += confettiRain(t - tBk, { n: 40, w: 1080, h: 1300, seed: 4, speed: 500 }) + at({ x: 540, y: 600 }, confettiBurst(t - tBk, { n: 36, seed: 7 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, s);
      },
    });
  }
  return out;

  function thoughtCloudSvg(t) {
    // a small rocket chair flying up inside a cloud
    const y = -((t * 120) % 60);
    return thoughtCloud(170, 120, { tx: 180, ty: 330 }) + at({ x: 0, y: 40 + y, s: 0.7 }, rect(-90, -160, 180, 220, { fill: '#2c2b35', r: 40 }) + path('M-60,60 Q-40,160 -20,60 Z M20,60 Q40,160 60,60 Z', { fill: C.orange, sw: 5 }));
  }
}
