// Shots for L7-L10: july, summons, backdoor, track, blogDesk, blogScreen.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, textBlock, rect, circle, ellipse, line, path, poly, flat, rays, ease, clamp, lerp, typed, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, nameplate, deskLamp, execChair, plant, officeChair } from '../../../engine/props/office.js';
import { labelTag, sparkle, wallCalendar } from '../../../engine/props/stagecraft.js';
import { checkpointSet, checkpointGate, regulatorOffice, securityOffice } from '../props/rooms.js';
import { h20, crate, officialLetter, killSwitch, mapPin, magnifier, blogWindow, laptop } from '../props/sets.js';
import { zcam, tag, dateTag, bigWord, sweatDrops, dust, speedLines, qMarks } from '../props/ui.js';
import { jensen, cnOfficial, secChief } from '../cast.js';

// a simple hand cart with crates. Origin = bottom centre of the cart.
const cart = (t) => rect(-170, -60, 340, 30, { fill: C.grey4, r: 6 }) + circle(-120, -12, 26, { fill: C.grey5, sw: 6 }) + circle(120, -12, 26, { fill: C.grey5, sw: 6 }) +
  circle(-120, -12, 8, { fill: C.grey2, stroke: 'none' }) + circle(120, -12, 8, { fill: C.grey2, stroke: 'none' }) +
  at({ x: -80, y: -60 }, crate({ w: 150, h: 130, label: 'H20' })) + at({ x: 80, y: -60 }, crate({ w: 150, h: 130, label: 'H20' })) + at({ x: 0, y: -190 }, crate({ w: 160, h: 120, label: 'H20' }));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 7. july: back at the checkpoint, the gate lifts; Jensen pushes a cart of H20 crates through.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tJu = w('L7', 'July'), tCh = w('L7', 'changed'), tH = w('L7', 'H20'), tGo = w('L7', 'go');
    out.push({
      id: 'july', from,
      sfx: [[tJu, 'pop', 0.7], [tCh, 'rise', 0.6], [tCh + 0.35, 'ding', 0.6], [tH, 'whoosh', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.05, 1.0, ease.linear);
        const up = ramp(t, tCh, tCh + 0.6, ease.back);
        const roll = ramp(t, tH - 0.2, ctx.dur + 0.6, ease.in);
        let s = checkpointSet({ t: t + 20, floorY: 1250 });
        const x = lerp(250, 520, roll);
        const pose = { ...idle(t, 2), face: 0.5, lookX: 0.8, mood: t > tCh ? 'happy' : 'worried', mouth: t > tCh + 0.3 ? 'grin' : undefined, lean: 8 * roll, stride: Math.sin(t * 9) * 0.5 * (roll > 0 && roll < 1 ? 1 : 0),
          armL: [150, -200], armR: [170, -190] };
        s += at({ x, y: 1340, s: 1.6 }, person(jensen, pose));
        s += at({ x: x + 330, y: 1350, s: 1.15 }, cart(t));
        s += checkpointGate({ px: 900, floorY: 1250, down: 1 - up, len: 470 });
        if (t > tCh + 0.3) for (let i = 0; i < 3; i++) s += at({ x: 840 + i * 60 - 60, y: 560 - i * 40, s: pop(t, tCh + 0.3 + i * 0.08) }, sparkle(26, {}));
        s += dateTag('JULY 2025', 300, 420, t, tJu, { fill: C.green, size: 66 });
        const ok = pop(t, tCh + 0.25, 0.3);
        if (ok > 0) s += at({ x: 700, y: 430, s: ok }, bubble('Go ahead!', 0, 0, { size: 62, tx: 160, ty: 200 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 8. summons: a regulator's desk in Beijing; a summons letter slides across to Nvidia.
  {
    const from = n.start('L8') - 0.08, w = W_(from);
    const tTw = w('L8', 'Two'), tBj = w('L8', 'Beijing'), tSu = w('L8', 'summoned'), tNv = w('L8', 'Nvidia');
    out.push({
      id: 'summons', from,
      sfx: [[tTw, 'tick', 0.5], [tBj, 'pop', 0.7], [tSu, 'swish'], [tNv + 0.1, 'stamp', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = regulatorOffice({ t, winX: 600, winY: 560, winW: 560, winH: 420, flagX: 830, clockX: 140 });
        s += at({ x: 420, y: 1260 }, execChair({ color: '#3a3942', top: 540 }));
        const push = ramp(t, tSu - 0.1, tSu + 0.35, ease.out);
        const pose = { ...idle(t, 5), face: 0.2, lookX: 0.3, lookY: 0.4, mood: 'neutral', mouth: 'flat', legs: false, armL: 'table', armR: [lerp(90, 200, push), lerp(-190, -170, push)] };
        s += at({ x: 420, y: 1260, s: 1.75 }, person(cnOfficial, pose));
        s += at({ x: 540, y: 1180 }, execDesk(1000, 340, { top: '#6b4a34', front: '#55392a', inlay: '#3a4a3f' }));
        s += at({ x: 180, y: 1134 }, nameplate('REGULATOR', { w: 270, size: 36 }));
        // the summons letter sliding toward the camera
        const lx = lerp(560, 700, push), ly = lerp(1110, 990, push), ls = lerp(0.5, 0.95, push);
        s += at({ x: lx, y: ly, s: ls }, officialLetter({ w: 420, h: 540, head: 'CYBERSPACE ADMINISTRATION', title: 'SUMMONS:\nNVIDIA', date: 'JULY 31, 2025', seal: C.red, rot: lerp(-14, -4, push), stampWord: '', stampK: 0 }));
        s += dateTag('2 WEEKS LATER', 300, 380, t, tTw, { fill: C.navy, size: 54, rot: -4 });
        s += tag('Beijing', 760, 330, 700, 520, pop(t, tBj), { size: 58, bend: 40 });
        return zcam({ zoom, fx: 560, fy: 900, dx: shake(t, tNv + 0.1, 6, 0.3) }, s);
      },
    });
  }

  // 9. backdoor: the H20 under a magnifier; a tiny door in its lid creaks open.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tRe = w('L9', 'regulator'), tBd = w('L9', 'backdoors');
    out.push({
      id: 'backdoor', from,
      sfx: [[0.15, 'whoosh', 0.4], [tBd, 'rise', 0.5], [tBd + 0.15, 'pop', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        // desk mat with a grid, seen from above
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#2f5a4a', stroke: 'none' });
        for (let x = -300; x < W + 300; x += 60) s += line(x, -300, x, H + 300, { stroke: 'rgba(255,255,255,0.08)', sw: 3 });
        for (let y = -300; y < H + 300; y += 60) s += line(-300, y, W + 300, y, { stroke: 'rgba(255,255,255,0.08)', sw: 3 });
        s += rect(-300, 1180, W + 600, 1000, { fill: '#6b4a34', stroke: 'none' }) + line(-300, 1180, W + 300, 1180, { sw: 7 });
        // pens and a notepad on the mat
        s += at({ x: 160, y: 420, r: -20 }, rect(-90, -120, 180, 240, { fill: '#fffdf6', r: 4 }) + [0, 1, 2, 3].map(i => line(-60, -70 + i * 40, 60, -70 + i * 40, { sw: 4, op: 0.4 })).join('') + text('?', 30, 80, { size: 70, font: 'marker', fill: C.red }));
        s += at({ x: 930, y: 460, r: 30 }, rect(-12, -150, 24, 300, { fill: C.red, r: 10 }) + poly([[-12, 150], [12, 150], [0, 190]], { fill: '#f4ecd8' }));
        // the chip, big, with a door cut into its lid
        const cx = 540, cy = 820, cw = 820;
        s += at({ x: cx, y: cy }, h20({ w: cw, glow: 0.4, label: '' }));
        const open = ramp(t, tBd - 0.05, tBd + 0.45, ease.back);
        const dw = 100, dh = 150, dx = cx - 60, dy = cy + 90;
        s += rect(dx - dw / 2, dy - dh, dw, dh, { fill: '#1c1b22', r: 4, sw: 5 });
        if (open > 0.05) s += flat(`M${dx - dw / 2 + 6},${dy} L${dx + dw / 2 - 4},${dy} L${dx + dw / 2 + 60 * open},${dy + 30} L${dx - dw / 2},${dy + 30} Z`, '#ffe9a8', 0.5 * open);
        const dsx = Math.cos(open * Math.PI * 0.45);
        s += at({ x: dx - dw / 2, y: dy - dh }, at({ sx: Math.max(0.08, dsx) }, rect(0, 0, dw, dh, { fill: '#a8a39a', r: 4, sw: 5 }) + circle(dw - 14, dh / 2, 6, { fill: C.yellow, sw: 3 })));
        s += text('H20', cx + 70, cy - 20, { size: 110, font: 'marker', fill: INK });
        s += qMarks(dx, dy - 150, t, tBd + 0.2, 3, 100);
        // magnifier sweeping
        const mx = keys(t, [[0, 280], [tBd - 0.5, dx], [tBd, dx + 330], [ctx.dur, dx + 345]]), my = keys(t, [[0, 600], [tBd - 0.5, dy - 70], [tBd, dy - 340], [ctx.dur, dy - 350]]);
        s += at({ x: mx, y: my }, magnifier({ r: 150 }));
        const lk = pop(t, tBd + 0.1, 0.3);
        if (lk > 0) s += at({ x: 540, y: 330, s: lk }, labelTag('BACKDOOR?', { size: 80, fill: C.red, rot: -4 }));
        return zcam({ zoom, fx: 540, fy: 800 }, s);
      },
    });
  }

  // 10. track: the regulator's wall screen tracks the chip on a map; a kill switch flips it off.
  {
    const from = n.word('L9', 'Could') - 0.1, w = W_(from);
    const tAm = w('L9', 'America'), tTr = w('L9', 'track'), tSw = w('L9', 'switch'), tOff = w('L9', 'off');
    out.push({
      id: 'track', from,
      sfx: [[tTr, 'ring', 0.4], [tTr + 0.1, 'pop', 0.6], [tSw + 0.1, 'swish', 0.6], [tOff + 0.05, 'fail', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = regulatorOffice({ t, winX: 1300, winY: 560, winW: 400, winH: 420, flagX: null, clockX: null });
        // wall screen with a map
        const off = ramp(t, tOff, tOff + 0.15);
        const [defs, id] = clipRect(-380, -250, 760, 500, 8);
        let map = rect(-380, -250, 760, 500, { fill: '#1f3b52', stroke: 'none' });
        for (let x = -380; x < 380; x += 76) map += line(x, -250, x, 250, { stroke: 'rgba(255,255,255,0.08)', sw: 3 });
        for (let y = -250; y < 250; y += 76) map += line(-380, y, 380, y, { stroke: 'rgba(255,255,255,0.08)', sw: 3 });
        // abstract continents (not a real map)
        map += path('M-330,-150 C-260,-210 -140,-200 -110,-130 C-80,-60 -170,-20 -200,40 C-230,110 -300,60 -310,0 C-340,-60 -360,-110 -330,-150 Z', { fill: '#4f7a5a', sw: 5 });
        map += path('M-40,-190 C60,-230 260,-210 330,-130 C360,-60 300,10 220,0 C170,60 110,120 40,80 C-20,40 -10,-40 -60,-80 C-90,-120 -80,-170 -40,-190 Z', { fill: '#4f7a5a', sw: 5 });
        map += path('M-160,90 C-120,70 -80,110 -90,170 C-100,220 -150,230 -170,190 C-190,150 -190,110 -160,90 Z', { fill: '#4f7a5a', sw: 5 });
        // radar rings + pin on "track"
        const pk = pop(t, tTr, 0.35), px = 150, py = -40;
        if (pk > 0) {
          for (let i = 0; i < 3; i++) { const ph = ((t - tTr) * 0.9 + i / 3) % 1; map += circle(px, py, 30 + ph * 180, { stroke: '#ff7d6e', sw: 5, op: (1 - ph) * (1 - off) }); }
          map += at({ x: px, y: py, s: pk }, mapPin({ r: 40 }));
          map += at({ x: px + 60, y: py - 120, s: pk * 0.25 }, h20({ w: 300, label: 'H20' }));
        }
        map += rect(-380, -250, 760, 500, { fill: '#000', stroke: 'none', op: 0.75 * off });
        s += at({ x: 560, y: 600 }, rect(-410, -280, 820, 560, { fill: C.grey6, r: 16 }) + defs + at({ clip: id }, map) + rect(-380, -250, 760, 500, { r: 8 }) + rect(-60, 280, 120, 40, { fill: C.grey5, sw: 5 }));
        s += text('TRACKING?', 560, 430, { size: 60, font: 'marker', fill: '#ff7d6e', op: pk * (1 - off) });
        // desk with the kill switch and the chip on a cable
        s += at({ x: 540, y: 1180 }, execDesk(1100, 340, { top: '#6b4a34', front: '#55392a', inlay: '#3a4a3f' }));
        const on = 1 - ramp(t, tSw + 0.05, tOff + 0.05, ease.back);
        s += path(`M650,1060 C720,1150 800,1150 830,1070`, { sw: 10, stroke: C.grey5 });
        s += at({ x: 600, y: 1130, s: 0.95 }, killSwitch({ on }));
        s += at({ x: 870, y: 1050, s: 0.62 }, h20({ w: 360, glow: 1 - off, label: 'H20' }));
        if (off > 0) s += at({ x: 870, y: 1050, s: 0.62 }, rect(-180, -120, 360, 240, { fill: '#000', stroke: 'none', op: 0.45 * off, r: 16 }));
        const ok = pop(t, tSw + 0.05, 0.3);
        if (ok > 0) s += at({ x: 700, y: 840, s: ok }, labelTag('REMOTE OFF?', { size: 58, fill: C.red, rot: 4 }));
        // the regulator, watching, hand-to-chin
        const pose = { ...idle(t, 5), face: 0.6, lookX: 0.7, lookY: t > tSw ? 0.6 : -0.3, mood: 'neutral', mouth: t > tOff ? 'o' : 'flat', armL: 'chin', armR: 'cross' };
        s += at({ x: 175, y: 1400, s: 1.6 }, person(cnOfficial, pose));
        return zcam({ zoom, fx: 560, fy: 860, dx: shake(t, tOff + 0.05, 7, 0.3) }, s);
      },
    });
  }

  // 11. blogDesk: Nvidia's security chief types the answer.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tAn = w('L10', 'answer'), tBl = w('L10', 'blog'), tTi = w('L10', 'titled');
    out.push({
      id: 'blogDesk', from,
      sfx: [[0.1, 'type', 0.5], [tAn, 'pop', 0.6], [tBl, 'pop', 0.8], [tTi, 'type', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = securityOffice({ t });
        s += at({ x: 540, y: 1260 }, officeChair({ color: '#2f3a3c' }));
        const tp = Math.sin(t * 22) > 0 ? 1 : 0;
        const pose = { ...idle(t, 7), face: 0, lookY: 0.8, mood: 'determined', legs: false, armL: [-70, -170 + tp * 8], armR: [70, -170 + (1 - tp) * 8] };
        s += at({ x: 540, y: 1270, s: 1.8 }, person(secChief, pose));
        s += at({ x: 540, y: 1180 }, execDesk(1000, 340, { top: '#d8c7a6', front: '#b8a586', inlay: '#a89676' }));
        s += at({ x: 540, y: 1130 }, laptop({ w: 380, screen: '#21324a', content: rect(-150, -80, 300, 160, { fill: '#fffdf6', r: 6, sw: 3 }) + rect(-120, -50, 60, 10, { fill: C.green, stroke: 'none' }) + [0, 1, 2].map(i => line(-120, -10 + i * 30, 120 - i * 50, -10 + i * 30, { sw: 6, stroke: C.grey2 })).join('') }));
        s += at({ x: 870, y: 1134 }, deskLamp({ on: 1 }));
        s += tag("Nvidia's\nsecurity chief", 250, 360, 400, 560, pop(t, tAn - 0.05), { size: 54, bend: 40 });
        // the post rises out of the laptop as a big bubble
        const bk = pop(t, tBl, 0.34);
        if (bk > 0) s += at({ x: 700, y: 420, s: bk * 0.45 }, blogWindow({ w: 760, h: 480, title: typed('No Backdoors.', t, tTi, 30), by: '', body: 0 }));
        return zcam({ zoom, fx: 540, fy: 820 }, s);
      },
    });
  }

  // 12. blogScreen: the blog post title, line by line, each one stamped on its word.
  {
    const from = n.word('L10', 'No') - 0.12, w = W_(from);
    const t1 = w('L10', 'No', 0), t2 = w('L10', 'No', 1), t3 = w('L10', 'No', 2);
    out.push({
      id: 'blogScreen', from,
      sfx: [[t1 + 0.05, 'stamp', 0.8], [t2 + 0.05, 'stamp', 0.8], [t3 + 0.05, 'stamp', 0.9], [t3 + 0.5, 'cheer', 0.25]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#2b4a3a', stroke: 'none' });
        s += rays(540, 760, 120, 1500, 18, 'rgba(255,255,255,0.06)', t * 0.08);
        // the browser window
        let win = rect(-450 + 14, -380 + 16, 900, 760, { fill: 'rgba(0,0,0,0.3)', stroke: 'none', r: 24 }) + rect(-450, -380, 900, 760, { fill: '#fffdf6', r: 24 });
        win += path('M-450,-300 V-356 Q-450,-380 -426,-380 H426 Q450,-380 450,-356 V-300 Z', { fill: C.grey2 });
        for (const [i, c] of [[0, C.red], [1, C.yellow], [2, C.green]]) win += circle(-410 + i * 42, -340, 13, { fill: c, sw: 4 });
        win += rect(-250, -362, 660, 42, { fill: '#fbf8f0', r: 21, sw: 4 }) + text('Nvidia blog', -225, -330, { size: 32, font: 'print', fill: C.grey4, anchor: 'start' });
        win += rect(-400, -270, 130, 18, { fill: C.green, stroke: 'none', r: 9 });
        const L = [['No Backdoors.', t1], ['No Kill Switches.', t2], ['No Spyware.', t3]];
        L.forEach(([str, t0], i) => {
          const k = ramp(t, t0, t0 + 0.14, ease.in);
          if (k > 0) win += at({ x: 0, y: -150 + i * 150, s: lerp(1.6, 1, k), op: k }, text(str, 0, 0, { size: 86, font: 'marker', fill: INK }));
          if (k >= 1) win += line(-380, -120 + i * 150, -380 + 760 * ramp(t, t0 + 0.15, t0 + 0.45), -120 + i * 150, { sw: 6, stroke: C.green, op: 0.7 });
        });
        win += text("by Nvidia's Chief Security Officer", -400, 320, { size: 38, font: 'print', fill: C.grey4, anchor: 'start' });
        s += at({ x: 540, y: 740 + shake(t, t3 + 0.05, 6, 0.25) }, win);
        s += dateTag('AUG 5, 2025', 790, 1110, t, 0.1, { fill: C.red, size: 56, rot: -4 });
        return zcam({ zoom, fx: 540, fy: 760 }, s);
      },
    });
  }
  return out;
}
