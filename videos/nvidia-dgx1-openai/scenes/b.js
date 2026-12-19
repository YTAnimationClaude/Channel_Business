// Shots for L8-L12: reddit, later, chatgpt, hall, boom, invest.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, zoomAt, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst, spotBeam } from '../../../engine/props/stagecraft.js';
import { moneyBag } from '../../../engine/props/money.js';
import { cheque } from '../../../engine/props/drama.js';
import { plant, wallClock } from '../../../engine/props/office.js';
import { mug } from '../../../engine/props/basics.js';
import { dgx1, trolley, bow, GOLD } from '../props/dgx.js';
import { nvidiaEye, nvidiaLogo, nvidiaSign, NV_GREEN, openaiBlossom, openaiBadge, openaiSign } from '../props/logos.js';
import { startupRoom, laptop, laptopBack, table, dataHall, serverRack, chatWindow, phone, X0, XW } from '../props/sets.js';
import { INSCRIPTION } from './a.js';
import { jensen, jensenNow, team, users, exec } from '../cast.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);

// an orange chat bubble with two text lines (our own drawing of "a message"). Origin = centre.
function chatBubble(w = 150, { fill = '#ff6a3d', flip = 1 } = {}) {
  const h = w * 0.56;
  return path(`M${-w / 2 + 20},${-h / 2} H${w / 2 - 20} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 20} V${h / 2 - 20} Q${w / 2},${h / 2} ${w / 2 - 20},${h / 2} H${flip * 10} L${-flip * 20},${h / 2 + 26} L${-flip * 14},${h / 2} H${-w / 2 + 20} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 20} V${-h / 2 + 20} Q${-w / 2},${-h / 2} ${-w / 2 + 20},${-h / 2} Z`, { fill, sw: 6 }) +
    line(-w / 2 + 24, -h * 0.12, w / 2 - 30, -h * 0.12, { sw: 7, stroke: '#ffffff', op: 0.85 }) + line(-w / 2 + 24, h * 0.2, w * 0.1, h * 0.2, { sw: 7, stroke: '#ffffff', op: 0.85 });
}

// Nvidia's headquarters in the AI boom: dark wall with the green strip, the sign, a big screen with the stock line.
function hqRoom(t, { p = 0, floorY = 1240 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#2f3a3a', stroke: 'none' });
  for (let x = -240; x < W + 260; x += 150) s += rect(x, -300, 70, floorY + 300, { fill: 'rgba(255,255,255,0.03)', stroke: 'none' });
  s += rect(X0, 236, XW, 14, { fill: NV_GREEN, stroke: 'none' });
  s += rect(X0, floorY, XW, H, { fill: '#232a2a', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  // screen with the chart
  let ch = rect(-400, -260, 800, 520, { fill: '#2a2d36', r: 16 }) + rect(-380, -240, 760, 480, { fill: '#10141f', sw: 4 });
  for (let i = 1; i < 5; i++) ch += line(-360, -240 + i * 96, 360, -240 + i * 96, { sw: 2, stroke: 'rgba(255,255,255,0.1)' });
  const pts = [[0, 0.04], [0.1, 0.05], [0.2, 0.07], [0.3, 0.06], [0.4, 0.12], [0.5, 0.2], [0.6, 0.28], [0.7, 0.42], [0.8, 0.55], [0.9, 0.78], [1, 0.97]];
  const k = clamp(p) * (pts.length - 1), m = Math.floor(k);
  let d = '', last = null;
  for (let i = 0; i <= m && i < pts.length; i++) { const [x, y] = pts[i]; const X = -340 + x * 680, Y = 200 - y * 400; d += (i ? ' L' : 'M') + X + ',' + Y; last = [X, Y]; }
  if (m < pts.length - 1 && p > 0) { const [x0, y0] = pts[m], [x1, y1] = pts[m + 1], f = k - m; last = [-340 + lerp(x0, x1, f) * 680, 200 - lerp(y0, y1, f) * 400]; d += ` L${last[0]},${last[1]}`; }
  if (d) ch += path(d, { stroke: NV_GREEN, sw: 12 }) + circle(last[0], last[1], 14, { fill: '#b8ff4a', sw: 5 });
  s += at({ x: 540, y: 660 }, ch);
  s += at({ x: 540, y: 300 }, nvidiaSign({ w: 380, h: 100 }));
  return s;
}

// OpenAI's office in 2026: white walls, light wood, glass partitions, the blossom on the wall, plants.
function openaiOffice(t, { floorY = 1240, glow = 0 } = {}) {
  let s = rect(X0, -300, XW, floorY + 300, { fill: '#efece4', stroke: 'none' });
  for (let x = -200; x < W + 260; x += 260) s += rect(x, 300, 8, floorY - 300, { fill: '#c9d6dc', stroke: 'none' });
  s += rect(X0, 300, XW, 10, { fill: '#c9d6dc', stroke: 'none' });
  s += rect(X0, floorY, XW, H, { fill: '#d6c2a0', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let i = 0; i < 7; i++) s += line(X0, floorY + 40 + i * i * 16, X0 + XW, floorY + 40 + i * i * 16, { sw: 3, stroke: 'rgba(90,60,30,0.18)' });
  if (glow > 0) s += circle(540, 560, 260, { fill: '#fff6c8', stroke: 'none', op: 0.5 * glow });
  s += at({ x: 540, y: 560 }, openaiBadge(150, { fill: '#ffffff' }));
  s += at({ x: 120, y: floorY, s: 0.9 }, plant({ h: 520, sway: wob(t, 0.5, 1) })) + at({ x: 980, y: floorY, s: 0.8 }, plant({ h: 480, sway: wob(t, 0.5, 3) }));
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 10. reddit: the signed machine on the lab table; on "talk" it answers with a bubble; on "Reddit" a stream of orange
  //     message bubbles pours in from the laptop.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tT = w('L8', 'talk'), tR = w('L8', 'Reddit');
    out.push({
      id: 'reddit', from,
      sfx: [[tT, 'pop', 0.7], [tR, 'whoosh', 0.6], [tR + 0.2, 'type', 0.5]],
      render(t, ctx) {
        let s = startupRoom({ t, sign: 1, doorX: 960, boardX: 600, winX: 170, couch: false });
        s += at({ x: 250, y: 1230, s: 1.3 }, person(team[2], { ...idle(t, 3), legs: false, face: 0.3, lookX: 0.6, lookY: 0.3, mood: t > tT ? 'happy' : 'neutral', mouth: t > tT ? 'grin' : 'smile', armL: 'down', armR: [90, -160] }));
        s += at({ x: 860, y: 1230, s: 1.3 }, person(team[4], { ...idle(t, 4), legs: false, face: -0.3, lookX: -0.6, lookY: 0.3, mood: t > tR ? 'surprised' : 'happy', mouth: t > tR ? 'o' : 'smile', armL: 'down', armR: 'chin' }));
        s += at({ x: 540, y: 1180 }, table(900, { legs: 400 }));
        s += at({ x: 600, y: 1140 }, dgx1(500, { sign: 1, lines: INSCRIPTION, glow: 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) }));
        s += at({ x: 190, y: 1150 }, laptop({ w: 220, screen: rect(-90, -60, 180, 120, { fill: '#ff6a3d', stroke: 'none', op: 0.8 }) }));
        // the stream of messages from the laptop into the machine
        if (t > tR - 0.2) for (let i = 0; i < 10; i++) {
          const k = (t - tR + 0.2 - i * 0.16) / 0.9;
          if (k < 0 || k > 1) continue;
          const x = lerp(200, 600, k), y = lerp(960, 1000, k) - Math.sin(k * Math.PI) * (220 + (i % 3) * 60);
          s += at({ x, y, s: (1 - k * 0.6) * 0.9, r: (i % 2 ? 8 : -8) }, chatBubble(150, { flip: i % 2 ? 1 : -1 }));
        }
        // the machine's first word
        const b = popInOut(t, tT, ctx.dur + 1, 0.3);
        if (b > 0) s += at({ x: 760, y: 760, s: b }, bubble('Hello?', 0, 0, { tx: -80, ty: 130, size: 64, w: 230 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.04, 1.1), fx: 560, fy: 980 }, s);
      },
    });
  }

  // 11. later: "Six years later": the same table at speed: days flash past the window, the clock spins, the plant grows,
  //     papers pile up, the machine keeps blinking.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tY = w('L9', 'years');
    out.push({
      id: 'later', from,
      sfx: [[0.05, 'rise', 0.5]],
      render(t, ctx) {
        const k = ramp(t, 0, ctx.dur, ease.inOut);
        let s = startupRoom({ t: t * 30, sign: 1, doorX: 960, boardX: 600, winX: 220, couch: false });
        // day and night flicker over the window
        const night = (Math.sin(t * 22) + 1) / 2;
        s += at({ x: 220, y: 600 }, rect(-210, -260, 420, 520, { fill: '#1d2342', stroke: 'none', op: 0.75 * night }));
        s += at({ x: 820, y: 470 }, wallClock(t * 40, { r: 80, hour: t * 30, minute: t * 360 }));
        s += at({ x: 540, y: 1180 }, table(900, { legs: 400 }));
        s += at({ x: 560, y: 1140 }, dgx1(460, { sign: 1, lines: INSCRIPTION, glow: 0.5 + 0.5 * Math.abs(Math.sin(t * 9)) }));
        // papers piling up on the left, a plant growing on the right
        const pile = Math.floor(k * 9);
        for (let i = 0; i < pile; i++) s += at({ x: 170 + (i % 2) * 8, y: 1140 - i * 22, r: (rnd(i) - 0.5) * 8 }, rect(-80, -18, 160, 20, { fill: '#fbf8f0', sw: 4 }));
        s += at({ x: 900, y: 1140, s: 0.3 + 0.6 * k }, plant({ h: 420, sway: wob(t, 1, 2) }));
        // blur streaks to sell the speed
        for (let i = 0; i < 6; i++) s += line(X0, 300 + i * 160 + (t * 900 % 160), X0 + XW, 300 + i * 160 + (t * 900 % 160), { sw: 4, stroke: 'rgba(255,255,255,0.12)' });
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.0, 1.12, ease.in), fx: 560, fy: 1000 }, s);
      },
    });
  }

  // 12. chatgpt: night; a laptop opens on the chat window; around it people's phones light up with it, on "ChatGPT".
  {
    const from = n.word('L9', 'launched') - 0.1, w = W_(from);
    const tC = w('L9', 'ChatGPT');
    out.push({
      id: 'chatgpt', from,
      sfx: [[tC, 'ding', 0.8], [tC + 0.3, 'pop', 0.5], [tC + 0.55, 'pop', 0.5], [tC + 0.8, 'pop', 0.5]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#1f2438', stroke: 'none' });
        s += rays(540, 700, 120, 1300, 18, 'rgba(255,255,255,0.05)', t * 0.2);
        const p = ramp(t, tC, tC + 1.2, ease.linear);
        s += at({ x: 540, y: 700, s: 0.85 + 0.15 * ramp(t, tC - 0.1, tC + 0.3, ease.back) }, chatWindow({ w: 640, h: 540, p, msgs: 4 }));
        // people with glowing phones
        const spots = [[110, 1640, 0, -1], [360, 1700, 1, -1], [720, 1700, 2, 1], [970, 1640, 3, 1]];
        spots.forEach(([x, y, i, side]) => {
          const on = t > tC + 0.15 * i;
          const scr = on ? '#ffffff' : '#2f3a4a';
          const content = on ? at({ y: -10 }, openaiBlossom(26, { bg: '#ffffff' })) : '';
          s += at({ x, y, s: 1.35 }, person(users[i], { ...idle(t, i + 1), legs: false, face: side * -0.3, lookX: side * -0.4, lookY: -0.4, mood: on ? 'happy' : 'neutral', mouth: on ? 'grin' : 'flat',
            armL: side < 0 ? 'down' : [-130, -420], armR: side < 0 ? [130, -420] : 'down', holdR: side < 0 ? at({ y: -70 }, phone({ w: 80, screen: scr, content })) : '', holdL: side > 0 ? at({ y: -70 }, phone({ w: 80, screen: scr, content })) : '' }));
        });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, s);
      },
    });
  }

  // 13. hall: Microsoft's AI supercomputer; the sign lights on "Microsoft", the racks flash Nvidia green row by row on
  //     "Nvidia chips" as the camera pushes down the aisle.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tM = w('L10', 'Microsoft'), tN = w('L10', 'Nvidia');
    out.push({
      id: 'hall', from,
      sfx: [[tM, 'ding', 0.5], [tN, 'rise', 0.6], [tN + 0.4, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = dataHall({ t });
        const g = ramp(t, tN, tN + 0.6);
        if (g > 0) s += rect(X0, -300, XW, H + 600, { fill: NV_GREEN, stroke: 'none', op: 0.12 * g * (0.7 + 0.3 * Math.sin(t * 8)) });
        if (t > tN) for (let i = 0; i < 6; i++) s += at({ x: 540 + (i - 2.5) * 170, y: 820 + (i % 2) * 120, s: popInOut(t, tN + i * 0.08, ctx.dur, 0.3) * 0.9 }, rect(-50, -40, 100, 80, { fill: '#2b2a33', r: 8, sw: 5 }) + rect(-30, -24, 60, 48, { fill: NV_GREEN, sw: 4 }) + at({ s: 0.5 }, nvidiaEye(30, { outline: false, green: '#2b2a33', white: NV_GREEN })));
        const sign = pop(t, tM, 0.4);
        return zoomAt({ zoom: tween(t, 0, ctx.dur, 1.0, 1.18, ease.inOut), fx: 540, fy: 760 }, at({ y: (1 - sign) * 0 }, s));
      },
    });
  }

  // 14. boom: Nvidia's headquarters in 2025: the line on the screen climbs through "boom"; on "$5 trillion" the number
  //     lands, confetti, Jensen (grey now) cheers.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tB = w('L11', 'boom'), tF = w('L11', '5'), tCo = w('L11', 'company');
    out.push({
      id: 'boom', from,
      sfx: [[tB, 'rise', 0.7], [tF, 'cash', 0.9], [tF + 0.05, 'cheer', 0.6]],
      render(t, ctx) {
        let s = hqRoom(t, { p: ramp(t, tB - 0.3, tF, ease.inOut) });
        const big = pop(t, tF, 0.4);
        if (big > 0) s += at({ x: 540, y: 660, s: big }, rect(-330, -90, 660, 180, { fill: '#f6c945', r: 24, sw: 8 }) + text('$5 TRILLION', 0, 34, { size: 96, font: 'marker' }));
        s += at({ x: 540, y: 1640, s: 1.75 }, person(jensenNow, { ...idle(t, 5), face: 0, lookY: -0.2, mood: 'happy', mouth: t > tF ? 'grin' : 'smile', armL: t > tF ? 'cheer' : 'down', armR: t > tF ? 'cheer' : 'point' }));
        if (t > tF) s += at({ x: 540, y: 300 }, confettiBurst(t - tF, { n: 40, seed: 5, speed: 900, up: Math.PI / 2, spread: 1.4 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 850 }, at({ y: shake(t, tF, 8, 0.35) }, s));
      },
    });
  }

  // 15. invest: Jensen rolls the same cart into OpenAI's 2026 office, loaded with money bags this time; on "$30 billion"
  //     the cheque pops up and the OpenAI executive's face lights up.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const t30 = w('L12', '30'), tO = w('L12', 'OpenAI');
    out.push({
      id: 'invest', from,
      sfx: [[0.2, 'swish', 0.4], [t30, 'cash', 0.9], [tO, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = openaiOffice(t, { glow: ramp(t, tO, tO + 0.4) });
        const x = keys(t, [[0, -160], [t30 - 0.2, 380]], ease.out);
        let bags = '';
        for (const [bx, by, sz] of [[-120, 0, 1], [0, 0, 1.1], [120, 0, 1], [-60, -110, 0.95], [60, -110, 0.95], [0, -210, 0.9]]) bags += at({ x: bx, y: by }, moneyBag({ size: sz }));
        s += at({ x, y: 1560 }, trolley({ w: 420, ht: 150, hh: 300, load: bags, roll: x / 24 }));
        s += at({ x: x - 290, y: 1580, s: 1.5 }, person(jensenNow, { ...idle(t, 1), face: 0.45, lookX: 0.6, mood: 'happy', mouth: 'grin', armR: [110, -300], bendR: 0.3, armL: 'down', stride: t < t30 - 0.2 ? Math.sin(t * 9) : 0 }));
        const happy = t > t30;
        s += at({ x: 900, y: 1580, s: 1.5 }, person(exec, { ...idle(t, 6), face: -0.45, lookX: -0.6, mood: happy ? 'happy' : 'neutral', mouth: happy ? 'grin' : 'smile', armL: happy ? 'cheer' : 'down', armR: 'down' }));
        const c = pop(t, t30, 0.4);
        if (c > 0) s += at({ x: 540, y: 880, s: c * 0.95, r: -4 }, cheque({ w: 760, h: 340, amount: '$30,000,000,000', payTo: 'OpenAI', from: 'NVIDIA', words: 'thirty billion dollars', num: '0001' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 540, fy: 950 }, s);
      },
    });
  }
  return out;
}
