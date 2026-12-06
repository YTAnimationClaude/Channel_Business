// Shots for L1-L6: hook (poster), rules2023, weaker, billions, licence, charge.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, textBlock, rect, circle, ellipse, line, path, poly, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, nameplate, deskLamp, deskPhone, execChair, plant, wallClock } from '../../../engine/props/office.js';
import { labelTag, wallCalendar, sparkle } from '../../../engine/props/stagecraft.js';
import { moneyBag, bill } from '../../../engine/props/money.js';
import { workbench } from '../../../engine/props/tech.js';
import { checkpoint, CP } from './shared.js';
import { washingtonOffice, labSet, warehouseSet } from '../props/rooms.js';
import { h20, crate, officialLetter, speedDial, conveyor } from '../props/sets.js';
import { zcam, tag, dateTag, bigWord, sweatDrops, dust, speedLines } from '../props/ui.js';
import { jensen, engineer, usOfficial } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. Jensen proudly holds the gift-wrapped H20 at the export checkpoint; on "Trump's rules"
  //    a red sign pops, on "blocked" the boom slams down.
  {
    const from = 0, w = W_(from);
    const tSp = w('L1', 'special'), tTr = w('L1', "Trump's"), tBl = w('L1', 'blocked');
    out.push({
      id: 'hook', from,
      sfx: [[tSp, 'sparkle', 0.5], [w('L1', 'China'), 'swish', 0.5], [tTr, 'pop', 0.8], [tBl, 'whoosh', 0.7], [tBl + 0.2, 'thud'], [tBl + 0.3, 'stamp', 0.8]],
      render(t, ctx) {
        const down = ramp(t, tBl, tBl + 0.22, ease.in) - 0.06 * Math.sin(clamp((t - tBl - 0.22) / 0.3) * Math.PI);
        const after = t > tBl + 0.2;
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const tCn = w('L1', 'China');
        const bowS = 1 + 0.35 * Math.sin(clamp((t - tSp) / 0.35) * Math.PI), tagWig = t > tCn && t < tCn + 0.6 ? Math.sin((t - tCn) * 30) * 8 * (1 - (t - tCn) / 0.6) : 0;
        const signBob = t > tCn && t < tCn + 0.5 ? Math.sin((t - tCn) / 0.5 * Math.PI) * 30 : 0;
        let s = checkpoint({ clock: t, down, bowS, tagWig, signBob, mood: after ? 'surprised' : 'happy', mouth: after ? 'gasp' : undefined, talkK: 0, glow: 0.8, lift: ramp(t, tSp - 0.1, tSp + 0.3, ease.out) * (1 - ramp(t, tBl, tBl + 0.3)), wide: after, lean: after ? -5 : 0, lookX: after ? 0.9 : 0.4 });
        // "Trump's rules" sign hanging from the boom post
        const rk = pop(t, tTr, 0.34);
        if (rk > 0) s += at({ x: 640, y: 330, s: rk }, labelTag("TRUMP'S RULES", { size: 62, fill: C.red, rot: 5 }));
        const sk = pop(t, tBl + 0.28, 0.3);
        if (sk > 0) s += at({ x: 540, y: 530, s: sk * 0.92, r: -8 }, rect(-300, -78, 600, 156, { r: 18, stroke: C.red, sw: 14, fill: 'rgba(255,253,246,0.85)' }) + text('BLOCKED', 0, 38, { size: 108, font: 'marker', fill: C.red }));
        return zcam({ zoom, fx: 480, fy: 900, dx: shake(t, tBl + 0.2, 12, 0.4) }, s);
      },
    });
  }

  // 2. rules2023: Washington office; the official slams a rule binder; the best chips go behind glass.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const t23 = w('L2', '2023'), tWa = w('L2', 'Washington'), tCut = w('L2', 'tightened'), tBest = w('L2', 'China');
    out.push({
      id: 'rules2023', from,
      sfx: [[t23, 'pop', 0.7], [tWa, 'ding', 0.4], [tCut + 0.18, 'thud'], [tBest, 'pop', 0.7], [tBest + 0.3, 'tick', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = washingtonOffice({ t, winX: 760, winY: 560, winW: 420, winH: 500, flagX: 40, shelfX: null });
        // official behind the desk
        const slam = ramp(t, tCut - 0.05, tCut + 0.18, ease.in), after = t > tCut + 0.18;
        const binderY = lerp(-210, 0, slam);
        const pose = { ...idle(t, 3), face: 0.15, lookX: after ? 0.5 : 0, mood: 'determined', talk: 0, legs: false,
          armL: [-86, lerp(-200, -118, slam)], armR: [86, lerp(-200, -118, slam)] };
        s += at({ x: 380, y: 1250, s: 1.9 }, person(usOfficial, pose));
        s += at({ x: 540, y: 1150 }, execDesk(1040, 360, {}));
        // binder (held above the desk, then slammed down)
        s += at({ x: 380, y: 1112 + binderY, r: after ? -3 : -8 }, rect(-170, -70, 340, 70, { fill: C.red, r: 8 }) + rect(-170, -70, 30, 70, { fill: C.redDark, stroke: 'none' }) + text('AI CHIP RULES', 20, -22, { size: 40, font: 'print', fill: '#fff' }));
        s += dust(380, 1112, ramp(t, tCut + 0.18, tCut + 0.7, ease.out), { r: 160, color: '#fbf8f0' });
        s += at({ x: 920, y: 1104 }, deskLamp({ on: 1 }));
        // glass case with the best chips, padlocked, NOT FOR CHINA
        const ck = pop(t, tBest - 0.05, 0.32);
        if (ck > 0) {
          let cs = rect(-150, -170, 300, 170, { fill: 'rgba(220,240,250,0.35)', r: 8 }) + flat('M-120,-10 L-60,-160 L-30,-160 L-90,-10 Z', '#fff', 0.5);
          for (let i = 0; i < 2; i++) cs += at({ x: -60 + i * 120, y: -70, s: 0.3 }, h20({ w: 300, label: 'TOP', glow: 0.6, board: '#2c4a78' }));
          cs += rect(-160, -184, 320, 18, { fill: C.grey3, r: 6 });
          cs += at({ x: 0, y: -10 }, rect(-28, -10, 56, 50, { fill: C.yellow, r: 8, sw: 5 }) + path('M-16,-10 V-30 A16,16 0 0 1 16,-30 V-10', { sw: 6 }));
          s += at({ x: 720, y: 1100, s: ck }, cs);
          const nk = pop(t, tBest + 0.3, 0.3);
          if (nk > 0) s += at({ x: 720, y: 800, s: nk }, labelTag('NOT FOR CHINA', { size: 54, fill: C.red, rot: -5 }));
        }
        if (t < tBest - 0.05) s += dateTag('OCT 2023', 780, 880, t, t23, { fill: C.navy, size: 64 });
        s += tag('Washington', 640, 340, 740, 470, pop(t, tWa), { bend: -30, size: 70 });
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 3. weaker: the lab. An engineer turns the speed dial down to just under the limit; the H20 pops up.
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tWk = w('L3', 'weaker'), tLim = w('L3', 'limit'), tH = w('L3', 'H20');
    out.push({
      id: 'weaker', from,
      sfx: [[tWk, 'swish', 0.6], [tLim, 'tick'], [tLim + 0.1, 'ding', 0.5], [tH, 'pop'], [tH + 0.1, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = labSet({ t });
        // wall panel with the dial
        const v = keys(t, [[0, 0.92], [tWk, 0.92], [tLim, 0.41, ease.inOut]]) + (t > tLim ? 0.015 * Math.sin(t * 30) * Math.exp(-(t - tLim) * 5) : 0);
        s += at({ x: 540, y: 770 }, rect(-290, -300, 580, 360, { fill: C.grey5, r: 18 }) + rect(-270, -280, 540, 320, { fill: C.grey4, r: 12, sw: 5 }));
        s += at({ x: 540, y: 770 }, speedDial({ r: 230, v, limit: 0.45, label: 'AI SPEED' }));
        // characters
        const jPose = { ...idle(t, 1), face: 0.4, lookX: 0.8, lookY: -0.6, mood: t > tLim ? 'happy' : 'neutral', armL: 'hip', armR: t > tLim ? 'point' : 'chin' };
        s += at({ x: 175, y: 1380, s: 1.6 }, person(jensen, jPose));
        const turn = ramp(t, tWk, tLim);
        const ePose = { ...idle(t, 4), face: -0.5, lookX: -0.7, lookY: -0.5, mood: 'determined', armL: [-170, -300 + 22 * Math.sin(turn * 9)], armR: 'hip' };
        s += at({ x: 900, y: 1380, s: 1.6 }, person(engineer, ePose));
        // knob the engineer turns
        s += at({ x: 540, y: 1230 }, workbench(1100, 260, {}));
        // the chip
        const hk = pop(t, tH - 0.06, 0.34);
        if (hk > 0) s += at({ x: 540, y: 1050 - 30 * hk, s: hk }, h20({ w: 380, glow: 0.9 }));
        const wk = pop(t, tH + 0.25, 0.3);
        if (wk > 0) s += at({ x: 540, y: 1150, s: wk }, labelTag('WEAKER ON PURPOSE', { size: 44, fill: C.navy, rot: -3 }));
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 4. billions: crates roll out on a conveyor, money bags pile up beside a grinning Jensen.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tB = w('L4', 'billions'), tCh = w('L4', 'Chinese');
    out.push({
      id: 'billions', from,
      sfx: [[0.1, 'whoosh', 0.4], [tB - 0.1, 'cash'], [tB + 0.3, 'cash', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.0, ease.linear);
        let s = warehouseSet({ t });
        s += at({ x: 300, y: 400 }, rect(-170, -50, 340, 100, { fill: C.greenDark, r: 10 }) + text('SHIPPING →', 0, 18, { size: 54, font: 'print', fill: '#fff' }));
        s += at({ x: -40, y: 860 }, conveyor({ w: 1200, t, speed: 2 }));
        for (let i = 0; i < 6; i++) { const x = ((i * 230 + t * 260) % 1380) - 150; s += at({ x, y: 860 }, crate({ w: 160, h: 120, label: 'H20' })); }
        // money pile grows; bags fall in
        const nb = Math.floor(clamp(t / (ctx.dur * 0.85)) * 9) + 2;
        const spots = [[700, 1190], [840, 1200], [770, 1110], [620, 1210], [910, 1160], [690, 1040], [830, 1060], [970, 1215], [760, 970], [560, 1170], [890, 990]];
        for (let i = 0; i < nb; i++) { const [x, y] = spots[i]; const ft = i * (ctx.dur * 0.85 / 9) - 0.2, yy = t < ft + 0.35 && i > 1 ? lerp(y - 600, y, ease.in(clamp((t - ft) / 0.35))) : y; s += at({ x, y: yy, s: 1.25 }, moneyBag({ size: 1, label: '$' })); }
        for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i * 0.17) % 1; s += at({ x: 520 + i * 90 + Math.sin(i * 3 + t * 2) * 30, y: lerp(200, 1100, ph), r: Math.sin(t * 3 + i) * 40 }, bill({ w: 110, h: 54 })); }
        const jPose = { ...idle(t, 1), face: 0.5, lookX: 0.8, mood: 'happy', mouth: 'grin', armL: 'hip', armR: 'out' };
        s += at({ x: 200, y: 1400, s: 1.6 }, person(jensen, jPose));
        s += dateTag('$ BILLIONS', 720, 600, t, tB, { fill: C.green, size: 80 });
        s += tag('to Chinese\ntech giants', 330, 540, 470, 760, pop(t, tCh + 0.1), { size: 62, bend: -30 });
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 5. licence: the Washington desk again; a letter about the H20, APR 2025, stamped LICENCE REQUIRED.
  {
    const from = n.start('L5') - 0.08, w = W_(from);
    const tAp = w('L5', 'April'), tTr = w('L5', "Trump's"), tLi = w('L5', 'licence'), tToo = w('L5', 'too');
    out.push({
      id: 'licence', from,
      sfx: [[tAp, 'pop', 0.7], [tTr, 'pop', 0.6], [tLi + 0.08, 'stamp'], [tToo, 'tick', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = washingtonOffice({ t, winX: 840, winY: 540, winW: 360, winH: 470, flagX: null, shelfX: null });
        s += at({ x: 190, y: 520 }, wallCalendar({ w: 230, h: 270, header: 'APR', big: '2025', color: C.red }));
        s += at({ x: 540, y: 1260 }, execChair({ top: 560 }));
        const stamping = ramp(t, tLi - 0.3, tLi + 0.08, ease.in) * (1 - ramp(t, tLi + 0.25, tLi + 0.6));
        const pose = { ...idle(t, 3), face: 0, lookY: 0.7, mood: t > tLi ? 'determined' : 'neutral', legs: false,
          armL: [-150, -160], armR: [150, -160] };
        s += at({ x: 540, y: 1260, s: 1.75 }, person(usOfficial, pose));
        s += at({ x: 540, y: 1180 }, execDesk(1000, 340, {}));
        s += at({ x: 870, y: 1134 }, nameplate('COMMERCE', { w: 280, size: 38 }));
        s += at({ x: 160, y: 1134 }, deskPhone({}));
        // the letter on the desk, facing us, tilted up
        s += at({ x: 520, y: 950 }, officialLetter({ w: 380, h: 450, head: 'U.S. COMMERCE DEPT.', title: 'NVIDIA H20\nTO CHINA', date: 'APRIL 2025', rot: -3 }));
        // the rubber stamp itself (no hands: the arm line ends at the handle)
        const pin = ramp(t, tLi - 0.3, tLi + 0.08, ease.in), pout = ramp(t, tLi + 0.25, tLi + 0.6, ease.in);
        const stx = lerp(1150, 560, pin) + lerp(0, 600, pout), sty = lerp(760, 1040, pin) - lerp(0, 300, pout);
        if (t > tLi - 0.3 && t < tLi + 0.6) s += at({ x: stx, y: sty }, rect(-60, -20, 120, 30, { fill: C.red, r: 6 }) + rect(-14, -110, 28, 90, { fill: C.woodDark, r: 8 }) + circle(0, -120, 26, { fill: C.wood, sw: 6 }));
        s += tag('Trump\nadministration', 800, 330, 660, 520, pop(t, tTr), { size: 64, bend: -40 });
                const ik = ramp(t, tLi + 0.04, tLi + 0.14, ease.in);
        if (ik > 0) s += at({ x: 525, y: 1040, s: lerp(1.8, 1, ik), r: -12, op: ik }, rect(-200, -70, 400, 140, { r: 14, stroke: C.red, sw: 10, fill: 'rgba(255,253,246,0.6)' }) + text('LICENCE', 0, -6, { size: 66, font: 'marker', fill: C.red }) + text('REQUIRED', 0, 52, { size: 48, font: 'marker', fill: C.red }));
        return zcam({ zoom: zoom + 0.14, fx: 540, fy: 860, dx: shake(t, tLi + 0.1, 8, 0.3) }, s);
      },
    });
  }

  // 6. charge: dim warehouse full of unsold H20 crates; the $4.5 BILLION CHARGE tag drops on them.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tN = w('L6', '$4.5'), tCh = w('L6', 'charge'), tCs = w('L6', "couldn't");
    out.push({
      id: 'charge', from,
      sfx: [[tN, 'boom', 0.7], [tCh, 'fail', 0.6], [tCs + 0.2, 'thud', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = warehouseSet({ t, dim: 0.6, cob: ramp(t, 0.2, ctx.dur - 0.5) });
        // a pile of crates in front
        for (const [x, y, sc] of [[700, 1330, 1.25], [930, 1340, 1.2], [810, 1180, 1.1]]) s += at({ x, y, s: sc }, crate({ w: 200, h: 150, label: 'H20' }));
        const jPose = { ...idle(t, 1), face: 0.3, lookX: 0.6, lookY: -0.3, mood: 'sad', sweat: t > tN ? t : 0, armL: 'down', armR: 'down' };
        s += at({ x: 220, y: 1400, s: 1.65 }, person(jensen, jPose));
        if (t > tN) s += sweatDrops(220, 1400 - 372 * 1.65, 1.65, t, 2);
        // price tag hanging on a string from the top crate
        const dropK = ramp(t, tN - 0.1, tN + 0.25, ease.back);
        if (t > tN - 0.1) {
          const ty = lerp(-300, 760, dropK), sw = Math.sin(t * 2.5) * 4 * clamp((t - tN) * 2);
          s += line(700, 0, 700, ty - 60, { sw: 6 });
          s += at({ x: 700, y: ty, r: sw }, rect(-290, -80, 580, 200, { fill: '#fffdf6', r: 20 }) + circle(-262, -52, 12, { fill: C.grey3, sw: 5 }) + text('$4.5 BILLION', 10, 14, { size: 68, font: 'marker', fill: C.red }) +
            (t > tCh ? text('CHARGE', 10, 92, { size: 60, font: 'marker', fill: INK, op: ramp(t, tCh, tCh + 0.2) }) : ''));
        }
        const uk = pop(t, tCs + 0.15, 0.3);
        if (uk > 0) s += at({ x: 820, y: 1060, s: uk, r: -12 }, rect(-200, -64, 400, 128, { r: 16, stroke: C.red, sw: 12, fill: 'rgba(255,253,246,0.8)' }) + text('UNSOLD', 0, 36, { size: 96, font: 'marker', fill: C.red }));
        s += dust(820, 1330, ramp(t, tCs + 0.15, tCs + 0.9, ease.out), { r: 200, color: '#d9d2c2' });
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }
  return out;
}
