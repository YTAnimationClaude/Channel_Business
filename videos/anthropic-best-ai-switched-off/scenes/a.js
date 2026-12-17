// Shots for L1-L8: hook (poster), launch, sibling, friday, lutnick, controls, foreign, staff.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst, wallCalendar } from '../../../engine/props/stagecraft.js';
import { desk } from '../../../engine/props/basics.js';
import { deskLamp, execDesk, execChair, nameplate, wallClock } from '../../../engine/props/office.js';
import { paper } from '../../../engine/props/basics.js';
import { poster, P } from './shared.js';
import { zcam } from '../props/more.js';
import { officeSet, plantPot } from '../props/heldback_sets.js';
import { machineHall, modelTower, govLetter, envelope, boomGate, passport, badge, laptop, chatScreen, commerceOffice, claudeSpark, padlock, usFlagPole, SPARK } from '../props/sets.js';
import { trump } from '../props/trump.js';
import { dario, lutnick, staff, users } from '../cast.js';

const MYTH = '#b9a2ff';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. The barrier is down from frame 0; on "cut" it bounces down hard again and the crowd jolts back;
  //    on "foreigner" the passports shake; on "own staff" the engineer turns to us with her badge.
  {
    const from = 0, w = W_(from);
    const tCut = w('L1', 'cut'), tFor = w('L1', 'foreigner'), tOwn = w('L1', 'own'), tFs = w('L1', 'foreign', 1);
    out.push({
      id: 'hook', from,
      sfx: [[tCut, 'thud', 0.8], [tFor, 'swish', 0.4], [w('L1', 'best'), 'sparkle', 0.4], [tOwn, 'pop', 0.5], [tFs + 0.05, 'stamp', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.12, ease.linear);
        // frame 0 = the poster (barrier down); it lifts a little, then slams down on "cut"
        const drop = t < tCut - 0.12 ? 1 - 0.45 * ramp(t, 0.1, tCut - 0.12, ease.out) : lerp(0.55, 1, ramp(t, tCut - 0.12, tCut + 0.04, ease.in));
        const bonk = t > tCut ? 18 * Math.exp(-(t - tCut) * 5) * Math.sin((t - tCut) * 30) : 0;
        const shock = ramp(t, tOwn - 0.1, tOwn + 0.2);
        const denied = ramp(t, tFs, tFs + 0.25);
        const s = poster({ clock: t, drop, bonk, denied, shock: t < 0.05 ? 1 : (t < tOwn - 0.1 ? Math.max(0, 1 - ramp(t, 0.05, 0.4)) : shock), point: 1 });
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, tCut, 10, 0.35) }, s);
      },
    });
  }

  // 2. launch: Anthropic's hall at night-time launch. Dario beside the dark Fable 5 machine; on "launched" it powers up,
  //    confetti; on "public" a crowd of laptops below lights up; on "Fable" the name plate glints.
  {
    const from = n.start('L2') - 0.12, w = W_(from);
    const tJune = w('L2', 'June'), tLa = w('L2', 'launched'), tPub = w('L2', 'public'), tFa = w('L2', 'Fable');
    out.push({
      id: 'launch', from,
      sfx: [[tJune, 'whoosh', 0.3], [tLa, 'rise', 0.5], [tLa + 0.35, 'cheer', 0.6], [tPub, 'pop', 0.5], [tFa, 'sparkle', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 0.98, 1.06, ease.linear);
        let s = machineHall({ t, floorY: 1300, lights: 1, logo: { x: 540, y: 215 } });
        const on = ramp(t, tLa - 0.05, tLa + 0.35);
        const flick = t < tLa ? 0 : t < tLa + 0.3 ? (Math.sin((t - tLa) * 70) > 0 ? 0.8 : 0.3) : 1;
        s += at({ x: 560, y: 1265, s: 0.82 }, modelTower({ t, on: flick, glow: on, face: t > tFa ? 'happy' : 'o', look: 0.4, bounce: t > tLa + 0.35 ? Math.abs(Math.sin((t - tLa) * 7)) * 10 * (1 - ramp(t, tFa + 0.5, tFa + 1.2)) : 0 }));
        if (t > tFa) for (const [dx, dy, r] of [[-250, -860, 30], [250, -820, 26], [190, -110, 20]]) s += at({ x: 560 + dx, y: 1265 + dy, s: pop(t, tFa + 0.05) }, sparkle(r, {}));
        if (t > tLa + 0.3) s += at({ x: 560, y: 520 }, confettiBurst(t - tLa - 0.3, { n: 44, seed: 5, speed: 950 }));
        // Dario at the left, proud
        const cheer = t > tLa + 0.3;
        s += at({ x: 185, y: 1450, s: 1.3 }, person(dario, { ...idle(t, 1), face: 0.5, lookX: 0.7, lookY: -0.4, mood: cheer ? 'happy' : 'neutral', mouth: cheer ? 'grin' : undefined, armR: cheer ? 'cheer' : [120, -220], armL: cheer ? 'cheer' : 'hip', bob: cheer ? -Math.abs(Math.sin((t - tLa) * 8)) * 10 : 0 }));
        // the public: a row of users with glowing laptops in the foreground
        const k = pop(t, tPub - 0.05);
        if (k > 0) {
          [[840, 1560, users[1], 1], [990, 1600, users[4], -1]].forEach(([x, y, cfg, dir], i) => {
            s += at({ x, y, s: 1.1 * k }, person(cfg, { ...idle(t, 7 + i), face: -0.5 * dir, lookX: -0.6 * dir, lookY: -0.6, mood: 'happy', mouth: 'grin', armL: [-90, -330], armR: [90, -330],
              holdL: i === 0 ? at({ x: 90, y: -40, s: 0.8 }, laptop({ screen: chatScreen({ t }) })) : '' }));
          });
        }
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 3. sibling: behind Fable 5 a curtain draws back on "Mythos" to reveal the bigger purple machine behind a velvet
  //    rope; on "partners" three people in suits step up to the rope and are let through.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tSt = w('L3', 'sibling'), tMy = w('L3', 'Mythos'), tOn = w('L3', 'only'), tPa = w('L3', 'partners');
    out.push({
      id: 'sibling', from,
      sfx: [[tSt, 'whoosh', 0.4], [tMy, 'swish', 0.6], [tMy + 0.2, 'rise', 0.4], [tPa, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.09, ease.linear);
        let s = machineHall({ t, floorY: 1300, lights: 1, logo: null });
        const open = ramp(t, tMy - 0.2, tMy + 0.4, ease.out);
        s += at({ x: 560, y: 1230, s: 1.0 }, modelTower({ t, label: 'MYTHOS 5', accent: MYTH, glow: open, face: open > 0.5 ? 'happy' : 'sleep', look: 0.5 }));
        // curtains part
        for (const k of [-1, 1]) {
          const x = 560 + k * lerp(30, 420, open);
          s += path(`M${x},-200 C${x + k * 40},300 ${x - k * 20},800 ${x + k * 30},1180 L${x + k * 560},1180 L${x + k * 560},-200 Z`, { fill: '#7d2e3a' });
          for (let i = 1; i < 4; i++) s += path(`M${x + k * i * 120},-200 C${x + k * (i * 120 + 30)},300 ${x + k * (i * 120 - 10)},800 ${x + k * (i * 120 + 20)},1180`, { stroke: 'rgba(0,0,0,0.25)', sw: 6 });
        }
        s += rect(-300, -200, W + 600, 90, { fill: '#5e1f2a', stroke: 'none' }) + line(-300, -110, W + 300, -110, { sw: 7 });
        // the velvet rope in front
        const ry = 1290;
        for (const x of [230, 890]) s += rect(x - 16, ry - 200, 32, 200, { fill: '#c8a24a', r: 8 }) + circle(x, ry - 210, 24, { fill: '#e0b44c', sw: 5 }) + ellipse(x, ry, 50, 12, { fill: '#c8a24a', sw: 5 });
        s += path(`M230,${ry - 170} Q560,${ry - 70} 890,${ry - 170}`, { stroke: '#a3243a', sw: 22 }) + path(`M230,${ry - 170} Q560,${ry - 70} 890,${ry - 170}`, { stroke: INK, sw: 4, op: 0.4 });
        // the partners in suits arrive on "only" ... "partners"
        const suits = [{ skin: C.skin1, hair: 'parted', hairColor: '#5a4636', outfit: { type: 'suit', color: '#3a3942', tie: C.blue } },
          { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#2c4a78', tie: '#fbf8f0' } },
          { skin: C.skin2, hair: 'short', hairColor: '#3a2a22', outfit: { type: 'suit', color: '#5b5a60', tie: C.red } }];
        suits.forEach((cfg, i) => {
          const t0 = tOn - 0.5 + i * 0.18, p = clamp((t - t0) / 0.7);
          if (p <= 0) return;
          const x = lerp(1250, 600 + i * 135, ease.out(p));
          s += at({ x, y: 1405 + (i % 2) * 14, s: 0.85 }, person(cfg, { ...idle(t, i + 3), view: 'back', stride: p < 1 ? Math.sin(t * 12 + i) * 0.7 : 0, armR: 'down', armL: 'down' }));
        });
        // a VIP pass shown by the first partner on "partners"
        if (t > tPa) s += at({ x: 520, y: 960, s: pop(t, tPa) }, rect(-70, -45, 140, 90, { fill: '#fbf8f0', r: 10, sw: 5 }) + at({ x: -30 }, claudeSpark(24)) + rect(4, -18, 50, 10, { fill: '#c9bfae', stroke: 'none', r: 4 }) + rect(4, 4, 40, 10, { fill: '#c9bfae', stroke: 'none', r: 4 }));
        return zcam({ zoom, fx: 560, fy: 820 }, s);
      },
    });
  }

  // 4. friday: Anthropic's office at dusk. The wall calendar flips 9 -> 10 -> 11 -> 12 (Friday); the sky turns orange;
  //    on "letter" an envelope with a government seal slides in and lands on the desk in front of Dario.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tTh = w('L4', 'Three'), tFr = w('L4', 'Friday'), tEv = w('L4', 'evening'), tLe = w('L4', 'letter');
    out.push({
      id: 'friday', from,
      sfx: [[tTh, 'swish', 0.4], [tTh + 0.25, 'swish', 0.4], [tTh + 0.5, 'swish', 0.4], [tLe - 0.25, 'whoosh', 0.6], [tLe + 0.15, 'thud', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const dusk = ramp(t, tFr - 0.2, tEv + 0.4);
        let s = officeSet({ t, floorY: 1300, doorX: null, winX: 640, winY: 600, winW: 560, winH: 460, dusk: dusk > 0.5 ? 1 : 0, clock: false, board: false, logo: { x: 190, y: 420, s: 0.9 } });
        if (dusk > 0) s += rect(-300, -300, W + 600, 1600, { fill: '#ff9a4a', stroke: 'none', op: 0.12 * dusk });
        // the wall clock races through three days, then settles at twenty past five
        const spin = ramp(t, tTh - 0.1, tFr, ease.inOut);
        const hh = 5.35 + (spin - 1) * 72, h12 = ((hh % 12) + 12) % 12;
        s += at({ x: 200, y: 760 }, wallClock(t, { r: 96, hour: h12, minute: (h12 % 1) * 60 }));
        // Dario at his desk, waist-up
        const seen = t > tLe + 0.2;
        s += at({ x: 560, y: 1480, s: 2.0 }, person(dario, { ...idle(t, 1), legs: false, face: seen ? 0 : 0.4, lookX: seen ? 0 : 0.5, lookY: seen ? 0.6 : 0, mood: seen ? 'worried' : 'neutral', armL: [-90, -170], armR: [90, -170] }));
        s += at({ x: 540, y: 1330 }, desk(900, 380, { top: '#c9a477', front: '#a0764e' }));
        s += at({ x: 860, y: 1300, s: 0.5 }, plantPot(1, t));
        s += at({ x: 250, y: 1290, s: 0.7 }, laptop({ screen: chatScreen({ t }) }));
        // the envelope flies in from the right and lands on the desk
        const p = ramp(t, tLe - 0.35, tLe + 0.15, ease.out);
        if (p > 0) {
          const x = lerp(1300, 560, p), y = lerp(700, 1250, p) - Math.sin(p * Math.PI) * 140, r = lerp(40, -4, p);
          s += at({ x, y, r, sy: lerp(1, 0.55, ramp(t, tLe + 0.1, tLe + 0.15)) }, envelope({ w: 360, h: 220 }));
        }
        return zcam({ zoom, fx: 560, fy: 960, dx: shake(t, tLe + 0.15, 6, 0.25) }, s);
      },
    });
  }

  // 5. lutnick: the Commerce Department office in Washington. Lutnick at his big desk signs the letter with a flourish
  //    and grins; on "Lutnick" he holds it up.
  {
    const from = n.start('L5') - 0.08, w = W_(from);
    const tCo = w('L5', 'Commerce'), tLu = w('L5', 'Lutnick');
    out.push({
      id: 'lutnick', from,
      sfx: [[tCo, 'scribble', 0.6], [tLu, 'stamp', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.03, 1.1, ease.linear);
        let s = commerceOffice({ t, floorY: 1240, winX: 760, flagX: 1010 });
        s += at({ x: 520, y: 1180, s: 1.0 }, execChair({ top: 600 }));
        const up = ramp(t, tLu - 0.2, tLu + 0.15, ease.out);
        const sign = ramp(t, tCo - 0.1, tLu - 0.25, ease.linear);
        const hold = at({ x: 10, y: -40, s: lerp(0.2, 0.3, up), r: 6 }, govLetter({ sign, p: 1 }));
        s += at({ x: 520, y: 1430, s: 2.05 }, person(lutnick, { ...idle(t, 2), legs: false, face: lerp(0.1, -0.1, up), lookX: up > 0.5 ? -0.2 : 0.2, lookY: up > 0.5 ? 0 : 0.6, mood: 'happy', mouth: up > 0.5 ? 'grin' : 'smile',
          armR: up > 0.5 ? [160, -300] : [70 + Math.sin(t * 18) * 14 * (t < tLu - 0.25 ? 1 : 0), -150], armL: [-90, -160], holdR: up > 0.5 ? hold : '' }));
        s += at({ x: 540, y: 1330 }, execDesk(920, 360));
        if (up <= 0.5) s += at({ x: 600, y: 1195, sy: 0.35, s: 0.8 }, paper(380, 500, { lines: 7 }));
        s += at({ x: 250, y: 1190, s: 0.9 }, deskLamp({ on: 1 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 6. controls: back in the machine hall. On "export" chains whip around both machines; on "controls" padlocks snap
  //    shut and the faces drop.
  {
    const from = n.start('L6') - 0.08, w = W_(from);
    const tBo = w('L6', 'both'), tEx = w('L6', 'export'), tCo = w('L6', 'controls');
    out.push({
      id: 'controls', from,
      sfx: [[tEx - 0.1, 'whoosh', 0.5], [tCo, 'stamp', 0.8], [tCo + 0.2, 'thud', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = machineHall({ t, floorY: 1300, lights: 1, logo: { x: 540, y: 260 } });
        const ch = ramp(t, tEx - 0.15, tCo + 0.1, ease.linear);
        const sad = t > tCo + 0.1;
        s += at({ x: 300, y: 1260, s: 0.82 }, modelTower({ t, label: 'FABLE 5', glow: 0.7, face: sad ? 'sad' : (t > tBo ? 'o' : 'happy'), look: 0.3, chain: ch }));
        s += at({ x: 790, y: 1260, s: 0.82 }, modelTower({ t: t + 1, label: 'MYTHOS 5', accent: MYTH, glow: 0.7, face: sad ? 'sad' : (t > tBo ? 'o' : 'happy'), look: -0.3, chain: clamp(ch * 1.05 - 0.05) }));
        // the letter pinned on the wall between them
        s += at({ x: 545, y: 700, r: 3, s: 0.34 * pop(t, tBo - 0.1) }, govLetter({}));
        return zcam({ zoom, fx: 545, fy: 860, dx: shake(t, tCo, 8, 0.3) }, s);
      },
    });
  }

  // 7. foreign: a café in America (US flag in the window). A student with a red passport types on her laptop; on "No"
  //    the screen turns to the blocked sign; on "inside America" the camera pulls back to the flag and a barrier drops
  //    across the counter.
  {
    const from = n.start('L7') - 0.08, w = W_(from);
    const tNo = w('L7', 'No'), tUse = w('L7', 'use'), tIn = w('L7', 'inside'), tAm = w('L7', 'America');
    out.push({
      id: 'foreign', from,
      sfx: [[tNo + 0.1, 'fizzle', 0.6], [tIn, 'whoosh', 0.4], [tAm, 'thud', 0.7]],
      render(t, ctx) {
        const pull = ramp(t, tIn - 0.15, tAm + 0.2);
        const zoom = lerp(1.32, 1.0, pull) + tween(t, 0, ctx.dur, 0, 0.03, ease.linear);
        let s = cafeSet(t);
        const blocked = t > tNo + 0.15;
        const scr = blocked ? chatScreen({ state: 'off' }) : chatScreen({ t });
        s += at({ x: 560, y: 1500, s: 1.65 }, person(users[5], { ...idle(t, 4), legs: false, face: blocked ? -0.1 : 0.2, lookX: blocked ? 0 : 0.3, lookY: blocked ? 0 : 0.5, mood: blocked ? 'surprised' : 'happy', mouth: blocked ? 'o' : undefined, wide: blocked,
          armL: blocked ? [-150, -300] : [-80, -170], armR: [80, -170], holdL: blocked ? at({ y: -30, s: 0.95 }, passport({ color: '#8a2a34' })) : '' }));
        s += rect(-300, 1330, W + 600, 40, { fill: '#9e6b45', sw: 6 }) + rect(-300, 1370, W + 600, 700, { fill: '#7a4e32', stroke: 'none' });
        s += at({ x: 560, y: 1335, s: 0.95 }, laptop({ screen: scr }));
        s += at({ x: 250, y: 1335, s: 0.9 }, cafeCup());
        // the barrier dropping on "America"
        if (t > tAm - 0.25) s += at({ x: 1020, y: 1500, sx: -1 }, boomGate({ down: ramp(t, tAm - 0.25, tAm + 0.1, ease.in), len: 1120 }));
        return zcam({ zoom, fx: 560, fy: lerp(1120, 900, pull), dx: shake(t, tAm + 0.1, 7, 0.3) }, s);
      },
    });
  }

  // 8. staff: an Anthropic engineer at her desk with her staff badge; on "own" her screen flips to the blocked sign;
  //    her colleague behind her stares.
  {
    const from = n.start('L8') - 0.08, w = W_(from);
    const tOwn = w('L8', 'own'), tSt = w('L8', 'staff');
    out.push({
      id: 'staff', from,
      sfx: [[tOwn, 'fizzle', 0.6], [tSt, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = officeSet({ t, floorY: 1300, doorX: null, winX: 760, winY: 560, winW: 520, winH: 440, clock: true, board: true, logo: { x: 300, y: 330, s: 0.8 } });
        const blocked = t > tOwn;
        // colleague behind, staring
        s += at({ x: 870, y: 1250, s: 1.2 }, person(staff[0], { ...idle(t, 6), face: -0.6, lookX: -0.8, lookY: 0.3, mood: blocked ? 'surprised' : 'neutral', mouth: blocked ? 'o' : undefined, armL: 'chin', armR: 'hip' }));
        s += at({ x: 470, y: 1500, s: 1.95 }, person(staff[2], { ...idle(t, 5), legs: false, face: blocked ? -0.1 : 0.35, lookX: blocked ? -0.1 : 0.5, lookY: blocked ? 0 : 0.5, mood: blocked ? 'sad' : 'happy', mouth: blocked ? 'wavy' : undefined, sweat: t > tSt,
          armL: blocked ? [-125, -335] : [-80, -170], armR: [80, -170], holdL: blocked ? at({ x: -44, y: 0 }, badge({ w: 104, h: 136, denied: ramp(t, tSt, tSt + 0.25) })) : '' }));
        s += at({ x: 540, y: 1330 }, desk(900, 380, { top: '#c9a477', front: '#a0764e' }));
        s += at({ x: 650, y: 1290, s: 0.95 }, laptop({ screen: blocked ? chatScreen({ state: 'off' }) : chatScreen({ t }) }));
        s += at({ x: 220, y: 1290, s: 0.6 }, plantPot(1, t));
        return zcam({ zoom, fx: 540, fy: 940 }, s);
      },
    });
  }
  return out;
}

// A small American café: brick wall, a window with a US flag hanging inside it, chalk menu board, pendant lamps.
function cafeSet(t) {
  let s = rect(-300, -300, W + 600, 1700, { fill: '#b5654a', stroke: 'none' });
  for (let y = -280; y < 1360; y += 56) for (let x = -300 + ((y / 56) % 2) * 60; x < W + 300; x += 120) s += rect(x, y, 112, 48, { fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(0,0,0,0.12)', sw: 3, r: 4 });
  // window with the flag
  s += at({ x: 300, y: 620 }, rect(-230, -260, 460, 520, { fill: '#cfe6ef', sw: 10, r: 8 }) + line(0, -260, 0, 260, { sw: 8 }) + line(-230, 0, 230, 0, { sw: 8 }));
  s += at({ x: 160, y: 1080, s: 0.9 }, usFlagPole(t, { pole: 620 }));
  // chalk menu board
  s += at({ x: 820, y: 560 }, rect(-170, -200, 340, 400, { fill: '#2f3a33', sw: 10, r: 8 }) +
    [-120, -60, 0, 60, 120].map((y, i) => line(-120, y, lerp(60, 120, (i % 3) / 2), y, { stroke: '#e9e4d8', sw: 6, op: 0.6 })).join(''));
  for (const x of [560, 980]) s += line(x, -300, x, 160, { sw: 4 }) + path(`M${x - 70},230 Q${x},130 ${x + 70},230 Z`, { fill: '#2f6b47' }) + `<ellipse cx="${x}" cy="300" rx="120" ry="80" fill="#ffe9a8" opacity="0.35" filter="url(#glow)"/>`;
  return s;
}
function cafeCup() {
  return path('M-50,-110 L50,-110 L40,0 L-40,0 Z', { fill: '#fbf8f0' }) + rect(-58, -126, 116, 22, { fill: '#6b4a34', r: 8, sw: 5 }) + rect(-40, -80, 80, 36, { fill: '#c9a477', stroke: 'none' });
}
