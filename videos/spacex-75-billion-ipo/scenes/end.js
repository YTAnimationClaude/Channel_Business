// Shots for L8-L12: ever, aramco, dayone, worth, trillionaire, fell.
// The record (a SpaceX cup bumps Aramco's off the top step), the old record measured against the new one on a
// height-chart wall, day one at the Nasdaq MarketSite, the Falcon 9 lifting off into a shower of gold coins, Musk
// crowned on a mountain of cash that turns to paper share certificates, and the fall two weeks later.
import { W, H, C, INK, clipRect, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, blink } from '../../../engine/character.js';
import { moneyBag } from '../../../engine/props/money.js';
import { sparkle, labelTag, confettiBurst, confettiRain } from '../../../engine/props/stagecraft.js';
import { padSet, padDeck, launchMount } from '../props/sets.js';
import { falcon9 } from '../props/rocket.js';
import { zcam } from '../props/camera.js';
import { spacexLogo, aramcoLogo } from '../props/logos.js';
import {
  onHead, recordHall, aimedLamp, podium3, POD, trophy, heightWall, oilBarrel, derrick, cashTower, recordTape, gulfExec,
  marketSite, tradeDesk, priceChart, chartHead, MS, tossedSheet, coinShower, summitSky, shareCert, flipMountain, flipMountainY,
  crown, logoFlag, crossCalendar, stockBoard,
} from '../props/end_props.js';
import { musk, investors, banker } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. ever: the hall of records. Aramco's cup holds the top step under sweeping spotlights; on "ever" it is
  //    bumped off to step two as the big SpaceX cup rises onto step one, the lamps lock on, the arch glows.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tE = w('L8', 'ever');
    const floorY = 1180, PX = 470, { w: pw, h1, h2, h3 } = POD;
    out.push({
      id: 'ever', from,
      sfx: [[0.06, 'swish', 0.35], [tE - 0.4, 'rise', 0.45], [tE - 0.04, 'pop', 0.45], [tE + 0.05, 'ding', 0.6], [tE + 0.18, 'sparkle', 0.6], [tE + 0.3, 'thud', 0.35], [tE + 0.35, 'cheer', 0.4]],
      render(t, ctx) {
        const glow = ramp(t, tE, tE + 0.45, ease.out);
        let s = recordHall({ t, floorY, ax: PX, glow });
        // the SpaceX cup rises from behind step one (drawn before the podium)
        const rise = ramp(t, tE, tE + 0.42, ease.back);
        const sy = lerp(floorY + 60, floorY - h1, rise);
        if (t > tE - 0.02) { const [cd, cid] = clipRect(-300, -300, 1700, floorY - 2 + 300); s += cd + at({ clip: cid }, at({ x: PX, y: sy }, trophy({ h: 380, logo: 'spacex', metal: 'gold', shine: popInOut(t, tE + 0.5, tE + 1.1) }))); }
        s += at({ x: PX, y: floorY }, podium3());
        // step three: an old bronze cup (no name)
        s += at({ x: PX + pw, y: floorY - h3 }, trophy({ h: 170, logo: '', metal: 'bronze' }));
        // Aramco's cup: on top until "ever", then hops down to step two and lands with a squash
        const hop = ramp(t, tE - 0.06, tE + 0.3, ease.linear);
        const hx = lerp(PX, PX - pw, hop), hy = lerp(floorY - h1, floorY - h2, hop) - Math.sin(hop * Math.PI) * 130;
        const land = t > tE + 0.3 ? 1 - 0.12 * Math.max(0, Math.sin((t - tE - 0.3) * 18)) * Math.exp(-(t - tE - 0.3) * 6) : 1;
        s += at({ x: hx, y: hy, r: -Math.sin(hop * Math.PI) * 28, sy: land, sx: 2 - land }, trophy({ h: 236, logo: 'aramco', metal: 'gold' }));
        // sparkles round the new record
        if (t > tE + 0.2) for (let i = 0; i < 7; i++) {
          const a = i * 0.9 + 0.4, r = 230 + 40 * rnd(i * 3);
          const k = pop(t, tE + 0.2 + i * 0.05) * (0.6 + 0.4 * Math.abs(Math.sin(t * 4 + i * 1.7)));
          s += at({ x: PX + Math.cos(a) * r * 0.9, y: 690 + Math.sin(a) * r * 0.75, s: k, r: t * 60 + i * 20 }, sparkle(16 + 10 * rnd(i)));
        }
        // the presenter on the right: points at the top step, then cheers
        const cheer = t > tE + 0.1;
        s += at({ x: 872, y: 1236, s: 0.96 }, person(banker, { ...idle(t, 3), face: -0.45, lookX: -0.7, lookY: cheer ? -0.5 : -0.2,
          mood: cheer ? 'happy' : 'smug', mouth: cheer ? 'grin' : 'smile', eyes: cheer && t < tE + 0.6 ? undefined : undefined,
          armL: cheer ? [-120, -452 + Math.sin(t * 9) * 14] : [-178, -330 + Math.sin(t * 2.5) * 8], armR: cheer ? [112, -452 + Math.cos(t * 9) * 14] : 'hip', bob: cheer ? -Math.abs(Math.sin(t * 9)) * 8 : 0 }));
        // lamps sweep the hall, then lock on to the new cup
        const lock = ramp(t, tE - 0.1, tE + 0.25, ease.out);
        [200, 470, 740].forEach((lx, i) => {
          const sx = PX + Math.sin(t * 2.4 + i * 2.1) * 260, sy2 = 880 + Math.cos(t * 1.9 + i) * 80;
          s += aimedLamp(lx, lerp(sx, PX, lock), lerp(sy2, floorY - h1 - 170, lock), { on: 1 - 0.55 * lock });
        });
        if (t > tE + 0.25) s += confettiRain(t - tE, { n: 16, h: 1100, seed: 4, speed: 320, size: 0.9 });
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear), fx: PX, fy: 820 }, s);
      },
    });
  }

  // 2. aramco: the measuring wall. Close on Aramco's tower and its executive: the tower rises on "Aramco's",
  //    the red record tape is pinned at its top on "record", its tag says $29B on "$29". On "billion" the SpaceX
  //    tower (a Falcon 9 on top, engines lit) shoots up through the tape to 75/29 of its height, the camera pulls
  //    back, and the executive gapes up.
  {
    const from = n.word('L8', 'Saudi') - 0.15, w = W_(from);
    const tAr = w('L8', 'Aramco'), tRec = w('L8', 'record'), t29 = w('L8', '$29'), tBil = w('L8', 'billion');
    const floorY = 1180, base = 1146, unit = 10.5;            // px per $1 billion; the wall's lines are every $10B
    const AX = 430, SX = 810, cashA = 29 * unit, cashS = 75 * unit;
    const growA = t => cashA * ramp(t, tAr - 0.05, tAr + 0.55, ease.back);
    const sRamp = t => ramp(t, tBil - 0.08, tBil + 0.5, ease.out);
    const growS = t => cashS * sRamp(t);
    let tCross = tBil;                                          // when the SpaceX tower passes the record tape
    for (let x = tBil - 0.1; x < tBil + 0.6; x += 0.005) if (growS(x) >= cashA) { tCross = x; break; }
    const rocketTop = (t) => at({ y: -6, s: 0.13 }, falcon9({ flame: t > tBil - 0.08 && t < tBil + 0.62 ? 1 : 0, t }));
    out.push({
      id: 'aramco', from,
      sfx: [[tAr - 0.05, 'rise', 0.45], [tAr + 0.5, 'thud', 0.45], [tRec - 0.25, 'swish', 0.4], [t29, 'cash', 0.55], [tBil - 0.1, 'whoosh', 0.6], [tCross, 'pop', 0.5], [tBil + 0.5, 'thud', 0.5], [tBil + 0.62, 'ding', 0.5]],
      render(t, ctx) {
        let s = heightWall({ floorY, unit: unit * 10, base });
        // Aramco: barrel and a little derrick on top, its logo on a plaque, the $29B tag
        const ca = growA(t);
        s += at({ x: AX, y: floorY }, cashTower({ cash: ca, w: 230, seed: 2, plateY: 130, plate: aramcoLogo(27), top: at({ x: -42 }, oilBarrel({ w: 92, h: 112 })) + at({ x: 56 }, derrick({ h: 150, w: 84 })) }));
        // SpaceX: grows from its pallet with the Falcon 9 riding the top
        const cs = growS(t), shk = t > tBil + 0.48 ? shake(t, tBil + 0.48, 6, 0.35) : 0;
        s += at({ x: SX + shk, y: floorY }, cashTower({ cash: cs, w: 230, seed: 5, plateY: 130, plate: spacexLogo(23), top: cs > 4 ? rocketTop(t) : '' }));
        // the record tape from Aramco's top corner to the right-hand column
        const tapeY = base - cashA;
        s += recordTape(AX + 116, 990, tapeY, { p: ramp(t, tRec - 0.3, tRec + 0.15, ease.out), snap: ramp(t, tCross, tCross + 0.45, ease.out), bx: SX });
        if (t > tCross && t < tCross + 0.35) s += at({ x: SX, y: tapeY, s: pop(t, tCross, 0.15) * (1 - ramp(t, tCross + 0.15, tCross + 0.35)) }, sparkle(60, { fill: '#fff3c4' }));
        // tags (the key amounts, once each)
        const k29 = pop(t, t29);
        if (k29 > 0) s += at({ x: AX, y: base - cashA + 50, s: k29 }, labelTag('$29B', { size: 52, fill: '#fbf8f0', color: INK, rot: -4 }));
        const k75 = pop(t, tBil + 0.55);
        if (k75 > 0) s += at({ x: SX, y: base - cashS + 52, s: k75 }, labelTag('$75B', { size: 52, fill: C.yellow, color: INK, rot: 4 }));
        // the executive beside his tower: proud, then gaping up at the new one
        const up = t > tBil + 0.12;
        const ep = { ...idle(t, 5), tilt: 0, bob: 0, face: up ? 0.55 : (t < tAr + 0.6 ? 0.45 : 0.15), lookX: up ? 0.8 : 0.5, lookY: up ? -1 : -0.35,
          mood: up ? 'surprised' : 'smug', mouth: up ? 'gasp' : 'smile', wide: up,
          armL: up ? [-130, -300] : 'hip', armR: up ? [140, -310] : (t > tAr + 0.3 ? [170, -330 + Math.sin(t * 2) * 6] : 'down') };
        s += at({ x: 236, y: 1188, s: 0.85 }, gulfExec(ep));
        const zoom = keys(t, [[0, 1.34], [tBil - 0.05, 1.4], [tBil + 0.65, 1.0], [ctx.dur, 0.985]]);
        return zcam({ zoom, fx: 250, fy: 1180 }, s);
      },
    });
  }

  // 3. dayone: the Nasdaq MarketSite. Traders watch the big SPCX screen with their backs to us while the line
  //    sits on the $135 price; on "jumped" it leaps to the open and climbs, they spin round cheering and throw
  //    their papers; on "19" a green +19% pops; confetti.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tSt = w('L9', 'stock'), tJ = w('L9', 'jumped'), t19 = w('L9', '19');
    const vals = [135, 135, 135, 135, 135, 135, 150, 153, 158, 155, 159, 163, 160, 164, 161];
    const N = vals.length - 1;
    const prog = t => keys(t, [[0, 0.6 / N], [tSt + 0.1, 5 / N], [tJ - 0.02, 5 / N], [tJ + 0.12, 6 / N, ease.out], [tJ + 1.05, 1, ease.out]]);
    const TR = [[175, 0], [415, 1], [665, 3], [900, 4]];
    out.push({
      id: 'dayone', from,
      sfx: [[0.05, 'tick', 0.3], [tSt, 'tick', 0.35], [tJ - 0.05, 'whoosh', 0.55], [tJ + 0.05, 'cheer', 0.6], [tJ + 0.1, 'swish', 0.4], [t19, 'ding', 0.65], [t19 + 0.05, 'pop', 0.4]],
      render(t, ctx) {
        const p = prog(t);
        let s = marketSite({ t });
        let scr = priceChart(vals, { p, lo: 125, hi: 172 });
        const kp = pop(t, t19, 0.3);
        if (kp > 0) scr += at({ x: 180, y: 58, s: kp, r: -6 }, text('+19%', 0, 34, { size: 112, font: 'marker', fill: '#5fd35a', outline: INK, ow: 14 }));
        s += at({ x: MS.cx, y: MS.cy }, scr);
        // traders: backs to us until the jump, then a quick spin to face us, cheering
        const spin = ramp(t, tJ, tJ + 0.2, ease.linear), sx = Math.max(0.05, Math.abs(Math.cos(spin * Math.PI)));
        TR.forEach(([x, i], j) => {
          const front = spin > 0.5, c = investors[i];
          const seed = j * 1.7, b = front ? -Math.abs(Math.sin(t * 10 + seed)) * 12 : 0;
          const pose = front
            ? { ...idle(t, j), face: [0.3, 0.1, -0.1, -0.3][j], lookY: -0.3, mood: 'happy', mouth: j % 2 ? 'grin' : 'o', eyes: j === 2 ? 'happy' : undefined, bob: b,
                armL: [-118, -440 + Math.sin(t * 11 + seed) * 18], armR: j === 1 ? [150, -400] : [114, -446 + Math.cos(t * 11 + seed) * 18], legs: false }
            : { ...idle(t, j), view: 'back', lean: Math.sin(t * 1.5 + j) * 2, armL: j % 2 ? 'chin' : 'down', armR: 'down', legs: false };
          s += at({ x, y: 1360 + b * 0.3, s: 1.0, sx }, person(c, pose));
        });
        // thrown papers flying up from the desk
        if (t > tJ + 0.12) for (let i = 0; i < 10; i++) {
          const tt = t - tJ - 0.12 - (i % 4) * 0.05;
          if (tt <= 0) continue;
          const x0 = TR[i % 4][0], vx = (rnd(i * 3.1) - 0.5) * 500, vy = 1100 + 300 * rnd(i * 5.3);
          const y = 1060 - vy * tt + 1300 * tt * tt;
          s += at({ x: x0 + vx * tt, y }, tossedSheet(rnd(i) * 360 + tt * 300 * (i % 2 ? 1 : -1), Math.cos(tt * 9 + i)));
        }
        s += tradeDesk({ t });
        if (t > tJ) s += at({ x: 40, y: 1180 }, confettiBurst(t - tJ, { n: 26, seed: 3, up: -Math.PI * 0.38, spread: 0.6, speed: 1500 })) + at({ x: 1040, y: 1180 }, confettiBurst(t - tJ, { n: 26, seed: 7, up: -Math.PI * 0.62, spread: 0.6, speed: 1500 }));
        const shk = shake(t, tJ + 0.05, 7, 0.35);
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fx: 540, fy: 720, dy: shk }, s);
      },
    });
  }

  // 4. worth: the Falcon 9 finally lifts off from the pad (flame only), leans into a curved climb and leaves the
  //    top of the frame on "$2" with a flash; on "trillion" gold coins pour down over the pad and the investors
  //    watching from the deck hold up their bags.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tSu = w('L10', 'suddenly'), t2 = w('L10', '$2'), tTr = w('L10', 'trillion');
    const padX = 440, padY = 1000, RS = 0.5, ex = padY - 150 * RS - 4, tLift = w('L10', 'SpaceX') + 0.2;
    const rk = t => { const lt = Math.max(0, t - tLift); return { x: padX - 70 * lt * lt, y: ex - (40 * lt + 560 * lt * lt), r: -9 * ramp(t, tLift + 0.2, tLift + 1.4, ease.inOut) }; };
    out.push({
      id: 'worth', from,
      sfx: [[0.0, 'rise', 0.55], [tLift, 'boom', 0.4], [tSu, 'whoosh', 0.55], [t2, 'sparkle', 0.45], [tTr, 'cash', 0.65], [tTr + 0.08, 'sparkle', 0.5], [tTr + 0.2, 'cheer', 0.5], [tTr + 0.45, 'cash', 0.45]],
      render(t, ctx) {
        let s = padSet({ t, padX, padY, towerX: 735 });
        const fk = ramp(t, 0, tLift, ease.out), r = rk(t);
        const jit = t > tLift * 0.5 ? Math.sin(t * 53) * 2.5 : 0;
        // the deck glows under the engines while they burn close to it (light, not smoke)
        const near = clamp(1 - (ex - r.y) / 260) * fk;
        if (near > 0) s += ellipse(padX, padY - 8, 230, 46, { fill: '#ffcf6a', stroke: 'none', op: 0.45 * near });
        s += at({ x: r.x + jit, y: r.y, r: r.r, s: RS }, falcon9({ flame: fk * (1 + 0.15 * ramp(t, tLift, tSu)), t }));
        s += padDeck({ floorY: padY });
        s += at({ x: padX, y: padY }, launchMount({ w: 260 }));
        if (near > 0) s += ellipse(padX, padY + 14, 170, 22, { fill: '#ffe39a', stroke: 'none', op: 0.5 * near });
        // the flash where it leaves the frame
        const kf = popInOut(t, t2 - 0.04, t2 + 0.4, 0.12);
        if (kf > 0) s += at({ x: rk(t2).x, y: 150, s: kf, r: t * 90 }, sparkle(110, { fill: '#fff3c4', sw: 6 })) + at({ x: rk(t2).x, y: 150, s: kf * 0.5, r: -t * 60 }, sparkle(110, { fill: C.yellow, sw: 5 }));
        // sparkles all over the sky once the money comes
        if (t > tTr) for (let i = 0; i < 9; i++) {
          const k = pop(t, tTr + i * 0.06) * Math.abs(Math.sin(t * 3 + i * 1.3));
          s += at({ x: 90 + rnd(i * 7.1) * 900, y: 320 + rnd(i * 3.7) * 600, s: k, r: t * 50 + i * 30 }, sparkle(22 + 14 * rnd(i)));
        }
        // the watchers on the deck: looking up, then cheering and catching coins
        const rich = t > tTr + 0.1, lift = t > tLift + 0.1;
        const watch = [[165, 1456, 1.0, 0, 0.55], [745, 1400, 0.86, 1, -0.5], [915, 1462, 1.0, 3, -0.6]];
        watch.forEach(([x, y, k, i, face], j) => {
          const lk = (r.x - x) / 600;
          const bagUp = rich && j !== 1;
          s += at({ x, y, s: k }, person(investors[i], { ...idle(t, j + 4), face, lookX: rich ? face * 0.4 : clamp(lk, -1, 1), lookY: rich ? -0.5 : -1,
            mood: rich ? 'happy' : (lift ? 'surprised' : 'neutral'), mouth: rich ? 'grin' : (lift ? 'o' : 'flat'), wide: lift && !rich,
            bob: rich ? -Math.abs(Math.sin(t * 9 + j)) * 10 : 0,
            armL: bagUp ? [-56, -505] : (rich ? [-118, -450 + Math.sin(t * 10 + j) * 16] : 'down'), armR: bagUp ? [62, -505] : (rich ? [114, -450 + Math.cos(t * 10 + j) * 16] : (lift ? 'chin' : 'down')),
            holdL: bagUp ? at({ x: 59, y: 36, r: Math.sin(t * 9 + j) * 4 }, moneyBag({ size: 0.74 })) : '' }));
        });
        s += coinShower(t - tTr, { n: 36, seed: 4, speed: 950 });
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear), fx: 540, fy: 900, dy: shake(t, tLift, 6, 0.5) }, s);
      },
    });
  }

  // 5. trillionaire: Musk on the summit of a mountain of cash. On "Musk" he plants a SpaceX flag; on
  //    "trillionaire" a crown drops onto his head, gold rays and sparkles, he cheers; on "paper" the cash flips
  //    into share certificates in a wave rolling down from his feet, and he looks down, less sure.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tM = w('L11', 'Musk'), tT = w('L11', 'trillionaire'), tP = w('L11', 'paper');
    const MX = 540, MO = 1720, MH = 820, MW = 2100, MS_ = 0.95;
    out.push({
      id: 'trillionaire', from,
      sfx: [[tM + 0.05, 'thud', 0.45], [tT - 0.1, 'swish', 0.4], [tT + 0.08, 'ding', 0.6], [tT + 0.12, 'sparkle', 0.6], [tT + 0.2, 'cheer', 0.35], [tP, 'swish', 0.55], [tP + 0.25, 'swish', 0.45], [tP + 0.15, 'scribble', 0.3]],
      render(t, ctx) {
        const gold = ramp(t, tT, tT + 0.4, ease.out) * (1 - 0.6 * ramp(t, tP + 0.2, tP + 0.7));
        let s = summitSky({ t, gold, rx: MX, ry: 600, grey: 0.35 * ramp(t, tP + 0.1, tP + 0.7) });
        const flip = 1900 * ramp(t, tP - 0.02, tP + 0.7, ease.linear);
        s += at({ x: MX, y: MO }, flipMountain({ w: MW, h: MH, seed: 6, t, xmin: -640, xmax: 640, flip }));
        // the flag planted beside him
        const fx = 175, fy = MO + flipMountainY(fx, { w: MW, h: MH });
        const kf = pop(t, tM, 0.28);
        if (kf > 0) s += at({ x: MX + fx, y: fy, sy: kf }, logoFlag({ t, pole: 330, w: 250, h: 145 }));
        // Musk
        const feet = MO + flipMountainY(0, { w: MW, h: MH });
        const crowned = t > tT, doubt = t > tP + 0.15;
        const b = crowned && !doubt ? -Math.abs(Math.sin(t * 8)) * 10 : 0;
        const mp = { ...idle(t, 1), face: doubt ? 0.1 : (crowned ? 0 : -0.25), lookX: doubt ? 0.2 : (crowned ? 0 : -0.5), lookY: doubt ? 0.9 : -0.2,
          mood: doubt ? 'worried' : (crowned ? 'happy' : 'smug'), mouth: doubt ? 'wavy' : (crowned ? 'grin' : 'smirk'), sweat: doubt ? (t - tP) * 2 : 0, bob: b,
          armL: doubt ? [-60, -200] : (crowned ? [-116, -452 + Math.sin(t * 8) * 14] : [-150, -300]),
          armR: doubt ? [70, -190] : (crowned ? [112, -452 + Math.cos(t * 8) * 14] : (t > tM ? [170, -260] : 'hip')) };
        const drop = t < tT ? 0 : -260 * (1 - ramp(t, tT, tT + 0.3, ease.bounce));
        const cr = t > tT ? onHead(mp, at({ y: -90 + drop, r: doubt ? 8 * Math.sin((t - tP) * 6) : 0 }, crown({ glow: gold }))) : '';
        s += at({ x: MX, y: feet, s: MS_ }, person(musk, mp) + cr);
        // sparkles round the crown
        if (crowned) for (let i = 0; i < 6; i++) {
          const a = i * 1.05, k = pop(t, tT + 0.25 + i * 0.05) * (0.5 + 0.5 * Math.abs(Math.sin(t * 4 + i))) * (1 - 0.7 * ramp(t, tP, tP + 0.5));
          s += at({ x: MX + Math.cos(a) * 190, y: 520 + Math.sin(a) * 130, s: k, r: t * 70 + i * 30 }, sparkle(18 + 8 * rnd(i)));
        }
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), fx: MX, fy: 700 }, s);
      },
    });
  }

  // 6. fell: the paper mountain under a grey sky, a stock billboard behind, a calendar crossing off the days.
  //    On "fell" the line drops sharply red, the mountain slumps and Musk slides down a step; on "wasn't" his
  //    crown topples off and rolls down the slope, the last sparkle goes out, and he shrugs.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tWk = w('L12', 'weeks'), tF = w('L12', 'fell'), tN = w('L12', "wasn't"), tCal = w('L12', 'stock') - 0.4;
    const MX = 540, MO = 1800, MH = 760, MW = 2200, MS_ = 0.82;
    const vals = [135, 152, 161, 172, 186, 199, 211, 203, 206, 198, 166];
    const NV = vals.length - 1, BW = 600, BH = 300, lo = 128, hi = 216;
    const slump = t => keys(t, [[tF, 1], [tF + 0.12, 0.76, ease.in], [tF + 0.3, 0.84, ease.out], [tF + 0.46, 0.8]]);
    const slide = t => -120 * ramp(t, tF + 0.08, tF + 0.6, ease.inOut);
    out.push({
      id: 'fell', from,
      sfx: [[0.15, 'tick', 0.3], [tCal * 0.33, 'tick', 0.3], [tCal * 0.66, 'tick', 0.3], [tCal, 'tick', 0.3], [tF - 0.05, 'whoosh', 0.5], [tF + 0.12, 'thud', 0.55], [tF + 0.25, 'swish', 0.4], [tN, 'fizzle', 0.45], [tN + 0.4, 'thud', 0.3]],
      render(t, ctx) {
        let s = summitSky({ t, grey: 0.45 + 0.35 * ramp(t, tF, tF + 0.5) });
        // the billboard: SPCX climbed for days; on "fell" the last leg drops in red
        const drop = ramp(t, tF - 0.03, tF + 0.14, ease.in);
        let scr = priceChart(vals, { w: BW, h: BH, p: (NV - 1) / NV, lo, hi, base: 0, title: 'SPCX', glow: 1 });
        if (drop > 0) {
          const [ax, ay] = chartHead(vals, (NV - 1) / NV, { w: BW, h: BH, lo, hi }), [bx, by] = chartHead(vals, 1, { w: BW, h: BH, lo, hi });
          const qx = lerp(ax, bx, drop), qy = lerp(ay, by, drop);
          scr += line(ax, ay, qx, qy, { stroke: '#ff5a4f', sw: 22, op: 0.2 }) + line(ax, ay, qx, qy, { stroke: '#ff5a4f', sw: 11 }) + circle(qx, qy, 20, { fill: '#ff5a4f', stroke: 'none', op: 0.3 }) + circle(qx, qy, 9, { fill: '#fff', stroke: 'none' });
          const ka = pop(t, tF + 0.12, 0.25);
          if (ka > 0) scr += at({ x: bx - 70, y: by + 66, s: ka }, path('M-22,-60 H22 V0 H48 L0,58 L-48,0 H-22 Z', { fill: '#ff5a4f', sw: 7 }));
        }
        const flash = t > tF ? Math.max(0, Math.sin((t - tF) * 14)) * (1 - ramp(t, tF, tF + 0.9)) : 0;
        s += at({ x: 612, y: 530 }, stockBoard({ w: BW, h: BH, content: scr, legs: 700, flash }));
        // the calendar on its post, crossing off the days
        s += rect(166, 640, 20, 700, { fill: C.grey5, sw: 6 });
        s += at({ x: 176, y: 530, r: -3 + shake(t, tF + 0.1, 3, 0.4) }, crossCalendar({ w: 196, h: 236, days: keys(t, [[0.05, 0], [tCal, 11, ease.linear]]) }));
        // the paper mountain, slumping on "fell"
        const sy = slump(t);
        s += at({ x: MX, y: MO, sy }, flipMountain({ w: MW, h: MH, seed: 6, t, xmin: -700, xmax: 700, flip: 9000 }));
        // certificates sliding off the top when it slumps
        if (t > tF + 0.05) for (let i = 0; i < 8; i++) {
          const tt = t - tF - 0.05 - i * 0.03, dir = i % 2 ? 1 : -1;
          if (tt <= 0) continue;
          const x = MX + dir * (60 + 420 * tt + 60 * rnd(i)), y = MO - MH * sy + 40 + 260 * tt * tt * 3 + 120 * tt;
          s += at({ x, y, r: dir * (20 + 300 * tt) }, shareCert({ w: 120, h: 80 }));
        }
        // Musk, sliding down a step on "fell", then shrugging on "wasn't"
        const dx = slide(t), feet = MO + flipMountainY(dx, { w: MW, h: MH }) * sy;
        const sliding = t > tF && t < tF + 0.65, shrug = t > tN + 0.12;
        const mp = { ...idle(t, 2), tilt: 0, bob: 0, face: shrug ? 0 : (t > tF ? 0.2 : -0.55), lookX: shrug ? 0 : (t > tF ? 0.3 : -0.9), lookY: shrug ? 0 : (t > tF ? -0.6 : -0.2),
          mood: shrug ? 'neutral' : 'worried', mouth: shrug ? 'smirk' : (sliding ? 'gasp' : 'wavy'), wide: sliding, sweat: shrug ? 0 : t * 2,
          lean: sliding ? -10 * Math.sin(ramp(t, tF, tF + 0.65) * Math.PI) : 0,
          armL: shrug ? 'shrug' : (sliding ? [-170, -360] : [-60, -200]), armR: shrug ? 'shrug' : (sliding ? [170, -340] : [70, -190]),
          brow: shrug ? -6 : undefined };
        const off = t > tN;
        let crownSvg = '';
        if (!off) crownSvg = onHead(mp, at({ y: -90, r: t > tF ? 10 * Math.sin((t - tF) * 9) * (1 - ramp(t, tF, tN)) : 0 }, crown({ glow: 0 })));
        s += at({ x: MX + dx, y: feet, s: MS_ }, person(musk, mp) + crownSvg);
        // the crown falls off and bounces down the right-hand slope
        if (off) {
          const tt = t - tN, cx0 = MX + dx + 10, cy0 = feet - (372 + 92) * MS_;
          let cx = cx0 + 300 * tt, cy = cy0 - 220 * tt + 1400 * tt * tt;
          const surf = MO + flipMountainY(cx - MX, { w: MW, h: MH }) * sy - 8;
          if (cy > surf) cy = surf - Math.abs(Math.sin(tt * 14)) * 30 * Math.exp(-tt * 3);
          s += at({ x: cx, y: cy, s: MS_, r: 30 + 520 * tt }, at({ y: 44 }, crown({ glow: 0 })));
        }
        // the last sparkle over him goes out on "wasn't"
        const kz = 1 - ramp(t, tN, tN + 0.3, ease.in);
        if (kz > 0) s += at({ x: MX + dx + 150, y: feet - 470 * MS_, s: kz * (0.7 + 0.3 * Math.abs(Math.sin(t * 5))), r: t * 60 }, sparkle(26));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fx: 540, fy: 820, dy: shake(t, tF + 0.12, 8, 0.4) }, s);
      },
    });
  }

  return out;
}
