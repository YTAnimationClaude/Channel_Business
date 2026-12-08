// Chapter "island" (lines island01-island12): Singapore, the number that makes no sense.
// Horizontal frame W = 1920, H = 1080. Structure follows scenes/cold.js: timing from the narration helper, drawn sets.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp, keys, shake, zoomAt, cam } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { lineSub, mouth } from '../../../engine/longform.js';
import { desk, paper } from '../../../engine/props/basics.js';
import { wallClock, plant, deskLamp } from '../../../engine/props/office.js';
import { wallCalendar } from '../../../engine/props/stagecraft.js';
import { island, cargoShip, crate, invoiceSheet, DARK } from '../props/common.js';
import { analyst, clerk } from '../cast.js';
import { nvidiaLogo } from '../props/wall.js';
import { worldMap, mapXY, baySkyline, paperStack, rubberStamp, filingCabinet, ceilingFan, binder, reportPage, dataCenter, hqTower, pine } from '../props/island.js';

const fmt = (v) => '$' + v.toFixed(1) + 'B';

export default function (n) {
  const S = (id) => n.start(id), Wd = (id, w, k) => n.word(id, w, k);
  const T = {
    city: S('island01') - 0.3, bars: S('island02') - 0.15, bars2: S('island03') - 0.1, share: Wd('island03', 'Eighteen') - 0.2,
    desk: S('island04') - 0.2, clerk1: S('island05') - 0.15, an2: S('island06') - 0.12, clerk2: S('island07') - 0.12, an3: S('island08') - 0.12,
    binder: S('island09') - 0.15, page: S('island10') - 0.1, two: Wd('island10', 'Less') - 0.15, boring: S('island11') - 0.15,
    invoices: Wd('island11', 'Big') - 0.15, ships: Wd('island11', 'The', 1) - 0.15, tree: S('island12') - 0.15, forest: Wd('island12', 'you', 1) - 0.2,
  };
  const DIALOGUE = ['island04', 'island05', 'island06', 'island07', 'island08', 'island09'];

  // ------------------------------------------------------------------ the accounts office (dialogue set)
  // o: { an: pose overrides for the analyst, cl: for the clerk, binder: 0..1 drop progress, stamp: lift px }
  const office = (t, ctx, o = {}) => {
    let s = bg('#e6dcc6');
    for (let x = -100; x < W + 100; x += 140) s += line(x, -10, x, 560, { stroke: '#ddd2ba', sw: 40 });
    s += rect(-10, 560, W + 20, 340, { fill: '#c9b99a', stroke: 'none' }) + line(-10, 560, W + 10, 560) + rect(-10, 548, W + 20, 18, { fill: '#a88f74', sw: 5 });
    s += rect(-10, 880, W + 20, 220, { fill: '#9c8f7c', stroke: 'none' }) + line(-10, 880, W + 10, 880);
    for (let x = -60; x < W; x += 190) s += line(x, 880, x - 120, 1100, { sw: 4, op: 0.2 });
    // window onto the bay
    s += at({ x: 250, y: 330 }, rect(-200, -190, 400, 380, { fill: '#e3ded2' }) + rect(-180, -170, 360, 340, { fill: '#bfe3f2', sw: 5 }) + at({ x: 0, y: 120, s: 0.21 }, baySkyline({ t })) + line(0, -170, 0, 170, { sw: 8, stroke: '#e3ded2' }) + line(0, -170, 0, 170, { sw: 3, op: 0.4 }) + rect(-180, -170, 360, 340) + rect(-214, 186, 428, 22, { fill: '#e3ded2', r: 5 }));
    s += at({ x: 960, y: -10 }, ceilingFan({ a: t * 5, drop: 70 }));
    s += at({ x: 780, y: 250, s: 0.8 }, wallClock(ctx.T, { r: 80, hour: 4.4, minute: 22 })) + at({ x: 1040, y: 230, s: 0.8 }, wallCalendar({ header: 'FY', big: '25', w: 200, h: 220 }));
    s += at({ x: 1640, y: 890 }, filingCabinet({ h: 520 })) + at({ x: 1850, y: 890 }, filingCabinet({ h: 520, color: '#7f868f' }));
    s += at({ x: 1640, y: 370 }, paperStack({ n: 12, w: 170, seed: 3 })) + at({ x: 1850, y: 370 }, paperStack({ n: 22, w: 170, seed: 4 }));
    s += at({ x: 110, y: 890, s: 0.85 }, plant({ h: 360, sway: wob(t, 0.5, 4) }));
    // the clerk behind the desk
    const cl = { ...idle(t, 9), legs: false, face: -0.3, lookX: -0.7, mood: 'neutral', mouth: 'flat', talk: Math.max(mouth(ctx, 'island05'), mouth(ctx, 'island07'), mouth(ctx, 'island09')), armL: 'table', armR: 'table', ...(o.cl || {}) };
    s += at({ x: 1250, y: 985, s: 1.05 }, rect(-110, -520, 220, 300, { fill: '#3a3942', r: 30 }) + person(clerk, cl));
    s += at({ x: 1250, y: 800 }, desk(780, 300, { top: '#b07a4e', front: '#8a5a3a' }));
    s += at({ x: 960, y: 770 }, paperStack({ n: 34, w: 190, seed: 1 })) + at({ x: 1070, y: 776 }, paperStack({ n: 16, w: 170, seed: 2 }));
    s += at({ x: 1530, y: 772 }, paperStack({ n: 40, w: 190, seed: 5 }));
    s += at({ x: 1400, y: 780, s: 0.7 }, rubberStamp({ lift: o.stamp || 0 }));
    if (o.binder !== undefined) { const k = o.binder; s += at({ x: 1170, y: lerp(260, 796, k), s: 0.5, r: (1 - k) * -14 }, binder({})); }
    // the analyst, standing
    const an = { ...idle(t, 5), face: 0.4, lookX: 0.7, mood: 'neutral', talk: Math.max(mouth(ctx, 'island04'), mouth(ctx, 'island06'), mouth(ctx, 'island08')), armL: [-30, -200], armR: [70, -210],
      holdL: at({ x: 40, y: 10, r: -8 }, rect(-50, -70, 100, 130, { fill: '#fffdf6', sw: 5 }) + rect(-50, -76, 100, 14, { fill: '#6a4c7a', sw: 4 }) + line(-34, -30, 34, -30, { sw: 3, op: 0.4 }) + line(-34, -6, 30, -6, { sw: 3, op: 0.4 }) + line(-34, 18, 20, 18, { sw: 3, op: 0.4 })), ...(o.an || {}) };
    s += at({ x: 600, y: 960, s: 1.08 }, person(analyst, an));
    return s;
  };
  const sub = (ctx) => lineSub(ctx, DIALOGUE);

  // ------------------------------------------------------------------ the dark bar chart (two shots share it)
  const UNIT = 30, BASE = 900, BX = [560, 960, 1360], BW = 220;
  const chart = (t, ctx, g, lab = [1, 1, 1]) => {
    let s = '';
    s += line(300, BASE, 1620, BASE, { stroke: DARK.soft, sw: 6 });
    for (let v = 5; v <= 25; v += 5) s += line(300, BASE - v * UNIT, 1620, BASE - v * UNIT, { stroke: DARK.grid, sw: 3 });
    const vals = [2.288, 6.831, 23.684], years = ['FY2023', 'FY2024', 'FY2025'];
    vals.forEach((v, i) => {
      if (lab[i] > 0 || g[i] > 0) s += at({ x: BX[i], y: BASE + 70, s: Math.max(lab[i], g[i] > 0 ? 1 : 0) }, text(years[i], 0, 0, { font: 'hand', weight: 700, size: 58, fill: DARK.soft }));
      const k = g[i]; if (k <= 0) return;
      const h = v * UNIT * k;
      s += rect(BX[i] - BW / 2, BASE - h, BW, h, { fill: i === 2 ? DARK.green : '#5f9a3a', stroke: DARK.green, sw: 5, r: 6 });
      s += text(fmt(v * k), BX[i], BASE - h - 26, { font: 'hand', weight: 700, size: i === 2 ? 96 : 72, fill: DARK.green });
    });
    return s;
  };

  return [
    // 1. "Which brings us to Singapore.": the bay skyline in the morning
    { id: 'islandCity', from: T.city, sfx: [[0.1, 'whoosh', 0.45], [Wd('island01', 'Singapore') - T.city, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = bg('#bfe3f2') + flat(`M-10,0 H${W + 10} V300 Q${W / 2},380 -10,300 Z`, '#d9eef6') + circle(1600, 180, 70, { fill: '#f6d27a', sw: 6 });
        for (const [x, y, k] of [[300, 150, 1], [1100, 110, 0.8], [700, 230, 0.6]]) s += at({ x: x + t * 12, y, s: k }, path('M-120,30 C-150,30 -150,-10 -110,-14 C-110,-60 -40,-64 -26,-30 C-6,-70 70,-60 66,-14 C110,-20 120,30 84,30 Z', { fill: '#fbf8f0', sw: 6 }));
        s += at({ x: 960, y: 800, s: 1.05 }, baySkyline({ t }));
        s += at({ x: tween(t, 0, ctx.dur, 1500, 1200, ease.linear), y: 960 + wob(t, 1, 2) * 6, s: 0.5 }, cargoShip({ crates: 5 }));
        s += at({ x: tween(t, 0, ctx.dur, 300, 420, ease.linear), y: 900, s: 0.8 }, path('M-80,0 L80,0 L60,30 L-60,30 Z', { fill: '#fbf8f0' }) + rect(-40, -36, 60, 36, { fill: '#e3ded2', sw: 5 }) + path('M-90,40 q30,-10 60,0 t60,0 t60,0', { stroke: '#fff', sw: 5 }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.07), fx: 1000, fy: 520 }, s);
      } },

    // 2. "In fiscal 2023, Nvidia billed about two billion dollars to customers with a Singapore address.": the first bar, close
    { id: 'islandBars', from: T.bars, sfx: [[Wd('island02', '2023') - T.bars, 'pop', 0.5], [Wd('island02', 'two') - T.bars, 'rise', 0.5], [Wd('island02', 'Singapore') - T.bars, 'pop', 0.6]],
      render(t, ctx) {
        const tb = ctx.rel(Wd('island02', 'two')), ts = ctx.rel(Wd('island02', 'Singapore'));
        const g1 = ramp(t, tb - 0.2, tb + 0.9, ease.out);
        let s = chart(t, ctx, [g1, 0, 0], [pop(t, ctx.rel(Wd('island02', '2023')), 0.4), 0, 0]);
        s += at({ x: 820, y: 830, s: pop(t, ts, 0.4) * 0.55, r: 8 }, invoiceSheet({ to: 'SINGAPORE' }));
        return bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5) +
          cam({ zoom: tween(t, 0, ctx.dur, 1.7, 1.8), fx: 700, fy: 760 }, s) +
          text('BILLED TO SINGAPORE ADDRESSES', 90, 110, { font: 'hand', weight: 700, size: 60, fill: DARK.soft, anchor: 'start', op: ramp(t, 0.1, 0.6) });
      } },
    // 3. "A year later, almost seven billion. A year after that... twenty-three point seven billion.": the chart pulls back as the bars grow
    { id: 'islandBars2', from: T.bars2, sfx: [[Wd('island03', 'seven') - T.bars2, 'rise', 0.5], [Wd('island03', 'twenty-three') - T.bars2, 'rise', 0.8], [Wd('island03', 'billion', 1) - T.bars2 + 0.3, 'boom', 0.5]],
      render(t, ctx) {
        const t2 = ctx.rel(Wd('island03', 'seven')), t3 = ctx.rel(Wd('island03', 'twenty-three')), t3e = ctx.rel(Wd('island03', 'billion', 1)) + 0.3;
        const g2 = ramp(t, t2 - 0.2, t2 + 0.7, ease.out), g3 = ramp(t, t3 - 0.1, t3e, ease.inOut);
        const z = keys(t, [[0, 1.8], [t2 - 0.3, 1.8], [t2 + 0.6, 1.35, ease.inOut], [t3 - 0.2, 1.35], [t3e, 0.98, ease.inOut]]);
        const fx = keys(t, [[0, 700], [t2 - 0.3, 700], [t2 + 0.6, 800], [t3 - 0.2, 800], [t3e, 960]]), fy = keys(t, [[0, 760], [t2 - 0.3, 760], [t2 + 0.6, 700], [t3 - 0.2, 700], [t3e, 540]]);
        const sh = shake(t, t3e, 8, 0.5);
        return bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5) +
          cam({ zoom: z, fx, fy, dy: sh }, chart(t, ctx, [1, g2, g3])) +
          text('BILLED TO SINGAPORE ADDRESSES', 90, 110, { font: 'hand', weight: 700, size: 60, fill: DARK.soft, anchor: 'start' });
      } },
    // 4. "Eighteen percent of everything Nvidia sold.": a pie with one slice pulled out
    { id: 'islandShare', from: T.share, sfx: [[0.15, 'whoosh', 0.4], [Wd('island03', 'percent') - T.share, 'pop', 0.7]],
      render(t, ctx) {
        const tp = ctx.rel(Wd('island03', 'percent')), out = ramp(t, tp - 0.1, tp + 0.4, ease.back), grow = ramp(t, 0, 0.5, ease.out);
        const cx = 660, cy = 560, R = 320 * grow, a0 = -Math.PI / 2, a1 = a0 + 0.18 * Math.PI * 2, mid = (a0 + a1) / 2;
        const arc = (ox, oy, r, s0, s1, large) => `M${ox},${oy} L${ox + Math.cos(s0) * r},${oy + Math.sin(s0) * r} A${r},${r} 0 ${large} 1 ${ox + Math.cos(s1) * r},${oy + Math.sin(s1) * r} Z`;
        let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5);
        s += path(arc(cx, cy, R, a1, a0 + Math.PI * 2, 1), { fill: '#1d3a22', stroke: DARK.soft, sw: 6 });
        const ox = cx + Math.cos(mid) * 70 * out, oy = cy + Math.sin(mid) * 70 * out;
        s += `<circle cx="${ox + 80}" cy="${oy - 120}" r="${120 * out}" fill="#8fd14f" opacity="0.35" filter="url(#glow)"/>`;
        s += path(arc(ox, oy, R, a0, a1, 0), { fill: DARK.green, stroke: '#d8f5b0', sw: 6 });
        s += at({ x: cx - 40, y: cy + 60, s: 0.9 * grow, op: 0.85 }, nvidiaLogo({ word: false, color: '#5f9a3a' }));
        s += at({ x: 1400, y: 540, s: pop(t, tp, 0.45) }, text('18%', 0, 60, { font: 'hand', weight: 700, size: 260, fill: DARK.green }));
        s += text('OF ALL NVIDIA REVENUE, FY2025', 1400, 760, { font: 'hand', weight: 700, size: 56, fill: DARK.soft, op: ramp(t, tp + 0.3, tp + 0.8) });
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.05), fx: 960, fy: 540 }, s);
      } },

    // 5. island04 ANALYST: the two-shot at the accounts desk
    { id: 'islandDesk', from: T.desk,
      render(t, ctx) { return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.04), fx: 900, fy: 560 }, office(t, ctx)) + sub(ctx); } },
    // 6. island05 CLERK: "Oh, the chips don't go there."
    { id: 'islandClerk', from: T.clerk1,
      render(t, ctx) { return cam({ zoom: tween(t, 0, ctx.dur, 1.7, 1.76), fx: 1220, fy: 600 }, office(t, ctx, { cl: { lookX: -0.5, face: -0.2 } })) + sub(ctx); } },
    // 7. island06 ANALYST: "Where do they go?"
    { id: 'islandAnalyst', from: T.an2,
      render(t, ctx) { return cam({ zoom: tween(t, 0, ctx.dur, 1.75, 1.82), fx: 660, fy: 560 }, office(t, ctx, { an: { mood: 'surprised', armR: [130, -260] } })) + sub(ctx); } },
    // 8. island07 CLERK: "Elsewhere." (an arm waves vaguely at the whole world)
    { id: 'islandElsewhere', from: T.clerk2, sfx: [[0.2, 'swish', 0.4]],
      render(t, ctx) {
        const k = ramp(t, 0.05, 0.4, ease.back);
        return cam({ zoom: tween(t, 0, ctx.dur, 1.7, 1.66), fx: 1240, fy: 600 }, office(t, ctx, { cl: { lookX: 1, face: 0.2, armR: [100 + 60 * k + Math.sin(t * 9) * 25 * k, -260 - 200 * k], blink: 0.6 } })) + sub(ctx);
      } },
    // 9. island08 ANALYST: "Could you be more specific?"
    { id: 'islandSpecific', from: T.an3,
      render(t, ctx) { return cam({ zoom: tween(t, 0, ctx.dur, 1.8, 1.9), fx: 660, fy: 560 }, office(t, ctx, { an: { mood: 'determined', lookY: 0.1, armR: [40, -300] } })) + sub(ctx); } },
    // 10. island09 CLERK: "It's in the filing. Page fifty-something." A huge binder lands on the desk.
    { id: 'islandBinder', from: T.binder, sfx: [[Wd('island09', 'filing') - T.binder, 'thud', 0.9]],
      render(t, ctx) {
        const tf = ctx.rel(Wd('island09', 'filing')), k = ramp(t, tf - 0.35, tf, ease.in);
        let s = office(t, ctx, { binder: k, cl: { armL: [-140 + 20 * k, -230], lookX: -0.6 }, an: { mood: t > tf ? 'surprised' : 'neutral', wide: t > tf } });
        for (let i = 0; i < 7; i++) { const p = ramp(t, tf, tf + 0.6, ease.out); if (p > 0 && p < 1) s += circle(1180 + (i - 3) * 60 * p * 1.6, 780 - p * (40 + rnd(i) * 70), 22 * (1 - p) + 4, { fill: '#efe8da', sw: 4, op: 1 - p }); }
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.05, 1.1), fx: 960, fy: 600, rot: 0 }, at({ x: shake(t, tf, 6, 0.3) }, s)) + sub(ctx);
      } },

    // 11. "And it was. Nvidia's own report said the products were almost always shipped elsewhere.": the page, highlighted
    { id: 'islandPage', from: T.page, sfx: [[0.1, 'swish', 0.5], [Wd('island10', 'almost') - T.page, 'scribble', 0.6]],
      render(t, ctx) {
        const ta = ctx.rel(Wd('island10', 'almost')), te = ctx.rel(n.wordEnd('island10', 'elsewhere'));
        const hl1 = ramp(t, ta, te, ease.linear), slide = ramp(t, 0, 0.45, ease.out);
        let s = bg('#8a5a3a');
        for (let y = 40; y < H; y += 120) s += line(-10, y, W + 10, y + 20, { stroke: '#7c4f30', sw: 6 });
        s += at({ x: 260, y: 900, r: -20 }, rect(-110, -12, 220, 24, { fill: '#2c4a78', r: 12 }) + rect(80, -12, 30, 24, { fill: '#d9b25a', r: 6 }));
        s += at({ x: 1720, y: 300, s: 0.8 }, paperStack({ n: 10, w: 220 })) + at({ x: 210, y: 240, r: -12 }, invoiceSheet({}));
        s += at({ x: 960, y: lerp(1400, 560, slide), r: -1.5 }, reportPage({ hl1, hl2: 0 }));
        // the highlighter pen follows the sweep
        if (t > ta - 0.3 && t < te + 0.6) { const px = 960 - 550 + 70 + (1100 - 140) * hl1; s += at({ x: px, y: 560 - 410 + 160 + 46 * 3 + 30 - 20, r: 30 }, rect(-16, -150, 32, 150, { fill: '#f6e15a', r: 6 }) + rect(-16, -150, 32, 40, { fill: '#e3c43a', r: 6 })); }
        return zoomAt({ zoom: tween(t, 0.4, ctx.dur, 1, 1.18), fx: 820, fy: 420 }, s);
      } },
    // 12. "Less than two percent ever landed in Singapore.": billed vs shipped on the dark stage
    { id: 'islandTwo', from: T.two, sfx: [[0.15, 'whoosh', 0.4], [Wd('island10', 'percent') - T.two, 'pop', 0.7], [Wd('island10', 'landed') - T.two, 'fail', 0.25]],
      render(t, ctx) {
        const tp = ctx.rel(Wd('island10', 'percent')), g1 = ramp(t, 0.1, 0.6, ease.out), g2 = ramp(t, tp - 0.2, tp + 0.3, ease.out);
        let s = bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5);
        s += text('FY2025, SHARE OF NVIDIA REVENUE', W / 2, 150, { font: 'hand', weight: 700, size: 60, fill: DARK.soft });
        const x0 = 660, L = 1000;
        s += text('BILLED TO', 430, 380, { font: 'hand', weight: 700, size: 58, fill: DARK.soft }) + text('SINGAPORE', 430, 440, { font: 'hand', weight: 700, size: 58, fill: DARK.soft });
        s += rect(x0, 340, L * g1, 130, { fill: DARK.green, stroke: '#d8f5b0', sw: 5, r: 8 }) + text('18%', x0 + L * g1 + 30, 435, { font: 'hand', weight: 700, size: 96, fill: DARK.green, anchor: 'start', op: g1 });
        s += text('SHIPPED TO', 430, 640, { font: 'hand', weight: 700, size: 58, fill: DARK.soft }) + text('SINGAPORE', 430, 700, { font: 'hand', weight: 700, size: 58, fill: DARK.soft });
        s += rect(x0, 600, Math.max(0.01, L * (1.9 / 18) * g2), 130, { fill: DARK.red, stroke: '#ffd0c8', sw: 5, r: 8 }) + text('less than 2%', x0 + L * (1.9 / 18) * g2 + 30, 695, { font: 'hand', weight: 700, size: 96, fill: DARK.red, anchor: 'start', op: g2 });
        s += at({ x: 240, y: 420, s: 0.36, r: -6 }, invoiceSheet({})) + at({ x: 175, y: 700, s: 0.8 }, crate({ w: 120, h: 86 }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1, 1.04), fx: 960, fy: 540 }, s);
      } },

    // 13. "The explanation was boring, and mostly true.": the clerk stamps invoices, half asleep
    { id: 'islandBoring', from: T.boring, sfx: [0.5, 1.2, 1.9, 2.6].map(x => [x, 'stamp', 0.4]).concat([[Wd('island11', 'mostly') - T.boring, 'tick', 0.4]]),
      render(t, ctx) {
        const st = Math.abs(Math.sin((t - 0.5) * Math.PI / 0.7)) * 70 * (t > 0.15 ? 1 : 0), yawn = Math.sin(clamp((t - 0.1) / 1.2) * Math.PI);
        const tm = ctx.rel(Wd('island11', 'mostly')), nod = Math.sin(clamp((t - tm) / 0.6) * Math.PI * 2) * 6;
        return cam({ zoom: tween(t, 0, ctx.dur, 1.4, 1.48), fx: 1260, fy: 600 }, office(t, ctx, { stamp: st, cl: { armR: [143, (780 - 0.7 * (134 + st) - 985) / 1.05], armL: 'table', mouth: yawn > 0.4 ? 'o' : 'flat', eyes: yawn > 0.4 ? 'closed' : undefined, blink: 0.5, tilt: nod, lookX: 0.4, lookY: 0.8 }, an: { mood: 'sad', eyes: 'closed', lean: -4 } }));
      } },

    // 14. "Big companies like to send their invoices through Singapore.": invoices fly to the island from all over the map
    { id: 'islandInvoices', from: T.invoices, sfx: [[Wd('island11', 'invoices') - T.invoices, 'whoosh', 0.5], [Wd('island11', 'Singapore') - T.invoices, 'swish', 0.5], [Wd('island11', 'Singapore') - T.invoices + 0.5, 'pop', 0.5]],
      render(t, ctx) {
        const ti = ctx.rel(Wd('island11', 'invoices'));
        return worldStage(t, ctx, { towers: pop(t, 0.15, 0.4), invoices: t - ti + 0.4, zoom: tween(t, 0, ctx.dur, 1, 1.05), fx: 1100 });
      } },
    // 15. "The chips go to data centers all over the world.": ships sail past the island to data centres everywhere
    { id: 'islandShips', from: T.ships, sfx: [[Wd('island11', 'data') - T.ships, 'pop', 0.5], [Wd('island11', 'world') - T.ships, 'pop', 0.5], [0.2, 'whoosh', 0.4]],
      render(t, ctx) {
        const td = ctx.rel(Wd('island11', 'data'));
        return worldStage(t, ctx, { towers: 1, invoices: 9, ships: t, dcs: t - td + 0.2, zoom: tween(t, 0, ctx.dur, 1.05, 1.0), fx: 960 });
      } },

    // 16. "But if you wanted to hide one tree...": one tree alone on a hill
    { id: 'islandTree', from: T.tree, sfx: [[Wd('island12', 'tree') - T.tree, 'pop', 0.5]],
      render(t, ctx) {
        const tt = ctx.rel(Wd('island12', 'tree'));
        let s = forestSky(t) + path('M-20,820 Q960,640 1940,820 L1940,1100 L-20,1100 Z', { fill: '#86ad57' }) + flat('M-20,920 Q960,800 1940,920 L1940,1100 L-20,1100 Z', '#7a9f4d');
        s += `<ellipse cx="960" cy="690" rx="260" ry="80" fill="#fff6c8" opacity="0.3" filter="url(#glow)"/>`;
        s += at({ x: 960, y: 700, s: 1.25 * (0.9 + 0.1 * pop(t, tt, 0.4)) }, pine({ h: 300, tag: true, sway: wob(t, 0.8, 1) * 0.6 }));
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.25, 1.4), fx: 960, fy: 560 }, s);
      } },
    // 17. "...you could not ask for a better forest.": a forest springs up around it; the camera pulls back
    { id: 'islandForest', from: T.forest, sfx: [[0.1, 'rise', 0.5], [Wd('island12', 'forest') - T.forest, 'boom', 0.4]],
      render(t, ctx) {
        const tf = ctx.rel(Wd('island12', 'forest')), grow = ramp(t, 0, tf + 0.2, ease.inOut), z = tween(t, 0, tf + 0.6, 1.4, 1, ease.inOut);
        let s = forestSky(t) + path('M-20,820 Q960,640 1940,820 L1940,1100 L-20,1100 Z', { fill: '#86ad57' }) + flat('M-20,920 Q960,800 1940,920 L1940,1100 L-20,1100 Z', '#7a9f4d');
        const trees = [];
        for (let r = 0; r < 6; r++) for (let i = 0; i < 16; i++) {
          const x = -60 + i * 130 + (r % 2) * 65 + (rnd(r * 31 + i) - 0.5) * 50, y = 600 + r * 90 + (rnd(r * 7 + i) - 0.5) * 20;
          const d = Math.hypot(x - 960, (y - 700) * 2) / 1100;
          trees.push([y, x, r, i, d]);
        }
        trees.push([700, 960, -1, 0, 0]);
        trees.sort((a, b) => a[0] - b[0]);
        for (const [y, x, r, i, d] of trees) {
          const special = r < 0;
          const k = special ? 1 : pop(t, d * (tf - 0.2), 0.35);
          if (k <= 0) continue;
          s += at({ x, y, s: (special ? 1.25 : 1.0 + r * 0.08 + rnd(i + r) * 0.2) * k }, pine({ h: 300, tint: special ? 0 : (rnd(i * 3 + r) - 0.5) * 0.4, sway: wob(t, 0.8, i + r) * 0.6, tag: special }));
        }
        // somebody searching for it
        s += at({ x: 250, y: 1060, s: 0.75 }, person(analyst, { ...idle(t, 5), face: 0.5, lookX: 0.8, mood: 'worried', armR: [150 + Math.sin(t * 2) * 30, -300], armL: 'hip', holdR: circle(30, -30, 46, { fill: 'rgba(220,240,250,0.5)', sw: 8 }) + line(0, 0, 0, 0) }));
        return zoomAt({ zoom: z, fx: 960, fy: 600 }, s);
      } },
  ];

  // world map stage for shots 14-15: a big wall map. o: { towers 0..1, invoices (s since they started), ships (s), dcs (s since data centres) }
  function worldStage(t, ctx, o) {
    const mw = 2200, ox = -140, oy = 70, P = (lo, la) => { const [x, y] = mapXY(lo, la, { w: mw }); return [ox + x, oy + y]; };
    const SG = P(103.8, 1.3);
    let s = bg('#bfe3f2') + at({ x: ox, y: oy }, worldMap({ w: mw }));
    const HQ = [[-118, 42], [-82, 40], [4, 50], [136, 37], [146, -32]];
    if (o.towers > 0) HQ.forEach(([lo, la], i) => { const [x, y] = P(lo, la); s += at({ x, y, s: 0.45 * o.towers }, hqTower({ h: 200, color: ['#a9c4d6', '#d8c7a6', '#c9b7d6', '#a9d6c4', '#e3c49a'][i] })); });
    // invoices fly to Singapore
    const nInv = 15; let landed = 0;
    for (let i = 0; i < nInv; i++) {
      const k = clamp((o.invoices - i * 0.18) / 0.9); if (k <= 0) continue;
      if (k >= 1) { landed++; continue; }
      const [hx, hy] = P(...HQ[i % HQ.length]), e = ease.inOut(k), x = lerp(hx, SG[0], e), y = lerp(hy - 100, SG[1] - 60, e) - Math.sin(k * Math.PI) * 220;
      s += at({ x, y, s: 0.24, r: Math.sin(k * 9 + i) * 20 }, invoiceSheet({}));
    }
    // ships and data centres
    const DC = [[-100, 38], [-122, 47], [-46, -18], [8, 51], [25, 59], [77, 22], [138, 35], [148, -28], [28, -27]];
    const FAB = P(121, 24);
    if (o.ships !== undefined) {
      s += at({ x: FAB[0] + 60, y: FAB[1] + 10, s: 0.42 }, rect(-80, -90, 160, 90, { fill: '#e3ded2' }) + path('M-80,-90 L-40,-130 L-40,-90 L0,-130 L0,-90 L40,-130 L40,-90 L80,-90', { fill: '#d8d2c2' }) + rect(50, -170, 22, 80, { fill: '#8d8a86', sw: 5 }));
      DC.forEach(([lo, la], i) => {
        const [x, y] = P(lo, la), mx = (FAB[0] + x) / 2, my = Math.min(FAB[1], y) - 140 - i * 10;
        const k = clamp((o.ships - i * 0.25) / 2.0), dk = pop(o.dcs ?? -1, i * 0.12, 0.35);
        s += path(`M${FAB[0]},${FAB[1]} Q${mx},${my} ${x},${y}`, { stroke: '#2c4a78', sw: 4, dash: '10 14', op: 0.5 });
        if (k > 0 && k < 1) { const e = ease.inOut(k), bx = (1 - e) ** 2 * FAB[0] + 2 * (1 - e) * e * mx + e * e * x, by = (1 - e) ** 2 * FAB[1] + 2 * (1 - e) * e * my + e * e * y; s += at({ x: bx, y: by, s: 0.2, sx: x < FAB[0] ? -0.2 : 0.2 }, cargoShip({ crates: 4 })); }
        if (dk > 0) s += at({ x, y: y + 20, s: 0.55 * dk }, dataCenter({ t, seed: i }));
      });
    }
    // the island, its mailbox bursting with invoices
    s += `<circle cx="${SG[0]}" cy="${SG[1]}" r="90" fill="#fff6c8" opacity="0.6" filter="url(#glow)"/>`;
    s += at({ x: SG[0], y: SG[1] + 40, s: 0.42 }, island({ t, mailbox: true }));
    for (let i = 0; i < Math.min(landed, 12); i++) s += at({ x: SG[0] + 90 + (i % 4) * 8 - 12, y: SG[1] + 10 - i * 7, s: 0.14, r: (rnd(i) - 0.5) * 30 }, invoiceSheet({}));
    return zoomAt({ zoom: o.zoom || 1, fx: o.fx || 960, fy: 520 }, s);
  }
  function forestSky(t) {
    return bg('#f2c98f') + flat(`M-10,0 H${W + 10} V420 Q${W / 2},520 -10,420 Z`, '#e9a06a', 0.55) + circle(1500, 380, 90, { fill: '#f6d27a', stroke: 'none', op: 0.9 }) +
      path('M-20,700 Q300,560 700,640 Q1100,540 1500,630 Q1750,580 1940,640 L1940,800 L-20,800 Z', { fill: '#9c8f7c', stroke: 'none', op: 0.6 });
  }
}
