// Chapter "wall" (lines wall01-wall11): 2022, Washington restricts Nvidia's best AI chips to China.
// Horizontal frame W = 1920, H = 1080. Structure follows scenes/cold.js: timing from the narration helper, drawn sets.
// Running image: a brick wall with a locked gate.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp, keys, shake, zoomAt, cam, clipPathD } from '../../../engine/core.js';
import { person, idle, tone } from '../../../engine/character.js';
import { lineSub, mouth } from '../../../engine/longform.js';
import { wallCalendar, sparkle } from '../../../engine/props/stagecraft.js';
import { bigWindow, execDesk, execChair, deskLamp, deskPhone, plant, wallClock, curtain, officeChair, whiteboard, sconce } from '../../../engine/props/office.js';
import { pegboard, workbench } from '../../../engine/props/tech.js';
import { siliconChip } from '../../../engine/props/drama.js';
import { goldBar, moneyBag } from '../../../engine/props/money.js';
import { capitol, crate, DARK } from '../props/common.js';
import { official, sales, extra } from '../cast.js';
import { brickWall, gate, chain, padlock, usFlag, nvidiaLogo, handset, balanceScale, suitcase, serverRack, house, sideTag, van, chipBoard, teaCup, chessTable, chipPawn } from '../props/wall.js';
import { worldMap, mapXY } from '../props/island.js';

const SKY = '#bfe3f2', GRASS = '#9cbf6a', GRASS2 = '#86ad57';
const cloud = (x, y, s = 1) => at({ x, y, s }, path('M-120,30 C-150,30 -150,-10 -110,-14 C-110,-60 -40,-64 -26,-30 C-6,-70 70,-60 66,-14 C110,-20 120,30 84,30 Z', { fill: '#fbf8f0', sw: 6 }));
const roundTree = (x, y, s = 1, seed = 1) => at({ x, y, s }, rect(-12, -110, 24, 110, { fill: '#7c4f30', sw: 5 }) + circle(-40, -150, 60, { fill: '#4f8a3a' }) + circle(40, -160, 66, { fill: '#3d6f2e' }) + circle(0, -210, 64, { fill: rnd(seed) > 0.5 ? '#4f8a3a' : '#5c9a44' }) + path('M-50,-200 q20,-30 50,-30', { stroke: 'rgba(255,255,255,0.3)', sw: 6 }));
// a silhouette extra for the night scene: faceless dark figure
const shadowCfg = { skin: '#2b2e44', hair: 'cap', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: '#23253a' }, shoeColor: '#1c1b22' };

export default function (n) {
  const S = (id) => n.start(id), E = (id) => n.end(id), Wd = (id, w, k) => n.word(id, w, k);
  const T = {
    year: S('wall01') - 0.3, capitol: S('wall02') - 0.15, powerful: Wd('wall02', 'best'), built: Wd('wall02', 'So') - 0.1,
    call: S('wall03') - 0.15, sales: S('wall04') - 0.15, off: S('wall05') - 0.15, smaller: Wd('wall05', 'Now') - 0.1,
    market: S('wall06') - 0.2, locked: Wd('wall06', 'Now') - 0.15, eng: S('wall07') - 0.15, limbo: Wd('wall07', 'It') - 0.15,
    lower: Wd('wall07', 'Washington') - 0.1, chess: S('wall08') - 0.2, rough: Wd('wall08', 'But') - 0.15, gates: S('wall09') - 0.2,
    scale: Wd('wall09', 'And') - 0.1, suitcase: Wd('wall10', 'and') - 0.1, house: S('wall11') - 0.15, demand: Wd('wall11', 'And') - 0.15,
  };
  const DIALOGUE = ['wall03', 'wall04', 'wall05'];

  // ------------------------------------------------------------------ the phone call sets
  // Washington office (left). opts: { mood, extraPose }
  const washRoom = (t, ctx, o = {}) => {
    let s = bg('#b9c3cf');
    for (let x = -200; x < 1300; x += 64) s += line(x, -10, x, 620, { stroke: '#adb8c6', sw: 10 });
    s += rect(-200, 600, 1500, 500, { fill: '#6d5444', stroke: 'none' }) + line(-200, 600, 1300, 600) + rect(-200, 600, 1500, 22, { fill: '#5a4436', sw: 5 });
    for (let x = -150; x < 1250; x += 230) s += rect(x, 650, 190, 120, { stroke: 'rgba(0,0,0,0.25)', sw: 5, r: 4 });
    s += at({ x: 175, y: 320 }, bigWindow(250, 360, { sky: '#cfe6f2', cols: 2, view: at({ x: 10, y: 170, s: 0.3 }, capitol()) + roundTree(-110, 180, 0.4, 2) + roundTree(120, 180, 0.45, 4) }));
    s += at({ x: 790, y: 800 }, usFlag({ t, pole: 600, w: 190, h: 116 }));
    s += at({ x: 900, y: 140, s: 0.8 }, wallClock(ctx.T * 0.9, { r: 70 }));
    const p = { ...idle(t, 3), face: 0.35, lookX: 0.6, mood: o.mood || 'neutral', talk: Math.max(mouth(ctx, 'wall03'), mouth(ctx, 'wall05')), armL: [-82, -318], armR: o.armR || 'table', legs: false, ...(o.pose || {}) };
    s += at({ x: 470, y: 1031, s: 1.75 }, execChair({ top: 540 }) + person(official, p) + at({ x: -100, y: -376 + (p.bob || 0) }, handset({ side: -1 })));
    s += at({ x: 470, y: 820 }, execDesk(1000, 320));
    s += at({ x: 160, y: 800 }, [0, 1, 2].map(i => rect(-90 + i * 5, -26 - i * 26, 180, 26, { fill: i % 2 ? '#f1ead6' : '#fffdf6', sw: 4 })).join('')) + at({ x: 800, y: 800, s: 0.75 }, deskLamp({ on: 1 })) + at({ x: 610, y: 796, r: -4 }, rect(-70, -16, 140, 16, { fill: '#fffdf6', sw: 4 }) + rect(-60, -30, 130, 14, { fill: '#f1ead6', sw: 4 }));
    return s;
  };
  // Nvidia office (right)
  const nvRoom = (t, ctx, o = {}) => {
    let s = rect(700, -100, 1400, 1300, { fill: '#e8eadf', stroke: 'none' });
    s += rect(700, 560, 1400, 40, { fill: '#76b82a', stroke: 'none' }) + line(700, 560, 2100, 560, { sw: 5 }) + line(700, 600, 2100, 600, { sw: 5 }) + rect(700, 600, 1400, 500, { fill: '#d5d8ca', stroke: 'none' });
    const view = rect(-300, 60, 600, 200, { fill: '#9cbf6a', stroke: 'none' }) + rect(-170, -40, 140, 110, { fill: '#e3ded2', sw: 5 }) + rect(40, -10, 180, 80, { fill: '#d8d2c2', sw: 5 }) +
      [-120, 10, 150].map((x, i) => at({ x, y: 80 }, path('M0,0 q6,-80 -4,-150', { sw: 9, stroke: '#7c4f30' }) + path('M-4,-150 q-44,-20 -70,10 M-4,-150 q10,-44 50,-40 M-4,-150 q44,-6 62,28 M-4,-150 q-30,-40 -60,-36', { stroke: '#3f7a2c', sw: 10 }))).join('');
    s += at({ x: 1740, y: 330 }, bigWindow(330, 380, { sky: '#bfe3f2', cols: 2, view }));
    s += at({ x: 1100, y: 165, s: 0.55 }, nvidiaLogo({}));
    s += at({ x: 1890, y: 820, s: 0.85 }, plant({ h: 380, sway: wob(t, 0.6, 2) }));
    const p = { ...idle(t, 7), face: -0.35, lookX: -0.6, mood: o.mood || 'neutral', talk: mouth(ctx, 'wall04'), armR: [82, -318], armL: o.armL || 'table', legs: false, ...(o.pose || {}) };
    s += at({ x: 1480, y: 1031, s: 1.75 }, officeChair({ color: '#3a3942' }) + person(sales, p) + at({ x: 100, y: -376 + (p.bob || 0) }, handset({ side: 1, color: '#e3ded2' })));
    s += path('M880,800 L2020,800 L2050,840 L860,840 Z', { fill: '#f1ede2' }) + rect(870, 840, 1170, 300, { fill: '#c9c6c0' }) + line(870, 900, 2040, 900, { sw: 4, op: 0.3 });
    s += at({ x: 1150, y: 806 }, rect(-120, -190, 240, 150, { fill: '#2a2932', r: 8 }) + rect(-106, -178, 212, 126, { fill: '#2f6f8f', sw: 4 }) + at({ x: 0, y: -115, s: 0.45 }, nvidiaLogo({ word: false })) + rect(-14, -40, 28, 34, { fill: '#3a3942', sw: 5 }) + rect(-60, -10, 120, 10, { fill: '#3a3942', sw: 5 }));
    s += at({ x: 1640, y: 802, s: 0.42 }, path('M38,-58 C70,-58 70,-18 38,-18', { sw: 9 }) + path('M-40,-78 L40,-78 L34,0 L-34,0 Z', { fill: '#76b82a' }));
    return s;
  };
  const split = (left, right) => {
    const [d1, c1] = clipPathD('M-20,-20 L1050,-20 L870,1100 L-20,1100 Z'), [d2, c2] = clipPathD('M1050,-20 L1940,-20 L1940,1100 L870,1100 Z');
    return d1 + d2 + at({ clip: c1 }, left) + at({ clip: c2 }, right) + line(1056, -20, 864, 1100, { sw: 16 });
  };

  return [
    // 1. "start in 2022": a Washington office at night; the calendar flips back four years
    { id: 'wallYear', from: T.year, sfx: [0, 1, 2, 3].map(i => [Wd('wall01', 'this') - T.year + i * (Wd('wall01', '2022') - Wd('wall01', 'this')) / 4 + 0.05, 'swish', 0.45]).concat([[Wd('wall01', '2022') - T.year, 'tick', 0.8]]),
      render(t, ctx) {
        const ta = ctx.rel(Wd('wall01', 'this')), tb = ctx.rel(Wd('wall01', '2022'));
        const years = ['2026', '2025', '2024', '2023', '2022'], f = clamp((t - ta) / (tb - ta)) * 4, i = Math.min(3, Math.floor(f));
        const cal = f <= 0 ? wallCalendar({ w: 300, h: 340, header: 'YEAR', big: '2026', bigSize: 104 }) : f >= 4 ? wallCalendar({ w: 300, h: 340, header: 'YEAR', big: '2022', bigSize: 104 }) : wallCalendar({ w: 300, h: 340, header: 'YEAR', big: years[i + 1], prev: years[i], flip: f - i, bigSize: 104 });
        let s = bg('#9aa6b8');
        for (let x = -100; x < W + 100; x += 64) s += line(x, -10, x, 640, { stroke: '#8f9bae', sw: 10 });
        s += rect(-10, 640, W + 20, 460, { fill: '#5a4436', stroke: 'none' }) + line(-10, 640, W + 10, 640) + rect(-10, 640, W + 20, 22, { fill: '#4a372b', sw: 5 });
        for (let x = 20; x < W; x += 250) s += rect(x, 690, 200, 150, { stroke: 'rgba(0,0,0,0.25)', sw: 5, r: 4 });
        s += at({ x: 360, y: 340 }, bigWindow(400, 420, { sky: '#28305a', cols: 2, glare: false, view: circle(120, -130, 34, { fill: '#f6efc8', sw: 5 }) + at({ x: 0, y: 200, s: 0.4 }, capitol({ dark: true })) + [[-150, -150], [-60, -120], [60, -170], [170, -60]].map(([x, y]) => circle(x, y, 3, { fill: '#fff', stroke: 'none' })).join('') }));
        s += at({ x: 1620, y: 980 }, usFlag({ t, pole: 760, w: 210, h: 130 }));
        s += at({ x: 1300, y: 190, s: 0.8 }, wallClock(ctx.T * 0.9, { r: 80, hour: 11.3, minute: 52 }));
        s += flat('M760,0 L1160,0 L1300,1080 L620,1080 Z', '#fff2b0', 0.08);
        s += at({ x: 960, y: 380, s: 1.25, r: shake(t, tb, 3, 0.3) }, cal);
        s += at({ x: 960, y: 1000 }, execDesk(1500, 300)) + at({ x: 1320, y: 980, s: 0.8 }, deskLamp({ on: 1 })) + at({ x: 600, y: 980, s: 0.85 }, deskPhone({}));
        s += at({ x: 870, y: 976, r: 3 }, rect(-90, -18, 180, 18, { fill: '#fffdf6', sw: 4 }) + rect(-80, -34, 170, 16, { fill: '#f1ead6', sw: 4 }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.12, ease.inOut), fx: 960, fy: 380 }, s);
      } },

    // 2. "That year, America decided...": the Capitol on a bright day
    { id: 'wallCapitol', from: T.capitol, sfx: [[0.2, 'whoosh', 0.3]],
      render(t, ctx) {
        let s = bg(SKY) + cloud(300 + t * 20, 170, 1.1) + cloud(1500 - t * 14, 120, 0.9) + cloud(1050 + t * 10, 260, 0.6);
        s += path('M-20,700 Q400,620 900,680 Q1400,630 1940,690 L1940,760 L-20,760 Z', { fill: '#a9c98a' });
        for (let x = 40; x < W; x += 130) s += circle(x, 690 + rnd(x) * 10, 46 + rnd(x + 1) * 16, { fill: rnd(x + 2) > 0.5 ? '#6f9c4f' : '#5f8c44', sw: 5 });
        s += at({ x: 960, y: 760, s: 1.25 }, capitol());
        s += at({ x: 960, y: 760 - 1.25 * 532 - 14 }, usFlag({ t, pole: 90, w: 70, h: 44 }));
        s += rect(-20, 760, W + 40, 340, { fill: GRASS, stroke: 'none' }) + line(-20, 760, W + 20, 760);
        s += path('M840,760 L1080,760 L1300,1100 L620,1100 Z', { fill: '#e3d8bd' }) + line(840, 760, 620, 1100, { sw: 5 }) + line(1080, 760, 1300, 1100, { sw: 5 });
        s += roundTree(330, 900, 1.3, 1) + roundTree(1600, 920, 1.4, 3) + roundTree(120, 1000, 1.1, 5) + roundTree(1820, 1020, 1.2, 7);
        // two tiny passers-by on the path
        s += at({ x: tween(t, 0, ctx.dur, 900, 960), y: 900, s: 0.42 }, person(extra(2), { ...idle(t, 2), stride: Math.sin(t * 7) * 0.5, armL: 'down', armR: 'down' }));
        s += at({ x: tween(t, 0, ctx.dur, 1110, 1060), y: 960, s: 0.48 }, person(extra(5), { ...idle(t, 5), stride: Math.sin(t * 7 + 1) * 0.5, face: -0.4, armL: 'down', armR: 'down' }));
        const bird = (x, y) => path(`M${x - 20},${y} q10,-12 20,0 q10,-12 20,0`, { sw: 5 });
        const bx = tween(t, 0.4, ctx.dur, 1300, 600, ease.linear);
        s += bird(bx, 300 + Math.sin(t * 3) * 10) + bird(bx + 60, 330) + bird(bx + 30, 270);
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.07), fx: 960, fy: 520 }, s);
      } },

    // 3. "...its best AI chips were too powerful to sell to China": officials around a glowing chip under glass
    { id: 'wallPowerful', from: T.powerful, sfx: [[Wd('wall02', 'powerful') - T.powerful, 'rise', 0.6], [Wd('wall02', 'China') - T.powerful, 'thud', 0.4]],
      render(t, ctx) {
        const tp = ctx.rel(Wd('wall02', 'powerful')), tc = ctx.rel(Wd('wall02', 'China'));
        const g = ramp(t, tp - 0.5, tp + 0.4, ease.out), back = ramp(t, tp, tp + 0.35, ease.back);
        let s = bg('#d9cdb8');
        for (let x = -40; x < W + 40; x += 90) s += rect(x, -10, 90, 760, { fill: x % 180 ? '#c9b89c' : '#cfbfa3', sw: 4 });
        s += rect(-10, 720, W + 20, 30, { fill: '#8a5a3a', sw: 5 });
        for (const x of [330, 1590]) s += at({ x, y: 330 }, bigWindow(300, 420, { sky: '#cfe6f2', cols: 2 })) + at({ x: x - 200, y: 90 }, curtain(560, 120, { side: -1, color: '#2c4a78' })) + at({ x: x + 200, y: 90 }, curtain(560, 120, { side: 1, color: '#2c4a78' }));
        s += rect(-10, 70, W + 20, 30, { fill: '#8a5a3a', sw: 5 });
        // the chip shines on the faces
        s += `<ellipse cx="960" cy="640" rx="${400 + g * 500}" ry="${200 + g * 300}" fill="#d8ffb0" opacity="${(0.15 + g * 0.45).toFixed(2)}" filter="url(#glow)"/>`;
        const who = [[extra(9), 560, -1, 11], [official, 960, 0, 3], [extra(4), 1360, 1, 17]];
        for (const [cfg, x, side, seed] of who) {
          const isOff = cfg === official, stop = isOff && t > tc - 0.1;
          s += at({ x, y: 1015, s: 1.55 }, person(cfg, { ...idle(t, seed), legs: false, face: side * -0.3, lookY: 0.6, lookX: -side * 0.5, lean: side * 7 * back, mood: g > 0.5 ? (isOff && stop ? 'determined' : 'surprised') : 'neutral', wide: g > 0.5 && !stop,
            armL: stop ? [-60, -250] : 'table', armR: stop ? [140 + 40 * ramp(t, tc - 0.1, tc + 0.15, ease.back), -330] : 'table', sweat: !isOff && g > 0.5 ? t : 0 }));
        }
        // long table
        s += path('M120,700 L1800,700 L1880,770 L40,770 Z', { fill: '#6e3f26' }) + rect(30, 770, 1860, 340, { fill: '#5a311d' }) + flat('M30,770 H1890 V790 H30 Z', 'rgba(0,0,0,0.25)');
        s += path('M300,712 L1620,712 L1680,758 L240,758 Z', { fill: '#2f4a3a', sw: 4 });
        for (const x of [380, 1540]) s += at({ x, y: 740, r: x < 900 ? -5 : 4 }, rect(-80, -14, 160, 16, { fill: '#fffdf6', sw: 4 }));
        // the glass dome with the chip
        s += ellipse(960, 742, 190, 22, { fill: '#c9c6c0' }) + at({ x: 960, y: 640, s: 0.62 }, siliconChip({ w: 160, glow: g }));
        s += path('M790,738 L790,620 Q790,450 960,446 Q1130,450 1130,620 L1130,738', { fill: 'rgba(220,240,250,0.32)', sw: 6 }) + path('M830,640 Q830,510 920,488', { stroke: 'rgba(255,255,255,0.8)', sw: 10 });
        for (let i = 0; i < 5; i++) { const a = i * 1.3 + t * 2; s += at({ x: 960 + Math.cos(a) * 240, y: 560 + Math.sin(a) * 120, s: g * (0.6 + 0.4 * Math.sin(t * 6 + i)) }, sparkle(22)); }
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.02, 1.1), fx: 960, fy: 600 }, s);
      } },

    // 4. "So it built a wall.": a brick wall shoots up across the land, the gate slams and locks
    { id: 'wallBuilt', from: T.built, sfx: [[0.05, 'rise', 0.6], [Wd('wall02', 'wall') - T.built, 'thud', 0.9], [Wd('wall02', 'wall') - T.built + 0.3, 'tick', 0.8]],
      render(t, ctx) {
        const tw = ctx.rel(Wd('wall02', 'wall')), r = ramp(t, 0.05, tw - 0.1, ease.out), shut = ramp(t, tw - 0.25, tw, ease.in), lk = pop(t, tw + 0.25, 0.3);
        let s = bg(SKY) + cloud(400, 150, 1) + cloud(1450, 110, 0.8);
        s += path('M-20,620 Q300,520 700,600 Q1100,520 1500,590 Q1700,560 1940,600 L1940,800 L-20,800 Z', { fill: '#a9c98a' });
        s += rect(-20, 800, W + 40, 300, { fill: GRASS, stroke: 'none' }) + line(-20, 800, W + 20, 800);
        s += path('M890,800 L1030,800 L1280,1100 L640,1100 Z', { fill: '#9d988f' }) + line(960, 830, 960, 1100, { stroke: '#f4ecd8', sw: 10, dash: '40 40' });
        const sh = shake(t, tw, 10, 0.35);
        s += at({ x: sh, y: 0 },
          at({ x: -60, y: 800 }, brickWall(720, 414, { rise: r, seed: 2 })) + at({ x: 1200, y: 800 }, brickWall(780, 414, { rise: r, seed: 5 })) +
          at({ x: 960, y: 800, sy: r }, gate({ w: 300, h: 360, open: 1 - shut, lock: lk })));
        for (let i = 0; i < 8; i++) { const k = ramp(t, tw, tw + 0.6, ease.out); if (k > 0 && k < 1) s += circle(700 + i * 70, 800 - k * (40 + rnd(i) * 60), 26 * (1 - k) + 6, { fill: '#d8d2c2', sw: 4, op: 1 - k }); }
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.06), fx: 960, fy: 640 }, s);
      } },

    // 5. wall03 OFFICIAL: split screen phone call (two-shot)
    { id: 'wallCall', from: T.call, sfx: [[0.05, 'ring', 0.35]],
      render(t, ctx) {
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.04), fx: 960, fy: 480 }, split(washRoom(t, ctx), nvRoom(t, ctx))) + lineSub(ctx, DIALOGUE);
      } },
    // 6. wall04 SALES: single on the Nvidia side
    { id: 'wallSales', from: T.sales,
      render(t, ctx) {
        return cam({ zoom: tween(t, 0, ctx.dur, 1.55, 1.62), fx: 1420, fy: 470 }, nvRoom(t, ctx, { mood: 'worried', armL: [-150, -250] })) + lineSub(ctx, DIALOGUE);
      } },
    // 7. wall05 OFFICIAL: "Think of a small number."
    { id: 'wallOfficial', from: T.off,
      render(t, ctx) {
        return cam({ zoom: tween(t, 0, ctx.dur, 1.55, 1.64), fx: 500, fy: 470 }, washRoom(t, ctx, { armR: [150, -300] })) + lineSub(ctx, DIALOGUE);
      } },
    // 8. "Now think smaller." back to the two-shot: the sales person sinks
    { id: 'wallSmaller', from: T.smaller,
      render(t, ctx) {
        const sink = ramp(t, 0.3, 1.0);
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.04, 1.08), fx: 960, fy: 480 }, split(washRoom(t, ctx, { armR: [110, -230] }), nvRoom(t, ctx, { mood: 'sad', pose: { sweat: t, bob: 30 * sink, tilt: -6 * sink, lookY: 0.4 } }))) + lineSub(ctx, DIALOGUE);
      } },

    // 9. "For Nvidia, China had been one of its biggest markets.": the dark map, chips out, money back
    { id: 'wallMarket', from: T.market, sfx: [[0.1, 'whoosh', 0.4], [Wd('wall06', 'Nvidia') - T.market, 'pop', 0.6], [Wd('wall06', 'China') - T.market, 'pop', 0.7], [Wd('wall06', 'biggest') - T.market, 'cash', 0.8]],
      render(t, ctx) {
        const mw = 1600, ox = 160, oy = 250, tn = ctx.rel(Wd('wall06', 'Nvidia')), tc = ctx.rel(Wd('wall06', 'China')), tb = ctx.rel(Wd('wall06', 'biggest'));
        const [ux, uy] = mapXY(-122, 37.4, { w: mw }), [cx, cy] = mapXY(108, 33, { w: mw });
        const U = [ox + ux, oy + uy], Cn = [ox + cx, oy + cy], mid = [(U[0] + Cn[0]) / 2, Math.min(U[1], Cn[1]) - 330];
        const bez = (k, m) => [(1 - k) ** 2 * U[0] + 2 * (1 - k) * k * m[0] + k * k * Cn[0], (1 - k) ** 2 * U[1] + 2 * (1 - k) * k * m[1] + k * k * Cn[1]];
        let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5);
        s += at({ x: ox, y: oy, op: ramp(t, 0, 0.5) }, worldMap({ w: mw, sea: DARK.bg, land: '#1d3a22', coast: DARK.green, sw: 4, gridColor: 'rgba(143,209,79,0.1)', shade: false }));
        const cg = ramp(t, tc - 0.1, tc + 0.4, ease.out);
        if (cg > 0) s += `<ellipse cx="${Cn[0]}" cy="${Cn[1]}" rx="${190 * cg}" ry="${120 * cg}" fill="#8fd14f" opacity="0.35" filter="url(#glow)"/>` + at({ x: Cn[0] - 20, y: Cn[1] - 150, s: pop(t, tc, 0.35) }, text('CHINA', 0, 0, { font: 'hand', weight: 700, size: 76, fill: DARK.green }));
        const flow = ramp(t, tc + 0.1, tc + 0.6, ease.out);
        if (flow > 0) {
          s += path(`M${U[0]},${U[1]} Q${mid[0]},${mid[1]} ${Cn[0]},${Cn[1]}`, { stroke: DARK.soft, sw: 5, dash: '14 16', op: flow });
          const m2 = [mid[0], mid[1] + 420];
          s += path(`M${U[0]},${U[1]} Q${m2[0]},${m2[1]} ${Cn[0]},${Cn[1]}`, { stroke: '#e8b54a', sw: 4, dash: '10 16', op: flow * 0.7 });
          for (let i = 0; i < 6; i++) {
            const k = ((t - tc) * 0.35 + i / 6) % 1, [x, y] = bez(k, mid); s += at({ x, y, s: 0.5 * flow }, crate({ w: 70, h: 54, seed: i }));
            const k2 = 1 - (((t - tc) * 0.35 + i / 6 + 0.08) % 1), [x2, y2] = bez(k2, m2); s += circle(x2, y2, 14 * flow, { fill: '#f4c43a', sw: 4 }) + text('$', x2, y2 + 7, { size: 20, font: 'marker', fill: '#8a5c10', op: flow });
          }
        }
        s += at({ x: U[0], y: U[1] - 70, s: pop(t, tn, 0.35) * 0.55 }, nvidiaLogo({ word: false })) + circle(U[0], U[1], 12, { fill: DARK.green, sw: 4 });
        s += at({ x: Cn[0] + 200, y: Cn[1] + 160, s: pop(t, tb, 0.45) * (1.1 + 0.05 * Math.sin(t * 5)) }, moneyBag({ size: 1, color: '#c9a46a' }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.08), fx: Cn[0], fy: Cn[1] }, s);
      } },

    // 10. "Now the front door was locked.": Nvidia's front door gets a chain and a padlock
    { id: 'wallLocked', from: T.locked, sfx: [[Wd('wall06', 'locked') - T.locked - 0.3, 'swish', 0.5], [Wd('wall06', 'locked') - T.locked, 'thud', 0.9], [Wd('wall06', 'locked') - T.locked + 0.15, 'tick', 0.9]],
      render(t, ctx) {
        const tl = ctx.rel(Wd('wall06', 'locked')), ch = ramp(t, tl - 0.35, tl - 0.05, ease.out), lk = pop(t, tl, 0.3);
        let s = bg('#4b5a52');
        for (let y = 40; y < 900; y += 90) s += line(-10, y, W + 10, y, { stroke: '#41504a', sw: 6 });
        for (let x = 0; x < W; x += 320) s += line(x, -10, x, 900, { stroke: '#41504a', sw: 6 });
        s += rect(-10, 900, W + 20, 200, { fill: '#b9b3a6', stroke: 'none' }) + line(-10, 900, W + 10, 900);
        for (let x = -40; x < W; x += 160) s += line(x, 900, x - 80, 1100, { sw: 4, op: 0.25 });
        // the entrance
        s += rect(560, 160, 800, 760, { fill: '#2a2932' }) + rect(600, 260, 720, 640, { fill: '#cfe6ee', sw: 6 });
        for (let i = 0; i < 4; i++) s += at({ x: 640 + i * 70, y: 900 }, crate({ w: 120, h: 86 + (i % 2) * 20, seed: i + 3 })) + at({ x: 1080 + (i % 2) * 120, y: 900 - Math.floor(i / 2) * 90 }, crate({ w: 120, h: 86, seed: i + 7 }));
        s += flat('M600,260 L760,260 L620,900 L600,900 Z', '#fff', 0.25) + flat('M820,260 L870,260 L700,900 L650,900 Z', '#fff', 0.18) + flat('M1000,260 L1130,260 L1000,900 L900,900 Z', '#fff', 0.14);
        s += line(960, 260, 960, 900, { sw: 10 }) + rect(600, 260, 720, 640, { sw: 8 });
        s += rect(920, 520, 18, 180, { fill: '#c9c6c0', sw: 5, r: 8 }) + rect(982, 520, 18, 180, { fill: '#c9c6c0', sw: 5, r: 8 });
        s += rect(520, 96, 880, 84, { fill: '#3a3942', sw: 6 }) + at({ x: 830, y: 138, s: 0.62 }, nvidiaLogo({ wordColor: '#fbf8f0' }));
        s += at({ x: 420, y: 900, s: 0.9 }, plant({ h: 380 })) + at({ x: 1500, y: 900, s: 0.9 }, plant({ h: 380, leaf: '#5c9a44' })) + at({ x: 470, y: 420 }, sconce({ on: 1 })) + at({ x: 1450, y: 420 }, sconce({ on: 1 }));
        s += path('M700,930 L1220,930 L1250,990 L670,990 Z', { fill: '#7a5a3e', sw: 5 });
        if (ch > 0) {
          const sx = 960, sy = 610;
          s += chain(lerp(sx - 300, 900, ch), sy - 60, lerp(sx + 300, 1020, ch), sy + 40) + chain(lerp(sx - 300, 900, ch), sy + 50, lerp(sx + 300, 1020, ch), sy - 50);
          s += at({ x: sx, y: sy + 70, s: 1.5 * lk, r: shake(t, tl, 6, 0.4) }, padlock({ open: 1 - ramp(t, tl, tl + 0.12) }));
        }
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.14), fx: 960, fy: 620 }, s);
      } },

    // 11. "So Nvidia did what engineers do.": the lab, engineers lean in over a chip; one picks up a file
    { id: 'wallEngineers', from: T.eng, sfx: [[Wd('wall07', 'engineers') - T.eng, 'pop', 0.5], [Wd('wall07', 'do') - T.eng + 0.2, 'scribble', 0.6]],
      render(t, ctx) {
        const te = ctx.rel(Wd('wall07', 'engineers')), td = ctx.rel(Wd('wall07', 'do')), lean = ramp(t, te - 0.2, te + 0.3, ease.back), file = ramp(t, td, td + 0.3, ease.back);
        let s = bg('#dfe6e2') + rect(-10, 640, W + 20, 460, { fill: '#c7d0cb', stroke: 'none' }) + line(-10, 640, W + 10, 640);
        s += at({ x: 90, y: 120 }, pegboard(520, 360)) + at({ x: 1530, y: 300 }, whiteboard(520, 330, { seed: 3 })) + at({ x: 960, y: 150, s: 0.6 }, nvidiaLogo({}));
        s += at({ x: 1530, y: 270, s: 1 }, path('M-180,40 L-100,-20 L-20,20 L60,-60 L160,-90', { sw: 6, stroke: '#76b82a' }));
        const crew = [[extra(0), 560, 1, 21], [extra(6), 960, 0, 22], [extra(3), 1360, -1, 23]];
        for (const [cfg, x, side, seed] of crew) {
          const mid = side === 0;
          s += at({ x, y: 1040, s: 1.5 }, person(cfg, { ...idle(t, seed), legs: false, face: side * 0.35, lookY: 0.9, lookX: side * 0.6, lean: side * 9 * lean, mood: mid && file > 0 ? 'determined' : 'neutral', mouth: mid && file > 0 ? 'smirk' : undefined,
            armL: mid ? 'table' : [-90, -170], armR: mid ? [120 - 30 * file, -170 - 120 * file] : [90, -170], holdR: mid ? at({ r: -40 }, rect(-10, -100, 20, 140, { fill: '#a9a9b4', sw: 5 }) + rect(-14, 30, 28, 60, { fill: C.red, sw: 5, r: 6 })) : '' }));
        }
        s += at({ x: 960, y: 820 }, workbench(1500, 300));
        s += at({ x: 960, y: 770, s: 0.8 }, siliconChip({ w: 180 })) + at({ x: 1280, y: 790 }, rect(-80, -20, 160, 20, { fill: '#fffdf6', sw: 4 }));
        s += at({ x: 700, y: 790 }, path('M0,0 L40,-160 L120,-200', { sw: 10 }) + circle(150, -200, 54, { fill: 'rgba(220,240,250,0.45)', sw: 8 }));
        if (file > 0.3) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (rnd(i + Math.floor(t * 8)) - 0.5) * 2.2; s += line(990 + Math.cos(a) * 30, 700 + Math.sin(a) * 30, 990 + Math.cos(a) * 80, 700 + Math.sin(a) * 80, { stroke: '#f6c945', sw: 6 }); }
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.07), fx: 960, fy: 640 }, s);
      } },

    // 12. "It built a slower chip that slipped just under the limit.": limbo in front of the wall
    { id: 'wallLimbo', from: T.limbo, sfx: [[0.3, 'whoosh', 0.4], [Wd('wall07', 'slipped') - T.limbo, 'swish', 0.6], [Wd('wall07', 'limit') - T.limbo + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        const ts = ctx.rel(Wd('wall07', 'slipped')), tl = ctx.rel(Wd('wall07', 'limit'));
        const x = keys(t, [[0.2, 2150], [ts, 1150, ease.out], [tl + 0.4, 540, ease.linear], [ctx.dur + 0.4, 150, ease.in]]);
        return limboSet(t, ctx, { bar: 770, chips: [[x, 0, 1 - ramp(t, ts + 0.6, tl + 0.4)]], lookX: x < 960 ? -0.8 : 0.8, mood: t > ts + 0.4 ? 'angry' : 'neutral', zoom: tween(t, 0, ctx.dur, 1, 1.05) });
      } },
    // 13. "Washington lowered the limit. Nvidia built another one.": the bar drops, chip one bonks, a flatter chip slides under
    { id: 'wallLower', from: T.lower, sfx: [[Wd('wall07', 'lowered') - T.lower + 0.5, 'thud', 0.7], [Wd('wall07', 'limit', 1) - T.lower + 0.5, 'crunch', 0.5], [Wd('wall07', 'another') - T.lower, 'whoosh', 0.5], [Wd('wall07', 'one', 1) - T.lower + 0.2, 'ding', 0.5]],
      render(t, ctx) {
        const tlo = ctx.rel(Wd('wall07', 'lowered')), tb = ctx.rel(Wd('wall07', 'limit', 1)) + 0.5, ta = ctx.rel(Wd('wall07', 'another'));
        const bar = tween(t, tlo, tlo + 0.5, 770, 810, ease.bounce);
        const x1 = keys(t, [[tlo + 0.4, 2150], [tb, 1505, ease.in], [tb + 0.35, 1640, ease.out]]);
        const x2 = keys(t, [[ta - 0.7, 2300], [ta, 1380, ease.out], [ta + 0.75, 620, ease.inOut], [ctx.dur + 1, 100, ease.in]]);
        const bump = shake(t, tb, 6, 0.4);
        return limboSet(t, ctx, { bar, barShake: bump, chips: [[x1, 0, 0, t > tb ? 'x' : ''], [x2, 0.75, 0]], lookX: x2 < 1100 ? -0.8 : 0.8, mood: t > ta + 0.5 ? 'worried' : 'smug', zoom: tween(t, 0, ctx.dur, 1.22, 1.28), fx: 1080, fy: 720, armUp: ramp(t, tlo - 0.1, tlo + 0.4) });
      } },

    // 14. "a polite game of cat and mouse, played with lawyers": chess and tea in a panelled room
    { id: 'wallChess', from: T.chess, sfx: [[Wd('wall08', 'polite') - T.chess + 0.3, 'tick', 0.6], [Wd('wall08', 'mouse') - T.chess, 'tick', 0.6], [Wd('wall08', 'lawyers') - T.chess, 'pop', 0.6], [Wd('wall08', 'lawyers') - T.chess + 0.25, 'pop', 0.6]],
      render(t, ctx) {
        const t1 = ctx.rel(Wd('wall08', 'polite')), t2 = ctx.rel(Wd('wall08', 'mouse')), tl = ctx.rel(Wd('wall08', 'lawyers'));
        const reachA = Math.max(0, Math.sin(clamp((t - t1 + 0.1) / 0.7) * Math.PI)), reachB = Math.max(0, Math.sin(clamp((t - t2 + 0.1) / 0.7) * Math.PI));
        let s = bg('#7a5a3e');
        for (let x = -40; x < W + 40; x += 120) s += rect(x, -10, 120, 700, { fill: x % 240 ? '#7a5a3e' : '#71523a', sw: 4 });
        // bookshelves
        for (const bx of [60, 1460]) {
          s += rect(bx, 120, 400, 560, { fill: '#5c3a26' });
          for (let r = 0; r < 4; r++) { s += rect(bx, 120 + r * 140 + 120, 400, 20, { fill: '#4a2e1e', sw: 4 }); let x = bx + 16; let i = 0; while (x < bx + 370) { const w = 22 + rnd(bx + r * 9 + i) * 20, h = 80 + rnd(bx + r * 13 + i) * 34; s += rect(x, 240 + r * 140 - h, w, h, { fill: [C.red, '#2c4a78', '#3f7a2c', '#d9b25a', '#6e2a28'][Math.floor(rnd(i * 3 + r + bx) * 5)], sw: 4 }); x += w + 4; i++; } }
        }
        s += at({ x: 960, y: 260, s: 0.85 }, wallClock(ctx.T, { r: 90 })) + rect(-10, 680, W + 20, 420, { fill: '#6e2a28', stroke: 'none' }) + line(-10, 680, W + 10, 680);
        s += path('M300,1100 L560,760 L1360,760 L1620,1100 Z', { fill: '#8a3a34', sw: 5 }) + path('M380,1100 L600,790 L1320,790 L1540,1100 Z', { stroke: '#d9b25a', sw: 6 });
        const chair = (x) => at({ x, y: 980 }, rect(-90, -430, 180, 260, { fill: '#8a3a34', r: 30 }) + rect(-110, -180, 220, 50, { fill: '#8a3a34', r: 16 }) + line(-80, -130, -86, 0, { sw: 12 }) + line(80, -130, 86, 0, { sw: 12 }));
        s += chair(560) + chair(1360);
        const papers = (x, k) => at({ x, y: 980, s: k }, [0, 1, 2].map(i => rect(-80 + i * 6, -60 - i * 56, 160, 56, { fill: '#e8dcb8', sw: 5 }) + rect(-30 + i * 6, -40 - i * 56, 60, 14, { fill: '#fbf8f0', sw: 3 })).join(''));
        s += papers(300, pop(t, tl, 0.35)) + papers(1620, pop(t, tl + 0.25, 0.35));
        s += at({ x: 560, y: 980, s: 1.05 }, person(official, { ...idle(t, 3), legs: 'sit', face: 0.6, lookX: 0.8, lookY: 0.5, mood: 'smug', tilt: 4 * Math.sin(clamp((t - t1) / 0.5) * Math.PI), armL: 'table', armR: [120 + 120 * reachA, -250 + 20 * reachA] }));
        s += at({ x: 1360, y: 980, s: 1.05 }, person(extra(4), { ...idle(t, 14), legs: 'sit', face: -0.6, lookX: -0.8, lookY: 0.5, mood: 'smug', tilt: -4 * Math.sin(clamp((t - t2) / 0.5) * Math.PI), armR: 'table', armL: [-120 - 120 * reachB, -250 + 20 * reachB] }));
        s += at({ x: 960, y: 740 }, chessTable({ w: 560, d: 130 }));
        const hopA = Math.sin(clamp((t - t1) / 0.5) * Math.PI) * 50, hopB = Math.sin(clamp((t - t2) / 0.5) * Math.PI) * 50;
        s += at({ x: t > t1 ? 880 : 840, y: 690 - hopA }, chipPawn({ s: 0.7 })) + at({ x: 800, y: 660 }, chipPawn({ s: 0.62 }));
        s += at({ x: t > t2 ? 1050 : 1090, y: 690 - hopB }, chipPawn({ s: 0.7, color: '#3a3942' })) + at({ x: 1130, y: 660 }, chipPawn({ s: 0.62, color: '#3a3942' }));
        s += at({ x: 720, y: 728, s: 0.6 }, teaCup({ steam: t })) + at({ x: 1200, y: 728, s: 0.6 }, teaCup({ steam: t + 1 }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.3, 1.38), fx: 960, fy: 720 }, s);
      } },

    // 15. "But somewhere else, a rougher game had started.": night, a van, crates, faceless figures
    { id: 'wallRough', from: T.rough, sfx: [[0.2, 'boom', 0.35], [Wd('wall08', 'rougher') - T.rough, 'thud', 0.6], [Wd('wall08', 'started') - T.rough, 'thud', 0.5]],
      render(t, ctx) {
        const tr = ctx.rel(Wd('wall08', 'rougher')), lamp = 0.7 + 0.3 * (Math.sin(t * 23) > -0.6 ? 1 : 0.2);
        let s = bg('#1d2342');
        for (let i = 0; i < 40; i++) s += circle(rnd(i) * W, rnd(i + 50) * 420, 2 + rnd(i + 9) * 2, { fill: '#fff', stroke: 'none', op: 0.5 + 0.5 * Math.sin(t * 3 + i) });
        s += circle(1640, 160, 60, { fill: '#f6efc8', sw: 6 }) + circle(1620, 150, 12, { fill: '#e3dab0', stroke: 'none' });
        s += path('M-20,300 L560,300 L560,240 L900,240 L900,900 L-20,900 Z', { fill: '#2a3050' }) + path('M560,240 L730,170 L900,240', { fill: '#2a3050' });
        for (let i = 0; i < 5; i++) s += rect(40 + i * 100, 420, 60, 80, { fill: i === 2 ? '#ffe6a0' : '#1d2342', sw: 5 });
        s += rect(600, 560, 260, 340, { fill: '#1d2342', sw: 6 }) + flat('M600,900 L860,900 L980,1080 L480,1080 Z', '#ffe9a8', 0.12);
        s += rect(-20, 900, W + 40, 200, { fill: '#2b2e44', stroke: 'none' }) + line(-20, 900, W + 20, 900);
        s += path('M1700,900 L1700,330 Q1700,300 1660,300 L1600,300', { sw: 12 }) + rect(1560, 290, 60, 24, { fill: '#3a3942', sw: 5 }) + flat(`M1570,314 L1610,314 L1760,900 L1380,900 Z`, '#ffe9a8', 0.16 * lamp);
        s += at({ x: 1300, y: 940 }, van({ color: '#8d8fa6', back: 1 }));
        for (let i = 0; i < 3; i++) s += at({ x: 1000 + i * 40, y: 940 - i * 70 }, crate({ w: 130, h: 70, seed: i + 2 }));
        const k = ramp(t, tr - 0.5, tr, ease.inOut), cx = lerp(820, 1010, k), cy = lerp(780, 690, k) - Math.sin(k * Math.PI) * 60;
        s += at({ x: 760, y: 960, s: 0.95 }, person(shadowCfg, { ...idle(t, 31), face: 0.5, armL: [60 + 80 * k, -270 - 60 * k], armR: [140 + 80 * k, -260 - 60 * k], lean: 6 * k }));
        s += at({ x: cx, y: cy }, crate({ w: 130, h: 70, seed: 9 }));
        s += at({ x: 1560, y: 980, s: 0.9 }, person(shadowCfg, { ...idle(t, 33), face: -0.4, armL: [-150, -260], armR: 'hip' }));
        const ba = -0.5 + Math.sin(t * 1.4) * 0.25;
        s += `<path d="M1440,710 L${1440 + Math.cos(Math.PI + ba) * 900},${710 + Math.sin(Math.PI + ba) * 900 - 200} L${1440 + Math.cos(Math.PI + ba + 0.3) * 900},${710 + Math.sin(Math.PI + ba + 0.3) * 900 - 200} Z" fill="#fff6c8" opacity="0.14"/>`;
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.06, 1), fx: 1100, fy: 700 }, s);
      } },

    // 16. "But a wall only works if you know where all the gates are.": pan along the wall, one way around after another
    { id: 'wallGates', from: T.gates, sfx: [[0.1, 'whoosh', 0.35], [Wd('wall09', 'know') - T.gates, 'pop', 0.5], [Wd('wall09', 'all') - T.gates, 'pop', 0.5], [Wd('wall09', 'gates') - T.gates, 'pop', 0.6]],
      render(t, ctx) {
        const pan = tween(t, 0, ctx.dur, 0, 2000, ease.inOut);
        let s = bg(SKY) + cloud(400 - pan * 0.2, 150) + cloud(1300 - pan * 0.2, 110, 0.8) + cloud(2100 - pan * 0.2, 170, 1.1);
        let w = path('M-200,620 Q300,540 800,600 Q1300,540 1900,590 Q2500,540 3100,600 Q3600,560 4200,600 L4200,820 L-200,820 Z', { fill: '#a9c98a' });
        w += rect(-200, 820, 4400, 300, { fill: GRASS, stroke: 'none' }) + line(-200, 820, 4200, 820);
        w += at({ x: -200, y: 820 }, brickWall(700, 414, { seed: 2 })) + at({ x: 650, y: 820 }, gate({ w: 300, h: 360, lock: 1 }));
        w += at({ x: 1090, y: 820 }, brickWall(3200, 414, { seed: 8 }));
        // a little side door, ajar
        w += rect(1500, 560, 160, 260, { fill: '#2a2932' }) + poly([[1500, 560], [1580, 540], [1580, 840], [1500, 820]], { fill: '#8a5a3a' }) + circle(1568, 700, 8, { fill: '#d9b25a', sw: 3 });
        // a ladder over the top
        w += at({ x: 2220, y: 820, r: 14 }, line(-50, 0, -50, -500, { sw: 14, stroke: '#b07a4e' }) + line(50, 0, 50, -500, { sw: 14, stroke: '#b07a4e' }) + line(-50, 0, -50, -500, { sw: 4, op: 0.5 }) + [0, 1, 2, 3, 4, 5, 6].map(i => line(-50, -40 - i * 66, 50, -40 - i * 66, { sw: 10, stroke: '#b07a4e' })).join(''));
        // a hole with a crate poking through
        w += path('M2800,820 L2790,690 L2830,640 L2900,630 L2960,660 L2990,720 L2990,820 Z', { fill: '#2a2932' }) + at({ x: 2810, y: 820 }, crate({ w: 160, h: 110, seed: 4 })) + [0, 1, 2, 3].map(i => at({ x: 2760 + i * 70, y: 840 + (i % 2) * 10, r: i * 30 }, rect(-24, -12, 48, 24, { fill: '#b8664c', sw: 4 }))).join('');
        // a tunnel under it
        w += ellipse(3420, 870, 120, 50, { fill: '#2a2932' }) + path('M3300,870 Q3420,760 3540,870', { fill: '#8a5a3a' }) + ellipse(3420, 880, 100, 34, { fill: '#1c1b22' }) + path('M3560,860 Q3620,800 3700,860 Z', { fill: '#8a5a3a' });
        s += at({ x: -pan, y: 0 }, w);
        return zoomAt({ zoom: 1.0 + 0.04 * Math.sin(t * 0.8), fx: 960, fy: 600 }, s);
      } },

    // 17. "And these chips had a problem. They were worth more than gold...": the scale tips toward the chip
    { id: 'wallScale', from: T.scale, sfx: [[Wd('wall09', 'chips') - T.scale + 0.25, 'thud', 0.6], [Wd('wall10', 'gold') - T.scale, 'ding', 0.6], [Wd('wall10', 'gold') - T.scale + 0.25, 'ding', 0.6], [Wd('wall10', 'gold') - T.scale + 0.5, 'ding', 0.6]],
      render(t, ctx) {
        const tc = ctx.rel(Wd('wall09', 'chips')) + 0.25, tg = ctx.rel(Wd('wall10', 'gold'));
        const chipY = tween(t, tc - 0.45, tc, -500, 0, ease.in), nb = [0, 1, 2].filter(i => t > tg + i * 0.25).length;
        const tilt = keys(t, [[tc - 0.05, 0], [tc + 0.3, -14, ease.back], [tg, -14], [tg + 0.8, -9, ease.out]]) + shake(t, tc, 2, 0.4);
        let s = bg('#2f4a3a');
        for (let x = 0; x < W; x += 240) s += rect(x + 20, 80, 200, 520, { stroke: 'rgba(0,0,0,0.25)', sw: 6, r: 6 });
        s += rect(-10, 700, W + 20, 400, { fill: '#5a311d', stroke: 'none' }) + line(-10, 700, W + 10, 700);
        s += flat('M760,-10 L1160,-10 L1460,1100 L460,1100 Z', '#fff2b0', 0.12);
        s += at({ x: 280, y: 860, s: 1.05 }, safeDoor()) + at({ x: 1650, y: 330, s: 0.9 }, wallClock(ctx.T, { r: 90 }));
        s += ellipse(960, 950, 420, 40, { fill: 'rgba(0,0,0,0.3)', stroke: 'none' }) + rect(560, 860, 800, 80, { fill: '#3a2416', r: 8 });
        const left = chipY > -499 ? at({ y: chipY }, ellipse(0, -14, 90, 26, { fill: '#8a2a3a', sw: 5 }) + at({ x: 0, y: -60, s: 0.45 }, siliconChip({ w: 150, glow: 0.4 + 0.3 * Math.sin(t * 4) }))) : '';
        let right = '';
        for (let i = 0; i < nb; i++) { const k = ramp(t, tg + i * 0.25, tg + i * 0.25 + 0.2, ease.in); right += at({ x: (i % 2 ? 30 : -30), y: -i * 50 - (1 - k) * 300 }, goldBar({ w: 160, h: 50 })); }
        s += at({ x: 960, y: 860 }, balanceScale({ tilt, left, right }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.07), fx: 960, fy: 560 }, s);
      } },

    // 18. "...and they fit in a suitcase.": chips drop into a foam tray, the lid snaps shut
    { id: 'wallSuitcase', from: T.suitcase, sfx: [[0.15, 'pop', 0.4], [0.35, 'pop', 0.4], [0.55, 'pop', 0.4], [Wd('wall10', 'suitcase') - T.suitcase, 'thud', 0.8], [Wd('wall10', 'suitcase') - T.suitcase + 0.25, 'tick', 0.8]],
      render(t, ctx) {
        const ts = ctx.rel(Wd('wall10', 'suitcase')), lid = 1 - ramp(t, ts - 0.3, ts, ease.in);
        let s = bg('#e3d5c0');
        for (let x = -30; x < W; x += 80) s += line(x, -10, x, 560, { stroke: '#dacbb3', sw: 18 });
        s += rect(-10, 560, W + 20, 540, { fill: '#a88f74', stroke: 'none' }) + line(-10, 560, W + 10, 560);
        s += at({ x: 1600, y: 300 }, rect(-150, -110, 300, 220, { fill: '#5c3a26', r: 6 }) + rect(-128, -88, 256, 176, { fill: '#bfe3f2', sw: 5 }) + path('M-128,60 L-40,-20 L20,30 L80,-10 L128,40 L128,88 L-128,88 Z', { fill: '#86ad57', sw: 5 }));
        s += at({ x: 260, y: 640 }, rect(-110, -80, 220, 260, { fill: '#8a5a3a' }) + rect(-96, -40, 192, 60, { fill: '#9a6a4a', sw: 4 }) + circle(0, -10, 8, { fill: '#d9b25a', sw: 3 })) + at({ x: 260, y: 560, s: 0.75 }, deskLamp({ on: 1, shade: '#c06a45' }));
        // bed
        s += rect(460, 240, 1000, 420, { fill: '#6e3f26', r: 30 }) + path('M420,600 L1500,600 L1560,900 L360,900 Z', { fill: '#fbf8f0' }) + rect(360, 900, 1200, 90, { fill: '#e3ded2' }) + path('M380,760 L1540,760 L1560,900 L360,900 Z', { fill: '#4a7fc1' }) + rect(360, 900, 1200, 90, { fill: '#3d6aa6' });
        s += path('M560,520 Q560,470 620,470 L860,470 Q920,470 920,520 L920,600 L560,600 Z', { fill: '#fbf8f0' }) + path('M1000,520 Q1000,470 1060,470 L1300,470 Q1360,470 1360,520 L1360,600 L1000,600 Z', { fill: '#fbf8f0' });
        let inside = rect(-200, -60, 400, 120, { fill: '#46454f', stroke: 'none' });
        for (let i = 0; i < 6; i++) {
          const cx = -150 + i * 60, k = ramp(t, 0.05 + i * 0.12, 0.25 + i * 0.12, ease.in);
          inside += rect(cx - 24, -40, 48, 80, { fill: '#2a2932', sw: 4, r: 4 });
          if (k > 0) inside += at({ x: cx, y: -(1 - k) * 260, s: 0.22 }, siliconChip({ w: 160 }));
        }
        s += at({ x: 960, y: 820, s: 1.3, r: shake(t, ts, 1.5, 0.3) }, suitcase({ open: lid, inside }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.08), fx: 960, fy: 660 }, s);
      } },

    // 19. "One server full of them could cost more than a house.": a rack next to a house, price tags
    { id: 'wallHouse', from: T.house, sfx: [[Wd('wall11', 'server') - T.house, 'whoosh', 0.5], [Wd('wall11', 'cost') - T.house, 'cash', 0.7], [Wd('wall11', 'house') - T.house, 'pop', 0.6]],
      render(t, ctx) {
        const tsv = ctx.rel(Wd('wall11', 'server')), tc = ctx.rel(Wd('wall11', 'cost')), th = ctx.rel(Wd('wall11', 'house'));
        let s = bg(SKY) + cloud(300, 140, 0.9) + cloud(1500, 110, 1.1) + circle(1780, 120, 60, { fill: '#f6c945', sw: 6 });
        s += path('M-20,720 Q500,640 1000,700 Q1500,650 1940,700 L1940,820 L-20,820 Z', { fill: '#a9c98a' }) + rect(-20, 820, W + 40, 300, { fill: GRASS, stroke: 'none' }) + line(-20, 820, W + 20, 820);
        for (let x = -20; x < 1000; x += 60) s += rect(x, 740, 16, 90, { fill: '#fbf8f0', sw: 4 }) + poly([[x, 740], [x + 8, 726], [x + 16, 740]], { fill: '#fbf8f0', sw: 4 });
        s += rect(-20, 760, 1020, 14, { fill: '#fbf8f0', sw: 4 }) + rect(-20, 800, 1020, 14, { fill: '#fbf8f0', sw: 4 });
        s += at({ x: 560, y: 860, s: 1.15 }, house({})) + path('M500,860 L620,860 L680,1100 L440,1100 Z', { fill: '#e3d8bd' });
        s += roundTree(150, 900, 1.2, 4);
        const sx = keys(t, [[tsv - 0.1, 2200], [tsv + 0.5, 1360, ease.out]]);
        s += at({ x: sx, y: 900 }, ellipse(0, 6, 200, 20, { fill: C.shadow, stroke: 'none' }) + rect(-170, -20, 340, 24, { fill: '#c9c6c0', sw: 5 }) + circle(-130, 6, 16, { fill: INK }) + circle(130, 6, 16, { fill: INK }) + at({ y: -20 }, serverRack({ w: 300, h: 660, t })));
        s += at({ x: sx + 150, y: 300, s: pop(t, tc, 0.4), r: -6 + wob(t, 1, 3) * 3 }, path('M0,-60 L18,0', { sw: 4 }) + at({ x: -8, y: 0, r: 18 }, sideTag('$$$$$$$', { size: 64 })));
        s += at({ x: 640, y: 500, s: pop(t, th, 0.4), r: 4 + wob(t, 1, 5) * 3 }, path('M0,-60 L14,0', { sw: 4 }) + at({ x: -8, y: 0, r: 18 }, sideTag('$$$', { size: 48 })));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.06), fx: 960, fy: 600 }, s);
      } },

    // 20. "And in China, the demand had not gone anywhere.": the other side of the gate at dusk, a crowd of buyers
    { id: 'wallDemand', from: T.demand, sfx: [[0.2, 'whoosh', 0.4], [Wd('wall11', 'demand') - T.demand, 'cheer', 0.35], [Wd('wall11', 'anywhere') - T.demand + 0.3, 'boom', 0.35]],
      render(t, ctx) {
        const td = ctx.rel(Wd('wall11', 'demand')), surge = ramp(t, td - 0.2, td + 0.5, ease.out);
        let s = bg('#e9a06a') + flat(`M-10,0 H${W + 10} V260 Q${W / 2},360 -10,260 Z`, '#c8604a', 0.6) + circle(1500, 600, 120, { fill: '#f6d27a', stroke: 'none', op: 0.8 });
        s += path('M-20,640 Q400,580 900,630 Q1400,590 1940,640 L1940,760 L-20,760 Z', { fill: '#8c6a5a' });
        s += rect(-20, 760, W + 40, 360, { fill: '#a07a5a', stroke: 'none' }) + line(-20, 760, W + 20, 760);
        s += at({ x: -60, y: 760 }, brickWall(880, 414, { seed: 12, color: '#9a5442' })) + at({ x: 1180, y: 760 }, brickWall(820, 414, { seed: 13, color: '#9a5442' }));
        s += at({ x: 1030, y: 760 }, gate({ w: 300, h: 360, lock: 1 }));
        for (const x of [260, 1660]) s += at({ x, y: 1010 }, line(0, 0, 0, -520, { sw: 12 }) + rect(-30, -560, 60, 50, { fill: '#ffe9a8', sw: 6 }) + `<circle cx="0" cy="-535" r="90" fill="#ffe9a8" opacity="0.35" filter="url(#glow)"/>`);
        const crowd = [[420, 900, 0.95, 40], [620, 880, 0.9, 41], [820, 910, 1.0, 42], [1240, 890, 0.92, 43], [1440, 905, 1.0, 44], [1640, 885, 0.9, 45], [300, 1120, 1.08, 46], [640, 1140, 1.1, 47], [1420, 1130, 1.08, 49], [1770, 1120, 1.05, 50]];
        for (const [x, y, sc, seed] of crowd.sort((a, b) => a[1] - b[1])) {
          const jump = Math.max(0, Math.sin(t * 7 + seed)) * 24 * surge, up = (seed % 3) === 0;
          s += at({ x, y: y - jump, s: sc }, person(extra(seed), { ...idle(t, seed), view: 'back', armL: up ? [-130, -450 + Math.sin(t * 8 + seed) * 30 * surge] : 'down', armR: up ? 'down' : [140, -440 + Math.sin(t * 8 + seed + 1) * 30 * surge],
            holdL: up ? at({ y: 30, s: 0.45 }, moneyBag({})) : '', holdR: up ? '' : at({ y: 30, s: 0.45 }, moneyBag({})) }));
        }
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.1), fx: 1030, fy: 560 }, s);
      } },
  ];

  // limbo set: the official holds the bar in front of the wall; chips on skateboards ride under it from the right
  function limboSet(t, ctx, o) {
    const bar = o.bar, floor = 940, scale = 1.05;
    let s = bg(SKY) + cloud(300, 150, 0.9) + cloud(1500, 120, 1);
    s += at({ x: -100, y: 700 }, brickWall(2200, 414, { seed: 21 }));
    s += rect(-20, 700, W + 40, 420, { fill: GRASS, stroke: 'none' }) + line(-20, 700, W + 20, 700) + flat('M-20,980 H1940 V1100 H-20 Z', GRASS2);
    s += roundTree(1780, 720, 0.9, 2);
    // the post with a ruler
    s += rect(1388, 560, 24, 380, { fill: '#fbf8f0' });
    for (let y = 580; y < 940; y += 40) s += rect(1388, y, 24, 20, { fill: C.red, stroke: 'none' });
    s += rect(1388, 560, 24, 380, { fill: 'none' }) + ellipse(1400, 944, 60, 12, { fill: C.shadow, stroke: 'none' });
    for (let y = 600; y < 940; y += 20) s += line(1414, y, 1414 + (y % 100 ? 12 : 24), y, { sw: 3 });
    // the official, his arm holding the near end of the bar
    const hx = 170, hy = (bar - floor) / scale + (o.barShake || 0) / scale;
    s += at({ x: 540, y: floor, s: scale }, person(official, { ...idle(t, 3), face: 0.5, lookX: o.lookX, lookY: 0.5, mood: o.mood, armR: [hx, hy], armL: o.armUp ? [-140 + 40 * o.armUp, -300 - 40 * o.armUp] : 'hip' }));
    const bx0 = 540 + hx * scale;
    s += line(bx0, bar + (o.barShake || 0), 1420, bar, { sw: 26 }) + line(bx0, bar + (o.barShake || 0), 1420, bar, { sw: 14, stroke: '#f6c945' }) + circle(1420, bar, 10, { fill: C.grey4, sw: 4 });
    for (const [x, fl, glow, eyes] of o.chips) if (x > -200 && x < 2300) s += at({ x, y: floor }, chipBoard({ size: 110, flat: fl, glow })) + (eyes === 'x' ? at({ x: x - 30, y: floor - 190, s: 0.8 }, sparkle(26, { fill: '#f6c945' })) : '');
    return zoomAt({ zoom: o.zoom || 1, fx: o.fx || 960, fy: o.fy || 640 }, s);
  }
}

// heavy vault door on the wall (round). Origin = floor centre.
function safeDoor() {
  return rect(-180, -500, 360, 500, { fill: '#5b6068' }) + circle(0, -260, 150, { fill: '#8d939b', sw: 8 }) + circle(0, -260, 110, { fill: '#a9aeb5', sw: 6 }) +
    [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return line(Math.cos(a) * 30, -260 + Math.sin(a) * 30, Math.cos(a) * 90, -260 + Math.sin(a) * 90, { sw: 10 }); }).join('') + circle(0, -260, 30, { fill: '#5b6068', sw: 6 });
}
