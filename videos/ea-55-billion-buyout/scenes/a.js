// Shots 1-5 and the loop: the auction (hook, L1; loop, L12), EA's office (L2), the flat sales chart (L3), the buyers
// arriving at the boardroom table (L4) and the offer (L5).
import { W, H, C, INK, at, rect, circle, line, path, text, tween, ramp, pop, shake, ease, clamp, lerp, zoomAt } from '../../../engine/core.js';
import { idle, talk } from '../../../engine/character.js';
import { spotBeam } from '../../../engine/props/stagecraft.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { execDesk } from '../../../engine/props/office.js';
import { auctionRoom, controller, priceTag, paddle, lotPedestal, eaOffice, longTable, boardroom, briefcase, offerSheet, priceJump } from '../props/sets.js';
import { tableFlag } from '../props/logos.js';
import { kushner, saudi, silver, eaBoss } from '../cast.js';

export const PZ = { zoom: 1.0, fx: 540, fy: 800 };          // poster framing (first and last frame)
const SA = { x: 160, y: 1262, s: 1.2 }, KU = { x: 905, y: 1268, s: 1.2 }, SL = { x: 748, y: 1080, s: 0.9 };

// the auction room in any state. o: { t, up: 0..1 paddles raised, spot: 0..1 (the second spotlight on Kushner),
// look: 0..1 (the others turn to him), dim: 0..1, tagSwing, tagPop, glow }
export function auctionFrame(o) {
  const t = o.t, up = o.up || 0, spot = o.spot || 0, look = o.look || 0, dim = o.dim || 0;
  let s = auctionRoom({ t, floorY: 1150 });
  // Silver Lake's partner stands behind, to the right of the pedestal
  s += at(SL, silver({ ...idle(t, 3), face: lerp(-0.45, 0.55, look), lookX: lerp(-0.6, 0.9, look), lookY: -0.2, mood: look > 0.5 ? 'surprised' : 'neutral', legs: false, armL: up > 0.5 ? [-110, -300] : 'down', armR: 'down', holdL: up > 0.5 ? at({ r: -10 }, paddle({ h: 120, r: 42 })) : '' }));
  // the lot: pedestal, controller, the main spotlight
  s += at({ x: 540, y: 190 }, spotBeam({ len: 520, w0: 70, w1: 430, op: 0.22 + 0.08 * (1 - spot) }));
  s += at({ x: 540, y: 1090 }, lotPedestal({ w: 300, h: 330 }));
  s += at({ x: 540, y: 690, s: 1 + 0.04 * (o.glow || 0) }, controller({ w: 360, glow: o.glow || 0 }));
  s += at({ x: 445, y: 662, s: 1 + 0.18 * (o.tagPop || 0) }, priceTag('$55B', { swing: o.tagSwing || 0 }));
  if (dim > 0) s += rect(-100, -100, W + 200, H + 200, { fill: '#120a14', stroke: 'none', op: 0.35 * dim });
  // second spotlight onto Kushner
  if (spot > 0) s += at({ x: lerp(540, 860, spot), y: -40, r: lerp(0, -8, spot) }, spotBeam({ len: 1300, w0: 80, w1: 520, color: '#fff2b0', op: 0.3 * spot }));
  // the two buyers in front
  const paddleS = (face) => at({ r: 6 }, paddle({ h: 140, r: 50, face }));
  s += at(SA, saudi({ ...idle(t, 1), face: lerp(0.4, 0.75, look), lookX: lerp(0.6, 1, look), lookY: lerp(-0.6, -0.1, look), mood: look > 0.5 ? 'surprised' : 'happy', legs: false, armL: 'down', armR: up > 0 ? [lerp(96, 120, up), lerp(-132, -420, up)] : 'down', holdR: up > 0.3 ? paddleS('#fbf8f0') : '' }));
  s += at(KU, kushner({ ...idle(t, 2), face: lerp(-0.4, -0.15, spot), lookX: lerp(-0.6, -0.1, spot), lookY: lerp(-0.6, 0, spot), mood: spot > 0.5 ? 'happy' : 'neutral', mouth: spot > 0.5 ? 'smile' : undefined, legs: false, armR: 'down', armL: up > 0 ? [lerp(-96, -120, up), lerp(-132, -420, up)] : 'down', holdL: up > 0.3 ? at({ r: -6 }, paddle({ h: 140, r: 50 })) : '' }));
  if (spot > 0.6) s += at({ x: 1000, y: 640, s: pop(o.t, o.tSpot || 0, 0.3) }, sparkle(26)) + at({ x: 770, y: 600, s: pop(o.t, (o.tSpot || 0) + 0.1, 0.3) }, sparkle(18));
  return s;
}
export const posterState = () => ({ t: 0, up: 0, spot: 0, look: 0, dim: 0, tagSwing: 0, tagPop: 0, glow: 0 });

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the lot under the spotlight. "EA": the controller's buttons glow; "$55": the tag swings and grows;
  //    "billion": both buyers raise their paddles; "One buyer": the room dims; "Trump's son-in-law": a spotlight
  //    swings onto Kushner and the others turn to look at him.
  {
    const from = 0, w = W_(from);
    const tEA = w('L1', 'EA'), t55 = w('L1', '$55'), tB = w('L1', 'billion.'), tOne = w('L1', 'One'), tTr = w('L1', "Trump's"), tSon = w('L1', 'son-in-law.');
    out.push({
      id: 'hook', from,
      sfx: [[tEA + 0.05, 'sparkle', 0.4], [t55, 'tick', 0.6], [t55 + 0.05, 'cash', 0.5], [tB, 'whoosh', 0.5], [tB + 0.12, 'pop', 0.6], [tOne, 'thud', 0.35], [tTr - 0.1, 'swish', 0.6], [tSon, 'ding', 0.6]],
      render(t, ctx) {
        const st = posterState(); st.t = t;
        st.glow = Math.sin(clamp((t - tEA) / 0.5) * Math.PI);
        st.tagSwing = shake(t, t55, 10, 0.9) * 0.9;
        st.tagPop = Math.sin(clamp((t - t55) / 0.6) * Math.PI);
        st.up = ramp(t, tB - 0.1, tB + 0.25, ease.back) * (1 - ramp(t, tOne - 0.1, tOne + 0.3) * 0.0);
        st.dim = ramp(t, tOne - 0.1, tOne + 0.3);
        st.spot = ramp(t, tTr - 0.15, tTr + 0.3, ease.out); st.tSpot = tTr + 0.2;
        st.look = ramp(t, tSon - 0.1, tSon + 0.25, ease.out);
        const zoom = tween(t, 0, ctx.dur, PZ.zoom, PZ.zoom + 0.06, ease.linear);
        return zoomAt({ zoom, fx: PZ.fx, fy: PZ.fy }, auctionFrame(st));
      },
    });
  }

  // 2. EA's office: the boss at his desk. "September": he looks up from the papers; "Madden" and "The Sims": their
  //    boxes pop onto the shelf; "agreed": he signs; "private": the blinds drop over the window.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tSep = w('L2', 'September'), tMad = w('L2', 'Madden'), tSims = w('L2', 'Sims'), tAg = w('L2', 'agreed'), tPriv = w('L2', 'private.');
    out.push({
      id: 'office', from,
      sfx: [[0.05, 'swish', 0.4], [tMad, 'pop', 0.7], [tSims, 'pop', 0.7], [tAg, 'scribble', 0.6], [tPriv - 0.1, 'swish', 0.6], [tPriv + 0.3, 'thud', 0.4]],
      render(t, ctx) {
        const boxes = [pop(t, tMad, 0.35), pop(t, tSims, 0.35), 1, 1];
        const blind = ramp(t, tPriv - 0.15, tPriv + 0.35, ease.out);
        let s = eaOffice({ t, boxes, blind, chartP: 1, floorY: 1160 });
        const signing = t > tAg - 0.1 && t < tPriv;
        const sig = ramp(t, tAg, tPriv - 0.1);
        s += at({ x: 330, y: 1205, s: 1.45 }, eaBoss({ ...idle(t, 4), face: t < tSep ? 0.2 : (signing ? 0.25 : 0.45), lookX: signing ? 0.6 : 0.4, lookY: signing ? 1 : 0, mood: t > tPriv ? 'smug' : (t > tMad ? 'happy' : 'neutral'), legs: false, armL: 'table', armR: signing ? [150 + Math.sin(t * 16) * 10, -150] : 'table' }));
        s += at({ x: 540, y: 1150 }, execDesk(1000, 400, {}));
        // contract on the desk with a growing signature
        s += at({ x: 560, y: 1112 }, rect(-120, -34, 240, 50, { fill: '#fffdf6', sw: 5, r: 4 }) + (sig > 0 ? path(`M-80,0 q16,-18 32,0 t32,-4 t32,4 t32,-6`, { stroke: C.blueDark, sw: 4, dash: `${(sig * 140).toFixed(0)} 400` }) : ''));
        const z = tween(t, 0, ctx.dur, 1.02, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 760 }, s);
      },
    });
  }

  // 3. the sales chart, close: three bars pop up to the same height on "sales", "been", "stuck"; on "three years" a
  //    red dashed flat line runs across their tops.
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tSales = w('L3', 'sales'), tBeen = w('L3', 'been'), tStuck = w('L3', 'stuck'), tThree = w('L3', 'three');
    out.push({
      id: 'chart', from,
      sfx: [[tSales, 'pop', 0.5], [tBeen, 'pop', 0.5], [tStuck, 'pop', 0.5], [tThree, 'scribble', 0.4], [tThree + 0.4, 'fail', 0.25]],
      render(t, ctx) {
        const pp = (ramp(t, tSales, tSales + 0.2, ease.out) + ramp(t, tBeen, tBeen + 0.2, ease.out) + ramp(t, tStuck, tStuck + 0.2, ease.out)) / 3;
        const s = eaOffice({ t, blind: 1, chartP: pp, chartHi: ramp(t, tThree, tThree + 0.5, ease.out), floorY: 1160 });
        let boss = at({ x: 330, y: 1205, s: 1.45 }, eaBoss({ ...idle(t, 4), face: 0.6, lookX: 1, lookY: -0.2, mood: t > tThree ? 'worried' : 'neutral', sweat: t > tThree ? t : 0, legs: false, armL: 'table', armR: 'chin' }));
        const z = tween(t, 0, ctx.dur, 1.26, 1.32, ease.inOut);
        return zoomAt({ zoom: z, fx: 680, fy: 830 }, s + boss + at({ x: 540, y: 1150 }, execDesk(1000, 400, {})));
      },
    });
  }

  // 4. the boardroom: an empty table; the three buyers pop in on their names, each with a small table flag (Saudi
  //    flag for the fund, U.S. flags for Silver Lake and Affinity); briefcases land on the table.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tSa = w('L4', 'Saudi'), tSL = w('L4', 'Silver'), tJ = w('L4', 'Jared'), tAff = w('L4', 'Affinity.');
    out.push({
      id: 'buyers', from,
      sfx: [[0.05, 'swish', 0.4], [tSa, 'pop', 0.8], [tSL, 'pop', 0.8], [tJ, 'pop', 0.8], [tAff, 'ding', 0.5]],
      render(t, ctx) {
        let s = boardroom({ floorY: 1000 });
        const P = [{ x: 250, k: pop(t, tSa, 0.35), who: 'sa' }, { x: 540, k: pop(t, tSL, 0.35), who: 'sl' }, { x: 830, k: pop(t, tJ, 0.35), who: 'ku' }];
        for (const p of P) {
          if (p.k <= 0) continue;
          const base = { ...idle(t, p.x), legs: false, lookY: 0.2 };
          let fig;
          if (p.who === 'sa') fig = saudi({ ...base, face: 0.2, lookX: 0.4, mood: 'happy', armL: 'table', armR: 'table' });
          else if (p.who === 'sl') fig = silver({ ...base, face: 0, mood: 'neutral', armL: 'table', armR: 'table' });
          else fig = kushner({ ...base, face: -0.2, lookX: -0.3, mood: t > tAff ? 'happy' : 'neutral', mouth: t > tAff ? 'smile' : undefined, armL: t > tAff ? 'wave' : 'table', armR: 'table' });
          s += at({ x: p.x, y: 1010 + (1 - p.k) * 60, s: 1.05 * p.k }, fig);
        }
        s += at({ x: 540, y: 1220 }, longTable({ w0: 1100, w1: 900, len: 260 }));
        P.forEach((p, i) => {
          if (p.k <= 0) return;
          s += at({ x: p.x - 110, y: 1012, s: 0.9 * p.k }, tableFlag(i === 0 ? 'saudi' : 'us', { wave: t * 0.6 + i }));
          s += at({ x: p.x + 70, y: 1050, s: 0.8 * p.k }, briefcase({ color: ['#5a311d', '#2a2932', '#3a2416'][i] }));
        });
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 540, fy: 780 }, s);
      },
    });
  }

  // 5. the offer: the fund's man slides the offer across the table; "$210" lands on it; "quarter above the market":
  //    the price chart on the wall screen jumps up.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tOff = w('L5', 'offered'), t210 = w('L5', '$210'), tShare = w('L5', 'share,'), tQ = w('L5', 'quarter'), tMk = w('L5', 'market.');
    out.push({
      id: 'offer', from,
      sfx: [[tOff - 0.1, 'swish', 0.6], [t210, 'stamp', 0.8], [t210 + 0.05, 'cash', 0.5], [tQ, 'rise', 0.5], [tMk, 'ding', 0.6]],
      render(t, ctx) {
        let s = boardroom({ floorY: 1000 });
        // the wall screen with the price line
        s += at({ x: 790, y: 470 }, rect(-200, -150, 400, 300, { fill: '#2a2932', r: 14, sw: 7 }) + priceJump({ w: 360, h: 260, p: ramp(t, tQ - 0.05, tMk, ease.out) }));
        const slide = ramp(t, tOff - 0.2, t210 - 0.05, ease.out);
        s += at({ x: 250, y: 1260, s: 1.4 }, saudi({ ...idle(t, 1), face: 0.45, lookX: 0.8, lookY: 0.4, mood: 'happy', mouth: t > t210 ? 'grin' : undefined, legs: false, armL: 'table', armR: [lerp(110, 170, slide), lerp(-200, -170, slide)] }));
        s += at({ x: 850, y: 1210, s: 1.25 }, silver({ ...idle(t, 3), face: -0.4, lookX: -0.7, lookY: 0.5, mood: t > tQ ? 'happy' : 'neutral', legs: false, armL: 'table', armR: 'table' }));
        s += at({ x: 540, y: 1250 }, longTable({ w0: 1200, w1: 1000, len: 200 }));
        s += at({ x: lerp(380, 560, slide), y: 960, r: lerp(-12, -3, slide), s: 0.78 }, offerSheet({ p: pop(t, t210, 0.3) }));
        const z = tween(t, 0, ctx.dur, 1.04, 1.1, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 800 }, at({ x: shake(t, t210, 8, 0.3) }, s));
      },
    });
  }

  // 15. loop: "All because, one Monday in 2025..." The auction rewinds to the poster: the spotlight swings back, the
  //     paddles come down, the room brightens. The last frames are exactly frame 0.
  {
    const from = n.start('L12') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0.05, 'whoosh', 0.5], [0.4, 'rise', 0.3]],
      render(t, ctx) {
        const k = ramp(t, 0.1, ctx.dur - 0.5, ease.inOut);
        if (k >= 1) return zoomAt(PZ, auctionFrame(posterState()));
        const st = posterState(); st.t = t;
        st.up = 1 - k; st.spot = 1 - ramp(k, 0, 0.6); st.look = 1 - ramp(k, 0, 0.5); st.dim = 1 - ramp(k, 0.2, 0.9);
        const z = lerp(PZ.zoom + 0.08, PZ.zoom, ease.out(k));
        let streak = '';
        const a = Math.sin(k * Math.PI);
        for (let i = 0; i < 6; i++) { const y = (i * 330 + (1 - k) * 2600) % 1920; streak += `<rect x="0" y="${y.toFixed(1)}" width="1080" height="${10 + 8 * (i % 3)}" fill="#ffffff" opacity="${(0.16 * a).toFixed(2)}"/>`; }
        return zoomAt({ zoom: z, fx: PZ.fx, fy: PZ.fy }, auctionFrame(st)) + streak;
      },
    });
  }
  return out;
}
