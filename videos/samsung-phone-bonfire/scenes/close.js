// Shots for L10-L15: smash, ignite, tears, message, korea, world, loop.
import { W, H, C, INK, at, cam, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, poly, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst, spotBeam } from '../../../engine/props/stagecraft.js';
import { poster, PILE, BANNER } from './shared.js';
import { factoryYard, chairmanOffice, rankingHall } from '../props/sets.js';
import { phone95, phonePile, pileTop, fire, fireGlow, smoke, hammer, impact, smartphone, rivalPhone, podium, crown } from '../props/phones.js';
import { lee, worker, backWorker } from '../props/lee.js';
import { leeAtDesk } from './open.js';
import { BAND } from './mid.js';
import { workers, engineer, JACKET } from '../cast.js';

const zc = (zoom, fx, fy, dx = 0, dy = 0, ...kids) => cam({ zoom, fx: fx - dx / zoom, fy: fy - dy / zoom, dx: fx - W / 2, dy: fy - H / 2 }, ...kids);

// small table flag of South Korea (a picture sign, no lettering). Origin = bottom of the pole.
export function krFlag({ w = 150, t = 0, pole = 200 } = {}) {
  const h = w * 0.66, rip = Math.sin(t * 3) * 4;
  let f = rect(0, 0, w, h, { fill: '#fbf8f0', sw: 5 });
  const r = h * 0.25, cx = w / 2, cy = h / 2;
  f += path(`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} A${r / 2},${r / 2} 0 0 1 ${cx},${cy} A${r / 2},${r / 2} 0 0 0 ${cx - r},${cy} Z`, { fill: '#cd2e3a', stroke: 'none' });
  f += path(`M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy} A${r / 2},${r / 2} 0 0 1 ${cx},${cy} A${r / 2},${r / 2} 0 0 0 ${cx - r},${cy} Z`, { fill: '#0047a0', stroke: 'none' });
  f += circle(cx, cy, r, { sw: 3 });
  for (const [dx, dy, a] of [[-1, -1, 56], [1, 1, 56], [1, -1, -56], [-1, 1, -56]]) {
    let bars = ''; for (let i = 0; i < 3; i++) bars += rect(-w * 0.07, -h * 0.1 + i * h * 0.08, w * 0.14, h * 0.05, { fill: INK, stroke: 'none' });
    f += at({ x: cx + dx * w * 0.3, y: cy + dy * h * 0.3, r: a }, bars);
  }
  return line(0, 0, 0, -pole, { sw: 7 }) + circle(0, -pole - 6, 8, { fill: C.yellow, sw: 4 }) + at({ x: 0, y: -pole, skew: rip * 0.5 }, f);
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 13. smash: two workers at the foot of the heap bring sledgehammers down on rows of phones; bits fly.
  {
    const from = n.start('L10') - 0.1, w = W_(from), tH = w('L10', 'hammers'), tEnd = w('L10', 'then');
    out.push({
      id: 'smash', from,
      // every hammer hit that is seen breaks phones with a plastic crunch (owner, 2026-12-08: not the plain thud); hits after
      // the cut to the fire are not seen, so they are not heard either
      sfx: [[0.3, 0.6], [tH, 1], [tH + 0.45, 0.9], [tH + 0.9, 0.85], [tH + 1.35, 0.7]].filter(([x]) => x < n.word('L10', 'then') - 0.12 - from).map(([x, g]) => [x, 'crunch', g]),
      render(t, ctx) {
        let s = factoryYard({ t: t + 60, floorY: 1000, banner: null });
        s += at({ x: 540, y: 1120 }, phonePile({ w: 1100, h: 330, seed: 5, scale: 1.5, density: 0.45, smash: 0.6 }));
        // phones laid out on the ground in front
        const hits = [0.3, tH, tH + 0.45, tH + 0.9, tH + 1.35].filter(x => x < ctx.dur);
        const lastHit = (side) => { let h = -9; hits.forEach((x, i) => { if ((i % 2 === 0) === (side < 0) && t >= x) h = x; }); return h; };
        let ground = '';
        for (let i = 0; i < 5; i++) { const x = 330 + i * 105, y = 1035 + (i % 2) * 10; ground += at({ x, y, r: 80 + (rnd(i) - 0.5) * 30, s: 0.55 }, phone95({ w: 120, label: '', broken: t > 0.3 + (i % 4) * 0.4 ? 1 : 0 })); }
        s += rect(290, 1055, 500, 40, { fill: C.wood, r: 6 }) + rect(310, 1095, 460, 470, { fill: C.woodDark }) + line(310, 1250, 770, 1250, { sw: 5, op: 0.4 }) + line(310, 1410, 770, 1410, { sw: 5, op: 0.4 }) + ground;
        // the two workers, swinging alternately (hammer angle: raised behind the head -> down on the ground)
        for (const [side, wi, x0] of [[-1, 3, 200], [1, 0, 880]]) {
          const h0 = lastHit(side), next = hits.find((x, i) => (i % 2 === 0) === (side < 0) && x > t) ?? 99;
          let down = 0;
          if (t >= h0 && t < h0 + 0.15) down = 1; else if (t < h0 + 0.42) down = 1 - ramp(t, h0 + 0.15, h0 + 0.42);
          if (next - t < 0.2) down = Math.max(down, ramp(t, next - 0.2, next, ease.in));
          const ang = side < 0 ? lerp(-30, 80, down) : lerp(30, -80, down);
          const hand = [-side * lerp(10, 40, down), lerp(-430, -230, down)];
          const ham = at({ r: ang }, hammer({ len: 180 }));
          s += at({ x: x0, y: 1500, s: 1.75 }, worker(workers[wi], { ...idle(t, wi), face: -side * 0.4, lookX: -side * 0.6, lookY: 0.6, mood: 'determined', armR: hand, armL: [hand[0] - side * 30, hand[1] + 30], holdR: ham }, { band: BAND }));
          const hitA = (side < 0 ? 80 : -80) * Math.PI / 180, hx = x0 + (-side * 40 + Math.sin(hitA) * 200) * 1.75, hy = 1500 + (-230 - Math.cos(hitA) * 200) * 1.75;
          if (t - h0 < 0.5 && h0 > 0 && h0 <= t) {
            const p = (t - h0) / 0.5;
            s += at({ x: hx, y: hy }, impact(p, { r0: 40, r1: 150, color: C.yellow }));
            for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (rnd(h0 * 10 + i) - 0.5) * 2.4, d = 220 * p; s += at({ x: hx + Math.cos(a) * d, y: hy + Math.sin(a) * d + 300 * p * p, r: p * 400 * (rnd(i) - 0.5) }, rect(-14, -8, 28, 16, { fill: i % 2 ? '#3b3d47' : PHONE_LCD, r: 3, sw: 4 })); }
          }
        }
        return zc(tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear), 540, 1000, 0, shake(t, lastHit(-1) > lastHit(1) ? lastHit(-1) : lastHit(1), 8, 0.25), s);
      },
    });
  }
  const PHONE_LCD = '#a9c48a';

  // 14. ignite: a burning torch arcs onto the heap on "set", and on "fire" the whole mountain goes up.
  {
    const from = n.word('L10', 'then') - 0.12, w = W_(from), tS = w('L10', 'set'), tF = w('L10', 'fire');
    out.push({
      id: 'ignite', from,
      sfx: [[tS - 0.1, 'swish', 0.7], [tF - 0.05, 'whoosh', 1], [tF, 'boom', 0.8]],
      render(t, ctx) {
        const k = keys(t, [[0, 0], [tS - 0.05, 0], [tF - 0.1, 0.35], [tF + 0.3, 1.15, ease.back], [ctx.dur, 1.0]]);
        let s = poster({ clock: t + 15, k, zoom: tween(t, 0, ctx.dur, 1.12, 1.0, ease.out), fy: 920 });
        const p = clamp((t - (tS - 0.15)) / Math.max(0.3, tF - tS));
        if (p > 0 && p < 1) {
          const x = lerp(1150, 560, p), y = lerp(1500, 760, p) - Math.sin(p * Math.PI) * 420;
          s += at({ x, y, r: p * 540 }, rect(-10, -70, 20, 140, { fill: '#8a5a3a', r: 6, sw: 5 }) + at({ y: -70 }, fire(t, { w: 70, h: 110, k: 1, n: 2, sw: 5, embers: false })));
        }
        return s;
      },
    });
  }

  // 15. tears: close on an engineer, the fire's light on his face, tears running; another wipes her eyes behind him.
  {
    const from = n.start('L11') - 0.1, w = W_(from), tB = w('L11', 'built'), tT = w('L11', 'tears');
    out.push({
      id: 'tears', from,
      sfx: [[tT, 'fail', 0.25]],
      render(t, ctx) {
        let s = factoryYard({ t: t + 70, floorY: 1100, dusk: 0.9, banner: null });
        s += at({ x: 540, y: 1120 }, fireGlow(1200, 900, 1), phonePile({ w: 1500, h: 700, seed: 6, scale: 1.8, density: 0.3, burn: 0.5 }), fire(t, { w: 1400, h: 900, seed: 9, base: (x) => pileTop(x, 1500, 700) * 0.7 }));
        s += rect(-300, -300, W + 600, H + 600, { fill: '#ff8a3a', stroke: 'none', op: 0.12 });
        s += at({ x: 870, y: 1700, s: 1.7 }, worker(workers[1], { ...idle(t, 6), face: -0.3, lookY: 0.3, mood: 'sad', eyes: t > 0.6 ? 'closed' : undefined, armL: 'face', armR: 'down', tear: 1 }, { band: BAND }));
        const cry = t > tB;
        s += at({ x: 430, y: 1820, s: 2.4 }, worker(engineer, { ...idle(t, 2), face: 0.1, lookX: 0.2, lookY: -0.4, mood: 'sad', mouth: cry ? 'wavy' : 'frown', tear: cry ? 1 : 0, armL: 'down', armR: 'chest' }, { band: BAND }));
        // tears dropping on "tears"
        if (t > tT - 0.1) for (let i = 0; i < 4; i++) {
          const ph = ((t - tT + i * 0.25) % 1 + 1) % 1, side = i % 2 ? 1 : -1;
          s += at({ x: 430 + side * 2.4 * 38, y: 1820 - 2.4 * 340 + ph * 240, s: 1.6 * (1 - ph * 0.4) }, path('M0,-14 q-12,20 0,28 q12,-8 0,-28 Z', { fill: '#9fd3ee', sw: 4 }));
        }
        // flickering firelight on the faces
        s += rect(-300, -300, W + 600, H + 600, { fill: '#ffb347', stroke: 'none', op: 0.05 + 0.03 * wob(t, 6, 1) });
        return zc(tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), 460, 1000, 0, 0, s);
      },
    });
  }

  // 16. message: back in his office the chairman holds up a broken phone; on "burns" it bursts into flame in his hand.
  {
    const from = n.start('L12') - 0.1, w = W_(from), tJ = w('L12', 'junk'), tB = w('L12', 'burns'), tA = w('L12', 'again', 1);
    out.push({
      id: 'message', from,
      sfx: [[tJ, 'swish', 0.5], [tB, 'whoosh', 0.8], [tA, 'boom', 0.4]],
      render(t, ctx) {
        let s = chairmanOffice({ t: t + 80, winX: 560, winY: 560, winW: 700, winH: 520 });
        const lift = ramp(t, tJ - 0.25, tJ + 0.1, ease.back);
        const ph = [lerp(80, 150, lift), lerp(-150, -215, lift)];
        const burnK = ramp(t, tB - 0.05, tB + 0.3, ease.back);
        const held = '';
        s += leeAtDesk(t, { face: 0.15, lookX: 0.1, lookY: 0.05, mood: t > tB ? 'determined' : 'angry', talk: t < tB + 0.2 ? talk(t, 4) * 0.7 : 0, armR: ph, armL: 'table', holdR: held, brow: 8 }, { x: 440, s: 2.15 });
        const fx = 790, fy = 990;
        s += at({ x: fx, y: fy, r: 6 }, phone95({ w: 110, broken: 1, label: '' }));
        if (burnK > 0) s += at({ x: fx, y: fy + 40 }, fireGlow(260, 300, burnK), fire(t, { w: 230, h: 300, k: burnK, n: 3, seed: 13 }));
        return zc(tween(t, 0, ctx.dur, 1.02, 1.1, ease.linear), 560, 760, 0, shake(t, tB, 6, 0.3), s);
      },
    });
  }

  // 17. korea: August 1995, two phones ride rising columns of sales; Samsung's passes the rival's on "passed",
  //     and a small Korean flag pops on top of the winner on "Korea".
  {
    const from = n.start('L13') - 0.1, w = W_(from), tAu = w('L13', 'August'), tP = w('L13', 'passed'), tM = w('L13', 'Motorola'), tK = w('L13', 'Korea');
    out.push({
      id: 'korea', from,
      sfx: [[0.1, 'rise', 0.5], [tP, 'whoosh', 0.7], [tM, 'pop', 0.5], [tK, 'ding', 0.8], [tK + 0.1, 'cheer', 0.5]],
      render(t, ctx) {
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#f1e6cc', stroke: 'none' });
        // a shop wall: shelves with phone boxes
        for (const y of [380, 620]) { s += rect(-300, y, W + 600, 24, { fill: C.wood, sw: 5 }); for (let x = -260; x < 1300; x += 130) s += at({ x, y }, rect(-50, -110, 100, 110, { fill: ['#c8323a', '#2c4a78', '#e9e2d2'][Math.abs(x / 130 | 0) % 3], sw: 5, r: 4 })); }
        s += rect(-300, 1230, W + 600, 900, { fill: '#9c8f7c', stroke: 'none' }) + line(-300, 1230, W + 300, 1230);
        // columns
        const sam = keys(t, [[0, 220], [tP - 0.3, 330], [tP + 0.3, 520, ease.out], [ctx.dur, 540]]);
        const mot = keys(t, [[0, 440], [tP, 450], [tP + 0.4, 380, ease.inOut], [ctx.dur, 370]]);
        const col = (x, h, color, top) => rect(x - 130, 1230 - h, 260, h, { fill: color, r: 6 }) + line(x - 100, 1230 - h + 30, x - 100, 1200, { stroke: 'rgba(255,255,255,0.35)', sw: 8 }) + at({ x, y: 1230 - h - 160 }, top);
        s += col(330, mot, '#8d8a92', rivalPhone({ w: 130, body: '#4b4f58', label: '' }));
        s += col(750, sam, C.blueDark, phone95({ w: 130 }));
        if (t > tP) s += at({ x: 540, y: 600 - (t - tP) * 30, op: 1 - clamp((t - tP - 0.5) / 0.4) }, path('M-120,0 L120,-60', { sw: 9 }) + path('M80,-80 L120,-60 L95,-20', { sw: 9 }));
        const fk = pop(t, tK - 0.05, 0.35);
        if (fk > 0) s += at({ x: 750 + 100, y: 1230 - sam, s: fk }, krFlag({ w: 130, t, pole: 170 }));
        if (fk > 0) for (const [dx, dy, d] of [[-170, -120, 0], [150, -60, 0.1], [-120, 120, 0.2]]) { const k = popInOut(t, tK + d, tK + d + 0.7); if (k) s += at({ x: 750 + dx, y: 1230 - sam - 160 + dy, s: k }, sparkle(26)); }
        return zc(tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), 540, 880, 0, 0, s);
      },
    });
  }

  // 18. world: 2012, a big hall with a globe and the winners' podium. Nokia's phone stands on top; on "passed"
  //     Samsung's smartphone takes the top step; on "biggest" a crown and confetti.
  {
    const from = n.start('L14') - 0.1, w = W_(from), tY = w('L14', '2012'), tN = w('L14', 'Nokia'), tP = w('L14', 'passed'), tB = w('L14', 'biggest');
    out.push({
      id: 'world', from,
      sfx: [[tY, 'pop', 0.5], [tN, 'ding', 0.4], [tP, 'whoosh', 0.8], [tP + 0.4, 'thud', 0.6], [tB, 'cheer', 0.8], [tB, 'sparkle', 0.6]],
      render(t, ctx) {
        let s = rankingHall({ t });
        // globe
        const gr = 300, rot = t * 30;
        let globe = circle(0, 0, gr, { fill: '#4a7fc1', sw: 8 });
        for (const [x0, y0, sc] of [[-120, -80, 1], [90, 40, 0.8], [180, -150, 0.6], [-60, 160, 0.7]]) {
          const xx = ((x0 + rot + 600) % 900) - 450; if (Math.abs(xx) > gr - 40) continue;
          globe += at({ x: xx, y: y0, s: sc * Math.cos(xx / gr) }, path('M-70,-30 C-40,-70 30,-60 60,-20 C80,20 30,60 -10,50 C-50,60 -90,20 -70,-30 Z', { fill: '#76b82a', sw: 5 }));
        }
        globe += path(`M${-gr},0 H${gr} M0,${-gr} V${gr}`, { stroke: 'rgba(255,255,255,0.2)', sw: 4 }) + ellipse(0, 0, gr * 0.5, gr, { stroke: 'rgba(255,255,255,0.2)', sw: 4 }) + circle(0, 0, gr, { sw: 8 });
        s += at({ x: 540, y: 560 }, globe);
        s += at({ x: 280, y: 300 }, spotBeam({ len: 1000, w0: 60, w1: 360, op: 0.15, pool: false })) + at({ x: 800, y: 300 }, spotBeam({ len: 1000, w0: 60, w1: 360, op: 0.15, pool: false }));
        s += at({ x: 540, y: 1260 }, podium({ w: 960, h1: 290, color: '#e9e2d2', trim: '#c8323a' }));
        // Nokia stands on the top step (it led since 1998), Samsung on step 2; on "passed" Samsung hops up and
        // knocks Nokia down onto step 2.
        const sw = ramp(t, tP - 0.05, tP + 0.4, ease.inOut), hop = Math.sin(sw * Math.PI) * 260;
        const fall = ramp(t, tP + 0.1, tP + 0.45, ease.in);
        const nx = lerp(540, 220, fall), ny = lerp(1260 - 290, 1260 - 290 * 0.66, fall) - 170 - Math.sin(fall * Math.PI) * 60;
        const sx = lerp(220, 540, sw), sy = lerp(1260 - 290 * 0.66, 1260 - 290, sw) - 175 - hop;
        const nk = pop(t, 0, 0.3), sk = pop(t, 0.1, 0.3);
        const nBump = t > tN && t < tN + 0.35 ? Math.sin((t - tN) / 0.35 * Math.PI) * 20 : 0;
        s += at({ x: nx, y: ny - nBump, s: nk, r: lerp(0, -18, fall) }, rivalPhone({ w: 150, body: '#3b6fb0', label: 'NOKIA' }));
        s += at({ x: sx, y: sy, s: sk }, smartphone({ w: 165, glow: ramp(t, tB - 0.1, tB + 0.3) * 0.8, screen: circle(0, 0, 30, { fill: 'rgba(255,255,255,0.35)', stroke: 'none' }) }));
        if (fall > 0 && fall < 1) s += at({ x: 380, y: 860 }, impact(fall, { r0: 40, r1: 130, color: C.yellow }));
        const ck = pop(t, tB - 0.05, 0.35);
        if (ck > 0) s += at({ x: sx, y: sy - 200 - 10 * Math.sin(t * 4), s: ck, r: -8 }, crown({ w: 150 }));
        if (t > tB) s += at({ x: 540, y: 700 }, confettiBurst(t - tB, { n: 50, seed: 3 }));
        return zc(tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), 540, 900, 0, shake(t, tP + 0.4, 8, 0.3), s);
      },
    });
  }

  // 19. loop: "All because..." back to the poster; the last frame is exactly the first frame.
  {
    const from = n.start('L15') - 0.1;
    const total = Math.max(n.duration, n.end('L15') + 0.25), lastT = (Math.ceil(total * 30) - 1) / 30;
    out.push({
      id: 'loop', from,
      sfx: [[0.05, 'whoosh', 0.5]],
      render(t, ctx) {
        const clock = ctx.T - lastT;          // 0 on the very last frame, like frame 0
        const z = keys(clock, [[-1.5, 1.08], [-0.6, 1.0, ease.inOut], [0, 1.0]]);
        return poster({ clock, k: 1, zoom: z, fy: 950 });
      },
    });
  }
  return out;
}
