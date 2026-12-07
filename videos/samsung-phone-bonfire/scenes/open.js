// Shots for L1-L4: hook (poster), order, burn, launch, gifts, dead.
import { W, H, C, INK, at, cam, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { room, frame, windowPane } from '../../../engine/props/basics.js';
import { execDesk, plant, wallClock, rug } from '../../../engine/props/office.js';
import { spotBeam, stageLamp, pedestal, clothCover, sparkle } from '../../../engine/props/stagecraft.js';
import { poster } from './shared.js';
import { chairmanOffice } from '../props/sets.js';
import { phone95, giftBox, impact, smoke } from '../props/phones.js';
import { lee } from '../props/lee.js';
import { guest } from '../cast.js';

// camera that zooms about (fx, fy) without moving it
const zc = (zoom, fx, fy, dx = 0, dy = 0, ...kids) => cam({ zoom, fx: fx - dx / zoom, fy: fy - dy / zoom, dx: fx - W / 2, dy: fy - H / 2 }, ...kids);

// the chairman behind his desk, waist up (shared by order / gifts); returns the svg in frame coordinates
export function leeAtDesk(t, pose, { x = 420, deskY = 1150, s = 2.05, items = '' } = {}) {
  return at({ x, y: deskY + 110, s }, lee({ ...idle(t, 1), legs: false, ...pose })) + at({ x: 540, y: deskY }, execDesk(1060, 380, { top: '#6e3f26', front: '#5a311d', inlay: '#2f4a3a' })) + items;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. The phone mountain blazes in the Gumi yard while the workers watch.
  {
    const from = 0, w = W_(from), tBoss = w('L1', 'boss');
    out.push({
      id: 'hook', from,
      sfx: [[0.05, 'boom', 0.45]],
      render(t, ctx) {
        return poster({ clock: t, k: 1, zoom: tween(t, 0, tBoss, 1, 1.05, ease.linear), fy: 950 });
      },
    });
  }

  // 2. order: the chairman at his desk. On "ordered" he jabs his arm forward; on "150,000" phones pile up on the desk.
  {
    const from = n.word('L1', 'boss') - 0.1, w = W_(from);
    const tOrd = w('L1', 'ordered'), tNum = w('L1', '150,000'), tOwn = w('L1', 'own');
    out.push({
      id: 'order', from,
      sfx: [[tOrd + 0.05, 'thud'], [tNum, 'pop', 0.6], [tNum + 0.25, 'pop', 0.5], [tNum + 0.5, 'pop', 0.5]],
      render(t, ctx) {
        const jab = ramp(t, tOrd - 0.05, tOrd + 0.15, ease.back);
        let s = chairmanOffice({ t: t + 3, winX: 640, winY: 560, winW: 640, winH: 500 });
        // phones stacking up on the desk on "150,000"
        let items = '';
        for (let i = 0; i < 14; i++) {
          const k = pop(t, tNum + i * 0.07, 0.25); if (k <= 0) continue;
          const col = i % 7, row = Math.floor(i / 7);
          items += at({ x: 600 + col * 64 + row * 32, y: 1060 - row * 76, s: k * 0.52, r: (rnd(i) - 0.5) * 30 }, phone95({ w: 120, label: '' }));
        }
        s += leeAtDesk(t, { face: 0.25, lookX: 0.4, lookY: 0.1, mood: t > tOrd ? 'angry' : 'determined', talk: t > tOrd - 0.1 && t < tOwn + 0.4 ? talk(t, 2) * 0.6 : 0,
          armR: [lerp(80, 190, jab), lerp(-150, -270, jab)], armL: 'table', lean: t > tOrd ? 3 : 0 }, { x: 330, items });
        s += at({ x: 330 + 190 * 2.05 + 40, y: 1260 - 270 * 2.05 }, impact(clamp((t - tOrd) / 0.35), { r0: 30, r1: 110 }));
        return zc(tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear), 500, 850, 0, shake(t, tOrd + 0.05, 9, 0.3), s);
      },
    });
  }

  // 3. burn: back in the yard, close on the pile; on "burned" the fire roars up.
  {
    const from = n.word('L1', 'burned') - 0.15, w = W_(from), tB = w('L1', 'burned');
    out.push({
      id: 'burn', from,
      sfx: [[tB, 'whoosh', 0.9], [tB + 0.1, 'boom', 0.6]],
      render(t, ctx) {
        const k = keys(t, [[0, 0.55], [tB, 0.6], [tB + 0.35, 1.25, ease.back]]);
        return poster({ clock: t + 7, k, zoom: tween(t, 0, ctx.dur, 1.28, 1.38, ease.linear), fy: 960 + shake(t, tB + 0.1, 8, 0.4) });
      },
    });
  }

  // 4. launch: late 1994, a stage. The cloth slides off on "launched", the new Anycall shines on "Anycall".
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tLa = w('L2', 'launched'), tAn = w('L2', 'Anycall'), tNew = w('L2', 'new');
    out.push({
      id: 'launch', from,
      sfx: [[tLa, 'whoosh', 0.7], [tAn, 'sparkle', 0.8], [tAn + 0.2, 'cheer', 0.4]],
      render(t, ctx) {
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#2a2f4a', stroke: 'none' });
        // curtains
        for (let i = 0; i < 9; i++) s += path(`M${-120 + i * 150},-300 C${-90 + i * 150},400 ${-150 + i * 150},800 ${-110 + i * 150},1260 L${20 + i * 150},1260 C${-20 + i * 150},800 ${40 + i * 150},400 ${30 + i * 150},-300 Z`, { fill: i % 2 ? '#8e2a33' : '#a8322b', sw: 6 });
        s += path('M-300,-300 H1400 V250 C1100,330 800,300 540,280 C280,300 -20,330 -300,250 Z', { fill: '#7a2430', sw: 7 });
        for (let x = -200; x < 1300; x += 140) s += path(`M${x},250 q70,60 140,0`, { sw: 5, op: 0.5 });
        // stage floor
        s += rect(-300, 1180, W + 600, 900, { fill: '#5c3a26', stroke: 'none' }) + line(-300, 1180, W + 300, 1180, { sw: 7 });
        for (let x = -300; x < 1400; x += 110) s += line(x, 1180, x - 160 + (x - 540) * 0.4, 1600, { sw: 4, op: 0.3 });
        // lamps + beams
        const on = ramp(t, tLa - 0.1, tLa + 0.2);
        s += at({ x: 300, y: 330 }, stageLamp({ r: -20, on: 1 })) + at({ x: 780, y: 330 }, stageLamp({ r: 20, on: 1 }));
        s += at({ x: 325, y: 400, r: -25 }, spotBeam({ len: 820, w0: 80, w1: 380, op: 0.22 + 0.1 * on, pool: false })) + at({ x: 755, y: 400, r: 25 }, spotBeam({ len: 820, w0: 80, w1: 380, op: 0.22 + 0.1 * on, pool: false }));
        s += ellipse(540, 1190, 330, 46, { fill: '#fff2b0', stroke: 'none', op: 0.25 + 0.15 * on });
        s += at({ x: 540, y: 1200 }, pedestal({ w: 300, h: 300, color: '#e9e2d2' }));
        // the phone, revealed
        const glow = ramp(t, tAn - 0.1, tAn + 0.3);
        if (t > tLa - 0.05) {
          s += rays(540, 700, 120, 560, 16, '#fff6c8', t * 0.2, 0.18 * glow);
          s += at({ x: 540, y: 690 + wob(t, 0.8) * 6, s: 1 + 0.08 * Math.sin(clamp((t - tAn) / 0.4) * Math.PI) }, phone95({ w: 170, lcd: t > tAn - 0.05 ? 'Anycall' : '', glow: 0.6 * glow }));
          for (const [dx, dy, r, d] of [[-170, -180, 30, 0], [160, -120, 24, 0.12], [140, 170, 20, 0.24]]) { const k = popInOut(t, tAn + d, tAn + d + 0.9); if (k > 0) s += at({ x: 540 + dx, y: 690 + dy, s: k }, sparkle(r)); }
        }
        // the cloth, sliding off to the right and dropping
        const pull = ramp(t, tLa - 0.05, tLa + 0.4, ease.in);
        if (pull < 1) s += at({ x: 540 + pull * 700, y: 900 + pull * 200, r: pull * 50 }, clothCover({ w: 300, h: 400, color: '#c8a24a' }));
        // the audience (heads), with camera flashes on "Anycall"
        for (let i = 0; i < 7; i++) {
          const x = -40 + i * 190, y = 1720 + (i % 2) * 40;
          s += at({ x, y: y + Math.sin(t * 2 + i) * 3 }, circle(0, 0, 120, { fill: '#1c1b22', stroke: '#11101a' }) + path('M-80,-70 C-40,-110 40,-110 80,-70', { stroke: '#3a3942', sw: 8 }));
          const f = popInOut(t, tAn + 0.1 + i * 0.13, tAn + 0.3 + i * 0.13, 0.08);
          if (f > 0 && i % 2 === 0) s += at({ x: x + 40, y: y - 150, s: f }, rays(0, 0, 10, 80, 10, '#fffbe6', 0, 0.9) + circle(0, 0, 22, { fill: '#fffbe6', stroke: 'none' }));
        }
        return zc(tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear), 540, 760, 0, 0, s);
      },
    });
  }

  // 5. gifts: the chairman's office at New Year, red gift boxes on the desk; on "New Year's" he hands one across.
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tLee = w('L3', 'Lee'), tOut = w('L3', 'handed'), tNY = w('L3', 'New'), tG = w('L3', 'gifts');
    out.push({
      id: 'gifts', from,
      sfx: [[tLee, 'pop', 0.5], [tOut, 'swish', 0.6], [tNY, 'ding', 0.6], [tG, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = chairmanOffice({ t: t + 6, winX: 560, winY: 560, winW: 700, winH: 520 });
        // paper lanterns hung for the New Year
        for (const [x, y, c] of [[150, 260, C.red], [930, 260, C.red], [1030, 330, C.yellow]]) {
          const sw = Math.sin(t * 1.6 + x) * 4;
          s += line(x, -100, x + sw, y - 60, { sw: 4 }) + at({ x: x + sw, y, r: sw }, ellipse(0, 0, 50, 62, { fill: c, sw: 6 }) + rect(-26, -72, 52, 14, { fill: C.yellow, sw: 4 }) + rect(-26, 58, 52, 14, { fill: C.yellow, sw: 4 }) + line(0, 72, 0, 110, { stroke: C.red, sw: 6 }) + path('M-30,-50 Q-48,0 -30,50 M30,-50 Q48,0 30,50', { sw: 4, op: 0.5 }));
        }
        // the guest stands at the right, receiving
        const hand = ramp(t, tNY - 0.2, tNY + 0.25, ease.out);
        const gx = lerp(560, 760, hand), gy = lerp(1080, 960, hand) - Math.sin(hand * Math.PI) * 60;
        s += at({ x: 880, y: 1290, s: 1.7 }, person(guest, { ...idle(t, 4), face: -0.5, lookX: -0.8, lookY: 0.2, mood: t > tNY ? 'happy' : 'neutral', mouth: t > tG ? 'grin' : undefined, legs: false,
          armL: hand > 0.7 ? [(gx - 880) / 1.7 - 30, (gy - 1290) / 1.7 + 20] : 'down', armR: 'hip' }));
        // stack of gifts on the desk
        let items = '';
        for (const [x, y, c, sc] of [[150, 1092, C.red, 0.7], [250, 1092, C.yellow, 0.6], [200, 1000, '#2c6e8f', 0.55]]) items += at({ x, y, s: sc }, giftBox({ color: c, ribbon: c === C.yellow ? C.red : C.yellow }));
        items += at({ x: gx, y: gy, s: 0.62 + 0.1 * pop(t, tNY, 0.3) }, giftBox({ color: C.red, ribbon: C.yellow }));
        s += leeAtDesk(t, { face: 0.45, lookX: 0.7, lookY: 0.2, mood: 'happy', talk: 0, armR: hand > 0.02 ? [(gx - 380) / 2.05 - 20, (gy - 1260) / 2.05 - 30] : 'table', armL: 'table' }, { x: 380, items });
        return zc(tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear), 540, 820, 0, 0, s);
      },
    });
  }

  // 6. dead: at home, the guest opens the gift and tries the phone. On "didn't" it fizzles; on "work" he frowns at it.
  {
    const from = n.start('L4') - 0.08, w = W_(from);
    const tBut = w('L4', 'phones'), tD = w('L4', "didn't"), tW = w('L4', 'work');
    out.push({
      id: 'dead', from,
      sfx: [[0.2, 'tick', 0.6], [tD, 'fail', 0.8], [tD + 0.05, 'pop', 0.4]],
      render(t, ctx) {
        let s = room({ wall: '#e3d6bf', floor: '#a88b6a', floorY: 1250 });
        s += at({ x: 780, y: 560 }, windowPane(380, 360, { sky: '#9fb3c8', bars: 2 }));
        for (let i = 0; i < 18; i++) s += circle(600 + rnd(i * 3.1) * 360, 390 + ((rnd(i) * 340 + t * 50) % 340), 5, { fill: '#fff', stroke: 'none' });
        s += at({ x: 230, y: 470 }, frame(220, 280, { fill: '#c9dbe6', art: path('M-70,90 L-20,0 L20,50 L50,10 L80,90 Z', { fill: '#7b9a72', sw: 5 }) }));
        s += at({ x: 120, y: 1250 }, plant({ h: 360, sway: Math.sin(t) }));
        // low table with the opened gift box
        s += rect(380, 1180, 560, 40, { fill: C.wood, r: 6 }) + rect(400, 1220, 30, 120, { fill: C.woodDark, sw: 6 }) + rect(890, 1220, 30, 120, { fill: C.woodDark, sw: 6 });
        s += at({ x: 820, y: 1180, s: 0.7 }, giftBox({ color: C.red, ribbon: C.yellow, open: 1 }));
        // the guest, holding the phone to his ear, then out in front of him
        const look = ramp(t, tW - 0.1, tW + 0.2);
        const ph = [lerp(84, 150, look), lerp(-356, -300, look)];
        const dead = t > tD;
        s += at({ x: 500, y: 1500, s: 2.2 }, person(guest, { ...idle(t, 4), face: lerp(0.2, 0.55, look), lookX: lerp(0, 0.9, look), lookY: lerp(0, 0.3, look),
          mood: dead ? (t > tW ? 'angry' : 'surprised') : 'neutral', wide: dead && t < tW, legs: false, armR: ph, armL: 'hip', talk: !dead && t > 0.2 ? talk(t, 3) * 0.7 : 0,
          holdR: at({ x: 4, y: -20, r: lerp(-10, -20, look), s: 0.45 }, phone95({ w: 120, broken: dead ? 1 : 0, lcd: dead ? '' : '...' })) }));
        // fizz on "didn't"
        const px = 500 + ph[0] * 2.2, py = 1500 + (ph[1] - 20) * 2.2;
        s += at({ x: px, y: py - 60 }, smoke(t - tD, { k: dead ? clamp(1 - (t - tD) / 1.2) : 0, n: 5, r: 34, rise: 260, drift: 60, color: '#8d8a92' }));
        s += at({ x: px, y: py }, impact(clamp((t - tD) / 0.4), { r0: 60, r1: 150, color: C.yellow }));
        const b = popInOut(t, 0.15, tD - 0.05, 0.22);
        if (b > 0) s += at({ x: 300, y: 560, s: b }, bubble('Hello?', 0, 0, { tx: 120, ty: 200, size: 64 }));
        const q = pop(t, tW + 0.05, 0.3);
        if (q > 0) s += at({ x: 820, y: 560, s: q, r: 8 }, text('?!', 0, 0, { size: 150, font: 'marker', fill: C.yellow, outline: INK, ow: 18 }));
        return zc(tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), 560, 900, 0, shake(t, tD, 6, 0.3), s);
      },
    });
  }
  return out;
}
