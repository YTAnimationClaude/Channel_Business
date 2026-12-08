// Chapter "customer" (lines customer01-customer18): who Megaspeed is, what it bought, the inspector's visit, and the
// turn into the spy story. Horizontal frame W = 1920, H = 1080. All timing from the narration helper.
// Megaspeed has not been charged: the picture shows questions, taped boxes and investigators, never smuggling.
// The former Megaspeed executive from the newspaper reports is never drawn.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, bg, ramp, tween, keys, ease, pop, popInOut, shake, wob, rnd, clamp, lerp, zoomAt, clipRect } from '../../../engine/core.js';
import { person, idle, talk, blink, tone } from '../../../engine/character.js';
import { lineSub, mouth } from '../../../engine/longform.js';
import { room, mug, paper, stamp } from '../../../engine/props/basics.js';
import { skyline, bigWindow, plant, wallClock, workDesk, execDesk, deskLamp } from '../../../engine/props/office.js';
import { wallCalendar, sparkle } from '../../../engine/props/stagecraft.js';
import { siliconChip } from '../../../engine/props/drama.js';
import { gamepad } from '../../../engine/props/tech.js';
import { inspector, manager, official, sales, jensen, extra } from '../cast.js';
import { DARK, newspaper } from '../props/common.js';
import * as P from '../props/customer.js';

const money = (v, d = 1) => '$' + v.toFixed(d);
const fig = (cfg, pose, T, seed) => person(cfg, { ...idle(T, seed), ...pose });
// slow push-in over the whole shot, about a fixed focus point
const push = (t, ctx, z0, z1, fx, fy, body) => zoomAt({ zoom: tween(t, 0, ctx.dur, z0, z1, ease.inOut), fx, fy }, body);
const sky = (c = '#cfe8f2') => bg(c) + circle(1640, 150, 64, { fill: '#fff2b0', stroke: 'none', op: 0.85 });

// generic figures (nobody real)
const spokes = { skin: C.skin2, hair: 'bun', hairColor: '#3a3942', outfit: { type: 'suit', color: '#4b4f58', shirt: '#fbf8f0', tie: '#34446a' } };
const nvStaff = { skin: C.skin3, hair: 'short', hairColor: '#3a3942', glasses: 'rect', outfit: { type: 'tee', color: '#76b82a', print: false, badge: true } };
const salesBadge = { ...sales, outfit: { ...sales.outfit, badge: true } };

export default function (n) {
  const S = (id) => n.start(id), E = (id) => n.end(id), Wd = (id, w, k) => n.word(id, w, k);
  const B = {
    street: S('customer01') - 0.3, game: Wd('customer02', 'Singapore') - 0.35, rename: Wd('customer02', '2023') - 0.35,
    owner: Wd('customer02', 'November') - 0.3, plaque: S('customer03') - 0.2, giant: S('customer04') - 0.2,
    renting: Wd('customer04', 'Chinese') - 0.3, legal: S('customer05') - 0.2, label: Wd('customer05', 'rules') - 0.3,
    cable: Wd('customer05', 'They') - 0.3, scale: S('customer06') - 0.2, trucks: S('customer07') - 0.2,
    assets: Wd('customer07', 'assets') - 0.3, records: S('customer08') - 0.2, billions: Wd('customer08', 'least') - 0.4,
    chips: Wd('customer08', 'More') - 0.3, paper: S('customer09') - 0.2, flight: Wd('customer09', 'American') - 0.3,
    two: S('customer10') - 0.25, mgr1: S('customer11') - 0.2, insp: S('customer12') - 0.2, mgr2: S('customer13') - 0.2,
    lectern: S('customer14') - 0.2, count: Wd('customer14', 'Nvidia') - 0.3, huang: S('customer15') - 0.25,
    nosell: S('customer16') - 0.2, folder: Wd('customer16', 'And') - 0.25, board: S('customer17') - 0.2, boxes: S('customer18') - 0.2,
  };
  const shots = [];
  const add = (id, from, render, sfx = []) => shots.push({ id, from, render, sfx: sfx.filter(Boolean).map(([a, nm, g]) => [Math.max(0, +(a - from).toFixed(3)), nm, g ?? 0.6]) });
  const DLG = ['customer10', 'customer11', 'customer12', 'customer13'];

  // 1. customer01 "Now meet the customer." A small office squeezed between towers; its lights click on.
  const tMeet = Wd('customer01', 'meet');
  add('customerStreet', B.street, (t, ctx) => {
    const T = ctx.T, lit = T >= tMeet;
    let s = sky() + at({ x: 0, y: 770 }, skyline(W, 430, { seed: 7, tower: false, far: '#bccadb', near: '#9cacc4', litShare: 0.08 }));
    s += at({ x: 190, y: 880 }, P.tower({ w: 360, h: 860, color: '#a9c4d6', seed: 2 })) + at({ x: 520, y: 880 }, P.tower({ w: 220, h: 620, color: '#c9d6c8', seed: 3 }));
    s += at({ x: 1420, y: 880 }, P.tower({ w: 280, h: 700, color: '#d6c9b6', seed: 4 })) + at({ x: 1760, y: 880 }, P.tower({ w: 380, h: 940, color: '#9fb7cf', seed: 5 }));
    s += rect(-10, 880, W + 20, 80, { fill: '#cfc6b4' }) + rect(-10, 958, W + 20, 140, { fill: '#5b5a60' });
    for (let x = -60; x < W; x += 220) s += rect(x, 1012, 110, 12, { fill: '#e9e4d8', stroke: 'none' });
    s += at({ x: 960, y: 880, s: 0.92 }, P.officeFront({ sign: P.signBoard('MEGASPEED', { icon: 'bolt' }), lit }));
    if (lit) s += circle(960, 640, 320 * ramp(T, tMeet, tMeet + 0.3), { fill: '#fff2b0', stroke: 'none', op: 0.25 * (1 - ramp(T, tMeet + 0.2, tMeet + 0.9)) });
    s += at({ x: 380, y: 900 }, P.streetTree({ h: 400, sway: wob(t, 0.8, 1) * 6 })) + at({ x: 1560, y: 900 }, P.streetTree({ h: 360, sway: wob(t, 0.8, 2) * 6 }));
    s += at({ x: 1290, y: 900 }, P.streetLamp({ h: 520 }));
    s += at({ x: tween(t, 0, ctx.dur, -300, W + 300, ease.linear), y: 1040 }, P.car({ color: C.yellow, t }));
    return push(t, ctx, 1, 1.12, 960, 640, s);
  }, [[B.street + 0.4, 'whoosh', 0.25], [tMeet, 'tick', 0.7], [tMeet + 0.05, 'pop', 0.35]]);

  // 2. customer02 "...a branch of a Chinese video game company." The same rooms years earlier: a game studio.
  const tGame = Wd('customer02', 'video');
  add('customerGameCo', B.game, (t, ctx) => {
    const T = ctx.T, k = ramp(T, tGame, tGame + 0.35, ease.out), cheer = T >= tGame + 0.1;
    const pix = (c) => { let g = ''; const m = ['0100010', '0011100', '0110110', '1111111', '1011101']; m.forEach((r, j) => [...r].forEach((q, i) => { if (q === '1') g += rect(-35 + i * 10, -26 + j * 10, 10, 10, { fill: c, stroke: 'none' }); })); return g; };
    const screen = (seed) => (cheer ? circle(0, 0, 40 * k + 8, { fill: '#ffe9a8', stroke: 'none' }) : '') + at({ x: Math.sin(T * 3 + seed) * 18, y: 0 }, pix(seed ? '#e88fa0' : '#8fd14f'));
    let s = room({ wall: '#cbc0d8', floor: '#9c8f7c', floorY: 820 });
    s += at({ x: 960, y: 150 }, P.signBoard('7ROAD', { icon: 'pad', fill: '#a8322b', w: 460, h: 104, size: 68 }));
    s += at({ x: 330, y: 380 }, bigWindow(380, 280, { view: at({ x: -220, y: 150 }, skyline(460, 230, { seed: 4, tower: false, litShare: 0.2 })), cols: 2 }));
    s += at({ x: 1300, y: 400, r: -3 }, P.gamePoster({ kind: 'rocket' })) + at({ x: 1560, y: 380, r: 2 }, P.gamePoster({ kind: 'alien', bgc: '#3a2a4a' }));
    s += at({ x: 1790, y: 820 }, P.arcadeCabinet({ t: T, burst: cheer ? k : 0 }));
    s += at({ x: 110, y: 820 }, plant({ h: 380, sway: wob(t, 1, 3) * 4 }));
    const gamer = (x, cfg, seed, face) => fig(cfg, { legs: false, face, lookX: face, mood: cheer ? 'happy' : 'determined', mouth: cheer ? 'grin' : 'flat',
      armL: cheer ? 'cheer' : [-30, -205], armR: cheer ? 'cheer' : [30, -205], holdR: cheer ? '' : at({ y: 8, s: 0.55 }, gamepad({})), bob: cheer ? Math.abs(Math.sin(T * 9)) * -10 : 0 }, T, seed);
    s += at({ x: 640, y: 975, s: 1.05 }, gamer(0, extra(3), 1, 0.4)) + at({ x: 1290, y: 975, s: 1.05 }, gamer(0, extra(8), 2, -0.4));
    s += at({ x: 700, y: 880, s: 1.3 }, workDesk({ monitorSide: 1, seed: 2 })) + at({ x: 1230, y: 880, s: 1.3 }, workDesk({ monitorSide: -1, seed: 4 }));
    // game screens (drawn over the desks' monitors)
    s += at({ x: 700 + 0.3 * 360 * 1.3, y: 880 - 22 * 1.3 - (26 + 123 / 2 - 6) * 1.3 }, screen(0)) + at({ x: 1230 - 0.3 * 360 * 1.3, y: 880 - 22 * 1.3 - (26 + 123 / 2 - 6) * 1.3 }, screen(1));
    return push(t, ctx, 1, 1.06, 960, 520, s);
  }, [[tGame, 'ding', 0.5], [tGame + 0.1, 'cheer', 0.35]]);

  // 3. customer02 "In 2023 it got a new name." A worker swaps the old game-company sign for MEGASPEED.
  const tUnhook = Wd('customer02', '2023') - 0.05, tName = Wd('customer02', 'name') - 0.12;
  add('customerRename', B.rename, (t, ctx) => {
    const T = ctx.T;
    let s = sky() + at({ x: 60, y: 1010 }, P.tower({ w: 300, h: 980, color: '#a9c4d6', seed: 8, door: false })) + at({ x: 1760, y: 1010 }, P.tower({ w: 420, h: 1000, color: '#d6c9b6', seed: 9, door: false }));
    s += rect(-10, 1010, W + 20, 100, { fill: '#cfc6b4' });
    s += at({ x: 820, y: 1010, s: 1.35 }, P.officeFront({ sign: '', lit: true }));
    const sx = 820, sy = 1010 - 440 * 1.35, sw = 560 * 1.35;
    // old sign swings down from its left bolt, then drops away
    if (T < tUnhook + 1.2) {
      const r = tween(T, tUnhook, tUnhook + 0.4, 0, 62, ease.in) + (T > tUnhook + 0.4 ? Math.sin((T - tUnhook) * 14) * 4 * (1 - ramp(T, tUnhook + 0.4, tUnhook + 0.7)) : 0);
      const drop = 900 * ease.in(ramp(T, tUnhook + 0.62, tUnhook + 1.05, ease.linear));
      s += at({ x: sx - sw / 2 + 24, y: sy + drop }, at({ r }, at({ x: sw / 2 - 24, s: 1.35 }, P.signBoard('7ROAD', { icon: 'pad', fill: '#a8322b' }))));
    }
    const k = pop(T, tName, 0.4);
    if (k > 0) s += at({ x: sx, y: sy, s: 1.35 * k }, P.signBoard('MEGASPEED', { icon: 'bolt' }));
    if (T > tName) for (let i = 0; i < 4; i++) { const q = popInOut(T, tName + 0.1 + i * 0.08, tName + 0.9 + i * 0.08); if (q > 0) s += at({ x: sx + [-420, 400, -300, 330][i], y: sy + [-70, -60, 70, 80][i], s: q }, sparkle(30)); }
    s += at({ x: 1330, y: 1010 }, P.ladder({ h: 470 }));
    const happy = T > tName + 0.2;
    s += at({ x: 1335, y: 728, s: 0.95 }, fig(extra(5), { face: -0.5, lookX: -1, lookY: -0.5, mood: happy ? 'happy' : 'determined', armL: [-170, -300], armR: [70, -150], legs: true }, T, 5));
    return push(t, ctx, 1.02, 1.07, 900, 520, s);
  }, [[tUnhook, 'swish', 0.5], [tUnhook + 1.05, 'thud', 0.5], [tName, 'pop', 0.7], [tName + 0.1, 'sparkle', 0.4]]);

  // 4. customer02 "That November, it got a new owner." Keys change hands; two generic figures seen from behind.
  const tKey = Wd('customer02', 'owner') - 0.6;
  add('customerOwner', B.owner, (t, ctx) => {
    const T = ctx.T, k = ramp(T, tKey, tKey + 0.5, ease.inOut);
    let s = sky('#d6eaf0') + at({ x: 120, y: 1000 }, P.tower({ w: 340, h: 900, color: '#c9d6c8', seed: 11, door: false })) + at({ x: 1800, y: 1000 }, P.tower({ w: 360, h: 960, color: '#a9c4d6', seed: 12, door: false }));
    s += rect(-10, 1000, W + 20, 100, { fill: '#cfc6b4' });
    s += at({ x: 960, y: 1000, s: 1.5 }, P.officeFront({ sign: P.signBoard('MEGASPEED', { icon: 'bolt' }), lit: true, blinds: 0.5 }));
    const handL = [640 + 150 * 1.55, 1230 - 250 * 1.55], handR = [1280 - 150 * 1.55, 1230 - 250 * 1.55];
    const giveArm = T < tKey + 0.7 ? [150, -250] : [96, -132], takeArm = T > tKey - 0.35 ? [-150, -250] : [-96, -132];
    s += at({ x: 640, y: 1230, s: 1.55 }, fig({ ...extra(2), outfit: { type: 'suit', color: '#5b5a60', tie: '#8a3a34' } }, { view: 'back', legs: false, armR: giveArm, tilt: 4 }, T, 7));
    s += at({ x: 1280, y: 1230, s: 1.55 }, fig({ ...extra(4), outfit: { type: 'jacket', color: '#34446a' } }, { view: 'back', legs: false, armL: takeArm, tilt: -3 }, T, 8));
    const kx = lerp(handL[0], handR[0], k), ky = lerp(handL[1], handR[1], k) - Math.sin(Math.PI * k) * 90;
    s += at({ x: kx, y: ky, s: 1.3 }, P.keyRing({ swing: Math.sin(T * 6) * 12 * (1 - ramp(T, tKey + 0.5, tKey + 1.4)) }));
    return push(t, ctx, 1, 1.06, 960, 760, s);
  }, [[tKey, 'swish', 0.4], [tKey + 0.5, 'ding', 0.45]]);

  // 5. customer03 "And days later... it became an official Nvidia cloud partner." The plaque goes up on the wall.
  const tOfficial = Wd('customer03', 'official'), tPartner = Wd('customer03', 'partner');
  add('customerPlaque', B.plaque, (t, ctx) => {
    const T = ctx.T, lift = ramp(T, tOfficial - 0.7, tOfficial, ease.out), up = T >= tOfficial;
    const flip = ramp(T, B.plaque + 0.2, B.plaque + 0.9, ease.linear), cheer = T > tPartner - 0.1;
    let s = room({ wall: '#dfe6e3', floor: '#b08a62', floorY: 900 });
    s += at({ x: 250, y: 380 }, bigWindow(320, 330, { view: at({ x: -200, y: 170 }, skyline(420, 300, { seed: 5, tower: false, litShare: 0.15 })), cols: 2 }));
    s += at({ x: 110, y: 900 }, plant({ h: 360, sway: wob(t, 1, 3) * 4 }));
    s += at({ x: 1650, y: 210, s: 0.9 }, wallCalendar({ header: 'NOV', big: '14', prev: ' ', flip: flip > 0 && flip < 1 ? (flip * 3) % 1 : 0, color: '#3f7a2c' }));
    s += at({ x: 1650, y: 520 }, wallClock(T * 6, { r: 70 }));
    s += at({ x: 1820, y: 900, s: 0.95 }, P.serverRack({ t: T, seed: 2 }));
    s += circle(1000, 250, 9, { fill: C.grey4, sw: 3 });
    const py = lerp(720, 430, lift) + (up ? shake(T, tOfficial, 6, 0.3) : 0);
    s += at({ x: 1000, y: py, s: up ? 1 + 0.06 * (1 - ramp(T, tOfficial, tOfficial + 0.3)) : 1 }, P.partnerPlaque({ shine: T > tPartner ? ramp(T, tPartner, tPartner + 0.7) : 0 }));
    if (T > tPartner) for (let i = 0; i < 4; i++) { const q = popInOut(T, tPartner + i * 0.1, tPartner + 1.1 + i * 0.1); if (q > 0) s += at({ x: 1000 + [-330, 330, -300, 310][i], y: 430 + [-160, -150, 150, 160][i], s: q }, sparkle(34)); }
    const handY = lerp(720, 470, lift);
    s += at({ x: 1400, y: 940, s: 1.1 }, fig(extra(1), { face: -0.5, lookX: -1, lookY: -0.6, mood: up ? 'happy' : 'determined', armL: [(1280 - 1400) / 1.1, (handY - 940) / 1.1], armR: cheer ? 'cheer' : 'hip', stride: 0.2 }, T, 3));
    s += at({ x: 600, y: 940, s: 1.05 }, fig(extra(12), { face: 0.5, lookX: 1, lookY: -0.4, mood: cheer ? 'happy' : 'neutral', mouth: cheer ? 'grin' : undefined, armL: cheer ? 'cheer' : 'down', armR: cheer ? 'cheer' : 'chin' }, T, 4));
    return push(t, ctx, 1, 1.08, 1000, 440, s);
  }, [[B.plaque + 0.2, 'swish', 0.3], [tOfficial, 'thud', 0.6], [tPartner, 'sparkle', 0.5], [tPartner + 0.1, 'cheer', 0.3]]);

  // 6. customer04 "Its big customer, according to several reports, was a unit of Alibaba." Pull out from the tiny office to a giant.
  const tBig = Wd('customer04', 'customer'), tReports = Wd('customer04', 'several'), tAli = Wd('customer04', 'Alibaba');
  add('customerGiant', B.giant, (t, ctx) => {
    const T = ctx.T, pull = ramp(T, tBig, tBig + 1.4, ease.inOut);
    let s = sky('#d3e8f0') + at({ x: 0, y: 960 }, skyline(W, 380, { seed: 12, tower: false, far: '#c4cfdc', near: '#a7b4c8', litShare: 0.05 }));
    s += at({ x: 820, y: 960 }, P.tower({ w: 230, h: 520, color: '#d6c9b6', seed: 21 })) + at({ x: 1800, y: 960 }, P.tower({ w: 260, h: 600, color: '#c9d6c8', seed: 22 }));
    s += at({ x: 1360, y: 960 }, P.tower({ w: 560, h: 860, color: '#b8cbe0', seed: 23, lit: 0.35 }));
    const nk = pop(T, tAli - 0.1, 0.4);
    if (nk > 0) s += at({ x: 1360, y: 172, s: nk }, rect(-266, -52, 532, 104, { fill: '#fbf8f0', r: 12, sw: 6 }) + text('ALIBABA', 0, 28, { font: 'print', weight: 700, size: 80, fill: C.orange, ls: 5 }));
    s += rect(-10, 960, W + 20, 130, { fill: '#5b5a60' }) + rect(-10, 950, W + 20, 18, { fill: '#cfc6b4' });
    s += at({ x: 430, y: 960, s: 0.6 }, P.officeFront({ sign: P.signBoard('MEGASPEED', { icon: 'bolt' }), lit: true }));
    s += at({ x: 160, y: 965 }, P.streetTree({ h: 300 })) + at({ x: 640, y: 965, s: 0.8 }, P.streetLamp({}));
    // the deal: a dotted line from the tower to the little office, with a contract riding on it
    const dk = ramp(T, tAli + 0.4, tAli + 1.2, ease.inOut);
    if (dk > 0) {
      const p0 = [1090, 560], p1 = [560, 640], c = [820, 330];
      const bez = (u) => [(1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * c[0] + u * u * p1[0], (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * c[1] + u * u * p1[1]];
      let d = `M${p0[0]},${p0[1]}`; for (let i = 1; i <= 20; i++) { const q = bez(dk * i / 20); d += ` L${q[0].toFixed(1)},${q[1].toFixed(1)}`; }
      s += path(d, { stroke: INK, sw: 6, dash: '4 16' });
      const q = bez(dk); s += at({ x: q[0], y: q[1], r: -8, s: 0.45 }, paper(150, 190, { lines: 4 }));
    }
    // "several reports": three newspapers flutter in and out
    for (let i = 0; i < 3; i++) {
      const k = popInOut(T, tReports + i * 0.16, tAli - 0.2 + i * 0.05);
      if (k > 0) s += at({ x: [300, 640, 980][i], y: [230, 190, 240][i], r: [-8, 4, -3][i], s: 0.55 * k }, newspaper({ head: ' ', name: 'THE DAILY PAPER' }));
    }
    const z = lerp(1.7, 1.0, pull), fx = lerp(430, 960, pull), fy = lerp(720, 540, pull);
    return zoomAt({ zoom: z * tween(t, 0, ctx.dur, 1, 1.03), fx, fy }, s);
  }, [[tBig, 'whoosh', 0.45], [tReports, 'swish', 0.4], [tAli - 0.1, 'pop', 0.7], [tAli + 0.4, 'scribble', 0.4]]);

  // 7. customer04 "A Chinese tech giant, renting American chips that sat in Malaysia." Split screen joined by a cable.
  const tRent = Wd('customer04', 'renting'), tChips = Wd('customer04', 'chips'), tMy = Wd('customer04', 'Malaysia');
  add('customerRenting', B.renting, (t, ctx) => {
    const T = ctx.T;
    const [dl, idl] = clipRect(0, 0, 952, H), [dr, idr] = clipRect(968, 0, 952, H);
    // left: inside the tech giant
    let L = room({ wall: '#f0e2cc', floor: '#a8906e', floorY: 840 }) + rect(-10, 300, 970, 26, { fill: C.orange, stroke: 'none' });
    L += at({ x: 300, y: 130 }, P.signBoard('ALIBABA', { fill: C.orange, w: 380, h: 90, size: 56 }));
    L += at({ x: 640, y: 520 }, bigWindow(420, 300, { view: at({ x: -240, y: 160 }, skyline(500, 300, { seed: 9, tower: false, litShare: 0.3 })), cols: 2 }));
    L += at({ x: 130, y: 840 }, plant({ h: 340 }));
    L += at({ x: 420, y: 960, s: 1.15 }, fig(extra(7), { legs: false, face: 0.4, lookX: 0.6, lookY: 0.4, mood: T > tChips ? 'happy' : 'neutral', armL: [-20, -190], armR: [60, -196] }, T, 9));
    const busy = ramp(T, tRent, tRent + 2.4, ease.linear);
    L += at({ x: 470, y: 860 }, rect(-330, 0, 660, 30, { fill: '#8a5a3c', sw: 6 }) + rect(-300, 30, 600, 200, { fill: '#6e3f26', sw: 6 }));
    L += at({ x: 560, y: 860, s: 1.1 }, P.laptop({ content: rect(-90, -8, 180, 22, { fill: '#2c4a78', sw: 4 }) + rect(-90, -8, 180 * busy, 22, { fill: '#8fd14f', stroke: 'none' }) + rect(-90, -8, 180, 22, { sw: 4 }) }));
    // right: the data hall in Malaysia
    let R = P.dataHallBack({ floorY: 900 });
    R += at({ x: 1440, y: 200 }, bigWindow(520, 170, { sky: '#bfe3f2', cols: 3, transom: false, view: at({ x: 120, y: 120 }, P.palm({ h: 220, sway: wob(t, 1.2, 2) * 6 })) + at({ x: -160, y: 120, s: 0.8 }, P.palm({ h: 200, lean: -14 })) + circle(-30, -30, 34, { fill: '#fff2b0', stroke: 'none' }) }));
    for (const [x, sd] of [[1120, 1], [1360, 2], [1600, 3], [1840, 4]]) R += at({ x, y: 900 }, P.serverRack({ t: T, seed: sd }));
    const g = ramp(T, tChips, tChips + 0.4);
    if (g > 0) R += at({ x: 1360, y: 640, s: 0.5 * pop(T, tChips, 0.4) }, siliconChip({ w: 160, glow: g }));
    let s = dl + dr + at({ clip: idl }, L) + at({ clip: idr }, R);
    // the cable across both panels, with data running both ways
    const pts = [[600, 880], [600, 990], [1120, 990], [1120, 900]];
    s += path('M600,880 L600,990 L1120,990 L1120,900', { sw: 18 }) + path('M600,880 L600,990 L1120,990 L1120,900', { sw: 8, stroke: C.grey4 });
    if (T > tRent) s += P.cablePulses(pts, (T - tRent) * 0.6, { n: 4 }) + P.cablePulses(pts.slice().reverse(), (T - tRent) * 0.5 + 0.3, { n: 3, color: '#ffe9a8' });
    s += rect(952, -10, 16, H + 20, { fill: INK, stroke: 'none' });
    return push(t, ctx, 1, 1.04, 960, 540, s);
  }, [[tRent, 'whoosh', 0.4], [tChips, 'sparkle', 0.4], [tMy, 'swish', 0.25]]);

  // 8. customer05 "And here is the strange part. At the time, that could be perfectly legal." Inside the data hall.
  const tStrange = Wd('customer05', 'strange'), tLegal = Wd('customer05', 'legal');
  add('customerLegal', B.legal, (t, ctx) => {
    const T = ctx.T, dim = 0.22 * popInOut(T, tStrange - 0.1, tLegal - 0.6, 0.3), ok = T >= tLegal - 0.05;
    let s = P.dataHallBack({ floorY: 900 });
    s += at({ x: 1580, y: 330 }, bigWindow(380, 260, { cols: 2, view: at({ x: 60, y: 140 }, P.palm({ h: 240, sway: wob(t, 1.2, 4) * 6 })) + circle(-90, -60, 36, { fill: '#fff2b0', stroke: 'none' }) }));
    for (const [x, sd] of [[180, 5], [420, 6], [900, 8], [1140, 9]]) s += at({ x, y: 900 }, P.serverRack({ t: T, seed: sd }));
    // the open rack in the middle, its chip glowing
    s += at({ x: 660, y: 900 }, P.serverRack({ t: T, seed: 7, body: '#34333d' }));
    s += at({ x: 660, y: 640 }, rect(-80, -70, 160, 140, { fill: '#1c1b22', r: 6 }) + at({ s: 0.55 }, siliconChip({ w: 140, glow: 0.5 + 0.3 * Math.sin(T * 3) })));
    s += path('M755,370 L840,330 L840,900 L755,900 Z', { fill: '#4b4a55' });
    s += at({ x: 1290, y: 930, s: 1.0 }, fig(extra(9), { face: -0.5, lookX: -1, mood: ok ? 'happy' : T > tStrange ? 'worried' : 'neutral', armR: !ok && T > tStrange ? 'head' : 'down', armL: ok ? 'shrug' : 'down' }, T, 11));
    if (T > tStrange && !ok) s += at({ x: 1340, y: 380, s: pop(T, tStrange + 0.1, 0.35) }, circle(0, 0, 50, { fill: '#fffdf6' }) + text('?', 0, 26, { font: 'marker', size: 72 }));
    const ck = pop(T, tLegal - 0.05, 0.4);
    if (ck > 0) s += at({ x: 1290, y: 330, s: ck }, circle(0, 0, 90, { fill: C.green }) + path('M-42,4 L-12,34 L44,-30', { stroke: '#fbf8f0', sw: 18 }));
    if (dim) s += rect(-10, -10, W + 20, H + 20, { fill: '#0f1a12', stroke: 'none', op: dim });
    return push(t, ctx, 1, 1.08, 760, 560, s);
  }, [[tStrange, 'rise', 0.35], [tLegal - 0.05, 'ding', 0.7]]);

  // 9. customer05 "The rules watched where a chip was shipped." The rules (an official) read only the shipping label.
  const tShipped = Wd('customer05', 'shipped');
  add('customerLabel', B.label, (t, ctx) => {
    const T = ctx.T;
    let s = rect(-10, -10, W + 20, 900, { fill: '#a9b4b8' });
    for (let x = 0; x < W; x += 40) s += line(x, 0, x, 900, { sw: 3, stroke: 'rgba(0,0,0,0.1)' });
    s += rect(1500, 120, 420, 780, { fill: '#8d969a', sw: 6 }); for (let y = 150; y < 900; y += 36) s += line(1500, y, 1920, y, { sw: 3, op: 0.35 });
    s += rect(-10, 900, W + 20, 200, { fill: '#8d8a86' }) + line(-10, 900, W + 10, 900);
    s += at({ x: 120, y: 900 }, P.pallet({ w: 300 })) + at({ x: 120, y: 850, s: 0.8 }, P.carton({ seed: 4 }));
    s += at({ x: 1180, y: 1010 }, P.carton({ w: 700, h: 500, seed: 2, label: false }));
    s += at({ x: 1150, y: 720 }, P.shippingLabel({ tick: pop(T, tShipped - 0.05, 0.4) }));
    const sweep = Math.sin(T * 2.2) * 8;
    s += at({ x: 690, y: 1060, s: 1.45 }, fig(official, { legs: false, face: 0.5, lookX: 1, lookY: -0.2, mood: 'determined', armR: [210, -252 + sweep * 0.3], holdR: P.magnifier({ r: 62 }), armL: [-40, -196], holdL: at({ x: 10, y: -10, s: 0.45, r: -8 }, P.ruleBook({})) }, T, 12));
    return push(t, ctx, 1, 1.06, 1050, 640, s);
  }, [[tShipped - 0.05, 'ding', 0.6]]);

  // 10. customer05 "They said far less about who could use it from the other side of a cable." The chapter's analogy:
  // the rules stare at the label on the shore; the chip is used from far away, through a cable under the sea.
  const tWho = Wd('customer05', 'who'), tOther = Wd('customer05', 'other');
  add('customerCable', B.cable, (t, ctx) => {
    const T = ctx.T;
    let s = sky('#d3ecf4') + ellipse(400, 140, 120, 34, { fill: '#fbf8f0', stroke: 'none', op: 0.8 }) + ellipse(1250, 110, 150, 38, { fill: '#fbf8f0', stroke: 'none', op: 0.8 });
    // sea, seabed
    s += rect(560, 540, 960, 560, { fill: '#2c6e8f', stroke: 'none' }) + rect(560, 540, 960, 120, { fill: '#3d86a8', stroke: 'none', op: 0.6 });
    s += path(`M560,540 ${Array.from({ length: 12 }, (_, i) => `q40,${-14 + Math.sin(T * 2 + i) * 4} 80,0`).join(' ')}`, { stroke: '#e8f4f8', sw: 6 });
    s += path('M560,960 Q960,900 1500,960 L1500,1100 L560,1100 Z', { fill: '#d9c08a' });
    for (const [x, sd] of [[760, 1], [900, 2], [1200, 3], [1360, 4]]) s += at({ x, y: 950 - (x > 1000 ? 6 : 0) }, P.seaweed({ h: 130 + sd * 15, t: T, seed: sd }));
    s += at({ x: 700 + ((T * 70) % 900), y: 760 }, P.fish({ s: 0.9 })) + at({ x: 1450 - ((T * 50) % 900), y: 650 }, at({ sx: -1 }, P.fish({ color: C.yellow, s: 0.7 })));
    // left shore: the data hall, the crate, the rules
    s += path('M-20,520 L600,520 L640,1100 L-20,1100 Z', { fill: '#b89a6a' }) + path('M-20,520 L600,520', { stroke: '#76b82a', sw: 18 }) + path('M-20,520 L600,520 L640,1100');
    s += at({ x: 250, y: 520 }, rect(-160, -250, 320, 250, { fill: '#e3ded2' }) + rect(-170, -270, 340, 30, { fill: '#8d8a86' }) + rect(-120, -200, 240, 140, { fill: '#2a2932', sw: 5 }) +
      [-80, -20, 40, 100].map((x, i) => rect(x - 22, -190, 44, 120, { fill: '#3a3942', sw: 3 }) + circle(x - 8, -170 + (i % 2) * 30, 5, { fill: '#8fd14f', stroke: 'none' })).join(''));
    s += at({ x: 70, y: 520 }, P.palm({ h: 260, sway: wob(t, 1, 1) * 5 }));
    s += at({ x: 440, y: 520, s: 0.5 }, P.carton({ w: 220, h: 170, seed: 3, label: false })) + at({ x: 425, y: 468, s: 0.3 }, P.shippingLabel({ tick: 1 }));
    s += at({ x: 560, y: 520, s: 0.55 }, fig(official, { face: -0.6, lookX: -1, lookY: 0.6, mood: 'determined', armL: [-130, -190], holdL: at({ r: 200 }, P.magnifier({ r: 46 })), armR: [40, -196], holdR: at({ s: 0.4, r: 8 }, P.ruleBook({})) }, T, 13));
    // right shore: someone far away using the chip from a laptop
    s += path('M1520,1100 L1480,500 L1940,500 L1940,1100 Z', { fill: '#a88d63' }) + path('M1480,500 L1940,500', { stroke: '#76b82a', sw: 18 }) + path('M1520,1100 L1480,500 L1940,500');
    s += at({ x: 1720, y: 500 }, rect(-190, -260, 380, 260, { fill: '#f0e2cc' }) + path('M-210,-250 L0,-350 L210,-250 Z', { fill: '#a8322b' }) + rect(-150, -210, 300, 170, { fill: '#ffe9a8', sw: 6 }));
    s += at({ x: 1700, y: 540, s: 0.5 }, fig(extra(10), { legs: false, face: 0.3, lookY: 0.5, mood: 'happy', armL: [-30, -196], armR: [40, -196] }, T, 14));
    s += at({ x: 1720, y: 460 }, rect(-150, 0, 300, 40, { fill: '#8a5a3c', sw: 5 })) + at({ x: 1745, y: 462, s: 0.45 }, P.laptop({ screen: '#2c4a78', content: circle(0, 0, 24, { fill: '#8fd14f', stroke: 'none', op: 0.6 + 0.4 * Math.sin(T * 6) }) }));
    // the cable
    const pts = [[330, 520], [330, 720], [610, 820], [700, 950], [1400, 950], [1500, 800], [1640, 640], [1660, 500]];
    const d = 'M' + pts.map(p => p.join(',')).join(' L');
    s += path(d, { sw: 20 }) + path(d, { sw: 9, stroke: C.grey4 });
    s += P.cablePulses(pts, T * 0.35, { n: 6 }) + P.cablePulses(pts.slice().reverse(), T * 0.3 + 0.5, { n: 4, color: '#ffe9a8', r: 9 });
    const z = keys(T, [[B.cable, 1.55], [tWho - 0.35, 1.4], [tWho + 0.5, 1.0], [tOther - 0.2, 1.0], [tOther + 0.7, 1.45]]);
    const fx = keys(T, [[B.cable, 420], [tWho - 0.35, 420], [tWho + 0.5, 960], [tOther - 0.2, 960], [tOther + 0.7, 1690]]);
    const fy = keys(T, [[B.cable, 430], [tWho - 0.35, 430], [tWho + 0.5, 560], [tOther - 0.2, 560], [tOther + 0.7, 440]]);
    return zoomAt({ zoom: z, fx, fy }, s);
  }, [[Wd('customer05', 'They'), 'whoosh', 0.3], [tWho, 'whoosh', 0.45], [tOther, 'whoosh', 0.45], [tOther + 0.6, 'ding', 0.35]]);

  // 11. customer06 "So was Megaspeed a smuggler? Or just a very large loophole? That is still the question." A balance scale.
  const tSmug = Wd('customer06', 'smuggler'), tLoop = Wd('customer06', 'loophole'), tQ = Wd('customer06', 'question');
  add('customerScale', B.scale, (t, ctx) => {
    const T = ctx.T;
    const tilt = keys(T, [[B.scale, 0], [tSmug - 0.1, 0], [tSmug + 0.4, -11, ease.out], [tLoop - 0.1, -11], [tLoop + 0.45, 11, ease.out], [tQ - 0.4, 11], [tQ + 0.6, 0, ease.out]]) + Math.sin(T * 5) * 0.8;
    let s = bg('#3d5656') + flat(`M760,-10 L1160,-10 L1460,940 L460,940 Z`, '#fff2b0', 0.12) + rect(-10, 940, W + 20, 160, { fill: '#2c3f40' }) + line(-10, 940, W + 10, 940);
    s += ellipse(960, 950, 520, 40, { fill: '#fff2b0', stroke: 'none', op: 0.12 });
    for (const x of [160, 1760]) s += rect(x - 50, 120, 100, 820, { fill: '#4a6666', stroke: 'none' }) + rect(x - 70, 100, 140, 40, { fill: '#557575', stroke: 'none' });
    const crateQ = at({ x: 0, y: 0 }, at({ y: 0, s: 0.75 }, P.carton({ w: 200, h: 150, seed: 6, color: '#8a6a44', label: false })) + text('?', 0, -48, { font: 'marker', size: 70, fill: '#fbf8f0', outline: INK, ow: 10 }));
    const hole = at({ y: -10 }, rect(-100, -150, 200, 150, { fill: '#c9c6c0', r: 4 }) + [-60, -20, 20, 60].map(x => line(x, -150, x, 0, { sw: 3, op: 0.5 })).join('') + [-110, -70, -30].map(y => line(-100, y, 100, y, { sw: 3, op: 0.5 })).join('') +
      path('M-46,-112 Q-10,-130 30,-110 Q56,-80 40,-40 Q10,-14 -30,-30 Q-60,-60 -46,-112 Z', { fill: '#2c3f40', sw: 6 }));
    const tagL = popInOut(T, tSmug - 0.1, ctx.T + 99), tagR = popInOut(T, tLoop - 0.1, ctx.T + 99);
    s += at({ x: 960, y: 940 }, P.balanceScale({ tilt, h: 560, arm: 380, left: crateQ, right: hole }));
    // word tags hang under each pan
    const a = tilt * Math.PI / 180, ly = 940 - 560 - Math.sin(a) * 380 + 235, ry = 940 - 560 + Math.sin(a) * 380 + 235, lx = 960 - Math.cos(a) * 380, rx = 960 + Math.cos(a) * 380;
    if (tagL > 0) s += at({ x: lx, y: ly, s: tagL }, P.hangTag('SMUGGLER?', { size: 48, drop: 22, fill: '#fbf8f0', color: C.redDark }));
    if (tagR > 0) s += at({ x: rx, y: ry, s: tagR }, P.hangTag('LOOPHOLE?', { size: 48, drop: 22, fill: '#fbf8f0', color: C.blueDark }));
    s += at({ x: 960, y: 760 }, P.signBoard('MEGASPEED', { w: 330, h: 72, size: 44, icon: '' }));
    const qk = pop(T, tQ - 0.05, 0.45);
    if (qk > 0) s += at({ x: 960, y: 220, s: qk }, text('?', 0, 70, { font: 'marker', size: 230, fill: C.yellow, outline: INK, ow: 22 }));
    return push(t, ctx, 1, 1.06, 960, 560, s);
  }, [[tSmug, 'thud', 0.5], [tLoop, 'thud', 0.5], [tQ - 0.05, 'pop', 0.6]]);

  // 12. customer07 "Then it started buying." Trucks pull up; cartons stack beside the little office.
  const tBuy = Wd('customer07', 'buying');
  add('customerTrucks', B.trucks, (t, ctx) => {
    const T = ctx.T;
    let s = sky() + at({ x: 0, y: 900 }, skyline(W, 420, { seed: 15, tower: false, far: '#bccadb', near: '#9cacc4', litShare: 0.08 }));
    s += rect(-10, 900, W + 20, 200, { fill: '#5b5a60' }) + rect(-10, 890, W + 20, 20, { fill: '#cfc6b4' });
    for (let x = -60; x < W; x += 220) s += rect(x, 990, 110, 12, { fill: '#e9e4d8', stroke: 'none' });
    s += at({ x: 330, y: 900, s: 0.85 }, P.officeFront({ sign: P.signBoard('MEGASPEED', { icon: 'bolt' }), lit: true }));
    const order = [[0, 0], [1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2]];
    order.forEach(([c, r], i) => { const k = ramp(T, tBuy + 0.05 + i * 0.13, tBuy + 0.25 + i * 0.13, ease.out); if (k > 0) s += at({ x: 700 + c * 150, y: 900 - r * 112 - (1 - k) * 160, op: k }, P.carton({ w: 140, h: 112, seed: i + 3, label: false })); });
    const x1 = keys(T, [[B.trucks, W + 420], [tBuy - 0.1, 1420, ease.out]]), x2 = keys(T, [[B.trucks + 0.5, W + 700], [tBuy + 0.7, 1990, ease.out]]);
    s += at({ x: x2, y: 900, s: 0.9 }, P.truck({ cab: C.blue, t: -x2 / 200 })) + at({ x: x1, y: 900 }, P.truck({ cab: C.red, t: -x1 / 200 }));
    return push(t, ctx, 1, 1.05, 900, 640, s);
  }, [[B.trucks + 0.1, 'whoosh', 0.4], [tBuy, 'thud', 0.5], [tBuy + 0.4, 'thud', 0.45], [tBuy + 0.8, 'thud', 0.45], [tBuy + 1.1, 'thud', 0.4]]);

  // 13. customer07 "In a single year its assets grew ninety times, to almost three billion dollars." Dark chart.
  const tGrew = Wd('customer07', 'grew'), tNinety = Wd('customer07', 'ninety'), tThree = Wd('customer07', 'three');
  add('customerAssets', B.assets, (t, ctx) => {
    const T = ctx.T, grow = ramp(T, tGrew - 0.1, tThree + 0.3, ease.inOut), base = 900, maxH = 620;
    let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5);
    s += text("MEGASPEED'S ASSETS", W / 2, 120, { font: 'hand', weight: 700, size: 76, fill: DARK.soft, op: ramp(T, B.assets, B.assets + 0.4) });
    for (let i = 1; i <= 4; i++) s += line(420, base - i * 155, 1500, base - i * 155, { stroke: DARK.grid, sw: 3 });
    s += line(400, base, 1520, base, { stroke: DARK.soft, sw: 5 });
    s += rect(560, base - maxH / 90, 220, maxH / 90, { fill: DARK.green, stroke: DARK.green, sw: 3 });
    s += text('END OF 2023', 670, base + 70, { font: 'hand', weight: 700, size: 50, fill: DARK.soft }) + text('END OF 2024', 1250, base + 70, { font: 'hand', weight: 700, size: 50, fill: DARK.soft });
    const bh = Math.max(maxH / 90, maxH * grow);
    s += rect(1140, base - bh, 220, bh, { fill: DARK.green, stroke: DARK.green, sw: 3 }) + rect(1140, base - bh, 220, 18, { fill: '#b6f06a', stroke: 'none' });
    const nk = pop(T, tNinety - 0.05, 0.4);
    if (nk > 0) s += at({ x: 900, y: 520, s: nk }, path('M-160,190 Q0,60 150,-40', { stroke: DARK.green, sw: 8, dash: '4 18' }) + path('M150,-40 l-40,6 M150,-40 l-12,38', { stroke: DARK.green, sw: 8 }) + text('x 90', -20, 40, { font: 'hand', weight: 700, size: 130, fill: DARK.green }));
    const vk = pop(T, tThree - 0.05, 0.4);
    if (vk > 0) s += at({ x: 1250, y: base - bh - 50, s: vk }, text('ALMOST $3 BILLION', 0, 0, { font: 'hand', weight: 700, size: 64, fill: '#fbf8f0' }));
    return push(t, ctx, 1, 1.04, 960, 560, s);
  }, [[tGrew, 'rise', 0.5], [tNinety - 0.05, 'pop', 0.6], [tThree - 0.05, 'cash', 0.6]]);

  // 14. customer08 "Customs records later analysed by Bloomberg showed..." An analyst works through a stack of binders.
  const tRec = Wd('customer08', 'records'), tAnal = Wd('customer08', 'analysed'), tBloom = Wd('customer08', 'Bloomberg');
  add('customerRecords', B.records, (t, ctx) => {
    const T = ctx.T;
    let s = room({ wall: '#e6dcc8', floor: '#9c8f7c', floorY: 860 });
    // shelf of binders behind
    s += rect(120, 180, 560, 18, { fill: '#8a5a3c', sw: 5 }) + rect(1240, 180, 560, 18, { fill: '#8a5a3c', sw: 5 });
    for (let i = 0; i < 9; i++) s += rect(140 + i * 58, 40, 50, 140, { fill: [C.blueDark, '#6a4c7a', C.teal][i % 3], r: 4, sw: 5 }) + rect(1260 + i * 58, 40, 50, 140, { fill: [C.teal, C.blueDark, '#8a3a34'][i % 3], r: 4, sw: 5 });
    s += at({ x: 960, y: 210 }, wallClock(T * 4, { r: 70 }));
    const ak = ramp(T, tAnal - 0.3, tAnal + 0.1, ease.out);
    s += at({ x: 960, y: 920, s: 1.3 }, fig(extra(11), { legs: false, face: -0.3, lookX: -0.6, lookY: 0.6, mood: 'determined', armL: [lerp(-96, -170, ak), lerp(-132, -210, ak)], holdL: ak > 0.5 ? at({ sx: -1 }, P.magnifier({ r: 50 })) : '', armR: [70, -196] }, T, 15));
    s += at({ x: 960, y: 820 }, execDesk(1200, 300));
    s += at({ x: 330, y: 774, s: 0.9 }, P.binder({ color: '#6a4c7a' })) + at({ x: 560, y: 774 }, P.binder({ color: C.blueDark }));
    for (let i = 0; i < 4; i++) { const k = ramp(T, tRec + i * 0.25, tRec + 0.5 + i * 0.25, ease.out); if (k > 0) s += at({ x: lerp(520, 700 + i * 40, k), y: lerp(560, 740 - i * 6, k), r: lerp(-30, -6 + i * 5, k), s: 0.55 }, paper(260, 320, { lines: 6 })); }
    const mon = ramp(T, tBloom - 0.1, tBloom + 0.6, ease.out);
    s += at({ x: 1350, y: 774 }, P.flatMonitor({ w: 340, h: 220, content: [0, 1, 2, 3, 4].map(i => rect(-120 + i * 50, 70 - (30 + i * 22) * mon, 34, (30 + i * 22) * mon, { fill: '#e8893a', stroke: 'none' })).join('') + line(-140, 70, 140, 70, { stroke: '#e9e4d8', sw: 3 }) }));
    s += at({ x: 1600, y: 774, s: 0.7 }, mug({ steam: T }));
    return push(t, ctx, 1, 1.06, 900, 560, s);
  }, [[tRec, 'swish', 0.4], [tRec + 0.4, 'swish', 0.3], [tBloom, 'type', 0.5]]);

  // 15. customer08 "...at least four point six billion dollars of Nvidia hardware." Dark stage counter and crates.
  const tLeast = Wd('customer08', 'least'), tFour = Wd('customer08', 'four'), tBill = Wd('customer08', 'billion'), tHw = Wd('customer08', 'Nvidia');
  add('customerBillions', B.billions, (t, ctx) => {
    const T = ctx.T, k = ramp(T, tFour - 0.1, tBill + 0.25, ease.out);
    let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 220} Q${W / 2},${H - 320} 0,${H - 220} Z`, DARK.glow, 0.5);
    s += at({ x: W / 2, y: 140, s: pop(T, tLeast - 0.05, 0.35) }, text('AT LEAST', 0, 0, { font: 'hand', weight: 700, size: 80, fill: DARK.soft }));
    s += text(money(4.6 * k) + ' BILLION', W / 2, 330, { font: 'hand', weight: 700, size: 170, fill: DARK.green });
    const hk = pop(T, tHw - 0.05, 0.4);
    if (hk > 0) s += at({ x: W / 2 - 300, y: 440, s: hk }, at({ x: 0, y: 0 }, P.nvBadge({ w: 80, word: false })) + text('NVIDIA HARDWARE', 70, 22, { font: 'hand', weight: 700, size: 64, fill: DARK.soft, anchor: 'start' }));
    // crates stacking up with the counter
    const N = 46, shown = Math.floor(N * k);
    for (let i = 0; i < shown; i++) { const c = i % 23, r = Math.floor(i / 23); s += at({ x: 250 + c * 62 + r * 31, y: 940 - r * 54 }, rect(0, -50, 56, 50, { fill: '#1d3a22', stroke: DARK.green, sw: 3 }) + line(28, -50, 28, 0, { stroke: DARK.green, sw: 2 })); }
    return push(t, ctx, 1, 1.04, 960, 500, s);
  }, [[tLeast - 0.05, 'pop', 0.5], [tFour, 'rise', 0.5], [tBill + 0.2, 'cash', 0.6], [tHw - 0.05, 'pop', 0.4]]);

  // 16. customer08 "More than a hundred and thirty thousand chips." A grid of chips fills up.
  const tMore = Wd('customer08', 'More'), tThou = Wd('customer08', 'thousand');
  add('customerChips', B.chips, (t, ctx) => {
    const T = ctx.T, k = ramp(T, tMore, tThou + 0.3, ease.inOut);
    let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5);
    s += text(Math.round(130000 * k).toLocaleString('en-US') + (k >= 1 ? '+' : ''), W / 2, 210, { font: 'hand', weight: 700, size: 180, fill: DARK.green });
    s += text('CHIPS', W / 2, 310, { font: 'hand', weight: 700, size: 74, fill: DARK.soft });
    const cols = 26, rows = 5, shown = Math.floor(130 * k);
    for (let i = 0; i < shown; i++) { const c = i % cols, r = Math.floor(i / cols), x = 260 + c * 54, y = 430 + r * 84; s += rect(x - 18, y - 18, 36, 36, { fill: '#1d3a22', stroke: DARK.green, sw: 3, r: 4 }) + rect(x - 8, y - 8, 16, 16, { fill: DARK.green, stroke: 'none' }) + line(x - 24, y, x + 24, y, { stroke: DARK.green, sw: 2, op: 0.6 }) + line(x, y - 24, x, y + 24, { stroke: DARK.green, sw: 2, op: 0.6 }); }
    s += text('each square = 1,000 chips', W / 2, 920, { font: 'hand', weight: 700, size: 46, fill: DARK.soft, op: ramp(T, tMore + 0.5, tMore + 1) });
    return push(t, ctx, 1, 1.04, 960, 500, s);
  }, [[tMore, 'rise', 0.5], [tThou + 0.3, 'ding', 0.5]]);

  // 17. customer09 "In 2024, according to The New York Times..." The newspaper report; a red marker rings its photo.
  const tAcc = Wd('customer09', 'according'), tNYT = Wd('customer09', 'Times');
  add('customerReport', B.paper, (t, ctx) => {
    const T = ctx.T, drop = ramp(T, B.paper, B.paper + 0.45, ease.out);
    let s = bg('#8a5a3a'); for (let i = 0; i < 9; i++) s += path(`M-10,${60 + i * 130} q480,${20 - (i % 3) * 14} 960,0 t960,0`, { stroke: '#7a4a2c', sw: 5, op: 0.6 });
    let np = rect(-560, -380, 1120, 760, { fill: '#f4efe2', sw: 7 }) + text('THE NEW YORK TIMES', 0, -290, { font: 'print', weight: 700, size: 76, ls: 4 });
    np += line(-520, -250, 520, -250, { sw: 4 }) + line(-520, -238, 520, -238, { sw: 2 });
    np += rect(-520, -200, 620, 26, { fill: C.grey3, stroke: 'none' }) + rect(-520, -160, 480, 26, { fill: C.grey3, stroke: 'none' });
    for (let i = 0; i < 10; i++) np += line(-520, -100 + i * 32, -100, -100 + i * 32, { sw: 4, stroke: C.grey2 });
    const [pd, pid] = clipRect(-60, -110, 560, 330);
    np += pd + rect(-60, -110, 560, 330, { fill: '#e3ded2', sw: 5 }) + at({ clip: pid }, rect(-60, 150, 560, 80, { fill: '#b9b3a1', stroke: 'none' }) + line(-60, 150, 500, 150, { sw: 4 }) +
      at({ x: 150, y: 170, s: 0.42 }, P.cartonStack({ cols: 4, rows: 2, w: 180, h: 140, seed: 2, web: [0, 1] })) + at({ x: 50, y: 190, s: 0.42 }, fig(inspector, { face: 0.5, lookX: 1, armR: [130, -220], holdR: P.clipboard({}) }, T, 16))) + rect(-60, -110, 560, 330, { sw: 5 });
    for (let i = 0; i < 4; i++) np += line(-60, 260 + i * 30, 500, 260 + i * 30, { sw: 4, stroke: C.grey2 });
    s += at({ x: 960, y: lerp(-500, 560, drop), r: lerp(-10, -2, drop) }, np);
    // red marker ring around the photo
    const ring = ramp(T, tAcc, tNYT, ease.inOut);
    if (ring > 0) { const L = 1720; s += `<ellipse cx="1178" cy="612" rx="330" ry="205" fill="none" stroke="${C.red}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(L * ring).toFixed(0)} ${L}" transform="rotate(-4 1178 612)"/>`; }
    s += at({ x: 1720, y: 860, s: 0.9 }, circle(0, 0, 90, { fill: '#fbf8f0' }) + circle(0, 0, 66, { fill: '#5c3a26', sw: 5 }) + path('M86,-20 q40,0 40,20 t-40,20', { sw: 10 }));
    return push(t, ctx, 1, 1.1, 1180, 600, s);
  }, [[B.paper + 0.05, 'swish', 0.5], [B.paper + 0.4, 'thud', 0.35], [tAcc, 'scribble', 0.6]]);

  // 18. customer09 "...an American inspector flew to one of its sites in Malaysia." In the plane; the coast slides into the window.
  const tFlew = Wd('customer09', 'flew'), tSites = Wd('customer09', 'sites'), tMal = Wd('customer09', 'Malaysia');
  add('customerFlight', B.flight, (t, ctx) => {
    const T = ctx.T, land = ramp(T, tSites - 0.4, tMal + 0.4, ease.inOut);
    let s = bg('#e9e4d8') + path(`M-10,-10 H${W + 10} V140 Q${W / 2},40 -10,140 Z`, { fill: '#d8d2c2' }) + rect(-10, 120, W + 20, 70, { fill: '#cfc8b6' }) + line(-10, 190, W + 10, 190, { sw: 5 });
    for (let x = 100; x < W; x += 300) s += rect(x, 132, 240, 46, { fill: '#e3ded2', r: 8, sw: 4 });
    const win = (cx, view) => { const [d, id] = clipRect(cx - 120, 300, 240, 330, 110); return d + rect(cx - 140, 280, 280, 370, { fill: '#d8d2c2', r: 130 }) + at({ clip: id }, view) + rect(cx - 120, 300, 240, 330, { r: 110, sw: 7 }); };
    const view = (cx, seed) => {
      let v = rect(cx - 130, 290, 260, 360, { fill: '#9fd3ee', stroke: 'none' });
      for (let i = 0; i < 3; i++) { const x = cx - 160 + ((T * 260 + i * 140 + seed * 70) % 420); v += ellipse(x, 380 + i * 80, 60, 20, { fill: '#fbf8f0', stroke: 'none' }); }
      const gy = lerp(720, 520, land);
      v += rect(cx - 130, gy, 260, 200, { fill: '#2c6e8f', stroke: 'none' }) + path(`M${cx - 30},${gy + 40} Q${cx + 60},${gy - 10} ${cx + 140},${gy + 10} L${cx + 140},${gy + 200} L${cx - 60},${gy + 200} Z`, { fill: '#76b82a', sw: 4 });
      v += at({ x: cx + 50, y: gy + 40, s: 0.25 }, P.palm({ h: 220 })) + at({ x: cx + 100, y: gy + 50 }, rect(-30, -26, 60, 26, { fill: '#c9c6c0', sw: 3 }) + path('M-34,-26 L0,-40 L34,-26', { fill: '#8d8a86', sw: 3 }));
      return v;
    };
    s += win(400, view(400, 1)) + win(1400, view(1400, 2));
    s += rect(-10, 900, W + 20, 200, { fill: '#5b6a8a' });
    s += at({ x: 950, y: 1080 }, rect(-250, -700, 500, 720, { fill: '#4a7fc1', r: 80 }) + rect(-230, -680, 460, 120, { fill: '#fbf8f0', r: 40, sw: 5 }));
    const look = ramp(T, tMal - 0.6, tMal - 0.2);
    s += at({ x: 950, y: 1230, s: 1.65 }, fig(inspector, { legs: false, face: lerp(0, 0.8, look), lookX: lerp(0, 1, look), mood: look > 0.5 ? 'determined' : 'neutral', armR: [70, -170], holdR: at({ x: -30, y: 10, r: -10, s: 0.9 }, P.clipboard({})), armL: [-50, -180] }, T, 17));
    s += at({ x: 1660, y: 1080 }, rect(-180, -420, 360, 460, { fill: '#4a7fc1', r: 70 }) + rect(-160, -400, 320, 90, { fill: '#fbf8f0', r: 34, sw: 5 })) + at({ x: 240, y: 1080 }, rect(-180, -420, 360, 460, { fill: '#4a7fc1', r: 70 }) + rect(-160, -400, 320, 90, { fill: '#fbf8f0', r: 34, sw: 5 }));
    const bump = Math.sin(T * 13) * 2;
    return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.06), fx: 1150, fy: 520 }, at({ y: bump }, s));
  }, [[B.flight, 'whoosh', 0.4], [tFlew, 'whoosh', 0.35], [tMal, 'ding', 0.3]]);

  // 19-22. customer10-13: the inspector's visit. A hot warehouse, cartons still taped shut, a deadpan manager.
  const mgrPose = (T, extraPose = {}) => ({ mood: 'neutral', mouth: 'flat', sweat: (T * 0.7) % 1 + 0.01, blink: Math.max(0.42, blink(T, 4)), ...extraPose });
  add('customerVisit', B.two, (t, ctx) => {
    const T = ctx.T, look = Math.sin((T - B.two) * 2.2) * 0.8;
    let s = P.warehouse({ t: T, floorY: 860 });
    s += at({ x: 30, y: 860 }, P.cartonStack({ cols: 3, rows: 4, w: 180, h: 140, seed: 1 }));
    s += at({ x: 1420, y: 860 }, P.cartonStack({ cols: 3, rows: 4, w: 160, h: 135, seed: 5, web: [0, 3] }));
    s += at({ x: 760, y: 820, s: 0.6 }, P.cartonStack({ cols: 4, rows: 3, w: 180, h: 140, seed: 9 }));
    s += at({ x: 1290, y: 330 }, P.thermometer({ v: 0.92 }));
    s += at({ x: 640, y: 910, s: 1.05 }, fig(inspector, { face: look, lookX: look, lookY: -0.4, mood: 'neutral', talk: mouth(ctx, 'customer10'), armR: [130, -210], holdR: at({ y: 10 }, P.clipboard({ lines: 4 })), armL: 'down' }, T, 18));
    s += at({ x: 1180, y: 910, s: 1.05 }, fig(manager, mgrPose(T, { face: -0.4, lookX: -1, armL: 'hip', armR: 'hip', talk: mouth(ctx, 'customer11') }), T, 19));
    s += at({ x: 960, y: 1100 }, P.standFan({ t: T, h: 420, turn: Math.sin(T * 1.2) }));
    return push(t, ctx, 1, 1.04, 900, 560, s) + lineSub(ctx, DLG, { y: H - 70 });
  }, [[B.two + 0.1, 'whoosh', 0.25]]);

  add('customerManager1', B.mgr1, (t, ctx) => {
    const T = ctx.T;
    let s = P.warehouse({ t: T, floorY: 900 });
    s += at({ x: -60, y: 900, s: 1.2 }, P.cartonStack({ cols: 2, rows: 4, w: 200, h: 150, seed: 3 })) + at({ x: 1420, y: 900, s: 1.2 }, P.cartonStack({ cols: 3, rows: 4, w: 200, h: 150, seed: 7 }));
    s += at({ x: 640, y: 1010, s: 0.9 }, P.standFan({ t: T, turn: Math.sin(T * 1.2) }));
    s += at({ x: 1010, y: 1260, s: 2.0 }, fig(manager, mgrPose(T, { legs: false, face: -0.15, lookX: -0.3, talk: mouth(ctx, 'customer11'), armL: [-60, -150], armR: [60, -150] }), T, 19));
    return push(t, ctx, 1, 1.05, 1010, 520, s) + lineSub(ctx, DLG, { y: H - 70 });
  });

  const tTaped = Wd('customer12', 'taped');
  add('customerTaped', B.insp, (t, ctx) => {
    const T = ctx.T, tap = T > tTaped - 0.15 ? Math.abs(Math.sin((T - tTaped) * 10)) * 10 * (1 - ramp(T, tTaped, tTaped + 0.8)) : 0;
    let s = P.warehouse({ t: T, floorY: 940 });
    s += at({ x: 860, y: 1080, s: 1.1 }, P.cartonStack({ cols: 4, rows: 4, w: 240, h: 170, seed: 11, web: [0, 2] }));
    s += at({ x: 600, y: 1250, s: 1.9 }, fig(inspector, { legs: false, face: 0.45, lookX: 0.8, lookY: -0.1, mood: T > tTaped ? 'smug' : 'neutral', brow: T > tTaped ? 5 : undefined, talk: mouth(ctx, 'customer12'),
      armR: T > tTaped - 0.4 ? [200, -232 + tap] : [120, -200], armL: [-90, -196], holdL: at({ s: 0.9, r: 8 }, P.clipboard({ tally: 0 })) }, T, 18));
    return push(t, ctx, 1, 1.08, 980, 560, s) + lineSub(ctx, DLG, { y: H - 70 });
  }, [[tTaped, 'swish', 0.35]]);

  const tOpen = Wd('customer13', 'open'), tBusy2 = Wd('customer13', 'busy');
  add('customerManager2', B.mgr2, (t, ctx) => {
    const T = ctx.T, sp = ramp(T, tOpen - 0.7, tOpen + 0.2, ease.out), noticed = T > tOpen + 0.25;
    let s = P.warehouse({ t: T, floorY: 1000 });
    s += at({ x: -40, y: 1000, s: 1.3 }, P.cartonStack({ cols: 2, rows: 4, w: 210, h: 160, seed: 13 })) + at({ x: 1400, y: 1000, s: 1.3 }, P.cartonStack({ cols: 3, rows: 4, w: 210, h: 160, seed: 17, web: [0, 3] }));
    s += at({ x: 940, y: 1340, s: 2.5 }, fig(manager, mgrPose(T, { legs: false, face: noticed ? 0.25 : -0.1, lookX: noticed ? 1 : -0.2, lookY: noticed ? -0.4 : 0, talk: mouth(ctx, 'customer13'),
      mouth: T > tBusy2 && T < tBusy2 + 0.5 ? 'wavy' : 'flat', armL: [-70, -150], armR: [70, -150] }), T, 19));
    const spy = 60 + 360 * sp + Math.sin(T * 2) * 6 * sp;
    if (sp > 0) s += line(1300, -10, 1300, spy - 18, { sw: 2.5, stroke: '#fbf8f0' }) + line(1300, -10, 1300, spy - 18, { sw: 1.2 }) + at({ x: 1300, y: spy }, P.spider({ s: 1.6, t: T }));
    return push(t, ctx, 1, 1.05, 960, 440, s) + lineSub(ctx, DLG, { y: H - 70 });
  }, [[tOpen - 0.7, 'swish', 0.3]]);

  // 23. customer14 "Megaspeed says it runs a legitimate and lawful business." A generic spokesperson at a lectern.
  const tLegit = Wd('customer14', 'legitimate'), tLawful = Wd('customer14', 'lawful');
  add('customerStatement', B.lectern, (t, ctx) => {
    const T = ctx.T, speaking = T > S('customer14') && T < Wd('customer14', 'business') + 0.4;
    let s = bg('#34446a');
    for (let i = 0; i < 14; i++) s += path(`M${i * 150 - 20},-10 q30,540 0,1100`, { stroke: 'rgba(0,0,0,0.18)', sw: 10 });
    s += flat(`M760,-10 L1160,-10 L1400,1100 L520,1100 Z`, '#fff2b0', 0.12);
    s += at({ x: 960, y: 150 }, P.signBoard('MEGASPEED', { icon: 'bolt', w: 560, h: 110, fill: '#232a44' }));
    s += at({ x: 960, y: 950, s: 1.3 }, fig(spokes, { legs: false, face: Math.sin(T * 0.8) * 0.25, mood: 'determined', talk: speaking ? talk(T, 3) : 0, armL: [-90, -160], armR: [90, -160] }, T, 20));
    s += at({ x: 960, y: 1070 }, P.lectern({ name: 'MEGASPEED', h: 330 })) + at({ x: 960, y: 732, s: 0.5 }, paper(300, 120, { lines: 2 }));
    // reporters' heads in silhouette, foreground
    for (let i = 0; i < 7; i++) s += circle(120 + i * 280, 1060 + (i % 2) * 30, 110, { fill: '#2a2932', sw: 6 });
    for (const [tt, x, y] of [[tLegit, 420, 640], [tLawful, 1500, 600], [tLawful + 0.5, 300, 760]]) s += at({ x, y }, P.flashBurst(1 - ramp(T, tt, tt + 0.35), { r: 110 }) );
    return push(t, ctx, 1, 1.06, 960, 520, s);
  }, [[tLegit, 'tick', 0.6], [tLawful, 'tick', 0.6], [tLawful + 0.5, 'tick', 0.5]]);

  // 24. customer14 "Nvidia said its own staff visited, more than once, and found no evidence of diversion." Counting racks.
  const tVisit = Wd('customer14', 'visited'), tOnce = Wd('customer14', 'once'), tNoEv = Wd('customer14', 'evidence');
  add('customerCount', B.count, (t, ctx) => {
    const T = ctx.T, night = popInOut(T, tOnce - 0.55, tOnce + 0.4, 0.25), done = T > tNoEv;
    const tally = Math.floor(clamp((T - tVisit) / 0.12, 0, 34));
    let s = P.dataHallBack({ floorY: 900, wall: night > 0.5 ? '#aeb4c4' : '#d8dde3' });
    s += at({ x: 960, y: 220 }, bigWindow(460, 200, { sky: night > 0.5 ? '#28305a' : '#bfe3f2', cols: 2, transom: false,
      view: (night > 0.5 ? circle(-120, -30, 30, { fill: '#fbf8f0', stroke: 'none' }) : circle(-120, -30, 34, { fill: '#fff2b0', stroke: 'none' })) + at({ x: 90, y: 100 }, P.palm({ h: 200, sway: wob(t, 1.2, 5) * 6 })) }));
    for (const [x, sd] of [[150, 21], [390, 22], [1530, 23], [1770, 24]]) s += at({ x, y: 900 }, P.serverRack({ t: T, seed: sd }));
    s += at({ x: 640, y: 930, s: 1.05 }, fig(salesBadge, { face: 0.4, lookX: 0.4, lookY: 0.3, mood: done ? 'happy' : 'determined', armR: [110, -220], holdR: at({ y: 14 }, P.clipboard({ tally, check: done })), armL: done ? 'shrug' : 'down' }, T, 21));
    s += at({ x: 1290, y: 930, s: 1.05 }, fig(nvStaff, { face: done ? -0.3 : 0.5, lookX: done ? -0.5 : 1, mood: done ? 'neutral' : 'determined', lean: done ? 0 : 8, armR: done ? 'shrug' : [180, -280], holdR: done ? '' : P.magnifier({ r: 46 }), armL: done ? 'shrug' : 'hip' }, T, 22));
    // counter bubbles over the racks
    if (!done) for (let i = 0; i < 3; i++) { const q = popInOut(T, tVisit + 0.3 + i * 0.6, tVisit + 0.85 + i * 0.6, 0.2); if (q > 0) s += at({ x: [1530, 1770, 390][i], y: 300, s: q }, circle(0, 0, 44, { fill: '#fffdf6', sw: 5 }) + text(String(i + 1), 0, 22, { font: 'marker', size: 58, fill: C.greenDark })); }
    if (night > 0) s += rect(-10, -10, W + 20, H + 20, { fill: '#1c2450', stroke: 'none', op: 0.35 * night });
    return push(t, ctx, 1, 1.05, 960, 560, s);
  }, [[tVisit, 'tick', 0.5], [tVisit + 0.6, 'tick', 0.5], [tVisit + 1.2, 'tick', 0.5], [tOnce - 0.5, 'whoosh', 0.35], [tNoEv, 'ding', 0.5]]);

  // 25. customer15 Jensen Huang: "We counted every one." (his own words)
  add('customerHuang', B.huang, (t, ctx) => {
    const T = ctx.T;
    let s = bg('#2a2f3a') + `<g opacity="0.35">${[260, 520, 1400, 1660].map((x, i) => at({ x, y: 1000 }, P.serverRack({ t: T, seed: 30 + i, h: 760, w: 220 }))).join('')}</g>`;
    s += circle(960, 420, 420, { fill: '#4a5670', stroke: 'none', op: 0.5 });
    s += line(-20, 40, 520, 150, { sw: 12, stroke: C.grey5 }) + at({ x: 560, y: 170, r: 20 }, ellipse(0, 0, 70, 34, { fill: '#5b5a60', sw: 6 }) + path('M-50,-10 q50,-14 100,0', { stroke: '#8d8a86', sw: 4 }));
    s += at({ x: 960, y: 1420, s: 2.6 }, fig(jensen, { legs: false, face: -0.1, lookX: -0.2, mood: 'happy', talk: mouth(ctx, 'customer15'), armL: [-60, -150], armR: [60, -150] }, T, 23));
    return push(t, ctx, 1, 1.07, 960, 440, s) + lineSub(ctx, ['customer15'], { y: H - 70 });
  });

  // 26. customer16 "But in June 2025, Nvidia quietly put Megaspeed on its no-sell list." Then an insert: the stamp comes down.
  const tJune = Wd('customer16', 'June'), tQuiet = Wd('customer16', 'quietly'), tPut = Wd('customer16', 'put'), tNoSell = Wd('customer16', 'no-sell');
  add('customerNoSell', B.nosell, (t, ctx) => {
    const T = ctx.T;
    if (T < tPut - 0.1) {
      const look = keys(T, [[tQuiet - 0.3, 0], [tQuiet, -0.8], [tQuiet + 0.3, 0.8], [tPut - 0.15, 0]]);
      let s = room({ wall: '#e6ecd9', floor: '#8a7f6c', floorY: 860 }) + rect(-10, 560, W + 20, 30, { fill: '#76b82a', stroke: 'none' });
      s += at({ x: 420, y: 280 }, rect(-200, -90, 400, 180, { fill: '#fbf8f0', r: 10 }) + at({ x: -90, y: 0 }, P.nvBadge({ w: 100, size: 52 })));
      s += at({ x: 1240, y: 270, s: 0.95 }, wallCalendar({ header: 'JUNE', big: '2025', bigSize: 60, prev: 'MAY', flip: ramp(T, tJune - 0.1, tJune + 0.3), color: '#3f7a2c' }));
      s += at({ x: 1560, y: 360 }, bigWindow(360, 300, { cols: 2, view: at({ x: -200, y: 150 }, skyline(420, 260, { seed: 31, tower: false })) }));
      s += at({ x: 1800, y: 860 }, plant({ h: 360 }));
      s += at({ x: 900, y: 960, s: 1.35 }, fig(salesBadge, { legs: false, face: look, lookX: look * 1.2, mood: T > tQuiet - 0.3 ? 'smug' : 'neutral', armR: [70, -196], armL: [-70, -196] }, T, 24));
      s += at({ x: 900, y: 820 }, execDesk(1000, 300)) + at({ x: 1180, y: 790, sy: 0.4 }, rect(-120, -80, 240, 160, { fill: '#fffdf6', sw: 8 })) + at({ x: 620, y: 776, s: 0.7 }, deskLamp({}));
      return push(t, ctx, 1, 1.05, 900, 520, s);
    }
    // insert: top-down on the desk
    const down = keys(T, [[tPut - 0.1, 0], [tNoSell - 0.25, 0.15], [tNoSell, 1, ease.in], [tNoSell + 0.35, 1], [tNoSell + 0.8, 0, ease.out]]);
    const hit = T >= tNoSell, sh = shake(T, tNoSell, 12, 0.35);
    let s = bg('#b07a4e'); for (let i = 0; i < 10; i++) s += path(`M-10,${40 + i * 110} q480,${18 - (i % 3) * 12} 960,0 t960,0`, { stroke: '#9c6a42', sw: 5, op: 0.7 });
    s += at({ x: 960 + sh, y: 560 }, at({ s: 1.6 }, P.customerCard({})) + (hit ? at({ x: 0, y: 70, s: 0.75 * (1 + 0.15 * (1 - ramp(T, tNoSell, tNoSell + 0.2))) }, stamp('NO SELL', { size: 110, rot: -8 })) : ''));
    const ty = lerp(-60, 560 + 70 - 132 * 1.6 - 40, down);
    s += line(1400, -40, 960 + 20, ty + 10, { sw: 12 }) + at({ x: 960, y: ty, s: 1.6 }, P.stampTool({}));
    s += at({ x: 1640, y: 880, s: 0.9 }, circle(0, 0, 90, { fill: '#fbf8f0' }) + circle(0, 0, 66, { fill: '#5c3a26', sw: 5 }));
    return zoomAt({ zoom: tween(T, tPut, tPut + 3, 1, 1.05), fx: 960, fy: 560 }, s);
  }, [[tJune, 'swish', 0.4], [tPut - 0.1, 'whoosh', 0.4], [tNoSell, 'stamp', 0.9]]);

  // 27. customer16 "And the Justice Department opened a criminal investigation." The case folder opens.
  const tOpened = Wd('customer16', 'opened');
  add('customerCase', B.folder, (t, ctx) => {
    const T = ctx.T, o = ramp(T, tOpened - 0.1, tOpened + 0.6, ease.inOut);
    let s = bg('#5c3a26'); for (let i = 0; i < 10; i++) s += path(`M-10,${40 + i * 110} q480,${18 - (i % 3) * 12} 960,0 t960,0`, { stroke: '#4a2e1e', sw: 5, op: 0.7 });
    s += ellipse(960, 560, 900, 520, { fill: '#ffe9a8', stroke: 'none', op: 0.16 });
    s += at({ x: 960 + 390 * o, y: 590, s: 1.5 }, P.caseFolder({ open: o }));
    s += at({ x: 1720, y: 170, r: 30 }, rect(-140, -10, 280, 20, { fill: C.grey5, r: 10, sw: 5 }) + rect(110, -12, 40, 24, { fill: '#d9b25a', sw: 4 }));
    s += at({ x: 200, y: 900 }, circle(0, 0, 90, { fill: '#fbf8f0' }) + circle(0, 0, 66, { fill: '#3a2416', sw: 5 }));
    return push(t, ctx, 1.02, 1.1, 960 + 300 * o, 560, s);
  }, [[tOpened - 0.1, 'swish', 0.6], [tOpened + 0.5, 'thud', 0.3]]);

  // 28. customer17 "For a year, that was the whole story. A strange customer. An open case. No charges." Three things on a board.
  const tYear = Wd('customer17', 'year'), tStr = Wd('customer17', 'strange'), tCase = Wd('customer17', 'case'), tNo = Wd('customer17', 'No');
  add('customerBoard', B.board, (t, ctx) => {
    const T = ctx.T;
    const months = ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
    const mi = Math.min(11, Math.max(0, Math.floor((T - (tYear - 0.6)) / 0.11)));
    let s = room({ wall: '#59607a', floor: '#3a3942', floorY: 900 });
    s += ellipse(1040, 480, 800, 420, { fill: '#fff2b0', stroke: 'none', op: 0.1 });
    s += at({ x: 1040, y: 470 }, rect(-680, -320, 1360, 640, { fill: '#8a5a3a', r: 12 }) + rect(-656, -296, 1312, 592, { fill: '#c9a477', sw: 5 }));
    for (let i = 0; i < 40; i++) s += circle(400 + rnd(i) * 1280, 190 + rnd(i + 50) * 560, 3, { fill: '#a8865a', stroke: 'none' });
    s += at({ x: 185, y: 380 }, wallCalendar({ header: months[mi], big: mi >= 6 ? '2026' : '2025', bigSize: 62, prev: mi > 0 ? (mi >= 7 ? '2026' : '2025') : '', flip: mi < 11 ? ((T - (tYear - 0.6)) / 0.11) % 1 : 0 }));
    const k1 = pop(T, tStr - 0.1, 0.4), k2 = pop(T, tCase - 0.1, 0.4), k3 = pop(T, tNo - 0.1, 0.4);
    const pin = (x, y) => circle(x, y, 12, { fill: C.red, sw: 4 }) + circle(x - 3, y - 4, 3, { fill: '#fff', stroke: 'none' });
    // red yarn between the items
    if (k2 >= 1) s += path(`M590,300 Q815,${380 + Math.sin(T) * 6} 1040,300`, { stroke: C.red, sw: 5 });
    if (k3 >= 1) s += path(`M1040,300 Q1265,${380 + Math.sin(T + 1) * 6} 1490,300`, { stroke: C.red, sw: 5 });
    if (k1 > 0) s += at({ x: 590, y: 470, s: k1, r: -3 }, at({ s: 0.72 }, P.customerCard({ q: 1 })) + at({ y: 50, s: 0.38 }, stamp('NO SELL', { size: 110, rot: -8 })) + pin(0, -170));
    if (k2 > 0) s += at({ x: 1040, y: 470, s: k2 }, at({ x: 140, s: 0.55 }, P.caseFolder({ open: 1, tab: 'DEPT. OF JUSTICE' })) + pin(0, -170));
    if (k3 > 0) s += at({ x: 1490, y: 480, s: k3, r: 3 }, rect(-150, -190, 300, 380, { fill: '#fffdf6', r: 4 }) + text('CHARGES', 0, -120, { font: 'print', weight: 700, size: 50, ls: 3 }) + line(-110, -96, 110, -96, { sw: 4 }) +
      [0, 1, 2, 3, 4].map(i => line(-110, -40 + i * 50, 110, -40 + i * 50, { sw: 3, stroke: '#9fc3e0' })).join('') + pin(0, -190));
    s += at({ x: 960, y: 1000 }, rect(-1100, -100, 2200, 40, { fill: '#5c3a26', sw: 6 }) + rect(-1060, -60, 2120, 200, { fill: '#4a2e1e', sw: 6 }));
    s += at({ x: 300, y: 900, s: 0.8 }, deskLamp({})) + at({ x: 1700, y: 900, s: 0.6 }, mug({}));
    const out = ramp(T, tStr - 0.9, tStr - 0.1, ease.inOut);
    return zoomAt({ zoom: lerp(1.7, 1, out) * tween(t, 0, ctx.dur, 1, 1.04), fx: lerp(260, 960, out), fy: lerp(420, 500, out) }, s);
  }, [[tYear - 0.5, 'swish', 0.3], [tStr - 0.1, 'pop', 0.5], [tCase - 0.1, 'pop', 0.5], [tNo - 0.1, 'pop', 0.5]]);

  // 29. customer18 "Then, in October 2026, the story stopped being about boxes." A newspaper lands face down on the cartons.
  const tOct = Wd('customer18', 'October'), tStop = Wd('customer18', 'stopped'), tBoxes = Wd('customer18', 'boxes');
  add('customerBoxes', B.boxes, (t, ctx) => {
    const T = ctx.T, fly = ramp(T, tStop - 0.4, tBoxes, ease.inOut), landed = T >= tBoxes;
    let s = P.warehouse({ t: T, floorY: 900, light: '#ffc979', heat: 0, dusk: 1 });
    s += at({ x: 360, y: 420, s: 0.95 }, wallCalendar({ header: 'OCT', big: '2026', bigSize: 60, prev: 'SEP', flip: ramp(T, tOct - 0.1, tOct + 0.3) }));
    s += at({ x: 1540, y: 900, s: 0.9 }, P.cartonStack({ cols: 2, rows: 2, w: 180, h: 140, seed: 21 })) + at({ x: 60, y: 900, s: 0.85 }, P.pallet({ w: 360 }));
    s += at({ x: 600, y: 900 }, P.cartonStack({ cols: 4, rows: 3, w: 180, h: 140, seed: 19, web: [0, 2] }));
    const top = 900 - 3 * 140 - 16, px = 980, sh = shake(T, tBoxes, 5, 0.3);
    if (T > tStop - 0.4) {
      const x = lerp(2150, px, fly), y = lerp(-300, top - 8, ease.in(fly)) - Math.sin(Math.PI * fly) * 80, r = lerp(-60, -4, fly), sy = lerp(1, 0.32, ease.in(fly));
      s += at({ x: x + sh, y, r }, at({ sy, s: 0.85 }, P.paperBack()));
    }
    if (landed) for (let i = 0; i < 6; i++) { const k = ramp(T, tBoxes, tBoxes + 0.8, ease.out); s += circle(px + (i - 2.5) * 80 * (0.6 + k), top - 10 - k * 30 * (i % 2 + 1), 18 + k * 18, { fill: '#e9e4d8', stroke: 'none', op: 0.5 * (1 - k) }); }
    return push(t, ctx, 1, 1.08, 980, 520, s);
  }, [[tOct - 0.1, 'swish', 0.35], [tStop - 0.4, 'whoosh', 0.5], [tBoxes, 'thud', 0.8]]);

  return shots;
}
