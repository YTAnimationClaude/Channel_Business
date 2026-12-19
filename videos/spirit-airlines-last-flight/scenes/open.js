// Shots for L1-L7 and the loop (L17): poster, price, gate, court, again, fuel, buy, loop.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, poly, ease, clamp, lerp, zoomAt, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, execChair, plant, wallClock } from '../../../engine/props/office.js';
import { cheque } from '../../../engine/props/drama.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { coin } from '../../../engine/props/money.js';
import { payrollGauge } from '../../../engine/props/money.js';
import { washingtonOffice, deskFlag } from '../props/borrowed.js';
import { trump } from '../props/trump.js';
import { spiritPlane } from '../props/plane.js';
import { spiritSign, spiritWord, SPIRIT_YELLOW } from '../props/logos.js';
import { priceGauge, gate, departureBoard, seatRow, courtroom, bench, apronView, X0, XW } from '../props/sets.js';
import { boss, officials, judge, passengers, crew } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);
// a small yellow model plane on a stand (desk toy). Origin = base of the stand.
export const modelPlane = (s = 0.3, o = {}) => at({ s }, rect(-60, -40, 120, 40, { fill: '#3a3942', r: 8 }) + line(0, -40, 0, -260, { sw: 14 }) + at({ y: -150 }, spiritPlane({ gear: 0, ...o })));
// the $500 million cheque from the government
// wide enough that the amount box never covers the payer's name; unsigned (the deal was never signed)
export const bigCheque = (o = {}) => cheque({ w: 1000, h: 380, amount: '$500,000,000', payTo: 'SPIRIT', from: 'U.S. GOVERNMENT', words: 'five hundred million', num: '2026', sign: false, ...o });

// The poster: the Oval-style office, Trump behind his desk sliding the cheque toward Spirit's boss, who holds a yellow model
// plane. k 0..1 = how far the cheque has slid toward the boss. Used by the first shot and the loop (last frame = first).
export function posterScene(t, { k = 1, glow = 0, talkT = 0 } = {}) {
  let s = washingtonOffice({ t, winX: 690, winY: 520, winW: 400, winH: 480, flagX: 1010, shelfX: 120 });
  // Trump behind the desk, sliding the cheque across with his left arm
  s += at({ x: 700, y: 1150, s: 1.4 }, execChair({ color: '#3a2a22', top: 560 }));
  const cx = lerp(730, 630, k);
  s += at({ x: 700, y: 1130, s: 1.4 }, trump({ ...idle(t, 4), legs: false, face: -0.4, lookX: -0.8, lookY: 0.25, mood: 'happy', mouth: talkT > 0 ? undefined : 'smile', talk: talkT,
    armL: [(cx + 60 - 700) / 1.4, -40], armR: [100, -150] }));
  s += at({ x: 690, y: 1160 }, execDesk(760, 420));
  // the yellow model plane on the desk, right
  s += at({ x: 830, y: 1125 }, modelPlane(0.36, { lit: 0 }));
  // the cheque on the desk, sliding left toward the boss
  if (glow > 0) for (const [x, y, r] of [[-230, -110, 30], [230, -130, 24], [250, 100, 20]]) s += at({ x: cx + x, y: 1060 + y, s: glow }, sparkle(r));
  s += at({ x: cx, y: 1070, r: lerp(4, -6, k), s: 0.44 }, bigCheque());
  // Spirit's boss standing at left, yellow tie, worried
  s += at({ x: 232, y: 1560, s: 1.42 }, person(boss, { ...idle(t, 2), face: 0.5, lookX: 0.8, lookY: 0.4, mood: 'worried', mouth: 'wavy', sweat: 0.6 + t * 0.4,
    armL: 'down', armR: [110, -250] }));
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. poster. The cheque slides to the boss on "offered", sparkles on "$500 million".
  {
    const from = 0, w = W_(from);
    const tO = w('L1', 'offered'), tM = w('L1', '500');
    out.push({
      id: 'poster', from,
      sfx: [[tO, 'swish', 0.6], [tM, 'cash', 0.8], [tM + 0.1, 'sparkle', 0.5]],
      render(t, ctx) {
        const k = 1 - 0.35 * ramp(t, 0, tO - 0.05) + 0.35 * ramp(t, tO, tO + 0.45, ease.out);
        const s = posterScene(t, { k, glow: pop(t, tM), talkT: t > 0.1 && t < tO + 0.3 ? talk(t, 4) : 0 });
        return zoomAt({ zoom: push(t, ctx.dur, 1.14, 1.2), fx: 470, fy: 900 }, s);
      },
    });
  }

  // 2. price: on the desk, the yellow model plane; on "90" nine tenths of it is fenced off with a dashed line and the US
  //    flag goes up on that part; on "airline" a price tag swings from the nose. The boss sweats at left.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tP = w('L2', 'price'), t90 = w('L2', '90'), tA = w('L2', 'airline');
    out.push({
      id: 'price', from,
      sfx: [[tP, 'pop', 0.6], [t90 - 0.1, 'scribble', 0.6], [t90, 'ding', 0.7], [tA, 'stamp', 0.7]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#c9d3dc', stroke: 'none' });
        for (let x = -240; x < W + 260; x += 120) s += rect(x, -300, 4, 1200, { fill: 'rgba(255,255,255,0.35)', stroke: 'none' });
        s += rect(X0, 200, XW, 26, { fill: '#f1ece0', sw: 5 });
        // a framed portrait-less frame + window edge for depth
        s += at({ x: 880, y: 470 }, rect(-120, -150, 240, 300, { fill: '#c8a24a', r: 6 }) + rect(-96, -126, 192, 252, { fill: '#9fc07e', sw: 5 }) + path('M-96,60 C-40,20 40,40 96,0 V126 H-96 Z', { fill: '#86ad66', sw: 4 }));
        // desk top
        s += rect(X0, 1000, XW, 1200, { fill: '#6e3f26', stroke: 'none' }) + line(X0, 1000, X0 + XW, 1000);
        s += path(`M${X0},1090 H${X0 + XW}`, { stroke: 'rgba(0,0,0,0.15)', sw: 6 }) + rect(80, 1060, 920, 140, { fill: '#2f4a3a', sw: 5, r: 6 });
        // the plane on its stand
        const P = 1.0;
        let plane = spiritPlane({ gear: 0 });
        // dashed line across the fuselage at 10% from the tail, drawn on "90"
        const dl = ramp(t, t90 - 0.25, t90 + 0.05, ease.out);
        if (dl > 0) plane += line(-372, -200, -372, lerp(-200, -60, dl), { stroke: '#d4352c', sw: 8, dash: '16 12' });
        // a US flag planted on the big part
        const f = pop(t, tA, 0.4);
        if (f > 0) plane += at({ x: 120, y: -186, s: f * 1.0 }, deskFlag({ kind: 'us', t, pole: 300, w: 170, h: 110 }));
        // price tag hanging from the nose
        const tg = pop(t, t90, 0.35) * 1.5;
        if (tg > 0) {
          const sw = Math.sin((t - t90) * 6) * 12 * Math.exp(-(t - t90) * 1.5);
          plane += at({ x: 452, y: -112, r: 18 + sw, s: tg }, line(0, 0, 0, 90, { sw: 4 }) + at({ y: 90 }, path('M-70,0 L50,0 L80,50 L50,100 L-70,100 Z', { fill: '#fbf8f0', sw: 6 }) + circle(48, 50, 8, { fill: '#c9d3dc', sw: 4 }) + text('90%', -12, 70, { size: 56, font: 'marker', fill: C.red })));
        }
        s += at({ x: 600, y: 1020 }, rect(-70, -40, 140, 40, { fill: '#3a3942', r: 8 }) + line(0, -40, 0, -230, { sw: 16 }));
        s += at({ x: 600, y: 820, s: P * 0.92, r: -4 + wob(t, 0.5, 1) }, plane);
        // the boss, waist-up at left, sweating
        s += at({ x: 205, y: 1500, s: 2.3 }, person(boss, { ...idle(t, 2), legs: false, face: 0.6, lookX: 0.9, lookY: -0.1, mood: t > t90 ? 'surprised' : 'worried', mouth: t > t90 ? 'gasp' : 'wavy', wide: t > t90, sweat: t * 0.8, armL: 'down', armR: [130, -260] }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.08), fx: 600, fy: 820 }, at({ x: shake(t, tA, 6, 0.3) }, s));
      },
    });
  }

  // 3. gate: Spirit's gate by day. A yellow plane taxis past the windows on "yellow"; on "fees" a passenger forces a stuffed
  //    bag into the sizer and coins fly from him to the counter.
  {
    const from = n.start('L3') - 0.12, w = W_(from);
    const tY = w('L3', 'yellow'), tC = w('L3', 'cheap'), tF = w('L3', 'fees');
    const rows = [['ORLANDO', '6:05', 'ON TIME'], ['LAS VEGAS', '6:30', 'ON TIME'], ['FT LAUDERDALE', '6:45', 'ON TIME'], ['DETROIT', '7:10', 'ON TIME']];
    out.push({
      id: 'gate', from,
      sfx: [[tY - 0.3, 'whoosh', 0.6], [tC, 'ding', 0.5], [tF, 'cash', 0.8], [tF + 0.2, 'pop', 0.5]],
      render(t, ctx) {
        const px = tween(t, tY - 0.6, tY + 1.4, -0.75, 0.1, ease.out);
        let s = gate({ t, sky: 'day', board: departureBoard(rows), planes: [[-0.42, 0.62], [px, 0.78]] });
        // seats with a passenger waiting, far left
        s += at({ x: 150, y: 1560 }, seatRow(2));
        s += at({ x: 90, y: 1520, s: 1.25 }, person(passengers[0], { ...idle(t, 1), legs: 'sit', face: 0.3, lookX: 0.6, mood: 'neutral', armL: 'down', armR: [70, -230] }));
        // the gate agent behind the counter (right)
        s += at({ x: 860, y: 1215, s: 1.15 }, person(crew[3], { ...idle(t, 7), legs: false, face: -0.4, lookX: -0.7, lookY: 0.3, mood: 'smug', armL: t > tF ? [-120, -300] : 'down', armR: 'down', shadow: false }));
        s += at({ x: 820, y: 1210 }, rect(-200, -230, 400, 230, { fill: '#2a2932' }) + rect(-220, -250, 440, 30, { fill: SPIRIT_YELLOW, r: 6 }) + rect(-120, -190, 240, 90, { fill: '#3a3942', sw: 4, r: 6 }));
        // the bag sizer (yellow frame) in front of the counter; the passenger forces his bag into it on "fees"
        const sizer = rect(-90, -260, 180, 260, { stroke: SPIRIT_YELLOW, sw: 14 }) + rect(-90, -260, 180, 260, { stroke: INK, sw: 4 }) + line(-90, -130, 90, -130, { stroke: SPIRIT_YELLOW, sw: 6 });
        s += at({ x: 640, y: 1480 }, sizer);
        const bagIn = ramp(t, tF - 0.25, tF, ease.out), jig = t < tF - 0.25 ? Math.max(0, Math.sin(t * 9)) * ramp(t, tC, tC + 0.2) : 0;
        s += at({ x: lerp(500, 640, bagIn) + jig * 14, y: lerp(1330, 1460, bagIn), sx: lerp(1, 0.9, bagIn) }, rect(-80, -120, 160, 140, { fill: C.purple, r: 30 }) + rect(-40, -150, 80, 40, { stroke: INK, sw: 8, r: 14 }) + line(-60, -60, 60, -60, { sw: 4, op: 0.4 }));
        s += at({ x: 360, y: 1640, s: 1.45 }, person(passengers[1], { ...idle(t, 5), face: 0.5, lookX: 0.7, mood: t > tF ? 'surprised' : 'determined', mouth: t > tF ? 'o' : 'flat', armR: [150, -210], armL: [110, -230], stride: 0.3 }));
        // coins fly from him to the counter on "fees"
        for (let i = 0; i < 4; i++) {
          const k = ramp(t, tF + i * 0.08, tF + 0.5 + i * 0.08, ease.out);
          if (k > 0 && k < 1) s += at({ x: lerp(400, 760, k), y: lerp(1060, 990, k) - Math.sin(k * Math.PI) * 160 }, coin({ r: 26, spin: Math.cos(t * 12 + i) }));
        }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 900 }, s);
      },
    });
  }

  // 4. court (L4): the bankruptcy judge brings the gavel down on "bankrupt"; the Chapter 11 petition on the bench.
  //    5. again (L5): the boss walks out happy on "got out", then comes straight back with a second petition on "again".
  const judgeAt = (t, { g = 0, mood = 'neutral', look = 0.4, mouth } = {}) => {
    const gv = at({ r: lerp(-30, 60, g) }, rect(-7, -96, 14, 100, { fill: '#7a4a2c', sw: 5, r: 4 }) + rect(-40, -132, 80, 40, { fill: '#5c3a26', r: 10 }));
    return at({ x: 540, y: 980, s: 1.45 }, person(judge, { ...idle(t, 6), legs: false, face: look * 0.5, lookX: look, lookY: 0.4, mood, mouth, armR: [110, -230], holdR: gv, armL: [-90, -150] }));
  };
  const petition = (label = 'CHAPTER 11') => rect(-110, -70, 220, 140, { fill: '#fffdf6', sw: 5, r: 4 }) + text(label, 0, -18, { size: 34, font: 'print', fill: INK }) +
    line(-80, 20, 80, 20, { sw: 3, op: 0.4 }) + line(-80, 42, 60, 42, { sw: 3, op: 0.4 });
  {
    const from = n.start('L4') - 0.12, w = W_(from);
    const tN = w('L4', 'November'), tB = w('L4', 'bankrupt');
    out.push({
      id: 'court', from,
      sfx: [[tN, 'swish', 0.5], [tB, 'stamp', 1.0]],
      render(t, ctx) {
        const g = ramp(t, tB - 0.12, tB, ease.in) * (1 - ramp(t, tB + 0.3, tB + 0.7));
        let s = courtroom({ t });
        s += at({ x: 120, y: 1250 }, deskFlag({ kind: 'us', t, pole: 700, w: 220, h: 140 }));
        s += judgeAt(t, { g, mood: t > tB ? 'determined' : 'neutral', look: 0.5 });
        s += at({ x: 540, y: 930 }, bench(780, 560));
        s += at({ x: 420, y: 900, s: pop(t, tN, 0.35), r: -4 }, petition());
        // the boss at the front, back half-turned, sweating
        s += at({ x: 820, y: 1700, s: 1.75 }, person(boss, { ...idle(t, 2), face: -0.5, lookX: -0.6, lookY: -0.7, mood: t > tB ? 'sad' : 'worried', mouth: t > tB ? 'frown' : 'wavy', sweat: t, armL: 'down', armR: 'down' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, at({ y: shake(t, tB, 10, 0.35) }, s));
      },
    });
  }
  {
    const from = n.start('L5') - 0.08, w = W_(from);
    const tO = w('L5', 'out'), tF = w('L5', 'filed'), tA = w('L5', 'again');
    out.push({
      id: 'again', from,
      sfx: [[0.15, 'whoosh', 0.5], [tF - 0.25, 'whoosh', 0.6], [tA, 'stamp', 1.0]],
      render(t, ctx) {
        const g = ramp(t, tA - 0.12, tA, ease.in) * (1 - ramp(t, tA + 0.3, tA + 0.7));
        // boss: walks out to the right (0 -> tO), then back in (tF-0.35 -> tF)
        const outK = ramp(t, 0.1, tO + 0.1, ease.inOut), back = ramp(t, tF - 0.45, tF, ease.out);
        const bx = lerp(lerp(560, 1260, outK), 700, back);
        const leaving = back < 0.01;
        let s = courtroom({ t });
        s += at({ x: 120, y: 1250 }, deskFlag({ kind: 'us', t, pole: 700, w: 220, h: 140 }));
        s += judgeAt(t, { g, mood: t > tA ? 'surprised' : 'neutral', mouth: t > tA ? 'o' : undefined, look: leaving ? 0.6 : 0.5 });
        s += at({ x: 540, y: 930 }, bench(780, 560));
        s += at({ x: 400, y: 900, r: -4 }, petition());
        s += at({ x: 440, y: 884, s: pop(t, tA, 0.3), r: 5 }, petition());
        const walk = Math.sin(t * 14) * (leaving ? outK > 0 && outK < 1 : back < 1 && back > 0 ? 1 : 0);
        s += at({ x: bx, y: 1700, s: 1.75 }, person(boss, { ...idle(t, 2), face: leaving ? 0.7 : -0.6, lookX: leaving ? 1 : -0.8, lookY: leaving ? 0 : -0.6,
          mood: leaving ? 'happy' : 'sad', mouth: leaving ? 'grin' : 'frown', stride: walk * 0.6, bob: Math.abs(walk) * -8, armL: leaving ? 'cheer' : 'down', armR: leaving ? 'cheer' : [80, -240],
          holdR: leaving ? '' : at({ y: -10, r: 10, s: 0.5 }, petition()) }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.03, 1.08), fx: 540, fy: 1000 }, at({ y: shake(t, tA, 10, 0.35) }, s));
      },
    });
  }

  // 6. fuel (L6): a fuel truck at a yellow plane on the apron; the truck's FUEL gauge needle swings from low into the red
  //    on "shot up", the warning lamp blinks, the boss in the foreground gasps.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tF = w('L6', 'fuel'), tS = w('L6', 'shot');
    out.push({
      id: 'fuel', from,
      sfx: [[tF, 'tick', 0.6], [tS, 'rise', 0.8], [tS + 0.3, 'ring', 0.4]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#bfe3f2', stroke: 'none' });
        s += at({ x: 540, y: 600 }, apronView(XW, 1300, { t, sky: 'day', planes: [] }));
        s += at({ x: 560, y: 1000, s: 1.35 }, spiritPlane({}));
        // fuel truck in front, right
        let truck = rect(-330, -250, 440, 210, { fill: '#e9e4d8', r: 30 }) + rect(110, -250, 170, 210, { fill: '#d4352c', r: 14 }) + rect(150, -230, 100, 70, { fill: '#3a4a5c', sw: 4, r: 6 });
        truck += rect(-350, -40, 650, 40, { fill: '#5b5a60', r: 8 });
        for (const x of [-250, -120, 190]) truck += circle(x, 0, 48, { fill: '#2a2932', sw: 6 }) + circle(x, 0, 18, { fill: '#8d8a86', sw: 4 });
        truck += path('M-330,-150 C-420,-150 -460,-260 -520,-300', { sw: 14 }) + path('M-330,-150 C-420,-150 -460,-260 -520,-300', { sw: 6, stroke: '#3a3942' });
        s += at({ x: 700, y: 1380 }, truck);
        // the gauge on a post by the truck, needle up on "shot up"
        const v = keys(t, [[0, 0.12], [tF, 0.15], [tS - 0.05, 0.18], [tS + 0.45, 1.02, ease.out]]) + (t > tS + 0.45 ? Math.sin(t * 40) * 0.01 : 0);
        s += at({ x: 690, y: 900, s: 1.15 + 0.08 * pop(t, tS, 0.3) - 0.08 * (t > tS ? 1 : 0) }, priceGauge({ value: v, label: 'FUEL', r: 170, warn: t > tS + 0.3 && Math.floor(t * 6) % 2 ? 1 : 0.2 }));
        // upward arrow streak
        const ar = ramp(t, tS, tS + 0.4, ease.out);
        if (ar > 0) s += at({ x: 930, y: lerp(1000, 640, ar), op: 1 - ramp(t, tS + 0.6, tS + 1) }, path('M0,-70 L46,0 L18,0 L18,90 L-18,90 L-18,0 L-46,0 Z', { fill: C.red, sw: 6 }));
        // the boss, foreground left, gasps
        s += at({ x: 190, y: 1640, s: 1.9 }, person(boss, { ...idle(t, 2), legs: false, face: 0.5, lookX: 0.8, lookY: -0.6, mood: t > tS ? 'surprised' : 'worried', mouth: t > tS ? 'gasp' : 'wavy', wide: t > tS, sweat: t * 1.2, armL: 'down', armR: t > tS ? 'head' : 'down' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 690, fy: 900 }, at({ x: shake(t, tS + 0.45, 6, 0.3) }, s));
      },
    });
  }

  // 7. buy (L7): Trump in his office lifts the yellow model plane like something in a shop; on "buy" a price tag pops.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tT = w('L7', 'think'), tB = w('L7', 'buy');
    out.push({
      id: 'buy', from,
      sfx: [[tT, 'pop', 0.5], [tB, 'cash', 0.8]],
      render(t, ctx) {
        let s = washingtonOffice({ t, winX: 640, winY: 520, winW: 400, winH: 480, flagX: 130, shelfX: null });
        s += at({ x: 960, y: 1250 }, plant({ h: 420, sway: wob(t, 0.4, 3) }));
        s += at({ x: 380, y: 1700, s: 2.2 }, trump({ ...idle(t, 4), legs: false, face: 0.4, lookX: 0.7, lookY: -0.6, mood: 'happy', talk: talk(t + 0.3, 4) * (t > 0.2 && t < ctx.dur - 0.2 ? 1 : 0),
          armL: 'down', armR: [200, -440] }));
        // the model plane held up at the end of his right arm
        let mp = spiritPlane({ gear: 0 });
        const tg = pop(t, tB, 0.35);
        if (tg > 0) mp += at({ x: 452, y: -112, r: 18 + Math.sin((t - tB) * 6) * 12 * Math.exp(-(t - tB) * 1.5), s: tg }, line(0, 0, 0, 90, { sw: 5 }) + at({ y: 90 }, path('M-70,0 L50,0 L80,50 L50,100 L-70,100 Z', { fill: '#fbf8f0', sw: 6 }) + circle(48, 50, 8, { fill: '#c9d3dc', sw: 4 }) + text('$', -12, 72, { size: 64, font: 'marker', fill: C.greenDark })));
        s += at({ x: 380 + 200 * 2.2 + 20, y: 1700 - 440 * 2.2 + 70, s: 0.5, r: -8 + wob(t, 1.2, 2) * 3 }, mp);
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 700, fy: 760 }, s);
      },
    });
  }

  // 17. loop (L17): back to the poster; the scene clock runs into 0 at the end so the last frame equals the first.
  {
    const from = n.start('L17') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0, 'whoosh', 0.5]],
      render(t, ctx) {
        const tt = t - ctx.dur;   // reaches 0 at the end, like the poster's first frame
        const s = posterScene(tt, { k: 1, glow: 0 });
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.19, 1.14, ease.out), fx: 470, fy: 900 }, s);
      },
    });
  }
  return out;
}
