// Shots for L3-L14: twenty, links, launch, answer, billion, less, slower, call, spend, half, crash, worst, nvidia.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, flat, text, tween, ramp, keys, pop, popInOut, shake, wob, rnd, ease, clamp, lerp, zoomAt, cam, clipRect, typed } from '../../../engine/core.js';
import { person, idle, talk, bubble, tone } from '../../../engine/character.js';
import { plant, wallClock, bigWindow, skyline, execDesk, deskLamp, hangingLamp } from '../../../engine/props/office.js';
import { confettiBurst, sparkle, spotBeam, presentationScreen } from '../../../engine/props/stagecraft.js';
import { mug } from '../../../engine/props/basics.js';
import { officeRoom, colourStripes, coinJar, flyCoin, speakerPhone, soundWaves, quoteBoard, cliffChart, serverRack, cashBrick, screenWall } from '../props/sets.js';
import { browser, linksPage, aiAnswer, aiSpark, searchBox } from '../props/search.js';
import { googleSign, googleWord, googleG, googleBadge, nvidiaSign, GC } from '../props/logos.js';
import { aiBot } from '../props/bot.js';
import { boss, chief, rival, folks, traders } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);
const cursor = (x, y, click = 0) => at({ x, y, s: 1 + click * -0.12 }, path('M0,0 L0,64 L16,50 L28,76 L40,70 L28,46 L50,46 Z', { fill: '#ffffff', sw: 5 }));
const coinRain = (t, x0, y0, x1, y1, n, per, seed = 1, r = 20) => {
  let s = '';
  for (let i = 0; i < n; i++) { const u = (((t / per) + i / n + rnd(i + seed) * 0.2) % 1 + 1) % 1; s += at({ x: lerp(x0, x1, u) + Math.sin(i * 3.1) * 14, y: lerp(y0, y1, u * u) }, flyCoin(r, t + i * 0.3)); }
  return s;
};

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 3. twenty: Google's bright office. A pipe in the wall pours coins into the G jar, the clock spins through the
  //    years on "twenty years", and the boss pats the jar, smiling.
  {
    const from = n.start('L3') - 0.12, w = W_(from);
    const tY = w('L3', 'twenty'), tM = w('L3', 'money'), tW = w('L3', 'way');
    out.push({
      id: 'twenty', from,
      sfx: [[0.1, 'cash', 0.4], [tY, 'tick', 0.6], [tY + 0.3, 'tick', 0.6], [tM, 'cash', 0.7], [tW, 'ding', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#f2efe6', wall2: '#e6e2d6', floor: '#c9bfae', floorY: 1240 });
        s += colourStripes(300, { h: 14, gap: 6 });
        s += at({ x: 540, y: 470 }, googleSign({ w: 520, h: 150 }));
        s += at({ x: 880, y: 780 }, wallClock(t * (t > tY && t < tM ? 60 : 1), { r: 92, hour: 10.2 + (t > tY ? (Math.min(t, tM) - tY) * 30 : 0), minute: 9 + (t > tY ? (Math.min(t, tM) - tY) * 360 : 0) }));
        s += at({ x: 110, y: 1240 }, plant({ h: 440, sway: Math.sin(t) }));
        // the pipe from the wall
        s += path('M640,640 H700 Q760,640 760,700 V820', { sw: 46, stroke: INK }) + path('M640,640 H700 Q760,640 760,700 V820', { sw: 32, stroke: '#9aa3ad' }) + rect(728, 810, 64, 30, { r: 6, fill: '#7d8692', sw: 5 });
        s += rect(600, 610, 50, 60, { r: 6, fill: '#7d8692', sw: 5 });
        const fill = lerp(0.25, 0.8, ramp(t, 0, ctx.dur, ease.linear));
        s += coinRain(t, 760, 850, 760, 1000, 5, 0.5, 3, 20);
        s += at({ x: 760, y: 1230, s: 1.0 }, coinJar({ w: 300, h: 400, fill }));
        const happy = t > tM - 0.1;
        s += at({ x: 380, y: 1290, s: 1.6 }, person(boss, { ...idle(t, 2), face: 0.4, lookX: 0.7, lookY: -0.1, mood: happy ? 'happy' : 'neutral', mouth: happy ? 'grin' : 'smile', armR: [150 + Math.sin(t * 8) * (happy ? 6 : 0), -230], armL: 'hip' }));
        if (t > tW) s += at({ x: 900, y: 940, s: pop(t, tW) }, sparkle(30));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 600, fy: 860 }, s);
      },
    });
  }

  // 4. links: the results page. The query types on "searched"; the sponsored rows light on "advertisers"; on "top
  //    links" the pointer clicks the top ad and a coin pops out of it.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tS = w('L4', 'searched'), tA = w('L4', 'advertisers'), tP = w('L4', 'paid'), tTop = w('L4', 'top');
    out.push({
      id: 'links', from,
      sfx: [[tS - 0.1, 'type', 0.7], [tA, 'ding', 0.6], [tTop + 0.05, 'tick', 0.8], [tTop + 0.15, 'cash', 0.9]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#cfd8e6', stroke: 'none' });
        for (let x = -40; x < W + 80; x += 120) s += flat(`M${x},-100 H${x + 60} V${H + 100} H${x} Z`, '#c4cedd', 0.5);
        s += rect(-100, 1240, W + 200, H, { fill: '#8c7a66', stroke: 'none' }) + rect(-100, 1216, W + 200, 30, { fill: '#a88f74' });
        const q = typed('running shoes', t, tS - 0.1, 18);
        const glow = ramp(t, tA, tA + 0.3) * (0.6 + 0.4 * Math.sin(t * 10));
        const page = linksPage(892, { query: q, ads: 2, rows: 5, glow, tab: 0 });
        s += at({ x: 540, y: 720 }, browser({ w: 900, h: 980, url: 'google.com', content: page }));
        // pointer moves to the first ad and clicks
        const mv = ramp(t, tP - 0.2, tTop, ease.inOut);
        const cx = lerp(820, 300, mv), cy = lerp(1100, 560, mv);
        const click = t > tTop && t < tTop + 0.15 ? 1 : 0;
        // the coin from the ad
        if (t > tTop + 0.05) { const u = clamp((t - tTop - 0.05) / 0.9); s += at({ x: lerp(330, 900, u), y: 560 - Math.sin(u * Math.PI) * 300 + u * 140, s: 1.4 + u * 0.6 }, flyCoin(26, u * 3)); }
        if (t > tTop + 0.05) s += at({ x: 330, y: 520, s: pop(t, tTop + 0.05) * (1 - ramp(t, tTop + 0.5, tTop + 0.8)) }, sparkle(40, { fill: '#ffe48a' }));
        s += cursor(cx, cy, click);
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 420, fy: 620 }, s);
      },
    });
  }

  // 5. launch: a keynote stage. The boss presents; on "AI Mode" the screen switches to the AI answer, the bot bursts
  //    out of it and confetti falls.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tY = w('L5', '2025'), tL = w('L5', 'launched'), tA = w('L5', 'AI'), tM = w('L5', 'Mode');
    out.push({
      id: 'launch', from,
      sfx: [[0.05, 'swish', 0.4], [tY, 'pop', 0.6], [tL, 'rise', 0.6], [tA, 'pop', 0.9], [tA + 0.05, 'cheer', 0.6], [tM, 'sparkle', 0.6]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#1d2033', stroke: 'none' });
        for (let x = -60; x < W + 60; x += 90) s += path(`M${x},-100 Q${x + 20},600 ${x},1180 L${x + 90},1180 Q${x + 70},600 ${x + 90},-100 Z`, { fill: '#2a2f4a', sw: 4, stroke: '#151827' });
        s += rect(-20, 120, W + 40, 26, { fill: '#3a3942', sw: 5 });
        for (const x of [160, 420, 680, 940]) s += at({ x, y: 146 }, rect(-30, 0, 60, 52, { fill: '#4b4a55', r: 8, sw: 5 }) + ellipse(0, 52, 26, 9, { fill: '#fff6c8', sw: 4 }));
        s += path('M-100,1180 H1180 V1300 H-100 Z', { fill: '#3a3550' }) + line(-100, 1202, 1180, 1202, { sw: 4, stroke: '#5a5478' }) + rect(-100, 1300, W + 200, H, { fill: '#121320', stroke: 'none' });
        const on = t > tA - 0.05;
        const content = on ? at({ x: -300, y: -140 }, aiAnswer(600, { p: ramp(t, tA, tA + 1.2, ease.linear), lines: 4 })) : at({ y: 30, s: 1 + 0.12 * Math.sin(clamp((t - tY) / 0.35) * Math.PI) }, googleWord(120, { ow: 9 }));
        s += at({ x: 600, y: 560 }, presentationScreen({ w: 760, h: 440, on: 1, fill: on ? '#f3f6ff' : '#141a2e', content }));
        // the bot bursts out of the screen
        if (t > tA) { const k = ramp(t, tA, tA + 0.45, ease.back); s += at({ x: lerp(600, 820, k), y: lerp(600, 380, k) + Math.sin(t * 3) * 8, s: k }, aiBot({ r: 120, t, mood: 'proud', mouth: 'grin', look: -0.6, armL: [-170, -110], armR: [170, -110], glow: 1, blink: 0 })); }
        // boss presenting, then cheering
        const cheer = t > tM;
        s += at({ x: 230, y: 1250, s: 1.45 }, person(boss, { ...idle(t, 2), face: 0.4, lookX: 0.8, lookY: -0.4, mood: 'happy', mouth: cheer ? 'grin' : 'smile', talk: !cheer ? talk(t, 2) * 0.7 : 0, armR: cheer ? 'cheer' : (t > tL ? 'point' : 'out'), armL: cheer ? 'cheer' : 'hip' }));
        if (t > tA) s += at({ x: 600, y: 260 }, confettiBurst(t - tA, { n: 36, seed: 4, speed: 1000, up: Math.PI / 2, spread: 1.3 }));
        // audience heads (below the captions)
        for (let i = 0; i < 9; i++) { const x = -30 + i * 140, y = 1500 + (i % 2) * 30 - (t > tA ? Math.abs(Math.sin(t * 9 + i)) * 16 : 0); s += at({ x, y }, path('M-80,160 Q-80,50 0,50 Q80,50 80,160 Z', { fill: ['#3a3e5a', '#4a3a4a', '#2f4a4a'][i % 3], sw: 5 }) + circle(0, 0, 58, { fill: ['#1c1b22', '#5a3e2b', '#8a5a3c', '#c9c6c0'][i % 4], sw: 5 })); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 760 }, at({ x: shake(t, tA, 6, 0.3) }, s));
      },
    });
  }

  // 6. answer: the results page again. On "No" the tab slides to AI Mode; on "links" the links fall off the page; on
  //    "wrote" the answer writes itself while the bot sits on the card, typing.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tN = w('L6', 'No'), tL = w('L6', 'links'), tWr = w('L6', 'wrote'), tAn = w('L6', 'answer');
    out.push({
      id: 'answer', from,
      sfx: [[tN, 'tick', 0.7], [tL, 'whoosh', 0.7], [tL + 0.3, 'thud', 0.4], [tWr, 'type', 0.8], [tAn + 0.2, 'ding', 0.6]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#d6dcef', stroke: 'none' });
        for (let x = -40; x < W + 80; x += 120) s += flat(`M${x},-100 H${x + 60} V${H + 100} H${x} Z`, '#cbd2e8', 0.5);
        s += rect(-100, 1240, W + 200, H, { fill: '#8c7a66', stroke: 'none' }) + rect(-100, 1216, W + 200, 30, { fill: '#a88f74' });
        const drop = ramp(t, tL - 0.05, tL + 0.9, ease.in);
        const tab = ramp(t, tN - 0.1, tN + 0.2);
        let page = linksPage(892, { query: 'running shoes', ads: 2, rows: 5, drop, tab });
        const p = ramp(t, tWr - 0.1, tAn + 0.5, ease.linear);
        if (t > tL + 0.2) page += at({ x: 60, y: 230, s: 1 }, aiAnswer(772, { p, lines: 9, h: 620 }));
        s += at({ x: 540, y: 720 }, browser({ w: 900, h: 980, url: 'google.com', content: page }));
        if (t > tL + 0.2) { const k = ramp(t, tL + 0.2, tL + 0.6, ease.back); s += at({ x: 880, y: 470 + Math.sin(t * 4) * 6, s: k * 0.75 }, aiBot({ r: 120, t, mood: 'proud', mouth: t > tWr && t < tAn + 0.5 ? 'chomp' : 'smile', look: -0.8, lookY: 0.6, armL: [-150, 80 + Math.sin(t * 20) * 14], armR: [-40, 140 + Math.cos(t * 20) * 14] })); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 700 }, s);
      },
    });
  }

  // 7. billion: one person on a phone, then the camera pulls back to a city-sized crowd; the phones light up with the
  //    sparkle in a wave, all of them by "billion".
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tY = w('L7', 'year'), tB = w('L7', 'billion'), tU = w('L7', 'used');
    out.push({
      id: 'billion', from,
      sfx: [[0.1, 'pop', 0.5], [tY, 'whoosh', 0.6], [tB, 'rise', 0.6], [tB + 0.1, 'sparkle', 0.7], [tU, 'ding', 0.5]],
      render(t, ctx) {
        let s = rect(-400, -400, W + 800, H + 800, { fill: '#2b3157', stroke: 'none' });
        s += rect(-400, 1240, W + 800, H, { fill: '#1c2040', stroke: 'none' });
        const wave = ramp(t, tY - 0.2, tB + 0.2, ease.linear);
        const rows = [[360, 0.62], [610, 0.7], [880, 0.8], [1170, 0.92]];
        rows.forEach(([y, sc], r) => {
          const cols = 7 + (r < 2 ? 2 : 0), gap = 1300 / cols;
          for (let i = 0; i < cols; i++) {
            const x = -110 + (i + (r % 2) * 0.5) * gap, d = Math.hypot(x - 540, y - 880) / 900, lit = wave * 1.25 > d;
            const cfg = folks[(i * 3 + r * 5) % folks.length];
            const phone = rect(-26, -44, 52, 84, { r: 10, fill: '#2a2932', sw: 5 }) + rect(-18, -34, 36, 62, { r: 5, fill: lit ? '#eef3fe' : '#5b6b8c', stroke: 'none' }) + (lit ? at({ y: -4 }, aiSpark(14, { sw: 3 })) : '');
            s += at({ x, y, s: sc }, person(cfg, { ...idle(t, i + r * 9), legs: false, face: 0, lookY: 0.9, mood: lit ? 'happy' : 'neutral', armL: [-10, -200], armR: [30, -196], holdR: at({ x: -16, y: -30 }, phone) }));
            if (lit) s += `<circle cx="${(x).toFixed(0)}" cy="${(y - 250 * sc).toFixed(0)}" r="${(70 * sc).toFixed(0)}" fill="#bcd4ff" opacity="0.22"/>`;
          }
        });
        const z = keys(t, [[0, 2.3], [tY, 2.3], [tB + 0.1, 1.0, ease.inOut]]);
        return cam({ zoom: z, fx: lerp(540, 540, 0), fy: lerp(720, 860, ramp(t, tY, tB + 0.1)) }, s);
      },
    });
  }

  // 8. less: two money machines side by side. Left, the old links page pours coins into its jar; right, the AI
  //    answer drips one coin at a time. On "less" the right jar is plainly lower and the bot shrugs.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tAns = w('L8', 'answers'), tL = w('L8', 'less'), tAd = w('L8', 'ads'), tO = w('L8', 'links');
    out.push({
      id: 'less', from,
      sfx: [[0.1, 'cash', 0.5], [tL, 'fail', 0.4], [tO, 'tick', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#e9e4d8', wall2: '#dcd6c8', floor: '#a99c88', floorY: 1240 });
        s += colourStripes(290, { h: 12, gap: 6 });
        // left: the links page on a stand
        const lp = linksPage(892, { query: 'running shoes', ads: 2, rows: 4, glow: 0.6 + 0.4 * Math.sin(t * 8), logo: true });
        s += at({ x: 280, y: 590, s: 0.47 }, browser({ w: 900, h: 760, url: 'google.com', content: lp }));
        s += at({ x: 800, y: 590, s: 0.47 }, browser({ w: 900, h: 760, url: 'google.com', content: at({ x: 60, y: 60 }, aiAnswer(772, { p: 1, lines: 8, h: 560 })) }));
        // chutes
        for (const x of [280, 800]) s += path(`M${x - 50},780 L${x - 30},900 L${x + 30},900 L${x + 50},780 Z`, { fill: '#9aa3ad', sw: 6 });
        s += coinRain(t, 280, 900, 280, 1010, 7, 0.45, 2, 18);
        const dripU = ((t / 1.6) % 1);
        s += at({ x: 800, y: lerp(900, 1050, dripU * dripU) }, flyCoin(18, t));
        const k = ramp(t, tAns, tL + 0.3);
        s += at({ x: 280, y: 1236, s: 0.8 }, coinJar({ w: 300, h: 360, fill: lerp(0.45, 0.85, ramp(t, 0, ctx.dur, ease.linear)) }));
        s += at({ x: 800, y: 1236, s: 0.8 }, coinJar({ w: 300, h: 360, fill: lerp(0.15, 0.2, ramp(t, 0, ctx.dur, ease.linear)) }));
        // the bot beside the AI page, shrugging on "less"
        const shrug = t > tL;
        s += at({ x: 990, y: 720 + Math.sin(t * 3) * 6, s: 0.55 }, aiBot({ r: 120, t, mood: shrug ? 'guilty' : 'happy', mouth: shrug ? 'o' : 'smile', look: -0.7, armL: shrug ? [-190, -90] : [-160, 70], armR: shrug ? [190, -90] : [160, 70] }));
        // the boss peeks in from the left, worried
        s += at({ x: 70, y: 1480, s: 1.45 }, person(boss, { ...idle(t, 2), face: 0.6, lookX: 1, lookY: -0.2, mood: t > tL ? 'worried' : 'neutral', legs: false, armL: 'down', armR: t > tL ? 'chin' : 'down', sweat: t > tL ? t : 0 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06) + 0.04 * k, fx: 560, fy: 820 }, s);
      },
    });
  }

  // 9. slower: a chart. The search line (magnifier) shoots up on "ever"; the money line (coin) bends flat on
  //    "Slower money". The boss scratches his head.
  {
    const from = n.start('L8b') - 0.12, w = W_(from);
    const tS = w('L8b', 'searches'), tE = w('L8b', 'ever'), tSl = w('L8b', 'Slower'), tM = w('L8b', 'money');
    out.push({
      id: 'slower', from,
      sfx: [[tS, 'rise', 0.6], [tE, 'ding', 0.6], [tSl, 'fail', 0.35], [tM, 'tick', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#dfe3ea', wall2: '#d1d6e0', floor: '#9aa3ad', floorY: 1240 });
        // the chart panel
        s += rect(92, 332, 896, 760, { r: 24, fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(80, 320, 896, 760, { r: 24, fill: '#1b1e2b', sw: 8 });
        for (let i = 1; i < 5; i++) s += line(110, 320 + i * 150, 946, 320 + i * 150, { sw: 3, stroke: '#3a3f55' });
        const x0 = 140, x1 = 860, y0 = 1010;
        const ps = ramp(t, 0, tE + 0.2, ease.linear), pm = ramp(t, 0.2, tM + 0.3, ease.linear);
        const sPt = u => [lerp(x0, x1, u), y0 - 60 - Math.pow(u, 1.8) * 560], mPt = u => [lerp(x0, x1, u), y0 - 40 - (u < 0.55 ? u * 480 : 264 + (u - 0.55) * 120)];
        const curve = (f, p) => { let d = ''; for (let i = 0; i <= 40; i++) { const u = (i / 40) * p, [x, y] = f(u); d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } return d; };
        s += path(curve(sPt, ps), { stroke: GC.blue, sw: 14 });
        s += path(curve(mPt, pm), { stroke: '#f4c43a', sw: 14 });
        const [sx, sy] = sPt(ps), [mx, my] = mPt(pm);
        s += at({ x: sx, y: sy, s: 1 + 0.3 * Math.sin(clamp((t - tE) / 0.4) * Math.PI) }, circle(0, 0, 44, { fill: '#ffffff', sw: 6 }) + circle(-5, -5, 18, { sw: 6 }) + line(8, 8, 22, 22, { sw: 7 }));
        s += at({ x: mx, y: my, s: 1 + 0.3 * Math.sin(clamp((t - tSl) / 0.4) * Math.PI) }, flyCoin(40, 0));
        // the boss
        s += at({ x: 870, y: 1300, s: 1.35 }, person(boss, { ...idle(t, 2), face: -0.5, lookX: -0.8, lookY: -0.6, mood: t > tSl ? 'worried' : 'surprised', mouth: t > tSl ? 'wavy' : 'o', armR: t > tSl ? 'head' : 'hip', armL: 'down', sweat: t > tSl ? t : 0 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 520, fy: 760 }, s);
      },
    });
  }

  // 10. call: the earnings call at night. The business chief talks into the speakerphone; analysts listen on the wall
  //     screen. On "said" his bubble; on "slowed" the analysts gasp and the screen's line dips.
  {
    const from = n.start('L9') - 0.12, w = W_(from);
    const tO = w('L9', 'October'), tSd = w('L9', 'said'), tAI = w('L9', 'Mode'), tSl = w('L9', 'slowed'), tG = w('L9', 'growth');
    out.push({
      id: 'call', from,
      sfx: [[0.05, 'ring', 0.4], [tO, 'tick', 0.4], [tSd, 'pop', 0.7], [tSl, 'fail', 0.45], [tG, 'scribble', 0.6]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#3b4466', wall2: '#343c5c', floor: '#4a4040', floorY: 1240 });
        s += at({ x: 150, y: 470 }, bigWindow(240, 380, { sky: '#1b2140', cols: 2, glare: false, view: at({ x: -120, y: 210 }, skyline(240, 210, { seed: 5, far: '#2f3658', near: '#262c4a' })) }));
        s += at({ x: 250, y: 300 }, rect(-30, -20, 60, 40, { fill: 'none', stroke: 'none' }));
        // the wall screen with four analysts
        const sx = 740, sy = 520, sw = 480, sh = 350;
        s += rect(sx - sw / 2 - 22, sy - sh / 2 - 22, sw + 44, sh + 44, { r: 18, fill: '#1c1b22' });
        const gasp = t > tSl;
        for (let i = 0; i < 4; i++) {
          const tx = sx - sw / 2 + (i % 2) * (sw / 2), ty = sy - sh / 2 + Math.floor(i / 2) * (sh / 2);
          const [d, id] = clipRect(tx + 4, ty + 4, sw / 2 - 8, sh / 2 - 8, 8);
          s += d + at({ clip: id }, rect(tx, ty, sw / 2, sh / 2, { fill: ['#c9d6c4', '#e3cfc0', '#c7cde0', '#e6dcb8'][i], stroke: 'none' }) +
            at({ x: tx + sw / 4, y: ty + sh / 2 + 120, s: 0.5 }, person(folks[[1, 3, 6, 7][i]], { ...idle(t, i + 3), legs: false, lookX: 0, mood: gasp ? 'surprised' : 'neutral', mouth: gasp ? (i % 2 ? 'gasp' : 'o') : undefined, wide: gasp, armL: gasp && i === 2 ? 'face' : 'down', armR: 'down' })));
          s += rect(tx + 4, ty + 4, sw / 2 - 8, sh / 2 - 8, { r: 8, sw: 5, stroke: '#0e1018' });
        }
        // the chief at his desk
        const talking = t > tSd - 0.1 && t < ctx.dur - 0.2;
        s += at({ x: 380, y: 1200, s: 1.7 }, person(chief, { ...idle(t, 4), face: 0.25, lookX: 0.3, lookY: 0.5, mood: 'neutral', mouth: talking ? undefined : 'flat', talk: talking ? talk(t, 4) : 0, legs: false, armL: 'table', armR: [70, -190] }));
        s += at({ x: 540, y: 1150 }, execDesk(1060, 360, { top: '#5a4a3a', front: '#463a2e' }));
        s += at({ x: 560, y: 1116 }, speakerPhone({ r: 110, lit: talking ? 0.6 + 0.4 * Math.sin(t * 12) : 0.3 }));
        if (talking) s += at({ x: 560, y: 1060 }, soundWaves(t, { n: 3, r0: 30, gap: 26, color: '#7cd67c' }));
        s += at({ x: 900, y: 1104 }, deskLamp({ on: 1 })) + at({ x: 200, y: 1112 }, mug({ color: GC.blue, steam: t }));
        s += `<circle cx="900" cy="1000" r="200" fill="#ffe9a8" opacity="0.18" filter="url(#glow)"/>`;
        if (t > tSd) s += at({ s: pop(t, tSd, 0.3), x: 760, y: 880 }, bubble('AI Mode slowed\nour search ads.', 0, 0, { size: 60, tx: 40, ty: 140 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 520, fy: 800 }, s);
      },
    });
  }

  // 11. spend: a data-centre aisle. A pallet of cash slams down on "$51 billion" and is sucked brick by brick into
  //     the humming racks.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tQ = w('L10', 'quarter'), tSp = w('L10', 'spent'), tB = w('L10', 'billion'), tD = w('L10', 'data');
    out.push({
      id: 'spend', from,
      sfx: [[0.1, 'whoosh', 0.4], [tSp, 'thud', 0.8], [tB, 'cash', 0.8], [tD, 'whoosh', 0.6], [tD + 0.6, 'whoosh', 0.5]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#232637', stroke: 'none' });
        // aisle: floor in perspective, racks on both sides
        s += path('M-100,1240 L1180,1240 L1180,2100 L-100,2100 Z', { fill: '#3a3e52', stroke: 'none' });
        for (let i = 0; i < 9; i++) s += line(-100 + i * 160, 1240, -400 + i * 240, 2000, { sw: 3, stroke: '#4b5068' });
        s += rect(-100, 200, W + 200, 30, { fill: '#2f3346', stroke: 'none' });
        for (const x of [300, 540, 780]) s += at({ x, y: 230 }, hangingLamp({ drop: 30, on: 1, cone: 0, shade: '#4b4f63' }));
        const racks = [[60, 1250, 1.05], [230, 1250, 1.05], [850, 1250, 1.05], [1020, 1250, 1.05], [400, 1120, 0.8], [680, 1120, 0.8]];
        racks.forEach(([x, y, sc], i) => { s += at({ x, y, s: sc }, serverRack({ w: 170, h: 820, t, seed: i + 1, hue: [GC.blue, GC.red, GC.yellow, GC.green][i % 4] })); });
        s += at({ x: 540, y: 330 }, googleBadge(46));
        // the pallet of cash
        const land = ramp(t, tSp - 0.25, tSp, ease.in);
        const suck = ramp(t, tD - 0.1, ctx.dur, ease.linear);
        const left = Math.round(lerp(18, 0, suck));
        let pile = rect(-200, -20, 400, 30, { r: 4, fill: '#b08a5a', sw: 6 });
        for (let i = 0; i < left; i++) { const r_ = Math.floor(i / 3), c = i % 3; pile += at({ x: -120 + c * 120, y: -46 - r_ * 54 }, cashBrick(116)); }
        s += at({ x: 540, y: lerp(-300, 1210, land) }, pile);
        // bricks flying into the racks
        if (suck > 0) for (let i = 0; i < 6; i++) { const u = ((t - tD) * 1.6 + i / 6) % 1, side = i % 2 ? 1 : -1; s += at({ x: 540 + side * u * 360, y: 1000 - Math.sin(u * Math.PI) * 220 - u * 100, r: u * 200 * side, s: 1 - u * 0.5 }, cashBrick(100)); }
        // the boss watching it go, holding his head
        const gone = t > tD + 0.5;
        s += at({ x: 160, y: 1460, s: 1.5 }, person(boss, { ...idle(t, 2), face: 0.5, lookX: 0.8, lookY: -0.3, mood: gone ? 'worried' : 'neutral', mouth: gone ? 'o' : undefined, legs: false, armL: 'down', armR: gone ? 'face' : 'chest' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, at({ y: shake(t, tSp, 10, 0.35) }, s));
      },
    });
  }

  // 12. half: two piles of cash on a floor: the whole of 2025 and one quarter. The quarter's pile stacks up past the
  //     dashed half-way line on "half".
  {
    const from = n.start('L11') - 0.12, w = W_(from);
    const tH = w('L11', 'half'), tA = w('L11', 'all');
    out.push({
      id: 'half', from,
      sfx: [[0.1, 'pop', 0.5], [tH, 'ding', 0.8], [tA, 'tick', 0.5]],
      render(t, ctx) {
        let s = officeRoom({ wall: '#e4ddd0', wall2: '#d8d0c0', floor: '#8c7a66', floorY: 1180 });
        s += colourStripes(300, { h: 12, gap: 6 });
        const base = 1170, bh = 40, full = 16;
        const stack = (x, nb, label, col) => {
          let p = '';
          for (let i = 0; i < nb; i++) p += at({ x, y: base - bh / 2 - i * bh }, cashBrick(260));
          return p + at({ x, y: 470 }, rect(-190, -46, 380, 84, { r: 14, fill: col, sw: 6 }) + text(label, 0, 18, { size: 46, font: 'marker', fill: '#fbf8f0' }));
        };
        const q = Math.round(lerp(1, 9, ramp(t, 0.1, tH + 0.1, ease.out)));
        s += stack(290, full, 'ALL OF 2025', '#5b5a60');
        s += stack(770, q, 'ONE QUARTER', '#c0392b');
        // half line
        const hy = base - bh * full / 2;
        s += line(120, hy, 960, hy, { sw: 6, dash: '18 14', stroke: '#c0392b', op: 0.4 + 0.6 * ramp(t, tH - 0.1, tH + 0.2) });
        if (t > tH) s += at({ x: 960, y: hy - 6, s: pop(t, tH) }, sparkle(30));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 540, fy: 760 }, s);
      },
    });
  }

  // 13. crash: the trading floor the next morning. On "ran" the traders bolt; on "fell" the board turns red and
  //     counts down to -12.6%.
  {
    const from = n.start('L12') - 0.12, w = W_(from);
    const tNx = w('L12', 'next'), tR = w('L12', 'ran'), tF = w('L12', 'fell'), tN = w('L12', '12.6');
    out.push({
      id: 'crash', from,
      sfx: [[0.05, 'ring', 0.5], [tR, 'whoosh', 0.8], [tR + 0.1, 'swish', 0.6], [tF, 'fail', 0.5], [tN, 'thud', 0.9]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#2a2e44', stroke: 'none' });
        s += at({ x: -100, y: 250 }, screenWall(1280, { rows: 1, cols: 6, t, red: t > tF ? 1 : 0 }));
        s += rect(-100, 1240, W + 200, H, { fill: '#4a4458', stroke: 'none' }) + rect(-100, 1216, W + 200, 30, { fill: '#5a546a' });
        const ch = t < tF ? 0.4 : -12.6 * ramp(t, tF, tN + 0.1, ease.out);
        s += at({ x: 540, y: 640, s: 1 + 0.06 * Math.sin(clamp((t - tN) / 0.3) * Math.PI) }, quoteBoard({ w: 880, h: 320, ticker: 'GOOGL', ch, flash: t > tF ? 0.6 + 0.4 * Math.sin(t * 9) : 0 }));
        // the big red arrow plunges from the board into the floor on "fell" and cracks it on the number
        if (t > tF - 0.05) {
          const k = ramp(t, tF - 0.05, tN, ease.in), tipY = lerp(820, 1190, k);
          s += path(`M500,800 L580,800 L580,${tipY - 90} L640,${tipY - 90} L540,${tipY} L440,${tipY - 90} L500,${tipY - 90} Z`, { fill: '#ff4a3a', sw: 8 });
          if (t > tN) s += path('M540,1190 L470,1206 L420,1192 M540,1190 L610,1210 L670,1196 M540,1190 L520,1216', { sw: 6, op: ramp(t, tN, tN + 0.1) });
        }
        // traders: idle at their desks, then they bolt out on "ran"
        const pos = [[150, -1], [400, -1], [680, 1], [930, 1]];
        pos.forEach(([x, dir], i) => {
          const run = ramp(t, tR - 0.1 + i * 0.05, tR + 0.6 + i * 0.05, ease.in);
          const xx = x + dir * run * 900;
          s += at({ x: xx, y: 1300 + (run > 0 ? -Math.abs(Math.sin(t * 14 + i)) * 20 : 0), s: 1.15 }, person(traders[i], { ...idle(t, i + 5), face: run > 0 ? dir * 0.8 : 0, lookX: run > 0 ? dir : 0, lookY: run > 0 ? 0 : -0.6, mood: t > tNx ? 'surprised' : 'neutral', mouth: t > tR - 0.2 ? 'gasp' : undefined, wide: t > tR - 0.2, stride: run > 0 ? Math.sin(t * 16 + i) : 0, armL: run > 0 ? 'up' : 'phone', armR: run > 0 ? 'up' : 'down', sweat: t, lean: run > 0 ? dir * 10 : 0 }));
          if (run > 0.05) for (let k = 0; k < 3; k++) { const u = clamp((t - tR - k * 0.1) / 1.2); s += at({ x: x + dir * u * 200 + k * 30, y: 1000 - Math.sin(u * 3) * 120 + u * 200, r: u * 200 }, rect(-28, -36, 56, 72, { fill: '#fffdf6', sw: 4 })); }
        });
        // the Google boss walks in after them and stares at the arrow
        if (t > tR + 0.5) { const e = ramp(t, tR + 0.5, tF + 0.3, ease.out); s += at({ x: lerp(1250, 860, e), y: 1300, s: 1.25 }, person(boss, { ...idle(t, 2), face: -0.5, lookX: -0.8, lookY: -0.3, mood: t > tN ? 'surprised' : 'worried', mouth: t > tN ? 'gasp' : 'wavy', wide: t > tN, stride: e < 1 ? Math.sin(t * 12) * 0.7 : 0, armL: t > tN ? 'head' : 'down', armR: t > tN ? 'head' : 'down', sweat: t })); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 760 }, at({ x: shake(t, tN, 12, 0.4) }, s));
      },
    });
  }

  // 14. worst: twenty years of a climbing line, the boss standing on top; on "worst" the end of the line drops off
  //     a cliff and he tumbles down with it.
  {
    const from = n.start('L13') - 0.12, w = W_(from);
    const tW = w('L13', 'worst'), tP = w('L13', 'public'), t4 = w('L13', '2004');
    out.push({
      id: 'worst', from,
      sfx: [[0.1, 'rise', 0.5], [tW, 'whoosh', 0.8], [tW + 0.35, 'thud', 0.8], [t4, 'tick', 0.5]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, H + 200, { fill: '#e8e2d4', stroke: 'none' });
        const cliff = ramp(t, tW, tW + 0.35, ease.in);
        s += at({ x: 540, y: 740 }, cliffChart({ w: 960, h: 860, p: ramp(t, 0, tW - 0.05, ease.linear) * 0.0 + 1, cliff, t }));
        s += rect(-100, 1240, W + 200, H, { fill: '#9c8f7c', stroke: 'none' }) + rect(-100, 1216, W + 200, 30, { fill: '#b0a28c' });
        // the boss on the peak (the panel's top-right) then falling
        const fall = ramp(t, tW + 0.1, tW + 0.6, ease.in);
        const bx = lerp(880, 950, fall), by = lerp(470, 1010, fall);
        s += at({ x: bx, y: by, s: 0.62, r: fall * 70 }, person(boss, { ...idle(t, 2), face: 0, lookY: fall > 0 ? -0.6 : 0.2, mood: fall > 0 ? 'surprised' : 'happy', mouth: fall > 0 ? 'gasp' : 'smile', wide: fall > 0, armL: fall > 0 ? 'cheer' : 'hip', armR: fall > 0 ? 'cheer' : 'hip' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 700, fy: 700 }, at({ x: shake(t, tW + 0.35, 10, 0.35) }, s));
      },
    });
  }

  // 15. nvidia: two pits dug into the ground, Google's and Nvidia's. On "Nvidia" the camera tilts down the deeper
  //     one, where Nvidia's boss waves up from the bottom; Google's boss peers over from his ledge.
  {
    const from = n.start('L14') - 0.1, w = W_(from);
    const tN = w('L14', 'Nvidia'), tM = w('L14', 'more'), tD = w('L14', 'single');
    out.push({
      id: 'nvidia', from,
      sfx: [[tN, 'whoosh', 0.6], [tM, 'pop', 0.6], [tD, 'tick', 0.5]],
      render(t, ctx) {
        let s = rect(-100, -100, W + 200, 600, { fill: '#a9d2e8', stroke: 'none' });
        s += at({ x: -100, y: 520 }, skyline(1280, 260, { seed: 8, far: '#b9c3d6', near: '#9aa6bd', tower: false }));
        // ground and the two pits
        s += rect(-100, 520, W + 200, H, { fill: '#8a6a4a', stroke: 'none' });
        for (let i = 0; i < 12; i++) s += line(-100, 600 + i * 120, W + 100, 610 + i * 120, { sw: 3, stroke: '#7a5c3e', op: 0.6 });
        s += rect(-100, 506, W + 200, 30, { fill: '#5f9a46', sw: 6 });
        const pit = (x, w_, bottom) => path(`M${x - w_ / 2},520 L${x - w_ / 2 + 20},${bottom} L${x + w_ / 2 - 20},${bottom} L${x + w_ / 2},520 Z`, { fill: '#3f2e22', sw: 7 });
        s += pit(300, 360, 1060) + pit(770, 360, 1500);
        s += at({ x: 300, y: 430 }, googleSign({ w: 320, h: 100 })) + line(300, 480, 300, 516, { sw: 10 });
        s += at({ x: 770, y: 430 }, nvidiaSign({ w: 340, h: 100 })) + line(770, 480, 770, 516, { sw: 10 });
        // the bosses at the bottom of their pits
        s += at({ x: 300, y: 1060, s: 0.95 }, person(boss, { ...idle(t, 2), face: 0.6, lookX: 1, lookY: 0, mood: t > tM ? 'surprised' : 'sad', mouth: t > tM ? 'o' : undefined, armL: 'down', armR: 'down' }));
        s += at({ x: 770, y: 1500, s: 0.95 }, person(rival, { ...idle(t, 6), face: -0.3, lookX: -0.6, lookY: -0.6, mood: 'happy', mouth: 'smile', armR: t > tN ? (Math.sin(t * 10) > 0 ? 'wave' : 'up') : 'down', armL: 'down' }));
        // tilt down on "Nvidia", back up a little at the end
        const fy = keys(t, [[0, 820], [tN - 0.1, 820], [tN + 0.5, 1120], [tD, 1120], [ctx.dur, 1060]]);
        return cam({ zoom: push(t, ctx.dur, 1.0, 1.04), fx: 540, fy }, s);
      },
    });
  }
  return out;
}
