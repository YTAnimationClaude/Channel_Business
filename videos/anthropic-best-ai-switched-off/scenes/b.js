// Shots for L9-L15: danger, noway, switch, earth, americans, back, july, nineteen, loop.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { sparkle, confettiBurst, wallCalendar } from '../../../engine/props/stagecraft.js';
import { desk } from '../../../engine/props/basics.js';
import { wallClock } from '../../../engine/props/office.js';
import { poster } from './shared.js';
import { zcam, magnifier } from '../props/more.js';
import { officeSet, plantPot } from '../props/heldback_sets.js';
import { machineHall, modelTower, govLetter, breakerSwitch, nightGlobe, laptop, chatScreen, usFlagPole, claudeSpark, SPARK } from '../props/sets.js';
import { dario, users } from '../cast.js';

const MYTH = '#b9a2ff';
const qmark = (s = 1) => at({ s }, text('?', 0, 0, { size: 120, font: 'marker', fill: '#fff', outline: INK, ow: 14 }));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 9. danger: Dario holds the letter up close and reads; on "say" an empty dashed box with a "?" pops up where the reason
  //    should be; on "danger"
  //    question marks pop round his head.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tSay = w('L9', 'say'), tDa = w('L9', 'danger');
    out.push({
      id: 'danger', from,
      sfx: [[tSay - 0.1, 'swish', 0.5], [tDa, 'pop', 0.5], [tDa + 0.15, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = officeSet({ t, floorY: 1300, doorX: null, winX: 760, winY: 560, winW: 520, winH: 440, dusk: 1, clock: true, board: false, logo: null });
        s += rect(-300, -300, W + 600, 1600, { fill: '#ff9a4a', stroke: 'none', op: 0.12 });
        const back = t > tSay;
        const hole = pop(t, tSay);
        let sheet = govLetter({ w: 560, h: 740, p: 0.35 });
        // where the reason should be: an empty dashed box with a question mark
        if (hole > 0) sheet += at({ y: 140, s: hole }, `<rect x="-220" y="-110" width="440" height="220" rx="14" fill="#fff6c8" stroke="${C.red}" stroke-width="8" stroke-dasharray="26 18"/>` + text('?', 0, 50, { size: 170, font: 'marker', fill: C.red }));
        s += at({ x: 540, y: 1560, s: 2.2 }, person(dario, { ...idle(t, 1), legs: false, face: back ? 0.2 : -0.05, lookX: back ? 0.3 : 0, lookY: -0.1, mood: back ? 'worried' : 'neutral', mouth: back ? 'wavy' : undefined,
          armL: [-125, -330], armR: [125, -330] }));
        s += at({ x: 540, y: 975, s: 0.62 }, sheet);
        if (t > tDa) for (const [dx, dy, k, d] of [[-330, -430, 1, 0], [330, -470, 0.85, 0.15], [-260, -700, 0.7, 0.3]]) s += at({ x: 540 + dx, y: 1000 + dy + wob(t, 1, dx) * 8, r: dx > 0 ? 12 : -12 }, qmark(k * pop(t, tDa + d)));
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }

  // 10. noway: a wall of screens with hundreds of identical little users. Dario sweeps a big magnifier over them: under
  //     the glass they all look the same. On "real time" a clock in the corner spins.
  {
    const from = n.start('L10') - 0.08, w = W_(from);
    const tNo = w('L10', 'no'), tCh = w('L10', 'check'), tNa = w('L10', 'nationality'), tRe = w('L10', 'real');
    out.push({
      id: 'noway', from,
      sfx: [[tNo, 'thud', 0.4], [tCh, 'whoosh', 0.4], [tNa, 'tick', 0.5], [tRe, 'tick', 0.5], [tRe + 0.2, 'tick', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#2a2f45', stroke: 'none' });
        // the screen wall
        const sx0 = 60, sy0 = 250, cols = 3, rows = 3, sw = 320, sh = 260;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const x = sx0 + c * (sw + 20) - 40, y = sy0 + r * (sh + 20);
          s += rect(x, y, sw, sh, { fill: '#e9f1f4', r: 10, sw: 8 });
          for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
            const ux = x + 44 + i * 77, uy = y + 70 + j * 76;
            s += circle(ux, uy - 14, 15, { fill: '#9a9488', stroke: 'none' }) + path(`M${ux - 24},${uy + 26} C${ux - 24},${uy - 2} ${ux + 24},${uy - 2} ${ux + 24},${uy + 26} Z`, { fill: '#9a9488', stroke: 'none' });
          }
        }
        s += rect(-300, 1110, W + 600, 900, { fill: '#3a3f58', stroke: 'none' }) + line(-300, 1110, W + 300, 1110, { sw: 7 });
        // the magnifier sweeps across, with a big "?" over whoever it finds
        const mx = keys(t, [[0, 260], [tCh, 300], [tNa, 640], [tRe, 420], [ctx.dur, 520]]), my = keys(t, [[0, 520], [tCh, 520], [tNa, 760], [tRe, 600], [ctx.dur, 640]]);
        s += at({ x: mx, y: my, s: 1.5 }, magnifier(80));
        if (t > tNa) s += at({ x: mx, y: my - 10 }, qmark(0.8 * pop(t, tNa)));
        // the spinning clock
        s += at({ x: 900, y: 1160, s: pop(t, tRe - 0.1) }, wallClock(t, { r: 70, hour: (t - tRe) * 40, minute: (t - tRe) * 140 }));
        // Dario from behind, holding the magnifier's handle
        s += at({ x: 300, y: 1720, s: 1.7 }, person(dario, { ...idle(t, 1), view: 'back', armR: [lerp(60, 160, (mx - 260) / 400), -320], armL: 'hip' }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 11. switch: Dario in front of the big wall breaker in the machine hall; on "switched" he grabs it, on "off" he pulls
  //     it down: both machines behind him go dark and their faces fall asleep; the hall lights drop.
  {
    const from = n.start('L11') - 0.08, w = W_(from);
    const tSw = w('L11', 'switched'), tOff = w('L11', 'off');
    out.push({
      id: 'switch', from,
      sfx: [[tSw, 'swish', 0.4], [tOff, 'thud', 0.8], [tOff + 0.1, 'fizzle', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.1, ease.linear);
        const down = ramp(t, tOff - 0.15, tOff + 0.05, ease.in);
        const dark = ramp(t, tOff, tOff + 0.4);
        let s = machineHall({ t, floorY: 1300, lights: 1 - dark, logo: { x: 540, y: 260 } });
        const on = 1 - dark;
        s += at({ x: 140, y: 1250, s: 0.62 }, modelTower({ t, label: 'FABLE 5', on, glow: on, face: on > 0.5 ? 'o' : 'sleep', look: 0.6 }));
        s += at({ x: 905, y: 1250, s: 0.62 }, modelTower({ t: t + 1, label: 'MYTHOS 5', accent: MYTH, on, glow: on, face: on > 0.5 ? 'o' : 'sleep', look: -0.6 }));
        const BX = 640, BY = 840, BS = 0.85;
        s += at({ x: BX, y: BY, s: BS }, breakerSwitch({ down }));
        const hy = lerp(-150, 150, ease.inOut(down)) * BS + BY;
        const grab = t > tSw - 0.1;
        const DX = 370, DY = 1510, DS = 1.5;
        s += at({ x: DX, y: DY, s: DS }, person(dario, { ...idle(t, 1), face: 0.45, lookX: 0.7, lookY: -0.5, mood: down > 0.5 ? 'determined' : 'worried', sweat: true,
          armR: grab ? [(BX - 70 * BS - DX) / DS, (hy - DY) / DS] : 'hip', armL: grab ? [(BX - 70 * BS - DX) / DS - 20, (hy - DY) / DS + 30] : 'hip' }));
        if (dark > 0) s += rect(-300, -300, W + 600, H + 600, { fill: '#0a0c1c', stroke: 'none', op: 0.35 * dark });
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, tOff, 9, 0.3) }, s);
      },
    });
  }

  // 12. earth: the Earth at night. On "every" the lights start going out, east to west, until the whole planet is dark.
  {
    const from = n.word('L11', 'For') - 0.08, w = W_(from);
    const tEv = w('L11', 'every'), tCu = w('L11', 'customer');
    out.push({
      id: 'earth', from,
      sfx: [[tEv, 'fizzle', 0.5], [tCu + 0.3, 'thud', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#0f1328', stroke: 'none' });
        for (let i = 0; i < 70; i++) s += circle(rnd(i) * (W + 200) - 100, rnd(i + 50) * 1800, 2 + rnd(i + 9) * 3, { fill: '#fff', stroke: 'none', op: 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)) });
        const dark = ramp(t, tEv - 0.1, tCu + 0.6, ease.linear);
        s += at({ x: 540, y: 820, r: -t * 2 }, nightGlobe({ r: 390, dark, t }));
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 13. americans: an American at his kitchen table (US flag on the wall, ball cap). His laptop shows the blocked sign;
  //     on "Americans" he throws his arms up.
  {
    const from = n.start('L12') - 0.08, w = W_(from);
    const tAm = w('L12', 'Americans'), tIn = w('L12', 'included');
    out.push({
      id: 'americans', from,
      sfx: [[tAm, 'fizzle', 0.5], [tIn, 'thud', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.06, 1.12, ease.linear);
        let s = kitchenSet(t);
        const up = t > tIn - 0.1;
        const guy = { skin: C.skin1, hair: 'cap', hairColor: '#c8323a', outfit: { type: 'plaid', color: C.blue } };
        s += at({ x: 520, y: 1520, s: 1.85 }, person(guy, { ...idle(t, 8), legs: false, face: 0, lookX: 0, lookY: 0.1, mood: up ? 'angry' : 'surprised', mouth: up ? 'gasp' : 'o', wide: !up, armL: up ? 'shrug' : [-90, -170], armR: up ? 'shrug' : [90, -170] }));
        s += rect(-300, 1330, W + 600, 40, { fill: '#e9e4d8', sw: 6 }) + rect(-300, 1370, W + 600, 700, { fill: '#c9b48e', stroke: 'none' });
        s += at({ x: 540, y: 1335 }, laptop({ screen: chatScreen({ state: 'off' }) }));
        s += at({ x: 860, y: 1335, s: 0.9 }, mugWithFlag());
        return zcam({ zoom, fx: 540, fy: 1000 }, s);
      },
    });
  }

  // 14. back: the machine hall. The wall clock races through two weeks; on "Mythos" its chain drops and it wakes;
  //     on "small group" a line of people with small US flags files in. Fable 5 stays chained and dark.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tTw = w('L13', 'Two'), tLa = w('L13', 'later'), tMy = w('L13', 'Mythos'), tBa = w('L13', 'back'), tHu = w('L13', 'small');
    out.push({
      id: 'back', from,
      sfx: [[tTw, 'tick', 0.4], [tTw + 0.15, 'tick', 0.4], [tTw + 0.3, 'tick', 0.4], [tMy, 'crunch', 0.5], [tBa, 'rise', 0.6], [tHu, 'cheer', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const on = ramp(t, tBa - 0.1, tBa + 0.3);
        let s = machineHall({ t, floorY: 1300, lights: lerp(0.35, 1, on), logo: { x: 540, y: 260 } });
        // two weeks pass: the wall clock's hands race round, then stop
        const spin = ramp(t, tTw - 0.1, tLa + 0.3, ease.inOut) * 14 * 12;
        s += at({ x: 150, y: 560 }, wallClock(t, { r: 80, hour: 10 + spin, minute: (spin % 1) * 60 + 10 }));
        s += at({ x: 300, y: 1240, s: 0.7 }, modelTower({ t, label: 'FABLE 5', on: 0, face: 'sleep', chain: 1 }));
        const chainOff = ramp(t, tMy - 0.05, tMy + 0.3);
        s += at({ x: 770, y: 1240 + 0 * chainOff, s: 0.78 }, modelTower({ t: t + 1, label: 'MYTHOS 5', accent: MYTH, on, glow: on, face: on > 0.5 ? 'happy' : 'sleep', chain: 1 - chainOff, look: 0.5 }));
        if (on > 0.5) for (const [dx, dy, r] of [[-200, -760, 24], [210, -700, 20]]) s += at({ x: 770 + dx, y: 1240 + dy, s: pop(t, tBa + 0.2) }, sparkle(r, {}));
        // a file of US partners walking in from the right, small flags in hand
        const walkers = [
          { skin: C.skin2, hair: 'parted', hairColor: '#3a2a22', outfit: { type: 'suit', color: '#3a3942', tie: C.red } },
          { skin: C.skin1, hair: 'bob', hairColor: '#c9a06a', outfit: { type: 'jacket', color: '#2c4a78', shirt: '#fbf8f0' } },
          { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#5b5a60', tie: C.blue } },
          { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#8fb07a' } }];
        walkers.forEach((cfg, i) => {
          const t0 = tHu - 1.0 + i * 0.25, p = clamp((t - t0) / 1.4);
          if (p <= 0) return;
          const x = lerp(1250, 470 + i * 140, ease.out(p));
          const flag = at({ y: -10, s: 0.32 }, usFlagPole(t + i, { pole: 300, w: 200, h: 130 }));
          s += at({ x, y: 1405 + (i % 2) * 14, s: 0.85 }, person(cfg, { ...idle(t, i + 3), face: -0.5, lookX: -0.6, lookY: -0.5, mood: 'happy', stride: p < 1 ? Math.sin(t * 12 + i) * 0.7 : 0, armR: [100, -330], armL: 'down', holdR: flag }));
        });
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  // 15. july: on "Fable" the chain falls off Fable 5 and it wakes, glowing, confetti.
  {
    const from = n.start('L14') - 0.1, w = W_(from);
    const tJu = w('L14', 'July'), tFa = w('L14', 'Fable'), tRe = w('L14', 'returned');
    out.push({
      id: 'july', from,
      sfx: [[tJu, 'whoosh', 0.4], [tFa, 'crunch', 0.5], [tRe, 'rise', 0.6], [tRe + 0.2, 'cheer', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = machineHall({ t, floorY: 1300, lights: 1, logo: { x: 540, y: 260 } });
        const free = ramp(t, tFa - 0.05, tFa + 0.3), on = ramp(t, tRe - 0.15, tRe + 0.2);
        s += at({ x: 520, y: 1260, s: 0.9 }, modelTower({ t, label: 'FABLE 5', on, glow: on, face: on > 0.5 ? 'happy' : 'sleep', chain: 1 - free, bounce: on > 0.5 ? Math.abs(Math.sin((t - tRe) * 7)) * 12 : 0 }));
        // the chain links falling to the floor
        if (free > 0 && free < 1.5) for (let i = 0; i < 8; i++) { const k = clamp((t - tFa) / 0.6); s += at({ x: 520 + (i - 3.5) * 60, y: lerp(900, 1280, ease.in(k)) + rnd(i) * 30, r: i * 40 + k * 90 }, ellipse(0, 0, 22, 12, { stroke: '#8d8a86', sw: 9, fill: 'none' }) + ellipse(0, 0, 22, 12, { sw: 4, fill: 'none' })); }
        if (on > 0.5) s += at({ x: 520, y: 480 }, confettiBurst(t - tRe, { n: 44, seed: 8, speed: 950 }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 16. nineteen: the Earth at night lights up again, west to east; on "nineteen days" a strip of nineteen crossed-off
  //     day boxes fills across the bottom of the sky.
  {
    const from = n.word('L14', 'world') - 0.35, w = W_(from);
    const tNi = w('L14', 'nineteen'), tDa = w('L14', 'dark');
    out.push({
      id: 'nineteen', from,
      sfx: [[0.1, 'sparkle', 0.6], [tNi, 'tick', 0.4], [tNi + 0.3, 'tick', 0.4], [tNi + 0.6, 'tick', 0.4], [tDa, 'ding', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#0f1328', stroke: 'none' });
        for (let i = 0; i < 70; i++) s += circle(rnd(i) * (W + 200) - 100, rnd(i + 50) * 1800, 2 + rnd(i + 9) * 3, { fill: '#fff', stroke: 'none', op: 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)) });
        const dark = 1 - ramp(t, 0, 1.0, ease.out);
        s += at({ x: 540, y: 620, r: -t * 2 }, nightGlobe({ r: 310, dark, t }));
        // nineteen day boxes, crossed off one by one
        const k = ramp(t, tNi - 0.1, tDa + 0.1, ease.linear);
        for (let i = 0; i < 19; i++) {
          const col = i % 10, row = Math.floor(i / 10), x = 130 + col * 90 + (row ? 45 : 0), y = 1020 + row * 92;
          s += rect(x - 36, y - 36, 72, 72, { fill: '#fbf8f0', r: 8, sw: 5, op: 1 }) + rect(x - 36, y - 36, 72, 18, { fill: SPARK, stroke: 'none', r: 6 });
          if (k * 19 > i) s += at({ x, y: y + 6, s: pop(t, tNi - 0.1 + i * (tDa - tNi + 0.2) / 19, 0.2) }, path('M-22,-22 L22,22 M22,-22 L-22,22', { stroke: C.red, sw: 9 }));
        }
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 17. loop: back to the poster. The barrier is up and the crowd hopeful; on "Friday" it drops and the picture becomes
  //     exactly the first frame.
  {
    const from = n.start('L15') - 0.1, w = W_(from);
    const tFr = w('L15', 'Friday'), tWh = w('L15', 'when');
    out.push({
      id: 'loop', from,
      sfx: [[tFr, 'whoosh', 0.4], [tWh, 'thud', 0.7]],
      render(t, ctx) {
        const end = ctx.dur;
        const zoom = tween(t, 0, end, 1.0, 1.04, ease.linear);
        const drop = ramp(t, tFr, tWh + 0.05, ease.in);
        const s = poster({ clock: t - end, drop, shock: ramp(t, tWh, tWh + 0.2), point: ramp(t, tFr - 0.2, tFr + 0.3) });
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }
  return out;
}

// A kitchen: yellow walls, a framed US flag, cupboards, a window, a fridge.
function kitchenSet(t) {
  let s = rect(-300, -300, W + 600, 1700, { fill: '#f0d98a', stroke: 'none' });
  for (let x = -280; x < W + 300; x += 80) s += rect(x, -300, 10, 1700, { fill: 'rgba(255,255,255,0.12)', stroke: 'none' });
  // cupboards
  for (const x of [-40, 210]) s += rect(x, 180, 230, 300, { fill: '#7fa6a0', r: 8 }) + circle(x + 200, 330, 9, { fill: '#e0b44c', sw: 4 });
  // framed flag
  s += at({ x: 790, y: 460 }, rect(-190, -130, 380, 260, { fill: '#8a5a3a', r: 8 }) + flagRect(320, 200));
  // window over the sink
  s += at({ x: 120, y: 760 }, rect(-150, -150, 300, 300, { fill: '#cfe6ef', sw: 9, r: 6 }) + line(0, -150, 0, 150, { sw: 6 }) + line(-150, 0, 150, 0, { sw: 6 }));
  // fridge
  s += rect(860, 700, 260, 700, { fill: '#e9ecef', r: 20 }) + line(860, 940, 1120, 940, { sw: 5 }) + rect(890, 780, 14, 120, { fill: '#9aa3ad', r: 6, sw: 3 });
  return s;
}
function flagRect(w, h) {
  let s = '';
  for (let i = 0; i < 7; i++) s += rect(-w / 2, -h / 2 + i * h / 7, w, h / 7, { fill: i % 2 ? '#fbf8f0' : '#c8323a', stroke: 'none' });
  s += rect(-w / 2, -h / 2, w * 0.42, h * 0.56, { fill: '#2c3a6e', stroke: 'none' });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += circle(-w / 2 + 18 + c * 30, -h / 2 + 20 + r * 34, 5, { fill: '#fff', stroke: 'none' });
  return s + rect(-w / 2, -h / 2, w, h, { fill: 'none', sw: 6 });
}
function mugWithFlag() {
  return path('M-50,-120 L50,-120 L44,0 L-44,0 Z', { fill: '#fbf8f0' }) + path('M50,-96 C86,-96 86,-34 46,-34', { sw: 9, fill: 'none' }) + at({ y: -60 }, flagRect(56, 36));
}
