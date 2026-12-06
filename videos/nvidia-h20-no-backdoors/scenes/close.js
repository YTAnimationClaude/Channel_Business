// Shots for L11-L13: avoid, zero, neither, loop (back to the poster).
import { W, H, C, INK, FPS, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, textBlock, rect, circle, ellipse, line, path, poly, flat, rays, ease, clamp, lerp, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, workDesk, plant } from '../../../engine/props/office.js';
import { labelTag, presentationScreen, sparkle } from '../../../engine/props/stagecraft.js';
import { techOffice, boardroomSet, washingtonOffice, regulatorOffice } from '../props/rooms.js';
import { h20, crate, deskFlag } from '../props/sets.js';
import { zcam, tag, dateTag, bigWord, sweatDrops, dust, qMarks } from '../props/ui.js';
import { checkpoint } from './shared.js';
import { jensen, usOfficial, cnOfficial, buyers } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 13. avoid: a Chinese tech office; a memo goes up, the buyers push the H20 crates away.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tLa = w('L11', 'late'), tBj = w('L11', 'Beijing'), tAv = w('L11', 'avoid');
    out.push({
      id: 'avoid', from,
      sfx: [[tLa, 'tick', 0.6], [tBj + 0.1, 'stamp', 0.6], [tAv, 'swish', 0.7], [tAv + 0.3, 'thud', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = techOffice({ t });
        // memo board
        s += at({ x: 470, y: 450 }, rect(-270, -170, 540, 310, { fill: '#c9a477', r: 10 }) + rect(-250, -150, 500, 270, { fill: '#d8b98a', stroke: 'none' }));
        const mk = pop(t, tBj, 0.32);
        if (mk > 0) s += at({ x: 470, y: 450, s: mk * 0.92, r: -3 }, rect(-220, -140, 440, 260, { fill: '#fffdf6', r: 4 }) + circle(0, -140, 14, { fill: C.red, sw: 5 }) +
          text('NOTICE', 0, -70, { size: 54, font: 'print', fill: C.red }) + text('AVOID H20', 0, 20, { size: 70, font: 'marker', fill: INK }) + text('(as reported)', 0, 92, { size: 46, font: 'print', fill: C.grey4 }));
        // buyers at their desks
        const away = ramp(t, tAv - 0.05, tAv + 0.3, ease.out);
        const bp = (i, side) => ({ ...idle(t, 10 + i), face: away > 0.5 ? -side * 0.8 : side * 0.5, lookX: away > 0.5 ? -side : side * 0.6, mood: away > 0.5 ? 'smug' : 'neutral', mouth: away > 0.5 ? 'flat' : undefined, legs: false,
          armL: away > 0.5 ? 'cross' : 'table', armR: away > 0.5 ? 'cross' : 'table', tilt: away * side * -6 });
        s += at({ x: 190, y: 1250, s: 1.45 }, person(buyers[0], bp(0, 1)));
        s += at({ x: 890, y: 1250, s: 1.45 }, person(buyers[1], bp(1, -1)));
        s += at({ x: 190, y: 1170 }, workDesk({ w: 360, h: 200, monitorSide: -1, seed: 2 }));
        s += at({ x: 890, y: 1170 }, workDesk({ w: 360, h: 200, monitorSide: 1, seed: 4 }));
        // the delivered crates in the middle, sliding back out
        const back = ramp(t, tAv + 0.1, ctx.dur, ease.in);
        s += at({ x: 540 + 60 * back, y: 1260 + 30 * back, s: 1 - 0.25 * back }, crate({ w: 200, h: 150, label: 'H20' }) + at({ y: -150 }, crate({ w: 170, h: 120, label: 'H20' })));
        const nk = popInOut(t, tAv + 0.2, ctx.dur + 1);
        if (nk > 0) s += at({ x: 560, y: 830, s: nk }, bubble('No thanks.', 0, 0, { size: 62, tx: 200, ty: -90 }));
        s += dateTag('TOO LATE', 830, 330, t, tLa - 0.05, { fill: C.navy, size: 54, rot: -6 });
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 14. zero: Nvidia's meeting room; the "H20 sales to China" bar for the next quarter is empty: ZERO.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tQ = w('L12', 'quarter'), tZ = w('L12', 'zero'), tCh = w('L12', 'China');
    out.push({
      id: 'zero', from,
      sfx: [[tQ, 'pop', 0.6], [tZ, 'fail'], [tZ + 0.1, 'boom', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = boardroomSet({ t });
        // screen with the chart
        const g = ramp(t, tQ, tZ, ease.out);
        let chart = text('H20 SALES TO CHINA', 0, -180, { size: 52, font: 'print', fill: '#fff' });
        chart += line(-320, 150, 320, 150, { stroke: '#fff', sw: 6 });
        chart += rect(-150, 150 - 260, 150, 260, { fill: C.green, sw: 5 }) + text('BEFORE', -75, 200, { size: 36, font: 'print', fill: '#fff' });
        chart += rect(60, 150 - 4, 150, 4, { fill: C.red, sw: 4, op: g }) + text('NEXT QUARTER', 135, 200, { size: 36, font: 'print', fill: '#fff', op: g });
        if (t > tQ && t < tZ) chart += rect(60, 150 - 260 * (1 - g) * 0.5, 150, 260 * (1 - g) * 0.5, { fill: 'rgba(118,184,42,0.4)', sw: 4, dash: '10 10' });
        if (t > tZ) chart += at({ x: 135, y: 100, s: pop(t, tZ, 0.3) }, text('0', 0, 0, { size: 150, font: 'print', fill: '#ff7d6e' }));
        s += at({ x: 600, y: 600 }, presentationScreen({ w: 780, h: 500, content: chart, on: 1 }));
        // Jensen with sweat
        const pose = { ...idle(t, 1), face: 0.4, lookX: 0.6, lookY: -0.5, mood: t > tZ ? 'worried' : 'neutral', mouth: t > tZ ? 'wavy' : undefined, sweat: t > tZ ? t : 0, armL: 'down', armR: t > tZ ? 'head' : 'point' };
        s += at({ x: 235, y: 1420, s: 1.7 }, person(jensen, pose));
        if (t > tZ) s += sweatDrops(235, 1420 - 372 * 1.7, 1.7, t, 2);
        const zk = pop(t, tZ + 0.05, 0.3);
        if (zk > 0) s += at({ x: 740, y: 1080, s: zk, r: -8 }, rect(-210, -80, 420, 160, { r: 18, stroke: C.red, sw: 12, fill: 'rgba(255,253,246,0.9)' }) + text('ZERO', 0, 44, { size: 120, font: 'marker', fill: C.red }));
        return zcam({ zoom, fx: 540, fy: 800, dx: shake(t, tZ + 0.05, 8, 0.3) }, s);
      },
    });
  }

  // 15. neither: two halves of one room; each official pushes the lonely chip away, then both turn their backs.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tGv = w('L13', 'governments'), tOne = w('L13', 'one'), tCh = w('L13', 'chip'), tNe = w('L13', 'neither');
    out.push({
      id: 'neither', from,
      sfx: [[tGv, 'pop', 0.6], [tCh, 'ding', 0.5], [tCh + 0.35, 'swish', 0.5], [tNe, 'whoosh', 0.6], [tNe + 0.3, 'thud', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        const [d1, c1] = clipRect(-300, -300, 540 + 300, H + 600), [d2, c2] = clipRect(540, -300, 900, H + 600);
        let s = d1 + d2 + at({ clip: c1 }, washingtonOffice({ t, winX: 270, winY: 560, winW: 300, winH: 420, flagX: 30, shelfX: null })) +
          at({ clip: c2 }, regulatorOffice({ t, winX: 820, winY: 560, winW: 360, winH: 420, flagX: 920, clockX: null }));
        s += line(540, -300, 540, 1240, { sw: 9 });
        // chip position on the table: pushed right, then left, then alone in the middle
        const cx = keys(t, [[0, 540], [tCh + 0.2, 540], [tCh + 0.5, 650], [tCh + 0.9, 430], [tNe, 540]], ease.out);
        const pushU = ramp(t, tCh + 0.15, tCh + 0.5) * (1 - ramp(t, tCh + 0.6, tCh + 0.8));
        const pushC = ramp(t, tCh + 0.55, tCh + 0.9) * (1 - ramp(t, tNe - 0.2, tNe));
        const turned = ramp(t, tNe - 0.05, tNe + 0.25) > 0.5;
        const pu = { ...idle(t, 3), face: turned ? -0.9 : 0.6, lookX: turned ? -1 : 0.8, mood: turned ? 'angry' : 'determined', legs: false, armL: turned ? 'cross' : 'table', armR: turned ? 'cross' : [lerp(110, 230, pushU), -190] };
        const pc = { ...idle(t, 5), face: turned ? 0.9 : -0.6, lookX: turned ? 1 : -0.8, mood: turned ? 'angry' : 'determined', legs: false, armR: turned ? 'cross' : 'table', armL: turned ? 'cross' : [lerp(-110, -230, pushC), -190] };
        s += at({ x: 210, y: 1270, s: 1.6 }, person(usOfficial, pu));
        s += at({ x: 870, y: 1270, s: 1.6 }, person(cnOfficial, pc));
        s += at({ x: 540, y: 1170 }, execDesk(1140, 360, { top: '#8a6a4a', front: '#6b4a34', inlay: '#5a4a3a' }));
        // spotlight on the chip
        const sk = ramp(t, tOne - 0.05, tOne + 0.25);
        s += flat(`M${cx - 50},0 L${cx + 50},0 L${cx + 180},1150 L${cx - 180},1150 Z`, '#fff6c8', 0.18 * sk);
        s += at({ x: cx, y: 1060, s: 0.55 + 0.1 * pop(t, tOne, 0.3) }, h20({ w: 360, glow: 0.4 * sk, label: 'H20' }));
        if (t > tNe + 0.2) s += qMarks(cx, 980, t, tNe + 0.2, 3, 80);
        s += dateTag('U.S.', 200, 340, t, tGv - 0.1, { fill: C.blueDark, size: 54, rot: -4 });
        s += dateTag('CHINA', 880, 340, t, tGv + 0.05, { fill: C.red, size: 54, rot: 4 });
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 16. loop: back to the checkpoint poster; the last frame equals the first frame.
  {
    const from = n.word('L13', 'All') - 0.05;
    out.push({
      id: 'loop', from,
      sfx: [[0, 'whoosh', 0.5]],
      render(t, ctx) {
        const end = (Math.ceil((from + ctx.dur) * FPS - 1e-6) - 1) / FPS - from;   // time of the very last frame
        const k = clamp(t / Math.max(0.01, end));
        const zoom = lerp(1.1, 1.0, ease.out(k));
        return zcam({ zoom, fx: 480, fy: 900 }, checkpoint({ clock: Math.min(0, t - end) }));
      },
    });
  }
  return out;
}
