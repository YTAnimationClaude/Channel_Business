// Shots for L1-L5: hook (poster), logo71, accounting, hallway, offer.
import { W, H, C, INK, at, tween, ramp, keys, pop, shake, wob, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { bill } from '../../../engine/props/money.js';
import { thoughtCloud } from '../../../engine/props/stagecraft.js';
import { poster } from './shared.js';
import { classroomSet, studentRow, hallwaySet, shoeOffice } from '../props/sets.js';
import { runningShoe, blankSpot } from '../props/items.js';
import { zcam, twinkle, wiggleMarks, speedLines } from '../props/ui.js';
import { knight, carolyn, students } from '../cast.js';

// coin purse turned inside out, with a moth flying out (origin = purse centre). m = moth progress 0..1, t = clock
function emptyPurse(m, t) {
  let s = path('M-60,-10 C-70,50 70,50 60,-10 Z', { fill: '#b0573a' }) + path('M-60,-10 C-40,-30 40,-30 60,-10', { fill: '#e8d9bf', sw: 5 }) +
    circle(-30, -22, 10, { fill: '#c8a24a', sw: 4 }) + circle(30, -22, 10, { fill: '#c8a24a', sw: 4 });
  if (m > 0) {
    const mx = lerp(0, 90, m) + Math.sin(t * 9) * 14, my = lerp(-30, -230, m), fl = Math.abs(Math.sin(t * 22));
    s += at({ x: mx, y: my }, ellipse(0, 0, 8, 14, { fill: '#8d8a86', sw: 3 }) + at({ sy: 0.4 + fl * 0.6 }, path('M0,0 C-30,-30 -40,10 0,6 M0,0 C30,-30 40,10 0,6', { fill: '#c9c2b4', sw: 3 })));
  }
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. On "student" the sketch twinkles, on "$35" the tag swings and the bills fan out.
  {
    const from = 0, w = W_(from);
    const tSt = w('L1', 'student'), t35 = w('L1', '$35'), tDr = w('L1', 'drawn');
    out.push({
      id: 'hook', from,
      sfx: [[tDr, 'scribble', 0.6], [tSt, 'sparkle', 0.6], [t35, 'cash', 0.8], [t35 + 0.05, 'ding', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const tagK = t > t35 ? Math.exp(-(t - t35) * 2.5) * 1.6 : 0;
        const billK = 1 + 0.3 * Math.sin(clamp((t - t35) / 0.4) * Math.PI);
        const flourish = ramp(t, tDr - 0.05, tSt + 0.1, ease.inOut);
        const reach = ramp(t, t35 - 0.15, t35 + 0.15, ease.out) * (1 - ramp(t, ctx.dur - 0.6, ctx.dur - 0.05));
        let s = poster({ clock: t, tagK, billK, flourish: flourish > 0 && flourish < 1 ? flourish : 0, reach });
        const sk = pop(t, tSt, 0.3) * (1 - ramp(t, tSt + 0.7, tSt + 1.0));
        if (sk > 0) s += at({ x: 610, y: 560, s: sk }, twinkle(60)) + at({ x: 380, y: 640, s: sk * 0.7 }, twinkle(40));
        return zcam({ zoom, fx: 560, fy: 820, dx: shake(t, t35, 8, 0.35) }, s);
      },
    });
  }

  // 2. logo71: Blue Ribbon Sports back room. Knight holds up a new shoe with an empty side; every box has a "?" spot.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tShoe = w('L2', 'shoe'), tLogo = w('L2', 'logo'), tOwn = w('L2', 'own'), t71 = w('L2', '1971');
    out.push({
      id: 'logo71', from,
      sfx: [[0.05, 'whoosh', 0.4], [t71, 'tick', 0.8], [t71 + 0.05, 'ding', 0.4], [tShoe, 'pop'], [tLogo, 'tick'], [tLogo + 0.15, 'pop', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const q = pop(t, tLogo, 0.3);
        let s = shoeOffice({ t, boxMark: q > 0 ? at({ s: q }, blankSpot(110, 46)) : '', dark: 1 - ramp(t, t71, t71 + 0.12) });
        // desk at the right with a phone and a typewriter
        s += at({ x: 800, y: 1150 }, rect(-260, 0, 520, 30, { fill: C.wood, sw: 6 }) + rect(-240, 30, 480, 200, { fill: C.woodDark, sw: 6 }) +
          rect(-200, -90, 190, 90, { fill: '#5b6a72', r: 10, sw: 6 }) + rect(-180, -120, 150, 40, { fill: '#fbf8f0', sw: 4 }) + [0, 1, 2].map(i => line(-180, -60 + i * 18, -30, -60 + i * 18, { stroke: '#2a2932', sw: 6, dash: '6 6' })).join('') +
          path('M60,-10 L170,-10 L160,-56 L70,-56 Z', { fill: '#2a2932' }) + path('M60,-62 C60,-100 170,-100 170,-62', { sw: 14, stroke: '#2a2932' }));
        // Knight, holding the shoe up and looking at its blank side
        const lift = ramp(t, tShoe - 0.2, tShoe + 0.2, ease.out);
        const kp = { ...idle(t, 1), face: 0.3, lookX: 0.6, lookY: -0.5, mood: t > tLogo ? 'worried' : 'neutral', talk: 0, armL: [lerp(-90, 60, lift), lerp(-150, -470, lift)], armR: [lerp(90, 230, lift), lerp(-150, -470, lift)] };
        s += at({ x: 560, y: 1390, s: 1.75 }, person(knight, kp));
        const shk = pop(t, tShoe - 0.1, 0.34);
        if (shk > 0) {
          const sx = 560 + 145 * 1.75, sy = 1390 - 450 * 1.75;
          s += at({ x: sx, y: sy, s: shk * 0.95, r: -4 + wob(t, 0.6, 2) * 2 }, runningShoe({ w: 440, col: '#fbf8f0', trim: '#4a7fc1', side: q > 0 ? at({ s: q * 1.3 }, blankSpot(110, 46)) : '' }));
        }
        if (t > tOwn) s += wiggleMarks(560 - 40, 1390 - 600 * 1.75, ramp(t, tOwn, tOwn + 0.2), -1);
        return zcam({ zoom, fx: 600, fy: 820 }, s);
      },
    });
  }

  // 3. accounting: years earlier, Knight at the chalkboard of a Portland State classroom, students' backs in front.
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tAcc = w('L3', 'accounting'), tPo = w('L3', 'Portland');
    out.push({
      id: 'accounting', from,
      sfx: [[0.1, 'swish', 0.4], [tAcc, 'scribble', 0.7], [tPo, 'tick', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.06, 1.0, ease.linear);
        const boardP = ramp(t, 0.1, ctx.dur - 0.2, ease.linear);
        let s = classroomSet({ t, boardP });
        // Knight writing on the board with chalk (arm line jiggles at the board), then turning to the class
        const turn = t > tPo;
        const wr = Math.sin(t * 18) * 10;
        const kp = { ...idle(t, 3), face: turn ? -0.2 : 0.7, lookX: turn ? -0.2 : 0.9, lookY: turn ? 0.2 : -0.3, mood: turn ? 'happy' : 'neutral', mouth: turn ? undefined : 'smirk', talk: turn ? talk(t, 3) : 0,
          armR: turn ? 'point' : [190 + wr, -340 + wr * 0.6], armL: 'hip' };
        s += at({ x: 760, y: 1300, s: 1.6 }, person(knight, kp));
        if (!turn) s += circle(760 + (190 + wr) * 1.6, 1300 + (-340 + wr * 0.6) * 1.6, 7, { fill: '#fbf8f0', sw: 3 });
        s += studentRow({ t, y: 1610, seed: 2, n: 4, x0: 40, dx: 330 });
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 4. hallway: Carolyn tells a friend she can't afford the class (thought cloud with a palette); her purse is empty,
  //    a moth flies out. Knight, walking by with books, stops on "overheard" and turns his head.
  {
    const from = n.start('L4') - 0.08, w = W_(from);
    const tOv = w('L4', 'overheard'), tCo = w('L4', "couldn't"), tOil = w('L4', 'oil'), tCl = w('L4', 'class');
    out.push({
      id: 'hallway', from,
      sfx: [[tOv, 'swish', 0.5], [tCo + 0.1, 'pop', 0.5], [tOil, 'pop'], [tCl, 'fail', 0.35]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = hallwaySet({ t });
        // friend (left) and Carolyn (centre-left) talking by the bulletin board
        s += at({ x: 195, y: 1400, s: 1.5 }, person(students[1], { ...idle(t, 7), face: 0.6, lookX: 0.8, mood: t > tCl ? 'sad' : 'neutral', armL: 'hip', armR: 'chest' }));
        const sad = t > tCo;
        const cp = { ...idle(t, 2), face: -0.4, lookX: -0.7, mood: sad ? 'sad' : 'neutral', talk: t < tCl + 0.2 ? talk(t, 2) * 0.8 : 0, armL: sad ? [-120, -230] : 'down', armR: 'down' };
        s += at({ x: 480, y: 1400, s: 1.6 }, carolyn(cp));
        const pk = pop(t, tCo, 0.3);
        if (pk > 0) s += at({ x: 480 - 120 * 1.6, y: 1400 - 220 * 1.6, s: pk * 0.9 }, emptyPurse(ramp(t, tCo + 0.2, tCo + 1.6, ease.out), t));
        // thought cloud with an easel and a palette, crossed out
        const tk = pop(t, tOil - 0.05, 0.34);
        if (tk > 0) {
          let th = thoughtCloud(170, 120, { tx: -40, ty: 230 });
          th += at({ x: -50, y: 10 }, path('M-40,90 L0,-80 L40,90 M0,-80 L0,100', { sw: 7, stroke: C.woodDark }) + rect(-55, -60, 110, 90, { fill: '#fbf8f0', sw: 5 }) + path('M-40,10 C-20,-30 20,-20 40,-40', { stroke: C.blue, sw: 6 }));
          th += at({ x: 70, y: 10 }, path('M-50,0 C-60,-50 40,-60 50,-10 C56,20 20,10 10,30 C0,50 -44,40 -50,0 Z', { fill: '#e9c9a0', sw: 5 }) + circle(-24, -18, 9, { fill: C.red, stroke: 'none' }) + circle(0, -30, 9, { fill: C.yellow, stroke: 'none' }) + circle(24, -20, 9, { fill: C.blue, stroke: 'none' }));
          const xk = ramp(t, tCl, tCl + 0.25);
          if (xk > 0) th += `<path d="M-120,-80 L120,80 M120,-80 L-120,80" stroke="${C.red}" stroke-width="12" stroke-linecap="round" fill="none" pathLength="2" stroke-dasharray="${(xk * 2).toFixed(3)} 3"/>`;
          s += at({ x: 520, y: 430, s: tk }, th);
        }
        // Knight walks in from the right with books, stops on "overheard"
        const walkIn = ramp(t, 0, tOv, ease.out);
        const kx = lerp(1260, 845, walkIn), walking = t < tOv;
        const kp = { ...idle(t, 4), face: walking ? -0.2 : -0.7, lookX: -0.9, mood: t > tOil ? 'happy' : 'surprised', mouth: t > tOil ? 'smirk' : 'flat', stride: walking ? Math.sin(t * 14) * 0.7 : 0, armL: [-40, -210], armR: 'down', lean: walking ? -3 : 2 };
        s += at({ x: kx, y: 1400, s: 1.6 }, person(knight, kp));
        s += at({ x: kx - 40 * 1.6, y: 1400 - 210 * 1.6 }, [0, 1].map(i => rect(-80 + i * 8, -36 - i * 30, 160 - i * 16, 30, { fill: [C.red, C.blueDark][i], sw: 5, r: 4 })).join(''));
        if (walking && t > 0.1) s += speedLines(kx + 150, 1400 - 300, 0.6, 3, 80).replace(/h-/g, 'h');
        return zcam({ zoom, fx: 520, fy: 860 }, s);
      },
    });
  }

  // 5. offer: face to face (waist up). On "Davidson" she turns; on "two dollars" two bills pop up from Knight's arm.
  {
    const from = n.start('L5') - 0.06, w = W_(from);
    const tDa = w('L5', 'Davidson'), tOf = w('L5', 'offered'), tTwo = w('L5', 'two'), tHr = w('L5', 'hour');
    out.push({
      id: 'offer', from,
      sfx: [[tDa, 'swish', 0.4], [tTwo, 'cash', 0.8], [tHr, 'ding', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = hallwaySet({ t });
        s += rect(-300, -300, W + 600, H + 600, { fill: '#fff6dc', stroke: 'none', op: 0.08 });
        const turned = t > tDa - 0.1;
        const glad = t > tTwo + 0.1;
        const cp = { ...idle(t, 2), face: turned ? 0.55 : -0.2, lookX: turned ? 0.8 : -0.4, mood: glad ? 'happy' : (turned ? 'surprised' : 'sad'), mouth: glad ? 'grin' : undefined, blush: glad, legs: false,
          armL: glad ? 'cheer' : 'down', armR: glad ? [130, -300] : 'down' };
        s += at({ x: 300, y: 1450, s: 2.15 }, carolyn(cp));
        const kp = { ...idle(t, 4), face: -0.55, lookX: -0.8, mood: 'happy', talk: t > tOf - 0.1 && t < tHr + 0.3 ? talk(t, 4) : 0, legs: false, armL: [-170, -280], armR: 'hip' };
        s += at({ x: 820, y: 1450, s: 2.15 }, person(knight, kp));
        const bx = 820 - 170 * 2.15, by = 1450 - 280 * 2.15;
        const b1 = pop(t, tTwo, 0.3), b2 = pop(t, tTwo + 0.18, 0.3);
        if (b1 > 0) s += at({ x: bx - 10, y: by - 10, r: -12, s: b1 * 1.3 }, bill({ w: 150, h: 74 }));
        if (b2 > 0) s += at({ x: bx + 20, y: by + 20, r: 10, s: b2 * 1.3 }, bill({ w: 150, h: 74 }));
        if (glad) for (const [dx, dy, r, ph] of [[-200, -160, 26, 0], [60, -230, 20, 1.7]]) s += at({ x: bx + dx, y: by + dy, s: (0.7 + 0.3 * Math.sin(t * 6 + ph)) * pop(t, tTwo + 0.2, 0.3) }, twinkle(r));
        return zcam({ zoom, fx: 540, fy: 820 }, s);
      },
    });
  }
  return out;
}
