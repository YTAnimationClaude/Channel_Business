// Chapter "smugglers" (lines smugglers01-smugglers14). Horizontal frame: W = 1920, H = 1080.
// People getting caught; the trick on a map; the customs counter dialogue; four cases as a split screen that fills
// panel by panel; the count on the dark stage; Jensen Huang's May 2025 line, frozen and pinned to a board.
// Accused people are never given a face: dark figures seen from behind. The New York defendant pleaded not guilty:
// only a courtroom door and a gavel are shown for him.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, rays, ramp, tween, ease, pop, wob, rnd, clamp, lerp, keys, shake, zoomAt, cam, clipRect } from '../../../engine/core.js';
import { person, idle, blink } from '../../../engine/character.js';
import { lineSub, mouth } from '../../../engine/longform.js';
import { skyline, wallClock, plant, execDoor } from '../../../engine/props/office.js';
import { desk } from '../../../engine/props/basics.js';
import { wallCalendar } from '../../../engine/props/stagecraft.js';
import { clerk, manager, jensen, extra } from '../cast.js';
import { crate, DARK } from '../props/common.js';
import {
  shadowCfg, policeCfg, worldMap, MAP, arcAt, arcPath, mapPin, friendlyFlag, dataCenter, parachuteCrate, exportForm, serverBox, handTruck, hangingSign,
  portWindow, stanchion, customsCounter, deskBell, rubberStamp, counterMonitor, gpuBox, gavel, serverRack, folderIcon, personIcon, lectern, micCluster,
  pressCamera, stepRepeat, pushPin, photoFrame, corkWall, nvEye,
} from '../props/smugglers.js';

const push = (t, d, z1, fx = W / 2, fy = H / 2, z0 = 1) => (body) => zoomAt({ zoom: tween(t, 0, d, z0, z1, ease.inOut), fx, fy }, body);
const floorShadow = (x, y, rx = 120) => ellipse(x, y, rx, 18, { fill: C.shadow, stroke: 'none' });

export default function (n) {
  const S = id => n.start(id), E = id => n.end(id), Wd = (id, w, k) => n.word(id, w, k);
  const next = S('customer01') - 0.3;          // the next chapter's first shot

  // ------------------------------------------------------------------ the customs hall (dialogue set)
  const hall = (ctx, t, o = {}) => {
    const T = ctx.T;
    const clerkTalk = mouth(ctx, 'smugglers03') || mouth(ctx, 'smugglers05');
    const mgrTalk = mouth(ctx, 'smugglers04') || mouth(ctx, 'smugglers06');
    const defin = ramp(T, Wd('smugglers04', 'Definitely'), Wd('smugglers04', 'Definitely') + 0.25) - ramp(T, Wd('smugglers04', 'Definitely') + 0.55, Wd('smugglers04', 'Definitely') + 0.8);
    const after = T >= S('smugglers05') - 0.1;
    const sweat = T > Wd('smugglers06', 'after') ? (T - Wd('smugglers06', 'after')) * 1.2 : 0;
    const reach = ramp(T, E('smugglers06') - 0.3, E('smugglers06') + 0.4);
    let s = bg('#d3dad5');
    s += flat(`M-200,-200 H${W + 200} V160 Q${W / 2},250 -200,160 Z`, 'rgba(0,0,0,0.06)');
    // floor tiles
    s += rect(-200, 880, W + 400, 400, { fill: '#b9b1a0', stroke: 'none' }) + rect(-200, 852, W + 400, 28, { fill: '#9aa59f', stroke: 'none' }) + line(-200, 880, W + 200, 880);
    for (let i = -6; i < 16; i++) s += line(W / 2 + i * 160, 880, W / 2 + i * 260 - 300, 1300, { sw: 3, stroke: 'rgba(0,0,0,0.12)' });
    s += line(-200, 960, W + 200, 960, { sw: 3, stroke: 'rgba(0,0,0,0.12)' }) + line(-200, 1060, W + 200, 1060, { sw: 3, stroke: 'rgba(0,0,0,0.12)' });
    // back wall: port window, clock, notices, sign
    s += at({ x: 470, y: 380 }, portWindow({ w: 640, h: 380, t: T }));
    s += at({ x: 1010, y: 200 }, wallClock(T, { r: 58, hour: 2.3, minute: 14 }));
    s += at({ x: 990, y: 470, r: -2 }, rect(-80, -100, 160, 200, { fill: '#fbf8f0', sw: 5 }) + text('NO', 0, -40, { size: 44, font: 'marker', fill: C.red }) + circle(0, 30, 44, { stroke: C.red, sw: 8 }) + line(-30, 60, 30, 0, { stroke: C.red, sw: 8 }) + path('M-14,40 l0,-30 l20,0 l0,30 Z', { fill: C.grey3, sw: 3 }));
    s += at({ x: 1180, y: 450, r: 3 }, rect(-60, -80, 120, 160, { fill: '#f6c945', sw: 5 }) + line(-36, -40, 36, -40, { sw: 4 }) + line(-36, -10, 30, -10, { sw: 4, op: 0.5 }) + line(-36, 14, 36, 14, { sw: 4, op: 0.5 }) + line(-36, 38, 20, 38, { sw: 4, op: 0.5 }));
    s += at({ x: 1440, y: 170 + wob(T, 0.6, 2) * 2 }, hangingSign('CUSTOMS', { w: 500, h: 110, chain: 240 }));
    s += at({ x: 1830, y: 880 }, plant({ h: 330, sway: wob(T, 0.5, 4) }));
    // clerk behind the counter
    s += at({ x: 1440, y: 850, s: 1.2 }, person(clerk, { ...idle(t, 3), legs: false, mood: after ? 'neutral' : 'neutral', brow: after && T < E('smugglers05') + 0.6 ? 6 : 0,
      browLift: after && T < E('smugglers05') + 0.6 ? 10 : 0, face: -0.35, lookX: -0.6, talk: clerkTalk, mouth: 'flat', armL: [-110, -200], armR: [lerp(110, 190, reach), lerp(-200, -240, reach)] }));
    s += at({ x: 1440, y: 640 }, customsCounter({ w: 860, h: 234 }));
    s += at({ x: 1720, y: 615 }, counterMonitor()) + at({ x: 1640 + reach * 30, y: 610 - reach * 40 }, rubberStamp()) + at({ x: 1180, y: 610 }, deskBell());
    s += at({ x: 1330, y: 606, r: -3 }, rect(-80, -14, 160, 20, { fill: '#fffdf6', sw: 4 }) + rect(-70, -26, 150, 14, { fill: '#fbf8f0', sw: 4 }));
    // stanchions, hand truck with server boxes, the shipper
    s += at({ x: 120, y: 900 }, stanchion({ len: 220 })) + at({ x: 340, y: 900 }, stanchion());
    s += floorShadow(560, 900, 140) + at({ x: 470, y: 900 }, handTruck()) + at({ x: 560, y: 890 }, serverBox({ w: 210, h: 100, seed: 1 })) + at({ x: 560, y: 790 }, serverBox({ w: 210, h: 100, seed: 2 })) + at({ x: 548, y: 690 }, serverBox({ w: 190, h: 90, label: 'SERVER' }));
    s += at({ x: 780, y: 900, s: 1.15 }, person(manager, { ...idle(t, 7), face: 0.4, lookX: 0.6, mood: T > Wd('smugglers06', 'after') ? 'worried' : 'smug', mouth: T > Wd('smugglers06', 'after') ? 'wavy' : 'smirk',
      eyes: defin > 0.5 ? 'closed' : undefined, talk: mgrTalk, sweat: sweat > 0 ? sweat : 0, armL: [-150, -230], armR: T > S('smugglers06') && T < E('smugglers06') ? 'shrug' : 'hip' }));
    return s;
  };

  // ------------------------------------------------------------------ the four cases (split screen)
  const S1 = S('smugglers09'), S2 = S('smugglers10'), S3 = S('smugglers11'), S0 = S('smugglers08');
  const LABEL = Wd('smugglers09', 'Prosecutors') - 0.25, GAV = Wd('smugglers11', 'pleaded') - 0.25, G0 = Wd('smugglers11', 'guilty') - 0.05;
  const GW = 936, GH = 516, GG = 16, SC = GW / W;
  const slot = i => [GG + (i % 2) * (GW + GG), GG + Math.floor(i / 2) * (GH + GG)];
  const focus = i => { const [x, y] = slot(i); return [1080 / GH, x + GW / 2, y + GH / 2]; };
  const grid = [1, W / 2, H / 2];
  const camKeys = [[S0 - 0.28, grid], [S0 + 0.35, focus(0)], [S1 - 0.55, focus(0)], [S1 - 0.12, grid], [S1 + 0.4, focus(1)], [S2 - 0.55, focus(1)], [S2 - 0.12, grid], [S2 + 0.4, focus(2)],
    [S3 - 0.55, focus(2)], [S3 - 0.12, grid], [S3 + 0.4, focus(3)], [G0, focus(3)], [G0 + 0.45, grid]];
  const camAt = T => [0, 1, 2].map(k => keys(T, camKeys.map(c => [c[0], c[1][k]])));

  const singapore = (T) => {
    const t = T - S0, police = Wd('smugglers08', 'police'), lie = Wd('smugglers08', 'lying');
    let s = bg('#d6dde0') + rect(-200, 860, W + 400, 400, { fill: '#a7a196', stroke: 'none' }) + line(-200, 860, W + 200, 860);
    // window with the Singapore skyline (three towers joined by a boat on top)
    const view = rect(-360, -210, 720, 420, { fill: '#cfe8f2', stroke: 'none' }) + rect(-360, 110, 720, 120, { fill: '#6aa6be', stroke: 'none' }) +
      at({ x: -360, y: 110, s: 1 }, skyline(720, 220, { seed: 6, tower: -1 })) +
      at({ x: 120, y: 110 }, rect(-90, -190, 44, 190, { fill: '#e9e4d8', sw: 4 }) + rect(-22, -190, 44, 190, { fill: '#e9e4d8', sw: 4 }) + rect(46, -190, 44, 190, { fill: '#e9e4d8', sw: 4 }) + path('M-120,-196 L130,-196 L110,-218 L-100,-214 Z', { fill: '#dcd6c8', sw: 4 }));
    const [cd, cid] = clipRect(200, 150, 720, 420);
    s += cd + at({ clip: cid }, at({ x: 560, y: 360 }, view)) + rect(200, 150, 720, 420, { sw: 10, stroke: '#eef1f2' }) + rect(200, 150, 720, 420, { sw: 5 }) + line(560, 150, 560, 570, { sw: 8, stroke: '#eef1f2' }) + line(560, 150, 560, 570, { sw: 4 });
    s += at({ x: 1180, y: 150 }, wallClock(T, { r: 52, hour: 4.1, minute: 38 }));
    s += at({ x: 1600, y: 330 }, rect(-170, -130, 340, 260, { fill: '#b98a55', r: 8 }) + rect(-140, -104, 100, 130, { fill: '#fbf8f0', sw: 4 }) + rect(-20, -110, 120, 90, { fill: '#f6c945', sw: 4 }) + rect(10, -4, 130, 100, { fill: '#fbf8f0', sw: 4 }) + circle(-90, -100, 8, { fill: C.red, sw: 3 }) + circle(40, -106, 8, { fill: C.blue, sw: 3 }));
    // officer behind the desk, holding up the declaration
    const up = pop(t, police - S0 + 0.1, 0.4);
    s += at({ x: 1230, y: 860, s: 1.25 }, person(policeCfg, { ...idle(t, 11), legs: false, mood: 'determined', face: -0.3, lookX: -0.4, armL: 'table', armR: [170, lerp(-200, -330, up)] }));
    s += at({ x: 1230, y: 700 }, desk(620, 260, { top: '#c8b894', front: '#9c8f7c' }));
    s += at({ x: 1450, y: 700 - 160 * up, r: 4, s: 0.6 + up * 0.4 }, declaration(T >= lie ? ramp(T, lie, lie + 0.5) : 0));
    s += at({ x: 980, y: 660 }, rect(-70, -10, 140, 14, { fill: '#fffdf6', sw: 4 }) + rect(-60, -24, 130, 14, { fill: '#fffdf6', sw: 4 }));
    // the accused, seen from behind
    s += at({ x: 420, y: 1250, s: 1.6 }, person(shadowCfg(0), { view: 'back', legs: false, breath: Math.sin(t * 2), armL: 'down', armR: 'down' }));
    s += at({ x: 760, y: 1290, s: 1.7 }, person(shadowCfg(1), { view: 'back', legs: false, breath: Math.sin(t * 2 + 1), armL: 'down', armR: 'down', tilt: T > lie ? -4 : 0 }));
    return s;
  };
  const declaration = (strike) => {
    let s = rect(-170, -210, 340, 420, { fill: '#fffdf6', sw: 6 }) + text('SERVER', 0, -140, { size: 50, font: 'print', weight: 700 }) + text('DECLARATION', 0, -92, { size: 46, font: 'print', weight: 700 });
    s += text('GOING TO:', -140, -10, { size: 36, font: 'print', anchor: 'start', fill: C.grey4 }) + path('M-130,50 q14,-30 28,0 t28,0 t28,-8 q10,24 26,4 t30,-6 t28,4', { stroke: '#2a3a8a', sw: 7 });
    for (let i = 0; i < 3; i++) s += line(-140, 110 + i * 32, 140 - i * 40, 110 + i * 32, { sw: 4, stroke: C.grey2 });
    if (strike > 0) s += path(`M-140,20 L${-140 + 290 * strike},${70 - 20 * strike}`, { stroke: C.red, sw: 12 }) + (strike > 0.6 ? at({ x: 120, y: -20, s: pop(strike, 0.6, 0.3) }, circle(0, 0, 44, { stroke: C.red, sw: 8, fill: 'rgba(255,255,255,0.6)' }) + text('?', 0, 26, { size: 76, font: 'marker', fill: C.red })) : '');
    return s;
  };
  const corrugated = (fill) => { let s = rect(-200, -200, W + 400, 1100, { fill, stroke: 'none' }); for (let x = 0; x < W; x += 46) s += line(x, -200, x, 900, { sw: 4, stroke: 'rgba(0,0,0,0.1)' }); return s; };
  const texas = (T) => {
    const t = T - S1, guilty = Wd('smugglers09', 'guilty'), money = Wd('smugglers09', 'hundred');
    let s = corrugated('#c9b08a') + rect(-200, 840, W + 400, 400, { fill: '#a39c8e', stroke: 'none' }) + line(-200, 840, W + 200, 840);
    // open roll-up door onto the desert
    const [dd, did] = clipRect(240, 250, 620, 590);
    const desert = bg('#f4d8a0') + circle(720, 360, 60, { fill: '#ffe9a8', sw: 5 }) + rect(-200, 640, W, 400, { fill: '#e2b878', stroke: 'none' }) + line(240, 640, 860, 640, { sw: 4 }) +
      at({ x: 700, y: 700 }, path('M0,0 L0,-150 M0,-90 Q-40,-90 -40,-130 M0,-60 Q36,-60 36,-110', { sw: 18, stroke: '#4f8a3a' }) + path('M0,0 L0,-150 M0,-90 Q-40,-90 -40,-130 M0,-60 Q36,-60 36,-110', { sw: 26, stroke: INK, op: 0 })) +
      at({ x: 380, y: 640 }, path('M-50,0 L-30,-150 M50,0 L30,-150 M-40,-80 L40,-80', { sw: 6 }) + ellipse(0, -190, 80, 50, { fill: '#c8ccd2', sw: 6 }) + rect(-80, -190, 160, 40, { fill: '#c8ccd2', stroke: 'none' }) + line(-80, -190, -80, -150, { sw: 6 }) + line(80, -190, 80, -150, { sw: 6 }) + path('M-80,-150 Q0,-130 80,-150', { sw: 6 }) + path(starD(0, -180, 20), { fill: '#d9483b', sw: 3 }));
    s += dd + at({ clip: did }, desert) + rect(240, 250, 620, 590, { sw: 8 }) + rect(220, 190, 660, 70, { fill: '#8d8a86', sw: 6 });
    for (let i = 0; i < 3; i++) s += line(230, 200 + i * 20, 870, 200 + i * 20, { sw: 3, op: 0.4 });
    // pallets of boxed GPUs
    for (let c = 0; c < 3; c++) {
      const x = 1250 + c * 230;
      s += rect(x - 110, 810, 220, 30, { fill: '#b07a4e', sw: 5 });
      for (let r = 0; r < 3 - (c === 2 ? 1 : 0); r++) s += at({ x: x - 4, y: 810 - r * 120, s: 0.27 }, gpuBox({}));
    }
    // manifest with the amount
    const cnt = ramp(T, money, money + 1.4, ease.out);
    s += at({ x: 1450, y: 330, r: -2 }, line(0, -150, 0, -120, { sw: 4 }) + rect(-190, -120, 380, 250, { fill: '#8a5a3a', r: 14 }) + rect(-170, -100, 340, 210, { fill: '#fffdf6', sw: 4 }) +
      text('MANIFEST', 0, -54, { size: 40, font: 'print', weight: 700 }) + (T > money - 0.1 ? text('$' + Math.round(160 * cnt) + ' MILLION', 0, 40, { size: 46, font: 'marker', fill: C.red }) : line(-120, 30, 120, 30, { sw: 4, stroke: C.grey2 })));
    // the businessman from behind; his head drops at "guilty"
    const sag = ramp(T, guilty, guilty + 0.5);
    s += floorShadow(1000, 980, 110) + at({ x: 1000, y: 980, s: 1.2 }, person(shadowCfg(2), { view: 'back', breath: Math.sin(t * 2), bob: sag * 10, lean: sag * 4, armL: 'down', armR: 'down' }));
    s += at({ x: 1000 + sag * 4, y: 980 - 446 * 1.2 + sag * 14, s: 1.2 }, path('M-150,-40 Q0,-70 150,-40 Q120,-24 0,-30 Q-120,-24 -150,-40 Z', { fill: '#7a5a3a', sw: 6 }) + path('M-80,-50 Q-80,-140 0,-140 Q80,-140 80,-50 Z', { fill: '#8a6a48', sw: 6 }) + line(-80, -64, 80, -64, { sw: 8, stroke: '#4a3a2a' }));
    return s;
  };
  const starD = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1); } return d + 'Z'; };
  const texasLabel = (T) => {
    const peelT = Wd('smugglers09', 'peeled'), rep = Wd('smugglers09', 'replaced'), ex = Wd('smugglers09', 'exist');
    let s = corrugated('#bfa57f') + rect(-200, 930, W + 400, 300, { fill: '#a39c8e', stroke: 'none' }) + line(-200, 930, W + 200, 930);
    s += at({ x: 300, y: 930 }, serverBox({ w: 300, h: 160 })) + at({ x: 1660, y: 930 }, serverBox({ w: 280, h: 150, seed: 3 }));
    s += ellipse(960, 940, 560, 30, { fill: C.shadow, stroke: 'none' }) + at({ x: 930, y: 940, s: 1.2 }, gpuBox({ peel: ramp(T, peelT - 0.05, peelT + 0.75, ease.linear), sticker: ramp(T, rep, rep + 0.3) }));
    if (T > ex) for (let i = 0; i < 3; i++) s += at({ x: [620, 1270, 1370][i], y: [260, 230, 380][i], s: pop(T, ex + i * 0.15, 0.3), r: (i - 1) * 12 }, text('?', 0, 0, { size: 110, font: 'marker', fill: '#fbf8f0', outline: INK, ow: 14 }));
    return s;
  };
  const florida = (T) => {
    const t = T - S2, rt = Wd('smugglers10', 'routing'), my = Wd('smugglers10', 'Malaysia'), th = Wd('smugglers10', 'Thailand');
    const legs = [[MAP.florida, MAP.malaysia, 330, rt, my + 0.1], [MAP.malaysia, MAP.thailand, 40, my + 0.25, th + 0.1], [MAP.thailand, MAP.china, 70, th + 0.25, th + 0.75]];
    let s = worldMap({ t: T });
    s += at({ x: MAP.florida[0] + 30, y: MAP.florida[1] + 10, s: 0.5 }, palm(T));
    let box = null;
    legs.forEach(([a, b, bend, t0, t1]) => { const k = ramp(T, t0, t1, ease.inOut); s += arcPath(a, b, bend, k); if (k > 0 && k < 1) box = arcAt(a, b, bend, k); });
    for (const [p, tt] of [[MAP.florida, S2 + 0.3], [MAP.malaysia, my], [MAP.thailand, th], [MAP.china, th + 0.7]]) s += at({ x: p[0], y: p[1], s: pop(T, tt, 0.35) }, mapPin({ color: p === MAP.china ? '#2a2932' : C.red }));
    if (!box && T > rt) box = T > th + 0.75 ? MAP.china : null;
    if (box) s += at({ x: box[0], y: box[1] - 20, s: 0.55 }, at({ x: -62 }, crate({ seed: 2 })));
    // four men, seen from behind, in front of the map
    for (let i = 0; i < 4; i++) s += at({ x: 360 + i * 400 + (i % 2) * 40, y: 1300 + (i % 2) * 30, s: 1.35 }, person(shadowCfg(i), { view: 'back', legs: false, breath: Math.sin(t * 2 + i), armL: 'down', armR: 'down', tilt: wob(t, 0.4, i) * 2 }));
    return s;
  };
  const palm = (T) => path(`M0,0 q${10 + wob(T, 1.3, 1) * 4},-70 4,-130`, { sw: 10 }) + path('M4,-130 q-50,-30 -84,8 M4,-130 q10,-52 60,-50 M4,-130 q50,-10 76,26', { stroke: '#3f7a2c', sw: 12 });
  const newYork = (T) => {
    const t = T - S3, maker = Wd('smugglers11', 'server'), bil = Wd('smugglers11', 'billion');
    let s = bg('#e6e0d2') + rect(-200, 900, W + 400, 400, { fill: '#bdb4a2', stroke: 'none' }) + line(-200, 900, W + 200, 900);
    for (let i = 0; i < 8; i++) s += line(-200, 930 + i * 40, W + 200, 930 + i * 40, { sw: 2, stroke: 'rgba(0,0,0,0.08)' });
    for (const x of [140, 760, 1440]) s += rect(x - 45, 60, 90, 840, { fill: '#d6cfbe', sw: 5 }) + rect(x - 60, 40, 120, 40, { fill: '#cbc3b0', sw: 5 }) + rect(x - 60, 870, 120, 30, { fill: '#cbc3b0', sw: 5 });
    // tall window with the city
    const [wd, wid] = clipRect(270, 160, 380, 560);
    s += wd + at({ clip: wid }, bg('#bcd6e6') + at({ x: 270, y: 720 }, skyline(380, 420, { seed: 9, tower: -1 }))) + rect(270, 160, 380, 560, { sw: 8, stroke: '#f2eee4' }) + rect(270, 160, 380, 560, { sw: 5 }) + line(460, 160, 460, 720, { sw: 5 }) + line(270, 440, 650, 440, { sw: 5 });
    s += at({ x: 460, y: 900 }, rect(-180, -110, 360, 24, { fill: '#8a5a3a', sw: 5 }) + rect(-160, -86, 20, 86, { fill: '#6e3f26', sw: 4 }) + rect(140, -86, 20, 86, { fill: '#6e3f26', sw: 4 }) + rect(-180, -200, 360, 30, { fill: '#8a5a3a', sw: 5 }));
    s += at({ x: 1100, y: 900, s: 0.92 }, execDoor({ w: 440, h: 740, sign: 'COURTROOM', open: 0 }));
    // server racks roll in on the right with a price tag
    const roll = ramp(T, maker, maker + 0.9, ease.out);
    for (let i = 0; i < 3; i++) s += at({ x: 1560 + i * 150 + (1 - roll) * 700, y: 900, s: 0.9 }, serverRack({ seed: i, t: T }));
    s += at({ x: 1600, y: 300, s: pop(T, bil, 0.4), r: 5 }, line(-140, 0, -40, 200, { sw: 4 }) + path('M-150,-60 L250,-60 L250,60 L-150,60 L-200,0 Z', { fill: '#f6c945', sw: 6 }) + circle(-160, 0, 10, { fill: '#fff', sw: 4 }) + text('$2.5 BILLION', 50, 18, { size: 52, font: 'marker', fill: INK }));
    // the defendant seen from behind, facing the closed door
    s += at({ x: 1080, y: 1290, s: 1.6 }, person(shadowCfg(3), { view: 'back', legs: false, breath: Math.sin(t * 2), armL: 'down', armR: 'down' }));
    return s;
  };
  const gavelShot = (T) => {
    const g = Wd('smugglers11', 'pleaded');
    let s = bg('#6e3f26');
    for (let x = 0; x < W; x += 320) s += rect(x + 30, 60, 260, 560, { fill: '#7c4a2d', sw: 5, r: 6 }) + rect(x + 60, 90, 200, 500, { stroke: 'rgba(0,0,0,0.2)', sw: 4, r: 4 });
    s += rect(-200, 640, W + 400, 600, { fill: '#8a5a3a', stroke: 'none' }) + line(-200, 640, W + 200, 640) + line(-200, 700, W + 200, 700, { sw: 4, op: 0.3 });
    const lift = keys(T, [[g, 0], [g + 0.25, 1], [g + 0.4, 0, ease.in]]);
    return s + at({ x: 900, y: 900 + shake(T, g + 0.4, 6), s: 1.6 }, gavel({ lift }));
  };
  const PANELS = [[S0, singapore], [S1, T => (T < LABEL ? texas(T) : texasLabel(T))], [S2, florida], [S3, T => (T < GAV ? newYork(T) : gavelShot(T))]];
  const caseWall = (ctx) => {
    const T = ctx.T, [z, fx, fy] = camAt(T);
    let s = bg(INK);
    PANELS.forEach(([t0, draw], i) => {
      const [x, y] = slot(i);
      if (T < t0 - 0.15) { s += rect(x, y, GW, GH, { fill: '#2a2932', stroke: '#4b4a55', sw: 4, dash: '14 14' }) + text('?', x + GW / 2, y + GH / 2 + 50, { size: 150, font: 'marker', fill: '#4b4a55' }); return; }
      const [d, id] = clipRect(x, y, GW, GH);
      s += d + at({ clip: id }, at({ x, y: y - (H * SC - GH) / 2, s: SC }, draw(Math.max(T, t0 - 0.15))));
    });
    return cam({ zoom: z, fx, fy }, s);
  };

  // ------------------------------------------------------------------ Jensen at the press microphones
  const pressRoom = (T, t, o = {}) => {
    const flash = i => { const p = ((T * 0.9 + rnd(i) * 3) % 2.6); return p < 0.18 ? 1 - p / 0.18 : 0; };
    let s = stepRepeat(W, 830) + rect(-200, 820, W + 400, 400, { fill: '#33323c', stroke: 'none' }) + line(-200, 820, W + 200, 820);
    const wx = o.walk ? o.walk : 980;
    if (o.jensen !== false) s += at({ x: wx, y: 860, s: 1.4 }, person(jensen, { ...idle(t, 5), stride: o.walking ? Math.sin(t * 9) * 0.6 : 0, legs: true, face: o.walking ? -0.4 : 0, mood: 'neutral', armL: 'down', armR: 'down' }));
    s += at({ x: 980, y: 860, s: 0.65 }, lectern()) + at({ x: 980, y: 560, s: 0.42 }, micCluster());
    s += at({ x: 520, y: 1080, s: 0.95 }, pressCamera({ flash: flash(1) })) + at({ x: 1440, y: 1080, s: 0.95 }, pressCamera({ flash: flash(2) }));
    s += at({ x: 220, y: 1300, s: 1.6 }, person(extra(1), { view: 'back', legs: false, ...idle(t, 1), armL: 'phone', armR: 'down' })) + at({ x: 1720, y: 1320, s: 1.7 }, person(extra(4), { view: 'back', legs: false, ...idle(t, 2), armL: 'down', armR: [120, -380] }));
    return s;
  };
  const jensenMic = (T, t, talk, o = {}) => {
    const flashes = [0, 1, 2, 3].map(i => { const p = ((T * 0.8 + rnd(i + 7) * 4) % 2.3); return p < 0.15 ? 1 - p / 0.15 : 0; });
    let s = stepRepeat(W, H) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 260} 0,${H - 200} Z`, 'rgba(0,0,0,0.25)');
    s += at({ x: 960, y: 1240, s: 2.0 }, person(jensen, { ...idle(t, 5), ...(o.freeze ? { blink: 0, tilt: 0, bob: 0 } : {}), legs: false, mood: 'neutral', mouth: 'flat', talk, face: 0.05, armL: 'down', armR: talk ? [150, -250 + Math.sin(t * 3) * 10] : 'down' }));
    s += at({ x: 960, y: 900, s: 1.4 }, micCluster());
    if (!o.freeze) [[200, 260], [1720, 220], [140, 760], [1800, 700]].forEach(([x, y], i) => { if (flashes[i] > 0) s += flashBurst(x, y, flashes[i]); });
    return s;
  };

  // ------------------------------------------------------------------ shots
  const caught = Wd('smugglers01', 'caught'), order = Wd('smugglers02', 'Order'), dc = Wd('smugglers02', 'data'), friendly = Wd('smugglers02', 'friendly');
  const fill = Wd('smugglers02', 'Fill'), paperwork = Wd('smugglers02', 'paperwork'), wait = Wd('smugglers02', 'Wait'), land = Wd('smugglers02', 'land');
  const moved = Wd('smugglers07', 'moved');
  const six = S('smugglers12'), seventeen = Wd('smugglers12', 'Seventeen'), pos = Wd('smugglers12', 'position');
  const may = Wd('smugglers14', 'May'), remember = Wd('smugglers14', 'Remember');

  return [
    { id: 'smugglersCaught', from: S('smugglers01') - 0.3, sfx: [[caught - S('smugglers01') + 0.3, 'whoosh', 0.7], [caught - S('smugglers01') + 0.55, 'thud', 0.7]],
      render(t, ctx) {
        // night loading bay: a dark figure lifts a server box into a van; at "caught" a torch beam and police lights hit him
        const T = ctx.T, k = T >= caught ? 1 : 0, kk = ramp(T, caught, caught + 0.15);
        const strobe = k ? (Math.floor((T - caught) * 6) % 2 ? '#d9483b' : '#4a7fc1') : null;
        let s = bg('#1c2236');
        for (let i = 0; i < 22; i++) s += circle(rnd(i) * W, rnd(i + 30) * 110, 2.5, { fill: '#e8e4d0', stroke: 'none', op: 0.6 });
        s += rect(-200, 120, W + 400, 760, { fill: '#3b4158', stroke: 'none' }) + line(-200, 120, W + 200, 120);
        for (let r = 0; r < 19; r++) for (let c = 0; c < 22; c++) s += rect(c * 96 - (r % 2) * 48, 140 + r * 38, 90, 32, { fill: 'none', stroke: 'rgba(0,0,0,0.14)', sw: 2 });
        // roll-up door with warm light inside, crates
        s += rect(240, 300, 560, 580, { fill: '#ffe3a0' }) + rect(240, 300, 560, 300, { fill: '#6b6f80' });
        for (let i = 0; i < 8; i++) s += line(240, 320 + i * 36, 800, 320 + i * 36, { sw: 3, op: 0.5 });
        for (let i = 0; i < 4; i++) s += at({ x: 300 + i * 120, y: 880 }, crate({ w: 110, h: 84, seed: i })) + (i < 3 ? at({ x: 330 + i * 120, y: 796 }, crate({ w: 110, h: 84, seed: i + 4 })) : '');
        s += flat('M240,880 L800,880 L900,1080 L140,1080 Z', '#ffe3a0', 0.18);
        // lamp post
        s += rect(90, 200, 20, 690, { fill: '#2a2932' }) + path('M100,210 Q100,170 160,170 L190,170', { sw: 10 }) + path('M160,170 L220,170 L210,195 L170,195 Z', { fill: '#2a2932' }) + flat('M170,195 L210,195 L320,880 L60,880 Z', '#ffc870', 0.12);
        s += rect(-200, 870, W + 400, 400, { fill: '#262a37', stroke: 'none' }) + line(-200, 870, W + 200, 870);
        for (let i = 0; i < 4; i++) s += path(`M${300 + i * 420},1080 L${420 + i * 380},880`, { stroke: '#e8e4d0', sw: 8, op: 0.35 });
        // van seen from the back, doors open
        s += at({ x: 1420, y: 900 }, vanRear(t));
        // the figure, seen from behind
        const lift = ramp(T, S('smugglers01') - 0.2, caught - 0.2);
        const drop = ramp(T, caught + 0.1, caught + 0.4, ease.in);
        const fx = 1010;
        if (!k) s += at({ x: fx + 160 * lift, y: 750 - 140 * lift }, serverBox({ w: 170, h: 74, seed: 3 }));
        else s += at({ x: fx + 160, y: lerp(610, 900, drop), r: drop * 14 }, serverBox({ w: 170, h: 74, seed: 3 }));
        if (k) s += ellipse(fx + 20, 720, 260, 300, { fill: '#fff3b0', stroke: 'none', op: 0.35 * kk }) + ellipse(fx + 20, 960, 230, 50, { fill: '#fff3b0', stroke: 'none', op: 0.3 * kk });
        s += floorShadow(fx, 960, 110) + at({ x: fx, y: 960 + (k ? shake(T, caught, 6) : 0), s: 1.15 }, person(shadowCfg(0), { view: 'back', breath: Math.sin(t * 2), armL: k ? 'up' : [80, lerp(-250, -360, lift)], armR: k ? 'up' : [150, lerp(-220, -360, lift)], bob: k ? -8 * kk : 0 }));
        if (k) {
          s += flat(`M-200,-100 L120,-100 L${fx + 200},${560} L${fx - 160},${900} Z`, '#fff3b0', 0.14 * kk);
          s += rect(-200, -200, W + 400, H + 400, { fill: strobe, stroke: 'none', op: 0.09 });
        }
        return push(t, ctx.dur, 1.05, fx, 650)(s);
      } },
    { id: 'smugglersTrick', from: S('smugglers02') - 0.15, sfx: [[0.4, 'pop', 0.5], [order - S('smugglers02') + 0.15, 'pop', 0.6], [dc - S('smugglers02') + 0.15, 'whoosh', 0.5], [friendly - S('smugglers02') + 0.15, 'pop', 0.7]],
      render(t, ctx) {
        // the trick, drawn on a pinned map: order from America, send it somewhere friendly
        const T = ctx.T;
        let s = worldMap({ t: T });
        s += at({ x: MAP.usa[0], y: MAP.usa[1], s: pop(T, S('smugglers02') + 0.2, 0.35) }, mapPin());
        s += arcPath(MAP.usa, MAP.malaysia, 300, ramp(T, dc, friendly + 0.2));
        const p = arcAt(MAP.usa, MAP.malaysia, 300, ramp(T, dc, friendly + 0.2));
        if (T > dc && T < friendly + 0.25) s += at({ x: p[0], y: p[1] - 10, s: 0.5 }, at({ x: -62 }, crate({ seed: 1 })));
        s += at({ x: MAP.malaysia[0] - 10, y: MAP.malaysia[1] + 20, s: 0.6 * pop(T, friendly, 0.4) }, dataCenter() + at({ x: 60, y: -136 }, friendlyFlag({ t: T })));
        // the order sheet
        s += at({ x: 300, y: 600, r: -6, s: pop(T, order, 0.4) * 0.8 }, rect(-150, -110, 300, 220, { fill: '#fffdf6', sw: 5 }) + text('ORDER', 0, -50, { size: 52, font: 'print', weight: 700 }) +
          text('200 servers', 0, 20, { size: 50, font: 'hand', weight: 700, fill: '#2a3a8a' }) + line(-110, 66, 110, 66, { sw: 4, stroke: C.grey2 }));
        return push(t, ctx.dur, 1.07, 900, 520)(s);
      } },
    { id: 'smugglersPaperwork', from: fill - 0.2, sfx: [[0.3, 'scribble', 0.7], [paperwork - fill + 0.75, 'stamp', 0.8]],
      render(t, ctx) {
        // close-up: the export form fills itself in and gets its stamp
        const T = ctx.T, f = ramp(T, fill, paperwork + 0.45, ease.linear), st = pop(T, paperwork + 0.55, 0.25);
        let s = bg('#a8774e');
        for (let i = 0; i < 9; i++) s += path(`M-200,${80 + i * 120} q500,${20 - i * 4} 1000,0 t1200,0`, { sw: 4, stroke: 'rgba(0,0,0,0.12)' });
        s += at({ x: 330, y: 760, r: -14 }, rect(-170, -220, 340, 440, { fill: '#fbf8f0', sw: 5 }) + text('INVOICE', 0, -150, { size: 50, font: 'print', weight: 700 }));
        s += at({ x: 1600, y: 380 }, ellipse(0, 70, 110, 30, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-90, -80, 180, 150, { fill: '#fbf8f0', r: 20 }) + path('M90,-50 C150,-50 150,30 90,30', { sw: 12 }) + ellipse(0, -80, 90, 20, { fill: '#5c3a26', sw: 5 }));
        s += at({ x: 960, y: 560 + shake(T, paperwork + 0.55, 6), s: 1.0, r: 2 }, exportForm({ fill: f, stamp: st }));
        // the pen, held by an ink arm line coming in from the right
        const px = 960 - 250 + 520 * ((f * 3) % 1), py = 560 - 190 + 150 * Math.min(2, Math.floor(f * 3)) + 60;
        if (f < 1) s += path(`M${W + 40},${H + 40} Q${px + 300},${py + 200} ${px + 30},${py - 10}`, { sw: 12 }) + at({ x: px, y: py, r: 40 }, rect(-8, -120, 16, 120, { fill: C.blue, sw: 4 }) + path('M-8,0 L0,22 L8,0 Z', { fill: INK, sw: 3 }));
        return push(t, ctx.dur, 1.05, 960, 560)(s);
      } },
    { id: 'smugglersLand', from: wait - 0.15, sfx: [[land - wait + 0.15, 'thud', 0.7], [land - wait + 0.3, 'thud', 0.5]],
      render(t, ctx) {
        // boxes float down on parachutes and land at the friendly data centre
        const T = ctx.T, [mx, my] = MAP.malaysia;
        let s = worldMap({ t: T }) + at({ x: mx - 10, y: my + 20, s: 0.6 }, dataCenter() + at({ x: 60, y: -136 }, friendlyFlag({ t: T })));
        [[-150, 0, 0], [120, 0.25, 1], [-20, -0.2, 2]].forEach(([dx, dt, sd]) => {
          const k = ramp(T, wait - 0.1 + dt, land + dt, ease.outQuad), y = lerp(my - 560, my + 30, k);
          s += at({ x: mx + dx + wob(T, 1.4, sd) * 20 * (1 - k), y, s: 0.45 }, parachuteCrate({ sway: wob(T, 1.2, sd) * 10 * (1 - k), chute: 1 - ramp(T, land + dt + 0.1, land + dt + 0.4), seed: sd }));
        });
        return cam({ zoom: tween(t, 0, ctx.dur, 2.0, 2.15), fx: mx, fy: my - 150 }, s);
      } },
    { id: 'smugglersCounter', from: S('smugglers03') - 0.2, sfx: [[0.3, 'ding', 0.5]],
      render(t, ctx) { return push(t, ctx.dur, 1.04, 1100, 540)(hall(ctx, t)) + lineSub(ctx, ['smugglers03'], { y: 1010 }); } },
    { id: 'smugglersManager', from: S('smugglers04') - 0.15,
      render(t, ctx) { return cam({ zoom: tween(t, 0, ctx.dur, 1.9, 2.0), fx: 700, fy: 560 }, hall(ctx, t)) + lineSub(ctx, ['smugglers04'], { y: 1010 }); } },
    { id: 'smugglersClerk', from: S('smugglers05') - 0.15,
      render(t, ctx) { return cam({ zoom: tween(t, 0, ctx.dur, 1.9, 2.0), fx: 1440, fy: 520 }, hall(ctx, t)) + lineSub(ctx, ['smugglers05'], { y: 1010 }); } },
    { id: 'smugglersAfter', from: S('smugglers06') - 0.15,
      render(t, ctx) { return cam({ zoom: tween(t, 0, ctx.dur, 1.25, 1.4), fx: 1060, fy: 560 }, hall(ctx, t)) + lineSub(ctx, ['smugglers06'], { y: 1010 }); } },
    { id: 'smugglersMoved', from: S('smugglers07') - 0.15, sfx: [[moved - S('smugglers07') + 0.15, 'whoosh', 0.7], [moved - S('smugglers07') + 0.6, 'pop', 0.6]],
      render(t, ctx) {
        // the boxes move again: a crate slides off the edge of the map towards a "?"
        const T = ctx.T, a = [MAP.malaysia[0], MAP.malaysia[1] - 30], b = [2010, 250], k = ramp(T, moved - 0.25, moved + 0.55, ease.inOut);
        let s = worldMap({ t: T }) + rect(W - 64, -200, 400, H + 400, { fill: '#cdbfa3', stroke: 'none' }) + rect(1780, 30, 6, H - 88, { fill: 'rgba(0,0,0,0.1)', stroke: 'none' });
        s += at({ x: MAP.malaysia[0] - 10, y: MAP.malaysia[1] + 20, s: 0.6 }, dataCenter() + at({ x: 60, y: -136 }, friendlyFlag({ t: T })));
        s += arcPath(a, b, 120, k);
        const p = arcAt(a, b, 120, k);
        s += at({ x: p[0], y: p[1], s: 0.55, r: k * 20 }, at({ x: -62 }, crate({ seed: 3 })));
        s += at({ x: 2040, y: 210, s: pop(T, moved + 0.35, 0.4) }, text('?', 0, 50, { size: 190, font: 'marker', fill: C.red, outline: '#fbf8f0', ow: 20 }));
        return cam({ zoom: tween(t, 0, ctx.dur, 1.45, 1.55), fx: 1520, fy: 430 }, s);
      } },
    // the four cases: one split screen, filled panel by panel; the camera flies into each panel
    { id: 'smugglersSingapore', from: S0 - 0.25, punch: false, sfx: [[0.1, 'whoosh', 0.5], [Wd('smugglers08', 'police') - S0 + 0.35, 'pop', 0.6], [Wd('smugglers08', 'lying') - S0 + 0.25, 'scribble', 0.7]],
      render(t, ctx) { return caseWall(ctx); } },
    { id: 'smugglersTexas', from: S1 - 0.12, punch: false, sfx: [[0.05, 'whoosh', 0.5], [Wd('smugglers09', 'guilty') - S1 + 0.12, 'thud', 0.5], [Wd('smugglers09', 'hundred') - S1 + 0.12, 'cash', 0.6]],
      render(t, ctx) { return caseWall(ctx); } },
    { id: 'smugglersTexasLabel', from: LABEL, sfx: [[Wd('smugglers09', 'peeled') - LABEL, 'swish', 0.8], [Wd('smugglers09', 'replaced') - LABEL + 0.15, 'stamp', 0.9], [Wd('smugglers09', 'exist') - LABEL, 'pop', 0.5]],
      render(t, ctx) { return caseWall(ctx); } },
    { id: 'smugglersFlorida', from: S2 - 0.12, punch: false, sfx: [[0.05, 'whoosh', 0.5], [Wd('smugglers10', 'routing') - S2 + 0.12, 'swish', 0.6], [Wd('smugglers10', 'Thailand') - S2 + 0.12, 'pop', 0.5]],
      render(t, ctx) { return caseWall(ctx); } },
    { id: 'smugglersNewYork', from: S3 - 0.12, punch: false, sfx: [[0.05, 'whoosh', 0.5], [Wd('smugglers11', 'server') - S3 + 0.12, 'swish', 0.6], [Wd('smugglers11', 'billion') - S3 + 0.12, 'pop', 0.6]],
      render(t, ctx) { return caseWall(ctx); } },
    { id: 'smugglersGavel', from: GAV, sfx: [[Wd('smugglers11', 'pleaded') + 0.4 - GAV, 'thud', 0.8], [G0 - GAV, 'whoosh', 0.4]],
      render(t, ctx) { return caseWall(ctx); } },
    { id: 'smugglersCount', from: six - 0.1, sfx: [[0.15, 'tick', 0.5], [0.33, 'tick', 0.5], [0.51, 'tick', 0.5], [0.69, 'tick', 0.5], [0.87, 'tick', 0.5], [1.05, 'tick', 0.6], [seventeen - six + 0.1, 'rise', 0.5]],
      render(t, ctx) {
        // dark stage: six case folders, seventeen people charged
        const T = ctx.T, nf = clamp(Math.floor((T - six) / 0.18) + 1, 0, 6), np = clamp(Math.floor((T - seventeen) / 0.055) + 1, 0, 17);
        let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 230} Q${W / 2},${H - 330} 0,${H - 230} Z`, DARK.glow, 0.5) + line(W / 2, 170, W / 2, 900, { stroke: DARK.grid, sw: 6 });
        s += text(String(nf), 520, 330, { font: 'hand', weight: 700, size: 220, fill: DARK.green }) + text('INVESTIGATIONS', 520, 430, { font: 'hand', weight: 700, size: 70, fill: DARK.soft });
        for (let i = 0; i < 6; i++) s += at({ x: 360 + (i % 3) * 160, y: 590 + Math.floor(i / 3) * 150, s: pop(T, six + i * 0.18, 0.3) }, folderIcon());
        s += at({ x: 0, y: 0, op: ramp(T, seventeen - 0.3, seventeen) }, text(String(np), 1400, 330, { font: 'hand', weight: 700, size: 220, fill: DARK.green }) + text('PEOPLE CHARGED', 1400, 430, { font: 'hand', weight: 700, size: 70, fill: DARK.soft }));
        for (let i = 0; i < 17; i++) { const r = Math.floor(i / 6), c = i % 6; s += at({ x: 1400 - 2.5 * 95 + c * 95 + (r === 2 ? 47 : 0), y: 610 + r * 130, s: pop(T, seventeen + i * 0.055, 0.25) }, personIcon({ color: DARK.green })); }
        return push(t, ctx.dur, 1.04)(s);
      } },
    { id: 'smugglersPress', from: Wd('smugglers12', 'And') - 0.2, sfx: [[pos - Wd('smugglers12', 'And') + 0.2, 'tick', 0.6], [pos - Wd('smugglers12', 'And') + 0.5, 'tick', 0.5]],
      render(t, ctx) {
        // the company's press room: Jensen Huang walks up to the lectern
        const T = ctx.T, w0 = Wd('smugglers12', 'through'), k = ramp(T, w0, pos + 0.4, ease.inOut);
        return push(t, ctx.dur, 1.06, 980, 480)(pressRoom(T, t, { walk: lerp(1700, 980, k), walking: k > 0 && k < 1 }));
      } },
    { id: 'smugglersJensen', from: S('smugglers13') - 0.2, sfx: [[0.3, 'tick', 0.4], [1.6, 'tick', 0.4]],
      render(t, ctx) { return push(t, ctx.dur, 1.07, 960, 500)(jensenMic(ctx.T, t, mouth(ctx, 'smugglers13'))) + lineSub(ctx, ['smugglers13'], { y: 1010 }); } },
    { id: 'smugglersRemember', from: S('smugglers14') - 0.1, sfx: [[0.12, 'tick', 0.9], [0.5, 'whoosh', 0.5], [may - S('smugglers14') + 0.1, 'pop', 0.6], [remember - S('smugglers14') + 0.1, 'scribble', 0.8], [remember - S('smugglers14') + 0.9, 'pop', 0.6]],
      render(t, ctx) {
        // freeze-frame: the picture turns grey, becomes a photo pinned to a board beside the May 2025 calendar page; then a red circle
        const T = ctx.T, frozenT = S('smugglers13') + 1.1;
        const pic = `<filter id="smGrey"><feColorMatrix type="saturate" values="0.12"/></filter><g filter="url(#smGrey)">${jensenMic(frozenT, frozenT - S('smugglers13') + 0.2, 0, { freeze: true })}</g>`;
        const k = ramp(t, 0.35, 1.0, ease.inOut), sc = lerp(1, 0.5, k), cx = lerp(W / 2, 760, k), cy = lerp(H / 2, 470, k), rot = lerp(0, -3, k);
        let s = corkWall();
        s += at({ x: 1480, y: 470, s: 1.5 * pop(T, may, 0.35), r: 4 }, wallCalendar({ header: 'MAY', big: '2025', bigSize: 64 }));
        s += at({ x: cx, y: cy, r: rot }, at({ s: sc }, k > 0 ? photoFrame(W, H, at({ x: -W / 2, y: -H / 2 }, pic), { id: 'smPh', border: 26 / Math.max(sc, 0.5) * k + 0.01 }) : at({ x: -W / 2, y: -H / 2 }, pic)));
        // red yarn and pins, then the marker circle
        const r0 = remember, ring = ramp(T, r0, r0 + 0.7, ease.inOut), yarn = ramp(T, r0 + 0.6, r0 + 1.1);
        if (k >= 1) s += at({ x: 760, y: 470 - 270 - 6, s: pop(T, r0 + 0.8, 0.3) }, pushPin()) + at({ x: 1480, y: 230, s: pop(T, may + 0.2, 0.3) }, pushPin({ color: C.blue }));
        if (yarn > 0) s += path(`M760,200 Q${lerp(760, 1480, 0.5)},${280} ${lerp(760, 1480, yarn)},${lerp(200, 230, yarn)}`, { stroke: C.red, sw: 6 });
        if (ring > 0) { const L = 2 * Math.PI * Math.sqrt((560 * 560 + 360 * 360) / 2); s += path('M760,90 C1080,90 1330,250 1320,470 C1310,720 1060,850 760,850 C440,850 190,700 200,470 C210,250 450,100 790,95', { stroke: C.red, sw: 12, dash: `${L * 1.05 * ring} ${L * 2}` }); }
        if (t < 0.3) s += rect(-10, -10, W + 20, H + 20, { fill: '#ffffff', stroke: 'none', op: 0.8 * (1 - t / 0.3) });
        return zoomAt({ zoom: tween(t, 1, ctx.dur, 1, 1.05), fx: 1000, fy: 480 }, s);
      } },
  ];
}

// Camera flash: a small white starburst with a soft halo. f 0..1 = strength.
function flashBurst(x, y, f) { return circle(x, y, 70 * f, { fill: '#fffbe0', stroke: 'none', op: 0.35 * f }) + rays(x, y, 8, 40 + 110 * f, 8, '#fffbe0', f, 0.9 * f) + circle(x, y, 18 + 14 * f, { fill: '#ffffff', stroke: 'none', op: f }); }

// Back of a delivery van with both doors open and boxes inside. Origin = floor centre.
function vanRear(t) {
  let s = ellipse(0, 6, 360, 26, { fill: 'rgba(0,0,0,0.35)', stroke: 'none' });
  s += rect(-280, -560, 560, 520, { fill: '#c8ccd2', r: 30 }) + rect(-230, -500, 460, 420, { fill: '#15141a' });
  for (let i = 0; i < 3; i++) s += rect(-210 + i * 140, -200, 130, 100, { fill: '#a07a4e', sw: 4 }) + (i < 2 ? rect(-150 + i * 140, -290, 130, 90, { fill: '#8a6a44', sw: 4 }) : '');
  s += path('M-230,-500 L-380,-470 L-380,-110 L-230,-80 Z', { fill: '#b9bdc4' }) + path('M230,-500 L380,-470 L380,-110 L230,-80 Z', { fill: '#b9bdc4' });
  s += rect(-360, -440, 100, 120, { fill: '#2a3548', sw: 5 }) + rect(260, -440, 100, 120, { fill: '#2a3548', sw: 5 });
  s += rect(-300, -60, 600, 50, { fill: '#5b5a60', r: 10 }) + circle(-210, -10, 46, { fill: '#2a2932' }) + circle(210, -10, 46, { fill: '#2a2932' }) + rect(-280, -540, 40, 24, { fill: '#d9483b', sw: 4 }) + rect(240, -540, 40, 24, { fill: '#d9483b', sw: 4 });
  return s;
}
