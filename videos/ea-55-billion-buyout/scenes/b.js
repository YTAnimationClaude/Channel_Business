// Shots 6-14: the borrowed $20 billion (L6), EA's boss carrying the debt (L6), the senators' warning (L7), the
// shareholder vote (L8), EA leaving the stock market (L9), the record (L9), the ownership pie (L10), the job cuts
// and BioWare's door closing (L11).
import { W, H, C, INK, at, rect, circle, ellipse, line, path, text, tween, ramp, pop, shake, ease, clamp, lerp, zoomAt, rnd } from '../../../engine/core.js';
import { idle, talk } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { boxOfStuff } from '../../../engine/props/office.js';
import { bankVault, debtSack, eaOffice, senateRoom, podium, warnLetter, meetingHall, voteCard, quoteBoard, exchangeFloor, recordChart, sharePie, studioHall, studioDoor } from '../props/sets.js';
import { eaLogo, usFlag, tableFlag } from '../props/logos.js';
import { kushner, saudi, silver, eaBoss, banker, senators, crowd, staff } from '../cast.js';
import { person } from '../../../engine/character.js';

// a flag on a tall pole (origin = foot of the pole)
const poleFlag = (t, seed = 0) => line(0, 0, 0, -620, { sw: 8, stroke: '#c9a24a' }) + line(0, 0, 0, -620, { sw: 3 }) + circle(0, -630, 12, { fill: '#c9a24a', sw: 4 }) + at({ x: 92, y: -560, r: Math.sin(t * 2 + seed) * 2, sy: 1 + Math.sin(t * 3 + seed) * 0.03 }, usFlag(180, 120));
// a chain of links from a to b
function chain(x0, y0, x1, y1, n = 8) {
  let s = '';
  for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(x0, x1, k), y = lerp(y0, y1, k) + Math.sin(k * Math.PI) * 30; s += at({ x, y, r: i % 2 ? 90 : 0 }, path('M-16,-9 h32 a9,9 0 0 1 0,18 h-32 a9,9 0 0 1 0,-18 Z', { fill: '#9a978f', sw: 5 })); }
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 6. the bank: the vault swings open; on "$20 billion" a fat sack with the amount drops onto the counter; on
  //    "borrowed" the banker clips a chain to it.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const t20 = w('L6', '$20'), tBor = w('L6', 'borrowed.');
    out.push({
      id: 'borrow', from,
      sfx: [[0.05, 'whoosh', 0.4], [t20, 'thud', 0.7], [t20 + 0.05, 'cash', 0.6], [tBor, 'stamp', 0.6], [tBor + 0.05, 'tick', 0.5]],
      render(t, ctx) {
        let s = bankVault({ floorY: 1150, door: ramp(t, 0, t20, ease.out) });
        const drop = ramp(t, t20 - 0.2, t20 + 0.1, ease.in);
        // counter
        s += at({ x: 300, y: 1260, s: 1.4 }, banker({ ...idle(t, 6), face: 0.4, lookX: 0.7, lookY: 0.2, mood: t > tBor ? 'smug' : 'neutral', mouth: t > tBor ? 'smirk' : undefined, legs: false, armL: 'table', armR: t > tBor - 0.2 ? [180, -330] : 'table' }));
        s += rect(-100, 1080, W + 200, 60, { fill: '#6e3f26', sw: 7 }) + rect(-100, 1140, W + 200, 400, { fill: '#5a311d', sw: 7 });
        const sy = lerp(-400, 1084, drop) + shake(t, t20 + 0.1, 10, 0.3);
        s += at({ x: 700, y: sy, s: 1 + 0.06 * Math.sin(clamp((t - t20 - 0.1) / 0.3) * Math.PI) }, debtSack({ w: 380, h: 340 }));
        if (t > tBor) { const k = ramp(t, tBor, tBor + 0.3, ease.out); s += chain(700, 796, lerp(700, 552, k), lerp(796, 800, k), 6); }
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 820 }, s);
      },
    });
  }

  // 7. EA carries it: in his own office, the boss braces; on "carry" the chained sack slams onto his back, he
  //    buckles; on "debt" his knees shake.
  {
    const from = n.word('L6', 'And') - 0.08, w = W_(from);
    const tCar = w('L6', 'carry'), tDebt = w('L6', 'debt.');
    out.push({
      id: 'carry', from,
      sfx: [[0.05, 'swish', 0.4], [tCar, 'thud', 0.9], [tCar + 0.05, 'crunch', 0.25], [tDebt, 'fail', 0.3]],
      render(t, ctx) {
        let s = eaOffice({ t, blind: 1, chartP: 1, chartHi: 1, floorY: 1160 });
        const land = ramp(t, tCar - 0.25, tCar, ease.in);
        const sag = ramp(t, tCar, tCar + 0.2, ease.out) * 1;
        const wob = t > tDebt ? Math.sin(t * 30) * 4 * (1 - ramp(t, tDebt, tDebt + 1)) : 0;
        const X = 540, Y = 1170, S = 1.4;
        const by = lerp(-500, Y - 460 * S + sag * 26, land);
        s += at({ x: X + wob, y: by }, debtSack({ w: 440, h: 380 }));
        s += at({ x: X + wob, y: Y, s: S }, eaBoss({ ...idle(t, 4), face: 0, lookX: 0, lookY: t < tCar ? -1 : 0.3, mood: t < tCar ? 'surprised' : 'worried', mouth: t > tCar ? 'wavy' : 'o', sweat: t > tCar ? t : 0, bob: sag * 18, lean: wob * 0.5, armL: [-150, -440 + sag * 20], armR: [150, -440 + sag * 20], stride: sag * 0.6 }));
        s += chain(X - 40, Y - 66, X - 250, Y - 50, 7);
        s += at({ x: X - 270, y: Y - 10 }, circle(0, -50, 56, { fill: '#3a3942', sw: 7 }) + path('M-30,-80 q20,-14 40,-4', { stroke: 'rgba(255,255,255,0.25)', sw: 6 }));
        const z = tween(t, 0, ctx.dur, 1.04, 1.1, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 820 }, at({ y: shake(t, tCar, 14, 0.35) }, s));
      },
    });
  }

  // 8. the Senate: two senators at a podium. "warned": the first talks; "foreign influence": she holds up the letter
  //    and its warning sign flashes; "national security": a shield pops on it.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tWarn = w('L7', 'warned'), tFor = w('L7', 'foreign'), tNat = w('L7', 'national'), tRisk = w('L7', 'risks.');
    out.push({
      id: 'senate', from,
      sfx: [[0.05, 'swish', 0.4], [tFor, 'pop', 0.7], [tFor + 0.3, 'ring', 0.25], [tNat, 'pop', 0.7], [tRisk, 'thud', 0.4]],
      render(t, ctx) {
        let s = senateRoom({ floorY: 1150 });
        s += at({ x: 120, y: 1150 }, poleFlag(t, 0)) + at({ x: 880, y: 1150, sx: -1 }, poleFlag(t, 2));
        const speaking = t > tWarn - 0.2;
        const up = ramp(t, tFor - 0.3, tFor, ease.out);
        s += at({ x: 430, y: 1120, s: 1.3 }, person(senators[0], { ...idle(t, 7), face: 0.15, lookX: 0.2, mood: 'determined', talk: speaking ? talk(t, 1) : 0, legs: false, armR: 'table', armL: up > 0 ? [lerp(-104, -150, up), lerp(-196, -330, up)] : 'table' }));
        s += at({ x: 730, y: 1120, s: 1.3 }, person(senators[1], { ...idle(t, 8), face: -0.25, lookX: -0.4, mood: t > tNat ? 'worried' : 'neutral', legs: false, armL: 'table', armR: 'chin' }));
        s += at({ x: 540, y: 1000 }, podium({ w: 760, h: 280 }));
        if (up > 0) s += at({ x: lerp(430, 180, up), y: lerp(980, 620, up), r: lerp(10, -4, up), s: lerp(0.5, 0.8, up) }, warnLetter({ seal: pop(t, tFor + 0.1, 0.3), shield: pop(t, tNat, 0.3) }));
        const z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 760 }, s);
      },
    });
  }

  // 9. the shareholder vote: a hall with the EA logo on the screen; green yes cards go up along the rows on "voted"
  //    and "yes"; on "anyway" a big tick pops over the logo.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tV = w('L8', 'voted'), tY = w('L8', 'yes'), tA = w('L8', 'anyway.');
    out.push({
      id: 'vote', from,
      sfx: [[0.05, 'swish', 0.4], [tV, 'pop', 0.5], [tV + 0.15, 'pop', 0.5], [tY, 'pop', 0.6], [tA, 'ding', 0.7], [tA + 0.05, 'cheer', 0.4]],
      render(t, ctx) {
        let s = meetingHall({ floorY: 1150 });
        if (t > tA) s += at({ x: 540, y: 395, s: pop(t, tA, 0.3) }, circle(0, 0, 150, { fill: '#6fbf4a', sw: 8 }) + path('M-64,0 l44,48 l88,-100', { stroke: '#fbf8f0', sw: 24 }));
        const rows = [[{ x: 160 }, { x: 400 }, { x: 650 }, { x: 900 }], [{ x: 280 }, { x: 530 }, { x: 790 }]];
        const ys = [1020, 1230], ss = [1.0, 1.25];
        rows.forEach((row, r) => row.forEach((p, i) => {
          const idx = r * 4 + i, tUp = (r === 0 ? tV : tY) + i * 0.1;
          const k = ramp(t, tUp, tUp + 0.2, ease.back);
          s += at({ x: p.x, y: ys[r], s: ss[r] }, person(crowd[idx % crowd.length], { ...idle(t, idx + 10), view: 'front', face: (i - 1.5) * 0.1, lookY: -0.6, mood: t > tA ? 'happy' : 'neutral', legs: false, armL: 'down', armR: k > 0 ? [lerp(96, 120, k), lerp(-132, -420, k)] : 'down', holdR: k > 0.3 ? at({ r: 8 }, voteCard(1)) : '' }));
        }));
        const z = tween(t, 0, ctx.dur, 1.02, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 760 }, s);
      },
    });
  }

  // 10. the stock market: a quote board; on "left" EA's row goes dark and drops off the board; the traders stare.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tAug = w('L9', 'August'), tL = w('L9', 'left'), tMk = w('L9', 'market.');
    out.push({
      id: 'delist', from,
      sfx: [[0.05, 'swish', 0.4], [tAug, 'tick', 0.4], [tL, 'fizzle', 0.5], [tL + 0.55, 'whoosh', 0.5], [tMk + 0.2, 'thud', 0.5]],
      render(t, ctx) {
        let s = exchangeFloor({ floorY: 1150 });
        const off = ramp(t, tL - 0.05, tMk + 0.5, ease.linear);
        s += at({ x: 90, y: 300 }, quoteBoard({ t, w: 900, rows: 6, off, eaRow: 2 }));
        const shocked = t > tL + 0.2;
        s += at({ x: 250, y: 1290, s: 1.3 }, person(crowd[1], { ...idle(t, 21), face: 0.3, lookX: 0.4, lookY: -1, mood: shocked ? 'surprised' : 'neutral', mouth: shocked ? 'o' : undefined, legs: false, armL: 'down', armR: shocked ? 'head' : 'down' }));
        s += at({ x: 830, y: 1290, s: 1.3 }, person(crowd[3], { ...idle(t, 22), face: -0.3, lookX: -0.4, lookY: -1, mood: shocked ? 'surprised' : 'neutral', mouth: shocked ? 'gasp' : undefined, legs: false, armL: shocked ? 'face' : 'down', armR: 'down' }));
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 700 }, s);
      },
    });
  }

  // 11. the record: a chart of the biggest buyouts; on "record" EA's gold bar shoots up past the old record (TXU,
  //     2007) to the top; sparkles and confetti on "buyout".
  {
    const from = n.word('L9', 'record') - 0.3, w = W_(from);
    const tR = w('L9', 'record'), tB = w('L9', 'buyout.');
    out.push({
      id: 'record', from,
      sfx: [[0.05, 'swish', 0.4], [tR, 'rise', 0.6], [tB, 'ding', 0.7], [tB + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = exchangeFloor({ floorY: 1150 });
        const p = ramp(t, tR - 0.1, tB + 0.1, ease.back) * 1.2;
        s += at({ x: 540, y: 740 }, recordChart({ p }));
        if (t > tB) s += at({ x: 705, y: 300 }, confettiBurst(t - tB, { n: 30, seed: 3, speed: 900, up: -Math.PI / 2, spread: 1.6 })) + at({ x: 820, y: 330, s: pop(t, tB, 0.3) }, sparkle(34)) + at({ x: 600, y: 300, s: pop(t, tB + 0.1, 0.3) }, sparkle(24));
        const z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 740 }, s);
      },
    });
  }

  // 12. the pie: the three buyers round a table with a pie (EA's ownership). On "Saudi" the fund's man leans in; on
  //     "93 percent" the slices part and the huge green slice is his; on "Kushner's" and "one" the camera moves to
  //     the thin blue sliver in front of Kushner, ringed in yellow.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tF = w('L10', 'filing'), tSa = w('L10', 'Saudi'), t93 = w('L10', '93'), tK = w('L10', "Kushner's"), tOne = w('L10', 'one.');
    out.push({
      id: 'pie', from,
      sfx: [[0.05, 'swish', 0.4], [tF, 'scribble', 0.3], [t93, 'swish', 0.6], [t93 + 0.1, 'cash', 0.5], [tK, 'whoosh', 0.4], [tOne, 'pop', 0.7], [tOne + 0.05, 'tick', 0.5]],
      render(t, ctx) {
        let s = meetingHall({ floorY: 1150 });
        const sep = ramp(t, t93 - 0.1, t93 + 0.4, ease.back) * 40;
        const kk = ramp(t, tK - 0.2, tK + 0.4, ease.inOut);
        s += at({ x: 540, y: 960, s: 0.9 }, silver({ ...idle(t, 3), face: 0.2, lookX: 0.4, lookY: 0.8, mood: 'neutral', legs: false, armL: 'table', armR: 'table' }));
        s += at({ x: 190, y: 1130, s: 1.3 }, saudi({ ...idle(t, 1), face: 0.5, lookX: 0.6, lookY: 0.7, mood: 'happy', mouth: t > t93 ? 'grin' : undefined, lean: t > tSa ? 6 : 0, legs: false, armL: 'table', armR: t > t93 ? [160, -180] : 'table' }));
        s += at({ x: 890, y: 1130, s: 1.3 }, kushner({ ...idle(t, 2), face: -0.5, lookX: -0.7, lookY: 0.8, mood: t > tOne ? 'neutral' : 'neutral', mouth: t > tOne ? 'flat' : undefined, legs: false, armL: t > tOne ? 'shrug' : 'table', armR: t > tOne ? 'shrug' : 'table' }));
        // round table
        s += ellipse(540, 1080, 520, 120, { fill: '#7a4a2c' }) + rect(20, 1080, 1040, 90, { fill: '#5a311d', sw: 0, stroke: 'none' }) + path('M20,1080 V1170 H1060 V1080', { sw: 7 }) + ellipse(540, 1080, 520, 120, { stroke: INK, sw: 7 });
        s += at({ x: 540, y: 1020, s: 0.95 }, sharePie({ r: 300, sep, hiC: pop(t, tOne, 0.3) }));
        s += at({ x: 110, y: 1110, s: 0.85 }, tableFlag('saudi', { wave: t * 0.5 })) + at({ x: 975, y: 1110, s: 0.85 }, tableFlag('us', { wave: t * 0.5 + 1 }));
        const z = lerp(1.0, 1.28, kk) + tween(t, 0, ctx.dur, 0, 0.03, ease.linear);
        return zoomAt({ zoom: z, fx: lerp(540, 760, kk), fy: lerp(880, 960, kk) }, s);
      },
    });
  }

  // 13. the cuts: EA staff walk out of the studio with boxes; on "400 jobs" more come, a long line.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tEA = w('L11', 'EA'), t400 = w('L11', '400'), tJ = w('L11', 'jobs');
    out.push({
      id: 'cuts', from,
      sfx: [[0.05, 'swish', 0.4], [tEA, 'thud', 0.4], [t400, 'pop', 0.5], [tJ, 'pop', 0.5]],
      render(t, ctx) {
        let s = studioHall({ floorY: 1150 });
        s += at({ x: 540, y: 230 }, eaLogo(170));
        // walkers: start positions spread to the right, all walking left; later ones enter on "400" and "jobs"
        const ppl = [{ x0: 640, t0: -1, c: 0 }, { x0: 930, t0: -0.6, c: 1 }, { x0: 1200, t0: t400 - 0.9, c: 2 }, { x0: 1180, t0: t400 - 0.3, c: 3 }, { x0: 1180, t0: tJ - 0.2, c: 0 }, { x0: 1180, t0: tJ + 0.25, c: 1 }, { x0: 1180, t0: tJ + 0.7, c: 2 }];
        const sorted = ppl.map((p, i) => ({ ...p, i, back: i === 3 || i === 5, x: p.x0 - Math.max(0, t - p.t0) * 300 })).filter((p) => t > p.t0).sort((a, b) => b.back - a.back);
        for (const p of sorted) {
          const ph = (t - p.t0) * 7 + p.i;
          const cfg = p.i >= 4 ? crowd[(p.i * 3) % crowd.length] : staff[p.c];
          s += at({ x: p.x, y: (p.back ? 1110 : 1180) + Math.abs(Math.sin(ph)) * -6, s: p.back ? 0.86 : 1.05 }, person(cfg, { ...idle(t, p.i + 30), face: -0.6, lookX: -0.6, lookY: 0.3, mood: 'sad', stride: Math.sin(ph), armL: [-60, -230], armR: [60, -230], holdL: at({ x: 60, y: 60 }, boxOfStuff({ w: 160, h: 100, seed: p.i + 1 })) }));
        }
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 800 }, s);
      },
    });
  }

  // 14. BioWare: the studio's door, lit; the last worker walks past with a box; on "BioWare" the sign and lights go
  //     out and a shutter rolls down.
  {
    const from = n.word('L11', 'shut') - 0.1, w = W_(from);
    const tBW = w('L11', 'BioWare.');
    out.push({
      id: 'bioware', from,
      sfx: [[0.05, 'swish', 0.4], [tBW, 'fizzle', 0.5], [tBW + 0.3, 'thud', 0.6]],
      render(t, ctx) {
        const lit = t < tBW ? 1 : 0;
        let s = studioHall({ floorY: 1150, lights: t < tBW ? 1 : 0.6 });
        s += at({ x: 540, y: 1150 }, studioDoor({ lit, shut: ramp(t, tBW + 0.05, tBW + 0.6, ease.in) }));
        const x = 820 - t * 200;
        s += at({ x, y: 1180, s: 1.05 }, person(staff[1], { ...idle(t, 40), face: -0.6, lookX: -0.4, lookY: 0.2, mood: 'sad', stride: Math.sin(t * 7), armL: [-60, -230], armR: [60, -230], holdL: at({ x: 60, y: 60 }, boxOfStuff({ w: 160, h: 100, seed: 5 })) }));
        const z = tween(t, 0, ctx.dur, 1.0, 1.08, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 780 }, at({ y: shake(t, tBW + 0.6, 8, 0.3) }, s));
      },
    });
  }
  return out;
}
