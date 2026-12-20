// Shots for L10-L18: post (Musk's reply on his phone), vote (shareholders vote it through again), texas (Tesla's legal
// home moves to Texas), december (snow; a vote can't fix it), cancel2 (torn into four), appeal (up the marble steps),
// supreme (five justices give it all back, unanimously), worth ($139 billion), dollar (one dollar), loop (the poster).
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst, confettiRain } from '../../../engine/props/stagecraft.js';
import { skyline } from '../../../engine/props/office.js';
import { poster, P, zcam, POSTER_CAM, judgeFig, gavelAt } from './shared.js';
import { counselTable } from './a.js';
import { chanceryRoom, judgeBench, soundBlock, tornCheque, payCheque, impact, meetingHall, ballotBox, roadScene, movingTruck, signPost, phonePost,
  supremeRoom, supremeBench, highChair, oneDollar, spotCone, gavel, DC } from '../props/sets.js';
import { teslaT, teslaBadge, texasFlag, delawareFlag } from '../props/logos.js';
import { musk, muskCfg } from '../props/people.js';
import { judge, holder, justices, voters } from '../cast.js';

const money = (v) => '$' + Math.round(v).toLocaleString('en-US');

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 11. post: night, Musk's office. He glowers at his phone; his post types itself out word by word with the narration
  //     (his own words of 30 Jan 2024, SOURCES item 2); on "Delaware" he jabs the screen.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tFi = w('L10', 'fired'), tNe = w('L10', 'never'), tDe = w('L10', 'Delaware.');
    const msg = 'Never incorporate your company in the state of Delaware';
    out.push({
      id: 'post', from,
      sfx: [[0.02, 'whoosh', 0.4], [tFi, 'swish', 0.3], [tNe - 0.1, 'type', 0.6], [tNe + 0.5, 'type', 0.5], [tNe + 1.0, 'type', 0.5], [tDe + 0.1, 'ding', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#2a2f4a', stroke: 'none' });
        s += rect(60, 260, 960, 640, { fill: '#1b2140', sw: 8 }) + at({ x: 60, y: 900 }, skyline(960, 440, { seed: 5 }));
        s += line(540, 260, 540, 900, { sw: 8 }) + rect(-300, 1240, W + 600, H, { fill: '#3a3242', stroke: 'none' }) + line(-300, 1240, W + 300, 1240);
        // the post types out between "never" and "Delaware"
        const k = ramp(t, tNe - 0.25, tDe + 0.2, ease.linear), shown = msg.slice(0, Math.round(k * msg.length));
        const avatar = at({ s: 0.32, y: 120 }, musk({ legs: false, mood: 'angry', face: 0 }));
        const jab = t > tDe - 0.05 ? pop(t, tDe - 0.05, 0.25) : 0;
        s += at({ x: 640, y: 760, s: 0.95, r: 3 }, phonePost({ w: 560, h: 900, str: shown, caret: Math.sin(t * 10) > 0 ? 1 : 0, avatar }));
        // Musk at the left, phone-side, angry
        s += at({ x: 210, y: 1640, s: 1.3 }, musk({ ...idle(t, 1), face: 0.5, lookX: 0.8, lookY: 0.1, mood: 'angry', mouth: 'frown', talk: t > tFi - 0.1 && t < tNe ? talk(t, 2) : 0,
          armR: jab > 0 ? [lerp(160, 230, jab), -330] : [160, -330], armL: 'hip' }));
        return zcam({ zoom, fx: 560, fy: 900, dx: shake(t, tDe, 5, 0.25) }, s);
      },
    });
  }

  // 12. vote: Tesla's shareholder meeting. The taped cheque on the big screen; on "voted" the crowd's hands go up with
  //     green ballots, row after row; on "again" the cheque on the screen glows.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tVo = w('L11', 'voted'), tAg = w('L11', 'again,');
    out.push({
      id: 'vote', from,
      sfx: [[0.02, 'whoosh', 0.4], [tVo, 'cheer', 0.5], [tVo + 0.1, 'pop', 0.4], [tAg, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const glow = t > tAg ? popInOut(t, tAg, tAg + 1.4) : 0;
        const scr = at({ s: 0.8 }, tornCheque({ tape: 1, glow }));
        let s = meetingHall({ t, floorY: 1080, screen: scr });
        // three rows of voters seen from behind-ish, facing the stage
        const rows = [[960, 0.85, 7], [1180, 0.95, 6], [1420, 1.05, 5]];
        let k = 0;
        rows.forEach(([y, sc, nn], r) => {
          for (let i = 0; i < nn; i++) {
            const x = 80 + i * (920 / (nn - 1)) + (r % 2 ? 30 : 0), cfg = voters[k % voters.length];
            const up = ramp(t, tVo - 0.1 + r * 0.12 + i * 0.03, tVo + 0.25 + r * 0.12 + i * 0.03, ease.back);
            const arm = [lerp(90, 120, up), lerp(-150, -470, up)];
            s += at({ x, y, s: sc }, person(cfg, { ...idle(t, k + 30), legs: false, face: (540 - x) / 900, lookX: (540 - x) / 600, lookY: -0.5, mood: up > 0.5 ? 'happy' : 'neutral',
              armR: arm, armL: 'down', holdR: up > 0.3 ? at({ y: -30, r: -8 }, rect(-34, -46, 68, 92, { r: 6, fill: '#6fc05a', sw: 5 })) : '' }));
            k++;
          }
        });
        return zcam({ zoom, fx: 540, fy: 820 }, s);
      },
    });
  }

  // 13. texas: a box truck carrying Tesla's crate rolls along a desert road; the Delaware flag sign slides away behind,
  //     the Texas flag sign arrives on "Texas".
  {
    const from = n.word('L11', 'moved') - 0.15, w = W_(from);
    const tMo = w('L11', 'moved'), tTx = w('L11', 'Texas.');
    out.push({
      id: 'texas', from,
      sfx: [[0.02, 'whoosh', 0.5], [tMo, 'rise', 0.4], [tTx, 'ding', 0.7], [tTx + 0.05, 'pop', 0.5]],
      render(t, ctx) {
        const scroll = t * 900;
        let s = roadScene({ t, scroll, roadY: 1080 });
        // the Delaware sign goes by on the left at the start
        s += at({ x: 300 - scroll * 0.9, y: 1090 }, signPost(delawareFlag(300, 200, { t }), 560));
        // the Texas sign rolls in and stops on "Texas"
        const arr = ramp(t, tTx - 0.8, tTx, ease.out);
        s += at({ x: lerp(1500, 860, arr), y: 1090 }, signPost(texasFlag(300, 200, { t }), 560));
        const bounce = Math.abs(Math.sin(t * 16)) * -4;
        for (let i = 0; i < 3; i++) s += line(110 - i * 30, 860 + i * 70, 30 - i * 60, 860 + i * 70, { stroke: '#fbf8f0', sw: 8, op: 0.8 });
        s += at({ x: 480, y: 1250 }, movingTruck({ spin: t * 6, bounce }));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear), fx: 540, fy: 900 }, s);
      },
    });
  }

  // 14. december: back in Chancery, snow outside the window. The taped cheque on the easel; on "vote" a ballot box pops onto
  //     the bench beside the judge; on "couldn't fix it" she shakes her head and the tape strips peel and fade.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tDe = w('L12', 'December,'), tVo = w('L12', 'vote'), tFi = w('L12', 'fix');
    out.push({
      id: 'december', from,
      sfx: [[0.02, 'whoosh', 0.4], [tDe, 'sparkle', 0.3], [tVo, 'pop', 0.6], [tFi, 'swish', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.1, 1.16, ease.linear);
        const shakeHead = t > tFi - 0.2 ? Math.sin((t - tFi + 0.2) * 12) * 0.5 * (1 - ramp(t, tFi + 0.6, tFi + 1.0)) : 0;
        const peel = ramp(t, tFi, tFi + 0.6);
        let s = poster({ t: t + 12, g: 0.1, tape: 1 - peel, snow: 1, muskMood: 'worried', muskMouth: 'wavy', reach: 0.5, sweat: 1, judgeMood: 'determined', judgeTalk: t > tDe ? talk(t, 3) * 0.6 : 0 });
        // the ballot box of the June vote pops onto the bench; little shake lines by her head on "couldn't fix it"
        if (t > tVo - 0.05) s += at({ x: P.benchX - 140, y: P.benchY - 14, s: pop(t, tVo - 0.05) * 0.7 }, ballotBox({}));
        if (shakeHead) s += at({ x: P.benchX, y: P.benchY - 380 }, path('M-140,-40 q-20,40 0,80 M140,-40 q20,40 0,80', { sw: 7, op: Math.abs(shakeHead) * 1.6 }));
        return zcam({ zoom, fx: 500, fy: 880 }, s);
      },
    });
  }

  // 15. cancel2: the gavel slams on "Cancelled"; the cheque tears into four and the pieces fall; Musk clutches his head.
  {
    const from = n.start('L13') - 0.12, w = W_(from);
    const tCa = w('L13', 'Cancelled') + 0.1;
    out.push({
      id: 'cancel2', from,
      sfx: [[tCa - 0.2, 'whoosh', 0.5], [tCa, 'stamp', 1.0], [tCa + 0.04, 'swish', 0.8], [tCa + 0.5, 'thud', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.2, 1.26, ease.linear);
        const g = t < tCa ? ramp(t, 0, tCa, ease.in) : 1;
        const torn = t >= tCa, ap = ramp(t, tCa, tCa + 0.3, ease.out);
        const s = poster({ t: t + 14, g, pieces: torn ? 4 : 1, apart: ap, fall: ramp(t, tCa + 0.1, tCa + 1.0, ease.in) * 1.2, snow: 1, hit: torn ? clamp((t - tCa) / 0.35) : 0,
          muskMood: torn ? 'sad' : 'worried', muskMouth: torn ? 'gasp' : 'wavy', reach: 0.3, sweat: 1, muskArmL: torn ? 'head' : 'hip', judgeMood: 'angry' });
        return zcam({ zoom, fx: 520, fy: 900, dx: shake(t, tCa, 12, 0.4) }, s);
      },
    });
  }

  // 16. appeal: Musk marches up wide marble steps toward the Supreme Court's columns, the cheque pieces under his arm.
  {
    const from = n.start('L14') - 0.1, w = W_(from);
    const tAp = w('L14', 'appealed.');
    out.push({
      id: 'appeal', from,
      sfx: [[0.02, 'whoosh', 0.4], [tAp, 'stamp', 0.4], [tAp + 0.3, 'stamp', 0.3]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#cfe6f2', stroke: 'none' });
        // the temple front: pediment, columns
        s += path('M80,420 L540,230 L1000,420 Z', { fill: '#f3efe6', sw: 7 }) + rect(60, 420, 960, 50, { fill: '#e8e3d8', sw: 7 });
        for (let i = 0; i < 6; i++) { const x = 130 + i * 164; s += rect(x - 34, 470, 68, 560, { fill: '#f3efe6', sw: 6 }); for (const k of [-14, 0, 14]) s += line(x + k, 486, x + k, 1014, { stroke: 'rgba(0,0,0,0.12)', sw: 4 }); }
        s += rect(80, 470, 920, 560, { fill: 'rgba(40,40,60,0.18)', stroke: 'none' });
        s += at({ x: 540, y: 340 }, circle(0, 0, 40, { fill: DC.brass, sw: 5 }));
        // steps
        for (let i = 0; i < 10; i++) s += rect(-300, 1030 + i * 60, W + 600, 60, { fill: i % 2 ? '#e3ded2' : '#d8d2c2', sw: 5 });
        // Musk climbs, step by step, toward the door
        const p = ramp(t, 0, ctx.dur, ease.linear), step = Math.floor(p * 6), fr = p * 6 - step;
        const y = 1690 - step * 60 - ease.out(fr) * 60, x = lerp(300, 560, p);
        s += at({ x, y, s: lerp(1.3, 1.15, p) }, musk({ ...idle(t, 1), face: 0.3, lookX: 0.4, lookY: -0.5, mood: 'determined', mouth: 'flat', stride: Math.sin(t * 12) * 0.8, bob: -Math.abs(Math.sin(t * 12)) * 8,
          armR: [120, -250], holdR: at({ x: 30, y: 10, r: -12, s: 0.28 }, tornCheque({ pieces: 4, apart: 0.25 })), armL: 'down' }));
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }

  // 17. supreme: the Delaware Supreme Court, five justices high on their bench. Musk below holds the pieces up; on "gave"
  //     they fly up and fit back together into the whole cheque, glowing; on "Unanimously" all five lift their hands at
  //     the same moment.
  {
    const from = n.start('L15') - 0.1, w = W_(from);
    const tSu = w('L15', 'Supreme'), tGa = w('L15', 'gave'), tBa = w('L15', 'back.'), tUn = w('L15', 'Unanimously.');
    out.push({
      id: 'supreme', from,
      sfx: [[0.02, 'whoosh', 0.4], [tSu, 'rise', 0.4], [tGa, 'whoosh', 0.6], [tBa, 'sparkle', 0.8], [tBa + 0.05, 'ding', 0.6], ...[0, 1, 2, 3, 4].map(i => [tUn + 0.02 * i, 'pop', 0.35]), [tUn + 0.1, 'cheer', 0.3]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        let s = supremeRoom({ t, floorY: 1300 });
        const xs = [140, 340, 540, 740, 940];
        const un = ramp(t, tUn - 0.05, tUn + 0.2, ease.back);
        xs.forEach((x, i) => {
          s += at({ x, y: 430 }, highChair(150, 260));
          s += at({ x, y: 860, s: 0.8 }, person(justices[i], { ...idle(t, 40 + i), legs: false, face: (540 - x) / 900, lookX: (540 - x) / 700, lookY: 0.4, mood: un > 0.5 ? 'determined' : 'neutral',
            armL: 'table', armR: [lerp(104, 128, un), lerp(-196, -470, un)], holdR: un > 0 ? at({ r: lerp(60, -60, un) }, gavel({ len: 150, head: 90 })) : '' }));
        });
        s += at({ x: 540, y: 760 }, supremeBench({ w: 1060, h: 540 }));
        // the cheque pieces rise from Musk's arms and join up in the air
        const j = ramp(t, tGa - 0.1, tBa + 0.1, ease.inOut), cy = lerp(1180, 1000, j);
        if (j < 1) s += at({ x: lerp(330, 560, j), y: cy, s: lerp(0.35, 0.72, j), r: lerp(-10, 0, j) }, tornCheque({ pieces: 4, apart: lerp(0.4, 0, j) }));
        else {
          s += at({ x: 560, y: 1000 }, rays(0, 0, 300, 440, 14, '#fff3a0', t * 10, 0.4 * popInOut(t, tBa, ctx.dur + 1, 0.2)));
          s += at({ x: 560, y: 1000, s: 0.72 + 0.04 * popInOut(t, tBa, tBa + 0.5, 0.15) }, tornCheque({ pieces: 1, glow: popInOut(t, tBa, tBa + 1.4) }));
          for (const [dx, dy, r] of [[-280, -150, 26], [300, 120, 22], [260, -160, 18]]) s += at({ x: 560 + dx, y: 1000 + dy, s: popInOut(t, tBa + 0.05, tBa + 1.6) }, sparkle(r, {}));
        }
        // Musk below at the left
        const happy = t > tBa;
        s += at({ x: 170, y: 1690, s: 1.25 }, musk({ ...idle(t, 1), face: 0.5, lookX: 0.6, lookY: -0.7, mood: happy ? 'happy' : 'worried', mouth: happy ? 'grin' : 'wavy',
          armR: j < 0.3 ? [150, -300] : 'cheer', armL: happy ? 'cheer' : 'hip' }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 18. worth: the restored cheque fills the frame; Musk hugs its corner. On "worth" the amount starts to roll up from
  //     $56,000,000,000 and lands on $139,000,000,000 on "billion"; money rains.
  {
    const from = n.start('L16') - 0.1, w = W_(from);
    const tWo = w('L16', 'worth'), tAm = w('L16', '$139'), tBi = w('L16', 'billion.');
    out.push({
      id: 'worth', from,
      sfx: [[0.02, 'whoosh', 0.4], [tWo, 'rise', 0.5], [tWo + 0.3, 'tick', 0.3], [tWo + 0.6, 'tick', 0.3], [tAm, 'tick', 0.3], [tBi, 'cash', 0.9], [tBi + 0.05, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = supremeRoom({ t: t + 5, floorY: 1300 });
        s += rect(-300, -300, W + 600, H + 600, { fill: 'rgba(30,20,30,0.35)', stroke: 'none' });
        const v = Math.round(lerp(56, 139, ramp(t, tWo, tBi, ease.inOut))) * 1e9, done = t > tBi;
        s += at({ x: 540, y: 620 }, rays(0, 0, 360, 900, 16, '#fff3a0', t * 8, done ? 0.45 : 0.15));
        s += at({ x: 540, y: 760, s: 1.08 + (done ? 0.05 * popInOut(t, tBi, tBi + 0.4, 0.12) : 0), r: -3 }, tornCheque({ pieces: 1, amount: money(v), glow: done ? 1 : 0.3 }));
        if (done) s += confettiRain(t - tBi, { n: 26, seed: 3, speed: 520, size: 1.4 });
        s += at({ x: 300, y: 1680, s: 1.35 }, musk({ ...idle(t, 1), face: 0.4, lookX: 0.5, lookY: -0.6, mood: 'happy', mouth: 'grin', armR: [150, -520], armL: done ? 'cheer' : 'hip', blush: done ? 0.6 : 0 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 19. dollar: the courtroom goes dark; a single one-dollar bill flutters down in a spotlight and settles on the table.
  //     The shareholder (left) and Musk (right) watch it land, on "One dollar".
  {
    const from = n.start('L17') - 0.1, w = W_(from);
    const tDa = w('L17', 'damages'), tOn = w('L17', 'One'), tDo = w('L17', 'dollar.');
    out.push({
      id: 'dollar', from,
      sfx: [[0.02, 'whoosh', 0.3], [tDa, 'swish', 0.3], [tOn - 0.6, 'swish', 0.3], [tOn + 0.15, 'ding', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.12, ease.linear);
        let s = chanceryRoom({ t: t + 20, floorY: 1240, rail: 740, win: [880, 220], flag: 80, snow: 0 });
        s += rect(-300, -300, W + 600, H + 600, { fill: 'rgba(14,12,22,0.62)', stroke: 'none' });
        s += at({ x: 540, y: 1150 }, spotCone({ top: -1400, w0: 70, w1: 330, op: 0.22 }));
        // the table in the middle, the two men either side
        s += at({ x: 200, y: 1450, s: 1.12 }, person(holder, { ...idle(t, 6), legs: false, face: 0.5, lookX: 0.7, lookY: lerp(-0.6, 0.4, ramp(t, 0, tOn + 0.2)), mood: 'surprised', armL: 'table', armR: 'table' }));
        s += at({ x: 880, y: 1450, s: 1.12 }, musk({ ...idle(t, 1), legs: false, face: -0.5, lookX: -0.7, lookY: lerp(-0.6, 0.4, ramp(t, 0, tOn + 0.2)), mood: 'smug', mouth: 'smirk', armL: 'table', armR: 'table' }));
        s += at({ x: 540, y: 1150 }, rect(-330, 0, 660, 36, { r: 8, fill: DC.cherryLite, sw: 7 }) + rect(-300, 36, 600, 260, { fill: DC.cherry, sw: 7 }));
        // the bill flutters down, swinging, and settles flat on the table
        const q = ramp(t, 0, tOn + 0.15, ease.out), y = lerp(260, 1130, q), landed = q >= 1;
        const swingX = landed ? 0 : Math.sin(t * 3.2) * 90 * (1 - q);
        s += at({ x: 540 + swingX, y, r: landed ? 0 : Math.sin(t * 3.2 + 1) * 25 }, oneDollar({ w: 300, h: 130, flip: landed ? 0.4 : 0.4 + 0.6 * Math.abs(Math.cos(t * 2.4)) }));
        if (landed) s += at({ x: 540, y: 1120 }, impact(clamp((t - tOn - 0.15) / 0.5), { r: 120, n: 10, color: '#fff3c4' }));
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }

  // 20. loop: "Just two years earlier..." back to the poster, settling exactly on the first frame.
  {
    const from = n.start('L18') - 0.15, w = W_(from);
    out.push({
      id: 'loop', from,
      sfx: [[0.02, 'whoosh', 0.5], [0.1, 'sparkle', 0.3]],
      render(t, ctx) {
        const left = Math.max(0, ctx.dur - t);
        const zoom = lerp(POSTER_CAM.zoom, 1.12, ramp(left, 0, ctx.dur, ease.inOut));
        const s = poster({ t: -left });
        return zcam({ zoom, fx: POSTER_CAM.fx, fy: POSTER_CAM.fy }, s);
      },
    });
  }

  return out;
}
