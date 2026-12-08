// Chapter "spy" (lines spy01-spy13): the newspaper reports, the people paid to know who could not agree,
// the official statements, and the question that hangs. Horizontal frame: W = 1920, H = 1080.
// Legal care (SOURCES.md section 5): the former Megaspeed executive is never drawn, named or shown as a spy.
// She is only a closed door with a blank plate, a blank grey card with a "?", or an empty chair.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp, shake, zoomAt, clipRect, keys } from '../../../engine/core.js';
import { person, idle, blink } from '../../../engine/character.js';
import { lineSub, mouth } from '../../../engine/longform.js';
import { room, mug } from '../../../engine/props/basics.js';
import { bigWindow, execDesk, execChair, deskLamp, plant, workDesk, officeChair, skyline, wallClock } from '../../../engine/props/office.js';
import { capitol, DARK } from '../props/common.js';
import { jensen, agentA, agentB, lawyer, official, extra } from '../cast.js';
import { tableTop, bigNewspaper, newsBack, officeDoor, qCard, folder, stampMark, mapBoard, filingCabinet, bookshelf, lectern, clothFlag, tvCamera, studioLight, sgSkyline, chartLine, chartTip, chartGrid, glassTower, coneLamp, wallSign, zoneClock, jensenOffice } from '../props/spy.js';

// seated / standing figure helpers
const fig = (cfg, x, y, s, pose) => at({ x, y, s }, person(cfg, pose));
const officer = { skin: C.skin2, hair: 'cap', hairColor: '#232a44', outfit: { type: 'shirt', color: '#3d5a80', badge: true } };
const spokes = { skin: C.skin1, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#2a2932', tie: '#8a3a34', shirt: '#fbf8f0' } };
const host = { ...extra(3), outfit: { type: 'suit', color: '#7a2a3a', shirt: '#fbf8f0', tie: '#2c4a78' } };

// a grey reporter's head and shoulders seen from behind (foreground of press rooms). Origin = bottom centre.
const reporterBack = (cfg, s) => person(cfg, { view: 'back', legs: false, shadow: false, armL: 'down', armR: 'down' });

export default function (n) {
  const S = (id) => n.start(id), E = (id) => n.end(id), Wd = (id, w, k) => n.word(id, w, k);
  const T = {
    paper: S('spy01') - 0.3, door: Wd('spy01', 'former') - 0.15, jensen: S('spy02') - 0.2, card: S('spy03') - 0.2,
    desks: Wd('spy03', 'And') - 0.12, two: S('spy04') - 0.25, b: S('spy05') - 0.2, a: S('spy06') - 0.2, disputed: S('spy07') - 0.2,
    sg: S('spy08') + 0.1, sgFile: Wd('spy08', 'charge') - 0.12, china: S('spy09') - 0.2, ag: Wd('spy09', 'And') - 0.1, agClose: S('spy10') - 0.2,
    tv: S('spy11') - 0.2, q: Wd('spy11', 'His') - 0.15, nobody: S('spy13') - 0.2, damage: Wd('spy13', 'But') - 0.12,
  };
  const L = (abs, from) => abs - from;   // absolute narration time -> local shot time

  // ---- shared sets ----
  const analystRoom = (t, { mapX = 960, mapY = 300, clocks = true } = {}) =>
    room({ wall: '#c3c8c0', floor: '#5f646c', floorY: 860 }) +
    at({ x: mapX, y: mapY }, mapBoard(640, 340)) +
    (clocks ? [['DC', 10, 330], ['LONDON', 3, 150], ['SINGAPORE', 11, 1590], ['BEIJING', 11, 1770]].map(([lb, h, x], i) => at({ x, y: 220, s: 0.9 }, zoneClock(h, (t * 0.5 + i * 13) % 60, { label: '' }))).join('') : '') +
    at({ x: 130, y: 860 }, filingCabinet({ h: 430 })) + at({ x: 1800, y: 860 }, filingCabinet({ h: 430 }));

  const sharedTable = (y = 760, depth = 120, w = 1500) =>
    path(`M${W / 2 - w / 2 + 60},${y - depth} L${W / 2 + w / 2 - 60},${y - depth} L${W / 2 + w / 2},${y} L${W / 2 - w / 2},${y} Z`, { fill: '#8a6a4e' }) +
    rect(W / 2 - w / 2 - 10, y, w + 20, 34, { fill: '#7a5a40', r: 4 }) + rect(W / 2 - w / 2 + 10, y + 34, w - 20, 400, { fill: '#5e4430' });

  return [
    // ------------------------------------------------------------------ spy01: the newspaper flips over
    { id: 'spyPaper', from: T.paper, sfx: [[0.15, 'swish', 0.7], [L(Wd('spy01', 'officials'), T.paper), 'thud', 0.5], [L(Wd('spy01', 'suspected'), T.paper), 'thud', 0.5]],
      render(t, ctx) {
        const k = ramp(t, 0.15, 0.7, ease.inOut), front = k >= 0.5, sx = front ? 2 * k - 1 : 1 - 2 * k, lift = 1 + 0.06 * Math.sin(Math.PI * k);
        const p2 = ramp(t, L(Wd('spy01', 'officials'), T.paper) - 0.25, L(Wd('spy01', 'officials'), T.paper), ease.out);
        const p3 = ramp(t, L(Wd('spy01', 'suspected'), T.paper) - 0.25, L(Wd('spy01', 'suspected'), T.paper), ease.out);
        const z = tween(t, 0.7, ctx.dur, 1, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 430 },
          tableTop(W, H, { seed: 4 }) +
          at({ x: 1720, y: 170 }, circle(0, 0, 96, { fill: '#fbf8f0' }) + circle(0, 0, 74, { fill: '#5c3a26', sw: 5 }) + ellipse(-20, -22, 22, 10, { fill: 'rgba(255,255,255,0.25)', stroke: 'none' }) + path('M94,-10 C150,-10 150,30 94,30', { sw: 12 })) +
          at({ x: 180, y: 930, r: -24 }, rect(-150, -10, 300, 20, { fill: C.yellow, r: 8 }) + path('M150,-10 L190,0 L150,10 Z', { fill: '#e9cf8f' })) +
          at({ x: lerp(-700, 330, p2), y: lerp(120, 250, p2), r: lerp(-40, -16, p2), s: 0.95, op: p2 > 0 ? 1 : 0 }, bigNewspaper({ head: ['MEGASPEED UNDER', 'SCRUTINY'], name: 'MORNING HERALD' })) +
          at({ x: lerp(2600, 1590, p3), y: lerp(1000, 820, p3), r: lerp(40, 12, p3), s: 0.95, op: p3 > 0 ? 1 : 0 }, bigNewspaper({ head: ['WHO KNEW', 'WHAT?'], name: 'THE EVENING POST' })) +
          at({ x: 960, y: 520, s: 1.12 * lift, r: -2 }, at({ sx: Math.max(0.02, sx) }, front ? bigNewspaper({ head: ['OFFICIALS SUSPECT TIES TO', 'CHINESE INTELLIGENCE'] }) : newsBack())));
      } },

    // ------------------------------------------------------------------ "a former Megaspeed executive": a closed door, a blank plate
    { id: 'spyDoor', from: T.door, sfx: [[0.3, 'swish', 0.5], [L(Wd('spy01', 'ties'), T.door), 'tick', 0.7]],
      render(t, ctx) {
        const off = L(Wd('spy01', 'ties'), T.door), lit = 1 - ramp(t, off, off + 0.15), slide = ramp(t, 0.25, 0.75, ease.out);
        const z = tween(t, 0, ctx.dur, 1, 1.09, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 470 },
          room({ wall: '#cdd3cc', floor: '#8d8f86', floorY: 880 }) +
          // ceiling light strip and its glow
          rect(560, -20, 800, 40, { fill: '#e9edf0', r: 10 }) + flat(`M560,20 L1360,20 L1500,420 L420,420 Z`, '#fff8d8', 0.18) +
          at({ x: 420, y: 250 }, wallSign('MEGASPEED', { w: 380, h: 96, fill: '#34446a', size: 52 })) +
          at({ x: 420, y: 560 }, rect(-150, -150, 300, 200, { fill: C.woodDark, r: 6 }) + rect(-132, -132, 264, 164, { fill: '#e8e2d2', sw: 5 }) + path('M-100,10 L-60,-60 L-20,-10 L20,-80 L60,-30 L100,-70', { sw: 6, stroke: C.blue })) +
          at({ x: 960, y: 880 }, officeDoor({ lit, plate: '' })) +
          // light spilling under the door while someone was in
          flat('M820,880 L1100,880 L1180,940 L740,940 Z', '#fff2b0', 0.35 * lit) +
          at({ x: 1450, y: 880, s: 1.05 }, plant({ h: 420, sway: wob(t, 0.5, 1) })) +
          at({ x: 1700, y: 880 }, rect(-60, -330, 120, 330, { fill: '#e3e7ea', r: 10 }) + rect(-50, -460, 100, 140, { fill: '#bfe3f2', r: 30, op: 0.9 }) + rect(-30, -230, 60, 30, { fill: '#5b5a60', r: 4 })) +
          at({ x: lerp(-300, 860, slide), y: 920, r: lerp(-30, -6, slide) }, at({ sy: 0.34 }, bigNewspaper({ head: ['OFFICIALS SUSPECT', 'TIES'], w: 900 }))));
      } },

    // ------------------------------------------------------------------ spy02: Jensen alone at his desk, a statement in front of him
    { id: 'spyJensen', from: T.jensen, sfx: [[L(Wd('spy02', 'admitted'), T.jensen), 'scribble', 0.6]],
      render(t, ctx) {
        const sign = L(Wd('spy02', 'admitted'), T.jensen), sp = ramp(t, sign, sign + 0.7, ease.linear);
        const z = tween(t, 0, ctx.dur, 1, 1.1, ease.inOut);
        const armR = sp > 0 ? [lerp(100, 40, ramp(t, sign - 0.3, sign)), -150] : [104, -150];
        return zoomAt({ zoom: z, fx: 960, fy: 560 },
          jensenOffice(t) +
          at({ x: 960, y: 1090, s: 1.95 }, execChair({ top: 360 })) +
          fig(jensen, 960, 1090, 1.95, { ...idle(t, 2), legs: false, mood: 'sad', lookY: 0.9, lookX: 0, face: 0.05, armL: [-104, -150], armR, tilt: -2 }) +
          at({ x: 960, y: 860 }, execDesk(1150, 300, { depth: 150 })) +
          at({ x: 1360, y: 800 }, deskLamp({ on: 1 })) + at({ x: 600, y: 810, s: 0.7 }, mug({ color: '#2a2932' })) +
          // the statement, lying on the desk
          at({ x: 960, y: 786, sy: 0.5 }, rect(-170, -110, 340, 220, { fill: '#fffdf6', sw: 5 }) + text('STATEMENT', 0, -54, { size: 54, font: 'print', weight: 700 }) +
            [0, 1, 2].map(i => line(-130, -6 + i * 30, 130 - (i === 2 ? 80 : 0), -6 + i * 30, { sw: 5, stroke: C.grey3 })).join('') +
            (sp > 0 ? `<path d="M10,88 q16,-26 28,0 t28,0 q10,-20 24,-4 t30,-6" fill="none" stroke="#2a3a8a" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100 * (1 - sp)).toFixed(1)}"/>` : '')));
      } },

    // ------------------------------------------------------------------ spy03a: a blank card; NOT CHARGED
    { id: 'spyCard', from: T.card, sfx: [[L(Wd('spy03', 'charged'), T.card), 'stamp', 0.9]],
      render(t, ctx) {
        const hit = L(Wd('spy03', 'charged'), T.card), k = ramp(t, hit - 0.16, hit, ease.in), sh = shake(t, hit, 10, 0.4);
        const z = tween(t, 0, ctx.dur, 1.0, 1.08, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 520 },
          bg('#2f2e38') + rect(-10, 900, W + 20, 200, { fill: '#24232b', stroke: 'none' }) + line(-10, 900, W + 10, 900) +
          at({ x: 960 + sh, y: 500 }, rect(-520, -380, 1040, 700, { fill: C.woodDark, r: 10 }) + rect(-490, -350, 980, 640, { fill: '#c99f6c', sw: 5 }) +
            // other pinned notes on the board (blank, no faces, no strings)
            at({ x: -330, y: -170, r: -6 }, rect(-90, -60, 180, 120, { fill: '#fbf8f0', sw: 4 }) + line(-60, -20, 60, -20, { sw: 4, op: 0.4 }) + line(-60, 10, 40, 10, { sw: 4, op: 0.4 }) + circle(0, -50, 9, { fill: C.blue, sw: 3 })) +
            at({ x: 340, y: 150, r: 5 }, rect(-100, -70, 200, 140, { fill: '#f6e7a0', sw: 4 }) + line(-70, -20, 70, -20, { sw: 4, op: 0.4 }) + line(-70, 14, 30, 14, { sw: 4, op: 0.4 }) + circle(0, -60, 9, { fill: C.green, sw: 3 })) +
            at({ x: 350, y: -170, r: 4 }, rect(-90, -80, 180, 160, { fill: '#c9c4b6', sw: 4 }) + rect(-40, -50, 50, 120, { fill: '#8d8a86', sw: 3 }) + rect(14, -20, 40, 90, { fill: '#a19d96', sw: 3 }) + circle(0, -70, 9, { fill: C.red, sw: 3 })) +
            at({ x: 0, y: -10 }, qCard({ w: 320, h: 430 })) +
            (t >= hit - 0.16 ? at({ x: 0, y: 40, s: lerp(1.8, 1, k), op: k }, stampMark('NOT CHARGED', { size: 84, rot: -9 })) : '')) +
          coneLampFrame(t));
      } },

    // ------------------------------------------------------------------ spy03b: "the people paid to know... could not agree"
    { id: 'spyDesks', from: T.desks, sfx: [[L(Wd('spy03', 'agree'), T.desks), 'pop', 0.4]],
      render(t, ctx) {
        const look = L(Wd('spy03', 'could'), T.desks), lk = ramp(t, look, look + 0.3), no = L(Wd('spy03', 'not', 1), T.desks);
        const z = tween(t, 0, ctx.dur, 1, 1.06, ease.inOut);
        const fA = lerp(-0.2, 0.55, lk), fB = lerp(0.2, -0.55, lk);
        const fileA = at({ r: -8 }, rect(-70, -50, 140, 100, { fill: '#e6c27a', sw: 5, r: 4 }));
        const fileB = at({ r: 8 }, rect(-70, -50, 140, 100, { fill: '#e6c27a', sw: 5, r: 4 }));
        return zoomAt({ zoom: z, fx: 960, fy: 520 },
          analystRoom(t) +
          at({ x: 560, y: 990, s: 1.15 }, officeChair({})) + at({ x: 1360, y: 990, s: 1.15 }, officeChair({})) +
          fig(agentA, 560, 990, 1.4, { ...idle(t, 4), legs: false, face: fA, lookY: lk > 0.5 ? 0 : 0.6, mood: lk > 0.5 ? 'determined' : 'neutral', armL: lk > 0.5 ? 'table' : [-40, -260], armR: lk > 0.5 ? 'table' : [60, -270], holdR: lk > 0.5 ? '' : fileA, tilt: t > no ? Math.sin((t - no) * 14) * 5 * (1 - ramp(t, no, no + 0.6)) : 0 }) +
          fig(agentB, 1360, 990, 1.4, { ...idle(t, 7), legs: false, face: fB, lookY: lk > 0.5 ? 0 : 0.6, mood: lk > 0.5 ? 'worried' : 'neutral', armL: lk > 0.5 ? 'shrug' : [-60, -270], armR: lk > 0.5 ? 'shrug' : [40, -260], holdL: lk > 0.5 ? '' : fileB }) +
          at({ x: 560, y: 860 }, workDesk({ w: 520, h: 230, monitorSide: -1, monitorW: 170, seed: 2 })) +
          at({ x: 1360, y: 860 }, workDesk({ w: 520, h: 230, monitorSide: 1, monitorW: 170, seed: 3 })) +
          (lk > 0.5 ? at({ x: 560, y: 836, s: 0.9 }, at({ sy: 0.35 }, folder({ w: 300, h: 220 }))) + at({ x: 1360, y: 836, s: 0.9 }, at({ sy: 0.35 }, folder({ w: 300, h: 220 }))) : ''));
      } },

    // ------------------------------------------------------------------ spy04: two-shot at the shared table (AGENT1 speaks)
    { id: 'spyTwo', from: T.two, captions: false,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.04, ease.inOut), m = mouth(ctx, 'spy04'), tap = ramp(t, L(Wd('spy04', 'nothing'), T.two), L(Wd('spy04', 'nothing'), T.two) + 0.25);
        return zoomAt({ zoom: z, fx: 960, fy: 480 },
          analystRoom(t, { mapX: 960, mapY: 280 }) +
          fig(agentA, 600, 1010, 1.75, { ...idle(t, 4), legs: false, face: 0.45, lookX: 0.6, mood: 'neutral', talk: m, armL: 'table', armR: [lerp(104, 150, tap), lerp(-196, -150, tap)] }) +
          fig(agentB, 1320, 1010, 1.75, { ...idle(t, 7), legs: false, face: -0.45, lookX: -0.6, mood: 'neutral', armL: 'table', armR: 'table' }) +
          sharedTable(790, 120) +
          at({ x: 960, y: 735 }, at({ sy: 0.38 }, folder({ w: 440, h: 300, label: 'FILE' }))) +
          at({ x: 1240, y: 760, s: 0.55 }, mug({ color: '#3d5a80' })) +
          lineSub(ctx, ['spy04', 'spy05', 'spy06', 'spy07'], { y: H - 70 }));
      } },

    // ------------------------------------------------------------------ spy05: AGENT2, over AGENT1's shoulder
    { id: 'spyB', from: T.b, captions: false,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut), m = mouth(ctx, 'spy05');
        return zoomAt({ zoom: z, fx: 1150, fy: 420 },
          room({ wall: '#c3c8c0', floor: '#5f646c', floorY: 860 }) + at({ x: 1500, y: 300 }, mapBoard(640, 340)) + at({ x: 760, y: 220, s: 0.9 }, zoneClock(11, (t * 0.5) % 60)) +
          at({ x: 1830, y: 860 }, filingCabinet({ h: 430 })) +
          fig(agentB, 1160, 1250, 2.35, { ...idle(t, 7), legs: false, face: -0.35, lookX: -0.7, mood: 'worried', talk: m, armL: 'table', armR: 'chest' }) +
          sharedTable(960, 100, 2200) +
          fig(agentA, 330, 1560, 3.3, { ...idle(t, 4), view: 'back', legs: false, shadow: false, armL: 'down', armR: 'down' }) +
          lineSub(ctx, ['spy04', 'spy05', 'spy06', 'spy07'], { y: H - 70 }));
      } },

    // ------------------------------------------------------------------ spy06: AGENT1, over AGENT2's shoulder
    { id: 'spyA', from: T.a, captions: false,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut), m = mouth(ctx, 'spy06');
        return zoomAt({ zoom: z, fx: 760, fy: 420 },
          room({ wall: '#c3c8c0', floor: '#5f646c', floorY: 860 }) + at({ x: 420, y: 300 }, mapBoard(640, 340)) + at({ x: 1160, y: 220, s: 0.9 }, zoneClock(3, (t * 0.5) % 60)) +
          at({ x: 90, y: 860 }, filingCabinet({ h: 430 })) +
          fig(agentA, 760, 1250, 2.35, { ...idle(t, 4), legs: false, face: 0.35, lookX: 0.7, mood: 'neutral', brow: 3, talk: m, armL: 'table', armR: [130, -200] }) +
          sharedTable(960, 100, 2200) +
          fig(agentB, 1590, 1560, 3.3, { ...idle(t, 7), view: 'back', legs: false, shadow: false, armL: 'down', armR: 'down' }) +
          lineSub(ctx, ['spy04', 'spy05', 'spy06', 'spy07'], { y: H - 70 }));
      } },

    // ------------------------------------------------------------------ spy07: "No. It is not." The folder gets stamped DISPUTED
    { id: 'spyDisputed', from: T.disputed, captions: false, sfx: [[L(Wd('spy07', 'It'), T.disputed), 'stamp', 0.9]],
      render(t, ctx) {
        const hit = L(Wd('spy07', 'It'), T.disputed), k = ramp(t, hit - 0.15, hit, ease.in), sh = shake(t, hit, 8, 0.35);
        const z = tween(t, 0, ctx.dur, 1.02, 1.08, ease.inOut), m = mouth(ctx, 'spy07');
        return zoomAt({ zoom: z, fx: 960, fy: 560 },
          analystRoom(t, { mapX: 960, mapY: 230, clocks: false }) +
          fig(agentA, 330, 1160, 2.1, { ...idle(t, 4), legs: false, face: 0.5, lookY: 0.7, lookX: 0.6, mood: 'neutral', armL: 'table', armR: 'table' }) +
          fig(agentB, 1590, 1160, 2.1, { ...idle(t, 7), legs: false, face: -0.5, lookY: 0.7, lookX: -0.6, mood: 'worried', talk: m, armL: 'table', armR: 'table' }) +
          sharedTable(1000, 400, 2300) +
          at({ x: 960 + sh, y: 790 }, at({ sy: 0.78 }, folder({ w: 640, h: 400, label: 'FILE' }) +
            (t >= hit - 0.15 ? at({ x: -20, y: 10, s: lerp(1.7, 1, k), op: k }, stampMark('DISPUTED', { size: 100, rot: -8 })) : ''))) +
          lineSub(ctx, ['spy04', 'spy05', 'spy06', 'spy07'], { y: H - 50 }));
      } },

    // ------------------------------------------------------------------ spy08a: Singapore police office, skyline through the window
    { id: 'spySingapore', from: T.sg, sfx: [[L(Wd('spy08', 'evidence'), T.sg), 'thud', 0.6]],
      render(t, ctx) {
        const shut = L(Wd('spy08', 'evidence'), T.sg), c = ramp(t, shut - 0.3, shut, ease.inOut);
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        const view = at({ x: -450, y: 230 }, sgSkyline(900, 400));
        const openFile = at({ sy: 0.4 }, rect(-200, -130, 190, 260, { fill: '#fffdf6', sw: 5 }) + rect(10, -130, 190, 260, { fill: '#fffdf6', sw: 5 }) + [0, 1, 2, 3].map(i => line(-170, -80 + i * 40, -40, -80 + i * 40, { sw: 5, stroke: C.grey3 }) + line(40, -80 + i * 40, 170, -80 + i * 40, { sw: 5, stroke: C.grey3 })).join(''));
        const shutFile = at({ sy: 0.4 }, folder({ w: 400, h: 270 }));
        return zoomAt({ zoom: z, fx: 820, fy: 500 },
          room({ wall: '#d8dccb', floor: '#7d8378', floorY: 880 }) +
          at({ x: 1260, y: 400 }, bigWindow(900, 440, { sky: '#bfe3f2', view, cols: 4 })) +
          at({ x: 330, y: 180 }, wallSign('POLICE', { w: 300, h: 90, fill: '#2c3e66' })) +
          at({ x: 330, y: 430, s: 0.8 }, wallClock((t * 1) % 60, { r: 90 })) +
          at({ x: 120, y: 880 }, filingCabinet({ h: 420 })) +
          at({ x: 1800, y: 880, s: 0.95 }, plant({ h: 400, sway: wob(t, 0.5, 3) })) +
          at({ x: 620, y: 990, s: 1.15 }, officeChair({})) +
          fig(officer, 620, 1000, 1.55, { ...idle(t, 11), legs: false, face: 0.1, lookY: 0.8, mood: c > 0.5 ? 'determined' : 'neutral', armL: c > 0.5 ? [-110, -180] : [-60, -170], armR: c > 0.5 ? [110, -180] : [60, -170] }) +
          at({ x: 700, y: 870 }, workDesk({ w: 760, h: 230, monitorSide: 1, monitorW: 190, seed: 5, mess: 0 })) +
          at({ x: 600, y: 846 }, c < 0.5 ? openFile : shutFile));
      } },

    // ------------------------------------------------------------------ spy08b: the case file on the desk; the "espionage" tray stays empty
    { id: 'spySgFile', from: T.sgFile, sfx: [[0.12, 'stamp', 0.9], [L(Wd('spy08', 'never'), T.sgFile), 'whoosh', 0.4]],
      render(t, ctx) {
        const hit = 0.12, k = ramp(t, hit - 0.14, hit, ease.in), sh = shake(t, hit, 9, 0.35);
        const pan = ramp(t, L(Wd('spy08', 'never'), T.sgFile) - 0.2, L(Wd('spy08', 'investigated'), T.sgFile) + 0.3, ease.inOut);
        return at({ x: -lerp(0, 760, pan) + sh },
          tableTop(W + 900, H, { color: '#9a7656', seed: 9 }) +
          at({ x: 760, y: 560, r: -3 }, folder({ w: 900, h: 600, label: 'CASE FILE' }) +
            text('FALSE DECLARATIONS', -20, -170, { size: 64, font: 'print', weight: 700 }) +
            (t >= hit - 0.14 ? at({ x: -10, y: 60, s: lerp(1.7, 1, k), op: k }, stampMark('INSUFFICIENT EVIDENCE', { size: 64, rot: -7 })) : '')) +
          at({ x: 1560, y: 120, r: 4 }, rect(-80, -60, 300, 130, { fill: '#c7c9cf', r: 8 }) + path('M140,-10 h30', { sw: 5 })) +
          // the empty in-tray
          at({ x: 1820, y: 560, r: 2 }, rect(-250, -200, 500, 400, { fill: '#6e7178', r: 14 }) + rect(-220, -170, 440, 340, { fill: '#585b62', sw: 5, r: 10 }) +
            rect(-150, -250, 300, 80, { fill: '#fbf8f0', sw: 5, r: 6 }) + text('ESPIONAGE', 0, -196, { size: 46, font: 'print', weight: 700 }) +
            path('M-200,150 q60,-40 120,0', { stroke: '#8a8d94', sw: 4 }) + path('M120,-150 l60,60 M150,-150 l30,30', { stroke: '#d5d7dc', sw: 3, op: 0.6 })) +
          at({ x: 2350, y: 300, s: 0.7 }, mug({ color: C.red })));
      } },

    // ------------------------------------------------------------------ spy09a: China's spokesperson waves the report away
    { id: 'spyChina', from: T.china, sfx: [[L(Wd('spy09', 'groundless'), T.china), 'swish', 0.8]],
      render(t, ctx) {
        const wave = L(Wd('spy09', 'groundless'), T.china), wk = ramp(t, wave - 0.2, wave + 0.15, ease.out), fly = clamp((t - wave) / 1.2);
        const z = tween(t, 0, ctx.dur, 1.22, 1.3, ease.inOut);
        const report = rect(-60, -80, 120, 160, { fill: '#fffdf6', sw: 5 }) + text('REPORT', 0, -40, { size: 28, font: 'print', weight: 700 }) + [0, 1, 2].map(i => line(-40, -6 + i * 26, 40, -6 + i * 26, { sw: 4, stroke: C.grey3 })).join('');
        return zoomAt({ zoom: z, fx: 960, fy: 600 },
          bg('#2c4a78') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => rect(i * 250 - 30, -20, 230, 920, { fill: i % 2 ? '#2f5085' : '#2a4778', sw: 4 })).join('') +
          rect(-10, 900, W + 20, 200, { fill: '#5a3a30', stroke: 'none' }) + line(-10, 900, W + 10, 900) +
          at({ x: 560, y: 900 }, clothFlag({ t, kind: 'cn', pole: 760, w: 300, h: 200, seed: 0 })) + at({ x: 1360, y: 900 }, clothFlag({ t, kind: 'cn', pole: 760, w: 300, h: 200, seed: 2 })) +
          fig(spokes, 960, 980, 1.08, { ...idle(t, 13), face: 0.1, mood: wk > 0.5 ? 'determined' : 'neutral', brow: 6, armL: 'down', armR: wk > 0 ? [lerp(70, 210, wk), lerp(-300, -340, wk)] : [70, -300], holdR: wk > 0 ? '' : at({ r: -8, y: -40 }, report) }) +
          at({ x: 960, y: 980, s: 0.58 }, lectern({ color: '#6e3f26', mics: 2 })) +
          (fly > 0 ? at({ x: 960 + 210 * 1.08 + fly * 900, y: 980 - 340 * 1.08 - Math.sin(fly * 3) * 120 + fly * fly * 200, r: fly * 300, s: 1.08 }, report) : '') +
          // reporters' heads in the foreground
          [[200, 0], [520, 2], [1420, 4], [1760, 6]].map(([x, i]) => at({ x, y: 1400, s: 1.5 }, reporterBack(extra(i)))).join(''));
      } },

    // ------------------------------------------------------------------ spy09b: the US Attorney General, wide, at the press lectern
    { id: 'spyAG', from: T.ag, sfx: [[L(Wd('spy09', 'said'), T.ag), 'tick', 0.5], [L(Wd('spy09', 'said'), T.ag) + 0.25, 'tick', 0.5]],
      render(t, ctx) {
        const fl = L(Wd('spy09', 'said'), T.ag), flash = Math.max(0, 1 - Math.abs(t - fl) * 7) + Math.max(0, 1 - Math.abs(t - fl - 0.25) * 7);
        const z = tween(t, 0, ctx.dur, 1, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 480 },
          bg('#22305a') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => path(`M${i * 260 - 40},-20 C${i * 260 + 20},300 ${i * 260 - 20},600 ${i * 260 + 10},910 L${i * 260 + 250},910 C${i * 260 + 220},600 ${i * 260 + 260},300 ${i * 260 + 220},-20 Z`, { fill: i % 2 ? '#2c3e74' : '#26366a', sw: 4 })).join('') +
          rect(-10, 900, W + 20, 200, { fill: '#4a3a34', stroke: 'none' }) + line(-10, 900, W + 10, 900) +
          at({ x: 480, y: 900 }, clothFlag({ t, kind: 'us', pole: 740, w: 300, h: 190, seed: 1 })) + at({ x: 1440, y: 900 }, clothFlag({ t, kind: 'us', pole: 740, w: 300, h: 190, seed: 3 })) +
          fig(lawyer, 960, 980, 1.08, { ...idle(t, 15), face: 0, mood: 'neutral', armL: [-110, -190], armR: [110, -190] }) +
          at({ x: 960, y: 980, s: 0.62 }, lectern({ color: '#3a4a7a', mics: 2, sign: 'JUSTICE', signFill: '#22305a', signInk: '#e8c46a' })) +
          [[180, 1], [480, 5], [1440, 0], [1760, 3]].map(([x, i]) => at({ x, y: 1400, s: 1.5 }, reporterBack(extra(i)))).join('') +
          (flash > 0 ? rect(0, 0, W, H, { fill: '#ffffff', stroke: 'none', op: flash * 0.35 }) : ''));
      } },

    // ------------------------------------------------------------------ spy10: the Attorney General, closer, with his words
    { id: 'spyAGClose', from: T.agClose, captions: false,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.07, ease.inOut), m = mouth(ctx, 'spy10'), sh = ramp(t, L(Wd('spy10', 'know'), T.agClose) - 0.2, L(Wd('spy10', 'know'), T.agClose) + 0.1);
        return zoomAt({ zoom: z, fx: 960, fy: 420 },
          bg('#22305a') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => rect(i * 260 - 40, -20, 250, 1100, { fill: i % 2 ? '#2c3e74' : '#26366a', sw: 4 })).join('') +
          at({ x: 330, y: 1250, s: 1.6 }, clothFlag({ t, kind: 'us', pole: 740, w: 300, h: 190, seed: 1 })) +
          fig(lawyer, 960, 1330, 2.4, { ...idle(t, 15), legs: false, face: -0.1, mood: 'neutral', brow: -2, talk: m, armL: sh > 0 ? [lerp(-110, -150, sh), lerp(-190, -250, sh)] : [-110, -190], armR: sh > 0 ? [lerp(110, 150, sh), lerp(-190, -250, sh)] : [110, -190] }) +
          at({ x: 960, y: 1330, s: 1.35 }, lectern({ color: '#3a4a7a', mics: 2 })) +
          lineSub(ctx, ['spy10'], { y: H - 70 }));
      } },

    // ------------------------------------------------------------------ spy11: TV interview with the Treasury Secretary
    { id: 'spyTV', from: T.tv, sfx: [[L(Wd('spy11', 'matter'), T.tv), 'pop', 0.3]],
      render(t, ctx) {
        const lean = ramp(t, L(Wd('spy11', 'further'), T.tv) - 0.3, L(Wd('spy11', 'further'), T.tv)), sh = ramp(t, L(Wd('spy11', 'matter'), T.tv) - 0.3, L(Wd('spy11', 'matter'), T.tv) + 0.1) * (1 - ramp(t, L(Wd('spy11', 'all'), T.tv) + 0.2, L(Wd('spy11', 'all'), T.tv) + 0.6));
        const z = tween(t, 0, ctx.dur, 1, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 1060, fy: 480 },
          bg('#1b2238') + rect(-10, 860, W + 20, 260, { fill: '#2a2f45', stroke: 'none' }) + line(-10, 860, W + 10, 860) +
          // big studio screen behind the desk
          at({ x: 1060, y: 360 }, rect(-520, -250, 1040, 470, { fill: '#2a2932', r: 14 }) + rect(-490, -220, 980, 410, { fill: '#9fc6e0', sw: 5 }) + at({ x: 0, y: 160 }, at({ s: 0.85 }, capitol({}))) + rect(-490, 130, 980, 60, { fill: '#7a2a3a', sw: 4 }) + text('THE INTERVIEW', -300, 172, { size: 40, font: 'print', fill: '#fbf8f0', weight: 700 })) +
          [0, 1, 2, 3].map(i => circle(130 + i * 70, 120 + (i % 2) * 40, 18, { fill: '#ffe6a0', stroke: 'none', op: 0.5 })).join('') +
          fig(host, 740, 1130, 1.85, { ...idle(t, 17), legs: false, face: 0.5, lookX: 0.6, mood: 'neutral', armL: 'table', armR: 'table' }) +
          fig(official, 1380, 1130, 1.85, { ...idle(t, 19), legs: false, face: -0.4, lookX: -0.4, lean: -lean * 4, mood: 'determined', armL: sh > 0 ? [lerp(-104, -140, sh), lerp(-196, -270, sh)] : 'table', armR: sh > 0 ? [lerp(104, 140, sh), lerp(-196, -270, sh)] : 'table' }) +
          // curved anchor desk
          path('M440,880 Q1060,800 1680,880 L1720,1100 L400,1100 Z', { fill: '#e3ded2' }) + path('M460,920 Q1060,845 1660,920', { stroke: '#7a2a3a', sw: 14 }) + path('M470,960 Q1060,890 1650,960', { stroke: '#c9c3b4', sw: 6 }) +
          at({ x: 1060, y: 880, s: 0.5 }, mug({ color: '#fbf8f0' })) + at({ x: 900, y: 870, r: -4 }, at({ sy: 0.4 }, rect(-70, -50, 140, 100, { fill: '#fffdf6', sw: 5 }))) +
          at({ x: 250, y: 1130, s: 1.25 }, tvCamera({})) + at({ x: 1830, y: 860, s: 0.9 }, studioLight({ r: 20 })));
      } },

    // ------------------------------------------------------------------ spy11-12: close on the Secretary, the question hangs on a push-in
    { id: 'spyQ', from: T.q, captions: false,
      render(t, ctx) {
        const q0 = L(S('spy12'), T.q), z = keys(t, [[0, 1], [q0, 1.04], [ctx.dur, 1.16]]), m = mouth(ctx, 'spy12');
        return zoomAt({ zoom: z, fx: 1000, fy: 430 },
          bg('#1b2238') + [[200, 200, 90, '#ffe6a0'], [420, 520, 60, '#6f8cff'], [1640, 240, 110, '#ffe6a0'], [1760, 640, 70, '#d9483b'], [260, 820, 80, '#6f8cff'], [1500, 900, 60, '#ffe6a0']].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0.28" filter="url(#soft)"/>`).join('') +
          rect(560, 120, 900, 460, { fill: '#253050', r: 20, op: 0.7 }) +
          fig(official, 1000, 1500, 3.1, { ...idle(t, 19), legs: false, face: -0.08, lookX: -0.2, mood: 'determined', brow: 7, talk: m, lean: -ramp(t, q0 - 0.3, q0 + 0.4) * 3, armL: 'table', armR: 'table' }) +
          path('M300,1000 Q1000,940 1700,1000 L1760,1200 L240,1200 Z', { fill: '#e3ded2' }) + path('M320,1030 Q1000,975 1680,1030', { stroke: '#7a2a3a', sw: 14 }) +
          lineSub(ctx, ['spy12'], { y: H - 110, size: 76 }));
      } },

    // ------------------------------------------------------------------ spy13a: nobody could prove there was a spy
    { id: 'spyNobody', from: T.nobody,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.08, ease.inOut), sw = Math.sin(t * 1.6) * 2.2;
        return zoomAt({ zoom: z, fx: 960, fy: 560 },
          bg('#24232b') + rect(-10, 820, W + 20, 300, { fill: '#1b1a21', stroke: 'none' }) + line(-10, 820, W + 10, 820) +
          at({ x: 380, y: 420 }, rect(-160, -200, 320, 260, { fill: '#2f2e38', sw: 5 }) + rect(-140, -180, 280, 220, { fill: '#232a40', sw: 4 })) +
          at({ x: 960, y: 880, s: 1.35 }, officeChair({ color: '#4b4a55' })) +
          sharedTable(860, 220, 1300).replace(/#8a6a4e/, '#6b5240').replace(/#7a5a40/, '#5e4636').replace(/#5e4430/, '#3e2e24') +
          at({ x: 800, y: 760, r: -4 }, at({ sy: 0.55 }, folder({ w: 440, h: 300, label: 'FILE' }) + stampMark('DISPUTED', { size: 70, rot: -8 }))) +
          at({ x: 1210, y: 765, r: 7 }, at({ sy: 0.55 }, qCard({ w: 220, h: 300, pin: false }))) +
          at({ x: 960, y: -30 }, coneLamp({ drop: 230, beam: 640, beamW: 1100, swing: sw })));
      } },

    // ------------------------------------------------------------------ spy13b: dark stage, the damage starts
    { id: 'spyDamage', from: T.damage, sfx: [[L(Wd('spy13', 'damage'), T.damage), 'crunch', 0.7], [L(Wd('spy13', 'damage'), T.damage) + 0.1, 'boom', 0.4]],
      render(t, ctx) {
        const dmg = L(Wd('spy13', 'damage'), T.damage), cr = ramp(t, dmg, dmg + 1.3, ease.out);
        const vals = [0.62, 0.68, 0.64, 0.74, 0.78, 0.75, 0.82, 0.8, 0.78, 0.66, 0.48, 0.34, 0.22];
        const p = keys(t, [[0, 0.1], [dmg, 0.66, ease.linear], [dmg + 1.6, 1, ease.out]]);
        const red = t > dmg ? ramp(t, dmg, dmg + 0.5) : 0, col = red > 0.5 ? DARK.red : DARK.green;
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        const [tx, ty] = chartTip(vals, { w: 820, h: 480, p });
        return zoomAt({ zoom: z, fx: 960, fy: 540 },
          bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5) +
          at({ x: 520, y: 980, s: 0.98 }, glassTower({ crack: cr, color: DARK.green })) +
          at({ x: 960, y: 260 }, chartGrid(820, 480) + chartLine(vals, { w: 820, h: 480, p, color: col }) +
            text('NVIDIA SHARES', 410, -40, { font: 'hand', weight: 700, size: 60, fill: DARK.soft })) +
          (red > 0 ? at({ x: 960 + tx + 10, y: 260 + ty + 70, s: pop(t, dmg + 0.4, 0.3) }, path('M0,-40 L0,40 M-30,10 L0,40 L30,10', { stroke: DARK.red, sw: 12 })) : ''));
      } },
  ];
}

// hanging lamp over the card board (frame-level overlay)
function coneLampFrame(t) {
  return at({ x: 960, y: -40 }, coneLamp({ drop: 120, beam: 1000, beamW: 1300, swing: Math.sin(t * 1.4) * 1.5 }));
}
