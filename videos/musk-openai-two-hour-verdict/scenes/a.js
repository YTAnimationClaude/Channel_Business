// Shots for L1-L8: hook (poster), clock, lab, gift, leave, grow, sued, charity, oakland.
import { W, H, C, INK, at, cam, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { bill, billStack, moneyBag } from '../../../engine/props/money.js';
import { execDesk, execChair, wallClock, plant, bigWindow, skyline, execDoor } from '../../../engine/props/office.js';
import { poster, P, claimCard, juryBox, flagStand } from './shared.js';
import { courtWall, bigClock, clockWedge, bench, counselTable, galleryBench, CR } from '../props/court.js';
import { labRoom, charityJar, growingHQ, chatWindow, moneyCrate, promiseScroll, heart } from '../props/sets.js';
import { openaiBadge, microsoftMark } from '../props/logos.js';
import { musk, altman } from '../props/people.js';
import { jurors, judge } from '../cast.js';

// camera that zooms about the frame point (fx, fy) without moving it; dx/dy pan
// The clock with laps: the first hour fills the face yellow, the second hour an orange wedge on top; a lap counter
// of two pips under the centre. Origin = centre.
export function clockLaps(r, min, glow = 0) {
  const lap1 = Math.min(min, 59.99), lap2 = Math.max(0, min - 60);
  let s = bigClock({ r, hour: 9, min, glow, wedge: [0, lap1, '#f6c945'] });
  if (lap2 > 0) s += clockWedge(r - 6, 0, lap2, { color: '#e8893a', op: 0.7 });
  // redraw the hands on top of the wedges
  const ma = (min % 60) / 60 * Math.PI * 2, ha = (9 + min / 60) / 12 * Math.PI * 2;
  s += line(0, 0, Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5, { sw: 13 }) + line(0, 0, Math.sin(ma) * r * 0.78, -Math.cos(ma) * r * 0.78, { sw: 8 }) + circle(0, 0, 11, { fill: '#e8553a', sw: 5 });
  return s;
}
export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. On "lawsuit" Musk lifts the claim higher; on "OpenAI" Altman winces; on "$134" the card
  //    re-pops, shines, with a cash sound.
  {
    const from = 0, w = W_(from);
    const tLaw = w('L1', 'lawsuit'), tOA = w('L1', 'OpenAI'), tAm = w('L1', '$134'), tBi = w('L1', 'billion');
    out.push({
      id: 'hook', from,
      sfx: [[tLaw, 'whoosh', 0.4], [tOA, 'pop', 0.4], [tAm, 'cash', 0.8], [tAm + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        const k = t < tAm ? 1 : 1 + 0.25 * Math.sin(clamp((t - tAm) / 0.35) * Math.PI);
        const lift = t < tLaw ? 1 : 1 - 0.18 * Math.sin(clamp((t - tLaw) / 0.4) * Math.PI);
        const s = poster({ clock: t, card: k, lift, shine: t > tAm ? pop(t, tAm) : 0, altMood: t > tOA ? 'worried' : 'neutral', altLook: t > tOA ? -0.8 : -0.6,
          muskTalk: t > tLaw - 0.4 && t < tBi + 0.4 ? talk(t, 1) * 0.6 : 0 });
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, tAm, 6, 0.3) }, s);
      },
    });
  }

  // 2. clock: close on the wall clock over the jury box. On "jury" the jurors look up; on "two" the minute hand whirls
  //    round almost twice, the wedge of time filling, and stops short of the second lap on "hours".
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tJu = w('L2', 'jury'), tTw = w('L2', 'two'), tHo = w('L2', 'hours');
    out.push({
      id: 'clock', from,
      sfx: [[0.02, 'tick', 0.5], [tTw - 0.1, 'whoosh', 0.5], [tTw + 0.2, 'tick', 0.5], [tTw + 0.45, 'tick', 0.5], [tHo + 0.35, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const spin = ramp(t, tTw - 0.15, tHo + 0.35, ease.inOut);
        const min = spin * 110;
        let s = courtWall({ floorY: 1500, rail: 900, windows: [[90, 150]], t });
        // the clock fills the upper frame; behind the hand a yellow wedge of the time that has gone by
        s += at({ x: 560, y: 560 }, clockLaps(230, min, t > tHo + 0.35 ? 1 - ramp(t, tHo + 0.35, tHo + 1) : 0));
        // jurors' heads below, looking up at it
        const up = ramp(t, tJu - 0.2, tJu + 0.2);
        s += at({ x: 120, y: 1400 }, juryBox(t, { w: 860, look: 0, mood: up > 0.5 ? 'surprised' : 'neutral', seeds: 3 }));
        return zcam({ zoom, fx: 560, fy: 820, dy: lerp(0, -40, up) }, s);
      },
    });
  }

  // 3. lab: 2015, a small plain lab with the OpenAI sign. Musk walks in from the left on "Musk"; Altman already there;
  //    on "start" both cheer and confetti flies; on "nonprofit" a red heart pops beside the sign.
  {
    const from = n.start('L3') - 0.12, w = W_(from);
    const tMu = w('L3', 'Musk'), tSt = w('L3', 'start'), tNo = w('L3', 'nonprofit');
    out.push({
      id: 'lab', from,
      sfx: [[0.05, 'whoosh', 0.3], [tMu, 'swish', 0.4], [tSt, 'cheer', 0.5], [tSt + 0.05, 'pop', 0.4], [tNo, 'sparkle', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.12, 1.2, ease.linear);
        let s = labRoom({ t, floorY: 1300, logo: { x: 560, y: 470 }, heartP: pop(t, tNo) });
        if (t > tNo) for (const [dx, dy, r] of [[-60, -40, 22], [80, 30, 18]]) s += at({ x: 770 + dx, y: 400 + dy, s: pop(t, tNo + 0.1) }, sparkle(r, {}));
        // two desks with old monitors in the back
        s += at({ x: 820, y: 1120 }, rect(-150, -14, 300, 28, { fill: '#c9a477', sw: 6 }) + line(-130, 14, -130, 180, { sw: 8 }) + line(130, 14, 130, 180, { sw: 8 }) + at({ y: -14 }, rect(-90, -150, 180, 130, { r: 10, fill: '#d8d2c2', sw: 6 }) + rect(-72, -134, 144, 96, { r: 6, fill: '#2f6f8f', sw: 4 }) + rect(-20, -20, 40, 20, { fill: '#d8d2c2', sw: 5 })));
        const cheer = t > tSt;
        const b = cheer ? -Math.abs(Math.sin((t - tSt) * 8)) * 12 * (1 - ramp(t, tSt + 0.8, tSt + 1.4)) : 0;
        // Altman, right of centre
        s += at({ x: 690, y: 1500, s: 1.32 }, altman({ ...idle(t, 2), face: -0.4, lookX: -0.6, lookY: -0.1, mood: cheer ? 'happy' : 'neutral', mouth: cheer ? 'grin' : undefined,
          armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : 'down', bob: b }));
        // Musk walks in from the left
        const p = ramp(t, tMu - 0.6, tMu + 0.2, ease.out);
        const mx = lerp(-200, 330, p);
        s += at({ x: mx, y: 1510, s: 1.36 }, musk({ ...idle(t, 1), face: 0.4, lookX: 0.6, lookY: -0.1, mood: cheer ? 'happy' : 'smug', mouth: cheer ? 'grin' : undefined,
          stride: p < 1 ? Math.sin(t * 14) * 0.8 : 0, armL: cheer ? 'cheer' : 'down', armR: cheer ? 'cheer' : 'down', bob: b }));
        if (cheer) s += at({ x: 540, y: 600 }, confettiBurst(t - tSt, { n: 40, seed: 4, speed: 1000 }));
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }

  // 4. gift: Musk tips a stack of cash into the big charity jar: bills fly in on "$38", the jar fills; on "count" he
  //    taps his chin, counting.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tGa = w('L4', 'gave'), tAm = w('L4', '$38'), tCo = w('L4', 'count');
    out.push({
      id: 'gift', from,
      sfx: [[tGa, 'whoosh', 0.4], [tAm, 'cash', 0.7], [tAm + 0.3, 'swish', 0.3], [tAm + 0.6, 'swish', 0.3], [tCo, 'tick', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = labRoom({ t: t + 3, floorY: 1300, logo: { x: 560, y: 420 }, heartP: 1 });
        const fill = ramp(t, tAm - 0.1, tAm + 1.1, ease.out);
        // the jar on a low table at the right
        s += at({ x: 720, y: 1290 }, rect(-210, -10, 420, 30, { r: 6, fill: '#8a5a3a', sw: 6 }));
        s += at({ x: 720, y: 1280 }, charityJar({ w: 320, h: 430, fill: fill * 0.85, seed: 3 }));
        // bills flying from Musk's arm into the jar
        for (let i = 0; i < 9; i++) {
          const t0 = tAm - 0.1 + i * 0.11, q = clamp((t - t0) / 0.55);
          if (q <= 0 || q >= 1) continue;
          const x = lerp(400, 720 + (rnd(i) - 0.5) * 120, q), y = lerp(860, 900, q) - Math.sin(q * Math.PI) * 260;
          s += at({ x, y, r: q * 300 + i * 30 }, bill({ w: 120, h: 58, flip: Math.cos(q * 9 + i) }));
        }
        const counting = t > tCo - 0.1;
        s += at({ x: 270, y: 1500, s: 1.36 }, musk({ ...idle(t, 1), face: 0.45, lookX: counting ? -0.2 : 0.7, lookY: counting ? -0.6 : 0, mood: counting ? 'neutral' : 'smug',
          armR: t > tGa && t < tAm + 1.2 ? [170, -330] : 'hip', armL: counting ? 'chin' : 'down',
          holdR: t > tGa && t < tAm + 0.2 ? at({ x: 30, y: 0, r: -20 }, billStack({ w: 150, h: 60 })) : '' }));
        if (counting) s += at({ x: 200, y: 700, s: pop(t, tCo) }, bubble('...', 0, 0, { size: 54, thought: true, tx: 60, ty: 130 }));
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 5. leave: OpenAI's board table. On "left" Musk stands up from his chair and walks out of the door at the right; his
  //    chair spins empty.
  {
    const from = n.word('L4', 'In') - 0.1, w = W_(from);
    const t18 = w('L4', '2018'), tLe = w('L4', 'left'), tBo = w('L4', 'board');
    out.push({
      id: 'leave', from,
      sfx: [[t18, 'swish', 0.3], [tLe, 'whoosh', 0.5], [tBo + 0.5, 'thud', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = labRoom({ t: t + 6, floorY: 1280, logo: { x: 420, y: 420 }, heartP: 1 });
        // the door at the right, opening as he goes
        const open = ramp(t, tLe - 0.2, tLe + 0.3) * (1 - ramp(t, tBo + 0.6, tBo + 0.9));
        s += at({ x: 930, y: 1280 }, execDoor({ w: 300, h: 640, open }));
        // board table with three members (generic) and Musk's chair at the front right
        const walk = ramp(t, tLe, tBo + 0.6, ease.inOut);
        // his chair behind him: it spins empty once he has gone
        const spin = Math.sin(clamp(t - tLe, 0, 3) * 7) * (1 - ramp(t, tLe, tLe + 1.6));
        s += at({ x: 640, y: 1330, sx: t > tLe ? Math.cos(spin * 2) : 1 }, execChair({ color: '#2c2b35', top: 480 }));
        const mx = lerp(640, 1000, walk), gone = walk > 0.95;
        if (!gone) s += at({ x: mx, y: 1450, s: 1.22 }, musk({ ...idle(t, 1), face: walk > 0 ? 0.6 : -0.2, lookX: walk > 0 ? 0.8 : -0.5, mood: walk > 0 ? 'determined' : 'neutral', stride: walk > 0 && walk < 1 ? Math.sin(t * 13) * 0.8 : 0, view: walk > 0.55 ? 'back' : 'front', armL: 'down', armR: walk > 0.1 ? 'wave' : 'down' }));
        const people = [[200, jurors[1]], [400, jurors[3]]];
        for (const [x, cfg] of people) s += at({ x, y: 1380, s: 1.0 }, person(cfg, { ...idle(t, x), legs: false, face: 0.5, lookX: walk > 0 ? 0.9 : 0.3, mood: walk > 0.3 ? 'surprised' : 'neutral', armL: 'table', armR: 'table' }));
        s += at({ x: 380, y: 1560 }, rect(-420, -230, 840, 40, { r: 10, fill: '#6e3f26', sw: 7 }) + rect(-390, -190, 780, 190, { fill: '#5a311d' }));
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  // 6. grow: the street, in the true order of the line. The brick lab with its heart; on "grew" / "for-profit" a green
  //    wing with a $ sign rises beside it; on "Microsoft's" a crane swings in a crate of cash with the Microsoft mark
  //    and drops it on the for-profit wing, and on "billions" the lab shoots up (still brick, still with its heart); on "ChatGPT"
  //    a chat window pops up last.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tGr = w('L5', 'grew'), tFp = w('L5', 'for-profit'), tMs = w('L5', "Microsoft's"), tBi = w('L5', 'billions'), tCh = w('L5', 'ChatGPT');
    out.push({
      id: 'grow', from,
      sfx: [[tGr, 'rise', 0.5], [tFp + 0.3, 'ding', 0.6], [tMs - 0.3, 'whoosh', 0.5], [tBi, 'cash', 0.7], [tBi + 0.25, 'rise', 0.6], [tCh, 'pop', 0.6], [tCh + 0.3, 'type', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.06, 0.94, ease.inOut);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#bfe3f2', stroke: 'none' });
        s += at({ x: 540, y: 1250 }, at({ x: -540 }, skyline(1080, 420, { seed: 5, tower: false })));
        s += rect(-300, 1250, W + 600, 900, { fill: '#8d8a86', stroke: 'none' }) + rect(-300, 1250, W + 600, 50, { fill: '#bdb8ae', sw: 6 });
        for (let i = 0; i < 6; i++) s += rect(-260 + i * 300, 1420, 160, 22, { fill: '#fbf8f0', stroke: 'none' });
        const wing = ramp(t, tGr - 0.1, tFp + 0.5), grow = ramp(t, tBi + 0.2, Math.max(tBi + 0.9, tCh - 0.1), ease.inOut);
        s += at({ x: 470, y: 1255 }, growingHQ({ grow, wing, t, glow: grow }));
        // the crane lowers the crate onto the roof
        const p = ramp(t, tMs - 0.4, tBi, ease.out);
        if (t > tMs - 0.45 && t < tBi + 0.25) {
          const cy = lerp(-300, 1255 - 600, p);
          s += at({ x: 785, y: cy, s: 0.8 }, moneyCrate({ hook: true, rope: 900 }));
        } else if (t >= tBi + 0.25) {
          // the crate's cash bursts into the building: bills shower
          const q = t - tBi - 0.25;
          for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.2, d = 400 * q; s += at({ x: 785 + Math.cos(a) * d, y: 1255 - 600 + Math.sin(a) * d + 900 * q * q, r: i * 50 + q * 300 }, bill({ w: 110, h: 54, flip: Math.cos(q * 8 + i) })); }
        }
        // the chat window pops up last, at the left
        const cw = pop(t, tCh - 0.05);
        if (cw > 0) s += at({ x: 200, y: 760, s: cw * 0.7, r: -4 }, chatWindow({ p: ramp(t, tCh, tCh + 1.2, ease.linear), t }));
        return zcam({ zoom, fx: 540, fy: 820 }, s);
      },
    });
  }

  // 7. sued: Musk's office. On "sued" he slams a thick lawsuit binder on his desk; on "broken" he holds up the old
  //    promise scroll with its heart and it tears in two;
  //    the halves drop away behind the desk.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tSu = w('L6', 'sued'), tBr = w('L6', 'broken'), tPr = w('L6', 'promise');
    out.push({
      id: 'sued', from,
      sfx: [[tSu, 'thud', 0.9], [tBr - 0.3, 'swish', 0.4], [tBr + 0.1, 'scribble', 0.7], [tPr, 'swish', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = rect(-300, -300, W + 600, 1600, { fill: '#2c3142', stroke: 'none' });
        for (let i = 0; i < 10; i++) s += line(-300 + i * 160, -300, -300 + i * 160, 1300, { stroke: 'rgba(255,255,255,0.04)', sw: 50 });
        s += at({ x: 540, y: 230 }, bigWindow(820, 560, { sky: '#25305a', view: at({ x: 0, y: 140 }, skyline(820, 400, { seed: 9, tower: false, far: '#3b4470', near: '#2a3156', lit: '#ffe6a0' })) }));
        s += rect(-300, 1300, W + 600, 700, { fill: '#3a3942', stroke: 'none' }) + line(-300, 1300, W + 300, 1300);
        // Musk behind the desk, angry
        const slam = t > tSu;
        const tear = ramp(t, tBr, tBr + 0.4);
        s += at({ x: 540, y: 1520, s: 2.05 }, musk({ ...idle(t, 1), legs: false, face: 0, lookX: 0, lookY: 0.2, mood: 'angry', talk: 0,
          armL: tBr - 0.4 < t ? [-125, -210] : (slam ? [-100, -150] : [-110, -240]), armR: tBr - 0.4 < t ? [125, -210] : (slam ? [100, -150] : [110, -240]) }));
        // the torn halves drop away behind the desk
        if (t > tBr - 0.4) s += at({ x: 540, y: 1075 + 520 * ramp(t, tBr + 0.45, tBr + 0.95, ease.in), s: pop(t, tBr - 0.4) * 0.8 }, promiseScroll({ w: 520, h: 300, torn: tear }));
        s += at({ x: 540, y: 1300 }, execDesk(980, 640));
        // the binder: lifted then slammed down on "sued"
        const by = slam ? 1262 - Math.abs(shake(t, tSu, 10, 0.3)) : lerp(1262, 1060, ramp(t, 0, tSu - 0.1));
        s += at({ x: 540, y: by }, rect(-190, -120, 380, 120, { r: 10, fill: '#fffdf6' }) + [0, 1, 2, 3, 4].map(i => line(-176, -100 + i * 22, 176, -100 + i * 22, { stroke: '#c9c4b8', sw: 4 })).join('') + rect(-200, -132, 400, 30, { r: 8, fill: '#2c4a78', sw: 6 }) + rect(-200, -10, 400, 24, { r: 8, fill: '#2c4a78', sw: 6 }) + rect(110, -150, 44, 40, { fill: '#f6c945', sw: 5 }));
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, tSu, 14, 0.35), dy: shake(t, tSu, 8, 0.35) }, s);
      },
    });
  }

  // 8. charity: a furnished charity office. Cash flies from a money bag into a jar with OpenAI's badge and a heart;
  //    Musk points at it on "charity".
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tMo = w('L7', 'money'), tGo = w('L7', 'go'), tCh = w('L7', 'charity');
    out.push({
      id: 'charity', from,
      sfx: [[tMo, 'cash', 0.6], [tGo, 'whoosh', 0.5], [tCh, 'ding', 0.7], [tCh + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = rect(-300, -300, W + 600, 1600, { fill: '#e9dcc0', stroke: 'none' });
        // a furnished charity office: a window with trees, a framed heart, a shelf with a plant and books
        s += at({ x: 720, y: 470 }, bigWindow(420, 340, { sky: '#bfe3f2', cols: 2, view: at({ y: 120 }, circle(-110, 40, 90, { fill: '#7bb06a', stroke: 'none' }) + circle(60, 60, 110, { fill: '#6aa05a', stroke: 'none' }) + circle(170, 30, 80, { fill: '#7bb06a', stroke: 'none' })) }));
        s += at({ x: 250, y: 470 }, rect(-95, -80, 190, 160, { fill: '#8a5a3a', r: 6 }) + rect(-75, -60, 150, 120, { fill: '#fbf3df', sw: 5 }) + heart(34));
        s += at({ x: 110, y: 800 }, rect(-150, -10, 300, 20, { fill: '#8a5a3a', sw: 5 }) + rect(-130, -90, 26, 80, { fill: '#4a7fc1', sw: 4 }) + rect(-100, -80, 24, 70, { fill: '#d9483b', sw: 4 }) + rect(-72, -94, 28, 84, { fill: '#f6c945', sw: 4 }) + at({ x: 70, y: -10, s: 0.42 }, plant({ h: 300 })));
        s += rect(-300, 1300, W + 600, 700, { fill: '#b39a78', stroke: 'none' }) + line(-300, 1300, W + 300, 1300);
        // a money bag on a low table at the left, bills flying from it in an arc into the jar at the right
        const k = 1 - ramp(t, tGo, tCh, ease.in) * 0.3;
        s += at({ x: 470, y: 1300 }, rect(-120, -150, 240, 24, { r: 6, fill: '#8a5a3a', sw: 6 }) + line(-100, -126, -100, 0, { sw: 8 }) + line(100, -126, 100, 0, { sw: 8 }) + at({ y: -150 }, moneyBag({ size: 0.95 * k })));
        const fill = ramp(t, tGo - 0.2, tCh + 0.3);
        for (let i = 0; i < 12; i++) {
          const t0 = tMo + i * 0.12, q = clamp((t - t0) / 0.7);
          if (q <= 0 || q >= 1) continue;
          s += at({ x: lerp(470, 770 + (rnd(i + 4) - 0.5) * 100, q), y: lerp(1000, 880, q) - Math.sin(q * Math.PI) * 300, r: q * 400 + i * 40 }, bill({ w: 110, h: 54, flip: Math.cos(q * 10 + i) }));
        }
        s += at({ x: 770, y: 1300 }, charityJar({ w: 340, h: 470, fill: fill * 0.9, seed: 8, logo: true }));
        if (t > tCh) s += at({ x: 770, y: 760, s: pop(t, tCh) }, heart(58)) + at({ x: 900, y: 700, s: pop(t, tCh + 0.1) }, sparkle(26, {}));
        // Musk, left, pointing at the jar
        const pt = t > tGo - 0.2;
        s += at({ x: 250, y: 1560, s: 1.45 }, musk({ ...idle(t, 1), face: 0.4, lookX: 0.7, lookY: 0, mood: 'determined', talk: t > tMo - 0.2 && t < tCh + 0.4 ? talk(t, 3) * 0.7 : 0, armR: pt ? 'point' : 'hip', armL: 'hip' }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 9. oakland: the courtroom from the back, packed. On "trial" the gallery heads turn; Musk walks down the aisle to his
  //    table; Altman sits at the front right, facing the bench; on "Oakland" the judge takes the bench.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const t26 = w('L8', '2026'), tTr = w('L8', 'trial'), tCo = w('L8', 'courtroom'), tOa = w('L8', 'Oakland');
    out.push({
      id: 'oakland', from,
      sfx: [[0.05, 'whoosh', 0.4], [tTr, 'swish', 0.3], [tOa, 'thud', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.1, 1.0, ease.inOut);
        let s = courtWall({ floorY: 1080, rail: 640, windows: [[150, 150], [930, 150]], t });
        s += at({ x: 540, y: 330 }, bigClock({ r: 90, hour: 9, min: 0 }));
        s += at({ x: 40, y: 1080 }, flagStand({ t, h: 560 }));
        // the judge arrives at the bench on "Oakland"
        const jIn = ramp(t, tCo, tOa + 0.2, ease.out);
        s += at({ x: 540, y: lerp(1000, 820, jIn), s: 0.75 }, person(judge, { ...idle(t, 4), legs: false, face: 0, mood: 'neutral', armL: 'table', armR: 'table' }));
        s += at({ x: 540, y: 1080 }, bench(560, 300));
        // OpenAI's table at the right with Altman, Musk's table at the left
        s += at({ x: 790, y: 1225, s: 0.9 }, altman({ ...idle(t, 2), view: 'back', face: 0, mood: 'neutral', legs: false, armL: 'down', armR: 'down' }));
        s += at({ x: 790, y: 1255 }, counselTable(380, 180) + at({ y: -90, s: 0.8 }, openaiBadge(50)));
        s += at({ x: 290, y: 1255 }, counselTable(380, 180));
        // Musk walks up the aisle (seen from behind), growing smaller
        const p = ramp(t, 0, tCo + 0.3, ease.out);
        s += at({ x: lerp(540, 300, p), y: lerp(1900, 1235, p), s: lerp(1.5, 0.86, p) }, musk({ ...idle(t, 1), view: 'back', stride: p < 1 ? Math.sin(t * 12) * 0.7 : 0, armL: 'down', armR: 'down' }));
        // the packed gallery in the foreground, heads turning
        const turn = ramp(t, tTr - 0.2, tTr + 0.3);
        const cols = ['#3a2a22', '#1c1b22', '#7a4a2c', '#c98a3a', '#b9b3a6', '#1c1b22', '#5a3e2b'];
        const heads = (y0, seed) => Array.from({ length: 7 }, (_, i) => [i * 170 + (seed % 2) * 80 - 40, [C.skin1, C.skin2, C.skin3, C.skin4][(i + seed) % 4], cols[(i + seed) % 7]]).filter(([x]) => Math.abs(x - 540) > 120);
        s += at({ x: -60, y: 1620 }, galleryBench(1200, { heads: heads(0, 1) }));
        s += at({ x: -100, y: 1900 }, galleryBench(1300, { heads: heads(0, 2) }));
        return zcam({ zoom, fx: 540, fy: 900, dx: lerp(0, 0, turn) }, s);
      },
    });
  }

  return out;
}
