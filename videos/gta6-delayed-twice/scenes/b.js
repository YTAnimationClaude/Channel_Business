// Shots 7-12: the second slip on the planner and the second drop (L7), the polish (L8), the queue and the pre-release
// counter (L8b), launch night (L9), the $3.79 billion day (L10) and the record chart (L11).
import { W, H, C, INK, at, rect, circle, line, path, text, tween, ramp, pop, shake, ease, clamp, lerp, zoomAt, rays } from '../../../engine/core.js';
import { idle } from '../../../engine/character.js';
import { sparkle, confettiBurst, confettiRain, spotBeam } from '../../../engine/props/stagecraft.js';
import { moneyMountain, mountainY, bill } from '../../../engine/props/money.js';
import { storefront, studio, devDesk, monthX, PLAN, investorOffice, stockScreen, gameBox, recordStage, bar, trophy, clapper, record, campChair, sleepingBag, thermos } from '../props/sets.js';
import { fan, clerk, dev, investor, queue } from '../cast.js';
import { person } from '../../../engine/character.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 7a. six months later: the box magnet slips again from May to November 2026 ("again", "November"); the developer
  //     shrugs.
  {
    const from = n.start('L7') - 0.08, w = W_(from);
    const tSix = w('L7', 'Six'), tA = w('L7', 'again'), tN = w('L7', 'November.');
    out.push({
      id: 'delay2', from,
      sfx: [[0.05, 'swish', 0.4], [tA, 'whoosh', 0.6], [tN + 0.1, 'thud', 0.6]],
      render(t, ctx) {
        const k = ramp(t, tA - 0.1, tN + 0.25, ease.inOut);
        const pin = lerp(16.8, 22.6, k);
        let s = studio({ t, pin, trail: k > 0.05 ? [16.8, pin] : null, pinTilt: shake(t, tN + 0.1, 6, 0.4) });
        const shrug = ramp(t, tN, tN + 0.3, ease.back);
        s += at({ x: 230, y: 1420, s: 1.1 }, dev({ ...idle(t, 5), face: 0.15 + 0.35 * (1 - shrug), lookX: shrug > 0.5 ? 0.1 : 0.8, lookY: shrug > 0.5 ? 0 : -0.5, mood: shrug > 0.5 ? 'worried' : 'neutral', mouth: shrug > 0.5 ? 'wavy' : undefined, armL: shrug > 0.5 ? 'shrug' : 'down', armR: shrug > 0.5 ? 'shrug' : 'hip' }));
        s += at({ x: 820, y: 1290 }, devDesk({ w: 520 }));
        const z = tween(t, 0, ctx.dur, 1.06, 1.0, ease.inOut);
        return zoomAt({ zoom: z, fx: 640, fy: 700 }, s);
      },
    });
  }
  // 7b. "The stock fell again": the screen line plunges a second time; the investor's head drops to the desk.
  {
    const from = n.word('L7', 'The') - 0.08, w = W_(from);
    const tF = w('L7', 'fell'), tAg = w('L7', 'again.');
    out.push({
      id: 'stock2', from,
      sfx: [[tF, 'fail', 0.45], [tAg, 'thud', 0.5]],
      render(t, ctx) {
        let s = investorOffice({ t });
        const d2 = ramp(t, tF - 0.1, tF + 0.3, ease.out);
        s += at({ x: 350, y: 720, s: 1.12 }, stockScreen({ drop1: 1, drop2: d2, t }));
        const slump = ramp(t, tAg - 0.1, tAg + 0.25, ease.out);
        s += at({ x: 760, y: 1260 + slump * 60, s: 1.3 }, investor({ ...idle(t, 6), legs: false, face: -0.5, lookX: -0.6, lookY: lerp(-0.2, 0.9, slump), mood: 'sad', mouth: 'frown', tilt: -8 * slump, sweat: t, armL: 'table', armR: slump > 0.5 ? 'head' : 'face' }));
        s += rect(-100, 1180, W + 200, 60, { fill: '#6e3f26', sw: 7 }) + rect(-100, 1240, W + 200, 400, { fill: '#5a311d', stroke: 'none' });
        const z = tween(t, 0, ctx.dur, 1.08, 1.14, ease.inOut);
        return zoomAt({ zoom: z, fx: 500, fy: 760 }, at({ y: shake(t, tAg, 6, 0.35) }, s));
      },
    });
  }

  // 8. the polish: the developer rubs a big GTA VI box on a stand with a cloth; "polish": it shines; "deserve": a big
  //    glint sweeps across and sparkles pop round it.
  {
    const from = n.start('L8') - 0.08, w = W_(from);
    const tTime = w('L8', 'time'), tP = w('L8', 'polish'), tD = w('L8', 'deserve.');
    out.push({
      id: 'polish', from,
      sfx: [[tTime, 'scribble', 0.3], [tP, 'sparkle', 0.6], [tD, 'sparkle', 0.7], [tD + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        let s = studio({ t, pin: 22.6 });
        // a light cone over the stand
        s += path('M440,300 L640,300 L900,1180 L180,1180 Z', { fill: '#fff2b0', stroke: 'none', op: 0.12 });
        // the stand
        s += rect(380, 1060, 320, 160, { fill: '#e9e4d8', sw: 7, r: 6 }) + rect(350, 1040, 380, 30, { fill: '#c9c3b8', sw: 6 });
        const g1 = ramp(t, tP - 0.1, tP + 0.7, ease.linear), g2 = ramp(t, tD - 0.1, tD + 0.7, ease.linear);
        const glint = g2 > 0 ? g2 : g1;
        s += at({ x: 540, y: 790, s: 1 + 0.04 * Math.sin(clamp((t - tD) / 0.5) * Math.PI) }, gameBox({ w: 380, ver: 'VI', glint: glint > 0 && glint < 1 ? glint : 0 }));
        // the cloth in his arm, rubbing in circles on the box's right edge
        const rub = t > tTime - 0.3 ? 1 : 0;
        const cx = 700 + Math.cos(t * 9) * 26 * rub, cy = 840 + Math.sin(t * 9) * 30 * rub;
        s += at({ x: 870, y: 1300, s: 1.3 }, dev({ ...idle(t, 5), face: -0.5, lookX: -0.8, lookY: -0.2, mood: t > tP ? 'happy' : 'determined', mouth: t > tP ? 'smile' : 'flat', armL: [(cx - 870) / 1.3, (cy - 1300) / 1.3], armR: 'hip', holdL: at({ r: -25 + Math.sin(t * 9) * 8 }, path('M-8,-6 L70,-30 L84,40 L20,70 Q30,30 -8,-6 Z', { fill: '#9fd3ee', sw: 5 }) + path('M14,8 L66,-8 M26,30 L72,16', { stroke: '#6fb0d0', sw: 4 })) }));
        // sparkles
        const sp = [[330, 560, tP], [760, 600, tP + 0.15], [420, 1000, tD], [690, 470, tD + 0.1], [300, 800, tD + 0.2]];
        for (const [x, y, t0] of sp) { const k = pop(t, t0, 0.3) * (1 - ramp(t, t0 + 0.8, t0 + 1.2)); if (k > 0) s += at({ x, y, s: k, r: t * 60 }, sparkle(34)); }
        const z = tween(t, 0, ctx.dur, 1.0, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 800 }, s);
      },
    });
  }

  // 9. the queue: fans line up outside the store all night; the window's counter rolls up to 32,500,000 on "32.5
  //    million"; "before launch": the last fan arrives with a sleeping bag.
  {
    const from = n.start('L8b') - 0.08, w = W_(from);
    const tB = w('L8b', 'bought'), tN = w('L8b', '32.5'), tBef = w('L8b', 'before');
    out.push({
      id: 'queue', from,
      sfx: [[0.05, 'swish', 0.4], [tB, 'tick', 0.4], [tN, 'rise', 0.4], [tN + 0.9, 'ding', 0.6], [tBef, 'pop', 0.5]],
      render(t, ctx) {
        const k = ramp(t, tB, tN + 0.9, ease.out);
        const val = Math.round(32.5e6 * k);
        const str = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        const counterSvg = at({ x: 390, y: 640, s: 0.88 }, rect(-310, -150, 620, 300, { fill: '#1c1b22', r: 20 }) +
          rect(-286, -126, 572, 252, { fill: '#12202e', stroke: 'none', r: 10 }) +
          at({ x: -200, y: -50 }, gameBox({ w: 92, ver: 'VI' })) +
          text('COPIES', 50, -40, { size: 58, font: 'caption', weight: 700, fill: '#fbf8f0', ls: 6 }) +
          text(str, 0, 96, { size: 84, font: 'caption', weight: 700, fill: k >= 1 ? '#ffe066' : '#9ff07a' }));
        let s = storefront({ t, window: counterSvg });
        // the queue: five fans in a row in front of the window (back to front, small to big), the bearded fan first
        const Q = [[110, 1210, 0.82, 0], [250, 1214, 0.86, 1], [390, 1220, 0.88, 2], [530, 1226, 0.92, 3]];
        Q.forEach(([x, y, sc, i]) => { s += at({ x, y, s: sc }, person(queue[i], { ...idle(t, 10 + i), face: 0.5, lookX: 0.7, lookY: -0.2, mood: k > 0.9 ? 'happy' : 'neutral', armL: i % 2 ? 'cross' : 'down', armR: i % 2 ? 'cross' : 'phone' })); });
        // the latecomer slides in on "before"
        const late = ramp(t, tBef - 0.3, tBef + 0.2, ease.out);
        if (late > 0) s += at({ x: lerp(-120, 50, late), y: 1240, s: 0.95 }, person(queue[4], { ...idle(t, 15), face: 0.5, lookX: 0.6, mood: 'happy', stride: late < 1 ? Math.sin(t * 14) * 0.7 : 0, armR: [100, -170], holdR: at({ s: 0.5, y: 40 }, sleepingBag({ color: '#3d8f8a' })) }));
        s += at({ x: 740, y: 1236, s: 1.05 }, fan({ ...idle(t, 1), face: 0.2, lookX: -0.2, lookY: -0.4, mood: 'happy', mouth: 'smile', armL: 'hip', armR: 'hip' }));
        s += at({ x: 880, y: 1236 }, thermos());
        const z = tween(t, 0, ctx.dur, 1.08, 1.13, ease.inOut);
        return zoomAt({ zoom: z, fx: 500, fy: 700 }, s);
      },
    });
  }

  // 10. launch night: the card in the window reads NOV 19 2026; "launched": the door swings open, light floods out,
  //     the clerk hands over the box and the bearded fan holds it high; confetti.
  {
    const from = n.start('L9') - 0.08, w = W_(from);
    const tNov = w('L9', 'November'), tFin = w('L9', 'finally'), tL = w('L9', 'launched.');
    out.push({
      id: 'launch', from,
      sfx: [[tNov, 'tick', 0.5], [tFin, 'swish', 0.4], [tL - 0.1, 'whoosh', 0.5], [tL, 'cheer', 0.7], [tL + 0.05, 'ding', 0.5]],
      render(t, ctx) {
        const door = ramp(t, tFin, tL, ease.out);
        let s = storefront({ t, card: 'NOV 19\n2026', door, lightUp: door, cardScale: 1 + 0.08 * Math.sin(clamp((t - tNov) / 0.5) * Math.PI) });
        s += at({ x: 420, y: 1232 }, sleepingBag({})) + at({ x: 220, y: 1236, s: 1.1 }, campChair({}));
        // the clerk steps out of the door holding the box
        const out_ = ramp(t, tFin + 0.1, tL - 0.05, ease.out);
        const given = t > tL;
        if (out_ > 0) s += at({ x: lerp(1020, 920, out_), y: 1190, s: 0.95 }, clerk({ ...idle(t, 4), face: -0.5, lookX: -0.8, mood: 'happy', mouth: 'grin', armL: given ? 'wave' : [-130, -260], armR: 'down', holdL: given ? '' : at({ y: -40 }, gameBox({ w: 110, ver: 'VI' })) }));
        // the fan stands, then cheers with the box over his head
        const cheer = given;
        const jump = cheer ? Math.abs(Math.sin((t - tL) * 7)) * 46 * Math.max(0, 1 - (t - tL) / 1.8) : 0;
        s += at({ x: 760, y: 1260 - jump, s: 1.2 }, fan({ ...idle(t, 1), face: cheer ? -0.1 : 0.5, lookX: cheer ? 0 : 0.8, lookY: cheer ? -0.6 : -0.1, mood: cheer ? 'happy' : 'surprised', mouth: cheer ? 'grin' : 'o', armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : [120, -250], holdR: cheer ? at({ x: -40, y: -70, r: -8 }, gameBox({ w: 130, ver: 'VI' })) : '' }));
        if (t > tL) s += at({ x: 640, y: 640 }, confettiBurst(t - tL, { n: 44, seed: 9 }));
        const z = tween(t, 0, ctx.dur, 1.08, 1.13, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 700 }, s);
      },
    });
  }

  // 11. the money: a mountain of bills rises, the investor rides up on top of it cheering, the figure counts up to
  //     $3.79B on "$3.79 billion"; "single day": a one-day sun sweeps across behind.
  {
    const from = n.start('L10') - 0.08, w = W_(from);
    const tT = w('L10', 'Take-Two'), tSold = w('L10', 'sold'), tB = w('L10', '$3.79'), tDay = w('L10', 'single');
    out.push({
      id: 'billions', from,
      sfx: [[tT, 'pop', 0.4], [tSold, 'rise', 0.5], [tB, 'cash', 0.8], [tB + 0.6, 'cash', 0.6], [tDay, 'ding', 0.6]],
      render(t, ctx) {
        const rise = ramp(t, tSold - 0.2, tB + 0.6, ease.out);
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#f3c98a', stroke: 'none' });
        s += rays(540, 1100, 0, 1500, 20, '#f7d9a4', t * 0.15, 1);
        // the sun of a single day: rises on the left on "single", glows
        const sunK = ramp(t, tDay - 0.2, tDay + 0.6, ease.out);
        if (sunK > 0) s += circle(lerp(160, 240, sunK), lerp(1000, 560, sunK), 90, { fill: '#ffe08a', sw: 6, op: sunK });
        // the mountain
        const mh = lerp(250, 780, rise);
        s += at({ x: 540, y: 1560 }, moneyMountain({ w: 1500, h: mh, t, seed: 5 }));
        const topY = 1560 - mh * 0.97;
        s += at({ x: 540, y: topY + 10, s: 1.15 }, investor({ ...idle(t, 6), face: 0, lookY: -0.3, mood: 'happy', mouth: 'grin', armL: t > tB ? 'cheer' : 'hip', armR: t > tB ? 'cheer' : 'hip', stride: 0.2 }));
        // flying bills
        for (let i = 0; i < 8; i++) { const kk = ((t * 0.6 + i / 8) % 1); s += at({ x: 100 + i * 120 + Math.sin(t * 2 + i) * 30, y: 300 + kk * 900, r: i * 45 + t * 90 * (i % 2 ? 1 : -1), op: rise }, bill({ w: 100, h: 50 })); }
        // the figure
        const cnt = ramp(t, tB - 0.05, tB + 0.9, ease.out);
        if (cnt > 0) {
          const v = (3.79 * cnt).toFixed(2);
          s += at({ x: 540, y: 470, s: pop(t, tB - 0.05, 0.4) }, text('$' + v + 'B', 0, 60, { size: 190, font: 'marker', fill: '#fbf8f0', outline: INK, ow: 22 }));
        }
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 800 }, s);
      },
    });
  }

  // 12. the record chart on a stage: GTA V's $800M bar (with its box) and GTA VI's bar, which grows in five blocks
  //     the size of GTA V's ("five times"); "first day": both tags; "biggest": spotlights and a trophy on GTA VI; the
  //     film clapper and the record watch from the side ("entertainment history").
  {
    const from = n.start('L11') - 0.08, w = W_(from);
    const tFive = w('L11', 'five'), tFirst = w('L11', 'first'), tBig = w('L11', 'biggest'), tLaunch = w('L11', 'launch'), tEnt = w('L11', 'entertainment');
    out.push({
      id: 'record', from,
      sfx: [[0.1, 'pop', 0.5], [tFive, 'pop', 0.5], [tFive + 0.25, 'pop', 0.5], [tFive + 0.5, 'pop', 0.5], [tFive + 0.75, 'pop', 0.5], [tFirst, 'tick', 0.4], [tBig, 'rise', 0.5], [tLaunch, 'cheer', 0.6], [tEnt, 'pop', 0.5], [tEnt + 0.2, 'pop', 0.5]],
      render(t, ctx) {
        const lights = ramp(t, tBig - 0.1, tBig + 0.4);
        let s = recordStage({ t, lights });
        const unit = 120, base = 1170;
        const small = ramp(t, 0.05, 0.4, ease.back);
        const grow = ramp(t, tFive - 0.2, tFive + 1.0, ease.inOut);
        const hBig = lerp(unit, unit * 3.79 / 0.8, grow);
        // the side media (small, behind)
        const side = pop(t, tEnt - 0.05, 0.35);
        if (side > 0) {
          s += at({ x: 110, y: base, s: side }, bar({ w: 120, h: 120, color: '#8d8a86' }) + at({ y: -120 }, clapper()));
          s += at({ x: 975, y: base, s: side }, bar({ w: 120, h: 150, color: '#8d8a86' }) + at({ y: -220 }, record()));
        }
        // spotlights
        if (lights > 0) s += at({ x: 700, y: -60 }, spotBeam({ len: 1250, w0: 80, w1: 420, op: 0.28 * lights }));
        // GTA V bar
        s += at({ x: 330, y: base }, bar({ w: 210, h: unit * small, color: '#76b82a' }));
        s += at({ x: 330, y: base - unit * small - 95 }, gameBox({ w: 140, ver: 'V' }));
        s += at({ x: 330, y: base - unit * small - 230, s: pop(t, tFirst - 0.1, 0.35) }, text('$800M', 0, 0, { size: 70, font: 'marker', fill: '#fbf8f0', outline: INK, ow: 12 }));
        // GTA VI bar
        s += at({ x: 700, y: base }, bar({ w: 250, h: hBig, color: '#e8608f', blocks: grow > 0 ? 1 : 0, unit }));
        s += at({ x: 700, y: base - hBig - 105 }, gameBox({ w: 160, ver: 'VI', glint: lights > 0 && lights < 1 ? lights : 0 }));
        const top = base - hBig - 105;
        // the trophy lands beside the box on "biggest"
        const tr = pop(t, tBig, 0.4);
        if (tr > 0) s += at({ x: 880, y: top + 120, s: 0.7 * tr }, trophy());
        if (t > tLaunch) s += at({ x: 700, y: 400 }, confettiBurst(t - tLaunch, { n: 40, seed: 3 }));
        s += at({ x: 700, y: top - 150, s: pop(t, tFirst - 0.1, 0.35) }, text('$3.79B', 0, 0, { size: 80, font: 'marker', fill: '#ffe066', outline: INK, ow: 13 }));
        const z = tween(t, 0, ctx.dur, 1.0, 1.04, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 760 }, s);
      },
    });
  }
  return out;
}
