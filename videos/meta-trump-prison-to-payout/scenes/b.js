// Shots for L9-L15: factcheck (Meta drops its U.S. fact-checkers: the sign crashes down), probably (the Mar-a-Lago press
// conference: "Probably."), vip (the Capitol Rotunda, Zuckerberg in the gold seats), settle (the Oval Office: Trump signs
// Meta's settlement), pay (the $25 million cheque; $22 million flies to the presidential library), noadmit (Meta's
// sign: no wrongdoing admitted), loop (back to the poster).
import { W, H, C, INK, at, tween, ramp, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { cheque } from '../../../engine/props/drama.js';
import { bill } from '../../../engine/props/money.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { poster, zcam, POSTER_CAM } from './shared.js';
import { goldRoom, metaOffice, factSign, checkDesk, exitBox, podium, rotunda, vipChair, velvetRope, ovalOffice, resoluteDesk, settlementDoc, lawsuit, library, metaHQ } from '../props/sets.js';
import { metaMark } from '../props/logos.js';
import { trump } from '../props/trump.js';
import { zuckerberg } from '../props/people.js';
import { checkers, reporters, guests, lawyer } from '../cast.js';

// A U.S. flag on a floor stand (origin = foot), gently waving.
export function standFlag(t, { pole = 760, w = 230, h = 150 } = {}) {
  let s = ellipse(0, 4, 50, 10, { fill: C.shadow, stroke: 'none' }) + line(0, 0, 0, -pole, { sw: 12, stroke: '#8a6a3a' }) + line(0, 0, 0, -pole, { sw: 4, stroke: '#c8a24a' }) + circle(0, -pole - 14, 13, { fill: '#e0b44c', sw: 4 });
  const y0 = -pole + 10, wv = (x) => Math.sin(x / 60 - t * 3) * 10 * (x / w);
  let d = `M0,${y0}`; for (let x = 0; x <= w; x += 20) d += ` L${x},${y0 + wv(x)}`; d += ` L${w},${y0 + h + wv(w)}`; for (let x = w; x >= 0; x -= 20) d += ` L${x},${y0 + h + wv(x)}`; d += ' Z';
  s += path(d, { fill: '#f4ecd8', sw: 5 });
  for (let k = 0; k < 4; k++) { let sd = ''; for (let x = 0; x <= w; x += 20) sd += (x ? ' L' : 'M') + `${x},${y0 + 14 + k * 36 + wv(x)}`; s += path(sd, { stroke: C.red, sw: 13 }); }
  s += path(`M2,${y0 + 2} L${w * 0.42},${y0 + 2 + wv(w * 0.42)} L${w * 0.42},${y0 + h * 0.55 + wv(w * 0.42)} L2,${y0 + h * 0.55} Z`, { fill: C.blueDark, stroke: 'none' });
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 9. factcheck: Meta's office, three fact-checkers at their desks under the FACT CHECK sign. On "dropped" the sign
  //    snaps loose and crashes; on "fact-checkers" they stand up holding their boxes.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tMe = w('L9', 'Meta'), tDr = w('L9', 'dropped'), tFc = w('L9', 'fact-checkers.');
    const tLand = tDr + 0.55;
    out.push({
      id: 'factcheck', from,
      sfx: [[0.02, 'swish', 0.4], [tMe, 'pop', 0.3], [tDr, 'swish', 0.6], [tLand, 'crunch', 0.8], [tLand + 0.02, 'thud', 0.7], [tFc + 0.2, 'fail', 0.3]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = metaOffice({ t, floorY: 1250, signX: 880, signY: 470, winX: 380 });
        const fall = ramp(t, tDr, tLand, ease.linear);
        const up = t > tFc - 0.1;
        checkers.forEach((c, i) => {
          const x = 200 + i * 340;
          s += at({ x, y: 1380, s: 1.02 }, person(c, { ...idle(t, 30 + i), face: i === 1 ? 0 : (i ? -0.3 : 0.3), lookY: t > tLand ? -0.6 : 0.5, mood: t > tLand ? (up ? 'sad' : 'surprised') : 'neutral', mouth: t > tLand && !up ? 'gasp' : undefined,
            armL: up ? [-60, -230] : 'table', armR: up ? [60, -230] : 'table', bob: up ? -10 : 0, holdL: up ? at({ x: 60, y: 60 }, exitBox({ w: 150, h: 100 })) : '' }));
          s += at({ x, y: 1470 }, checkDesk({ w: 290, mag: up ? 0 : 1 }));
        });
        s += at({ x: 540, y: 200 }, factSign({ w: 620, h: 150, fall: t < tLand ? fall : 1 }));
        if (t > tLand) s += at({ x: 540, y: 1250 }, path('M-360,0 l-60,-40 M-330,-60 l-30,-70 M360,0 l60,-40 M330,-60 l30,-70', { sw: 8, op: 1 - clamp((t - tLand) / 0.4) }));
        return zcam({ zoom, fx: 540, fy: 880, dy: shake(t, tLand, 10, 0.35) }, s);
      },
    });
  }

  // 10. probably: the Mar-a-Lago press conference (7 January 2025). A reporter's question on "Asked"; Trump at the
  //     podium answers on "Probably." with a shrug.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tAs = w('L10', 'Asked'), tTh = w('L10', 'threats,'), tPr = w('L10', 'Probably.');
    out.push({
      id: 'probably', from,
      sfx: [[0.02, 'whoosh', 0.4], [tAs + 0.1, 'pop', 0.45], [tPr, 'pop', 0.7], [tPr + 0.1, 'ding', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.1, ease.inOut);
        let s = goldRoom({ t, wins: [160, 920], chand: null, floorY: 1250 });
        s += at({ x: 280, y: 1250 }, standFlag(t, { pole: 720 })) + at({ x: 720, y: 1250 }, standFlag(t + 1, { pole: 720 }));
        const ans = t > tPr - 0.05;
        s += at({ x: 520, y: 1260, s: 1.38 }, trump({ ...idle(t, 1), legs: false, face: 0.35, lookX: 0.7, lookY: 0.3, mood: ans ? 'smug' : 'neutral', mouth: ans ? 'smirk' : undefined, talk: ans && t < tPr + 0.6 ? talk(t, 2) : 0,
          armL: ans ? 'shrug' : 'table', armR: ans ? 'shrug' : 'table' }));
        s += at({ x: 520, y: 1420 }, podium({ w: 300, h: 340 }));
        // reporters, backs to us, mics up
        reporters.forEach((c, i) => { s += at({ x: 620 + i * 190, y: 1880 + (i % 2) * 40, s: 1.2 }, person(c, { ...idle(t, 40 + i), view: 'back', armR: i === 1 ? [90, -470] : 'down', armL: i === 0 ? [-40, -430] : 'down',
          holdR: i === 1 ? ellipse(0, -20, 16, 26, { fill: '#2a2932', sw: 4 }) + line(0, 0, 0, 40, { sw: 8 }) : '', holdL: i === 0 ? rect(-30, -50, 60, 90, { fill: '#2a2932', r: 8, sw: 4 }) : '' })); });
        if (t > tAs + 0.1 && t < tPr - 0.1) s += at({ s: pop(t, tAs + 0.1, 0.3) }, bubble('Is he responding\nto your threats?', 760, 1040, { tx: 830, ty: 1260, size: 50 }));
        if (ans) s += at({ x: 0, y: 0 }, at({ s: 1 }, bubble('Probably.', 760, 640, { tx: 620, ty: 820, size: 76 }))) + at({ x: 900, y: 560, s: popInOut(t, tPr, tPr + 0.8) }, sparkle(30));
        return zcam({ zoom, fx: 600, fy: 900 }, s);
      },
    });
  }

  // 11. vip: 20 January 2025, inside the Capitol Rotunda. A row of gold seats; the guests turn toward the oath at the
  //     left; on "Zuckerberg" the camera finds him; on "VIP" a velvet rope sweeps in front of his seat and it gleams.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tZu = w('L11', 'Zuckerberg'), tVi = w('L11', 'VIP');
    out.push({
      id: 'vip', from,
      sfx: [[0.02, 'whoosh', 0.4], [0.3, 'ring', 0.15], [tZu, 'swish', 0.5], [tVi, 'pop', 0.6], [tVi + 0.05, 'sparkle', 0.6]],
      render(t, ctx) {
        let s = rotunda({ t, floorY: 1240 });
        // Trump taking the oath at the left, small, behind a podium
        s += at({ x: 120, y: 1150, s: 0.95 }, trump({ ...idle(t, 1), legs: false, face: 0.4, mood: 'determined', armR: 'up', armL: 'table' }));
        s += at({ x: 120, y: 1240, s: 0.8 }, podium({ w: 240, h: 300, mic: false }));
        const row = [[340, guests[0]], [520, 'zuck'], [700, guests[1]], [880, guests[2]], [1060, guests[3]]];
        row.sort((p, q) => (p[1] === 'zuck') - (q[1] === 'zuck')).forEach(([x, c], i) => {
          s += at({ x, y: 1560, s: 0.95 }, vipChair({ h: 440 }));
          const pose = { ...idle(t, 50 + i), legs: 'sit', face: -0.55, lookX: -0.8, lookY: -0.1, armL: 'table', armR: 'table' };
          s += at({ x, y: 1560, s: 1.1 }, c === 'zuck' ? zuckerberg({ ...pose, mood: t > tVi ? 'smug' : 'neutral', mouth: t > tVi ? 'smile' : undefined, face: t > tZu ? -0.2 : -0.55, lookX: t > tZu ? 0.2 : -0.8 }, { suit: true }) : person(c, { ...pose, mood: 'neutral' }));
        });
        const rope = ease.out(ramp(t, tVi - 0.1, tVi + 0.3));
        if (rope > 0) s += at({ x: lerp(-400, 340, rope), y: 1700 }, velvetRope({ w: 360 }));
        if (t > tVi) s += `<ellipse cx="520" cy="1150" rx="170" ry="330" fill="#fff2b0" opacity="${0.25 * ramp(t, tVi, tVi + 0.3)}" filter="url(#glow)"/>` + at({ x: 640, y: 880, s: popInOut(t, tVi, tVi + 0.9) }, sparkle(34)) + at({ x: 400, y: 960, s: popInOut(t, tVi + 0.15, tVi + 1.0) }, sparkle(24));
        const k = ramp(t, tZu - 0.2, tZu + 0.5, ease.inOut);
        return zcam({ zoom: lerp(1.0, 1.25, k), fx: lerp(520, 540, k), fy: lerp(900, 1020, k) }, s);
      },
    });
  }

  // 12. settle: the Oval Office (29 January 2025, his second term). Meta's lawyer slides the settlement across the
  //     desk on "Meta"; Trump signs it on "settled"; on "ban" he holds it up.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tMe = w('L12', 'Meta'), tSe = w('L12', 'settled'), tLa = w('L12', 'lawsuit'), tBa = w('L12', 'ban.');
    out.push({
      id: 'settle', from,
      sfx: [[0.02, 'swish', 0.4], [tMe, 'swish', 0.6], [tSe + 0.05, 'scribble', 0.8], [tBa, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.03, 1.1, ease.linear);
        let s = ovalOffice({ t, floorY: 1240 });
        const held = t > tBa - 0.1;
        const slide = ease.out(ramp(t, tMe - 0.2, tMe + 0.3));
        const sign = ramp(t, tSe + 0.05, tLa + 0.2);
        s += at({ x: 420, y: 1290, s: 1.35 }, trump({ ...idle(t, 1), legs: false, face: 0.25, lookX: 0.4, lookY: held ? -0.1 : 0.7, mood: held ? 'happy' : 'determined', mouth: held ? 'grin' : undefined,
          armR: held ? [190, -460] : (sign > 0 && sign < 1 ? [140 + Math.sin(t * 30) * 10, -150] : 'table'), armL: 'table' }));
        s += at({ x: 540, y: 1330 }, resoluteDesk({ w: 820, h: 300 }));
        const dx = held ? 650 : lerp(1150, 600, slide), dy = held ? 640 : 1000, dr = held ? 4 : -4;
        s += at({ x: dx, y: dy, r: dr, s: held ? 0.9 : 0.75, sy: held ? 0.9 : 0.42 }, settlementDoc({ w: 380, h: 480, sign }));
        s += at({ x: 920, y: 1640, s: 1.25 }, person(lawyer, { ...idle(t, 60), face: -0.5, lookX: -0.8, lookY: 0.3, mood: 'neutral', armL: slide < 1 ? [-200, -280] : 'down', armR: 'hip',
          holdR: rect(-20, -60, 30, 110, { fill: '#2a2932', r: 6, sw: 4 }) }));
        if (held) s += at({ x: 880, y: 470, s: popInOut(t, tBa, tBa + 0.8) }, sparkle(32));
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  // 13. pay: the cheque from Meta, its amount counting up to $25,000,000 on "$25 million"; on "$22 million" bills
  //     stream off it into a model of the future presidential library, which glows on "library". Trump beams.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tPa = w('L13', 'pay'), tAm = w('L13', '$25'), tMi = w('L13', 'million,'), tAb = w('L13', '$22'), tLi = w('L13', 'library.');
    out.push({
      id: 'pay', from,
      sfx: [[0.02, 'whoosh', 0.4], [tPa, 'pop', 0.5], ...Array.from({ length: 6 }, (_, i) => [tAm + i * 0.1, 'tick', 0.35]), [tMi + 0.1, 'cash', 0.9], [tAb, 'swish', 0.6], [tAb + 0.4, 'swish', 0.5], [tLi, 'ding', 0.7], [tLi + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = ovalOffice({ t, floorY: 1300 });
        s += rect(-300, 0, 1680, 1920, { fill: '#1c1b22', stroke: 'none', op: 0.18 });
        const v = Math.round(25e6 * ramp(t, tAm, tMi + 0.1, ease.out) / 1e5) * 1e5;
        const amt = t < tAm ? '$0' : '$' + v.toLocaleString('en-US');
        const cs = pop(t, tPa, 0.4) * 0.92;
        const drain = ramp(t, tAb, tLi, ease.inOut);
        s += at({ x: 540, y: 560, s: cs, r: -3 }, cheque({ w: 800, h: 360, amount: amt, payTo: 'SETTLEMENT', words: 'twenty-five million dollars', from: ' ', paper: '#e8eefa' }) + at({ x: -270, y: -105 }, metaMark(80)) +
          (t > tMi ? at({ x: 370, y: -170, s: popInOut(t, tMi, tMi + 0.9) * 0.7 }, sparkle(40)) : ''));
        // the library model on a pedestal, right
        s += at({ x: 790, y: 1560 }, rect(-230, 0, 460, 60, { fill: '#7a4a2c', sw: 6, r: 6 }) + rect(-200, 60, 400, 140, { fill: '#6e3f26', sw: 6 }));
        s += at({ x: 790, y: 1560, s: 0.72 }, library({ w: 560, h: 420, fill: t > tLi ? ramp(t, tLi, tLi + 0.4) : drain * 0.4 }));
        // bills fly from the cheque to the library
        for (let i = 0; i < 14; i++) {
          const t0 = tAb + i * 0.11, k = ramp(t, t0, t0 + 0.8, ease.inOut);
          if (k <= 0 || k >= 1) continue;
          const x = lerp(540 + (rnd(i) - 0.5) * 300, 790, k), y = lerp(640, 1330, k) - Math.sin(k * Math.PI) * 240;
          s += at({ x, y, r: k * 360 * (rnd(i + 3) > 0.5 ? 1 : -1), s: 0.9 }, bill({ w: 120, h: 60 }));
        }
        if (t > tLi) for (const [dx, dy, r] of [[-180, -460, 30], [170, -420, 24], [0, -560, 34]]) s += at({ x: 790 + dx, y: 1560 + dy, s: popInOut(t, tLi, tLi + 1.0) }, sparkle(r));
        s += at({ x: 230, y: 1650, s: 1.3 }, trump({ ...idle(t, 1), face: 0.45, lookX: 0.6, lookY: drain > 0 ? 0.2 : -0.6, mood: 'happy', mouth: t > tMi ? 'grin' : 'smile', armR: t > tAb ? [220, -260] : 'hip', armL: 'hip' }));
        return zcam({ zoom, fx: 560, fy: lerp(860, 940, drain) }, s);
      },
    });
  }

  // 14. noadmit: Meta's headquarters sign. Zuckerberg and Meta's lawyer in front of it; on "no" he shakes his head and
  //     folds his arms; the lawyer snaps her folder shut.
  {
    const from = n.start('L14') - 0.1, w = W_(from);
    const tAd = w('L14', 'admitted'), tNo = w('L14', 'no'), tWr = w('L14', 'wrongdoing.');
    out.push({
      id: 'noadmit', from,
      sfx: [[0.02, 'whoosh', 0.4], [tNo, 'swish', 0.5], [tWr + 0.2, 'thud', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = metaHQ({ t, floorY: 1250 });
        const shakeHead = t > tNo && t < tNo + 0.7 ? Math.sin((t - tNo) * 22) * 0.45 : 0;
        const folded = t > tNo - 0.05;
        s += at({ x: 330, y: 1660, s: 1.35 }, zuckerberg({ ...idle(t, 2), face: 0.15 + shakeHead, lookX: 0.1, mood: folded ? 'determined' : 'neutral', mouth: folded ? 'flat' : undefined, armL: folded ? 'cross' : 'down', armR: folded ? 'cross' : 'down' }));
        const shut = t > tWr + 0.2;
        s += at({ x: 790, y: 1660, s: 1.25 }, person(lawyer, { ...idle(t, 60), face: -0.35, lookX: -0.5, mood: 'neutral', mouth: 'flat', armR: [110, -260], armL: [-60, -260],
          holdR: shut ? rect(-60, -40, 60, 80, { fill: '#2a2932', sw: 4, r: 4 }) : rect(-120, -40, 120, 80, { fill: '#fffdf6', sw: 4, r: 4 }) + line(-60, -40, -60, 40, { sw: 4 }) }));
        return zcam({ zoom, fx: 540, fy: 940 }, s);
      },
    });
  }

  // 15. loop: "All this, just months after..." back to the poster, settling exactly on the first frame.
  {
    const from = n.start('L15') - 0.15;
    out.push({
      id: 'loop', from,
      sfx: [[0.02, 'whoosh', 0.5], [0.1, 'sparkle', 0.3]],
      render(t, ctx) {
        const left = Math.max(0, ctx.dur - t);
        const zoom = lerp(POSTER_CAM.zoom, 1.14, ramp(left, 0, ctx.dur, ease.inOut));
        const s = poster({ t: -left });
        return zcam({ zoom, fx: POSTER_CAM.fx, fy: POSTER_CAM.fy }, s);
      },
    });
  }

  return out;
}
