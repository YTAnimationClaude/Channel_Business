// Shots for L8-L16: queue, refuse, apart, night, board, jobs, chief, blame, sold.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, poly, ease, clamp, lerp, zoomAt, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { wallClock } from '../../../engine/props/office.js';
import { cheque } from '../../../engine/props/drama.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { payrollGauge } from '../../../engine/props/money.js';
import { cardboardBox } from '../../../engine/props/tech.js';
import { washingtonOffice, deskFlag } from '../props/borrowed.js';
import { spiritPlane } from '../props/plane.js';
import { spiritSign, SPIRIT_YELLOW } from '../props/logos.js';
import { googleG } from '../props/google.js';
import { priceGauge, gate, departureBoard, seatRow, lendersRoom, longTable, apronView, dawnSky, X0, XW } from '../props/sets.js';
import { bigCheque } from './open.js';
import { boss, officials, lenders, passengers, crew, chief } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);
const ROWS = [['ORLANDO', '6:05', 'ON TIME'], ['LAS VEGAS', '6:30', 'ON TIME'], ['FT LAUDERDALE', '6:45', 'ON TIME'], ['DETROIT', '7:10', 'ON TIME'], ['ATLANTA', '7:25', 'ON TIME']];
// a contract with signature lines. Origin = centre.
const contract = (signed = 0) => rect(-150, -190, 300, 380, { fill: '#fffdf6', sw: 5, r: 4 }) + text('RESCUE', 0, -130, { size: 40, font: 'print', ls: 3 }) +
  [-80, -50, -20, 10].map(y => line(-110, y, 110 - (y % 20 ? 30 : 0), y, { sw: 3, op: 0.4 })).join('') +
  line(-110, 120, -10, 120, { sw: 4 }) + line(20, 120, 120, 120, { sw: 4 }) +
  (signed ? path('M-104,110 c12,-26 20,-26 18,-4 c-2,18 16,-26 26,-18 c10,8 -4,18 10,12 c14,-6 20,-16 30,-8', { sw: 4, stroke: C.blueDark }) : '');

// A kraft-brown box of desk things (plant, mug, framed photo) carried by a laid-off crew member. Origin = bottom centre.
function deskBox() {
  let s = '';
  s += at({ x: 40, y: -120, r: 8 }, rect(-34, -70, 68, 80, { fill: '#7a5a3a', r: 4, sw: 5 }) + rect(-24, -60, 48, 56, { fill: '#9fc0d8', sw: 3 }));
  s += at({ x: -40, y: -118 }, path('M0,0 C-30,-40 -40,-80 -10,-100 M0,0 C10,-50 30,-70 40,-90 M0,0 C-6,-40 0,-70 4,-110', { stroke: '#4f8a3c', sw: 10 }) + rect(-26, -10, 52, 34, { fill: '#c0582f', sw: 5, r: 3 }));
  s += at({ x: 0, y: -122 }, rect(-20, -40, 40, 44, { fill: '#fbf8f0', sw: 5, r: 5 }) + path('M20,-30 C40,-30 40,-6 20,-8', { sw: 5 }));
  s += cardboardBox({ w: 180, h: 120, d: 36, color: '#a8743f', flaps: 0.5 });
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 8. queue (L8): the line for repayment. Four lenders wait at the window; on "first" a government official with a little US
  //    flag steps in at the front; on "lenders" they turn and glare.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tM = w('L8', 'money'), tF = w('L8', 'first'), tL = w('L8', 'lenders');
    out.push({
      id: 'queue', from,
      sfx: [[tM, 'cash', 0.5], [tF - 0.3, 'whoosh', 0.7], [tF, 'pop', 0.6], [tL, 'thud', 0.6]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, 1550, { fill: '#d8cdb8', stroke: 'none' });
        for (let x = X0; x < X0 + XW; x += 90) s += line(x, 260, x, 1250, { stroke: 'rgba(0,0,0,0.06)', sw: 30 });
        s += rect(X0, 230, XW, 30, { fill: '#8a5a3a', sw: 5 });
        // the teller's window at the right
        s += at({ x: 870, y: 760 }, rect(-200, -330, 400, 660, { fill: '#7a4a2c' }) + rect(-150, -240, 300, 260, { fill: '#cfe8f4', sw: 6 }) + line(-150, -110, 150, -110, { sw: 5 }) +
          [-90, -30, 30, 90].map(x => line(x, -240, x, 20, { sw: 4, op: 0.6 })).join('') + rect(-170, 40, 340, 30, { fill: '#5c3a26' }) + rect(-150, -320, 300, 70, { fill: '#1f3a2c', sw: 5, r: 6 }) +
          text('REPAYMENT', 0, -272, { size: 42, font: 'print', fill: '#f1e3b0', ls: 3 }));
        s += rect(X0, 1250, XW, H, { fill: '#8a7a68', stroke: 'none' }) + line(X0, 1250, X0 + XW, 1250);
        for (let i = 0; i < 6; i++) s += line(X0 + i * 260, 1250, X0 + i * 260 - 200, H + 100, { stroke: 'rgba(0,0,0,0.12)', sw: 5 });
        // rope posts
        for (const x of [-40, 300]) s += at({ x, y: 1560 }, rect(-14, -200, 28, 200, { fill: '#c8a24a', sw: 5 }) + circle(0, -210, 20, { fill: '#c8a24a', sw: 5 }));
        s += path('M-40,1370 Q130,1440 300,1370', { stroke: '#a8322b', sw: 14 });
        // the lenders in line, facing right; step back a little when the official cuts in
        const back = ramp(t, tF - 0.25, tF + 0.2, ease.out);
        const glare = t > tL;
        [[600, 0], [400, 1], [200, 2], [0, 3]].forEach(([x, i]) => {
          const xx = x - back * 70;
          s += at({ x: xx, y: 1500, s: 1.4 }, person(lenders[i], { ...idle(t, i + 1), face: glare ? 0.6 : 0.5, lookX: glare ? 0.9 : 0.7, mood: glare ? 'angry' : 'neutral', mouth: glare ? 'frown' : 'flat',
            armL: glare && i % 2 ? 'hip' : 'down', armR: glare && !(i % 2) ? 'hip' : [80, -170] }));
        });
        // the official slides in at the front of the line
        const ox = tween(t, tF - 0.4, tF, 1300, 720, ease.out);
        s += at({ x: ox, y: 1530, s: 1.45 }, person(officials[0], { ...idle(t, 9), face: 0.5, lookX: 0.8, mood: 'smug', mouth: 'smirk', armL: [-90, -220], armR: 'down',
          holdL: at({ x: 0, y: 40, s: 0.42 }, deskFlag({ kind: 'us', t, pole: 300, w: 170, h: 110 })) }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 620, fy: 1000 }, s);
      },
    });
  }

  // 9. refuse (L9): the lenders' room at night. The rescue contract slides onto the table with a pen on "agree"; on "refused"
  //    they all cross their arms and push it back.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tA = w('L9', 'agree'), tR = w('L9', 'refused');
    out.push({
      id: 'refuse', from,
      sfx: [[tA - 0.2, 'swish', 0.6], [tR, 'stamp', 0.9], [tR + 0.15, 'swish', 0.5]],
      render(t, ctx) {
        let s = lendersRoom({ t });
        const crossed = t > tR;
        [[180, 0, -1], [420, 1, -1], [660, 2, 1], [900, 3, 1]].forEach(([x, i, side]) => {
          const lk = (540 - x) / 500;
          s += at({ x, y: 1110, s: 1.15 }, person(lenders[i], { ...idle(t, i + 2), legs: false, face: lk * 0.6, lookX: lk, lookY: 0.5, mood: crossed ? 'angry' : 'neutral', mouth: crossed ? 'frown' : 'flat',
            armL: crossed ? 'cross' : [-80, -60], armR: crossed ? 'cross' : [80, -60], bendL: crossed ? 1 : 0.2, bendR: crossed ? 1 : 0.2 }));
        });
        s += at({ x: 540, y: 1060 }, longTable(1260));
        // the contract: slides in from the bottom on "agree", pushed back toward us on "refused"
        const inK = ramp(t, tA - 0.35, tA, ease.out), outK = ramp(t, tR + 0.05, tR + 0.4, ease.in);
        const cy = lerp(1700, 1010, inK) + outK * 700, cr = lerp(-14, -4, inK) + outK * 18;
        s += at({ x: 540, y: cy, r: cr, sx: 0.85, sy: 0.42 }, contract(0));
        s += at({ x: 640 + outK * 40, y: cy + 10, r: 30 }, rect(-6, -70, 12, 140, { fill: '#2a2932', sw: 4, r: 4 }) + path('M-6,70 L0,90 L6,70 Z', { fill: '#c8a24a', sw: 3 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, at({ y: shake(t, tR, 7, 0.3) }, s));
      },
    });
  }

  // 10. apart (L10): the $500 million cheque tears in two on "apart"; the halves fall away.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tR = w('L10', 'rescue'), tA = w('L10', 'apart');
    out.push({
      id: 'apart', from,
      sfx: [[tA - 0.05, 'swish', 0.9], [tA + 0.1, 'scribble', 0.5], [tA + 0.5, 'thud', 0.5]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#232a44', stroke: 'none' });
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + t * 0.1; s += path(`M540,820 L${540 + Math.cos(a) * 1600},${820 + Math.sin(a) * 1600} L${540 + Math.cos(a + 0.12) * 1600},${820 + Math.sin(a + 0.12) * 1600} Z`, { fill: 'rgba(255,255,255,0.04)', stroke: 'none' }); }
        const tear = ramp(t, tA - 0.05, tA + 0.9, ease.in);
        const [d1, c1] = clipRect(-400, -200, 400, 400), [d2, c2] = clipRect(0, -200, 400, 400);
        // a jagged tear line: two clip polygons
        const jag = 'M0,-200 L18,-150 L-14,-100 L16,-50 L-12,0 L14,50 L-10,100 L16,150 L0,200';
        const L = `<clipPath id="tl"><path d="M-500,-300 L0,-300 ${jag.replace('M', 'L')} L0,300 L-500,300 Z"/></clipPath>`;
        const R = `<clipPath id="tr"><path d="M500,-300 L0,-300 ${jag.replace('M', 'L')} L0,300 L500,300 Z"/></clipPath>`;
        const ch = at({ s: 0.8 }, bigCheque());
        const wig = t < tA ? Math.sin(t * 30) * 2 * ramp(t, tR, tA) : 0;
        s += L + R;
        s += at({ x: 540 - tear * 160, y: 820 + tear * tear * 900, r: -tear * 25 + wig }, `<g clip-path="url(#tl)">${ch}</g>` + path(jag, { sw: 4 }));
        s += at({ x: 540 + tear * 160, y: 820 + tear * tear * 1000, r: tear * 30 - wig }, `<g clip-path="url(#tr)">${ch}</g>` + path(jag, { sw: 4 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.08), fx: 540, fy: 820 }, s);
      },
    });
  }

  // 11. night (L11): the gate at night, nobody about; the clock on the wall reads 3:00; on "stopped flying" the board flips to
  //    CANCELLED row by row and the gate sign goes dark.
  {
    const from = n.start('L11') - 0.12, w = W_(from);
    const t3 = w('L11', '3'), tS = w('L11', 'stopped'), tF = w('L11', 'flying');
    out.push({
      id: 'night', from,
      sfx: [[t3, 'tick', 0.8], [t3 + 0.5, 'tick', 0.6], [tS, 'fizzle', 0.6], [tF, 'type', 0.6]],
      render(t, ctx) {
        const flips = ROWS.map((_, i) => ramp(t, tS + i * 0.12, tS + 0.3 + i * 0.12, ease.linear));
        const off = ramp(t, tS, tS + 0.15);
        let s = gate({ t, sky: 'night', board: departureBoard(ROWS, { flips }), planes: [[-0.3, 0.7], [0.25, 0.7]], lit: 1 - off, signGlow: 1 - off, dim: 0.25 });
        if (off > 0.5) s += at({ x: 780, y: 620 }, rect(-170, -60, 340, 120, { fill: '#0b1020', stroke: 'none', op: 0.55, r: 14 }));
        // the wall clock at 3:00
        s += at({ x: 560, y: 960, s: pop(t, t3 - 0.1, 0.35) * 0.9 + 0.1 * (t > t3 ? 1 : 0) }, wallClock(t, { r: 110, hour: 3, minute: 0 }));
        s += at({ x: 300, y: 1560 }, seatRow(4));
        // a cleaner leans on his mop (the only person about), looks up when the board flips
        s += at({ x: 860, y: 1600, s: 1.4 }, person(crew[2], { ...idle(t, 4), face: -0.5, lookX: -0.8, lookY: t > tS ? -0.8 : 0.3, mood: t > tS ? 'surprised' : 'neutral', mouth: t > tS ? 'o' : undefined, armL: [-90, -280], armR: [-40, -230],
          holdL: at({ x: 0, y: 0 }, line(0, -60, 30, 300, { sw: 9 }) + rect(0, 290, 70, 26, { fill: '#8d8a86', sw: 5, r: 6 })) }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 400, fy: 700 }, s);
      },
    });
  }

  // 12. board (L12): close on the big board, every row CANCELLED; stranded passengers below stare up, one sinks onto her bag.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const t34 = w('L12', '34'), tE = w('L12', 'every'), tC = w('L12', 'cancelled');
    const rows = [['FT LAUDERDALE', '6:00', 'ON TIME'], ['ORLANDO', '6:20', 'ON TIME'], ['LAS VEGAS', '6:40', 'ON TIME'], ['DETROIT', '7:00', 'ON TIME'], ['ATLANTA', '7:15', 'ON TIME'], ['LOS ANGELES', '7:30', 'ON TIME']];
    out.push({
      id: 'board', from,
      sfx: [[tE, 'type', 0.8], [tC + 0.1, 'thud', 0.6]],
      render(t, ctx) {
        const flips = rows.map((_, i) => i < 2 ? 1 : ramp(t, tE + (i - 2) * 0.12, tE + 0.25 + (i - 2) * 0.12, ease.linear));
        let s = rect(X0, -300, XW, 1550, { fill: '#9fa4ae', stroke: 'none' }) + rect(X0, -300, XW, 380, { fill: '#c8ccd2', stroke: 'none' }) + line(X0, 80, X0 + XW, 80, { sw: 5 });
        for (let x = -200; x < W + 200; x += 260) s += rect(x, 30, 180, 22, { fill: '#d9dde3', sw: 4, r: 6 });
        // an old yellow plane poster on the wall: 34 years
        s += at({ x: 130, y: 760, s: 0.8 * pop(t, t34 - 0.1, 0.35) }, rect(-110, -150, 220, 300, { fill: '#2a2932', r: 6 }) + rect(-92, -132, 184, 264, { fill: SPIRIT_YELLOW, sw: 4 }) + at({ x: 0, y: 20, s: 0.17 }, spiritPlane({ gear: 0 })) + at({ x: 0, y: 100, s: 0.5 }, text('spirit', 0, 0, { size: 90, font: 'caption', weight: 700 })));
        s += at({ x: 600, y: 140, s: 1.45 }, departureBoard(rows, { flips, w: 520 }));
        s += rect(X0, 1250, XW, H, { fill: '#5a5f7a', stroke: 'none' }) + line(X0, 1250, X0 + XW, 1250);
        // passengers
        const shock = t > tC;
        s += at({ x: 260, y: 1600, s: 1.45 }, person(passengers[4], { ...idle(t, 1), face: 0.3, lookX: 0.4, lookY: -0.9, mood: shock ? 'surprised' : 'neutral', mouth: shock ? 'gasp' : undefined, armL: shock ? 'head' : 'down', armR: [110, -150],
          holdR: rect(-20, 0, 120, 150, { fill: C.teal, r: 16 }) }));
        const sink = ramp(t, tC + 0.1, tC + 0.6, ease.out);
        s += at({ x: 560, y: 1600 + sink * 40, s: 1.45 }, rect(-80, -110 + 0, 160, 110, { fill: C.red, r: 20 }) + at({ y: -sink * 90 }, person(passengers[2], { ...idle(t, 2), legs: sink > 0.5 ? 'sit' : true, face: 0, lookY: shock ? 0.6 : -0.9, mood: shock ? 'sad' : 'neutral', mouth: shock ? 'frown' : undefined, armL: 'down', armR: 'down' })));
        s += at({ x: 860, y: 1600, s: 1.45 }, person(passengers[3], { ...idle(t, 3), face: -0.3, lookX: -0.3, lookY: -0.9, mood: shock ? 'angry' : 'neutral', mouth: shock ? 'frown' : undefined, armL: [-150, -330], armR: 'phone' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 600, fy: 600 }, s);
      },
    });
  }

  // 13. jobs (L13): Spirit's crews walk away across the apron with boxes and roller bags, past the parked yellow jets; on
  //     "17,000" the line of people grows into a long crowd.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const t17 = w('L13', '17,000'), tG = w('L13', 'gone');
    out.push({
      id: 'jobs', from,
      sfx: [[t17, 'rise', 0.5], [t17 + 0.2, 'pop', 0.4], [tG, 'thud', 0.4]],
      render(t, ctx) {
        let s = dawnSky(X0, -300, XW, 1000, { p: 0.6 });
        s += rect(X0, 640, XW, H, { fill: '#5d5a6e', stroke: 'none' }) + line(X0, 640, X0 + XW, 640);
        for (let i = 0; i < 4; i++) s += at({ x: -100 + i * 400, y: 760, s: 0.48 }, spiritPlane({ dim: 0.15 }));
        s += at({ x: 640, y: 980, s: 0.85 }, spiritPlane({ dim: 0.1 }));
        for (let y = 1050; y < H; y += 160) s += line(X0, y, X0 + XW, y + 20, { stroke: 'rgba(255,255,255,0.08)', sw: 10 });
        // a long line of tiny crew figures in the distance, growing on "17,000"
        const grow = ramp(t, t17 - 0.1, t17 + 0.8, ease.out);
        const nFar = Math.floor(lerp(4, 26, grow));
        for (let i = 0; i < nFar; i++) {
          const x = 1100 - i * 52 - (t * 20) % 52, y = 1090 + (i % 3) * 18;
          s += at({ x, y, s: 0.32 * pop(t, i < 4 ? -1 : t17 + i * 0.03, 0.3) }, person(crew[i % 4], { ...idle(t, i), face: -0.8, lookX: -1, mood: 'sad', stride: Math.sin(t * 8 + i) * 0.6, armR: [96, -132], holdR: rect(-6, 0, 50, 80, { fill: '#2a2932', r: 8, sw: 4 }) }));
        }
        // close: two crew members with a box and a roller bag, walking left
        const walk = Math.sin(t * 7);
        s += at({ x: 640 - t * 40, y: 1560, s: 1.55 }, person(crew[0], { ...idle(t, 1), face: -0.6, lookX: -0.8, lookY: 0.2, mood: 'sad', mouth: 'frown', stride: walk * 0.6, bob: Math.abs(walk) * -6, armL: [-95, -140], armR: [95, -140],
          holdL: at({ x: 95, y: 62 }, deskBox()) }));
        s += at({ x: 930 - t * 40, y: 1620, s: 1.6 }, person(crew[1], { ...idle(t, 2), face: -0.6, lookX: -0.8, lookY: 0.4, mood: 'sad', mouth: 'frown', stride: -walk * 0.6, bob: Math.abs(walk) * -6, armL: 'down', armR: [130, -150],
          holdR: line(0, 0, 40, 120, { sw: 7 }) + rect(10, 110, 110, 150, { fill: '#2a2932', r: 14 }) + circle(30, 270, 12, { fill: '#5b5a60', sw: 4 }) + circle(100, 270, 12, { fill: '#5b5a60', sw: 4 }) }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 600, fy: 1000 }, s);
      },
    });
  }

  // 14. chief (L14): Trump's transport chief at a press podium in the terminal; on "creditor" the screen behind him shows the
  //     lenders with their arms crossed.
  {
    const from = n.start('L14') - 0.12, w = W_(from);
    const tC = w('L14', 'creditor');
    out.push({
      id: 'chief', from,
      sfx: [[0.1, 'pop', 0.4], [tC, 'ding', 0.6]],
      render(t, ctx) {
        let s = gate({ t, sky: 'day', planes: [[-0.25, 0.6]], counter: false, dim: 0.05 });
        // screen behind
        const sc = ramp(t, tC - 0.1, tC + 0.2, ease.out);
        let content = rect(-260, -170, 520, 340, { fill: '#1d2342', stroke: 'none' });
        if (sc > 0) {
          const [d, id] = clipRect(-260, -170, 520, 340);
          content += d + at({ clip: id, op: sc }, rect(-260, -170, 520, 340, { fill: '#2c3138', stroke: 'none' }) +
            [[-170, 0], [-55, 1], [60, 2], [175, 3]].map(([x, i]) => at({ x, y: 230, s: 0.62 }, person(lenders[i], { legs: false, face: 0, mood: 'angry', mouth: 'frown', armL: 'cross', armR: 'cross', bendL: 1, bendR: 1, shadow: false }))).join('') +
            rect(-260, 110, 520, 60, { fill: '#2a2525', stroke: 'none' }));
        }
        s += at({ x: 740, y: 560 }, rect(-282, -192, 564, 384, { fill: '#2a2d36', r: 14 }) + content + line(-140, -192, -140, -330, { sw: 7 }) + line(140, -192, 140, -330, { sw: 7 }));
        s += at({ x: 160, y: 1250 }, deskFlag({ kind: 'us', t, pole: 640, w: 230, h: 150 }));
        // the chief
        s += at({ x: 520, y: 1500, s: 1.75 }, person(chief, { ...idle(t, 5), face: t > tC ? 0.4 : -0.1, lookX: t > tC ? 0.9 : 0, lookY: t > tC ? -0.4 : 0.1, mood: 'determined', talk: talk(t, 5) * (t < ctx.dur - 0.15 ? 1 : 0),
          armL: 'table', armR: t > tC ? [170, -330] : 'table' }));
        // podium with microphones and the seal
        s += at({ x: 520, y: 1520 }, path('M-200,-420 L200,-420 L170,0 L-170,0 Z', { fill: '#4a3022' }) + rect(-230, -450, 460, 40, { fill: '#5c3a26', r: 6 }) +
          circle(0, -230, 80, { fill: '#2c4a78', sw: 6 }) + circle(0, -230, 60, { stroke: '#f1e3b0', sw: 4, dash: '4 9' }) + path('M-30,-210 L0,-262 L30,-210 Z', { fill: '#f1e3b0', sw: 4 }) +
          [-70, 0, 70].map(x => line(x, -450, x * 0.8, -490, { sw: 6 }) + rect(x * 0.8 - 14, -530, 28, 46, { fill: '#2a2932', r: 12, sw: 4 })).join(''));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 600, fy: 900 }, s);
      },
    });
  }

  // 15. blame (L15): split frame. Left, Spirit's boss points at the FUEL gauge in the red ("Spirit blamed fuel"); right, the
  //     chief points at a wall chart whose line has been sliding down for years ("long before").
  {
    const from = n.start('L15') - 0.1, w = W_(from);
    const tF = w('L15', 'fuel'), tH = w('L15', 'He'), tL = w('L15', 'long');
    out.push({
      id: 'blame', from,
      sfx: [[0.15, 'swish', 0.5], [tF, 'pop', 0.6], [tH, 'swish', 0.5], [tL, 'scribble', 0.6], [tL + 0.5, 'thud', 0.4]],
      render(t, ctx) {
        const [dl, cl] = clipRect(X0, -300, 540 + 30 - X0, H + 600), [dr, cr] = clipRect(570, -300, XW, H + 600);
        // left half: Spirit's gate wall
        let L = rect(X0, -300, XW, H + 600, { fill: '#d9c96a', stroke: 'none' }) + rect(X0, 1250, XW, H, { fill: '#5a5f7a', stroke: 'none' }) + line(X0, 1250, 600, 1250);
        L += at({ x: 300, y: 330 }, spiritSign({ w: 280, h: 90 }));
        L += at({ x: 330, y: 640, s: 0.85 * (0.8 + 0.2 * pop(t, tF - 0.1, 0.35)) }, priceGauge({ value: 1.0 + Math.sin(t * 30) * 0.01, label: 'FUEL', r: 150, warn: Math.floor(t * 6) % 2 }));
        L += at({ x: 250, y: 1620, s: 1.55 }, person(boss, { ...idle(t, 2), face: 0.2, lookX: 0.3, lookY: -0.7, mood: 'worried', mouth: t > 0.2 && t < tH ? undefined : 'wavy', talk: t > 0.2 && t < tH - 0.2 ? talk(t, 2) : 0, armL: 'down', armR: [150, -400] }));
        // right half: the government's chart wall
        let R = rect(X0, -300, XW, H + 600, { fill: '#c9d3dc', stroke: 'none' }) + rect(X0, 1250, XW, H, { fill: '#2f3f63', stroke: 'none' }) + line(540, 1250, X0 + XW, 1250);
        const p = ramp(t, tL - 0.2, tL + 0.6, ease.out);
        const pts = [[0, 0.15], [0.2, 0.32], [0.4, 0.4], [0.55, 0.55], [0.7, 0.66], [0.85, 0.8], [1, 0.95]].map(([x, y]) => [-170 + x * 340, -150 + y * 290]);
        let chart = rect(-210, -230, 420, 460, { fill: '#fffdf6', sw: 6, r: 6 }) + line(-170, -170, -170, 160, { sw: 4 }) + line(-170, 160, 180, 160, { sw: 4 });
        const k = Math.max(1, Math.ceil(p * (pts.length - 1)));
        if (p > 0) chart += path('M' + pts.slice(0, k + 1).map(q => q.join(',')).join(' L'), { stroke: C.red, sw: 10 });
        // the two bankruptcies marked on the line, long before the fuel spike
        if (p > 0.6) chart += circle(pts[3][0], pts[3][1], 16, { fill: '#fffdf6', stroke: C.redDark, sw: 6 }) + circle(pts[5][0], pts[5][1], 16, { fill: '#fffdf6', stroke: C.redDark, sw: 6 });
        R += at({ x: 820, y: 700 }, chart);
        R += at({ x: 840, y: 1620, s: 1.55 }, person(chief, { ...idle(t, 5), face: -0.3, lookX: -0.4, lookY: -0.6, mood: t > tH ? 'determined' : 'neutral', talk: t > tH && t < ctx.dur - 0.15 ? talk(t, 5) : 0, armL: t > tL ? [-90, -420] : 'down', armR: 'hip' }));
        const slide = ramp(t, 0, 0.16, ease.out), slideR = ramp(t, 0.06, 0.24, ease.out);
        let s = rect(X0, -300, XW, H + 600, { fill: '#c9d3dc', stroke: 'none' }) + dl + dr + at({ clip: cl, x: lerp(-600, 0, slide) }, L) + at({ clip: cr, x: lerp(600, 0, slideR) }, R);
        s += path(`M570,-300 L570,${H + 300}`, { sw: 12 });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.04), fx: 540, fy: 900 }, s);
      },
    });
  }

  // 16. sold (L16): a hangar sale. The auctioneer's gavel lands on "sold" and the yellow jet is towed away; on "Google" a
  //     box of Spirit's files with the Google mark is wheeled off the other way.
  {
    const from = n.start('L16') - 0.1, w = W_(from);
    const tS = w('L16', 'sold'), tG = w('L16', 'Google'), tD = w('L16', 'data');
    out.push({
      id: 'sold', from,
      sfx: [[tS, 'stamp', 1.0], [tS + 0.3, 'whoosh', 0.4], [tG, 'pop', 0.6], [tD, 'swish', 0.5]],
      render(t, ctx) {
        // hangar: ribbed walls and a big open door with the sky
        let s = rect(X0, -300, XW, H + 600, { fill: '#8d939c', stroke: 'none' });
        for (let x = X0; x < X0 + XW; x += 120) s += line(x, -300, x, 1250, { stroke: 'rgba(0,0,0,0.12)', sw: 8 });
        s += path(`M${X0},120 Q540,-60 ${X0 + XW},120`, { stroke: '#5b5a60', sw: 30 });
        s += rect(60, 260, 960, 640, { fill: '#bfe3f2', sw: 7 }) + rect(60, 760, 960, 140, { fill: '#8f9aa0', stroke: 'none' }) + line(60, 760, 1020, 760, { sw: 5 });
        for (let x = 60; x < 1020; x += 160) s += line(x, 260, x, 900, { sw: 5, op: 0.5 });
        s += rect(X0, 1250, XW, H, { fill: '#7a7e86', stroke: 'none' }) + line(X0, 1250, X0 + XW, 1250);
        // the jet, towed out toward the door after "sold"
        const go = ramp(t, tS + 0.2, tS + 2.2, ease.in);
        s += at({ x: 560 + go * 420, y: 1240 - go * 120, s: 0.95 - go * 0.35 }, spiritPlane({}));
        // auctioneer at a lectern, left
        const g = ramp(t, tS - 0.12, tS, ease.in) * (1 - ramp(t, tS + 0.3, tS + 0.7));
        const gv = at({ r: lerp(-30, 60, g) }, rect(-7, -96, 14, 100, { fill: '#7a4a2c', sw: 5, r: 4 }) + rect(-40, -132, 80, 40, { fill: '#5c3a26', r: 10 }));
        s += at({ x: 210, y: 1420, s: 1.4 }, person(officials[1], { ...idle(t, 3), legs: false, face: 0.4, lookX: 0.6, mood: 'happy', talk: t < tS ? talk(t, 3) : 0, armR: [110, -230], holdR: gv, armL: 'down' }));
        s += at({ x: 210, y: 1430 }, path('M-150,-200 L150,-200 L120,120 L-120,120 Z', { fill: '#5c3a26' }) + rect(-170, -230, 340, 40, { fill: '#7a4a2c', r: 6 }));
        // the box of files with the Google mark on a hand truck, wheeled right on "data"
        const bx = lerp(740, 1300, ramp(t, tD, tD + 1.2, ease.in));
        const gp = pop(t, tG - 0.05, 0.35);
        if (gp > 0) s += at({ x: bx, y: 1470, s: gp }, line(-120, 0, -120, -360, { sw: 12 }) + line(-120, 0, 120, 0, { sw: 12 }) + circle(-90, 20, 26, { fill: '#2a2932', sw: 5 }) +
          at({ x: 0, y: -8 }, cardboardBox({ w: 220, h: 170, d: 40 })) + at({ x: 0, y: -186 }, cardboardBox({ w: 200, h: 150, d: 40 })) + at({ x: -10, y: -96 }, googleG(56)) +
          [-60, -20, 20].map(x => rect(x, -350, 30, 30, { fill: '#fffdf6', sw: 3 })).join(''));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 560, fy: 1000 }, at({ y: shake(t, tS, 7, 0.3) }, s));
      },
    });
  }
  return out;
}
