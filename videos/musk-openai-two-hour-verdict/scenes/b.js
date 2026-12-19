// Shots for L9-L16: oath, partly, jury, right, toolate, sameday, appeal, loop.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { poster, P, juryBox, flagStand } from './shared.js';
import { zcam } from './a.js';
import { courtWall, bigClock, bench, witnessBox, counselTable, gavel, soundBlock, galleryBench, verdictForm, CR } from '../props/court.js';
import { deadlineDoor, higherCourt, phonePost, heart } from '../props/sets.js';
import { openaiBadge, openaiBlossom, xaiBadge } from '../props/logos.js';
import { musk, altman } from '../props/people.js';
import { jurors, judge, lawyer } from '../cast.js';

// A picture board on an easel: the OpenAI badge, an arrow, the xAI wordmark. p 0..1 the arrow fills.
function evidenceBoard({ w = 540, h = 300, p = 0 } = {}) {
  let s = line(-w / 2 + 60, h / 2, -w / 2 + 20, h / 2 + 200, { sw: 10 }) + line(w / 2 - 60, h / 2, w / 2 - 20, h / 2 + 200, { sw: 10 });
  s += rect(-w / 2 + 10, -h / 2 + 12, w, h, { r: 12, fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { r: 12, fill: '#fbfbf8', sw: 7 });
  s += at({ x: -w / 2 + 90, y: 0 }, openaiBadge(66)) + at({ x: w / 2 - 105, y: 0 }, xaiBadge(92));
  const x0 = -w / 2 + 160, x1 = w / 2 - 210, xe = lerp(x0, x1, ease.out(clamp(p)));
  s += path(`M${x0},0 L${x1},0`, { stroke: '#d9d4c8', sw: 18 });
  if (p > 0) s += path(`M${x0},0 L${xe},0`, { stroke: '#e8893a', sw: 18 }) + path(`M${xe - 22},-24 L${xe + 6},0 L${xe - 22},24`, { stroke: '#e8893a', sw: 14 });
  return s;
}

// A big balance scale. Origin = base. tip -1..1, cover 0..1 a dust sheet over it.
function bigScales({ h = 520, tip = 0, left = '', right = '' } = {}) {
  const a = tip * 12 * Math.PI / 180, L = 190, dx = Math.cos(a) * L, dy = Math.sin(a) * L;
  let s = ellipse(0, -10, 120, 26, { fill: CR.brass, sw: 7 }) + rect(-16, -h, 32, h - 10, { fill: CR.brass, sw: 7 }) + line(-4, -h + 20, -4, -30, { stroke: '#f0d48a', sw: 6 });
  s += line(-dx, -h + dy, dx, -h - dy, { sw: 14 }) + circle(0, -h, 22, { fill: CR.brass, sw: 6 });
  for (const k of [-1, 1]) {
    const px = k * dx, py = -h - k * dy;
    s += line(px, py, px - 90, py + 200, { sw: 5 }) + line(px, py, px + 90, py + 200, { sw: 5 });
    s += path(`M${px - 100},${py + 200} Q${px},${py + 280} ${px + 100},${py + 200} Z`, { fill: CR.brass, sw: 7 });
    s += at({ x: px, y: py + 190 }, k < 0 ? left : right);
  }
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 10. oath: Musk in the witness box raising his arm on "oath"; OpenAI's lawyer at the left; on "xAI" the lawyer swings
  //     an easel board round: the OpenAI badge, an arrow, the xAI badge; on "models" the arrow fills from OpenAI to xAI.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tOa = w('L9', 'oath'), tAs = w('L9', 'asked'), tXa = w('L9', 'xAI'), tTr = w('L9', 'train'), tMo = w('L9', 'models');
    out.push({
      id: 'oath', from,
      sfx: [[tOa, 'swish', 0.4], [tXa - 0.1, 'whoosh', 0.5], [tXa + 0.1, 'pop', 0.6], [tTr, 'rise', 0.5], [tMo + 0.3, 'ding', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = courtWall({ floorY: 1240, rail: 720, windows: [[900, 190]], t });
        s += at({ x: 120, y: 420 }, bigClock({ r: 86, hour: 10, min: 5 + t * 2 }));
        // the witness box, right of centre, Musk in it
        const sworn = t > tOa - 0.1 && t < tAs + 0.3;
        s += at({ x: 690, y: 1290, s: 1.3 }, musk({ ...idle(t, 1), legs: false, face: -0.35, lookX: -0.6, lookY: 0, mood: t > tTr ? 'neutral' : 'determined', armR: sworn ? 'up' : 'down', armL: 'down' }));
        s += at({ x: 700, y: 1500 }, witnessBox(460, 330));
        // the lawyer at the left, with the board
        const bp = ramp(t, tXa - 0.35, tXa + 0.05, ease.out);
        if (bp > 0) s += at({ x: 290, y: 690, sx: Math.max(0.05, bp), s: 0.72 }, evidenceBoard({ p: ramp(t, tTr, tMo + 0.3) }));
        s += at({ x: 190, y: 1600, s: 1.35 }, person(lawyer, { ...idle(t, 6), face: 0.4, lookX: 0.6, mood: 'determined', talk: t > tAs - 0.3 && t < tMo + 0.4 ? talk(t, 6) * 0.8 : 0, armR: bp > 0.5 ? 'point' : 'chin', armL: 'hip' }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 11. partly: close on Musk in the witness box. On "Partly" his bubble pops; Altman's eyebrows go
  //     up in the corner; on "standard practice" he shrugs, unbothered.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tPa = w('L10', 'Partly'), tCa = w('L10', 'called'), tSt = w('L10', 'standard');
    out.push({
      id: 'partly', from,
      sfx: [[tPa, 'pop', 0.7], [tPa + 0.3, 'tick', 0.4], [tSt, 'swish', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = courtWall({ floorY: 1400, rail: 760, windows: [], t });
        s += at({ x: 840, y: 420 }, bigClock({ r: 80, hour: 10, min: 8 + t * 2 }));
        const shrug = t > tSt - 0.1;
        s += at({ x: 520, y: 1520, s: 2.25 }, musk({ ...idle(t, 1), legs: false, face: -0.15, lookX: -0.2, mood: shrug ? 'smug' : 'neutral', mouth: shrug ? 'smirk' : undefined,
          talk: (t > tPa - 0.15 && t < tPa + 0.4) || (t > tCa && t < ctx.dur - 0.2) ? talk(t, 1) * 0.7 : 0, armL: shrug ? 'shrug' : 'down', armR: shrug ? 'shrug' : 'down' }));
        s += at({ x: 520, y: 1700 }, witnessBox(760, 460, { mic: false }));
        s += at({ x: 600, y: 1240 }, path('M0,0 C0,-60 -40,-90 -70,-120', { sw: 7 }) + at({ x: -74, y: -130, r: -40 }, rect(-18, -34, 36, 56, { r: 18, fill: '#3a3942', sw: 5 })));
        if (t > tPa - 0.05) s += at({ x: 300, y: 470, s: pop(t, tPa - 0.05) }, bubble('"Partly."', 0, 0, { size: 80, tx: 160, ty: 180 }));
        // Altman, small, front row corner, eyebrows up
        const shock = ramp(t, tPa + 0.2, tPa + 0.5);
        s += at({ x: 960, y: 1300, s: 0.95 }, altman({ ...idle(t, 2), legs: false, face: -0.6, lookX: -0.8, mood: shock > 0.5 ? 'surprised' : 'neutral', mouth: shock > 0.5 ? 'o' : undefined, armL: 'down', armR: 'down' }));
        return zcam({ zoom, fx: 540, fy: 880, dx: shake(t, tPa, 6, 0.3) }, s);
      },
    });
  }

  // 12. jury: the jury returns. The clock over the box ticks; the nine jurors pop back into their seats; on "two hours"
  //     the wedge on the clock stops short of the second lap; on "Unanimous" all nine raise their arms together.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tBa = w('L11', 'back'), tTw = w('L11', 'two'), tUn = w('L11', 'Unanimous');
    out.push({
      id: 'jury', from,
      sfx: [[0.05, 'tick', 0.5], [tBa, 'whoosh', 0.4], [tTw, 'tick', 0.5], [tTw + 0.3, 'ding', 0.6], [tUn, 'stamp', 0.7], [tUn + 0.05, 'pop', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.0, ease.inOut);
        let s = courtWall({ floorY: 1400, rail: 820, windows: [[110, 150]], t });
        const min = lerp(85, 110, ramp(t, 0, tTw + 0.3));
        s += at({ x: 640, y: 470 }, bigClock({ r: 150, hour: 9, min, wedge: [0, min, '#f6c945'] }));
        if (min > 60) s += at({ x: 640, y: 470 }, circle(0, 0, 170, { stroke: '#e8893a', sw: 10, op: 0.8 }));
        // jurors are back: each pops into its seat, staggered
        const vote = t > tUn - 0.05;
        let jb = '';
        const rows = [[5, -330, 0.85], [4, -150, 0.95]];
        let k = 0;
        const wbox = 900;
        rows.forEach(([nn, y, sc], r) => {
          for (let i = 0; i < nn; i++) {
            const x = 80 + i * (wbox - 160) / (nn - 1) + (r ? (wbox - 160) / (nn - 1) / 2 - 40 : 0);
            jb += at({ x, y: y - 10, s: sc }, rect(-58, -190, 116, 190, { r: 26, fill: CR.seat }) + rect(-44, -176, 88, 30, { r: 12, fill: 'rgba(255,255,255,0.16)', stroke: 'none' }));
            const t0 = tBa - 0.6 + k * 0.07, q = ramp(t, t0, t0 + 0.4, ease.out);
            if (q > 0) jb += at({ x, y: y + 60, s: sc * 0.92 * pop(t, t0) }, person(jurors[k], { ...idle(t, k + 20), legs: false, face: (i - (nn - 1) / 2) * -0.15, lookX: 0, lookY: 0.1, mood: vote ? 'determined' : 'neutral',
              armL: vote ? 'cheer' : 'down', armR: 'down', shadow: false }));
            k++;
          }
        });
        jb += at({ x: -20, y: 0 }, rect(0, -180, wbox + 40, 180, { fill: CR.maple }) + rect(-14, -204, wbox + 68, 32, { r: 8, fill: CR.mapleDark }));
        for (let i = 0; i < 5; i++) jb += rect(10 + i * (wbox + 20) / 5, -150, (wbox + 20) / 5 - 20, 120, { r: 6, fill: CR.mapleLite, sw: 4.5 });
        s += at({ x: 70, y: 1430 }, jb);
        return zcam({ zoom, fx: 540, fy: 900, dy: shake(t, tUn, 6, 0.3) }, s);
      },
    });
  }

  // 13. right: the big scales of justice, Musk's side and OpenAI's side hanging level, untouched. On "never" a dust sheet
  //     drops over the scales; on "right" a big question mark pops above.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tNe = w('L12', 'never'), tMu = w('L12', 'Musk'), tRi = w('L12', 'right');
    out.push({
      id: 'right', from,
      sfx: [[tNe, 'whoosh', 0.4], [tRi, 'pop', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = courtWall({ floorY: 1420, rail: 900, windows: [[150, 170], [930, 170]], t });
        const tip = Math.sin(t * 2.2) * 0.25 * (1 - ramp(t, tNe, tNe + 0.6));
        const left = at({ y: 22, s: 0.36 }, musk({ ...idle(t, 1), legs: 'sit', face: 0.2, lookY: -0.3, mood: 'determined', armL: 'down', armR: 'down', shadow: false }));
        const right = at({ y: -22 }, openaiBadge(56));
        s += at({ x: 540, y: 1400, s: 1.65 }, bigScales({ h: 400, tip, left, right }));
        if (t > tRi - 0.05) s += at({ x: 540, y: 380, s: pop(t, tRi - 0.05), r: wob(t, 1.5, 2) * 6 }, text('?', 0, 90, { size: 300, font: 'marker', fill: '#f6c945', anchor: 'middle', outline: INK, ow: 14 }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 14. toolate: a long corridor; Musk runs toward the courtroom door under its clock; on "too long" the iron gate slams
  //     down just before he gets there and he skids to a stop.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tWa = w('L13', 'waited'), tTo = w('L13', 'too'), tSu = w('L13', 'sue');
    out.push({
      id: 'toolate', from,
      sfx: [[0.05, 'whoosh', 0.4], [tTo + 0.1, 'thud', 1.0]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        let s = rect(-300, -300, W + 600, 1600, { fill: '#cfc6b3', stroke: 'none' });
        for (let i = 0; i < 9; i++) s += rect(-260 + i * 200, -300, 30, 1600, { fill: 'rgba(0,0,0,0.04)', stroke: 'none' });
        s += rect(-300, 1300, W + 600, 700, { fill: '#8f826c', stroke: 'none' }) + line(-300, 1300, W + 300, 1300);
        for (let i = 0; i < 8; i++) s += line(-200 + i * 200, 1300, -700 + i * 350, H + 300, { stroke: 'rgba(0,0,0,0.12)', sw: 5 });
        const shut = ramp(t, tTo - 0.25, tTo + 0.05, ease.in);
        s += at({ x: 700, y: 1300 }, deadlineDoor({ w: 380, h: 640, shut, lock: pop(t, tTo + 0.15) }));
        s += at({ x: 700, y: 460 }, bigClock({ r: 90, hour: 11, min: 59 + ramp(t, 0, tTo) * 1, glow: t > tTo ? 1 - ramp(t, tTo, tTo + 1) : 0 }));
        // Musk runs in from the left and skids
        const p = ramp(t, 0, tTo + 0.1, ease.outQuad);
        const x = lerp(-120, 360, p), stop = t > tTo + 0.05;
        s += at({ x, y: 1520, s: 1.4 }, musk({ ...idle(t, 1), face: 0.6, lookX: 0.8, mood: stop ? 'surprised' : 'determined', wide: stop, sweat: stop ? t : 0, mouth: stop ? 'gasp' : undefined,
          stride: stop ? 0.4 : Math.sin(t * 18), lean: stop ? -8 : 10, armL: stop ? 'head' : [-150, -200], armR: stop ? 'head' : [150, -320] }));
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, tTo + 0.05, 14, 0.4) }, s);
      },
    });
  }

  // 15. sameday: the judge at the bench bangs the gavel on "agreed"; the verdict form beside her; on "same day" the
  //     clock behind barely moved (morning sun in the window).
  {
    const from = n.start('L14') - 0.1, w = W_(from);
    const tJu = w('L14', 'judge'), tAg = w('L14', 'agreed'), tSa = w('L14', 'same');
    out.push({
      id: 'sameday', from,
      sfx: [[tAg, 'thud', 1.0], [tSa, 'tick', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = courtWall({ floorY: 1240, rail: 760, windows: [[880, 200]], t });
        s += at({ x: 880, y: 330 }, circle(0, 0, 50, { fill: '#ffe48a', sw: 6 }));
        s += at({ x: 240, y: 420 }, bigClock({ r: 110, hour: 10, min: 30 + ramp(t, tSa, tSa + 0.4) * 1, glow: t > tSa ? 1 - ramp(t, tSa + 0.2, tSa + 0.9) : 0 }));
        const up = t < tAg - 0.25 ? ramp(t, 0, tAg - 0.25) : 1 - ramp(t, tAg - 0.12, tAg, ease.in);
        const hand = [lerp(140, 150, up), lerp(-150, -330, up)], JX = 560, JY = 1150, JS = 1.55;
        s += at({ x: JX, y: JY, s: JS }, person(judge, { ...idle(t, 4), legs: false, face: 0.2, lookX: 0.4, lookY: 0.4, mood: 'determined', armR: hand, armL: 'table' }));
        s += at({ x: JX, y: 1460 }, bench(940, 420, { lamp: false }));
        s += at({ x: 650, y: 1040 }, soundBlock());
        s += at({ x: 300, y: 960, r: -6, s: 0.42 }, verdictForm({ ticks: 9, title: '' }));
        // the gavel in front of the bench top, held at the end of her arm line
        s += at({ x: JX + hand[0] * JS, y: JY + hand[1] * JS }, gavel({ ang: lerp(-30, 40, up), s: 0.8 }));
        if (t > tAg) s += at({ x: 650, y: 1000 }, rays(0, 0, 60, 140, 10, '#fff2b0', 0, 1 - ramp(t, tAg, tAg + 0.4)));
        return zcam({ zoom, fx: 540, fy: 880, dy: shake(t, tAg, 12, 0.35) }, s);
      },
    });
  }

  // 16. appeal: on the courthouse steps Musk types on his phone (the post); on "technicality" he scowls at it; on
  //     "appeal" the camera tilts up to a white higher court on a hill and he points up at it.
  {
    const from = n.start('L15') - 0.1, w = W_(from);
    const tCa = w('L15', 'calendar'), tVo = w('L15', 'vowed'), tAp = w('L15', 'appeal');
    out.push({
      id: 'appeal', from,
      sfx: [[0.1, 'type', 0.5], [tCa, 'type', 0.5], [tVo, 'whoosh', 0.5], [tAp, 'rise', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.0, ease.inOut);
        const tilt = 0;
        let s = rect(-300, -900, W + 600, 2600, { fill: '#9fd3ee', stroke: 'none' });
        for (const [x, y, r] of [[200, -300, 70], [800, -500, 90], [500, -150, 60]]) s += ellipse(x, y, r * 1.6, r * 0.7, { fill: '#fbfbf8', stroke: 'none', op: 0.9 });
        // the hill and the higher court far above
        s += path(`M-300,1000 C100,640 700,560 1380,820 L1380,1300 L-300,1300 Z`, { fill: '#8fbf6a', sw: 7 });
        for (const [x, y] of [[80, 900], [980, 860], [200, 820]]) s += at({ x, y }, ellipse(0, -50, 60, 70, { fill: '#5f9a4a', sw: 6 }) + line(0, 0, 0, 20, { sw: 10 }));
        s += at({ x: 680, y: 720, s: 0.62 }, higherCourt({ w: 520 }));
        if (t > tAp) s += at({ x: 680, y: 420 }, rays(0, 0, 120, 320, 14, '#fff2b0', t * 0.2, 0.6 * pop(t, tAp)));
        // the courthouse steps in the foreground
        for (let i = 0; i < 5; i++) s += rect(-300, 1180 + i * 60, W + 600, 60, { fill: i % 2 ? '#d9d2c2' : '#cfc8b8', sw: 5 });
        s += rect(-300, 1480, W + 600, 600, { fill: '#bfb7a5', stroke: 'none' });
        const pt = t > tVo - 0.1;
        const tech = t > tCa;
        s += at({ x: 420, y: 1560, s: 1.5 }, musk({ ...idle(t, 1), face: pt ? 0.3 : -0.1, lookX: pt ? 0.6 : 0.3, lookY: pt ? -1 : 0.8, mood: tech && !pt ? 'angry' : (pt ? 'determined' : 'neutral'),
          armR: pt ? [170, -420] : [130, -250], armL: 'hip' }));
        // the phone held out in front of him, screen to us, his post typing in
        if (!pt) s += at({ x: 420 + 130 * 1.5, y: 1560 - 250 * 1.5 - 80, s: 0.5, r: 6 }, phonePost({ p: ramp(t, 0, tCa + 0.8), angry: tech ? 1 : 0 }));
        return zcam({ zoom: zoom * (1 + 0.06 * ramp(t, tAp, ctx.dur)), fx: 600, fy: 860 }, s);
      },
    });
  }

  // 17. loop: back to the poster, settling exactly on the first frame (same state, same zoom).
  {
    const from = n.start('L16') - 0.1, w = W_(from);
    const tFi = w('L16', 'think');
    out.push({
      id: 'loop', from,
      sfx: [[0.02, 'whoosh', 0.4], [tFi, 'pop', 0.4]],
      render(t, ctx) {
        const left = Math.max(0, ctx.dur - t);
        const zoom = lerp(1.04, 1.0, ramp(left, 0, ctx.dur));
        const lift = 1 - ramp(left, 0.2, ctx.dur) * 0.4;
        const s = poster({ clock: -left, card: pop(t, tFi - 0.3) || (left < 0.3 ? 1 : 0), lift, altMood: 'neutral', altLook: -0.6 });
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  return out;
}
