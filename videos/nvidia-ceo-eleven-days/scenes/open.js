// Shots for L1-L7 and the loop (L14): poster, keynote, papers, file, china, letter, staff, exit, interim, fell, nochair, loop.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, textBlock, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, zoomAt } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, execChair, deskLamp, plant, wallClock, bigWindow, hangingLamp } from '../../../engine/props/office.js';
import { spotBeam, confettiBurst } from '../../../engine/props/stagecraft.js';
import { mug } from '../../../engine/props/basics.js';
import { nvidiaEye, nvidiaLogo, nvidiaSign, NV_GREEN } from '../props/logos.js';
import { boardroom, boardTable, tablePaper, waterGlass, tableMic, exitBox, hangingJacket, coatStand, stockLine, stockHead, tradingFloor, newspaper, secretFolder,
  intelRoom, briefingRoom, podium, hqLobby, openOffice, staffDesk, laptopFront, letterScreen, X0, XW } from '../props/sets.js';
import { deskFlag } from '../props/borrowed.js';
import { jensen, chair, board, cfo, officials, spokesman, staff } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);
const gavel = (down = 0) => at({ r: -40 + down * 55 }, rect(-8, -10, 16, 120, { fill: '#7a4a2c', sw: 5, r: 4 }) + rect(-46, -40, 92, 44, { fill: '#5c3a26', r: 10 }));
// the chair's gavel, held by the end of its handle in front of his chest; down 0..1 swings the head over and down
const gavelHeld = (down = 0) => at({ r: lerp(-35, 45, down) }, rect(-7, -96, 14, 100, { fill: '#7a4a2c', sw: 5, r: 4 }) + rect(-40, -132, 80, 40, { fill: '#5c3a26', r: 10 }));
// idle arms: straight down behind the table top, barely bent, so they never bow into a neighbour
export const TUCK = { armL: [-80, -60], armR: [80, -60], bendL: 0.2, bendR: 0.2 };

// The board behind the long table: four seats, the outer arm of each director rises with hands[i] (0..1); the chair
// (third seat) holds his gavel (g 0..1 = down). Shared by the poster, the loop and the vote (scenes/turn.js).
export const SEATS = [[185, board[0], 2, -1], [420, board[1], 4, -1], [680, chair, 1, 1], [905, board[2], 6, 1]];
export function boardRow(t, { hands = [0, 0, 0, 0], g = 0, look = null, mood = null, mouth } = {}) {
  let s = '';
  // the chair is drawn last so his gavel arm sits in front of his neighbours
  [0, 1, 3, 2].map(i => [...SEATS[i], i]).forEach(([x, cfg, sd, side, i]) => {
    const isChair = cfg === chair, up = clamp(hands[i]);
    const raised = [side * lerp(80, 118, up), lerp(-60, -480, up)];   // from tucked (behind the table top) to raised
    const lk = look === null ? (540 - x) / 500 : look;
    const pose = { ...idle(t, sd), legs: false, face: lk * 0.6, lookX: lk, lookY: 0.3, mood: mood || (isChair ? 'determined' : 'neutral'), mouth: isChair && !mood ? 'flat' : mouth };
    if (isChair) { pose.armR = [lerp(24, 30, g), lerp(-150, -150, g)]; pose.bendR = 0.2; pose.armL = [-lerp(80, 118, up), lerp(-60, -480, up)]; pose.bendL = 0.2; pose.holdR = gavelHeld(g); }
    else if (side < 0) { pose.armL = raised; pose.bendL = 0.2; pose.armR = TUCK.armR; pose.bendR = 0.2; }
    else { pose.armR = raised; pose.bendR = 0.2; pose.armL = TUCK.armL; pose.bendL = 0.2; }
    s += at({ x, y: 1045, s: 1.02 }, person(cfg, pose));
  });
  s += at({ x: 540, y: 1000 }, boardTable(1300, { d: 80, h: 520 }));
  s += at({ x: 270, y: 975 }, waterGlass()) + at({ x: 820, y: 975 }, waterGlass());
  return s;
}

// The poster: the board, hands raised (h 0..1), Jensen in front with his box at his side. Used by the first shot and the
// loop, so the last frame equals the first.
export function posterScene(t, { h = 1, g = 0, paper = 0 } = {}) {
  let s = boardroom({ t, signX: 770, winX: 270 });
  s += boardRow(t, { hands: [h, h, 0, h], g, mood: 'determined', mouth: 'flat' });
  // the resignation sheet slides across the table toward the chair
  if (paper > 0) s += at({ x: lerp(460, 640, paper), y: 985, r: lerp(-8, 3, paper) }, path('M-70,-10 L60,-10 L76,10 L-54,10 Z', { fill: '#fffdf6', sw: 4 }) + line(-40, 0, 40, 0, { sw: 3, op: 0.5 }));
  // Jensen in front, box at his side, head low
  s += at({ x: 330, y: 1540, s: 1.55 }, person(jensen, { ...idle(t, 3), face: 0.25, lookX: 0.4, lookY: 0.55, mood: 'sad', mouth: 'frown', armL: 'down', armR: [118, -150] }) +
    at({ x: 160, y: -40 }, exitBox({ w: 170, h: 110 })));
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. poster: the board, hands up; the gavel lands on "accepted", the sheet slides on "resignation".
  {
    const from = 0, w = W_(from);
    const tAcc = w('L1', 'accepted'), tRes = w('L1', 'resignation');
    out.push({
      id: 'poster', from,
      sfx: [[tAcc, 'stamp', 0.9], [tRes, 'swish', 0.6]],
      render(t, ctx) {
        const g = ramp(t, tAcc - 0.08, tAcc, ease.in) * (1 - ramp(t, tAcc + 0.25, tAcc + 0.6));
        const s = posterScene(t, { h: 1, g, paper: ramp(t, tRes - 0.1, tRes + 0.4, ease.out) });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 820 }, at({ y: shake(t, tAcc, 7, 0.3) }, s));
      },
    });
  }

  // 2. keynote: Jensen on stage in his leather jacket, the logo on the screen; the spotlight hits on "Jensen",
  //    on "33" the screen fills with a rising line and the crowd cheers.
  {
    const from = n.start('L2') - 0.15, w = W_(from);
    const tJ = w('L2', 'Jensen'), t33 = w('L2', '33'), tY = w('L2', 'years');
    out.push({
      id: 'keynote', from,
      sfx: [[tJ, 'boom', 0.4], [t33, 'rise', 0.6], [tY, 'cheer', 0.5]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#14161e', stroke: 'none' });
        for (let i = 0; i < 9; i++) s += rect(-200 + i * 180, 120, 8, 900, { fill: 'rgba(118,185,0,0.08)', stroke: 'none' });
        // screen
        const grow = ramp(t, t33 - 0.1, tY + 0.4, ease.out);
        let content = at({ x: -170, y: -40 - 90 * grow, s: 1 - 0.3 * grow }, nvidiaLogo(100, { ink: '#ffffff', white: '#141a2e' }));
        if (grow > 0) content += at({ x: -380, y: 190 }, stockLine([0.02, 0.03, 0.05, 0.04, 0.08, 0.1, 0.09, 0.16, 0.3, 0.55, 0.8, 0.95], { w: 470, h: 250, p: grow, color: NV_GREEN, sw: 9, grid: false }));
        s += at({ x: 540, y: 560 }, rect(-430, -260, 860, 520, { fill: '#2a2d36', r: 16 }) + rect(-410, -240, 820, 480, { fill: '#141a2e', sw: 4 }) + content);
        // stage floor
        s += rect(X0, 1080, XW, 120, { fill: '#2a2932', stroke: 'none' }) + rect(X0, 1080, XW, 14, { fill: NV_GREEN, stroke: 'none' }) + line(X0, 1080, X0 + XW, 1080);
        const L = ramp(t, tJ - 0.05, tJ + 0.15);
        if (L > 0) s += at({ x: 790, y: 140 }, spotBeam({ len: 980, w0: 60, w1: 380, op: 0.26 * L }));
        const cheer = t > tY;
        s += at({ x: 790, y: 1090, s: 1.3 }, person(jensen, { ...idle(t, 1), face: -0.3, lookX: -0.5, mood: 'happy', mouth: cheer ? 'grin' : 'smile', armL: cheer ? 'cheer' : 'out', armR: t > t33 ? 'point' : 'hip', stride: 0 }));
        // audience: backs of heads in the dark
        for (let i = 0; i < 8; i++) {
          const x = -20 + i * 150, y = 1700 + (i % 2) * 40, jump = cheer ? Math.abs(Math.sin((t - tY) * 9 + i)) * 26 : 0;
          s += at({ x, y: y - jump, s: 1.0 }, person(staff[i % staff.length], { view: 'back', legs: false, armL: cheer && i % 2 ? 'cheer' : 'down', armR: cheer && !(i % 2) ? 'cheer' : 'down', shadow: false }));
        }
        if (cheer) s += at({ x: 540, y: 250 }, confettiBurst(t - tY, { n: 34, seed: 7, speed: 900, up: Math.PI / 2, spread: 1.3 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 540, fy: 760 }, s);
      },
    });
  }

  // 3. papers: newspapers slam onto a desk, one on "reports", one on "officials".
  {
    const from = n.start('L3') - 0.12, w = W_(from);
    const tR = w('L3', 'reports'), tO = w('L3', 'officials');
    out.push({
      id: 'papers', from,
      sfx: [[tR, 'thud', 0.9], [tO, 'thud', 0.9], [tO + 0.1, 'swish', 0.4]],
      render(t, ctx) {
        // desk top, seen from above
        let s = rect(X0, -300, XW, H + 600, { fill: '#7a5034', stroke: 'none' });
        for (let i = 0; i < 14; i++) s += path(`M${X0},${-100 + i * 160} C300,${-60 + i * 160 + wob(i, 1, i) * 20} 700,${-140 + i * 160} ${X0 + XW},${-90 + i * 160}`, { stroke: 'rgba(0,0,0,0.12)', sw: 6 });
        s += at({ x: 900, y: 300 }, circle(0, 0, 90, { fill: '#fbf8f0' }) + circle(0, 0, 66, { fill: '#5a3a22', sw: 4 }) + at({ x: 0, y: 116 }, nvidiaEye(40, { outline: false })));
        s += at({ x: 180, y: 1500, r: 20 }, rect(-80, -16, 160, 32, { fill: C.yellow, r: 6 }) + path('M80,-16 L120,0 L80,16 Z', { fill: '#e9c9a0' }));
        const drop = (t0, x, y, r, paper) => {
          const k = ramp(t, t0 - 0.18, t0, ease.in);
          if (k <= 0) return '';
          return at({ x, y: y - (1 - k) * 220, s: 1 + (1 - k) * 0.4, r: r + (1 - k) * 12 }, paper);
        };
        s += drop(tR, 380, 860, -7, newspaper({ name: 'THE DAILY SKETCH', head: 'OFFICIALS\nSUSPECT\nSPY LINK', photo: at({ x: -130, y: 160 }, nvidiaEye(70, { outline: false })) }));
        s += drop(tO, 690, 980, 6, newspaper({ name: 'PENNY POST', head: 'NVIDIA\nCHIEF IN\nSPY STORM', paper: '#f6e3d0', photo: at({ x: -130, y: 160 }, text('?', 0, 30, { size: 120, font: 'marker', fill: '#8d8a86' })) }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.08), fx: 540, fy: 900 }, at({ y: shake(t, tR, 8, 0.25) + shake(t, tO, 8, 0.25) }, s));
      },
    });
  }

  // 4. file: two officials over a classified folder; it opens on "businesswoman" (a blank ? portrait, she is never drawn),
  //    the red strings run to the centre pin on "Chinese intelligence".
  {
    const from = n.word('L3', 'businesswoman') - 0.3, w = W_(from);
    const tB = w('L3', 'businesswoman'), tC = w('L3', 'Chinese'), tI = w('L3', 'intelligence');
    out.push({
      id: 'file', from,
      sfx: [[tB, 'swish', 0.7], [tC, 'scribble', 0.6], [tI + 0.2, 'ding', 0.5]],
      render(t, ctx) {
        let s = intelRoom({ t, p: ramp(t, tC - 0.1, tI + 0.5, ease.out) });
        s += at({ x: 540, y: 160 }, hangingLamp({ drop: 160, on: 1, cone: 900, coneW: 700 }));
        // officials behind the table, leaning in
        const shock = t > tI;
        s += at({ x: 250, y: 1150, s: 1.5 }, person(officials[0], { ...idle(t, 2), legs: false, face: 0.4, lookX: 0.5, lookY: shock ? -0.2 : 0.8, mood: shock ? 'surprised' : 'worried', mouth: shock ? 'o' : undefined, armL: 'chin', armR: 'table' }));
        s += at({ x: 840, y: 1150, s: 1.5 }, person(officials[1], { ...idle(t, 5), legs: false, face: -0.4, lookX: -0.5, lookY: shock ? -0.4 : 0.8, mood: 'determined', armR: t > tC ? 'point' : 'table', armL: 'table' }));
        // table and folder
        s += rect(X0, 1080, XW, 70, { fill: '#5c3a26', sw: 6 }) + rect(X0, 1150, XW, 900, { fill: '#4a2e1e', stroke: 'none' });
        s += at({ x: 540, y: 1000, r: -3, s: 0.9 + 0.1 * pop(t, 0.05, 0.3) }, secretFolder({ open: ramp(t, tB - 0.05, tB + 0.35, ease.out) }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 600, fy: 800 }, s);
      },
    });
  }

  // 5. china: the foreign ministry spokesman at the podium shakes his head and flings the newspaper away on "groundless".
  {
    const from = n.start('L4') - 0.12, w = W_(from);
    const tCh = w('L4', 'China'), tG = w('L4', 'groundless');
    out.push({
      id: 'china', from,
      sfx: [[tG, 'whoosh', 0.8], [tG + 0.35, 'thud', 0.4]],
      render(t, ctx) {
        let s = briefingRoom({ t });
        s += at({ x: 170, y: 1240 }, deskFlag({ kind: 'cn', t, pole: 560, w: 220, h: 145 }));
        const fling = ramp(t, tG - 0.05, tG + 0.45, ease.out);
        const shake_ = t > tG - 0.2 ? Math.sin(t * 22) * 0.45 * (1 - ramp(t, tG + 0.3, tG + 0.8)) : 0;
        s += at({ x: 580, y: 1250, s: 1.6 }, person(spokesman, { ...idle(t, 4), legs: false, face: shake_, lookX: shake_, mood: t > tG - 0.2 ? 'angry' : 'neutral', talk: talk(t, 2) * (t > tCh - 0.05 ? 1 : 0),
          armL: 'table', armR: t < tG ? [120, -300] : [180, -330] }));
        s += at({ x: 580, y: 1250 }, podium({ w: 360, h: 330, color: '#6a3a24', badge: circle(0, 0, 46, { fill: '#d9b25a', sw: 5 }) + circle(0, 0, 28, { fill: '#c0392b', stroke: 'none' }) }));
        // the newspaper flies off to the right and spins
        s += at({ x: lerp(800, 1250, fling), y: lerp(840, 520, fling) + fling * fling * 200, r: lerp(12, 300, fling), s: 0.42 }, newspaper({ name: 'THE DAILY SKETCH', head: 'OFFICIALS\nSUSPECT\nSPY LINK' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 760 }, s);
      },
    });
  }

  // 6. letter: Jensen at his desk at night, typing his letter to staff; sweat on "relationship".
  {
    const from = n.start('L5') - 0.12, w = W_(from);
    const tR = w('L5', 'relationship'), tH = w('L5', 'her');
    out.push({
      id: 'letter', from,
      sfx: [[0.2, 'type', 0.7], [tR, 'type', 0.6]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#2b2f3d', stroke: 'none' });
        s += at({ x: 760, y: 560 }, bigWindow(480, 520, { sky: '#1d2342', view: circle(-120, -120, 40, { fill: '#f3efd8', sw: 5 }) + circle(-106, -128, 36, { fill: '#1d2342', stroke: 'none' }) + at({ x: -240, y: 260 }, rect(0, -120, 480, 120, { fill: '#25303a', stroke: 'none' })), cols: 2, frame: '#4a5060' }));
        s += at({ x: 200, y: 470 }, nvidiaSign({ w: 300, h: 84 }));
        s += at({ x: 540, y: 1260, s: 1.85 }, person(jensen, { ...idle(t, 1), legs: false, face: 0, lookY: 0.7, mood: t > tR ? 'sad' : 'worried', mouth: 'wavy', sweat: t > tR ? t : 0,
          armL: [-80 + Math.sin(t * 30) * 6, -190], armR: [80 + Math.sin(t * 27 + 1) * 6, -190] }));
        s += at({ x: 540, y: 1120 }, execDesk(1000, 400, { top: '#4a3a30', front: '#3a2c24', inlay: '#2c3a33' }));
        s += at({ x: 160, y: 1090 }, deskLamp({ on: 1 }));
        s += at({ x: 540, y: 1100 }, laptopFront({ w: 430, content: letterScreen({ w: 370, h: 230, p: ramp(t, 0.1, ctx.dur, ease.linear) }) }));
        s += at({ x: 880, y: 1092 }, mug({ color: NV_GREEN }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.08), fx: 540, fy: 900 }, s);
      },
    });
  }

  // 7. staff: the open-plan office; the letter on every screen; on "staff" everyone turns, one mug tips.
  {
    const from = n.word('L5', 'apologised') - 0.12, w = W_(from);
    const tA = w('L5', 'apologised'), tS = w('L5', 'staff');
    out.push({
      id: 'staff', from,
      sfx: [[tA, 'ding', 0.6], [tA + 0.08, 'ding', 0.4], [tS, 'pop', 0.6]],
      render(t, ctx) {
        let s = openOffice({ t });
        const turn = t > tS;
        const rowY = [1060, 1380];
        [[200, 0, 0], [540, 1, 0], [880, 2, 0]].forEach(([x, i]) => {
          const ping = pop(t, tA + i * 0.08, 0.3);
          s += at({ x, y: rowY[0] + 120, s: 1.1 }, person(staff[i], { ...idle(t, i + 2), view: turn ? 'front' : 'back', legs: false, face: turn ? (540 - x) / 700 : 0, lookX: (540 - x) / 600, mood: 'surprised', mouth: 'o', wide: true, armL: 'down', armR: 'down', shadow: false }));
          s += at({ x, y: rowY[0] + 120 }, staffDesk({ w: 300, screen: '#fbf8f0', content: at({ y: -115, s: 0.38 * Math.max(0.01, ping) }, letterScreen({ w: 360, h: 230 })) }));
        });
        // front row, closer, facing camera across the desks
        [[300, 3], [780, 4]].forEach(([x, i]) => {
          s += at({ x, y: rowY[1] + 120, s: 1.45 }, person(staff[i], { ...idle(t, i + 7), legs: false, face: turn ? 0 : (x < 540 ? 0.6 : -0.6), lookX: turn ? 0 : (x < 540 ? 0.7 : -0.7), lookY: turn ? 0 : 0.6, mood: turn ? 'surprised' : 'worried', mouth: turn ? 'gasp' : 'flat', wide: turn,
            armL: i === 4 && turn ? 'face' : 'table', armR: 'table' }));
        });
        s += rect(X0, rowY[1] + 60, XW, 40, { fill: '#e0d4bc', sw: 6 }) + rect(X0, rowY[1] + 100, XW, 600, { fill: '#c9bba0', stroke: 'none' });
        const tip = ramp(t, tS, tS + 0.3, ease.out);
        s += at({ x: 610 + tip * 20, y: rowY[1] + 60, r: tip * 80 }, mug({ color: C.red }));
        if (tip > 0) s += ellipse(680 + tip * 40, rowY[1] + 66, 50 * tip, 8 * tip, { fill: '#6b4226', stroke: 'none' });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, s);
      },
    });
  }

  // 8. exit: Jensen carries his box out through the lobby's glass doors; they close on "resigned".
  {
    const from = n.start('L6') - 0.12, w = W_(from);
    const tR = w('L6', 'resigned');
    out.push({
      id: 'exit', from,
      sfx: [[0.1, 'swish', 0.3], [tR, 'thud', 0.9]],
      render(t, ctx) {
        const open = 1 - ramp(t, tR - 0.2, tR, ease.in);
        let s = hqLobby({ t, open, doorX: 300 });
        const x = keys(t, [[0, 700], [tR - 0.1, 330]], ease.linear), walking = t < tR - 0.1;
        const k = ramp(t, tR - 0.25, tR - 0.02);
        if (k < 1) s += at({ x, y: 1300 - k * 40, s: 1.5 - k * 0.3, op: 1 - k }, person(jensen, { ...idle(t, 3), face: -0.6, lookX: -0.8, lookY: 0.4, mood: 'sad', mouth: 'frown', stride: walking ? Math.sin(t * 10) * 0.7 : 0, bob: walking ? Math.abs(Math.sin(t * 10)) * -8 : 0,
          armL: [-118, -150], armR: 'down' }) + at({ x: -160, y: -40 }, exitBox({ w: 170, h: 110 })));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 420, fy: 900 }, at({ x: shake(t, tR, 8, 0.3) }, s));
      },
    });
  }

  // 9. interim: the finance chief takes the big chair; the jacket still hangs on the stand; papers pile up on "interim".
  {
    const from = n.word('L6', 'His') - 0.1, w = W_(from);
    const tF = w('L6', 'finance'), tI = w('L6', 'interim');
    out.push({
      id: 'interim', from,
      sfx: [[tF, 'swish', 0.5], [tI, 'pop', 0.7], [tI + 0.15, 'pop', 0.6], [tI + 0.3, 'pop', 0.5]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#d9dfe6', stroke: 'none' });
        s += at({ x: 700, y: 560 }, bigWindow(520, 520, { sky: '#bfe3f2', view: at({ x: 0, y: 250 }, hqView_(t)), cols: 2, frame: '#f4efe4' }));
        s += at({ x: 230, y: 420 }, nvidiaSign({ w: 300, h: 84 }));
        s += rect(X0, 1240, XW, H, { fill: '#8a7a6a', stroke: 'none' }) + line(X0, 1240, X0 + XW, 1240);
        s += at({ x: 150, y: 1250 }, coatStand({ jacket: true }));
        const sit = ramp(t, 0, tF + 0.2, ease.out), over = t > tI + 0.3;
        s += at({ x: 600, y: 1170 }, execChair({ color: '#2c2b35', top: 560 }));
        s += at({ x: lerp(900, 600, sit), y: lerp(1290, 1170, sit), s: lerp(1.6, 1.7, sit) }, person(cfo, { ...idle(t, 5), legs: false, face: -0.1, lookX: over ? -0.4 : 0, lookY: over ? 0.5 : 0, mood: over ? 'worried' : 'neutral', mouth: over ? 'wavy' : 'flat', sweat: over ? t : 0, armL: 'table', armR: 'table' }));
        s += at({ x: 600, y: 1150 }, execDesk(900, 380, { top: '#6e3f26', front: '#5a311d' }));
        // papers pile up
        for (let i = 0; i < 9; i++) { const k = pop(t, tI + i * 0.07, 0.25); if (k > 0) s += at({ x: 400 + (i % 3) * 200 + rnd(i) * 30, y: 1100 - Math.floor(i / 3) * 26, s: k, r: (rnd(i + 3) - 0.5) * 14 }, rect(-80, -14, 160, 28, { fill: i % 2 ? '#fffdf6' : '#f3eee0', sw: 4 })); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 860 }, s);
      },
    });
  }

  // 10. fell: the trading floor; the line plunges red on "fell".
  {
    const from = n.start('L7') - 0.12, w = W_(from);
    const tF = w('L7', 'fell');
    const vals = [0.8, 0.82, 0.86, 0.84, 0.88, 0.85, 0.6, 0.45, 0.5, 0.3, 0.25];
    out.push({
      id: 'fell', from,
      sfx: [[tF, 'boom', 0.5], [tF + 0.05, 'whoosh', 0.6]],
      render(t, ctx) {
        const p = keys(t, [[0, 0.55], [tF - 0.05, 0.6], [tF + 0.6, 1]], ease.out);
        const content = at({ x: 150, y: 820 }, stockLine(vals, { w: 780, h: 420, p, color: 'seg' })) + text('NVDA', 220, 420, { size: 60, font: 'caption', weight: 700, fill: '#c9d1e0' });
        let s = tradingFloor({ t, content, tickerCol: t > tF ? '#ff5a4f' : '#5fd35a', red: ramp(t, tF, tF + 0.3) });
        const shock = t > tF;
        s += at({ x: 260, y: 1600, s: 1.7 }, person(staff[5], { ...idle(t, 3), legs: false, face: 0.3, lookX: 0.3, lookY: -0.8, mood: shock ? 'surprised' : 'neutral', mouth: shock ? 'gasp' : undefined, wide: shock, armL: shock ? 'head' : 'down', armR: shock ? 'head' : 'down' }));
        s += at({ x: 830, y: 1640, s: 1.7 }, person(staff[1], { ...idle(t, 6), legs: false, face: -0.3, lookX: -0.3, lookY: -0.8, mood: shock ? 'worried' : 'neutral', mouth: shock ? 'o' : undefined, sweat: shock ? t : 0, armL: 'face', armR: 'down' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 540, fy: 700 }, at({ y: shake(t, tF, 10, 0.4) }, s));
      },
    });
  }

  // 11. nochair: the board at the table, the new chair at the microphone; on "not" he sends the empty CEO chair, jacket and
  //     all, rolling out of the room.
  {
    const from = n.word('L7', 'The', 1) - 0.1, w = W_(from);
    const tC = w('L7', 'chair'), tN = w('L7', 'not'), tB = w('L7', 'back');
    out.push({
      id: 'nochair', from,
      sfx: [[tC, 'pop', 0.4], [tN, 'thud', 0.7], [tN + 0.1, 'whoosh', 0.8]],
      render(t, ctx) {
        let s = boardroom({ t, signX: 770, winX: 270 });
        // the empty CEO chair with the jacket, rolls right on "not"
        const roll = ramp(t, tN, tN + 0.9, ease.in);
        s += at({ x: 300 - roll * 800, y: 1110, r: -roll * 20 }, execChair({ color: '#2c2b35', top: 560 }) + at({ y: -520 }, hangingJacket({ w: 190, h: 240 })));
        s += at({ x: 700, y: 1110, s: 1.3 }, person(chair, { ...idle(t, 1), legs: false, face: t > tN ? -0.5 : -0.1, lookX: t > tN ? -0.6 : 0, mood: 'determined', mouth: t > tN ? 'flat' : undefined, talk: talk(t, 1) * (t > tC - 0.1 && t < tB + 0.3 ? 1 : 0),
          armL: t > tN - 0.1 && t < tN + 0.5 ? [-170, -220] : TUCK.armL, armR: TUCK.armR, bendL: t > tN - 0.1 && t < tN + 0.5 ? 1 : 0.2, bendR: 0.2 }));
        s += at({ x: 960, y: 1110, s: 1.15 }, person(board[2], { ...idle(t, 6), legs: false, face: -0.5, lookX: -0.6, mood: 'neutral', ...TUCK }));
        s += at({ x: 540, y: 1060 }, boardTable(1300, { d: 80, h: 520 }));
        s += at({ x: 640, y: 1040 }, tableMic({ on: 1 })) + at({ x: 880, y: 1035 }, waterGlass());
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 820 }, s);
      },
    });
  }

  // 14. loop: back in the boardroom; hands rise again and the gavel lifts on "began", ending on the poster frame.
  {
    const from = n.start('L14') - 0.12, w = W_(from);
    const tB = w('L14', 'began');
    out.push({
      id: 'loop', from,
      sfx: [[tB, 'swish', 0.4]],
      render(t, ctx) {
        const h = ramp(t, tB - 0.2, tB + 0.5, ease.out);
        const s = posterScene(t - ctx.dur, { h, g: 0, paper: 0 });   // local clock ends at 0, so the last frame is frame 0
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.04, 1.0, ease.out), fx: 540, fy: 820 }, s);
      },
    });
  }
  return out;
}

import { hqView } from '../props/sets.js';
const hqView_ = (t) => hqView(300, { t });
