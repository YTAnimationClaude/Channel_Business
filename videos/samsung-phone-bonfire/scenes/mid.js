// Shots for L5-L9: faulty, call, returns, gather, bands, mountain.
import { W, H, C, INK, at, cam, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { deskPhone } from '../../../engine/props/office.js';
import { cardboardBox, pegboard, workbench } from '../../../engine/props/tech.js';
import { chairmanOffice, factoryYard } from '../props/sets.js';
import { phone95, phonePile, pileTop, smoke, impact } from '../props/phones.js';
import { lee, worker, backWorker } from '../props/lee.js';
import { workers, tester, JACKET } from '../cast.js';
import { BANNER, PILE } from './shared.js';

const zc = (zoom, fx, fy, dx = 0, dy = 0, ...kids) => cam({ zoom, fx: fx - dx / zoom, fy: fy - dy / zoom, dx: fx - W / 2, dy: fy - H / 2 }, ...kids);
export const BAND = '품질확보';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 7. faulty: the test bench. Ten phones on a rack, a lamp over each; on "one in ten" one goes red and smokes,
  //    on "faulty" a second flickers; the tester sweats.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tOne = w('L5', 'one'), tTen = w('L5', 'ten'), tF = w('L5', 'faulty');
    out.push({
      id: 'faulty', from,
      sfx: [[0.1, 'tick', 0.5], [0.4, 'tick', 0.5], [tTen, 'fizzle', 0.9], [tF, 'fizzle', 0.6]],
      render(t, ctx) {
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#cfd8d6', stroke: 'none' });
        s += rect(-300, 1240, W + 600, 900, { fill: '#8d9a98', stroke: 'none' }) + line(-300, 1240, W + 300, 1240);
        s += at({ x: 200, y: 330 }, pegboard(380, 260)) + at({ x: 860, y: 330 }, rect(-150, -110, 300, 220, { fill: '#fbf8f0', r: 8 }) + path('M-110,60 L-50,10 L0,30 L60,-40 L110,-70', { stroke: C.red, sw: 8 }) + line(-120, 80, 120, 80, { sw: 4 }) + line(-120, -90, -120, 80, { sw: 4 }));
        // the test rack: 10 phones standing in slots, a lamp above each
        const bad = (i) => (i === 3 && t > tTen) || (i === 1 && t > tF && Math.sin(t * 40) > -0.3);
        let rack = rect(-470, -40, 940, 80, { fill: '#5b5a60', r: 10 }) + rect(-470, -330, 940, 40, { fill: '#5b5a60', r: 8 });
        for (let i = 0; i < 10; i++) {
          const x = -423 + i * 94, on = t > 0.1 + i * 0.05;
          const lamp = !on ? '#3a3942' : bad(i) ? '#ff4d3d' : '#7be36a';
          rack += circle(x, -310, 20, { fill: lamp, sw: 5 });
          if (on && bad(i)) rack += circle(x, -310, 34, { fill: '#ff4d3d', stroke: 'none', op: 0.35 });
          rack += at({ x, y: -150 + (bad(i) ? shake(t, i === 3 ? tTen : tF, 6, 0.4) : 0), s: 0.6 }, phone95({ w: 120, label: '', broken: bad(i) ? 1 : 0, lcd: on && !bad(i) ? 'OK' : '' }));
        }
        s += at({ x: 540, y: 900 }, rack);
        s += at({ x: 540 - 423 + 3 * 94, y: 760 }, smoke(t - tTen, { k: t > tTen ? 0.7 : 0, n: 6, r: 30, rise: 300, drift: 50, color: '#77747e' }));
        s += at({ x: 540 - 423 + 3 * 94, y: 750 }, impact(clamp((t - tTen) / 0.4), { r0: 50, r1: 140, color: C.yellow }));
        // the tester behind the bench
        const worried = t > tTen;
        s += at({ x: 860, y: 1500, s: 1.6 }, person(tester, { ...idle(t, 5), face: -0.4, lookX: worried ? -0.7 : -0.3, lookY: -0.5, mood: worried ? 'worried' : 'neutral', wide: worried && t < tF + 0.3, sweat: t > tF, legs: false, armR: 'chin', armL: [-130, -250] }));
        s += at({ x: 540, y: 1240 }, workbench(1160, 300, {}));
        return zc(tween(t, 0, ctx.dur, 1.02, 1.09, ease.linear), 540, 880, 0, 0, s);
      },
    });
  }

  // 8. call: the chairman snatches up the desk phone and gives the order (close, from the side of the desk).
  {
    const from = n.start('L6') - 0.1, w = W_(from), tOrd = w('L6', 'ordered');
    out.push({
      id: 'call', from,
      sfx: [[0.15, 'ring', 0.5], [tOrd, 'thud', 0.8]],
      render(t, ctx) {
        let s = chairmanOffice({ t: t + 12, winX: 340, winY: 600, winW: 560, winH: 560, clock: false });
        const up = ramp(t, 0.05, 0.35, ease.out), slam = t > tOrd;
        s += at({ x: 600, y: 1640, s: 2.7 }, lee({ ...idle(t, 1), face: -0.35, lookX: -0.3, lookY: 0.1, mood: 'angry', talk: t > 0.35 ? talk(t, 7) : 0, legs: false,
          armR: [70, lerp(-150, -356, up)], armL: slam ? [-150, -190 + 10 * Math.exp(-(t - tOrd) * 8)] : [-120, -200],
          holdR: up > 0.3 ? at({ x: -6, y: -6, r: 28 }, rect(-16, -70, 32, 140, { fill: '#3a3942', r: 14 }) + rect(-24, -84, 48, 36, { fill: '#3a3942', r: 10 }) + rect(-24, 50, 48, 36, { fill: '#3a3942', r: 10 })) : '' }));
        s += at({ x: 540, y: 1390 }, rect(-700, 0, 1400, 600, { fill: '#5a311d', stroke: 'none' }) + rect(-700, -30, 1400, 40, { fill: '#6e3f26' }));
        s += at({ x: 180, y: 1380, s: 1.4 }, deskPhone({ lifted: up }));
        if (up > 0.3) { const hx = 600 + 70 * 2.7, hy = 1640 - 356 * 2.7 + 140, bx = 230, by = 1330; let d = `M${bx},${by}`; for (let i = 1; i <= 24; i++) { const u = i / 24, x = lerp(bx, hx, u), y = lerp(by, hy, u) + Math.sin(u * Math.PI) * 120; d += ` L${x + Math.sin(i * 2.2) * 12},${y + Math.cos(i * 2.2) * 12}`; } s += path(d, { sw: 6 }); }
        s += at({ x: 180, y: 1300 }, impact(clamp((t - tOrd) / 0.35), { r0: 70, r1: 170 }));
        return zc(tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear), 520, 900, 0, shake(t, tOrd, 10, 0.35), s);
      },
    });
  }

  // 9. returns: the factory's loading dock. On "recalled" crates of phones come back off a lorry and tip onto a heap.
  {
    const from = n.word('L6', 'recalled') - 0.12, w = W_(from), tR = w('L6', 'recalled');
    out.push({
      id: 'returns', from,
      sfx: [[0.05, 'whoosh', 0.6], [0.45, 'thud', 0.5], [0.5, 'crunch', 0.6], [0.75, 'splash', 0.25]],
      render(t, ctx) {
        let s = factoryYard({ t: t + 20, floorY: 1150, banner: null });
        // the lorry backs in from the right
        const tx = lerp(1250, 820, ramp(t, 0, 0.45, ease.out));
        const tip = ramp(t, 0.45, 0.9, ease.inOut);
        let lorry = rect(-40, -330, 360, 250, { fill: '#e9e4d8', r: 14 }) + rect(10, -300, 120, 100, { fill: '#a9cbd8', r: 8, sw: 5 }) + rect(-60, -110, 400, 40, { fill: C.grey4, r: 6 });
        lorry += circle(40, -60, 56, { fill: C.grey6 }) + circle(40, -60, 22, { fill: C.grey3, sw: 5 }) + circle(260, -60, 56, { fill: C.grey6 }) + circle(260, -60, 22, { fill: C.grey3, sw: 5 });
        // the tipping bed (pivot at its back-left corner)
        let bed = rect(-560, -200, 520, 170, { fill: '#2c6e8f', r: 8 }) + line(-560, -150, -40, -150, { sw: 4, op: 0.4 });
        for (let i = 0; i < 6; i++) bed += at({ x: -500 + i * 80, y: -220, r: (rnd(i) - 0.5) * 40, s: 0.45 }, phone95({ w: 120, label: '' }));
        lorry = at({ x: -40, y: -70, r: -tip * 28 }, at({ x: 40, y: 70 }, bed)) + lorry;
        // heap growing on the ground
        const heapH = lerp(150, 330, ramp(t, 0.6, 1.6, ease.out));
        s += at({ x: 300, y: 1330 }, phonePile({ w: 640, h: heapH, seed: 8, scale: 1.4, density: 0.5 }));
        // phones tumbling from the bed
        for (let i = 0; i < 12; i++) {
          const t0 = 0.6 + i * 0.08, p = clamp((t - t0) / 0.55); if (p <= 0 || p >= 1) continue;
          const x = lerp(tx - 520, 300 + (rnd(i) - 0.5) * 400, p), y = lerp(1150 - 230, 1330 - heapH * 0.6, p) - Math.sin(p * Math.PI) * 120;
          s += at({ x, y, r: p * 300 * (rnd(i * 3) - 0.5), s: 0.5 }, phone95({ w: 120, label: '' }));
        }
        s += at({ x: tx, y: 1330 }, lorry);
        return zc(tween(t, 0, ctx.dur, 1.06, 1.12, ease.linear), 560, 1000, 0, shake(t, 0.45, 7, 0.3), s);
      },
    });
  }

  // 10. gather: the Gumi factory yard in daylight, the heap in the middle; on "2,000" the rows fill with workers.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tM = w('L7', 'March'), tG = w('L7', 'Gumi'), tN = w('L7', '2,000'), tOut = w('L7', 'gathered');
    out.push({
      id: 'gather', from,
      sfx: [[tG, 'swish', 0.5], [tN, 'pop', 0.5], [tN + 0.2, 'pop', 0.5], [tN + 0.4, 'pop', 0.5], [tOut, 'cheer', 0.25]],
      render(t, ctx) {
        let s = factoryYard({ t: t + 30, floorY: 1000, banner: BANNER, bannerSize: 46, bannerDy: 115 });
        s += at({ x: 540, y: 1100, s: 0.56 }, phonePile({ w: PILE.w, h: PILE.h, seed: 3, scale: 1.7, density: 0.42 }));
        // rows of workers filling up from the back row to the front
        const rows = [[1170, 0.5, 9], [1300, 0.6, 8], [1450, 0.72, 7], [1620, 0.86, 6], [1820, 1.0, 5]];
        rows.forEach(([y, sc, cnt], r) => {
          for (let i = 0; i < cnt; i++) {
            const k = r === 4 ? 1 : pop(t, tN - 0.3 + (3 - r) * 0.14 + i * 0.03, 0.28);
            const x = 540 + (i - (cnt - 1) / 2) * (1180 / cnt);
            if (k > 0) s += at({ x, y: y + (1 - k) * 60, s: sc }, backWorker({ jacket: JACKET, hair: (i + r) % 3 === 1 ? 'bob' : 'short', sway: Math.sin(t * 1.2 + i + r) * 2, bob: Math.sin(t * 2 + i * 1.3) * 2 }));
          }
        });
        return zc(tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), 540, 820, 0, 0, s);
      },
    });
  }

  // 11. bands: close on three workers, front on, tying their headbands; on "Quality First" they set their jaws.
  {
    const from = n.start('L8') - 0.1, w = W_(from), tQ = w('L8', 'Quality'), tF = w('L8', 'First');
    out.push({
      id: 'bands', from,
      sfx: [[0.1, 'swish', 0.5], [tQ, 'stamp', 0.6], [tF, 'rise', 0.4]],
      render(t, ctx) {
        let s = factoryYard({ t: t + 40, floorY: 1220, banner: null, smokeStack: false });
        const set = t > tQ;
        const people = [[200, 1690, 1.75, 0, 2], [880, 1690, 1.75, 3, 3], [540, 1800, 2.2, 1, 0]];
        for (const [x, y, sc, wi, seed] of people) {
          const k = pop(t, (x === 540 ? tQ : tQ + 0.12) - 0.05, 0.3);
          s += at({ x, y, s: sc }, worker(workers[wi], { ...idle(t, seed), face: (540 - x) / 900, lookX: (540 - x) / 500, mood: set ? 'determined' : 'neutral',
            armL: set ? 'down' : 'head', armR: set ? (x === 540 ? 'hip' : 'down') : 'head' }, { band: k > 0 ? BAND : '', bandColor: '#fbf8f0' }));
        }
        return zc(tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), 540, 900, 0, 0, s);
      },
    });
  }

  // 12. mountain: the camera tilts up from the crowd's heads to the top of the heap; phones still tumble down it.
  {
    const from = n.start('L9') - 0.1, w = W_(from), tMo = w('L9', 'mountain'), tN = w('L9', '150,000');
    out.push({
      id: 'mountain', from,
      sfx: [[tMo - 0.2, 'rise', 0.6], [tN, 'thud', 0.5], [tN + 0.3, 'tick', 0.4]],
      render(t, ctx) {
        const pw = 1500, ph = 1500;
        let s = factoryYard({ t: t + 50, floorY: 600, banner: null, hall: false });
        s += at({ x: 540, y: 1700 }, phonePile({ w: pw, h: ph, seed: 11, scale: 2.0, density: 0.22 }));
        for (let i = 0; i < 10; i++) {
          const t0 = tN - 0.2 + i * 0.16, p = clamp((t - t0) / 0.9); if (p <= 0 || p >= 1) continue;
          const x = 540 + (rnd(i * 2) - 0.5) * 300 + (rnd(i) > 0.5 ? 1 : -1) * p * 380;
          const y = 1700 + pileTop(x - 540, pw, ph) - 40;
          s += at({ x, y, r: p * 540 * (rnd(i * 5) > 0.5 ? 1 : -1), s: 0.6 }, phone95({ w: 120, label: '' }));
        }
        for (let i = 0; i < 7; i++) s += at({ x: 20 + i * 180, y: 2200 + (i % 2) * 40, s: 1.3 }, backWorker({ jacket: JACKET, hair: i % 3 === 1 ? 'bob' : 'short', sway: Math.sin(t + i) * 2 }));
        // tilt: start low on the heads, end high on the summit
        const fy = keys(t, [[0, 1500], [tMo + 0.2, 1500], [ctx.dur, 760, ease.inOut]]);
        return cam({ zoom: tween(t, 0, ctx.dur, 1.12, 1.0, ease.inOut), fx: 540, fy }, s);
      },
    });
  }
  return out;
}
