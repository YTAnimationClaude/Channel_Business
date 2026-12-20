// Shots for L1-L9: hook (poster: the first cancellation), again (the taped cheque torn again), deal (2018 boardroom),
// steps (the twelve locked steps up to $650B), soared (the red Tesla drives up, every lock opens), sued (the shareholder
// with nine shares at the courthouse), sided (the judge sides with him), zeros (the unfathomable sum), cozy (a board too
// close to Musk), cancel (the gavel and the tear).
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { poster, P, zcam, POSTER_CAM, judgeFig, gavelAt } from './shared.js';
import { chanceryRoom, judgeBench, soundBlock, tornCheque, payCheque, impact, boardroom, longTable, certStack, certificate, stairs, stepPos, STEP,
  lockIcon, teslaCar, courthouse, heart, magnifier, DC } from '../props/sets.js';
import { teslaT, teslaBadge } from '../props/logos.js';
import { musk } from '../props/people.js';
import { judge, holder, board } from '../cast.js';

// A thick lawsuit file with a red ribbon. Origin = centre.
export function lawsuit(w = 150, h = 190) {
  let s = rect(-w / 2 + 8, -h / 2 + 8, w, h, { r: 6, fill: '#e3ded2', sw: 6 }) + rect(-w / 2, -h / 2, w, h, { r: 6, fill: '#fbf8f0', sw: 6 });
  for (let i = 0; i < 5; i++) s += line(-w / 2 + 22, -h / 2 + 40 + i * 26, w / 2 - 22 - (i === 4 ? 40 : 0), -h / 2 + 40 + i * 26, { stroke: 'rgba(0,0,0,0.35)', sw: 4 });
  s += line(-w / 2 - 4, h * 0.18, w / 2 + 4, h * 0.18, { stroke: C.red, sw: 12 });
  return s;
}
// Nine small share certificates fanned out. Origin = the fan's pivot. k 0..1 opens the fan.
export function nineShares(k = 1, s = 1) {
  let o = '';
  for (let i = 0; i < 9; i++) o += at({ r: lerp(0, -60 + i * 15, k) }, at({ y: -70 }, certificate({ w: 90, h: 64, seal: i === 8 })));
  return at({ s }, o);
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. The gavel comes down on "cancelled" and the cheque tears in two; Musk's grin drops. On "$56"
  //    the amount on the left half glows.
  {
    const from = 0, w = W_(from);
    const tCa = w('L1', 'cancelled') + 0.12, tAm = w('L1', '$56'), tPa = w('L1', 'paycheck.');
    out.push({
      id: 'hook', from,
      sfx: [[tCa - 0.3, 'whoosh', 0.4], [tCa, 'stamp', 1.0], [tCa + 0.04, 'swish', 0.7], [tAm, 'cash', 0.6], [tPa, 'pop', 0.3]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, POSTER_CAM.zoom, 1.1, ease.inOut);
        const g = gavelAt(t, tCa, { up: 0.3, hold: 0.35, back: 0.6 });
        const torn = t >= tCa, ap = ramp(t, tCa, tCa + 0.5, ease.out);
        const s = poster({ t, g, pieces: torn ? 2 : 1, apart: ap * 0.7, fall: ramp(t, tCa + 0.6, ctx.dur, ease.inOut) * 0.12, hit: t > tCa ? clamp((t - tCa) / 0.35) : 0,
          glow: t > tAm ? popInOut(t, tAm, tAm + 1.2) : 0, muskMood: torn ? 'surprised' : 'happy', muskMouth: torn ? 'gasp' : 'grin', reach: torn ? 1 - ap * 0.5 : 1,
          judgeMood: 'determined' });
        return zcam({ zoom, fx: POSTER_CAM.fx, fy: lerp(POSTER_CAM.fy, 860, ramp(t, 0, ctx.dur)), dx: shake(t, tCa, 9, 0.35) }, s);
      },
    });
  }

  // 2. again: closer. Musk holds the cheque, taped back together, up to the bench with hope; on "again" the gavel comes
  //    down a second time and it tears into four pieces.
  {
    const from = n.start('L2') - 0.12, w = W_(from);
    const tTh = w('L2', 'Then'), tAg = w('L2', 'again.') + 0.08;
    out.push({
      id: 'again', from,
      sfx: [[0.02, 'swish', 0.4], [tAg - 0.28, 'whoosh', 0.5], [tAg, 'stamp', 1.0], [tAg + 0.04, 'swish', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.28, 1.36, ease.linear);
        const g = gavelAt(t, tAg, { up: 0.3, hold: 0.5, back: 0.5 });
        const torn = t >= tAg, ap = ramp(t, tAg, tAg + 0.45, ease.out);
        const s = poster({ t: t + 4, g, pieces: torn ? 4 : 1, tape: torn ? 0 : 1, apart: ap * 0.8, fall: ramp(t, tAg + 0.3, ctx.dur + 0.3) * 0.25,
          hit: torn ? clamp((t - tAg) / 0.35) : 0, muskMood: torn ? 'sad' : 'happy', muskMouth: torn ? 'wavy' : 'smile', reach: 1, judgeMood: 'angry', sweat: torn ? 1 : 0 });
        return zcam({ zoom, fx: 445, fy: 850, dx: shake(t, tAg, 10, 0.4) }, s);
      },
    });
  }

  // 3. deal: 2018, Tesla's boardroom (the T on the wall and on the factory outside). The board behind the table; on
  //    "offered" a cart of stock certificates rolls in from the left toward Musk; on "giant" the stack shoots up tall;
  //    on "deal" Musk throws his arms up.
  {
    const from = n.start('L3') - 0.12, w = W_(from);
    const tTe = w('L3', "Tesla's"), tOf = w('L3', 'offered'), tGi = w('L3', 'giant'), tDe = w('L3', 'deal.');
    out.push({
      id: 'deal', from,
      sfx: [[0.05, 'whoosh', 0.35], [tTe, 'pop', 0.3], [tOf, 'swish', 0.5], [tGi, 'rise', 0.6], [tDe, 'cheer', 0.4], [tDe, 'ding', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = boardroom({ t, floorY: 1240 });
        // the board behind the table
        const seats = [[150, 0.9], [330, 0.4], [510, 0.0]];
        seats.forEach(([x, f], i) => {
          s += at({ x, y: 1110, s: 1.05 }, person(board[i], { ...idle(t, 10 + i), legs: false, face: f, lookX: 0.7, lookY: 0.1, mood: t > tDe ? 'happy' : 'smug', mouth: t > tDe ? 'smile' : undefined,
            armL: 'table', armR: i === 2 && t > tOf - 0.2 && t < tGi + 0.6 ? 'point' : 'table', talk: i === 2 && t > tTe && t < tOf + 0.5 ? talk(t, i) : 0 }));
        });
        s += at({ x: 340, y: 1000 }, longTable(760, 260));
        // the cart of certificates rolls from the board toward Musk
        const roll = ramp(t, tOf - 0.1, tOf + 0.6, ease.out), grow = 0.25 + 0.75 * ramp(t, tGi - 0.1, tGi + 0.6, ease.back);
        s += at({ x: lerp(330, 560, roll), y: 1460 }, certStack({ n: 30, w: 260, grow, seed: 4 }));
        if (t > tGi) for (const [dx, dy, r] of [[-150, -560, 26], [150, -760, 20], [0, -930, 30]]) s += at({ x: lerp(330, 560, roll) + dx, y: 1460 + dy * grow, s: popInOut(t, tGi + 0.3, tGi + 1.5) }, sparkle(r, {}));
        // Musk at the right, grinning
        const cheer = t > tDe - 0.1;
        s += at({ x: 800, y: 1590, s: 1.3 }, musk({ ...idle(t, 1), face: -0.5, lookX: -0.7, lookY: lerp(0, -0.5, grow), mood: 'happy', mouth: 'grin',
          armL: cheer ? 'cheer' : 'chin', armR: cheer ? 'cheer' : 'hip', bob: cheer ? -Math.abs(Math.sin((t - tDe) * 9)) * 10 : 0 }));
        return zcam({ zoom, fx: 560, fy: 880 }, s);
      },
    });
  }

  // 4. steps: the deal as twelve locked steps up to a red summit flag. The camera starts at the bottom with Musk looking
  //    up and climbs the stairs on "all"; the $650B flag pops on "$650".
  {
    const from = n.start('L4') - 0.12, w = W_(from);
    const tAl = w('L4', 'all,'), tHi = w('L4', 'hit'), tAm = w('L4', '$650');
    out.push({
      id: 'steps', from,
      sfx: [[0.05, 'whoosh', 0.3], [tAl, 'rise', 0.5], [tHi, 'tick', 0.4], [tAm, 'pop', 0.7], [tAm + 0.1, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = chanceryFree(t);
        s += stairs({ open: 0, flagP: pop(t, tAm, 0.4), t });
        if (t > tAm) for (const [dx, dy] of [[-120, -330], [120, -420]]) s += at({ ...summit(dx, dy), s: popInOut(t, tAm + 0.1, tAm + 1.2) }, sparkle(24, {}));
        // Musk at the foot of the stairs, chin in hand
        s += at({ x: 150, y: 1560, s: 1.15 }, musk({ ...idle(t, 1), face: 0.5, lookX: 0.6, lookY: -0.8, mood: t > tAm ? 'surprised' : 'determined', armL: 'hip', armR: 'chin' }));
        const climb = ramp(t, tAl - 0.2, tAm, ease.inOut);
        const fy = lerp(1050, 640, climb), zoom = lerp(1.15, 1.0, ramp(t, tAm, ctx.dur, ease.out)) + 0.0;
        return zcam({ zoom, fx: lerp(420, 560, climb), fy: lerp(fy, 880, ramp(t, tAm, ctx.dur, ease.out)) }, s);
      },
    });
  }

  // 5. soared: a red Tesla drives up the steps; every lock it passes springs open and turns green; on "every target" the
  //    last lock opens, confetti, Musk cheers.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tSo = w('L5', 'soared.'), tEv = w('L5', 'every'), tTa = w('L5', 'target.');
    const tEnd = tTa + 0.25;
    out.push({
      id: 'soared', from,
      sfx: [[0.02, 'whoosh', 0.5], [tSo, 'rise', 0.6], ...Array.from({ length: 12 }, (_, i) => [lerp(tSo + 0.1, tEnd, (i + 1) / 12), 'tick', 0.35]), [tEnd, 'cheer', 0.5], [tEnd, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        const p = ramp(t, tSo - 0.1, tEnd, ease.inOut), open = p * 12;
        let s = chanceryFree(t + 2);
        s += stairs({ open, flagP: 1, t });
        // the car climbs the stairs: along the step line, leaning up, a little bounce on each step
        const fi = p * 11.2, [x0, y0] = stepPos(Math.floor(fi)), [x1, y1] = stepPos(Math.min(11, Math.floor(fi) + 1)), fr = fi - Math.floor(fi);
        const cx = lerp(x0, x1, fr) + STEP.w / 2, cy = lerp(y0, y1, fr) - Math.sin(fr * Math.PI) * 14;
        const lean = -Math.atan2(-STEP.dy, STEP.dx) * 57 * 0.55 * ramp(t, tSo - 0.1, tSo + 0.2);
        // motion lines behind it
        if (p > 0 && p < 1) for (let i = 0; i < 3; i++) s += at({ x: cx, y: cy, r: lean }, line(-260 - i * 40, -70 + i * 26, -200 - i * 50, -70 + i * 26, { stroke: '#fbf8f0', sw: 8, op: 0.8 }) + line(-260 - i * 40, -70 + i * 26, -200 - i * 50, -70 + i * 26, { sw: 3, op: 0.5 }));
        s += at({ x: cx, y: cy, r: lean + Math.sin(t * 30) * 0.8 * (p > 0 && p < 1 ? 1 : 0) }, teslaCar({ w: 290, spin: p * 40 }));
        if (t > tEnd) s += at({ x: 840, y: 330 }, confettiBurst(t - tEnd, { n: 40, seed: 7, speed: 900 }));
        const cheer = t > tEnd - 0.1;
        s += at({ x: 150, y: 1560, s: 1.15 }, musk({ ...idle(t, 1), face: 0.5, lookX: 0.6, lookY: -0.5 - p * 0.4, mood: 'happy', mouth: 'grin', armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : 'point',
          bob: cheer ? -Math.abs(Math.sin((t - tEnd) * 9)) * 12 : 0 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 6. sued: outside the colonial courthouse. A shareholder in a plaid shirt walks in from the left with his nine little
  //    share certificates; on "nine" they fan out; on "sued" he lifts a thick lawsuit file and the door swings open.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tSh = w('L6', 'shareholder'), tNi = w('L6', 'nine'), tSu = w('L6', 'sued.');
    out.push({
      id: 'sued', from,
      sfx: [[0.02, 'whoosh', 0.4], [tSh, 'swish', 0.3], [tNi, 'pop', 0.6], [tNi + 0.1, 'sparkle', 0.4], [tSu, 'stamp', 0.7], [tSu + 0.2, 'whoosh', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = courthouse({ t, groundY: 1330, door: ramp(t, tSu, tSu + 0.6, ease.out) });
        const walk = ramp(t, 0, tNi - 0.1, ease.out), x = lerp(-120, 330, walk);
        const fan = ramp(t, tNi - 0.05, tNi + 0.3, ease.back), lifted = t > tSu - 0.1;
        s += at({ x, y: 1600, s: 1.35 }, person(holder, { ...idle(t, 6), face: 0.4, lookX: lifted ? 0.5 : 0.3, lookY: lifted ? -0.3 : 0.4, mood: lifted ? 'determined' : 'neutral',
          stride: walk < 1 ? Math.sin(t * 13) * 0.8 : 0, bob: walk < 1 ? -Math.abs(Math.sin(t * 13)) * 6 : 0,
          armL: [-130, -300], holdL: at({ y: -10 }, nineShares(fan, 0.9)),
          armR: lifted ? [150, -460] : 'down', holdR: lifted ? at({ x: 10, y: -60, s: pop(t, tSu - 0.1) }, lawsuit()) : '' }));
        if (t > tSu) s += at({ x: x + 210, y: 1600 - 680 }, impact(clamp((t - tSu) / 0.4), { r: 110 }));
        return zcam({ zoom, fx: 500, fy: 960, dx: shake(t, tSu, 6, 0.3) }, s);
      },
    });
  }

  // 7. sided: inside the Chancery court. The judge at her bench in the middle, the shareholder at a table on the left, Musk
  //    at one on the right. On "Judge" the camera settles on her; on "sided" she turns to the shareholder and nods; he
  //    pumps his arm, Musk frowns.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tJu = w('L7', 'Judge'), tSi = w('L7', 'sided'), tHi = w('L7', 'him.');
    out.push({
      id: 'sided', from,
      sfx: [[0.02, 'whoosh', 0.4], [tJu, 'pop', 0.3], [tSi, 'ding', 0.6], [tHi, 'cheer', 0.3]],
      render(t, ctx) {
        const zoom = lerp(1.0, 1.08, ramp(t, tJu - 0.3, tSi, ease.inOut));
        let s = chanceryRoom({ t, floorY: 1240, rail: 740, win: [880, 220], flag: 80 });
        const sid = t > tSi - 0.05, nod = sid ? Math.sin(clamp((t - tSi) / 0.5) * Math.PI * 2) * 0.6 : 0;
        s += at({ x: 540, y: 830, s: 1.1 }, judgeFig(t, { g: 0.15, face: sid ? -0.45 : 0, lookX: sid ? -0.8 : 0, lookY: 0.4, mood: sid ? 'determined' : 'neutral', talkK: t > tSi ? talk(t, 3) * 0.5 : 0,
          armL: sid ? 'point' : 'table', nod }));
        s += at({ x: 540, y: 760 }, judgeBench({ w: 600, h: 480 }));
        // the shareholder, left table
        s += at({ x: 220, y: 1470, s: 1.1 }, person(holder, { ...idle(t, 6), legs: false, face: 0.4, lookX: 0.5, lookY: -0.4, mood: sid ? 'happy' : 'worried', mouth: sid ? 'grin' : undefined,
          armL: 'table', armR: sid ? 'cheer' : 'table', bob: sid ? -Math.abs(Math.sin((t - tSi) * 8)) * 6 : 0 }));
        s += at({ x: 220, y: 1310 }, counselTable(380));
        // Musk, right table
        s += at({ x: 860, y: 1470, s: 1.1 }, musk({ ...idle(t, 1), legs: false, face: -0.4, lookX: sid ? -0.9 : -0.5, lookY: -0.4, mood: sid ? 'angry' : 'smug', mouth: sid ? 'frown' : undefined, armL: 'table', armR: 'table' }));
        s += at({ x: 860, y: 1310 }, counselTable(380));
        return zcam({ zoom, fx: 540, fy: lerp(900, 760, ramp(t, tJu - 0.3, tSi, ease.inOut)) }, s);
      },
    });
  }

  // 8. zeros: the judge studies the cheque through a magnifier; on "unfathomable" a paper streamer of zeros unrolls from
  //    its amount down past the bench and off the frame; her eyebrows climb.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tUn = w('L8', 'unfathomable'), tSu = w('L8', 'sum,');
    out.push({
      id: 'zeros', from,
      sfx: [[0.02, 'whoosh', 0.3], [tUn - 0.1, 'scribble', 0.4], [tUn, 'rise', 0.5], [tSu, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = chanceryRoom({ t: t + 6, floorY: 1300, rail: 760, win: [880, 220], flag: null });
        // judge leaning over the bench at the left with the magnifier
        const look = t > tUn - 0.2;
        s += at({ x: 270, y: 880, s: 1.25 }, person(judge, { ...idle(t, 4), legs: false, face: 0.5, lookX: 0.8, lookY: look ? 0.5 : 0.2, mood: look ? 'surprised' : 'neutral', wide: look,
          armL: 'table', armR: [190, -300], holdR: at({ x: 70, y: -20 }, magnifier(70)) }));
        s += at({ x: 270, y: 800 }, judgeBench({ w: 520, h: 500 }));
        // the cheque propped on the bench edge at the right
        s += at({ x: 700, y: 720, s: 0.62, r: 4 }, payCheque({}));
        // the streamer of zeros, unrolling from the amount box down the frame
        const u = ramp(t, tUn - 0.1, tSu + 0.6, ease.out), len = u * 1300;
        if (u > 0) {
          const x0 = 790, y0 = 650;
          s += at({ x: x0, y: y0 }, rect(-70, 0, 140, len, { fill: '#fffdf6', sw: 6 }));
          for (let i = 0; i * 92 + 60 < len; i++) s += text('0', x0, y0 + 100 + i * 92, { size: 84, font: 'marker', fill: '#2f6a32' });
          s += at({ x: x0, y: y0 + len }, ellipse(0, 0, 80, 34, { fill: '#efe6cc', sw: 6 }) + ellipse(0, 0, 30, 14, { fill: '#c9bb9c', sw: 4 }));
        }
        return zcam({ zoom, fx: 540, fy: lerp(860, 980, u) }, s);
      },
    });
  }

  // 9. cozy: the 2018 board crammed on one sofa around Musk. On "approved" one of them stamps a big green tick on the
  //    deal; on "too close" they squeeze in tight and hearts float up.
  {
    const from = n.word('L8', 'approved') - 0.15, w = W_(from);
    const tAp = w('L8', 'approved'), tCl = w('L8', 'close');
    out.push({
      id: 'cozy', from,
      sfx: [[0.02, 'whoosh', 0.4], [tAp + 0.1, 'stamp', 0.8], [tCl, 'swish', 0.5], [tCl + 0.15, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = boardroom({ t: t + 3, floorY: 1240 });
        const sq = ramp(t, tCl - 0.15, tCl + 0.3, ease.back);
        // the sofa
        s += at({ x: 540, y: 1330 }, rect(-470, -330, 940, 200, { r: 60, fill: '#2f4a6a', sw: 7 }));
        // the four board members leaning in on Musk in the middle
        const xs = [150, 330, 750, 930];
        xs.forEach((x, i) => {
          const side = x < 540 ? 1 : -1, xx = lerp(x, x + side * 70, sq);
          s += at({ x: xx, y: 1300, s: 1.0 }, person(board[i], { ...idle(t, 20 + i), legs: false, face: side * 0.6, lookX: side * 0.8, lookY: 0, mood: 'happy', mouth: sq > 0.5 ? 'grin' : 'smile',
            lean: side * sq * 12, armL: side > 0 ? 'down' : [-150 - sq * 40, -300], armR: side > 0 ? [150 + sq * 40, -300] : 'down', blush: sq }));
        });
        s += at({ x: 540, y: 1310, s: 1.05 }, musk({ ...idle(t, 1), legs: false, face: 0, lookX: 0, lookY: 0.1, mood: 'smug', mouth: 'smile', armL: 'down', armR: 'down', blush: sq * 0.5 }));
        s += at({ x: 540, y: 1330 }, rect(-500, -130, 1000, 150, { r: 40, fill: '#3a5a7e', sw: 7 }) + rect(-540, -240, 90, 260, { r: 40, fill: '#3a5a7e', sw: 7 }) + rect(450, -240, 90, 260, { r: 40, fill: '#3a5a7e', sw: 7 }));
        // the deal paper and the tick stamp, on the coffee table in front
        s += at({ x: 540, y: 1520 }, rect(-260, 0, 520, 30, { r: 8, fill: '#e6e6e2', sw: 6 }));
        s += at({ x: 540, y: 1470, r: -3 }, rect(-120, -60, 240, 120, { r: 6, fill: '#fbf8f0', sw: 6 }) + at({ x: -70, y: -10 }, teslaT(60)));
        if (t > tAp + 0.1) s += at({ x: 590, y: 1460, s: pop(t, tAp + 0.1) }, path('M-50,-4 L-14,34 L56,-48', { stroke: '#3f9a3a', sw: 22 }));
        if (sq > 0) for (let i = 0; i < 5; i++) { const q = clamp((t - tCl - i * 0.12) / 1.4); if (q > 0) s += at({ x: 380 + i * 80 + Math.sin(q * 6 + i) * 20, y: 760 - q * 300, s: pop(t, tCl + i * 0.12) * (1 - q * 0.3), op: 1 - q * 0.6 }, heart(40)); }
        return zcam({ zoom, fx: 540, fy: 1000 }, s);
      },
    });
  }

  // 10. cancel: back at the poster, close on the cheque. The gavel slams on "cancelled", the cheque splits and the
  //     halves drop; Musk's arms fall.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tCa = w('L9', 'cancelled.') + 0.08;
    out.push({
      id: 'cancel', from,
      sfx: [[0.02, 'whoosh', 0.3], [tCa - 0.25, 'whoosh', 0.5], [tCa, 'stamp', 1.0], [tCa + 0.04, 'swish', 0.8], [tCa + 0.5, 'thud', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.22, 1.3, ease.linear);
        const g = gavelAt(t, tCa, { up: 0.3, hold: 0.6, back: 0.4 });
        const torn = t >= tCa, ap = ramp(t, tCa, tCa + 0.35, ease.out);
        const s = poster({ t: t + 8, g, pieces: torn ? 2 : 1, apart: ap, fall: ramp(t, tCa + 0.15, tCa + 0.9, ease.in) * 1.3, hit: torn ? clamp((t - tCa) / 0.35) : 0,
          muskMood: torn ? 'sad' : 'worried', muskMouth: torn ? 'gasp' : 'wavy', reach: torn ? 0.2 : 0.8, sweat: 1, judgeMood: 'determined' });
        return zcam({ zoom, fx: 520, fy: 900, dx: shake(t, tCa, 10, 0.4) }, s);
      },
    });
  }

  return out;
}

// counsel table seen from the front. Origin = centre of the top edge.
export function counselTable(w = 380, h = 240) {
  return rect(-w / 2, 0, w, 30, { r: 6, fill: DC.cherryLite, sw: 7 }) + rect(-w / 2 + 20, 30, w - 40, h, { fill: DC.cherry, sw: 7 }) + rect(-w / 2 + 50, 70, w - 100, h - 80, { r: 4, fill: DC.cherryLite, sw: 4 });
}
// A plain backdrop for the steps shots: a cream wall with a faint grid and a floor. Origin = frame top-left.
function chanceryFree(t) {
  let s = rect(-300, -300, W + 600, H + 600, { fill: '#f3ead6', stroke: 'none' });
  for (let i = 0; i < 14; i++) s += line(-200 + i * 110, -300, -200 + i * 110, 1300, { stroke: 'rgba(140,120,90,0.12)', sw: 4 });
  for (let i = 0; i < 16; i++) s += line(-300, -200 + i * 110, W + 300, -200 + i * 110, { stroke: 'rgba(140,120,90,0.12)', sw: 4 });
  s += at({ x: 160, y: 380 }, teslaBadge(64));
  s += rect(-300, 1300, W + 600, H, { fill: '#9c8f7c', stroke: 'none' }) + line(-300, 1300, W + 300, 1300);
  return s;
}
const summit = (dx, dy) => { const [x, y] = stepPos(11); return { x: x + STEP.w / 2 + dx, y: y + dy }; };
