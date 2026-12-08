// Cold open (lines cold01-cold05) and the title card. Horizontal frame: W = 1920, H = 1080.
// This file is also the MODEL for the other chapters: timing from the narration helper, drawn sets, few labels.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { card } from '../../../engine/longform.js';
import { wallCalendar } from '../../../engine/props/stagecraft.js';
import { stormCloud, rain, lightning } from '../../../engine/props/drama.js';
import { skyline, bigWindow, execDesk, nameplate, plant, deskLamp } from '../../../engine/props/office.js';
import { island, cargoShip, crate, invoiceSheet, storefront, capitol, newspaper, coatRack, DARK } from '../props/common.js';

const money = (v) => '$' + Math.round(v).toLocaleString('en-US');

export default function (n) {
  const T = {
    billed: n.start('cold01'), island: n.word('cold01', 'island') - 0.5, none: n.start('cold02'),
    customer: n.start('cold03'), washington: n.start('cold04'), papers: n.word('cold04', 'Newspapers'),
    founder: n.start('cold05'), eleven: n.word('cold05', 'eleven'), title: n.end('cold05') + 0.55,
  };
  return [
    { id: 'coldBilled', from: 0, punch: false, sfx: [[0.1, 'rise', 0.6], [T.island + 0.2, 'pop', 0.7]],
      render(t) {
        // dark infographic stage: the number counts up, then the tiny island pops in under it
        const k = ramp(t, 0.2, T.island - 0.1, ease.out), isl = pop(t, T.island, 0.45);
        let deco = '';
        for (let i = 1; i < 12; i++) deco += line(i * 160, 0, i * 160, H, { stroke: DARK.grid, sw: 3 });
        for (let i = 1; i < 7; i++) deco += line(0, i * 160, W, i * 160, { stroke: DARK.grid, sw: 3 });
        [0.1, 0.29, 1].forEach((v, i) => { const hgt = 300 * v * ramp(t, 0.3 + i * 0.5, 1.2 + i * 0.5, ease.out); deco += rect(130 + i * 150, H - 120 - hgt, 110, hgt, { fill: DARK.glow, stroke: DARK.green, sw: 5 }) + rect(W - 240 - i * 150, H - 120 - hgt, 110, hgt, { fill: DARK.glow, stroke: DARK.green, sw: 5 }); });
        return bg(DARK.bg) + deco + flat(`M0,${H} H${W} V${H - 120} H0 Z`, DARK.glow, 0.6) +
          text('BILLED TO ONE ISLAND, IN ONE YEAR', W / 2, 250, { font: 'hand', weight: 700, size: 70, fill: DARK.soft, op: ramp(t, 0.1, 0.6) }) +
          text(money(23684000000 * k), W / 2, 470, { font: 'hand', weight: 700, size: 210, fill: DARK.green }) +
          at({ x: W / 2, y: 860, s: isl * 1.15 }, island({ t }));
      } },
    { id: 'coldNone', from: T.none, sfx: [[0.3, 'whoosh', 0.6], [1.6, 'whoosh', 0.5]],
      render(t, ctx) {
        // the island at sea: ships loaded with crates sail straight past it
        const sea = '#2c6e8f', x1 = tween(t, 0, ctx.dur + 0.5, -300, W + 500, ease.linear), x2 = tween(t, 0.9, ctx.dur + 1.6, -400, W + 300, ease.linear);
        return bg('#bfe3f2') + rect(-10, 620, W + 20, 500, { fill: sea, stroke: 'none' }) + line(-10, 620, W + 10, 620, { stroke: INK, sw: 6 }) +
          at({ x: 1340, y: 640, s: 0.9 }, island({ t, mailbox: true })) +
          at({ x: x2, y: 800 + wob(t, 1.3, 2) * 8, s: 0.8 }, cargoShip({ crates: 5 })) +
          at({ x: x1, y: 930 + wob(t, 1.1, 1) * 10, s: 1.15 }, cargoShip({ crates: 7 })) +
          at({ x: 470, y: 250, s: pop(t, n.word('cold02', 'none') - T.none, 0.4) }, text('LESS THAN 2% LANDED', 0, 0, { font: 'hand', weight: 700, size: 92, fill: INK }));
      } },
    { id: 'coldCustomer', from: T.customer, sfx: [[0.9, 'thud', 0.5], [1.5, 'thud', 0.5], [2.1, 'thud', 0.6], [2.7, 'thud', 0.7]],
      render(t) {
        // one small storefront; the wall of crates behind it grows and grows
        const g = ramp(t, 0.6, 3.6, ease.inOut), rows = Math.round(1 + g * 8);
        let stack = '';
        for (let r = 0; r < rows; r++) for (let c = 0; c < 9; c++) {
          const drop = clamp((t - 0.6 - r * 0.33 - c * 0.02) / 0.25);
          if (drop > 0) stack += at({ x: 760 + c * 132, y: 900 - r * 96 - (1 - ease.out(drop)) * 220, op: drop }, crate({ w: 124, h: 90, seed: r * 9 + c }));
        }
        const street = bg('#bfe3f2') + at({ x: 0, y: 900 }, skyline(W, 520, { seed: 9, far: '#c9d6df', near: '#a9bccb' })) +
          rect(-10, 900, W + 20, 200, { fill: '#8d8a86', stroke: 'none' }) + rect(-10, 900, W + 20, 40, { fill: '#bdb8ae', stroke: 'none' }) + line(-10, 900, W + 10, 900) + line(-10, 940, W + 10, 940, { sw: 4 }) +
          at({ x: 90, y: 900 }, rect(-8, -420, 16, 420, { fill: C.grey5 }) + path('M0,-420 q60,-40 110,-10', { sw: 10 }) + ellipse(118, -404, 30, 16, { fill: '#ffe9a8', sw: 5 })) +
          at({ x: 660, y: 900, s: 0.9 }, plant({ h: 260 }));
        return street + stack +
          at({ x: 380, y: 900, s: 1.05 }, storefront({ name: 'MEGASPEED' })) +
          at({ x: 1500, y: 170, s: pop(t, n.word('cold03', 'ninety') - T.customer, 0.4) }, text('x 90', 0, 0, { font: 'hand', weight: 700, size: 170, fill: C.red, outline: '#fbf8f0', ow: 26 }));
      } },
    { id: 'coldWashington', from: T.washington, sfx: [[0.2, 'boom', 0.45], [T.papers - T.washington, 'swish', 0.6], [T.papers - T.washington + 0.5, 'swish', 0.6]],
      render(t) {
        // storm over the capitol; then newspapers blow in with question-mark headlines
        const p = t - (T.papers - T.washington);
        const paper = (i, x, y, r, head) => { const k = ramp(p, i * 0.32, i * 0.32 + 0.4, ease.out); return k <= 0 ? '' : at({ x: lerp(x + 900, x, k), y: lerp(y - 300, y, k), r: lerp(r + 50, r, k), s: 0.95 }, newspaper({ head })); };
        return bg('#3a3f55') + flat(`M0,0 H${W} V330 Q${W / 2},520 0,330 Z`, '#23263a', 0.9) +
          (Math.sin(t * 9) > 0.93 ? at({ x: 1500, y: 120, s: 1.6 }, lightning({})) : '') +
          at({ x: 380, y: 170, s: 1.5 }, stormCloud({})) + at({ x: 1080, y: 120, s: 1.9 }, stormCloud({})) + at({ x: 1640, y: 200, s: 1.4 }, stormCloud({})) +
          at({ x: W / 2, y: 900, s: 1.25 }, capitol({ dark: true })) + rect(-10, 900, W + 20, 200, { fill: '#23263a', stroke: 'none' }) + line(-10, 900, W + 10, 900) + rain(t, { n: 90 }) +
          paper(0, 430, 560, -9, 'TIES TO CHINESE SPIES?') + paper(1, 1480, 520, 7, 'WHO WAS THE CUSTOMER?') + paper(2, 960, 700, -3, 'WHERE DID THE CHIPS GO?');
      } },
    { id: 'coldFounder', from: T.founder, sfx: [[T.eleven - T.founder, 'tick', 0.8]],
      render(t, ctx) {
        // an empty office: the leather jacket hangs on the rack, the big chair is empty, the calendar counts eleven days
        const days = Math.min(11, Math.max(0, Math.floor((t - (T.eleven - T.founder) + 0.25) / 0.16)));
        const lit = ramp(t, 0, 0.8);
        return bg('#2a2932') + at({ x: 1010, y: 640, s: 1 }, bigWindow(760, 520, { sky: '#1b2140', view: at({ x: 0, y: 0 }, skyline(760, 380, { seed: 4, far: '#2c3454', near: '#20263f' })), cols: 4, frame: '#3a3942' })) +
          flat(`M${W / 2 - 150},0 L${W / 2 + 150},0 L${W / 2 + 520},900 L${W / 2 - 520},900 Z`, '#fff2b0', 0.13 * lit) +
          rect(-10, 900, W + 20, 200, { fill: '#1c1b22', stroke: 'none' }) + line(-10, 900, W + 10, 900) +
          at({ x: 1700, y: 900, s: 1.1 }, plant({ h: 380 })) +
          at({ x: W / 2, y: 900, s: 1.1 }, emptyChair()) + at({ x: W / 2, y: 800, s: 1 }, execDesk(1000, 260, {})) + at({ x: W / 2 - 250, y: 798, s: 1 }, nameplate('CEO', { w: 220 })) + at({ x: W / 2 + 330, y: 798, s: 0.9 }, deskLamp({ on: 1 })) +
          at({ x: 330, y: 900, s: 1.1 }, coatRack({ jacket: true, sway: wob(t, 1.2, 3) * 2 })) +
          at({ x: 300, y: 250, s: 1.25 }, wallCalendar({ header: 'DAYS', big: String(days), bigSize: 120 }));
      } },
    { id: 'title', from: T.title, punch: false, render: (t) => card('Nvidia, Singapore\nand the Spy Nobody Can Prove', t, { size: 92, cps: 30 }) },
  ];
}

function emptyChair() {   // origin = floor centre
  return rect(-150, -470, 300, 380, { fill: '#3a3942', r: 46 }) + rect(-170, -150, 340, 60, { fill: '#2c2b35', r: 20 }) +
    rect(-190, -250, 40, 130, { fill: '#2c2b35', r: 14 }) + rect(150, -250, 40, 130, { fill: '#2c2b35', r: 14 }) +
    rect(-16, -90, 32, 70, { fill: C.grey4 }) + path('M-130,0 L0,-24 L130,0', { sw: 12, stroke: INK }) + circle(-130, 4, 14, { fill: C.grey5 }) + circle(130, 4, 14, { fill: C.grey5 });
}
