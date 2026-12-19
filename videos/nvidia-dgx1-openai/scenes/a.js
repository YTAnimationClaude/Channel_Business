// Shots for L1-L7 and the loop (L13): poster, away, stage, servers, email, inbox, lab, deliver, sign, loop.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, zoomAt, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { spotBeam, sparkle, confettiBurst, clothCover, pedestal } from '../../../engine/props/stagecraft.js';
import { billStack } from '../../../engine/props/money.js';
import { plant, wallClock, bigWindow, hangingLamp } from '../../../engine/props/office.js';
import { mug } from '../../../engine/props/basics.js';
import { dgx1, priceCard, trolley, crate, bow, marker, GOLD } from '../props/dgx.js';
import { nvidiaEye, nvidiaLogo, NV_GREEN } from '../props/logos.js';
import { startupRoom, keynoteStage, oldServer, streetFront, laptop, laptopBack, table, emailCard, envelope, sfView, openaiDoorSign, X0, XW } from '../props/sets.js';
import { jensen, musk, team } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);
export const INSCRIPTION = ['To Elon and the OpenAI Team!', 'To the future of computing', 'and humanity.'];
const BUY = 'Can OpenAI buy one of the early units?';

// The poster: OpenAI's 2016 room; the DGX-1 on a cart between them with its $129,000 price card on top; Musk (left)
// holds up money, Jensen (right) has his hand on the cart. offer 0..1 raises the money, tag = price card scale,
// rip 0..1 tears the card (then it is drawn by the shot), gift 0..1 drops a bow on the machine.
// Used by the first shot and the loop, so the last frame equals the first.
export function posterScene(t, { offer = 1, tag = 1, rip = 0, gift = 0, muskMood = 'happy', jMood = 'smug', sign = 1 } = {}) {
  let s = startupRoom({ t, sign, doorX: 900, boardX: 560, winX: 150 });
  const cx = 540, fy = 1660;
  const load = dgx1(440, { glow: 0.5 + 0.5 * Math.abs(Math.sin(t * 2)) }) + (gift > 0 ? at({ x: 40, y: -150, s: pop(gift, 0, 1) * 0.85 }, bow({})) : '') +
    (rip <= 0 ? at({ x: 15, y: -160, s: tag }, priceCard('$129,000', { w: 340, h: 150, size: 70 })) : '');
  s += at({ x: cx, y: fy }, trolley({ w: 470, ht: 500, hh: 140, load }));
  // Musk on the left, holding up a fan of money
  const mArm = [lerp(95, 105, offer), lerp(-410, -480, offer)];
  s += at({ x: 130, y: fy, s: 2.0 }, person(musk, { ...idle(t, 2), face: 0.45, lookX: 0.7, lookY: 0.1, mood: muskMood, mouth: muskMood === 'surprised' ? 'o' : 'smile',
    armL: 'down', armR: mArm, holdR: at({ r: -14, s: 0.62 }, billStack({ w: 170, h: 56 }) + at({ y: -36, r: 6 }, billStack({ w: 170, h: 56 }))) }));
  // Jensen on the right, one arm on the cart handle
  s += at({ x: 955, y: fy, s: 2.0 }, person(jensen, { ...idle(t, 5), face: -0.45, lookX: -0.7, lookY: 0.15, mood: jMood, mouth: jMood === 'happy' ? 'grin' : 'smirk',
    armL: [-110, -330], bendL: 0.3, armR: 'hip' }));
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. poster: Musk offers money on "buy", the price tag swings up big on "$129,000".
  {
    const from = 0, w = W_(from);
    const tBuy = w('L1', 'buy'), tPrice = w('L1', '129000');
    out.push({
      id: 'poster', from,
      sfx: [[tBuy, 'cash', 0.6], [tPrice, 'ding', 0.6]],
      render(t, ctx) {
        const offer = 0.7 + 0.3 * ramp(t, tBuy - 0.1, tBuy + 0.3, ease.back);
        const tag = 1 + 0.18 * Math.sin(clamp((t - tPrice) / 0.5) * Math.PI);
        const s = posterScene(t, { offer, tag, muskMood: 'happy' });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 560, fy: 900 }, s);
      },
    });
  }

  // 2. away: closer: on "gave" the price card tears in two, on "away" the halves fly off and a red bow lands on the machine.
  {
    const from = n.word('L1', 'Jensen') - 0.1, w = W_(from);
    const tGave = w('L1', 'gave'), tAway = w('L1', 'away');
    out.push({
      id: 'away', from,
      sfx: [[tGave, 'swish', 0.7], [tAway, 'pop', 0.8], [tAway + 0.15, 'sparkle', 0.5]],
      render(t, ctx) {
        const rip = ramp(t, tGave, tAway, ease.inOut);
        let s = posterScene(t, { offer: 1, rip: 1, sign: 0, gift: ramp(t, tAway, tAway + 0.35), muskMood: t > tAway ? 'surprised' : 'happy', jMood: t > tAway ? 'happy' : 'smug' });
        // the card: tearing, then the halves fly up and away
        const k = Math.max(0, t - tAway);
        s += at({ x: 520, y: 1000 - 900 * k + 900 * k * k * 0.6, r: 0 }, at({ s: 1 + k * 0.3 }, priceCard('$129,000', { w: 340, h: 150, size: 70, rip: Math.max(0.02, rip) + k * 3 })));
        if (t > tAway) for (let i = 0; i < 3; i++) s += at({ x: 540 + (i - 1) * 200, y: 860 - (i % 2) * 60, s: popInOut(t, tAway + 0.1 + i * 0.07, ctx.dur, 0.25) }, sparkle(28));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.25, 1.32, ease.out), fx: 560, fy: 1000 }, at({ x: shake(t, tAway, 6, 0.3) }, s));
      },
    });
  }

  // 3. stage: 2016 keynote; Jensen on stage; on "unveiled" the cloth flies off the machine on its pedestal and the
  //    spotlight hits; on "box" the screen shows it.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tU = w('L2', 'unveiled'), tSup = w('L2', 'supercomputer'), tBox = w('L2', 'box');
    out.push({
      id: 'stage', from,
      sfx: [[tU, 'whoosh', 0.7], [tU + 0.1, 'boom', 0.35], [tBox, 'ding', 0.5]],
      render(t, ctx) {
        const scr = ramp(t, tBox - 0.15, tBox + 0.25, ease.out);
        const screen = at({ x: -150, y: -60 }, nvidiaLogo(90, { ink: '#ffffff', white: '#10141f' })) + (scr > 0 ? at({ x: -150, y: 170, s: scr }, dgx1(340, { glow: 1 })) : '');
        let s = keynoteStage({ t, screen: at({ y: scr > 0 ? -70 * scr : 0 }, screen) });
        const L = ramp(t, tU - 0.05, tU + 0.2);
        if (L > 0) s += at({ x: 380, y: 180 }, spotBeam({ len: 960, w0: 60, w1: 420, op: 0.3 * L }));
        // the machine on its pedestal, cloth flying off
        s += at({ x: 380, y: 1150 }, pedestal({ w: 400, h: 150, color: '#2a2932', trim: NV_GREEN }) + at({ y: -150 }, dgx1(380, { glow: L })));
        const off = ramp(t, tU, tU + 0.5, ease.in);
        if (off < 1) s += at({ x: 380 + off * 300, y: 1000 - off * 700, r: off * 50, op: 1 - off }, clothCover({ w: 440, h: 170, color: '#3a3942' }));
        s += at({ x: 850, y: 1140, s: 1.35 }, person(jensen, { ...idle(t, 1), face: -0.4, lookX: -0.6, mood: 'happy', mouth: t > tU ? 'grin' : 'smile', armL: t > tU ? 'point' : 'out', armR: t > tSup ? 'cheer' : 'hip' }));
        // silent audience: backs of heads
        for (let i = 0; i < 7; i++) s += at({ x: -40 + i * 175, y: 1700 + (i % 2) * 40, s: 1.0 }, person(team[i % team.length], { view: 'back', legs: false, shadow: false }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 520, fy: 860 }, s);
      },
    });
  }

  // 4. servers: a seesaw: the machine on the left end weighs down; on "250 servers" a tower of old servers stacks up on
  //    the right until the beam is level.
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tP = w('L3', 'power'), t250 = w('L3', '250'), tS = w('L3', 'servers');
    out.push({
      id: 'servers', from,
      sfx: [[0.15, 'thud', 0.6], [t250, 'tick', 0.5], [t250 + 0.25, 'tick', 0.5], [t250 + 0.5, 'tick', 0.5], [tS + 0.2, 'ding', 0.7]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#23314a', stroke: 'none' });
        for (let x = -240; x < W + 260; x += 80) s += line(x, -300, x, H + 300, { sw: 2, stroke: 'rgba(255,255,255,0.06)' });
        for (let y = -280; y < H + 300; y += 80) s += line(X0, y, X0 + XW, y, { sw: 2, stroke: 'rgba(255,255,255,0.06)' });
        s += rect(X0, 1250, XW, H, { fill: '#1a2436', stroke: 'none' }) + line(X0, 1250, X0 + XW, 1250);
        const stack = ramp(t, t250 - 0.2, tS + 0.4, ease.linear);
        const ang = lerp(-13, 0, ease.outQuad(stack)) + (stack >= 1 ? Math.sin((t - tS - 0.4) * 9) * 1.2 * Math.max(0, 1 - (t - tS - 0.4)) : 0);
        // two lamps over the scale
        s += at({ x: 280, y: -40 }, hangingLamp({ drop: 360, shade: '#3d4a5a', cone: 700, coneW: 420 })) + at({ x: 800, y: -40 }, hangingLamp({ drop: 360, shade: '#3d4a5a', cone: 700, coneW: 420 }));
        // fulcrum
        s += at({ x: 540, y: 1250 }, path('M-110,0 L0,-330 L110,0 Z', { fill: '#8d8a86', sw: 7 }) + circle(0, -330, 16, { fill: '#5b5a60', sw: 5 }));
        // beam with the two loads
        const rows = Math.floor(stack * 10 + 0.0001);
        let right = '';
        for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) right += at({ x: -110 + c * 110, y: -r * 46 }, oldServer({ w: 104, h: 44, seed: r * 3 + c }));
        s += at({ x: 540, y: 920, r: ang }, rect(-420, -14, 840, 28, { fill: '#c99a62', r: 6 }) +
          at({ x: -260, y: -14 }, dgx1(280, { glow: 1 })) + at({ x: 260, y: -14 }, right));
        return zoomAt({ zoom: push(t, ctx.dur, 1.1, 1.18), fx: 540, fy: 820 }, s);
      },
    });
  }

  // 5. email: Musk at his laptop at night; on "emailed" the envelope flies out of the screen to the right.
  {
    const from = n.start('L4') - 0.08, w = W_(from);
    const tE = w('L4', 'emailed'), tH = w('L4', 'Huang');
    out.push({
      id: 'email', from,
      sfx: [[0.1, 'type', 0.5], [tE, 'whoosh', 0.7]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#2f3550', stroke: 'none' });
        s += at({ x: 300, y: 560 }, bigWindow(460, 540, { sky: '#1d2342', cols: 2, frame: '#8a8fa0', view: '' }));
        for (let i = 0; i < 14; i++) s += circle(120 + rnd(i) * 360, 340 + rnd(i + 9) * 420, 3, { fill: '#fff6c8', stroke: 'none', op: 0.5 + 0.5 * Math.sin(t * 3 + i) });
        s += at({ x: 820, y: 460 }, wallClock(t, { r: 90, hour: 11.6, minute: 50 }));
        // desk
        s += rect(X0, 1090, XW, 40, { fill: '#6e3f26' }) + rect(X0, 1130, XW, H, { fill: '#5a311d', stroke: 'none' });
        // Musk behind his laptop, lit by the screen
        s += at({ x: 470, y: 1190, s: 1.65 }, person(musk, { ...idle(t, 2), legs: false, face: 0.1, lookX: 0.1, lookY: 0.6, mood: 'neutral', mouth: 'smile', armL: [-80, -150], armR: [80, -150] }));
        s += at({ x: 470, y: 1100 }, laptop({ w: 380, screen: at({ y: 0 }, rect(-170, -100, 340, 200, { fill: '#fbfbf6', stroke: 'none' }) + at({ x: 0, y: -40, s: 0.6 }, envelope({ w: 120 }))) }));
        s += at({ x: 860, y: 1090 }, mug({ color: '#d9483b' })) + at({ x: 160, y: 1090 }, rect(-40, -20, 80, 20, { fill: '#5b5a60', sw: 5 }) + path('M-16,-20 L-16,-170 Q0,-230 16,-170 L16,-20 Z', { fill: '#fbf8f0', sw: 5 }) + path('M-16,-60 L-36,-20 L-16,-20 Z', { fill: '#5b5a60', sw: 4 }) + path('M16,-60 L36,-20 L16,-20 Z', { fill: '#5b5a60', sw: 4 }));
        const k = ramp(t, tE, tE + 0.7, ease.inOut);
        if (t > tE) s += at({ x: lerp(470, 1250, k), y: lerp(1000, 520, k) - Math.sin(k * Math.PI) * 160, r: lerp(0, 25, k), s: lerp(0.6, 1.3, k) }, envelope({ w: 160 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.16, 1.22), fx: 470, fy: 820 }, s);
      },
    });
  }

  // 6. inbox: the email opens on Jensen's screen, Musk's question typed out; Jensen leans in from the right.
  {
    const from = n.word('L4', 'Could') - 0.12, w = W_(from);
    const tC = w('L4', 'Could'), tF = w('L4', 'first');
    out.push({
      id: 'inbox', from,
      sfx: [[0.05, 'ding', 0.6], [0.3, 'type', 0.45]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#3b4446', stroke: 'none' });
        s += rect(X0, 236, XW, 14, { fill: NV_GREEN, stroke: 'none' });
        s += at({ x: 820, y: 400, s: 0.9 }, rect(-150, -50, 300, 100, { fill: '#1f1e26', r: 10 }) + nvidiaLogo(46, { ink: '#ffffff', white: '#1f1e26' }));
        // big monitor
        const k = Math.floor((t - 0.25) * 26);
        s += at({ x: 430, y: 780 }, rect(-360, -260, 720, 470, { fill: '#2a2932', r: 18 }) + at({ s: 1.18 }, emailCard({ w: 580, h: 360, subject: 'DGX-1', body: BUY, k })) + rect(-50, 210, 100, 120, { fill: '#2a2932' }) + rect(-160, 320, 320, 30, { fill: '#2a2932', r: 10 }));
        // a highlight sweeps under "early units"
        // Jensen at the right edge, reading
        s += at({ x: 880, y: 1640, s: 1.7 }, person(jensen, { ...idle(t, 5), legs: false, face: -0.6, lookX: -0.9, lookY: 0.1, mood: t > tF ? 'happy' : 'neutral', mouth: t > tF ? 'smile' : 'flat', armL: 'chin', armR: 'down' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 500, fy: 800 }, s);
      },
    });
  }

  // 7. lab: OpenAI's small room: four researchers at one table with laptops; on "small" the camera finds how cramped it
  //    is; on "OpenAI" the plain wordmark sign pops on the door.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tSm = w('L5', 'small'), tO = w('L5', 'OpenAI');
    out.push({
      id: 'lab', from,
      sfx: [[tO, 'pop', 0.8]],
      render(t, ctx) {
        let s = startupRoom({ t, sign: pop(t, tO, 0.35), doorX: 980, boardX: 610, winX: 170, couch: false });
        // pizza boxes and a beanbag
        s += at({ x: 120, y: 1220 }, rect(-90, -50, 180, 50, { fill: '#e9d6b0', sw: 5 }) + rect(-80, -100, 180, 50, { fill: '#e9d6b0', sw: 5 }));
        const seats = [[220, team[0], 1], [420, team[1], 2], [660, team[2], 3], [870, team[3], 4]];
        for (const [x, cfg, sd] of seats) s += at({ x, y: 1300, s: 1.25 }, person(cfg, { ...idle(t, sd), legs: false, face: sd % 2 ? 0.3 : -0.3, lookY: 0.6, lookX: sd % 2 ? 0.3 : -0.3, mood: sd % 2 ? 'neutral' : 'happy', mouth: 'smile', armL: [-70, -170], armR: [70, -170] }));
        s += at({ x: 540, y: 1180 }, table(900, { legs: 400 }));
        for (const [x, , sd] of seats) s += at({ x: x + 10, y: 1150 }, laptopBack({ w: 160, body: '#c9ccd3' }));
        s += at({ x: 540, y: 1150 }, mug({ color: '#4a7fc1' }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.14, 1.0, ease.out), fx: 560, fy: 900 }, s);
      },
    });
  }

  // 8. deliver: an August street in San Francisco; Jensen pushes the crate on the cart in from the right to the stairs;
  //    the door opens on "delivered", sparkles on "first", he looks out proudly on "himself", a red bow lands on "free".
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tD = w('L6', 'delivered'), tFi = w('L6', 'first'), tH = w('L6', 'himself'), tFr = w('L6', 'free');
    out.push({
      id: 'deliver', from,
      sfx: [[0.2, 'swish', 0.4], [tFi, 'sparkle', 0.6], [tFr, 'pop', 0.9], [tFr + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        let s = streetFront({ t, open: ramp(t, tD, tD + 0.6), bayX: 820, doorX: 290, lampX: 1010 });
        const x = keys(t, [[0, 1000], [tFi, 560], [tFr + 0.5, 500]], ease.out);
        const roll = -x / 24;
        const load = crate({ w: 310, h: 300 }) + (t > tFr ? at({ x: 0, y: -300, s: pop(t, tFr, 0.4) }, bow({ s: 0.85 })) : '');
        s += at({ x, y: 1480 }, trolley({ w: 370, ht: 150, hh: 300, load, roll }));
        const walk = t < tFi + 0.3 ? Math.sin(t * 9) : 0;
        const proud = t > tH && t < tFr;
        s += at({ x: x + 300, y: 1500, s: 1.5 }, person(jensen, { ...idle(t, 1), face: proud ? 0.1 : -0.45, lookX: proud ? 0.1 : -0.6, mood: 'happy', mouth: 'grin', armL: [-110, -300], bendL: 0.3, armR: proud ? 'chest' : 'down', stride: walk }));
        for (let i = 0; i < 3; i++) s += at({ x: x + (i - 1) * 150, y: 1060 - (i % 2) * 70, s: popInOut(t, tFi + i * 0.08, tFi + 0.9, 0.25) }, sparkle(26));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 560, fy: 1000 }, s);
      },
    });
  }

  // 9. sign: close on the machine's lid; Jensen leans over it from behind and writes the inscription while Musk and two
  //    researchers watch from the left.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tS = w('L7', 'signed'), tFu = w('L7', 'future'), tHu = w('L7', 'humanity');
    out.push({
      id: 'sign', from,
      sfx: [[tS, 'scribble', 0.7], [tFu, 'scribble', 0.6], [tHu, 'scribble', 0.6]],
      render(t, ctx) {
        let s = startupRoom({ t, sign: 1, doorX: 1180, boardX: 560, winX: 140, couch: false });
        const MW = 640, MX = 395;
        const total = INSCRIPTION.join('').length, l0 = INSCRIPTION[0].length, l1 = INSCRIPTION[1].length;
        const chars = keys(t, [[tS - 0.1, 0], [tFu - 0.05, l0], [tHu - 0.05, l0 + l1], [tHu + 0.6, total]], ease.linear);
        // watchers and Jensen, all behind the machine
        s += at({ x: 120, y: 1080, s: 1.25 }, person(team[1], { ...idle(t, 6), legs: false, face: 0.3, lookX: 0.5, lookY: 0.5, mood: 'happy', mouth: 'smile' }));
        s += at({ x: 330, y: 1060, s: 1.3 }, person(musk, { ...idle(t, 2), legs: false, face: 0.3, lookX: 0.5, lookY: 0.6, mood: 'happy', mouth: t > tHu ? 'grin' : 'smile', armL: 'down', armR: 'chin' }));
        s += at({ x: 1000, y: 1100, s: 1.2 }, person(team[0], { ...idle(t, 7), legs: false, face: -0.4, lookX: -0.6, lookY: 0.5, mood: 'happy', mouth: 'smile' }));
        // the table and the machine, big
        s += rect(X0, 1150, XW, 60, { fill: '#d8c7a6' }) + rect(X0, 1210, XW, H, { fill: '#b8a586', stroke: 'none' });
        s += at({ x: MX, y: 1180 }, dgx1(MW, { d: 0.55, sign: chars / total, lines: INSCRIPTION, glow: 0.7, size: 46 }));
        // Jensen in front at the right, leaning over the lid; his arm reaches up to the marker's tip from below right,
        // so it never covers what is already written
        const line_i = chars < l0 ? 0 : chars < l0 + l1 ? 1 : 2;
        const len = INSCRIPTION[line_i].length, done = line_i === 0 ? chars : line_i === 1 ? chars - l0 : chars - l0 - l1;
        const writing = t > tS - 0.1 && t < tHu + 0.7;
        const f = 1 - (line_i + 0.75) / 3.3, dy = -MW * 0.55 * 0.55, dx = MW * 0.16;
        const tipX = MX - MW / 2 + dx * f + MW * 0.08 + clamp(done / len) * len * 19.5, tipY = 1180 - MW * 0.3 + dy * f + 8 + wob(t, 6, 1) * 3;
        const jx = 960, jy = 1450, js = 1.6;
        const hand = writing ? [(tipX - jx) / js, (tipY - jy) / js] : [-110, -280];
        s += at({ x: jx, y: jy, s: js }, person(jensen, { ...idle(t, 5), legs: false, face: -0.5, lookX: -0.8, lookY: -0.3, mood: 'happy', mouth: 'smile', armL: hand, bendL: 0.1, holdL: writing ? at({ s: 1 / js }, marker({ rot: 35 })) : '', armR: 'down' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.08, 1.13), fx: 480, fy: 930 }, s);
      },
    });
  }

  // 13. loop: back in the room as in the poster; the local clock ends at 0, so the last frame is frame 0.
  {
    const from = n.start('L13') - 0.12, w = W_(from);
    out.push({
      id: 'loop', from,
      sfx: [[0.05, 'swish', 0.4]],
      render(t, ctx) {
        const s = posterScene(t - ctx.dur, { offer: 0.7, tag: 1, muskMood: 'happy', talkM: 0 });
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.05, 1.0, ease.out), fx: 560, fy: 900 }, s);
      },
    });
  }
  return out;
}
