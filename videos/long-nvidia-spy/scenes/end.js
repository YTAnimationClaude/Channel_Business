// Chapter "end" (lines end01-end07), the last chapter of the video. Horizontal frame: W = 1920, H = 1080.
// No proof of a spy (an empty chair: the former Megaspeed executive is never drawn); no proof the chips reached China
// (a dotted line that stops at a question mark); what is next (open folders, the December calendar); Jensen Huang at
// the witness table with his own words; the cold open called back; a vast warehouse nobody inspects, fading to black.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp, keys, shake, zoomAt, cam, clipRect } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { lineSub, mouth } from '../../../engine/longform.js';
import { hangingLamp, deskLamp, wallClock, nameplate, officeChair, curtain, plant } from '../../../engine/props/office.js';
import { desk } from '../../../engine/props/basics.js';
import { chipIcon } from '../../../engine/props/stagecraft.js';
import { jensen, senator, senator2, extra } from '../cast.js';
import { island, storefront, crate, DARK } from '../props/common.js';
import { worldMap, MAP, arcAt, arcPath, mapPin, corkWall, pushPin, photoFrame } from '../props/smugglers.js';
import { woodChair, metalTable, bigQuestion, folderPile, monthCalendar, capitolIcon, unknownCard, dais, tableMic, exhibitEasel, supplyLayers, rackBay, blankClipboard } from '../props/end.js';

const push = (t, d, z1, fx = W / 2, fy = H / 2, z0 = 1) => (body) => zoomAt({ zoom: tween(t, 0, d, z0, z1, ease.inOut), fx, fy }, body);

export default function (n) {
  const S = id => n.start(id), E = id => n.end(id), Wd = (id, w, k) => n.word(id, w, k);
  const spy = Wd('end01', 'spy'), nobody1 = Wd('end01', 'Nobody'), china = Wd('end02', 'China'), nobody2 = Wd('end02', 'Nobody'), notYet = Wd('end02', 'Not');
  const open = Wd('end03', 'open'), commerce = Wd('end03', 'Commerce'), senate = Wd('end03', 'Senate'), more = Wd('end03', 'More');
  const jh = Wd('end04', 'Jensen'), endU = Wd('end05', 'end'), chainW = Wd('end05', 'chain');
  const bil = S('end06'), isl = Wd('end06', 'One'), cust = Wd('end06', 'One', 1);
  const nobody3 = Wd('end07', 'nobody'), checked = Wd('end07', 'checked'), END = n.duration;

  // ------------------------------------------------------------------ the hearing room
  const wood = (fill = '#6e3f26') => { let s = bg(fill); for (let x = -40; x < W + 40; x += 300) s += rect(x + 24, 40, 252, 600, { fill: '#7c4a2d', sw: 5, r: 6 }) + rect(x + 50, 66, 200, 548, { stroke: 'rgba(0,0,0,0.2)', sw: 4, r: 4 }); return s; };
  const hearingWide = (T, t) => {
    let s = wood() + at({ x: 160, y: -20 }, curtain(760, 150, { side: -1, color: '#24305a' })) + at({ x: W - 160, y: -20 }, curtain(760, 150, { side: 1, color: '#24305a' }));
    s += at({ x: 960, y: 120 }, wallClock(T, { r: 54, hour: 10.4, minute: 22 }));
    s += rect(-200, 900, W + 400, 300, { fill: '#7a2a3a', stroke: 'none' }) + line(-200, 900, W + 200, 900);
    const members = [[senator, 360], [extra(2), 660], [senator2, 960], [extra(5), 1260], [extra(3), 1560]];
    members.forEach(([cfg, x], i) => { s += at({ x, y: 640, s: 0.8 }, person(cfg, { ...idle(t, i + 20), legs: false, face: (960 - x) / 1600, lookY: 0.5, mood: 'neutral', armL: 'table', armR: 'table' })); });
    s += at({ x: 960, y: 540 }, dais({ w: 1700, h: 360 }));
    members.forEach(([, x]) => { s += at({ x: x - 50, y: 530 }, tableMic({ flip: 1 })) + at({ x: x + 50, y: 520 }, rect(-60, -40, 120, 40, { fill: '#e8d9a8', sw: 4 })); });
    // witness table in front, Jensen seen from behind
    s += at({ x: 960, y: 1180, s: 1.7 }, person(jensen, { ...idle(t, 5), view: 'back', legs: false, armL: 'table', armR: 'table' }));
    s += at({ x: 960, y: 1010 }, metalTable({ w: 1100, legs: 200, top: '#5a311d' })) + at({ x: 760, y: 990 }, tableMic({ flip: -1 })) + at({ x: 1240, y: 1004, r: 4 }, rect(-90, -16, 180, 20, { fill: '#fffdf6', sw: 4 }));
    return s;
  };
  // Jensen at the witness table, front view; the audience behind him
  const witness = (T, t, o = {}) => {
    const x = o.x ?? 960, sc = o.s ?? 1.9;
    let s = wood('#5c3624') + rect(-200, 640, W + 400, 500, { fill: '#4b2a1c', stroke: 'none' });
    const aud = [[170, 1], [400, 2], [630, 6], [1300, 7], [1530, 8], [1760, 9], [280, 10], [1650, 11]];
    aud.forEach(([ax, i], k) => { s += at({ x: ax, y: k > 5 ? 900 : 760, s: k > 5 ? 0.8 : 0.62 }, person(extra(i), { ...idle(t, i), legs: false, face: (x - ax) / 1500, lookX: (x - ax) / 1500, armL: 'down', armR: 'down', mood: 'neutral' })); });
    s += at({ x: x, y: 680 + 520 * (sc / 1.9) , s: sc }, person(jensen, { ...idle(t, 5), legs: false, mood: o.mood || 'neutral', mouth: 'flat', talk: o.talk || 0, face: o.face ?? 0, lookX: o.lookX ?? 0, armL: 'table', armR: o.talk ? [130 + Math.sin(t * 2.4) * 16, -220 - Math.abs(Math.sin(t * 1.7)) * 30] : 'table' }));
    s += at({ x, y: 900, s: sc / 1.9 }, metalTable({ w: 1000, legs: 300, top: '#6e3f26' }) + at({ x: -230, y: -30 }, tableMic({ flip: -1 })) + at({ x: 250, y: -20 }, nameplate('MR. HUANG', { w: 320, size: 44 })) +
      at({ x: 120, y: -40, r: -4 }, rect(-80, -10, 160, 14, { fill: '#fffdf6', sw: 4 })));
    return s;
  };
  // three pinned pictures: the figure, the island, the storefront
  const callback = (T) => {
    let s = corkWall();
    const pics = [
      [bil, 380, -3, bg(DARK.bg) + text('$23.7', 300, 220, { font: 'hand', weight: 700, size: 170, fill: DARK.green }) + text('BILLION', 300, 330, { font: 'hand', weight: 700, size: 90, fill: DARK.green })],
      [isl, 960, 2, bg('#bfe3f2') + rect(-10, 300, 640, 200, { fill: '#2c6e8f', stroke: 'none' }) + at({ x: 300, y: 310, s: 0.85 }, island({ t: T }))],
      [cust, 1540, -2, bg('#d9d2c2') + rect(-10, 380, 640, 120, { fill: '#9c8f7c', stroke: 'none' }) + line(-10, 380, 640, 380) + at({ x: 300, y: 380, s: 0.85 }, storefront({ name: 'MEGASPEED' }))],
    ];
    let yarn = '';
    pics.forEach(([t0, x, r, pic], i) => {
      const k = pop(T, t0, 0.4);
      if (k <= 0) return;
      s += at({ x, y: 500 + (1 - k) * 40, r, s: 0.6 + 0.4 * k }, photoFrame(600, 400, at({ x: -300, y: -200 }, pic), { id: 'endP' + i, border: 22 }) + at({ y: -228 }, pushPin({ color: [C.red, C.blue, C.yellow][i] })));
    });
    const yk = ramp(T, cust + 0.6, cust + 1.4);
    if (yk > 0) yarn = path(`M380,272 Q670,360 960,272 Q1250,360 ${lerp(960, 1540, yk)},${lerp(272, 272, yk)}`, { stroke: C.red, sw: 6, dash: `${1300 * yk} 3000` });
    return s + yarn;
  };
  // the vast warehouse with nobody at the inspection desk
  const warehouse = (T, t) => {
    const VX = 960, VY = 450;
    let s = bg('#4b5468');
    // roof trusses and high windows with moonlight
    s += rect(-200, -200, W + 400, 330, { fill: '#3a4152', stroke: 'none' });
    for (let i = 0; i < 9; i++) s += line(-200 + i * 290, -10, VX + (i - 4) * 40, 160, { sw: 6, stroke: '#2a2f3c' });
    s += line(-200, 130, W + 200, 130, { sw: 6 }) + line(-200, 60, W + 200, 60, { sw: 5, stroke: '#2a2f3c' });
    for (let i = 0; i < 6; i++) s += rect(560 + i * 140, 190, 90, 130, { fill: '#9fb6cf', sw: 5 }) + line(605 + i * 140, 190, 605 + i * 140, 320, { sw: 4 });
    s += flat(`M560,320 L1400,320 L1700,900 L300,900 Z`, '#cfe0f0', 0.08);
    s += rect(-200, VY + 120, W + 400, 800, { fill: '#7d7a74', stroke: 'none' });
    for (const dx of [-140, 140]) s += path(`M${VX + dx * 0.3},${VY + 120} L${VX + dx * 5},${H + 100}`, { stroke: '#e2b33c', sw: 8, op: 0.7 });
    // racking both sides, far to near
    for (let i = 0; i < 5; i++) {
      const sc = 0.3 * Math.pow(1.45, i), by = VY + 120 + 260 * sc - 78;
      s += at({ x: VX - 760 * sc, y: by, s: sc }, rackBay({ seed: i * 7 + 1 })) + at({ x: VX + 360 * sc, y: by, s: sc }, rackBay({ seed: i * 7 + 4 }));
    }
    // the inspection desk, lit by one lamp
    s += at({ x: 960, y: -40 }, hangingLamp({ drop: 520, on: T > nobody3 && T < nobody3 + 0.15 ? 0.3 : 1, cone: 520, coneW: 680, shade: '#3a3942' }));
    s += ellipse(960, 1000, 420, 60, { fill: '#fff2b0', stroke: 'none', op: 0.16 });
    s += at({ x: 1330, y: 980, s: 0.8 }, officeChair({ color: '#3a3942' }));
    s += at({ x: 960, y: 930 }, metalTable({ w: 760, legs: 220, top: '#b8a586' }));
    s += at({ x: 930, y: 892, sy: 0.5, sx: 1.25 }, blankClipboard()) + at({ x: 1170, y: 880, r: 70 }, rect(-7, -70, 14, 90, { fill: C.blue, sw: 4 }));
    s += at({ x: 380, y: 1010 }, crate({ w: 170, h: 120, seed: 3 })) + at({ x: 420, y: 890 }, crate({ w: 130, h: 96, seed: 6 }));
    return s;
  };

  return [
    { id: 'endChair', from: S('end01') - 0.3, sfx: [[spy - S('end01') + 0.3, 'pop', 0.6], [nobody1 - S('end01') + 0.3, 'tick', 0.4]],
      render(t, ctx) {
        // an interview room: an empty chair under a lamp; the question hangs over it
        const T = ctx.T, sway = wob(T, 0.5, 2) * 1.5 + (T > nobody1 ? Math.sin((T - nobody1) * 3) * 4 * Math.exp(-(T - nobody1)) : 0);
        let s = bg('#3b3d48') + rect(-200, 820, W + 400, 400, { fill: '#2c2b35', stroke: 'none' }) + line(-200, 820, W + 200, 820) + rect(-200, 790, W + 400, 30, { fill: '#33343f', stroke: 'none' });
        s += rect(120, 220, 520, 330, { fill: '#1d2029', sw: 8 }) + flat('M160,250 L300,250 L180,520 L160,520 Z', 'rgba(255,255,255,0.06)') + rect(100, 540, 560, 22, { fill: '#55576a', r: 4 });
        s += rect(1440, 240, 300, 580, { fill: '#4b4f5e', sw: 7 }) + rect(1520, 300, 140, 120, { fill: '#1d2029', sw: 5 }) + circle(1700, 560, 14, { fill: '#a9a9b4', sw: 4 });
        s += at({ x: 1180, y: 300 }, wallClock(T, { r: 50, hour: 11.8, minute: 57 }));
        s += `<g transform="rotate(${sway} 960 -20)">` + at({ x: 960, y: -20 }, hangingLamp({ drop: 160, on: 1, cone: 720, coneW: 780, shade: '#3a3942' })) + '</g>';
        s += ellipse(960, 880, 420, 50, { fill: '#fff2b0', stroke: 'none', op: 0.12 });
        s += at({ x: 960, y: 880 }, woodChair());
        s += at({ x: 1330, y: 720 }, metalTable({ w: 420, legs: 150 })) + at({ x: 1290, y: 690, r: -5 }, rect(-110, -14, 220, 22, { fill: '#d9b25a', sw: 4 })) + at({ x: 1450, y: 706 }, rect(-30, -56, 60, 56, { fill: '#fbf8f0', sw: 5 }));
        s += at({ x: 960, y: 400 + wob(T, 0.8, 1) * 8, s: pop(T, spy, 0.45) }, bigQuestion({ size: 220 }));
        return push(t, ctx.dur, 1.08, 960, 600)(s);
      } },
    { id: 'endMap', from: S('end02') - 0.15, sfx: [[china - S('end02') + 0.15, 'whoosh', 0.5], [nobody2 - S('end02') + 0.15, 'pop', 0.6], [notYet - S('end02') + 0.15, 'tick', 0.6]],
      render(t, ctx) {
        // chips travel to the island; the line north stops short at a question mark
        const T = ctx.T, a = MAP.usa, b = MAP.singapore, c = [1500, 470];
        const k1 = ramp(T, S('end02'), china + 0.4), k2 = ramp(T, china + 0.4, nobody2, ease.out) * 0.8 + ramp(T, notYet, notYet + 0.4) * 0.08;
        let s = worldMap({ t: T });
        s += at({ x: a[0], y: a[1] }, mapPin()) + arcPath(a, b, 320, k1) + arcPath(b, c, 30, k2, { color: INK });
        for (let i = 0; i < 3; i++) { const kk = clamp(k1 * 1.15 - i * 0.07), p = arcAt(a, b, 320, kk); s += at({ x: p[0] + i * 4, y: p[1] - 30 - i * 8, s: 0.5 }, chipIcon({ s: 80 })); }
        const p2 = arcAt(b, c, 30, 0.88);
        s += at({ x: p2[0] + 10, y: p2[1] - 20 + wob(T, 1, 3) * 6, s: pop(T, nobody2, 0.4) * 0.55, r: T > notYet ? shake(T, notYet + 0.2, 8) : 0 }, bigQuestion({ size: 260, color: '#fbf8f0' }));
        return cam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.35), fx: lerp(960, 1200, ramp(t, 0, ctx.dur)), fy: lerp(540, 480, ramp(t, 0, ctx.dur)) }, s);
      } },
    { id: 'endFolders', from: S('end03') - 0.15, sfx: [[open - S('end03') + 0.15, 'swish', 0.6]],
      render(t, ctx) {
        // open case folders piled on a desk under a lamp
        const T = ctx.T;
        let s = bg('#d9d2c2') + rect(-200, 760, W + 400, 400, { fill: '#9c8f7c', stroke: 'none' });
        s += at({ x: 1450, y: 330 }, rect(-260, -200, 520, 400, { fill: '#b98a55', r: 10 }) + at({ x: -120, y: -40, r: -4 }, rect(-80, -100, 160, 200, { fill: '#fbf8f0', sw: 4 })) + at({ x: 90, y: -60, r: 3 }, rect(-90, -80, 180, 130, { fill: '#f6c945', sw: 4 })) + at({ x: 60, y: 110, r: -2 }, rect(-120, -50, 240, 100, { fill: '#fbf8f0', sw: 4 })) + circle(-120, -140, 10, { fill: C.red, sw: 3 }) + circle(90, -140, 10, { fill: C.blue, sw: 3 }));
        s += at({ x: 380, y: 300 }, wallClock(T, { r: 60, hour: 9.7, minute: 46 }));
        s += at({ x: 960, y: 820 }, desk(1300, 300, { top: '#b07a4e', front: '#8a5a3a' }));
        s += at({ x: 1480, y: 780 }, deskLamp({ on: 1 }));
        s += at({ x: 860, y: 790 }, folderPile({ n: 9, open: ramp(T, open - 0.2, open + 0.4, ease.back) }));
        s += at({ x: 400, y: 780, r: -8 }, folderPile({ n: 3, open: 0, seed: 4 }));
        return push(t, ctx.dur, 1.06, 900, 560)(s);
      } },
    { id: 'endCalendar', from: commerce - 0.35, sfx: [[senate - commerce + 0.35, 'scribble', 0.8], [more - commerce + 0.35, 'pop', 0.5], [more - commerce + 0.6, 'pop', 0.5], [more - commerce + 0.85, 'pop', 0.5]],
      render(t, ctx) {
        // the December calendar: the hearing is circled; blank name cards go up beside it
        const T = ctx.T, ring = ramp(T, senate - 0.1, senate + 0.6);
        let s = bg('#cfc8b6') + rect(-200, 960, W + 400, 300, { fill: '#9c8f7c', stroke: 'none' }) + line(-200, 960, W + 200, 960);
        s += at({ x: 1690, y: 960 }, plant({ h: 380, sway: wob(T, 0.4, 2) }));
        s += at({ x: 720, y: 520, r: -1 }, line(0, -440, 0, -400, { sw: 5 }) + monthCalendar({ crossed: 8, circles: [[17, ring]], marks: { 17: at({ s: pop(T, senate + 0.4, 0.35) }, capitolIcon({ s: 0.8 })) } }));
        [[1440, 280, -5], [1650, 470, 4], [1430, 660, 2]].forEach(([x, y, r], i) => { s += at({ x, y, s: pop(T, more + i * 0.25, 0.35) }, unknownCard({ rot: r })); });
        return push(t, ctx.dur, 1.05, 900, 600)(s);
      } },
    { id: 'endWitness', from: S('end04') - 0.15, sfx: [[0.2, 'tick', 0.4]],
      render(t, ctx) { return push(t, ctx.dur, 1.12, 960, 640)(hearingWide(ctx.T, t)); } },
    { id: 'endQuote', from: S('end05') - 0.2,
      render(t, ctx) { return push(t, ctx.dur, 1.06, 960, 480)(witness(ctx.T, t, { talk: mouth(ctx, 'end05') })) + lineSub(ctx, ['end05'], { y: 1010 }); } },
    { id: 'endLayers', from: endU - 0.25, sfx: [[0.3, 'pop', 0.4], [0.7, 'pop', 0.4], [1.1, 'pop', 0.4], [1.5, 'pop', 0.4], [1.9, 'pop', 0.4], [chainW - endU + 0.25, 'pop', 0.6]],
      render(t, ctx) {
        // wider: an exhibit board beside him steps down the supply chain, layer by layer, to a question mark
        const T = ctx.T, k = 6 * ramp(T, endU, chainW + 0.2, ease.linear);
        let s = witness(T, t, { talk: mouth(ctx, 'end05'), x: 600, s: 1.45, face: 0.25, lookX: 0.4 });
        s += at({ x: 1400, y: 1000 }, exhibitEasel({ w: 700, h: 700, content: supplyLayers(k, { t: T }) }));
        return push(t, ctx.dur, 1.04, 1100, 500)(s) + lineSub(ctx, ['end05'], { y: 1010 });
      } },
    { id: 'endCallback', from: S('end06') - 0.2, sfx: [[bil - S('end06') + 0.2, 'pop', 0.7], [isl - S('end06') + 0.2, 'pop', 0.7], [cust - S('end06') + 0.2, 'pop', 0.7]],
      render(t, ctx) { return push(t, ctx.dur, 1.05, 960, 520)(callback(ctx.T)); } },
    { id: 'endWarehouse', from: S('end07') - 0.2, sfx: [[0.2, 'whoosh', 0.3], [nobody3 - S('end07') + 0.2, 'tick', 0.5]],
      render(t, ctx) {
        // the last picture: a vast warehouse, an empty inspection desk; a slow push-in, then the picture fades to black
        const T = ctx.T, z = tween(T, S('end07') - 0.2, END - 0.6, 1.0, 1.3, ease.inOut);
        const fade = ramp(T, END - 0.8, END - 0.02, ease.inOut);
        return zoomAt({ zoom: z, fx: 940, fy: 880 }, warehouse(T, t)) + (fade > 0 ? rect(-10, -10, W + 20, H + 20, { fill: '#000000', stroke: 'none', op: fade }) : '');
      } },
  ];
}
