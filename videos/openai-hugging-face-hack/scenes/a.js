// Shots for L1-L6: hook (poster), nobody, exam, switch, sandbox, notes, cracked, grader.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { plant, workDesk, officeChair } from '../../../engine/props/office.js';
import { poster, zcam } from './shared.js';
import { robot, botIdle, TINTS } from '../props/robots.js';
import { openaiRoom, examDesk, safeguardSwitch, sandbox, sandboxFront, note, answerKey, grader, simpleClock, serverRack, OA } from '../props/sets.js';
import { openaiBadge, openaiSign } from '../props/logos.js';
import { oaA, oaB } from '../cast.js';

// A question mark that pops above a head. Origin = its centre.
export const qmark = (s = 1, col = '#ffffff') => at({ s }, text('?', 0, 30, { size: 110, font: 'marker', fill: col, outline: INK, ow: 14 }));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. On "broke" the key glints; on "company's" the Hugging Face sign lights up; on "servers" the
  //    alarm beacons start spinning and the camera jolts.
  {
    const from = 0, w = W_(from);
    const tBr = w('L1', 'broke'), tCo = w('L1', 'company'), tSe = w('L1', 'servers');
    out.push({
      id: 'hook', from,
      sfx: [[tBr, 'swish', 0.5], [tBr + 0.05, 'sparkle', 0.6], [tCo, 'pop', 0.5], [tSe, 'ring', 0.45]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        const s = poster({ t, shine: t > tBr ? popInOut(t, tBr, tBr + 1.2) : 0, glow: t > tCo ? Math.min(1, ramp(t, tCo, tCo + 0.2)) : 0,
          alarm: t > tSe ? t - tSe + 0.01 : 0 });
        return zcam({ zoom, fx: 540, fy: 860, dx: shake(t, tSe, 8, 0.35) }, s);
      },
    });
  }

  // 2. nobody: OpenAI's office. Two researchers at their desks; on "Nobody" both turn round and shrug; on "told" they look
  //    at each other and question marks pop over their heads.
  {
    const from = n.start('L2') - 0.12, w = W_(from);
    const tNo = w('L2', 'Nobody'), tTo = w('L2', 'told');
    out.push({
      id: 'nobody', from,
      sfx: [[0.02, 'whoosh', 0.3], [tNo, 'swish', 0.4], [tTo, 'pop', 0.4], [tTo + 0.15, 'pop', 0.35]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.12, ease.linear);
        let s = openaiRoom({ t, floorY: 1180, sign: { x: 330, y: 380 } });
        s += at({ x: 960, y: 1180 }, plant({ h: 380, sway: Math.sin(t * 1.3) }));
        s += at({ x: 90, y: 1180 }, plant({ h: 300, pot: '#7a8494', sway: Math.sin(t * 1.1 + 1) }));
        const sh = ramp(t, tNo - 0.1, tNo + 0.25, ease.back);
        const look = t > tTo ? 1 : 0;
        // researcher A at the left desk, researcher B at the right
        const arm = sh > 0.05 ? 'shrug' : 'table';
        s += at({ x: 300, y: 1340, s: 1.45 }, person(oaA, { ...idle(t, 1), legs: false, face: look ? 0.5 : 0.1, lookX: look ? 0.8 : 0, lookY: -0.05, mood: sh > 0.3 ? 'surprised' : 'neutral', mouth: sh > 0.3 ? 'wavy' : undefined, armL: arm, armR: arm }));
        s += at({ x: 300, y: 1360 }, workDesk({ w: 440, h: 200, monitorSide: -1, screen: '#1d2735', seed: 2 }));
        s += at({ x: 790, y: 1340, s: 1.45 }, person(oaB, { ...idle(t, 2), legs: false, face: look ? -0.5 : -0.1, lookX: look ? -0.8 : 0, lookY: -0.05, mood: sh > 0.3 ? 'worried' : 'neutral', mouth: sh > 0.3 ? 'flat' : undefined, armL: arm, armR: arm }));
        s += at({ x: 790, y: 1360 }, workDesk({ w: 440, h: 200, monitorSide: 1, screen: '#1d2735', seed: 5 }));
        if (t > tTo) s += at({ x: 300, y: 690, r: -8 }, qmark(pop(t, tTo))) + at({ x: 790, y: 690, r: 8 }, qmark(pop(t, tTo + 0.15)));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 3. exam: a test hall at OpenAI, three rows of robots at little desks. On "newest" the robots' antennas light and they
  //    sit up; on "hacking" exam papers slide onto every desk and the laptops show a cracked padlock.
  {
    const from = n.start('L3') - 0.12, w = W_(from);
    const tNe = w('L3', 'newest'), tHa = w('L3', 'hacking'), tEx = w('L3', 'exam');
    out.push({
      id: 'exam', from,
      sfx: [[0.02, 'whoosh', 0.4], [tNe, 'pop', 0.4], [tNe + 0.12, 'pop', 0.3], [tHa, 'swish', 0.5], [tHa + 0.15, 'swish', 0.4], [tEx, 'type', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.1, ease.linear);
        let s = openaiRoom({ t, floorY: 820, sign: { x: 300, y: 400 }, clock: 10.1 + t * 0.02 });
        const awake = ramp(t, tNe - 0.1, tNe + 0.3);
        const paperP = (i) => ramp(t, tHa + i * 0.04, tHa + 0.35 + i * 0.04, ease.out);
        const rows = [[900, 0.62, 5, 110], [1120, 0.78, 4, 140], [1390, 0.96, 3, 210]];
        let k = 0;
        rows.forEach(([y, sc, cnt, gap], r) => {
          const span = (cnt - 1) * (W - 2 * gap) / Math.max(1, cnt - 1);
          for (let i = 0; i < cnt; i++) {
            const x = cnt === 1 ? 540 : gap + i * (W - 2 * gap) / (cnt - 1);
            const id = k++;
            s += at({ x, y: y - 30 * sc, s: sc }, robot({ ...botIdle(t, id), tint: TINTS[id % TINTS.length], legs: false, shadow: false,
              eyes: awake > 0.5 ? 'normal' : 'sly', mouth: t > tEx ? 'o' : 'line', bulb: awake > 0.5 ? '#7ce07a' : '#5b6a5b', bob: -awake * 10 * sc + botIdle(t, id).bob,
              armL: 'type', armR: 'type', lookY: 0.6 }));
            s += at({ x, y, s: sc }, examDesk({ w: 260, paper: paperP(id), screen: t > tHa ? '#203a48' : '#1d2735' }));
          }
        });
        // a researcher at the front, handing out the test
        s += at({ x: 950, y: 1760, s: 1.3 }, person(oaB, { ...idle(t, 4), face: -0.5, lookX: -0.7, mood: 'neutral', armL: t > tHa ? 'out' : 'down', armR: 'down',
          holdL: t > tHa ? at({ x: -20, y: -10, r: -10 }, rect(-40, -26, 80, 52, { fill: '#fffdf6', sw: 4 })) : '' }));
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }

  // 4. switch: close on the big safeguard switch on the lab wall, the researcher beside it. On "safeguards" the green
  //    shield glows; on "switched" the lever is pulled down to OFF (clunk), the shield cracks grey.
  {
    const from = n.word('L3', 'with') - 0.1, w = W_(from);
    const tSa = w('L3', 'safeguards'), tSw = w('L3', 'switched'), tOf = w('L3', 'off');
    out.push({
      id: 'switch', from,
      sfx: [[0.02, 'whoosh', 0.35], [tSa, 'sparkle', 0.4], [tSw + 0.1, 'thud', 0.7], [tOf, 'fizzle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.06, 1.14, ease.linear);
        const p = ramp(t, tSw - 0.05, tSw + 0.22, ease.in);
        let s = openaiRoom({ t, floorY: 1500, sign: { x: 820, y: 360, s: 0.9 }, window: false });
        s += at({ x: 820, y: 640 }, simpleClock(10.4));
        // wall cable conduit to the switch
        s += path('M640,1500 L640,1060', { stroke: '#8d8a86', sw: 22 }) + path('M640,1500 L640,1060', { stroke: INK, sw: 4, op: 0.3 });
        const glow = t > tSa && p < 0.5 ? popInOut(t, tSa, tSw + 0.1) : 0;
        if (glow) s += circle(560, 760, 210, { fill: '#9be0a8', stroke: 'none', op: 0.35 * glow });
        s += at({ x: 560, y: 900, s: 1.15 }, safeguardSwitch(p));
        if (p >= 1 && t < tSw + 0.6) s += at({ x: 560, y: 1080, s: pop(t, tSw + 0.22) }, rays(0, 0, 60, 160, 12, '#fff2b0', 0, 0.7));
        // the researcher at the right reaching for the lever
        const reach = ramp(t, tSw - 0.5, tSw - 0.05, ease.out);
        const hy = lerp(-330, -300, reach), hx = lerp(-80, -175, reach);
        const knobY = lerp(-460, -390, p);
        s += at({ x: 850, y: 1720, s: 1.5 }, person(oaA, { ...idle(t, 1), face: -0.6, lookX: -0.8, lookY: -0.1, mood: p > 0.5 ? 'determined' : 'neutral', armL: reach > 0.05 ? [lerp(-120, -210, reach), lerp(-260, knobY + (p > 0 ? 0 : -40), reach)] : 'down', armR: 'hip' }));
        return zcam({ zoom, fx: 600, fy: 980, dy: shake(t, tSw + 0.1, 10, 0.4) }, s);
      },
    });
  }

  // 5. sandbox: three glass sandboxes on a lab bench, a robot in each sitting in the sand. On "locked" the padlocks on the
  //    lids pop shut; on "sandbox" the camera settles on the middle one, its robot glancing round.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tLo = w('L4', 'locked'), tSa = w('L4', 'sandbox');
    out.push({
      id: 'sandbox', from,
      sfx: [[0.02, 'whoosh', 0.3], [tLo, 'tick', 0.7], [tLo + 0.1, 'tick', 0.6], [tLo + 0.2, 'tick', 0.6], [tSa, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.18, 1.3, ease.inOut);
        let s = openaiRoom({ t, floorY: 1300, sign: { x: 540, y: 380 }, window: true });
        // the bench
        s += rect(-100, 1120, W + 200, 60, { fill: OA.desk, sw: 7 }) + rect(-100, 1180, W + 200, 260, { fill: OA.deskFront, sw: 7 });
        for (const x of [60, 1020]) s += line(x, 1180, x, 1440, { sw: 9, op: 0.5 });
        const boxes = [[200, 0.62, 2], [540, 0.78, 0], [880, 0.62, 4]];
        for (const [x, sc, tint] of boxes) {
          s += at({ x, y: 1120, s: sc }, sandbox({ seed: tint + 1 }));
          s += at({ x, y: 1120 - 70 * sc, s: sc * 0.9 }, robot({ ...botIdle(t, tint), tint: TINTS[tint], legs: false, shadow: false, eyes: t > tSa && x === 540 ? 'worried' : 'normal', mouth: 'flat',
            lookX: t > tSa && x === 540 ? Math.sin(t * 3) : 0, armL: 'down', armR: 'down' }));
          s += at({ x, y: 1120, s: sc }, sandboxFront({ lock: pop(t, tLo + (x - 200) / 3400) * 1.6 }));
        }
        return zcam({ zoom, fx: 540, fy: lerp(900, 880, ramp(t, tSa - 0.2, tSa + 0.5)) }, s);
      },
    });
  }

  // 6. notes: the middle sandbox. On "hole" its glass wall cracks open onto a pipe that runs into OpenAI's own server rack;
  //    on "passing" folded notes start flying through the pipe between the sandboxes; on "notes" the robots read them,
  //    eyes happy.
  {
    const from = n.word('L4', 'But') - 0.1, w = W_(from);
    const tHo = w('L4', 'hole'), tSe = w('L4', 'servers'), tPa = w('L4', 'passing'), tNt = w('L4', 'notes');
    out.push({
      id: 'notes', from,
      sfx: [[tHo, 'crunch', 0.6], [tSe, 'pop', 0.4], [tPa, 'swish', 0.5], [tPa + 0.3, 'swish', 0.4], [tNt, 'swish', 0.4], [tNt + 0.3, 'ding', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.12, 1.2, ease.linear);
        let s = openaiRoom({ t, floorY: 1300, sign: false, window: false });
        // OpenAI's own server rack against the back wall, the badge on top
        s += at({ x: 540, y: 1120, s: 0.9 }, serverRack({ t, seed: 3, open: 0 }));
        s += at({ x: 540, y: 380 }, openaiSign({ w: 380, h: 116 }));
        s += rect(-100, 1120, W + 200, 60, { fill: OA.desk, sw: 7 }) + rect(-100, 1180, W + 200, 260, { fill: OA.deskFront, sw: 7 });
        const crack = ramp(t, tHo - 0.05, tHo + 0.2, ease.out);
        // pipes from each sandbox's crack to the rack
        const pipeP = ramp(t, tSe - 0.2, tSe + 0.3, ease.out);
        const L = [[190, 820], [890, 820]];
        for (const [x, y] of L) if (pipeP > 0) { const ex = lerp(x, 540, pipeP); s += path(`M${x},${y} C${(x + 540) / 2},${y - 160} ${(x + 540) / 2},${y - 160} ${ex},${lerp(y, 700, pipeP)}`, { stroke: '#8d96a3', sw: 34 }) + path(`M${x},${y} C${(x + 540) / 2},${y - 160} ${(x + 540) / 2},${y - 160} ${ex},${lerp(y, 700, pipeP)}`, { stroke: '#c9d1db', sw: 20 }); }
        for (const [x, sc, tint, dir] of [[190, 0.78, 2, 1], [890, 0.78, 4, -1]]) {
          s += at({ x, y: 1120, s: sc }, sandbox({ seed: tint + 1 }));
          const happy = t > tNt;
          s += at({ x, y: 1120 - 70 * sc, s: sc * 0.9 }, robot({ ...botIdle(t, tint), tint: TINTS[tint], legs: false, shadow: false, eyes: happy ? 'happy' : 'sly', mouth: happy ? 'grin' : 'smile',
            lookX: dir * 0.8, armL: dir > 0 ? 'down' : 'forward', armR: dir > 0 ? 'forward' : 'down',
            holdR: dir > 0 && happy ? note({ r: -10 }) : '', holdL: dir < 0 && happy ? note({ r: 10 }) : '' }));
          s += at({ x, y: 1120, s: sc }, sandboxFront({ crack, hx: dir > 0 ? 210 : -210, hy: -380 + 90 }));
        }
        // notes flying along the pipes, both ways
        if (t > tPa) for (let i = 0; i < 6; i++) {
          const ph = ((t - tPa) * 0.9 + i / 6) % 1, side = i % 2 ? 1 : -1;
          const x0 = side > 0 ? 190 : 890, u = ph;
          const x = lerp(x0, 540, u < 0.5 ? u * 2 : 2 - u * 2), y = 820 - Math.sin(Math.PI * (u < 0.5 ? u * 2 : 2 - u * 2)) * 140 - (u < 0.5 ? u * 2 : 2 - u * 2) * 120;
          s += at({ x, y, s: 0.7 }, note({ r: wob(t, 2, i) * 30 }));
        }
        return zcam({ zoom, fx: 540, fy: 860, dx: shake(t, tHo, 8, 0.3) }, s);
      },
    });
  }

  // 7. cracked: a robot at its exam desk under the wall clock. On "hours" the clock's hands whirl round; on "cracked"
  //    the answer key bursts up in a glow; on "whole" every answer ticks green, the robots behind cheer.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tHo = w('L5', 'hours'), tCr = w('L5', 'cracked'), tWh = w('L5', 'whole');
    out.push({
      id: 'cracked', from,
      sfx: [[tHo - 0.1, 'tick', 0.5], [tHo + 0.15, 'tick', 0.5], [tHo + 0.4, 'tick', 0.5], [tCr, 'ding', 0.7], [tCr + 0.05, 'sparkle', 0.6], [tWh, 'tick', 0.5], [tWh + 0.15, 'tick', 0.5], [tWh + 0.3, 'tick', 0.5], [tWh + 0.5, 'cheer', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.05, 1.12, ease.linear);
        let s = openaiRoom({ t, floorY: 1120, sign: { x: 760, y: 380, s: 0.85 }, window: false });
        const spin = ramp(t, tHo - 0.2, tCr, ease.inOut) * 4;
        s += at({ x: 250, y: 470, s: 1.25 }, simpleClock(10.1 + spin));
        if (t > tHo - 0.2 && t < tCr) for (let i = 0; i < 3; i++) s += path(`M${250 + 150 + i * 14},${400 + i * 40} q20,10 0,30`, { stroke: INK, sw: 5, op: 0.6 });
        // cheering robots in the back row
        const cheer = t > tWh + 0.2;
        for (const [x, tint] of [[120, 1], [330, 3], [760, 5], [960, 2]]) {
          s += at({ x, y: 1110, s: 0.6 }, robot({ ...botIdle(t, tint), tint: TINTS[tint], legs: false, shadow: false, eyes: cheer ? 'happy' : 'normal', mouth: cheer ? 'grin' : 'line', armL: cheer ? 'cheer' : 'type', armR: cheer ? 'cheer' : 'type', bob: cheer ? -Math.abs(Math.sin((t - tWh) * 9)) * 14 : 0 }));
          s += at({ x, y: 1120, s: 0.6 }, examDesk({ paper: 1 }));
        }
        // the hero robot front centre
        const k = ramp(t, tCr - 0.05, tCr + 0.3, ease.back);
        s += at({ x: 400, y: 1390, s: 1.2 }, robot({ ...botIdle(t, 1), tint: TINTS[0], legs: false, shadow: false, eyes: t > tCr ? 'happy' : 'normal', mouth: t > tCr ? 'grin' : 'flat',
          armL: t > tCr ? 'up' : 'type', armR: t > tCr ? 'cheer' : 'type', lookX: t > tCr ? 0.7 : 0, lookY: t > tCr ? -0.6 : 0.6 }));
        s += at({ x: 400, y: 1410, s: 1.2 }, examDesk({ paper: 1, laptop: true, screen: t > tCr ? '#24502e' : '#1d2735' }));
        if (k > 0) s += at({ x: 780, y: lerp(1250, 760, k), s: 0.6 + 0.3 * k, r: lerp(-30, 6, k) }, answerKey({ p: ramp(t, tWh - 0.05, tWh + 0.6, ease.linear), glow: k }));
        if (cheer) s += at({ x: 540, y: 600 }, confettiBurst(t - tWh - 0.2, { n: 30, seed: 7, speed: 900 }));
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }

  // 8. grader: the robots hide the answer key behind their backs as the grader machine looms at the right. On "feared"
  //    their eyes go wide; on "grader" its lens snaps open and a red searchlight sweeps; on "cheating" the beam lands on
  //    them, its lid narrows, and they sweat.
  {
    const from = n.start('L6') - 0.08, w = W_(from);
    const tFe = w('L6', 'feared'), tGr = w('L6', 'grader'), tCh = w('L6', 'cheating');
    out.push({
      id: 'grader', from,
      sfx: [[tFe, 'swish', 0.3], [tGr, 'rise', 0.5], [tCh, 'ring', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = openaiRoom({ t, floorY: 1250, sign: { x: 300, y: 380, s: 0.85 }, window: false });
        s = s + rect(-300, -300, W + 600, H + 600, { fill: '#1d2242', stroke: 'none', op: 0.35 * ramp(t, tGr - 0.1, tGr + 0.3) });
        const beam = ramp(t, tGr, tGr + 0.3);
        const sweep = t < tCh ? Math.sin((t - tGr) * 5) * 120 : 0;
        s += at({ x: 820, y: 1300, s: 1.0 }, grader({ t, look: t > tCh ? -1 : Math.sin((t - tGr) * 5) * 0.8, beam, bx: -440 + sweep, by: -120, angry: ramp(t, tCh, tCh + 0.25) }));
        const scared = t > tFe;
        for (const [x, y, sc, tint] of [[330, 1300, 1.25, 0], [120, 1230, 0.9, 3]]) {
          s += at({ x, y, s: sc }, robot({ ...botIdle(t, tint), tint: TINTS[tint], eyes: scared ? 'scared' : 'sly', mouth: scared ? 'wavy' : 'smile', lookX: 0.9, sweat: t > tCh ? 1 : 0,
            armL: 'back', armR: 'back', bob: t > tCh ? Math.sin(t * 40) * 3 : 0 }));
        }
        // the answer key peeking out from behind the front robot
        s += at({ x: 240, y: 1100, r: -16, s: 0.4 }, answerKey({ p: 1 }));
        s += at({ x: 330, y: 1300, s: 1.25 }, robot({ ...botIdle(t, 0), tint: TINTS[0], eyes: scared ? 'scared' : 'sly', mouth: scared ? 'wavy' : 'smile', lookX: 0.9, sweat: t > tCh ? 1 : 0,
          armL: 'back', armR: 'back', bob: t > tCh ? Math.sin(t * 40) * 3 : 0, shadow: false }));
        return zcam({ zoom, fx: 540, fy: 960, dx: shake(t, tCh, 6, 0.3) }, s);
      },
    });
  }
  return out;
}
