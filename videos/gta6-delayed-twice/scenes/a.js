// Shots 1-6 and the loop: the fan waiting outside the games store (hook, L1; loop, L12), GTA V's 2013 launch at the
// counter (L2), ten years on the couch (L3), the trailer (L4), Rockstar's planner (L5) and the investor's screen (L6).
import { W, H, C, INK, at, rect, circle, line, path, text, tween, ramp, pop, shake, ease, clamp, lerp, zoomAt, rays } from '../../../engine/core.js';
import { idle, talk } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { bill } from '../../../engine/props/money.js';
import { storefront, campChair, sleepingBag, thermos, pizzaBoxes, cobweb, storeInside, counter, register, livingRoom, couch, couchFront, studio, devDesk, monthX, PLAN, investorOffice, stockScreen, gameBox } from '../props/sets.js';
import { fan, clerk, dev, investor } from '../cast.js';

export const PZ = { zoom: 1.1, fx: 520, fy: 700 };          // poster framing (first and last frame)
const FAN = { x: 735, y: 1238, s: 1.25 };

// the store front with the fan in his camp chair. o: { t, card, flip, sag 0..1 (slumps), web 0..1, look -1..1 }
export function waitFrame(o) {
  const t = o.t;
  let s = storefront({ t, card: o.card, flip: o.flip, glint: o.glint || 0, cardScale: o.cardScale || 1 });
  s += at({ x: 420, y: 1232 }, sleepingBag({})) + at({ x: 880, y: 1236 }, thermos());
  s += at({ x: FAN.x, y: FAN.y, s: FAN.s * 1.2 }, campChair({}));
  const sag = o.sag || 0;
  s += at({ x: FAN.x, y: FAN.y + sag * 10, s: FAN.s }, fan({ ...idle(t, 1), legs: 'sit', face: lerp(-0.55, -0.2, sag), lookX: lerp(-0.9, -0.3, sag), lookY: lerp(-0.5, 0.4, sag), mood: sag > 0.5 ? 'sad' : 'neutral', mouth: sag > 0.5 ? 'flat' : 'smile', tilt: -3 * sag + Math.sin(t * 0.9) * 1.2, lean: -4 * sag, armL: sag > 0.5 ? [-70, -150] : [-110, -170], armR: sag > 0.5 ? [80, -150] : 'chin', holdL: '' }));
  s += at({ x: FAN.x - 132 * FAN.s, y: FAN.y - 488 * FAN.s }, cobweb(o.web || 0, 150));
  return s;
}
export const posterState = () => ({ t: 0, card: 'FALL\n2025', flip: 0, sag: 0, web: 0 });

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the fan waits outside the store. "Rockstar": the box in the window glints; "delayed": the date card
  //    flips to MAY 2026; "twice": it flips again to NOV 2026; "Fans": he slumps; "twelve years": a cobweb spins.
  {
    const from = 0, w = W_(from);
    const tR = w('L1', 'Rockstar'), tD = w('L1', 'delayed'), tTw = w('L1', 'twice.'), tF = w('L1', 'Fans'), tY = w('L1', 'twelve');
    out.push({
      id: 'hook', from,
      sfx: [[tR, 'sparkle', 0.4], [tD, 'swish', 0.6], [tD + 0.15, 'thud', 0.5], [tTw, 'swish', 0.6], [tTw + 0.15, 'thud', 0.6], [tF, 'fail', 0.2], [tY, 'tick', 0.5]],
      render(t, ctx) {
        const st = posterState(); st.t = t;
        st.glint = ramp(t, tR - 0.1, tR + 0.6, ease.linear) * (t < tR + 0.6 ? 1 : 0);
        const f1 = ramp(t, tD - 0.05, tD + 0.3), f2 = ramp(t, tTw - 0.05, tTw + 0.3);
        st.card = f2 >= 0.5 ? 'NOV\n2026' : f1 >= 0.5 ? 'MAY\n2026' : 'FALL\n2025';
        st.flip = f2 > 0 ? f2 : f1;
        st.cardScale = 1 + 0.1 * Math.sin(clamp((t - tTw - 0.3) / 0.4) * Math.PI);
        st.sag = ramp(t, tF - 0.1, tF + 0.5);
        st.web = ramp(t, tY - 0.1, tY + 0.8, ease.out);
        const z = tween(t, 0, ctx.dur, PZ.zoom, PZ.zoom + 0.06, ease.linear);
        return zoomAt({ zoom: z, fx: PZ.fx, fy: PZ.fy }, waitFrame(st));
      },
    });
  }

  // 2. 2013: GTA V's launch at the counter. "GTA 5": the clerk lifts the box; "came out": the young fan takes it and
  //    cheers; "$800 million": the register flies open, its display reads $800M and bills burst out; "day one": the
  //    $800M tag pops above.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tG = w('L2', 'GTA'), tC = w('L2', 'came'), t2013 = w('L2', '2013.'), t800 = w('L2', '$800'), tDay = w('L2', 'day');
    out.push({
      id: 'gta5', from,
      sfx: [[tG, 'pop', 0.6], [tC, 'whoosh', 0.4], [t2013, 'cheer', 0.4], [t800, 'cash', 0.8], [t800 + 0.1, 'ding', 0.5], [tDay, 'pop', 0.6]],
      render(t, ctx) {
        let s = storeInside({ t });
        const give = ramp(t, tC - 0.1, tC + 0.4, ease.out);
        const cheer = t > t2013;
        // clerk behind the counter on the right
        s += at({ x: 800, y: 1090, s: 1.25 }, clerk({ ...idle(t, 4), legs: false, face: -0.45, lookX: -0.7, mood: 'happy', mouth: t > t800 ? 'grin' : 'smile', armL: give < 0.5 ? [-110, -300] : [-150, -230], armR: 'table' }));
        s += at({ x: 820, y: 1010 }, counter({ w: 520 }));
        const op = ramp(t, t800 - 0.05, t800 + 0.25, ease.back);
        s += at({ x: 930, y: 1010, s: 0.8 }, register({ drawer: op, display: t > t800 ? '$800M' : '' }));
        if (t > t800) for (let i = 0; i < 6; i++) { const k = clamp((t - t800) / 1.2), a = -Math.PI / 2 + (i - 2.5) * 0.35; s += at({ x: 930 + Math.cos(a) * 460 * k, y: 900 + Math.sin(a) * 460 * k + 700 * k * k, r: i * 40 + k * 200, op: 1 - k * 0.6 }, bill({ w: 110, h: 54 })); }
        // the young fan in front of the counter, left, full figure
        const F = { x: 330, y: 1200, s: 1.45 };
        s += at(F, fan({ ...idle(t, 2), face: 0.45, lookX: 0.8, lookY: -0.2, mood: cheer ? 'happy' : 'surprised', mouth: cheer ? 'grin' : 'o', stride: 0, armR: cheer ? 'cheer' : (give > 0.6 ? [150, -300] : 'down'), armL: cheer ? 'cheer' : 'hip' }, false));
        // the box: lifted by the clerk, passed across, then held high by the fan
        const hand0 = [800 - 110 * 1.25, 1090 - 300 * 1.25 - 40], hand1 = [F.x + 150 * F.s, F.y - 300 * F.s - 40], hand2 = [F.x + 112 * F.s, F.y - 452 * F.s - 60];
        const lift = pop(t, tG, 0.35);
        let bx = lerp(hand0[0], hand1[0], give), by = lerp(hand0[1] + 40 * (1 - lift), hand1[1], give);
        if (cheer) { const c = ramp(t, t2013, t2013 + 0.25, ease.out); bx = lerp(hand1[0], hand2[0], c); by = lerp(hand1[1], hand2[1], c); }
        s += at({ x: bx, y: by, r: cheer ? -8 : 0 }, gameBox({ w: 150, ver: 'V' }));
        // the day-one tag
        const tag = pop(t, tDay - 0.05, 0.4);
        if (tag > 0) s += at({ x: 760, y: 440, s: tag, r: -6 }, rect(-200, -80, 400, 160, { fill: C.yellow, r: 18 }) + text('$800M', 0, 34, { size: 110, font: 'marker' }) + circle(-170, -50, 12, { fill: '#fbf8f0', sw: 4 }));
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 820 }, s);
      },
    });
  }

  // 3. ten years on the couch: the calendar tears page after page (2014 ... 2023), the screen stays dark, the pizza
  //    boxes pile up, his beard grows ("ten years"), a cobweb spins over the TV ("trailer").
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tWait = w('L3', 'waited'), tTen = w('L3', 'ten'), tTr = w('L3', 'trailer.');
    out.push({
      id: 'wait', from,
      sfx: [[tWait, 'swish', 0.4], [tWait + 0.35, 'swish', 0.35], [tTen, 'swish', 0.4], [tTen + 0.3, 'swish', 0.35], [tTr, 'tick', 0.5]],
      render(t, ctx) {
        // years flip from 2014 to 2023 between "waited" and "trailer"
        const yk = clamp((t - tWait + 0.1) / Math.max(0.5, tTr - tWait));
        const yf = 2014 + yk * 9, y0 = Math.floor(Math.min(2023, yf)), frac = yk >= 1 ? 0 : yf - y0;
        const old = t > tTen;
        let s = livingRoom({ t, year: String(y0), nextYear: String(Math.min(2023, y0 + 1)), tear: frac, web: ramp(t, tTr - 0.2, tTr + 0.6) });
        s += at({ x: 640, y: 1200 }, pizzaBoxes(1 + Math.floor(yk * 4)));
        s += at({ x: 760, y: 1180 }, couch({}));
        s += at({ x: 780, y: 1150, s: 1.2 }, fan({ ...idle(t, 3), legs: 'sit', face: -0.6, lookX: -0.9, lookY: 0.1, mood: old ? 'sad' : 'neutral', mouth: 'flat', blink: old ? 0.45 : idle(t, 3).blink, armL: [-90, -150], armR: [90, -150] }, old));
        s += at({ x: 760, y: 1180 }, couchFront({}));
        const z = tween(t, 0, ctx.dur, 1.04, 1.1, ease.inOut);
        return zoomAt({ zoom: z, fx: 520, fy: 760 }, s);
      },
    });
  }

  // 4. the trailer: "finally": the TV lights up; "December": the sun rises over the sea; "promising 2025": 2025 lands
  //    on the screen and the fan jumps up cheering in a burst of confetti.
  {
    const from = n.start('L4') - 0.08, w = W_(from);
    const tFin = w('L4', 'finally'), tDec = w('L4', 'December'), tProm = w('L4', 'promising'), t25 = w('L4', '2025.');
    out.push({
      id: 'trailer', from,
      sfx: [[tFin, 'ding', 0.5], [tDec, 'rise', 0.4], [t25, 'pop', 0.8], [t25 + 0.05, 'cheer', 0.6]],
      render(t, ctx) {
        let s = livingRoom({ t, year: '2023', tv: ramp(t, tFin - 0.1, tFin + 0.2), sunP: ramp(t, tDec - 0.2, t25, ease.out), show2025: pop(t, t25 - 0.1, 0.4), web: 1 - ramp(t, tFin, tFin + 0.3) });
        s += at({ x: 640, y: 1200 }, pizzaBoxes(5));
        s += at({ x: 760, y: 1180 }, couch({}));
        const up = ramp(t, tProm, t25, ease.back);
        const jump = t > t25 ? Math.abs(Math.sin((t - t25) * 7)) * 50 * Math.max(0, 1 - (t - t25) / 1.6) : 0;
        if (up < 0.5) s += at({ x: 780, y: 1150, s: 1.2 }, fan({ ...idle(t, 3), legs: 'sit', face: -0.6, lookX: -0.9, lookY: -0.1, mood: 'surprised', mouth: 'o', armL: [-90, -150], armR: [90, -150] }));
        s += at({ x: 760, y: 1180 }, couchFront({}));
        if (up >= 0.5) s += at({ x: 760, y: 1290 - jump, s: 1.3 }, fan({ ...idle(t, 3), face: -0.4, lookX: -0.7, lookY: -0.3, mood: 'happy', mouth: 'grin', armL: 'cheer', armR: 'cheer' }));
        if (t > t25) s += at({ x: 760, y: 700 }, confettiBurst(t - t25, { n: 36, seed: 4 }));
        const z = tween(t, 0, ctx.dur, 1.12, 1.04, ease.inOut);
        return zoomAt({ zoom: z, fx: 380, fy: 760 }, s);
      },
    });
  }

  // 5. Rockstar's planner: the box magnet sits at fall 2025; "May 2025": the developer walks to it; "pushed": he
  //    slides it along the board to May 2026, a dashed arc behind it.
  {
    const from = n.start('L5') - 0.08, w = W_(from);
    const tMay = w('L5', 'May'), tR = w('L5', 'Rockstar'), tP = w('L5', 'pushed'), tM26 = w('L5', 'May', 1);
    out.push({
      id: 'delay1', from,
      sfx: [[0.05, 'swish', 0.4], [tR, 'sparkle', 0.3], [tP, 'whoosh', 0.6], [tM26 + 0.1, 'thud', 0.5]],
      render(t, ctx) {
        const k = ramp(t, tP - 0.05, tM26 + 0.2, ease.inOut);
        const pin = lerp(8.5, 16.8, k);
        let s = studio({ t, pin, trail: k > 0.05 ? [8.5, lerp(8.5, 16.8, k)] : null, logoGlint: Math.sin(clamp((t - tR) / 0.6) * Math.PI) });
        const px = monthX(pin);
        s += at({ x: 880, y: 1290 }, devDesk({ w: 520 }));
        // the developer pushes the box along the board (stands just left of it)
        const walk = ramp(t, tMay - 0.2, tP, ease.out);
        const dx = lerp(200, px - 130, walk);
        s += at({ x: dx, y: 1420, s: 1.1 }, dev({ ...idle(t, 5), face: 0.5, lookX: 0.8, lookY: -0.5, mood: k > 0.2 ? 'worried' : 'neutral', stride: walk > 0 && walk < 1 ? Math.sin(t * 12) * 0.6 : (k > 0 && k < 1 ? Math.sin(t * 10) * 0.5 : 0), sweat: k > 0.5 ? t : 0, armR: [(px - dx) / 1.1 - 30, (PLAN.y - 50 - 1420) / 1.1], armL: 'down' }));
        const z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 560, fy: 700 }, s);
      },
    });
  }

  // 6. the investor's screen: "Take-Two": he leans in to the screen; "stock": the line wobbles; "drop": it plunges
  //    red and he sweats.
  {
    const from = n.start('L6') - 0.08, w = W_(from);
    const tT = w('L6', 'Take-Two'), tS = w('L6', 'stock'), tD = w('L6', 'drop.');
    out.push({
      id: 'stock1', from,
      sfx: [[tT, 'pop', 0.5], [tD, 'fail', 0.45], [tD + 0.05, 'whoosh', 0.4]],
      render(t, ctx) {
        let s = investorOffice({ t });
        const d1 = ramp(t, tD - 0.1, tD + 0.3, ease.out);
        s += at({ x: 350, y: 720, s: 1.12 + 0.03 * pop(t, tT, 0.3) }, stockScreen({ drop1: d1, t }));
        s += at({ x: 760, y: 1260, s: 1.3 }, investor({ ...idle(t, 6), legs: false, face: -0.6, lookX: -0.9, lookY: -0.2, mood: d1 > 0.3 ? 'worried' : 'neutral', mouth: d1 > 0.3 ? 'wavy' : undefined, sweat: d1 > 0.3 ? t : 0, armL: d1 > 0.3 ? 'face' : 'table', armR: d1 > 0.3 ? 'head' : 'table' }));
        s += rect(-100, 1180, W + 200, 60, { fill: '#6e3f26', sw: 7 }) + rect(-100, 1240, W + 200, 400, { fill: '#5a311d', stroke: 'none' });
        const z = tween(t, 0, ctx.dur, 1.02, 1.08, ease.inOut);
        return zoomAt({ zoom: z, fx: 480, fy: 760 }, at({ x: shake(t, tD, 8, 0.4) }, s));
      },
    });
  }

  // 13. loop: back outside the store, the card back on FALL 2025 (the first frame).
  {
    const from = n.start('L12') - 0.12;
    out.push({
      id: 'loop', from, sfx: [[0.02, 'swish', 0.5]],
      render(t, ctx) {
        const st = posterState(); st.t = t - ctx.dur;   // the clock ends at 0, as on the first frame
        // ends exactly on the poster framing so the last frame equals the first
        const z = tween(t, 0, ctx.dur, PZ.zoom + 0.04, PZ.zoom, ease.out);
        return zoomAt({ zoom: z, fx: PZ.fx, fy: PZ.fy }, waitFrame(st));
      },
    });
  }
  return out;
}
