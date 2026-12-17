// The hook (poster, L1), the blame (L2) and the loop back (L15): one set. The quote board glows red over Google's
// office, the boss clutches his head, coins pour out of the cracked G coin jar. In L2 the culprit peeks out from
// behind the jar: Google's own AI, a coin in its teeth.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, flat, text, tween, ramp, keys, pop, shake, wob, rnd, ease, clamp, lerp, zoomAt, cam } from '../../../engine/core.js';
import { person, idle, tone } from '../../../engine/character.js';
import { plant } from '../../../engine/props/office.js';
import { sparkle, spotBeam } from '../../../engine/props/stagecraft.js';
import { officeRoom, colourStripes, coinJar, flyCoin, quoteBoard } from '../props/sets.js';
import { googleSign } from '../props/logos.js';
import { aiBot } from '../props/bot.js';
import { boss } from '../cast.js';

const JAR = { x: 770, y: 1222, s: 1.22 };      // jar bottom centre
const CRACK = { x: 770 - 112, y: 1222 - 200 }; // where the coins pour out (left side of the jar)

// the jar's crack: zig-zag lines on the glass, around the jar's own origin
function crack(k = 1) {
  return path('M-150,-170 L-118,-200 L-96,-176 L-70,-214 L-40,-188 M-118,-200 L-130,-246 M-96,-176 L-104,-130 L-80,-100', { sw: 5, stroke: '#ffffff', op: 0.95 * k }) +
    path('M-150,-170 L-118,-200 L-96,-176 L-70,-214 L-40,-188 M-118,-200 L-130,-246 M-96,-176 L-104,-130 L-80,-100', { sw: 2, stroke: INK, op: 0.6 * k });
}
// coins pouring from the crack to the floor and rolling away: periodic in t so the poster can repeat exactly
function pour(t, { n = 14, burst = 0 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const per = 1.1 + rnd(i) * 0.5, u = (((t / per) + rnd(i + 7)) % 1 + 1) % 1;
    const x = CRACK.x - u * (120 + rnd(i + 3) * 260), y = CRACK.y + u * u * 260 - Math.sin(u * Math.PI) * (40 + rnd(i) * 40);
    if (y < 1236) s += at({ x, y }, flyCoin(22, t * 1.3 + i * 0.17));
  }
  if (burst > 0) for (let i = 0; i < 16; i++) {
    const a = -Math.PI * (0.55 + rnd(i + 40) * 0.8), v = 500 + rnd(i + 50) * 700, tt = burst;
    const x = CRACK.x + Math.cos(a) * v * tt, y = CRACK.y + Math.sin(a) * v * tt + 1400 * tt * tt;
    if (y < 1300) s += at({ x, y }, flyCoin(24, tt * 3 + i));
  }
  return s;
}
// the heap of coins on the floor under the crack
function heap() {
  let s = '';
  for (let i = 0; i < 26; i++) { const x = 470 + rnd(i + 90) * 300, y = 1226 + rnd(i + 91) * 26; s += ellipse(x, y, 26, 10, { fill: i % 3 ? '#f4c43a' : '#e8b23a', sw: 4, stroke: '#7a5410' }); }
  return s;
}

// The whole set. st = { t, flash, burst, bossMood, bossLook, bot (0..1 peek), botGlow, spot, point }
export function crashSet(st) {
  const t = st.t;
  let s = officeRoom({ wall: '#33395a', wall2: '#2c3150', floor: '#5a4c4a', floorY: 1240 });
  s += colourStripes(258, { h: 12, gap: 6 });
  // red alarm wash from the board
  s += `<circle cx="540" cy="520" r="520" fill="#ff4a3a" opacity="${0.18 + 0.1 * (st.flash || 0) + 0.04 * Math.sin(t * 6)}" filter="url(#glow)"/>`;
  s += at({ x: 540, y: 470 }, quoteBoard({ w: 860, h: 300, ticker: 'GOOGL', ch: -12.6, flash: 0.5 + 0.5 * (st.flash || 0) + 0.25 * Math.sin(t * 6) }));
    s += at({ x: 1010, y: 1240 }, plant({ h: 480, sway: Math.sin(t * 1.3) }));
  if (st.spot > 0) s += at({ x: 900, y: 170, r: 8 }, spotBeam({ len: 760, w0: 40, w1: 300, op: 0.25 * st.spot }));
  // the jar, cracked, and the heap
  s += heap();
  s += at({ x: JAR.x, y: JAR.y, s: JAR.s }, coinJar({ w: 300, h: 400, fill: 0.42 + 0.02 * Math.sin(t * 2) }) + crack(1));
  s += pour(t, { burst: st.burst || 0 });
  // the culprit, climbing up the front of the jar
  if (st.bot > 0) {
    const by = lerp(1100, 770, ramp(st.bot, 0, 1, ease.back));
    s += at({ x: 800 + Math.sin(t * 2) * 6, y: by + Math.sin(t * 3) * 6, r: lerp(20, -6, st.bot) }, aiBot({ r: 130, t, mood: 'guilty', mouth: 'coin', look: -0.8, lookY: 0.3, armL: [-150, -40], armR: [170, 40], glow: 0.6 * (st.botGlow || 0) }));
  }
  // the boss
  const m = st.bossMood || 'surprised';
  s += at({ x: 250, y: 1266, s: 1.5 }, person(boss, { ...idle(t, 2), face: st.bossFace ?? 0.15, lookX: st.bossLook ?? 0.2, lookY: -0.4, mood: m, mouth: m === 'surprised' ? 'gasp' : (m === 'angry' ? 'frown' : 'o'), wide: true,
    armL: st.point ? 'head' : 'head', armR: st.point ? 'point' : 'head', sweat: t + 10, stride: 0 }));
  return s;
}

export const POSTER = { zoom: 1.02, fx: 540, fy: 860 };

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: on "lost" the jar bursts more coins; on "trillion" the board flashes; on "one day" a hard shake.
  {
    const from = 0, w = W_(from);
    const tL = w('L1', 'lost'), tT = w('L1', 'trillion'), tO = w('L1', 'one');
    out.push({
      id: 'hook', from,
      sfx: [[tL, 'crunch', 0.8], [tL + 0.05, 'cash', 0.6], [tT, 'fail', 0.45], [tO, 'thud', 0.8]],
      render(t, ctx) {
        const flash = Math.max(1 - ramp(t, tT, tT + 0.6), 0) * (t > tT ? 1 : 0);
        const burst = t > tL && t < tL + 1.2 ? t - tL : 0;
        const z = tween(t, 0, ctx.dur, POSTER.zoom, POSTER.zoom + 0.05, ease.linear);
        return zoomAt({ zoom: z, fx: POSTER.fx, fy: POSTER.fy }, at({ x: shake(t, tO, 12, 0.4), y: shake(t, tO, 6, 0.4) }, crashSet({ t, flash, burst })));
      },
    });
  }

  // 2. blame: camera pushes toward the jar; on "blame" the AI peeks out with a coin in its teeth; on "AI" a spotlight
  //    hits it and the boss turns and points.
  {
    const from = n.start('L2') - 0.14, w = W_(from);
    const tB = w('L2', 'blame'), tG = w('L2', 'Google'), tA = w('L2', 'AI');
    out.push({
      id: 'blame', from,
      sfx: [[tB - 0.05, 'swish', 0.6], [tG, 'tick', 0.5], [tA, 'ding', 0.8], [tA + 0.05, 'sparkle', 0.6]],
      render(t, ctx) {
        const T = t + 2.6;               // keep the pour going from the hook
        const bot = ramp(t, tB - 0.1, tB + 0.35);
        const turned = t > tA - 0.1;
        const st = { t: T, bot, botGlow: ramp(t, tA, tA + 0.3), spot: ramp(t, tA - 0.05, tA + 0.15), bossFace: turned ? 0.6 : 0.15, bossLook: turned ? 1 : 0.2, bossMood: turned ? 'angry' : 'surprised', point: turned };
        let s = crashSet(st);
        if (t > tA) s += at({ x: 990, y: 560, s: pop(t, tA + 0.05) }, sparkle(34)) + at({ x: 640, y: 520, s: pop(t, tA + 0.15) }, sparkle(24));
        const z = lerp(1.06, 1.22, ramp(t, 0, ctx.dur, ease.inOut));
        return zoomAt({ zoom: z, fx: 700, fy: 820 }, at({ x: shake(t, tA, 7, 0.3) }, s));
      },
    });
  }

  // 15. loop: "Which is how..." the camera settles back to the poster framing; the last frame equals frame 0.
  {
    const from = n.start('L15') - 0.12;
    out.push({
      id: 'loop', from,
      sfx: [[0.05, 'whoosh', 0.5]],
      render(t, ctx) {
        const lastT = (Math.ceil((from + ctx.dur) * 30 - 1e-6) - 1) / 30 - from;
        const tp = t - lastT;            // 0 on the last frame, so the picture equals the hook's frame 0
        const z = lerp(POSTER.zoom + 0.08, POSTER.zoom, ramp(t, 0, ctx.dur - 0.25, ease.out));
        return zoomAt({ zoom: z, fx: POSTER.fx, fy: POSTER.fy }, crashSet({ t: tp }));
      },
    });
  }
  return out;
}
