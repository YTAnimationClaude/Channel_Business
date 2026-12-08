// Chapter "hearing" (lines hearing01-hearing13): the Senate hearing where "There's no evidence" is reversed,
// and what Washington did next. Horizontal frame: W = 1920, H = 1080. All timing from the narration helper.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp, zoomAt, shake, clipRect } from '../../../engine/core.js';
import { person, idle, talk, blink, tone } from '../../../engine/character.js';
import { lineSub, mouth, spoken } from '../../../engine/longform.js';
import { frame } from '../../../engine/props/basics.js';
import { execChair, wallClock, deskLamp, plant } from '../../../engine/props/office.js';
import { siliconChip } from '../../../engine/props/drama.js';
import { jensen, senator, senator2, lawyer, extra } from '../cast.js';
import * as P from '../props/hearing.js';

const SUITS = ['#3a3942', '#24305a', '#4b4f58', '#5a311d', '#34446a'], TIES = [C.red, '#2c4a78', '#76b82a', '#8a3a34', '#d9b25a'];
const senX = (i) => ({ ...extra(i), glasses: i % 3 === 0 ? 'rect' : false, outfit: { type: 'suit', color: SUITS[i % 5], tie: TIES[(i + 2) % 5], shirt: '#fbf8f0' } });
const SEN = [senX(1), senator, senX(2), senX(7), senator2, senX(4), senX(5)];     // the dais, left to right
const PUBLIC = Array.from({ length: 16 }, (_, i) => extra(i + 20));
const PRESS = [extra(41), extra(42), extra(43), extra(44), extra(45)];
const pmCfg = { skin: C.skin2, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#2a2932', tie: '#c9c6c0', shirt: '#fbf8f0' } };   // generic official, no likeness
const clerkCfg = { skin: C.skin3, hair: 'short', hairColor: '#3a3942', outfit: { type: 'shirt', color: '#e9e4d8' } };                                                       // generic government clerk
const silCfg = { skin: '#3a3942', hair: 'short', hairColor: '#24232b', outfit: { type: 'tee', color: '#2a2932', print: false }, shoeColor: '#2a2932' };                     // faceless silhouette, seen from behind only
const SUB = { y: 1022, size: 64 };

// ------------------------------------------------------------------ sets
// The hearing room seen from the back: panelled wall, drape, flags, the long dais with seven senators.
function daisRoom(t, o = {}) {
  let s = bg(P.WOOD.wall) + P.woodWall(W, 720);
  s += rect(530, 58, 860, 560, { fill: '#2c4a78', sw: 6 });
  for (let i = 1; i < 9; i++) s += path(`M${530 + i * 95.5},70 q${i % 2 ? 12 : -12},270 0,545`, { stroke: 'rgba(0,0,0,0.22)', sw: 6 });
  s += path('M530,58 H1390 V118 Q960,172 530,118 Z', { fill: '#24305a', sw: 6 });
  s += at({ x: 150, y: 300 }, frame(150, 200, { fill: '#c9b48a', art: portraitArt(0) })) + at({ x: 1775, y: 230 }, wallClock(t, { r: 62 }));
  s += at({ x: 490, y: 700 }, P.usFlag({ t, pole: 560, w: 180, h: 118, side: -1 })) + at({ x: 1430, y: 700 }, P.usFlag({ t, pole: 560, w: 180, h: 118, seed: 4 }));
  SEN.forEach((cfg, i) => {
    const x = 300 + i * 220, ov = (o.sen && o.sen[i]) || {};
    s += at({ x, y: 612, s: 0.62 }, person(cfg, { legs: false, shadow: false, ...idle(t, i * 1.7 + 2), face: (o.look ?? 0) + (i - 3) * -0.08, lookY: 0.3, mood: o.mood || 'neutral', armL: [-62, -96], armR: [62, -96], ...ov }));
  });
  s += rect(-10, 720, W + 20, 400, { fill: P.CARPET, stroke: 'none' }) + flat(`M-10,720 H${W + 10} V770 H-10 Z`, 'rgba(0,0,0,0.15)');
  s += at({ x: 960, y: 560 }, P.dais(1500, 170));
  SEN.forEach((_, i) => { const x = 300 + i * 220; s += at({ x: x - 50, y: 552, s: 0.55 }, P.gooseMic({ len: 120, bend: 22 })) + at({ x: x + 56, y: 556, s: 0.5 }, P.deskPlate({ w: 150 })); });
  return s;
}
// A dim generic portrait for the wall frames (no real person).
function portraitArt(seed) { return path('M-40,70 Q-40,10 0,10 Q40,10 40,70 Z', { fill: '#6e5a48', sw: 4 }) + circle(0, -16, 26, { fill: '#d9b894', sw: 4 }) + path('M-26,-26 Q0,-56 26,-26', { stroke: '#5c3a26', sw: 10 }); }

// Witness table seen from the back of the room, Jensen seated at it (back view).
function witnessFromBack(t, o = {}) {
  return at({ x: 960, y: 868, s: 0.85 }, P.witnessTable(720, 150)) + at({ x: 1050, y: 842, s: 0.7 }, P.gooseMic({ len: 120, bend: -16 })) +
    at({ x: 960, y: 1080, s: 0.95 }, P.personBack(jensen, { legs: false, shadow: false, ...idle(t, 1), armL: [-90, -170], armR: [90, -170], ...(o.pose || {}) })) +
    rect(880, 960, 160, 140, { fill: '#2c2b35', r: 26 });
}
// Crouching photographers in front of the witness table (they face the witness, so they face us).
function photogsFront(t, times, xs = [460, 1470]) {
  return xs.map((x, i) => at({ x, y: 820, s: 0.6 }, P.photographer(PRESS[i], { t, seed: i, flash: P.flashAt(t, times.map(f => f + i * 0.37)) }))).join('');
}
// The back of the hearing room (seen from the dais): panels, exit door, clock, public seating with people.
function backRoom(t, o = {}) {
  let s = bg(P.WOOD.wall) + P.backWall(W, 640, { door: o.door ?? 1640, clock: o.clock ?? 300, sec: t * 2 });
  s += at({ x: 120, y: 330 }, frame(130, 170, { fill: '#c9b48a', art: portraitArt(1) }));
  s += rect(-10, 640, W + 20, 460, { fill: P.CARPET, stroke: 'none' });
  s += at({ x: 960, y: 800 }, P.gallery({ w: 2000, rows: 2, per: 8, people: PUBLIC, t, look: o.look ?? 0, seed: 3 }));
  return s;
}
// Jensen at the witness table, facing us. x, y = his origin; s = scale; pose merged over the default.
function jensenAtTable(t, x, y, s, pose = {}, o = {}) {
  const tableY = o.tableY ?? (y - 64 * s), tw = o.tw ?? 520;
  return at({ x, y, s }, person(jensen, { legs: false, shadow: false, ...idle(t, 4), armL: [-84, -150], armR: [84, -150], ...pose })) +
    at({ x, y: tableY, s: s * 0.9 }, P.witnessTable(tw, 300)) +
    at({ x: x + (o.micX ?? -110) * s, y: tableY - 8 * s, s: s * 0.75 }, P.gooseMic({ len: 150, bend: o.micBend ?? 18 })) +
    (o.plate ? at({ x: x + 150 * s, y: tableY - 4 * s, s: s * 0.7 }, P.deskPlate({ w: 220, label: 'MR. HUANG', size: 34 })) : '');
}
// A senator in a medium shot behind the dais. side = which way the flag/chair sit.
function senatorSingle(t, cfg, pose, o = {}) {
  const x = o.x ?? 920, fx = o.flagX ?? 1560;
  let s = bg(P.WOOD.wall) + P.woodWall(W, 900, { pw: 300 });
  s += rect(o.drapeX ?? 260, 58, 760, 760, { fill: '#2c4a78', sw: 6 });
  for (let i = 1; i < 8; i++) s += path(`M${(o.drapeX ?? 260) + i * 95},70 q${i % 2 ? 12 : -12},340 0,740`, { stroke: 'rgba(0,0,0,0.22)', sw: 6 });
  s += at({ x: fx, y: 900 }, P.usFlag({ t, pole: 780, w: 250, h: 165, side: o.flagSide ?? 1, seed: 2 }));
  s += at({ x: o.chairX ?? 120, y: 1240, s: 1.7 }, execChair({ color: '#3a2a2a' }));
  s += at({ x, y: 1150, s: 1.9 }, execChair({ color: '#4a2a2a' }));
  s += at({ x, y: 1150, s: 1.9 }, person(cfg, { legs: false, shadow: false, ...idle(t, o.seed ?? 3), ...pose }));
  s += at({ x: 960, y: 840 }, P.dais(2200, 260));
  s += at({ x: x + (o.micX ?? -200), y: 826, s: 1.15 }, P.gooseMic({ len: 150, bend: o.micBend ?? 22 })) + at({ x: x + (o.plateX ?? 330), y: 834, s: 1.05 }, P.deskPlate({ w: 220 }));
  s += at({ x: x + (o.plateX ?? 330) + 160, y: 836, s: 0.9 }, paperStack());
  return s;
}
function paperStack() { let s = ''; for (let i = 0; i < 4; i++) s += rect(-90 + i * 3, -14 - i * 12, 180, 14, { fill: i % 2 ? '#fffdf6' : '#f1ead6', sw: 4 }); return s; }
// Close-up framing helper: dim the background a touch so the face reads.
const dim = (op) => rect(-10, -10, W + 20, H + 20, { fill: '#1c1b22', stroke: 'none', op });

// Plain government office wall with skirting. floorY = where wall meets floor.
function office(t, { wall = '#d9d2c2', floor = '#9c8f7c', floorY = 900 } = {}) {
  return bg(wall) + flat(`M-10,-10 H${W + 10} V160 Q${W / 2},250 -10,160 Z`, 'rgba(0,0,0,0.06)') + rect(-10, floorY, W + 20, H - floorY + 20, { fill: floor, stroke: 'none' }) +
    rect(-10, floorY - 30, W + 20, 30, { fill: 'rgba(0,0,0,0.15)', stroke: 'none' }) + line(-10, floorY, W + 10, floorY, { sw: 6 });
}
// Desk surface seen from above (top-down shots).
function deskTop(seed = 0) {
  let s = bg('#8a5a3a');
  for (let i = 0; i < 16; i++) s += path(`M-20,${30 + i * 70 + rnd(seed + i) * 20} q${480},${-14 + rnd(i) * 28} ${960},0 t${980},0`, { stroke: 'rgba(0,0,0,0.12)', sw: 4 });
  return s + flat(`M-10,-10 H${W + 10} V${H + 10} H-10 Z`, 'rgba(255,240,200,0.05)');
}

// The press scene of May 2025 (drawn full frame, shown washed out inside a flashback panel).
function pressScene(t, talkK) {
  let s = bg('#2c4a78');
  for (let i = 0; i < 5; i++) s += rect(60 + i * 380, 60, 340, 700, { fill: i % 2 ? '#34558a' : '#30508a', r: 20, stroke: 'none' });
  s += at({ x: 1450, y: 330, s: 1.4 }, siliconChip({ w: 200 })) + path('M140,640 Q500,420 900,560', { stroke: '#76b82a', sw: 14, op: 0.6 }) + path('M140,700 Q520,500 900,620', { stroke: '#76b82a', sw: 8, op: 0.4 });
  s += rect(-10, 760, W + 20, 340, { fill: '#1d2a44', stroke: 'none' });
  s += at({ x: 960, y: 1210, s: 1.5 }, person(jensen, { legs: false, shadow: false, ...idle(t, 6), mood: 'happy', talk: talkK, armL: 'down', armR: 'down', face: 0.05 }));
  // a bunch of press microphones held up from below, each with a coloured cube (no logos)
  const mics = [[790, 1080, 860, 760, C.red], [900, 1090, 920, 740, C.yellow], [1020, 1090, 990, 745, '#4a7fc1'], [1130, 1080, 1060, 765, C.green], [700, 1080, 820, 800, '#e3ded2']];
  for (const [x0, y0, x1, y1, col] of mics) { const a = Math.atan2(y1 - y0, x1 - x0) * 57.3 + 90; s += line(x0, y0, x1, y1, { sw: 18, stroke: '#2a2932' }) + at({ x: x1, y: y1, r: a }, rect(-22, -10, 44, 44, { fill: col, sw: 5 }) + circle(0, -26, 24, { fill: '#5b5a60', sw: 5 })); }
  for (let i = 0; i < 4; i++) { const x = [230, 560, 1380, 1700][i]; s += at({ x, y: 1290, s: 0.95 }, P.personBack(PRESS[i], { legs: false, shadow: false, ...idle(t, i), armR: [60, -470], holdR: rect(-26, -50, 52, 90, { fill: '#2a2932', sw: 5, r: 8 }) + rect(-18, -40, 36, 64, { fill: '#9fd3ee', stroke: 'none' }) })); }
  return s;
}

// The map with the five licence gates. The fence runs along the coast line; Brazil sits in an inset.
function gateMap(t, k, stamps, opens) {
  let s = bg('#a9d3e6');
  for (let i = 0; i < 9; i++) s += path(`M${80 + (i % 3) * 600 + (i > 2 ? 200 : 0)},${110 + Math.floor(i / 3) * 210} q20,-12 40,0 t40,0`, { stroke: 'rgba(255,255,255,0.6)', sw: 5 });
  const land = { fill: '#cfe0a6', sw: 6 }, lit = (i) => stamps[i] > 0.5 ? '#f3d27a' : '#cfe0a6';
  // mainland Southeast Asia, Thailand, the Malay peninsula, Singapore; Sumatra, Borneo, Java (Indonesia)
  s += path('M-20,-20 H760 C780,80 720,150 640,170 C600,190 560,260 590,330 C610,380 560,410 520,380 C480,340 470,280 430,250 C380,210 300,240 240,200 C160,150 60,180 -20,170 Z', { ...land, fill: lit(2) });
  s += path('M520,380 C560,420 600,470 640,520 C670,560 690,600 660,620 C620,640 580,600 550,560 C520,520 500,470 490,420 Z', { ...land, fill: lit(1) });
  s += ellipse(690, 646, 26, 14, { fill: lit(0), sw: 5 });
  s += path('M240,470 C320,520 420,600 520,690 C580,740 600,790 560,800 C480,790 380,700 300,620 C240,560 200,500 240,470 Z', { ...land, fill: lit(3) });
  s += path('M780,420 C860,380 980,400 1020,470 C1050,540 990,610 910,610 C840,600 790,560 780,500 Z', { ...land, fill: lit(3) });
  s += path('M560,840 C660,820 820,830 920,850 C900,870 760,880 600,870 Z', { ...land, fill: lit(3) });
  // Brazil inset
  s += rect(1240, 60, 620, 580, { fill: '#a9d3e6', sw: 8, r: 16 }) + path('M1330,160 C1420,110 1560,120 1660,170 C1760,210 1800,290 1760,360 C1720,430 1640,470 1600,560 C1580,600 1520,600 1500,560 C1470,500 1440,440 1380,400 C1320,360 1290,250 1330,160 Z', { ...land, fill: lit(4) });
  // fence along the bottom with the five gates
  s += rect(-10, 900, W + 20, 200, { fill: '#e9dcb4', stroke: 'none' }) + path(`M-10,900 Q480,880 960,900 T${W + 10},900`, { sw: 6 }) + P.fence([[-20, 1050], [1940, 1050]], { k, gap: 66 });
  const names = ['SINGAPORE', 'MALAYSIA', 'THAILAND', 'INDONESIA', 'BRAZIL'];
  names.forEach((nm, i) => { const gx = 200 + i * 380; if (k * 1960 - 20 > gx - 100) s += at({ x: gx, y: 1056, s: 1.2 }, P.gate({ label: nm, open: opens[i], stamp: stamps[i] })); });
  return s;
}

// ------------------------------------------------------------------ shots
export default function (n) {
  const S = {
    enter: n.start('hearing01') - 0.3, oath: n.word('hearing01', 'Ten') - 0.15, warren: n.start('hearing02') - 0.15, listen: n.word('hearing02', 'your') - 0.05,
    ricketts: n.start('hearing03') - 0.15, question: n.start('hearing04') - 0.1, flash: n.start('hearing05') - 0.15, close: n.word('hearing05', 'This') - 0.1,
    lean: n.word('hearing06', 'smuggled') - 0.25, react: n.end('hearing06') + 0.25, report: n.word('hearing07', 'Nvidia') - 0.2, pages: n.word('hearing07', 'They') - 0.15,
    wong: n.start('hearing08') - 0.15, map: n.word('hearing08', 'chips') - 0.3, sorry: n.start('hearing09') - 0.15, still: n.word('hearing09', 'also') - 0.3,
    realtime: n.start('hearing10') - 0.15, entity: n.start('hearing11') - 0.15, fence: n.word('hearing11', 'ordered') - 0.25, late: n.start('hearing12') - 0.15,
    ledger: n.word('hearing12', 'admitted') - 0.25, doj: n.word('hearing12', 'government') - 0.3, indict: n.start('hearing13') - 0.15, court: n.word('hearing13', 'moved') - 0.3,
    allege: n.word('hearing13', 'Those') - 0.25, cleared: n.word('hearing13', 'Megaspeed', 1) - 0.3, next: n.start('end01') - 0.3,
  };
  const w = (id, word, nth) => n.word(id, word, nth);

  return [
    // 1. Wide from the back of the room: Jensen walks in to the witness table under the long dais; cameras flash.
    { id: 'hearingEnter', from: S.enter, sfx: [[0.5, 'tick', 0.35], [1.2, 'tick', 0.35], [1.9, 'tick', 0.35]],
      render(t, ctx) {
        const x = tween(t, 0, 2.3, 180, 860, ease.out), mv = 1 - ramp(t, 1.9, 2.3), st = Math.sin(t * 9) * 0.9 * mv;
        const z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        return zoomAt({ zoom: z, fx: 960, fy: 600 },
          daisRoom(t, { look: ramp(t, 0, 2) * -0.15 }) + photogsFront(t, [0.5, 1.2, 1.9]) +
          at({ x: 960, y: 868, s: 0.85 }, P.witnessTable(720, 150)) + at({ x: 1050, y: 842, s: 0.7 }, P.gooseMic({ len: 120, bend: -16 })) +
          at({ x, y: 1060 + Math.abs(st) * -6, s: 0.95 }, P.personBack(jensen, { stride: st, armL: [-96 - st * 30, -130], armR: [96 + st * 30, -130], ...idle(t, 1) })) +
          at({ x: 140, y: 1240, s: 1.05 }, P.personBack(PUBLIC[3], { legs: false, shadow: false, ...idle(t, 7), face: 0.4 })) +
          at({ x: 1790, y: 1250, s: 1.05 }, P.personBack(PUBLIC[8], { legs: false, shadow: false, ...idle(t, 8) })));
      } },
    // 2. Front single: Jensen stands at the witness table and raises his right arm to be sworn in. Photographers in front.
    { id: 'hearingOath', from: S.oath, sfx: [[1.2, 'tick', 0.4], [1.55, 'tick', 0.4], [1.95, 'tick', 0.35]],
      render(t, ctx) {
        const up = ramp(t, 0.6, 1.05, ease.out), z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fl = [1.2, 1.55, 1.95];
        return zoomAt({ zoom: z, fx: 960, fy: 480 }, backRoom(t, { look: 0.05 }) +
          jensenAtTable(t, 960, 1010, 1.45, { armL: [lerp(-84, -168, up), lerp(-150, -440, up)], armR: 'table', mood: 'determined', lookY: -0.3 }, { tableY: 860, tw: 760, plate: true, micX: -140 })) +
          at({ x: 250, y: 1190, s: 1.05 }, P.photographer(PRESS[0], { t, seed: 1, view: 'back', flash: P.flashAt(t, fl) })) +
          at({ x: 1690, y: 1200, s: 1.05 }, P.photographer(PRESS[1], { t, seed: 2, view: 'back', flash: P.flashAt(t, fl.map(f => f + 0.2)) }));
      } },
    // 3. Senator one (generic) says her real line; the subtitle writes itself with the voice.
    { id: 'hearingWarren', from: S.warren,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear), pt = ramp(t, 0.3, 0.6, ease.out);
        return zoomAt({ zoom: z, fx: 920, fy: 460 }, senatorSingle(t, senator, { mood: 'angry', talk: mouth(ctx, 'hearing02'), face: 0.25, lookX: 0.5, armL: 'table', armR: [lerp(104, 196, pt), lerp(-196, -300, pt)] }, { x: 900, seed: 3 })) +
          lineSub(ctx, ['hearing02'], SUB);
      } },
    // 4. Jensen listens; he blinks and looks up at the dais.
    { id: 'hearingListen', from: S.listen,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1.04, 1.08, ease.linear);
        return zoomAt({ zoom: z, fx: 1060, fy: 500 }, backRoom(t, { look: 0, door: 300, clock: 1500 }) +
          jensenAtTable(t, 1060, 1270, 2.0, { mood: 'neutral', brow: -3, lookY: -0.6, lookX: -0.2, face: -0.12, blink: blink(t, 4) }, { tableY: 950, tw: 900, micX: -150 })) +
          lineSub(ctx, ['hearing02'], SUB);
      } },
    // 5. Senator two (generic) says his real line, arms crossed.
    { id: 'hearingRicketts', from: S.ricketts,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1.06, 1.0, ease.linear);
        return zoomAt({ zoom: z, fx: 1000, fy: 460 }, senatorSingle(t, senator2, { mood: 'angry', talk: mouth(ctx, 'hearing03'), face: -0.25, lookX: -0.5, armL: [36, -200], armR: [-36, -214] },
          { x: 1000, flagX: 330, flagSide: -1, drapeX: 760, chairX: 1830, micX: 210, micBend: -22, plateX: -340, seed: 5 })) +
          lineSub(ctx, ['hearing03'], SUB);
      } },
    // 6. Over Jensen's shoulder: the dais asks the question from the very beginning; slow push-in.
    { id: 'hearingQuestion', from: S.question, sfx: [[w('hearing04', 'smuggled') - S.question, 'rise', 0.35]],
      render(t, ctx) {
        const q = w('hearing04', 'smuggled') - S.question, z = tween(t, 0, ctx.dur, 1.18, 1.34, ease.inOut);
        const sen = []; sen[4] = { mood: 'determined', talk: ctx.T > n.word('hearing04', 'Were') && ctx.T < n.end('hearing04') ? talk(t, 3) * 0.6 : 0, face: -0.2, lookY: 0.5 };
        return zoomAt({ zoom: z, fx: 1180, fy: 420 }, daisRoom(t, { sen, look: -0.1 }) + photogsFront(t, [1.0], [1460])) +
          at({ x: 1000, y: 1060, s: 1.4 }, P.witnessTable(1200, 150)) + at({ x: 1080, y: 1020, s: 1.2 }, P.gooseMic({ len: 140, bend: -14 })) +
          at({ x: 600, y: 1560 + shake(t, q, 4, 0.4), s: 2.5 }, P.personBack(jensen, { legs: false, shadow: false, ...idle(t, 2), tilt: ramp(t, q, q + 0.5) * -3, armL: [-120, -170], armR: [120, -170] }));
      } },
    // 7. Flashback, washed out: May 2025, Jensen at a press microphone: "There's no evidence of any AI chip diversion."
    { id: 'hearingFlashback', from: S.flash, sfx: [[0.05, 'swish', 0.6]],
      render(t, ctx) {
        const q0 = w('hearing05', "there's") - S.flash, q1 = n.wordEnd('hearing05', 'evidence') - S.flash;
        const tk = ctx.T > n.word('hearing05', "there's") - 0.05 && ctx.T < n.wordEnd('hearing05', 'evidence') + 0.4 ? talk(t, 2) : 0;
        const k = ramp(t, 0, 0.35, ease.back), z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        const [cd, cid] = clipRect(0, 0, W, H, 0);
        const panel = `<defs><filter id="hearWash"><feColorMatrix type="saturate" values="0.22"/></filter></defs>` + cd +
          `<g filter="url(#hearWash)">${at({ clip: cid }, zoomAt({ zoom: z, fx: 960, fy: 600 }, pressScene(t, tk)))}</g>` + rect(0, 0, W, H, { fill: '#e8d6ae', stroke: 'none', op: 0.24 }) + rect(0, 0, W, H, { fill: 'none', sw: 46, stroke: '#fbf8f0' }) + rect(-23, -23, W + 46, H + 46, { sw: 7 });
        return daisRoom(t) + dim(0.55) +
          at({ x: 960, y: 520, r: lerp(-6, -1.5, k), s: 0.8 * k }, at({ x: -960, y: -540 }, rect(24, 30, W, H, { fill: 'rgba(0,0,0,0.4)', stroke: 'none' }) + panel)) +
          spoken("There's no evidence of any AI chip diversion.", t, q0, q1 + 0.5, { ...SUB, hold: 2 });
      } },
    // 8. Back in the room: silence, a slow push-in on his face, then the key line.
    { id: 'hearingRegret', from: S.close, sfx: [[w('hearing06', 'Regretfully') - S.close, 'boom', 0.25]],
      render(t, ctx) {
        const r0 = w('hearing06', 'Regretfully') - S.close, up = ramp(t, r0 - 0.8, r0 - 0.2), z = tween(t, 0, ctx.dur, 1.0, 1.16, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 430 }, backRoom(t, { door: 1700, clock: 260 }) + dim(0.22) +
          at({ x: 960, y: 1560, s: 3.1 }, person(jensen, { legs: false, shadow: false, ...idle(t, 5), mood: 'sad', brow: -7, lookY: lerp(0.8, 0.05, up), blink: t < r0 - 0.9 ? 0.35 : blink(t, 5), talk: mouth(ctx, 'hearing06'), armL: 'down', armR: 'down' }))) +
          at({ x: 1700, y: 180 }, P.flashBurst(P.flashAt(t, [r0 + 1.4]) * 0.8, 110)) +
          lineSub(ctx, ['hearing06'], SUB);
      } },
    // 9. The senators lean forward.
    { id: 'hearingLean', from: S.lean,
      render(t, ctx) {
        const k = ramp(t, 0, 0.6, ease.out), z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        const cfgs = [senator, senX(7), senator2], xs = [470, 960, 1450];
        let s = bg(P.WOOD.wall) + P.woodWall(W, 820, { pw: 280 }) + rect(260, 58, 1400, 700, { fill: '#2c4a78', sw: 6 });
        for (let i = 1; i < 14; i++) s += path(`M${260 + i * 100},70 q${i % 2 ? 12 : -12},330 0,680`, { stroke: 'rgba(0,0,0,0.22)', sw: 6 });
        s += at({ x: 130, y: 820 }, P.usFlag({ t, pole: 700, w: 200, h: 130, seed: 1 }));
        cfgs.forEach((cfg, i) => { const lk = k * (i === 1 ? 1.12 : 1.08); s += at({ x: xs[i], y: 900 + 26 * k, s: 1.32 * lk }, person(cfg, { legs: false, shadow: false, ...idle(t, i + 9), mood: i === 1 ? 'surprised' : 'worried', wide: k > 0.5, lookX: (1 - i) * 0.25, face: (1 - i) * 0.12, armL: [-62, -96], armR: [62, -96], lean: (i - 1) * -2 * k })); });
        s += at({ x: 960, y: 770 }, P.dais(2100, 300));
        xs.forEach((x, i) => { s += at({ x: x - 150, y: 760, s: 0.9 }, P.gooseMic({ len: 130, bend: 22 })) + at({ x: x + 170, y: 764, s: 0.8 }, P.deskPlate({ w: 200 })); });
        return zoomAt({ zoom: z, fx: 960, fy: 450 }, s) + lineSub(ctx, ['hearing06'], SUB);
      } },
    // 10. Wide: the room reacts. Flashes from the photographers, reporters typing in the press row.
    { id: 'hearingReact', from: S.react, sfx: [[0.1, 'tick', 0.4], [0.3, 'type', 0.5], [0.5, 'tick', 0.4], [0.9, 'tick', 0.35], [1.5, 'type', 0.4]],
      render(t, ctx) {
        const fl = [0.1, 0.5, 0.9, 1.4, 1.9], z = tween(t, 0, ctx.dur, 1.0, 1.04, ease.linear);
        const sen = SEN.map((_, i) => ({ face: i % 2 ? 0.4 : -0.4, mood: i === 1 || i === 4 ? 'determined' : 'surprised' }));
        let press = '';
        [[260, -1], [610, 1], [1320, -1], [1670, 1]].forEach(([x, d], i) => {
          const ty = Math.abs(Math.sin(t * 22 + i)) * 10;
          press += at({ x: x + 110 * d, y: 900 }, rect(-100, -150, 200, 130, { fill: '#3a3942', sw: 6, r: 8 }) + rect(-86, -138, 172, 106, { fill: '#cfe3ef', sw: 3 }) + line(-70, -116, 40, -116, { sw: 5, stroke: C.grey3 }) + line(-70, -94, 60, -94, { sw: 5, stroke: C.grey3 }) + line(-70, -72, (t * 60 % 120) - 60, -72, { sw: 5, stroke: C.grey4 }));
          press += at({ x, y: 1210, s: 0.95 }, P.personBack(PRESS[(i + 1) % 5], { legs: false, shadow: false, ...idle(t, i + 20), armL: [-60 + d * 40, -190 - ty], armR: [60 + d * 40, -190 - (10 - ty)] }));
        });
        return zoomAt({ zoom: z, fx: 960, fy: 560 }, daisRoom(t, { sen }) + photogsFront(t, fl, [440, 700, 1240, 1500]) + witnessFromBack(t, { pose: { tilt: -4 } })) +
          rect(-10, 960, W + 20, 140, { fill: P.WOOD.dais, sw: 6 }) + press;
      } },
    // 11. The report page: the header changes, the Singapore row is ringed, then rubbed out.
    { id: 'hearingReport', from: S.report, sfx: [[w('hearing07', 'changed') - S.report, 'scribble', 0.6], [w('hearing07', 'Singapore') - S.report, 'scribble', 0.5], [w('hearing07', 'disappeared') - S.report - 0.1, 'scribble', 0.7]],
      render(t, ctx) {
        const a = (x) => x - S.report;
        const strike = ramp(t, a(w('hearing07', 'changed')), a(w('hearing07', 'changed')) + 0.35, ease.linear), fix = ramp(t, a(w('hearing07', 'how')), a(w('hearing07', 'sales')) + 0.2, ease.linear);
        const ring = ramp(t, a(w('hearing07', 'Singapore')), a(w('hearing07', 'billion')), ease.inOut), er = ramp(t, a(w('hearing07', 'disappeared')) - 0.15, a(w('hearing07', 'reports', 1)) + 0.3, ease.linear);
        const zin = ramp(t, a(w('hearing07', 'Singapore')) - 0.6, a(w('hearing07', 'Singapore')) + 0.4), z = lerp(1.0, 1.32, zin) + t * 0.006;
        const fy = lerp(540, 490, zin);
        const px = 960, py = 560, s = 0.9, L = (lx, ly) => [px + lx * s, py + ly * s];
        let tool = '';
        if (strike > 0 && fix < 1) { const p = fix > 0 ? L(-110 + 330 * fix, -396 + Math.sin(t * 30) * 8) : L(-140 + 500 * strike, -346); tool = at({ x: p[0], y: p[1] }, P.pencil()); }
        else if (ring > 0 && ring < 1) { const an = Math.PI * 1.05 + ring * Math.PI * 2; const p = L(Math.cos(an) * 410, -86 + Math.sin(an) * 60); tool = at({ x: p[0], y: p[1] }, P.pencil()); }
        else if (er > 0 && er < 1) { const p = L(-380 + 760 * er + Math.sin(t * 34) * 24, -40); tool = at({ x: p[0], y: p[1] }, P.eraser()); }
        return zoomAt({ zoom: z, fx: 960, fy }, deskTop(2) + at({ x: 230, y: 860 }, circle(0, 0, 90, { fill: '#fbf8f0', sw: 7 }) + circle(0, 0, 66, { fill: '#5c3a26', sw: 4 })) +
          at({ x: 1690, y: 300, r: 8 }, rect(-120, -160, 240, 320, { fill: '#3a3942', r: 14 }) + rect(-96, -136, 192, 70, { fill: '#b9d9a0', sw: 4 }) + Array.from({ length: 12 }, (_, i) => rect(-90 + (i % 3) * 66, -40 + Math.floor(i / 3) * 46, 50, 34, { fill: '#e3ded2', sw: 3, r: 6 })).join('')) +
          at({ x: px, y: py, s }, P.reportPage({ strike, fix, ring, erase: er })) + tool);
      } },
    // 12. A senator holds the old page and the new page side by side.
    { id: 'hearingPages', from: S.pages,
      render(t, ctx) {
        const k = ramp(t, 0, 0.35, ease.out), z = tween(t, 0, ctx.dur, 1.0, 1.04, ease.linear);
        const tk = ctx.T < n.end('hearing07') ? talk(t, 1) * 0.6 : 0;
        let s = bg(P.WOOD.wall) + P.woodWall(W, 900, { pw: 300 }) + rect(560, 58, 800, 760, { fill: '#2c4a78', sw: 6 });
        for (let i = 1; i < 8; i++) s += path(`M${560 + i * 100},70 q${i % 2 ? 12 : -12},340 0,740`, { stroke: 'rgba(0,0,0,0.22)', sw: 6 });
        s += at({ x: 960, y: 1180, s: 1.7 }, execChair({ color: '#4a2a2a' }));
        s += at({ x: 960, y: 1180, s: 1.7 }, person(senator, { legs: false, shadow: false, ...idle(t, 3), mood: 'determined', talk: tk, lookY: -0.1, armL: [-170, -330 - 10 * k], armR: [170, -330 - 10 * k] }));
        s += at({ x: lerp(760, 560, k), y: 610, s: 0.44, r: -4 }, P.reportPage({ ring: 1 })) + at({ x: lerp(1160, 1360, k), y: 610, s: 0.44, r: 4 }, P.reportPage({ strike: 1, fix: 1, erase: 1 }));
        s += at({ x: 960, y: 930 }, P.dais(2200, 200)) + at({ x: 700, y: 920, s: 1.1 }, P.gooseMic({ len: 150, bend: 24 }));
        return zoomAt({ zoom: z, fx: 960, fy: 520 }, s);
      } },
    // 13. Singapore's prime minister (generic official) at a lectern with red-and-white flags; the strait map behind him.
    { id: 'hearingWong', from: S.wong,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), tk = talk(t, 4) * 0.55 * (ctx.T > n.word('hearing08', 'had') ? 1 : 0);
        let s = bg('#dfe3e6') + rect(-10, 40, W + 20, 40, { fill: '#c9ccd2', stroke: 'none' });
        for (let i = 0; i < 8; i++) s += line(i * 280 + 60, 80, i * 280 + 60, 860, { stroke: 'rgba(0,0,0,0.07)', sw: 8 });
        s += at({ x: 1450, y: 420 }, rect(-330, -210, 660, 420, { fill: '#e9e4d8', sw: 8, r: 10 }) + at({ s: 0.4 }, P.straitMap({ t, labels: false })));
        s += at({ x: 430, y: 940 }, P.sgFlag({ t, pole: 700, w: 230, h: 150 })) + at({ x: 690, y: 940 }, P.sgFlag({ t, pole: 700, w: 230, h: 150, seed: 3 }));
        s += rect(-10, 860, W + 20, 240, { fill: '#7d8794', stroke: 'none' }) + line(-10, 860, W + 10, 860, { sw: 6 });
        s += at({ x: 980, y: 950, s: 1.3 }, person(pmCfg, { legs: false, shadow: false, ...idle(t, 6), mood: 'determined', talk: tk, face: -0.1, armL: 'table', armR: 'table' }));
        s += at({ x: 980, y: 1010, s: 0.88 }, P.lectern({ w: 320, h: 380, color: '#5a3a26', mics: 2 }));
        [[200, 1240], [620, 1260], [1360, 1250], [1760, 1240]].forEach(([x, y], i) => { s += at({ x, y, s: 0.85 }, P.personBack(PRESS[i], { legs: false, shadow: false, ...idle(t, i + 30), armR: i % 2 ? [70, -430] : 'down', holdR: i % 2 ? rect(-26, -50, 52, 90, { fill: '#2a2932', sw: 5, r: 8 }) + rect(-18, -40, 36, 64, { fill: '#9fd3ee', stroke: 'none' }) : '' })); });
        return zoomAt({ zoom: z, fx: 980, fy: 500 }, s);
      } },
    // 14. Closer on the map: the paperwork flies to Singapore, the crates swing past it into Malaysia.
    { id: 'hearingStrait', from: S.map, sfx: [[w('hearing08', 'chips') - S.map, 'swish', 0.5], [w('hearing08', 'bought') - S.map, 'whoosh', 0.6]],
      render(t, ctx) {
        const a = (x) => x - S.map, k = ramp(t, a(w('hearing08', 'bought')) - 0.2, a(w('hearing08', 'Singapore')) + 0.6, ease.inOut), inv = ramp(t, a(w('hearing08', 'chips')) - 0.1, a(w('hearing08', 'chips')) + 0.8, ease.out);
        const z = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        return zoomAt({ zoom: z, fx: 1060, fy: 470 }, bg('#dfe3e6') + rect(-10, 900, W + 20, 200, { fill: '#7d8794', stroke: 'none' }) + at({ x: 1080, y: 470 }, rect(-800, -440, 1600, 880, { fill: '#e9e4d8', sw: 8, r: 14 }) + at({ s: 0.98 }, P.straitMap({ t, k, inv })))) +
          at({ x: 170, y: 1260, s: 1.75 }, person(pmCfg, { legs: false, shadow: false, ...idle(t, 6), mood: 'determined', face: 0.6, lookX: 0.8, armR: [180 + ramp(t, 0.2, 0.6) * 40, -330], armL: 'down' }));
      } },
    // 15. Jensen, head down: he takes full responsibility.
    { id: 'hearingSorry', from: S.sorry, sfx: [[w('hearing09', 'responsibility') - S.sorry, 'tick', 0.3]],
      render(t, ctx) {
        const a = (x) => x - S.sorry, dn = ramp(t, 0.1, a(w('hearing09', 'responsibility')) + 0.3), z = tween(t, 0, ctx.dur, 1.02, 1.1, ease.linear);
        return zoomAt({ zoom: z, fx: 760, fy: 520 }, backRoom(t, { look: -0.2, door: 1400, clock: 200 }) +
          jensenAtTable(t, 760, 1290, 2.1, { mood: 'sad', tilt: -3 - dn * 5, lookY: 0.4 + dn * 0.6, blink: 0.3 + dn * 0.3, lookX: -0.2, armL: [-80, -160], armR: [80, -160] }, { tableY: 980, tw: 900, micX: 170, micBend: -18 })) +
          at({ x: 1640, y: 220 }, P.flashBurst(P.flashAt(t, [a(w('hearing09', 'responsibility')) + 0.1]) * 0.7, 100));
      } },
    // 16. Over a senator's shoulder: Jensen says he still does not believe Megaspeed diverted anything (head shake).
    { id: 'hearingStill', from: S.still,
      render(t, ctx) {
        const a = (x) => x - S.still, sh = ctx.T > n.word('hearing09', 'not') && ctx.T < n.wordEnd('hearing09', 'anything') ? Math.sin((t - a(n.word('hearing09', 'not'))) * 7) * 0.35 : 0;
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        return zoomAt({ zoom: z, fx: 800, fy: 520 }, backRoom(t, { look: 0.15, door: 300, clock: 1500 }) +
          jensenAtTable(t, 780, 1000, 1.2, { mood: 'determined', face: sh, talk: talk(t, 1) * 0.35, lookX: 0.3, armL: 'table', armR: [130, -230] }, { tableY: 880, tw: 700, micX: -130, plate: true })) +
          at({ x: 960, y: 1020 }, P.dais(2400, 120)) +
          at({ x: 1560, y: 1560, s: 2.6 }, P.personBack(senator2, { legs: false, shadow: false, ...idle(t, 12), tilt: 3 }));
      } },
    // 17. Jensen's real line about Megaspeed-affiliated companies; a senator in the foreground turns to listen.
    { id: 'hearingRealTime', from: S.realtime,
      render(t, ctx) {
        const a = (x) => x - S.realtime, g = ramp(t, a(w('hearing10', 'Megaspeed')) - 0.2, a(w('hearing10', 'Megaspeed')) + 0.3, ease.out), z = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        return zoomAt({ zoom: z, fx: 1000, fy: 440 }, backRoom(t, { door: 1650, clock: 350 }) + dim(0.12) +
          jensenAtTable(t, 1000, 1400, 2.5, { mood: 'worried', brow: -4, talk: mouth(ctx, 'hearing10'), lookX: -0.15, armL: 'table', armR: [lerp(104, 170, g), lerp(-196, -300, g)] }, { tableY: 1010, tw: 900, micX: -170 })) +
          lineSub(ctx, ['hearing10'], SUB);
      } },
    // 18. Washington acts: a clerk pins company cards to the ENTITY LIST board; Megaspeed's card goes on top.
    { id: 'hearingEntity', from: S.entity, sfx: [[0.5, 'pop', 0.4], [0.9, 'pop', 0.4], [1.3, 'pop', 0.4], [1.7, 'pop', 0.4], [2.1, 'pop', 0.4], [2.5, 'pop', 0.4], [w('hearing11', 'Megaspeed') - S.entity, 'thud', 0.8]],
      render(t, ctx) {
        const a = (x) => x - S.entity, mg = a(w('hearing11', 'Megaspeed')) - 0.15, z = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const spots = [[-300, -150], [0, -170], [300, -150], [-320, 80], [320, 90], [-10, 130]];
        const bx = 1080, by = 470;
        let cards = '';
        spots.forEach(([x, y], i) => { const k = pop(t, 0.5 + i * 0.4, 0.3); if (k > 0) cards += at({ x: bx + x, y: by + y, s: k, r: (rnd(i) - 0.5) * 10 }, P.companyCard({ pin: [C.red, C.blue, C.green, C.yellow, C.purple, C.orange][i] })); });
        const mk = pop(t, mg, 0.35);
        if (mk > 0) cards += at({ x: bx - 10, y: by - 40 + shake(t, mg + 0.1, 6, 0.4), s: 1.35 * mk, r: -3 }, P.companyCard({ name: 'MEGASPEED', size: 42, color: '#fff3c4', w: 260, h: 160 }));
        // clerk reaches to whichever card is being pinned
        const cur = t < mg - 0.3 ? spots[Math.min(5, Math.max(0, Math.floor((t - 0.4) / 0.4)))] : [-10, -40];
        const hx = (bx + cur[0] - 1700) / 1.25, hy = (by + cur[1] + 60 - 1040) / 1.25;
        let s = office(t, { floorY: 1000 }) + at({ x: 330, y: 700 }, P.archWindow({ w: 340, h: 600, view: at({ y: 200 }, P.monumentView()) })) +
          at({ x: 150, y: 1000, s: 0.9 }, plant({ h: 380 })) +
          at({ x: bx, y: by }, P.corkboard({ w: 940, h: 640 })) + cards +
          at({ x: 1700, y: 1040, s: 1.25 }, person(clerkCfg, { ...idle(t, 14), face: -0.55, lookX: -0.8, mood: 'determined', armL: [clamp(hx, -330, -60), clamp(hy, -470, -180)], armR: 'down' }));
        return zoomAt({ zoom: z, fx: 1080, fy: 460 }, s);
      } },
    // 19. A new fence with five gates; each gate gets a red licence tag.
    { id: 'hearingFence', from: S.fence, sfx: [[0.2, 'whoosh', 0.4], [w('hearing11', 'Singapore') - S.fence, 'stamp', 0.7], [w('hearing11', 'Malaysia') - S.fence, 'stamp', 0.7], [w('hearing11', 'three') - S.fence, 'stamp', 0.6], [w('hearing11', 'other') - S.fence, 'stamp', 0.6], [w('hearing11', 'countries') - S.fence, 'stamp', 0.6]],
      render(t, ctx) {
        const a = (x) => x - S.fence, k = ramp(t, 0.1, a(w('hearing11', 'chips')) + 0.2, ease.inOut);
        const times = [w('hearing11', 'Singapore'), w('hearing11', 'Malaysia'), w('hearing11', 'three'), w('hearing11', 'other'), w('hearing11', 'countries')].map(a);
        const stamps = times.map(x => pop(t, x, 0.3)), opens = times.map(x => 1 - ramp(t, x - 0.5, x - 0.1, ease.out));
        const z = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        return zoomAt({ zoom: z, fx: 960, fy: 560 }, gateMap(t, k, stamps, opens.map(o => o * clamp(k * 1.5))));
      } },
    // 20. A filing date crossed out on the wall calendar; LATE pencilled in.
    { id: 'hearingLate', from: S.late, sfx: [[w('hearing12', 'delayed') - S.late, 'scribble', 0.6], [w('hearing12', 'filing') - S.late, 'scribble', 0.6]],
      render(t, ctx) {
        const a = (x) => x - S.late, cross = ramp(t, a(w('hearing12', 'delayed')), a(w('hearing12', 'delayed')) + 0.45, ease.linear), late = ramp(t, a(w('hearing12', 'filing')) - 0.1, a(w('hearing12', 'filing')) + 0.6, ease.linear);
        const z = tween(t, 0, ctx.dur, 1.0, 1.12, ease.inOut);
        const cw = 580 / 7, ch = 490 / 5, cx = 960 - 310 + 20 + 3 * cw + cw / 2, cy = 470 - 320 + 130 + ch / 2;
        const pen = late > 0 && late < 1 ? at({ x: cx - cw * 0.45 + 200 * late, y: cy + ch * 1.05 - 30 + Math.sin(t * 30) * 8 }, P.pencil()) : cross > 0 && cross < 1 ? at({ x: cx - cw * 0.5 + cw * (cross < 0.5 ? cross * 2 : 2 - cross * 2), y: cy - ch * 0.4 + ch * 0.85 * (cross < 0.5 ? cross * 2 : cross * 2 - 1) }, P.pencil()) : '';
        return zoomAt({ zoom: z, fx: cx + 60, fy: cy }, office(t, { wall: '#e3dccb', floorY: 1000 }) + at({ x: 290, y: 260 }, wallClock(t * 3, { r: 90 })) +
          at({ x: 1600, y: 420 }, frame(300, 220, { fill: '#bfe3f2', art: path('M-120,60 L-40,-20 L20,30 L60,0 L120,60 Z', { fill: '#76b82a', sw: 4 }) })) +
          at({ x: 960, y: 470 }, P.monthCalendar({ day: 4, first: 2, cross, late })) +
          rect(-10, 880, W + 20, 220, { fill: '#b07a4e', sw: 7 }) + at({ x: 360, y: 900, s: 1.1 }, paperStack()) + at({ x: 1540, y: 890, s: 0.8 }, deskLamp({ on: 1 })) + pen);
      } },
    // 21. The accountant's desk: a magnifying glass over the controls ledger cracks.
    { id: 'hearingLedger', from: S.ledger, sfx: [[w('hearing12', 'weaknesses') - S.ledger, 'crunch', 0.8]],
      render(t, ctx) {
        const a = (x) => x - S.ledger, cr = ramp(t, a(w('hearing12', 'weaknesses')), a(w('hearing12', 'weaknesses')) + 0.3, ease.out), z = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        const mx = 700 + wob(t, 0.6, 2) * 30, my = 520 + wob(t, 0.5, 4) * 20 + shake(t, a(w('hearing12', 'weaknesses')), 8, 0.4);
        return zoomAt({ zoom: z, fx: 760, fy: 540 }, deskTop(5) + at({ x: 960, y: 560 }, P.ledgerBook()) + at({ x: 1720, y: 200 }, circle(0, 0, 90, { fill: '#fbf8f0', sw: 7 }) + circle(0, 0, 66, { fill: '#5c3a26', sw: 4 })) +
          at({ x: 1690, y: 860, r: -20 }, P.pencil()) + at({ x: 200, y: 900, r: -12 }, rect(-120, -150, 240, 300, { fill: '#3a3942', r: 14 }) + rect(-96, -126, 192, 70, { fill: '#b9d9a0', sw: 4 })) +
          at({ x: mx + 8, y: my + 14 }, circle(0, 0, 175, { fill: 'rgba(0,0,0,0.15)', stroke: 'none' })) + at({ x: mx, y: my }, P.magnifier({ crack: cr })));
      } },
    // 22. Justice Department briefing: the Attorney General (generic) shakes his head beside "NVIDIA: NOT A TARGET".
    { id: 'hearingDoj', from: S.doj, sfx: [[w('hearing12', 'not') - S.doj - 0.2, 'pop', 0.7]],
      render(t, ctx) {
        const a = (x) => x - S.doj, b = pop(t, a(w('hearing12', 'not')) - 0.2, 0.4), sh = t > a(w('hearing12', 'not')) - 0.1 && t < a(w('hearing12', 'crime')) + 0.5 ? Math.sin((t - a(w('hearing12', 'not'))) * 8) * 0.4 : 0;
        const z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = bg('#24305a');
        for (let i = 1; i < 14; i++) s += path(`M${i * 140},150 q${i % 2 ? 14 : -14},380 0,760`, { stroke: 'rgba(0,0,0,0.25)', sw: 8 });
        s += rect(-10, 40, W + 20, 120, { fill: '#5a311d', sw: 6 }) + text('DEPARTMENT OF JUSTICE', 960, 124, { size: 72, font: 'print', fill: '#e8c25a' });
        s += at({ x: 300, y: 900 }, P.usFlag({ t, pole: 700, w: 220, h: 145, side: -1 })) + at({ x: 1080, y: 900 }, P.usFlag({ t, pole: 700, w: 200, h: 135, seed: 5, side: -1 }));
        s += rect(-10, 880, W + 20, 220, { fill: '#7a6a5a', stroke: 'none' }) + line(-10, 880, W + 10, 880, { sw: 6 });
        s += at({ x: 730, y: 960, s: 1.3 }, person(lawyer, { legs: false, shadow: false, ...idle(t, 8), mood: 'determined', face: sh, mouth: 'flat', armL: 'table', armR: 'table' }));
        s += at({ x: 730, y: 1020, s: 0.88 }, P.lectern({ w: 320, h: 380, color: '#5a3a26', mics: 2 }));
        if (b > 0) s += at({ x: 1440, y: 990, s: 0.9 }, at({ y: -560, s: b }, at({ y: 560 }, P.easelBoard({ w: 600, h: 360, l1: 'NVIDIA:', l2: 'NOT A TARGET', size: 78 }))));
        [[180, 1260], [1240, 1250], [1720, 1270]].forEach(([x, y], i) => { s += at({ x, y, s: 0.85 }, P.personBack(PRESS[i + 1], { legs: false, shadow: false, ...idle(t, i + 40) })); });
        return zoomAt({ zoom: z, fx: 960, fy: 520 }, s);
      } },
    // 23. In a courthouse: the indictment drops onto the desk.
    { id: 'hearingIndict', from: S.indict, sfx: [[w('hearing13', 'charged') - S.indict, 'thud', 0.8]],
      render(t, ctx) {
        const a = (x) => x - S.indict, d = a(w('hearing13', 'charged')), k = ramp(t, d - 0.35, d, ease.in), z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        return zoomAt({ zoom: z, fx: 960, fy: 560 + shake(t, d, 6, 0.35) }, courtWall(t) +
          rect(-10, 640, W + 20, 460, { fill: '#7a4a2c', sw: 7 }) + flat(`M-10,640 H${W + 10} V680 H-10 Z`, 'rgba(255,255,255,0.1)') +
          at({ x: 1540, y: 800 }, P.gavel()) + at({ x: 360, y: 760, s: 0.9 }, paperStack()) +
          (k > 0 ? at({ x: 960, y: lerp(-500, 690, k), s: 0.72, r: lerp(-14, -3, k) }, P.indictment({})) : ''));
      } },
    // 24. The courtroom: the accused, a faceless silhouette seen from behind; an exhibit board shows servers bound for China.
    { id: 'hearingCourt', from: S.court, sfx: [[w('hearing13', 'servers') - S.court, 'swish', 0.5]],
      render(t, ctx) {
        const a = (x) => x - S.court, k = ramp(t, a(w('hearing13', 'servers')) - 0.1, a(w('hearing13', 'China')) + 0.3, ease.inOut), z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = bg(P.WOOD.wall) + P.woodWall(W, 760, { pw: 280 });
        s += at({ x: 960, y: 520 }, rect(-110, -330, 220, 300, { fill: '#2c2b35', r: 50, sw: 6 }) + rect(-80, -300, 160, 200, { fill: '#3a3942', r: 36, stroke: 'none' }) + rect(-360, -90, 720, 260, { fill: P.WOOD.dais, sw: 7 }) + rect(-380, -110, 760, 30, { fill: P.WOOD.dark, sw: 6 }) + rect(-300, -60, 600, 200, { fill: tone(P.WOOD.dais, 0.08), sw: 4, stroke: P.WOOD.dark }) + at({ x: 200, y: -110, s: 0.7 }, P.gavel()));
        s += at({ x: 640, y: 760 }, P.usFlag({ t, pole: 600, w: 200, h: 130, side: -1 }));
        s += rect(-10, 760, W + 20, 340, { fill: P.CARPET, stroke: 'none' }) + line(-10, 760, W + 10, 760, { sw: 6 });
        s += at({ x: 1400, y: 1000, s: 0.95 }, P.exhibitBoard({ k }));
        s += at({ x: 640, y: 940, s: 1.1 }, P.witnessTable(700, 200, { cloth: P.WOOD.dais, top: P.WOOD.daisTop }));
        s += at({ x: 600, y: 1360, s: 2.1 }, P.personBack(silCfg, { legs: false, shadow: false, ...idle(t, 16), tilt: 2 }));
        return zoomAt({ zoom: z, fx: 1100, fy: 520 }, s);
      } },
    // 25. The indictment close up: ALLEGATIONS.
    { id: 'hearingAllege', from: S.allege, sfx: [[w('hearing13', 'allegations') - S.allege, 'stamp', 0.9]],
      render(t, ctx) {
        const a = (x) => x - S.allege, st = pop(t, a(w('hearing13', 'allegations')), 0.3), z = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        return zoomAt({ zoom: z, fx: 960, fy: 540 + shake(t, a(w('hearing13', 'allegations')), 5, 0.3) }, deskTop(7) + at({ x: 1600, y: 820 }, P.gavel()) +
          at({ x: 960, y: 540, s: 1.08, r: -2 }, P.indictment({ stamp: st })));
      } },
    // 26. A separate card: MEGASPEED: NOT CHARGED. Hold until the next chapter.
    { id: 'hearingNotCharged', from: S.cleared, sfx: [[0.3, 'pop', 0.7]],
      render(t, ctx) {
        const k = pop(t, 0.3, 0.4), z = tween(t, 0, ctx.dur, 1.0, 1.08, ease.inOut);
        return zoomAt({ zoom: z, fx: 1150, fy: 640 }, courtWall(t) + rect(-10, 640, W + 20, 460, { fill: '#7a4a2c', sw: 7 }) + flat(`M-10,640 H${W + 10} V680 H-10 Z`, 'rgba(255,255,255,0.1)') +
          at({ x: 420, y: 820, s: 0.6, r: -8 }, P.indictment({ stamp: 1 })) + at({ x: 1680, y: 860 }, P.gavel()) +
          at({ x: 1150, y: 960, s: 0.95 }, at({ s: k }, P.signCard({ l1: 'MEGASPEED:', l2: 'NOT CHARGED', size: 92 }))));
      } },
  ];
}

// Courthouse wall behind a desk: panels, an arched window onto columns, a bookcase of law books.
function courtWall(t) {
  const columns = rect(-300, -400, 600, 800, { fill: '#cfe6f2', stroke: 'none' }) + [-120, 0, 120].map(x => rect(x - 24, -160, 48, 400, { fill: '#f2efe6', sw: 5 })).join('') + rect(-200, -190, 400, 40, { fill: '#f2efe6', sw: 5 });
  return bg(P.WOOD.wall) + P.woodWall(W, 700, { pw: 300 }) + at({ x: 1360, y: 610 }, P.archWindow({ w: 320, h: 500, view: columns })) +
    at({ x: 160, y: 640 }, P.bookcase(380, 560)) + at({ x: 1700, y: 640 }, P.usFlag({ t, pole: 600, w: 180, h: 120, side: -1 }));
}
