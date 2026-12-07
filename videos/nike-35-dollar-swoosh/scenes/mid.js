// Shots for L6-L10: brief, sketching, deadline, pick, shrug.
import { W, H, C, INK, at, tween, ramp, keys, pop, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { wallClock, deskPhone, plant } from '../../../engine/props/office.js';
import { shoeOffice, studioSet } from '../props/sets.js';
import { draftingTable, swooshSketch, sketchSheet, pencil, runningShoe, deadlineCalendar, blankSpot, shoeBox } from '../props/items.js';
import { shoeUnderlay } from './shared.js';
import { zcam, twinkle, wiggleMarks, speedLines, sweatDrops, dust } from '../props/ui.js';
import { knight, carolyn, colleague } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 6. brief: in the back room Knight mimes a runner at full speed; Carolyn takes notes. Whoosh lines on "movement".
  {
    const from = n.start('L6') - 0.08, w = W_(from);
    const tBr = w('L6', 'brief'), tMv = w('L6', 'movement');
    out.push({
      id: 'brief', from,
      sfx: [[tBr, 'pop', 0.5], [tMv - 0.1, 'whoosh', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = shoeOffice({ t });
        const run = ramp(t, tBr - 0.1, tBr + 0.2);
        const ph = t * 13;
        const kp = { ...idle(t, 1), face: 0.8, lookX: 0.8, mood: 'happy', mouth: run > 0.5 ? 'grin' : undefined, stride: run * Math.sin(ph) * 0.9, lean: run * 10,
          armL: run ? [-110 - Math.sin(ph) * 60, -200 + Math.cos(ph) * 40] : 'hip', armR: run ? [110 + Math.sin(ph) * 60, -200 - Math.cos(ph) * 40] : 'hip', bob: run * Math.abs(Math.sin(ph)) * -10 };
        const kx = 440;
        s += at({ x: kx, y: 1400 + run * Math.abs(Math.sin(ph)) * -14, s: 1.6 }, person(knight, kp));
        const mk = ramp(t, tMv - 0.1, tMv + 0.25, ease.out);
        if (mk > 0) {
          for (let i = 0; i < 5; i++) {
            const y = 1400 - 120 * 1.6 - i * 100 + 40, len = (170 + (i % 2) * 110) * mk, x0 = kx - 140 + (i % 2) * 30;
            s += path(`M${x0},${y} q${-len * 0.5},${-24} ${-len},0`, { sw: 22, stroke: '#fbf8f0' }) + path(`M${x0},${y} q${-len * 0.5},${-24} ${-len},0`, { sw: 8 });
          }
          s += dust(kx - 40, 1400, ramp(t, tMv, tMv + 0.8), { r: 160, color: '#c7b08a' });
        }
        // Carolyn on the right with a sketch pad, tilting her head, then scribbling
        const note = t > tMv + 0.1;
        const cp = { ...idle(t, 2), face: -0.5, lookX: -0.8, mood: note ? 'happy' : 'neutral', armL: [-60, -230 + (note ? Math.sin(t * 20) * 6 : 0)], armR: [40, -240] };
        s += at({ x: 850, y: 1400, s: 1.45 }, carolyn(cp));
        s += at({ x: 850 - 10 * 1.45, y: 1400 - 240 * 1.45, r: 8 }, rect(-70, -90, 140, 170, { fill: '#fffdf6', sw: 5 }) + rect(-70, -96, 140, 16, { fill: C.grey4, sw: 4 }) +
          (note ? at({ y: -10, s: 0.28 }, swooshSketch({ p: ramp(t, tMv + 0.1, ctx.dur, ease.linear) * 0.6, hatch: 0, sw: 12 })) : ''));
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 7. sketching: close on the drafting table. Tissue over a shoe drawing; one sketch after another, the rejects
  //    fly onto the pinboard. On "shoe" the shoe outline underneath lights up.
  {
    const from = n.start('L7') - 0.08, w = W_(from);
    const tId = w('L7', 'idea'), tAf = w('L7', 'after'), tId2 = w('L7', 'idea', 1), tShoe = w('L7', 'shoe');
    const kinds = ['stripes', 'star', 'wing', 'bolt'];
    out.push({
      id: 'sketching', from,
      sfx: [[0.1, 'scribble', 0.6], [tAf, 'swish', 0.5], [tId2, 'scribble', 0.6], [tId2 + 0.6, 'swish', 0.5], [tShoe, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        // each idea takes `per` seconds: drawn, then torn off and pinned
        const per = (tShoe - 0.1) / kinds.length, i = Math.min(kinds.length - 1, Math.floor(t / per)), lt = t - i * per;
        const pinned = 4 + Math.min(i + (lt > per * 0.75 ? 1 : 0), kinds.length);
        let s = studioSet({ t, pinned, kinds: ['circle', 'stripes', 'star', 'wing', ...kinds, 'bolt'] });
        const glow = ramp(t, tShoe - 0.1, tShoe + 0.3);
        const cur = t < tShoe - 0.1 ? sketchSheet({ w: 520, h: 330, kind: kinds[i], p: clamp(lt / (per * 0.7)), paperCol: 'rgba(255,253,246,0.55)' }) : '';
        const top = (glow > 0 ? at({ op: 0.5 * glow }, path('M-240,90 L240,90 C260,90 262,60 246,54 C240,10 190,-10 130,-26 C70,-40 0,-60 -40,-90 C-70,-110 -110,-112 -140,-100 C-190,-80 -230,-20 -246,40 C-256,70 -254,90 -240,90 Z', { fill: '#fff2b0', stroke: 'none' })) : '') +
          shoeUnderlay(0.35 + 0.5 * glow) + cur;
        s += at({ x: 600, y: 1300, s: 1.2 }, draftingTable({ top, t }));
        // the current sheet flying off to the board when finished
        if (t < tShoe - 0.1 && lt > per * 0.75) {
          const f = ramp(lt, per * 0.75, per, ease.in);
          s += at({ x: lerp(600, 800, f), y: lerp(1300 - 645 * 1.2, 500, f), r: f * 30, s: lerp(1.1, 0.3, f) }, sketchSheet({ w: 460, h: 300, kind: kinds[i], p: 1 }));
        }
        // Carolyn from the side-front on the left, pencil arm moving over the board
        const draw = t < tShoe;
        const dk = clamp(lt / (per * 0.7)), ax = draw ? lerp(130, 290, dk) + Math.sin(t * 11) * 8 : 160, ay = draw ? -430 + Math.sin(dk * Math.PI * 2) * 30 : -330;
        const cp = { ...idle(t, 2), face: 0.5, lookX: 0.9, lookY: 0.3, mood: t > tShoe ? 'happy' : 'neutral', mouth: t > tShoe ? 'grin' : 'smirk', armL: 'hip', armR: [ax, ay], lean: 4 };
        s += at({ x: 215, y: 1340, s: 1.6 }, carolyn(cp));
        s += at({ x: 215 + ax * 1.6, y: 1340 + ay * 1.6, r: -55, s: 0.55 }, pencil({}));
        if (glow > 0) for (const [dx, dy, r, ph] of [[-290, -880, 26, 0], [300, -900, 20, 1.3]]) s += at({ x: 600 + dx, y: 1300 + dy, s: glow * (0.7 + 0.3 * Math.sin(t * 6 + ph)) }, twinkle(r));
        return zcam({ zoom, fx: 560, fy: 760 }, s);
      },
    });
  }

  // 8. deadline: Knight on the phone in the back room, sweating; the wall clock races, the calendar fills with
  //    crosses; on "first shoes" a colleague rolls in a cart of new shoes with empty sides.
  {
    const from = n.start('L8') - 0.08, w = W_(from);
    const tTi = w('L8', 'time'), tFi = w('L8', 'first'), tMa = w('L8', 'made');
    out.push({
      id: 'deadline', from,
      sfx: [[tTi - 0.05, 'ring', 0.6], [tFi, 'whoosh', 0.5], [tMa, 'thud', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        const crossed = ramp(t, 0, tTi + 0.2, ease.linear) * 16;
        let s = shoeOffice({ t, boxMark: blankSpot(110, 46, 0) });
        s += at({ x: 820, y: 640 }, deadlineCalendar({ w: 320, h: 350, crossed, ring: 17 }));
        s += at({ x: 520, y: 330 }, wallClock(t * 40, { r: 100, hour: 4 + t * 3, minute: (t * 36) % 60 }));
        if (t > tTi - 0.1 && t < tTi + 0.6) s += at({ x: 520, y: 330 }, path('M-130,-60 l-40,-20 M130,-60 l40,-20 M-140,10 l-46,0 M140,10 l46,0', { sw: 8 }));
        // Knight with the phone, sweating
        const kp = { ...idle(t, 1), face: 0.2, lookX: 0.3, lookY: -0.3, mood: 'worried', mouth: t > tTi ? 'wavy' : undefined, talk: t < tTi ? talk(t, 1) : 0, sweat: t, armL: 'phone', armR: 'hip', legs: true };
        s += at({ x: 380, y: 1400, s: 1.65 }, person(knight, kp));
        s += at({ x: 380 - 84 * 1.65 - 10, y: 1400 - 356 * 1.65, r: -20 }, rect(-22, -60, 44, 120, { fill: '#2a2932', r: 14 }) + circle(0, -50, 20, { fill: '#2a2932', sw: 5 }) + circle(0, 50, 20, { fill: '#2a2932', sw: 5 }));
        s += path(`M${380 - 94 * 1.65},${1400 - 300 * 1.65} C${210},${1300} ${160},${1200} ${140},${1210}`, { sw: 5, stroke: '#2a2932' });
        s += at({ x: 140, y: 1420 }, shoeBox({ w: 200, h: 110, col: '#4a7fc1' })) + at({ x: 140, y: 1262 }, deskPhone({}));
        s += sweatDrops(380, 1400 - 372 * 1.65, 1.65, t, 2);
        // the cart of shoes rolls in
        const ck = ramp(t, tFi - 0.1, tMa, ease.out);
        if (ck > 0) {
          const cx = lerp(1400, 760, ck);
          let cart = rect(-200, -60, 400, 40, { fill: C.grey3, sw: 6 }) + circle(-150, 0, 26, { fill: C.grey5, sw: 6 }) + circle(150, 0, 26, { fill: C.grey5, sw: 6 }) + line(200, -60, 250, -260, { sw: 10, stroke: C.grey4 });
          for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 2; c2++) cart += at({ x: -90 + c2 * 180 + (r % 2) * 20, y: -66 - r * 80, s: 0.34 }, runningShoe({ w: 500, col: r % 2 ? '#2a2932' : '#fbf8f0', trim: C.blue }));
          s += at({ x: cx, y: 1420 + (ck < 1 ? Math.abs(Math.sin(t * 30)) * -4 : 0) }, cart);
          if (ck < 1) s += speedLines(cx + 300, 1330, 1 - ck, 3, 120).replace(/h-/g, 'h');
          s += dust(cx - 150, 1420, ramp(t, tMa, tMa + 0.6), { r: 120, color: '#c7b08a' });
        }
        return zcam({ zoom, fx: 600, fy: 860, dx: shake(t, tMa, 6, 0.3) }, s);
      },
    });
  }

  // 9. pick: the meeting. Her sketches stand in a row on the table; on "picked" Knight lifts the curvy tick, the others slide away.
  {
    const from = n.start('L9') - 0.08, w = W_(from);
    const tHa = w('L9', 'handful'), tSk = w('L9', 'sketches'), tPi = w('L9', 'picked'), tCh = w('L9', 'checkmark');
    const row = ['stripes', 'star', 'tick', 'wing', 'bolt'];
    out.push({
      id: 'pick', from,
      sfx: [[tHa, 'pop', 0.4], [tHa + 0.15, 'pop', 0.4], [tHa + 0.3, 'pop', 0.4], [tPi, 'swish', 0.6], [tCh, 'sparkle', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = shoeOffice({ t, meeting: true });
        s += at({ x: 960, y: 1270 }, plant({ h: 480, sway: wob(t, 0.5, 3) }));
        // colleague and Carolyn behind the table, Knight in the middle
        const up = ramp(t, tPi - 0.1, tPi + 0.3, ease.out);
        s += at({ x: 235, y: 1400, s: 1.5 }, person(colleague, { ...idle(t, 6), face: 0.4, lookX: 0.6, lookY: 0.4 - up * 0.8, mood: t > tCh ? 'surprised' : 'neutral', legs: false, armL: 'table', armR: 'table' }));
        s += at({ x: 845, y: 1400, s: 1.5 }, carolyn({ ...idle(t, 2), face: -0.4, lookX: -0.6, lookY: 0.4 - up * 0.8, mood: t > tCh ? 'happy' : 'worried', legs: false, armL: 'chin', armR: 'table' }));
        const kp = { ...idle(t, 1), face: 0, lookY: 0.6 - up * 1.4, mood: t > tCh ? 'neutral' : 'neutral', mouth: t > tCh ? 'flat' : 'smirk', legs: false, armL: up > 0 ? [-80, lerp(-180, -560, up)] : 'table', armR: up > 0 ? [80, lerp(-180, -560, up)] : 'chin' };
        s += at({ x: 540, y: 1430, s: 1.6 }, person(knight, kp));
        // table (front edge)
        s += rect(-300, 1150, W + 600, 46, { fill: '#8a5a3a' }) + rect(-300, 1196, W + 600, 400, { fill: '#6b4a34', stroke: 'none' }) + line(-300, 1196, W + 300, 1196, { sw: 6 });
        // the sketches propped on the table
        row.forEach((k, i) => {
          const pk = pop(t, tHa + i * 0.12 - 0.1, 0.3);
          if (pk <= 0) return;
          const x0 = 140 + i * 200;
          if (k === 'tick') {
            const x = lerp(x0, 540, up), y = lerp(1080, 1430 - 560 * 1.6 - 40, up);
            s += at({ x, y, s: pk * lerp(1, 1.45, up), r: lerp(-3, 0, up) }, sketchSheet({ w: 220, h: 150, kind: 'tick' }));
          } else {
            const away = ramp(t, tCh - 0.1, tCh + 0.35, ease.in);
            s += at({ x: x0 + (i < 2 ? -1 : 1) * away * 700, y: 1080 + away * 80, s: pk, r: (i % 2 ? 4 : -4) + away * (i < 2 ? -40 : 40) }, sketchSheet({ w: 200, h: 140, kind: k }));
          }
        });
        if (t > tCh) for (const [dx, dy, r, ph] of [[-200, -130, 30, 0], [210, -110, 24, 1.6], [180, 120, 18, 3]]) s += at({ x: 540 + dx, y: 1430 - 600 * 1.6 + dy, s: pop(t, tCh, 0.3) * (0.7 + 0.3 * Math.sin(t * 6 + ph)) }, twinkle(r));
        return zcam({ zoom, fx: 540, fy: 820 }, s);
      },
    });
  }

  // 10. shrug: close on Knight with the sketch: he shrugs ("don't love it"); on "grow" a little sprout grows out of the paper.
  {
    const from = n.start('L10') - 0.08, w = W_(from);
    const tLo = w('L10', 'love'), tMa = w('L10', 'maybe'), tGr = w('L10', 'grow');
    out.push({
      id: 'shrug', from,
      sfx: [[tLo, 'swish', 0.4], [tGr, 'pop', 0.6], [tGr + 0.2, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = shoeOffice({ t, meeting: true });
        const sh = ramp(t, tLo - 0.15, tLo + 0.1) * (1 - ramp(t, tMa, tMa + 0.3));
        const kp = { ...idle(t, 1), face: 0.15, lookX: 0.2, lookY: 0.1, mood: t > tGr ? 'happy' : 'neutral', mouth: t < tMa ? (t > tLo ? 'wavy' : 'flat') : 'smile', talk: talk(t, 1) * (t > 0.25 && t < ctx.dur - 0.4 ? 0.7 : 0), legs: false,
          tilt: sh * 9, armL: sh > 0.1 ? 'shrug' : [-90, -200], armR: [110, -200], bob: -sh * 10 };
        s += at({ x: 600, y: 1500, s: 2.6 }, person(knight, kp));
        s += wiggleMarks(600 - 160 * 2.6 - 30, 1500 - 300 * 2.6, sh, -1) + wiggleMarks(600 + 160 * 2.6 + 30, 1500 - 300 * 2.6, sh, 1);
        // the sketch held low in front of him
        const sx = 600 + 10, sy = 1500 - 190 * 2.6;
        s += at({ x: sx, y: sy, r: -2 + sh * 6 }, sketchSheet({ w: 520, h: 330, kind: 'tick' }));
        // the sprout
        const g = ramp(t, tGr - 0.05, tGr + 0.45, ease.out);
        if (g > 0) {
          const px = sx + 120, py = sy - 165;
          s += path(`M${px},${py} q-10,${-60 * g} 6,${-130 * g}`, { sw: 8, stroke: C.greenDark });
          s += at({ x: px + 4, y: py - 90 * g, s: g, r: -30 }, path('M0,0 C-50,-20 -70,-60 -60,-70 C-20,-60 0,-30 0,0 Z', { fill: C.green, sw: 5 }));
          s += at({ x: px + 6, y: py - 120 * g, s: g, r: 20 }, path('M0,0 C50,-20 70,-60 60,-70 C20,-60 0,-30 0,0 Z', { fill: C.green, sw: 5 }));
        }
        return zcam({ zoom, fx: 600, fy: 780 }, s);
      },
    });
  }
  return out;
}
