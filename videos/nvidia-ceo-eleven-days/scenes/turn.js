// Shots for L8-L13: post, call, days, vote, jump, billions, claim, lower.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, textBlock, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, zoomAt, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, execChair, deskLamp, plant, wallClock, bigWindow } from '../../../engine/props/office.js';
import { confettiBurst, confettiRain, sparkle } from '../../../engine/props/stagecraft.js';
import { moneyMountain, bill } from '../../../engine/props/money.js';
import { nvidiaEye, nvidiaLogo, nvidiaSign, NV_GREEN } from '../props/logos.js';
import { boardroom, boardTable, waterGlass, tableMic, hangingJacket, stockLine, stockHead, tradingFloor, podium, pressBackdrop, postPhone, thumbsUp, speakerphone,
  dayNightWindow, cobweb, X0, XW } from '../props/sets.js';
import { deskFlag, washingtonOffice } from '../props/borrowed.js';
import { trump } from '../props/trump.js';
import { jensen, chair, board, staff } from '../cast.js';
import { boardRow, SEATS } from './open.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);
const gavel = (down = 0) => at({ r: -40 + down * 55 }, rect(-8, -10, 16, 120, { fill: '#7a4a2c', sw: 5, r: 4 }) + rect(-46, -40, 92, 44, { fill: '#5c3a26', r: 10 }));

// the share price story used by the trading shots (0..1 scale): before, the fall, the jump on his return, the slide after.
const PRICE = [0.72, 0.74, 0.7, 0.6, 0.55, 0.5, 0.42, 0.38, 0.4, 0.33, 0.34, 0.3, 0.68, 0.62, 0.55, 0.48, 0.38, 0.3, 0.26];
const RETURN_I = 11;   // index of the last close before his return (the low)

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 12. post: President Trump at his desk with his phone; on "urged" the phone fills the frame with his post, hearts pop.
  {
    const from = n.start('L8') - 0.12, w = W_(from);
    const tT = w('L8', 'Trump'), tU = w('L8', 'urged'), tR = w('L8', 'rehire');
    out.push({
      id: 'post', from,
      sfx: [[tT, 'type', 0.6], [tU, 'pop', 0.8], [tR, 'ding', 0.6], [tR + 0.25, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = washingtonOffice({ t, flagX: 140, shelfX: 960 });
        const up = ramp(t, tU - 0.1, tU + 0.25, ease.out);
        s += at({ x: 400, y: 1230, s: 1.75 }, trump({ ...idle(t, 2), legs: false, face: 0.3, lookY: up > 0.5 ? 0 : 0.5, lookX: 0.5, mood: up > 0.5 ? 'smug' : 'determined', mouth: up > 0.5 ? 'smirk' : 'flat', armL: 'table', armR: [70, -250] }));
        s += at({ x: 540, y: 1150 }, execDesk(1000, 380, { top: '#6e3f26', front: '#5a311d', inlay: '#2f4a3a' }));
        s += at({ x: 130, y: 1120 }, deskLamp({ on: 1, shade: '#2f6b47' }));
        // the phone: small in his hand, then big in front of the camera
        const hearts = Math.floor(clamp((t - tR) / 0.12, 0, 4));
        s += at({ x: lerp(530, 790, up), y: lerp(800, 690, up), s: lerp(0.25, 0.95, up), r: lerp(-8, 4, up) },
          postPhone({ w: 400, h: 640, text: 'I hope the\nBoard of\nNvidia rehires\nJensen\nHuang.', size: 48, hearts, p: up }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.05), fx: 600, fy: 800 }, s);
      },
    });
  }

  // 13. call: a Sunday board call; the speakerphone rings on "joined" and Trump's face fills the wall screen on "himself".
  {
    const from = n.start('L9') - 0.12, w = W_(from);
    const tJ = w('L9', 'joined'), tS = w('L9', 'Sunday'), tH = w('L9', 'himself');
    out.push({
      id: 'call', from,
      sfx: [[tJ, 'ring', 0.7], [tH, 'pop', 0.8], [tH + 0.05, 'boom', 0.35]],
      render(t, ctx) {
        const on = ramp(t, tH - 0.1, tH + 0.15);
        let s = boardroom({ t, signX: 770, winX: 270 });
        // a wall screen in front of the window; Trump's face fills it on "himself"
        const [cdefs, cid] = clipRect(-230, -150, 460, 300, 6);
        let scr = rect(-250, -170, 500, 340, { fill: '#22262e', r: 12 }) + rect(-230, -150, 460, 300, { fill: '#0b0f18', sw: 4 });
        if (on > 0) {
          // an audio call card: his avatar in a circle, a ringing phone icon and sound bars (he called in)
          const [ad, aid] = [`<clipPath id="tav"><circle cx="0" cy="0" r="86"/></clipPath>`, 'tav'];
          let card = rect(-230, -150, 460, 300, { fill: '#1f3a6b', stroke: 'none' });
          card += at({ x: -90, y: -10 }, ad + `<g clip-path="url(#${aid})">` + circle(0, 0, 86, { fill: '#c9d6e8', stroke: 'none' }) + at({ x: 0, y: 372 * 0.62 + 14, s: 0.62 }, trump({ ...idle(t, 4), legs: false, mood: 'determined', talk: talk(t, 3), armL: 'down', armR: 'down', shadow: false })) + '</g>' + circle(0, 0, 86, { sw: 6, stroke: '#fbf8f0' }));
          card += at({ x: 110, y: -40, r: Math.sin(t * 20) * 8 }, path('M-34,-10 Q-34,-34 -10,-34 L10,-34 Q34,-34 34,-10 L22,-4 L12,-18 L-12,-18 L-22,-4 Z', { fill: '#5fd35a', sw: 5 }) + rect(-20, -6, 40, 30, { fill: '#5fd35a', sw: 5, r: 6 }));
          for (let k = 0; k < 5; k++) { const hgt = 16 + Math.abs(Math.sin(t * 9 + k * 1.3)) * 36; card += rect(60 + k * 22, 70 - hgt / 2, 12, hgt, { fill: '#fbf8f0', stroke: 'none', r: 5 }); }
          scr += cdefs + at({ clip: cid }, `<g opacity="${on.toFixed(2)}">` + card + '</g>');
        }
        else scr += at({ s: 0.8 }, nvidiaEye(60, { outline: false }));
        s += at({ x: 300, y: 420, s: 1 + 0.06 * pop(t, tH, 0.3) - 0.06 * (t > tH ? 1 : 0) }, line(-120, -170, -120, -330, { sw: 6 }) + line(120, -170, 120, -330, { sw: 6 }) + scr);
        const shock = t > tH;
        SEATS.forEach(([x, cfg, sd]) => {
          s += at({ x, y: 1080, s: 1.1 }, person(cfg, { ...idle(t, sd), legs: false, face: shock ? -0.5 : (540 - x) / 900, lookX: shock ? -0.8 : (540 - x) / 500, lookY: shock ? -0.5 : 0.6, mood: shock ? 'surprised' : 'neutral', mouth: shock ? 'o' : undefined, wide: shock && cfg !== chair,
            armL: 'table', armR: 'table', lean: t > tJ && !shock ? 6 : 0 }));
        });
        s += at({ x: 540, y: 1030 }, boardTable(1300, { d: 80, h: 520 }));
        s += at({ x: 540, y: 1015 }, speakerphone({ ring: t > tJ - 0.05 ? 1 : 0, t })) + at({ x: 180, y: 1005 }, waterGlass()) + at({ x: 900, y: 1005 }, waterGlass());
        // weekend: coffee mugs and a sweater over a chair back
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 700, fy: 760 }, s);
      },
    });
  }

  // 14. days: the empty CEO chair in his office while eleven days and nights race past the window; dust and a cobweb.
  {
    const from = n.start('L10') - 0.12, w = W_(from);
    const tE = w('L10', 'Eleven'), tL = w('L10', 'left');
    const tEnd = n.word('L10', 'the', 0) - from;
    out.push({
      id: 'days', from,
      sfx: [[tE, 'tick', 0.6], [tE + 0.3, 'tick', 0.5], [tE + 0.6, 'tick', 0.5], [tE + 0.9, 'tick', 0.5], [tL, 'tick', 0.6]],
      render(t, ctx) {
        const phase = 11 * ramp(t, tE - 0.1, tEnd, ease.linear);
        const night = clamp(Math.sin(phase * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5);
        let s = rect(X0, -300, XW, H + 600, { fill: night > 0.5 ? '#3a4250' : '#d9dfe6', stroke: 'none' });
        s += at({ x: 540, y: 560 }, dayNightWindow(620, 560, phase, 1));
        s += rect(X0, 1240, XW, H, { fill: night > 0.5 ? '#4a4038' : '#8a7a6a', stroke: 'none' }) + line(X0, 1240, X0 + XW, 1240);
        s += at({ x: 540, y: 1240 }, execChair({ color: '#2c2b35', top: 600 }) + at({ y: -560 }, hangingJacket({ w: 200, h: 250 })) + at({ x: -118, y: -600 }, cobweb(ramp(t, tE, tEnd, ease.linear), 110)));
        s += at({ x: 540, y: 1200 }, execDesk(1000, 380, { top: '#6e3f26', front: '#5a311d' }));
        s += at({ x: 540, y: 1128 }, nvidiaEye(60, { outline: true }));
        if (night > 0.5) s += rect(X0, -300, XW, H + 600, { fill: '#0b1030', stroke: 'none', op: 0.25 });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.08), fx: 540, fy: 820 }, s);
      },
    });
  }

  // 15. vote: the board's hands shoot up one by one on "unanimously"; the gavel lands and Jensen walks back in on "back".
  {
    const from = n.word('L10', 'the', 0) - 0.12, w = W_(from);
    const tV = w('L10', 'voted'), tU = w('L10', 'unanimously'), tB = w('L10', 'back');
    out.push({
      id: 'vote', from,
      sfx: [[tU, 'pop', 0.6], [tU + 0.12, 'pop', 0.6], [tU + 0.24, 'pop', 0.6], [tU + 0.36, 'pop', 0.6], [tB, 'stamp', 0.8], [tB + 0.1, 'cheer', 0.45]],
      render(t, ctx) {
        let s = boardroom({ t, signX: 770, winX: 270 });
        const hands = [0, 1, 2, 3].map(i => ramp(t, tU + i * 0.14 - 0.05, tU + i * 0.14 + 0.15, ease.back));
        s += boardRow(t, { hands, g: ramp(t, tB - 0.08, tB, ease.in), look: t > tB ? -0.6 : null, mood: t > tB ? 'happy' : null, mouth: t > tB ? 'smile' : undefined });
        // Jensen strides back in from the left on "back"
        const k = ramp(t, tB - 0.5, tB + 0.2, ease.out);
        if (k > 0) s += at({ x: lerp(-200, 300, k), y: 1520, s: 1.45 }, person(jensen, { ...idle(t, 3), face: 0.3, lookX: 0.5, mood: 'happy', mouth: 'grin', stride: k < 1 ? Math.sin(t * 12) * 0.7 : 0, armL: 'wave', armR: 'hip' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 820 }, at({ y: shake(t, tB, 7, 0.3) }, s));
      },
    });
  }

  // 16. jump: the trading screen; the line rockets up on "jumped", +31% on "31 percent", traders cheer, confetti.
  {
    const from = n.start('L11') - 0.12, w = W_(from);
    const tJ = w('L11', 'jumped'), t31 = w('L11', '31');
    out.push({
      id: 'jump', from,
      sfx: [[tJ, 'rise', 0.8], [t31, 'ding', 0.7], [t31 + 0.1, 'cheer', 0.6]],
      render(t, ctx) {
        const vals = PRICE.slice(0, RETURN_I + 2);
        const p = keys(t, [[0, (RETURN_I - 0.6) / (RETURN_I + 1)], [tJ - 0.05, RETURN_I / (RETURN_I + 1)], [tJ + 0.4, 1]], ease.out);
        let content = at({ x: 150, y: 820 }, stockLine(vals, { w: 780, h: 420, p, color: t > tJ - 0.05 ? '#5fd35a' : '#ff5a4f' })) + text('NVDA', 220, 420, { size: 60, font: 'caption', weight: 700, fill: '#c9d1e0' });
        const k = pop(t, t31, 0.35);
        if (k > 0) content += at({ x: 760, y: 470, s: k, r: -6 }, text('+31%', 0, 0, { size: 120, font: 'marker', fill: '#5fd35a', outline: '#0b0f18', ow: 14 }));
        let s = tradingFloor({ t, content, tickerCol: '#5fd35a' });
        const cheer = t > tJ;
        s += at({ x: 260, y: 1600, s: 1.7 }, person(staff[5], { ...idle(t, 3), legs: false, face: 0.3, lookX: 0.3, lookY: -0.8, mood: cheer ? 'happy' : 'worried', mouth: cheer ? 'grin' : 'flat', armL: cheer ? 'cheer' : 'down', armR: cheer ? 'cheer' : 'down', bob: cheer ? -Math.abs(Math.sin(t * 9)) * 16 : 0 }));
        s += at({ x: 830, y: 1640, s: 1.7 }, person(staff[1], { ...idle(t, 6), legs: false, face: -0.3, lookX: -0.3, lookY: -0.8, mood: cheer ? 'happy' : 'neutral', mouth: cheer ? 'grin' : undefined, armL: cheer ? 'cheer' : 'face', armR: cheer ? 'up' : 'down', bob: cheer ? -Math.abs(Math.sin(t * 9 + 1)) * 16 : 0 }));
        if (t > t31) s += at({ x: 540, y: 300 }, confettiBurst(t - t31, { n: 36, seed: 11, speed: 950, up: Math.PI / 2, spread: 1.4 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 700 }, at({ y: shake(t, tJ, 6, 0.3) }, s));
      },
    });
  }

  // 17. billions: Jensen rides a rising mountain of money; the counter rolls to $950 billion on "$950".
  {
    const from = n.word('L11', 'adding') - 0.12, w = W_(from);
    const tA = w('L11', 'adding'), t950 = w('L11', '950'), tB = w('L11', 'billion');
    out.push({
      id: 'billions', from,
      sfx: [[tA, 'cash', 0.7], [t950, 'rise', 0.5], [tB, 'cash', 0.8], [tB + 0.2, 'sparkle', 0.6]],
      render(t, ctx) {
        let s = rect(X0, -300, XW, H + 600, { fill: '#2f6f4a', stroke: 'none' }) + rays(540, 900, 0, 1600, 18, 'rgba(255,255,255,0.06)', t * 6);
        const rise = ramp(t, 0, tB + 0.3, ease.out);
        const feet = 1500 - rise * 230;
        s += at({ x: 540, y: feet + 1100 }, moneyMountain({ w: 2400, h: 1100, seed: 3, t }));
        s += at({ x: 540, y: feet, s: 1.45 }, person(jensen, { ...idle(t, 1), face: 0, mood: 'happy', mouth: 'grin', armL: 'cheer', armR: 'cheer', bob: -Math.abs(Math.sin(t * 5)) * 10 }));
        // bills raining
        for (let i = 0; i < 14; i++) { const u = ((t * 0.6 + rnd(i) * 1.0) % 1); s += at({ x: 60 + rnd(i + 9) * 960, y: -100 + u * 1500, r: u * 400 + i * 40, s: 0.9 }, bill({ w: 120, h: 60 })); }
        // counter
        const v = keys(t, [[t950 - 0.1, 0], [tB + 0.1, 950, ease.out]]);
        const k = pop(t, t950 - 0.15, 0.3);
        if (k > 0) s += at({ x: 540, y: 400, s: k }, rect(-400, -90, 800, 170, { fill: '#0b0f18', r: 20, sw: 8 }) + at({ x: -335, y: -4 }, nvidiaEye(44, { outline: false })) + text('$' + Math.round(v) + ' BILLION', 52, 32, { size: 92, font: 'marker', fill: t > tB ? C.yellow : '#fbf8f0' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 800 }, s);
      },
    });
  }

  // 18. claim: Trump at the briefing podium; a big red arrow crashes down behind him, he raises a hand on "stopped" and it
  //     freezes in mid-air, then on "collapse" he grins and points at it.
  {
    const from = n.start('L12') - 0.12, w = W_(from);
    const tS = w('L12', 'stopped'), tC = w('L12', 'collapse');
    out.push({
      id: 'claim', from,
      sfx: [[0.15, 'whoosh', 0.6], [tS, 'stamp', 0.8], [tC + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        let s = pressBackdrop({ t });
        // the falling arrow (stops at "stopped")
        const fall = keys(t, [[0, 0], [tS, 0.55]], ease.in), held = t > tS;
        const wob_ = held ? Math.sin((t - tS) * 30) * 4 * (1 - ramp(t, tS, tS + 0.5)) : 0;
        const ay = lerp(260, 1000, fall);
        s += at({ x: 800, y: ay, r: 20 + wob_ }, path('M-50,-300 L50,-300 L50,0 L110,0 L0,140 L-110,0 L-50,0 Z', { fill: '#e8453c', sw: 8 }));
        if (held) s += at({ x: 800, y: ay - 60 }, sparkle(36)) ;
        s += at({ x: 430, y: 1250, s: 1.7 }, trump({ ...idle(t, 2), legs: false, face: held ? 0.4 : 0, lookX: held ? 0.6 : 0, mood: held ? 'smug' : 'determined', mouth: t > tC ? 'grin' : (held ? 'smirk' : 'flat'), talk: talk(t, 2) * 0.8,
          armL: 'table', armR: held ? [170, -400] : 'table' }));
        s += at({ x: 430, y: 1250 }, podium({ w: 380, h: 330, color: '#6a3a24', badge: circle(0, 0, 54, { fill: '#e9e2d2', sw: 5 }) + circle(0, 0, 38, { stroke: '#d9b25a', sw: 5 }) }));
        s += at({ x: 980, y: 1240 }, deskFlag({ kind: 'us', t, pole: 560, w: 220, h: 145 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 560, fy: 760 }, at({ x: shake(t, tS, 8, 0.3) }, s));
      },
    });
  }

  // 19. lower: the trading screen again; a dashed line marks the price before his return; the line slides below it on
  //     "lower" while Jensen watches, sweating.
  {
    const from = n.start('L13') - 0.12, w = W_(from);
    const tW = w('L13', 'weeks'), tL = w('L13', 'lower'), tBk = w('L13', 'back');
    out.push({
      id: 'lower', from,
      sfx: [[tW, 'tick', 0.5], [tL, 'fail', 0.55], [tBk, 'thud', 0.5]],
      render(t, ctx) {
        const N = PRICE.length - 1;
        const p = keys(t, [[0, (RETURN_I + 1) / N], [tL + 0.3, 1]], ease.inOut);
        const lowY = -420 * PRICE[RETURN_I];
        let content = at({ x: 150, y: 820 }, line(0, lowY, 780, lowY, { stroke: '#ffd84a', sw: 5, dash: '20 14' }) + stockLine(PRICE, { w: 780, h: 420, p, color: '#ff5a4f' }) +
          at({ x: 780 * RETURN_I / N, y: lowY }, circle(0, 0, 14, { fill: '#ffd84a', stroke: 'none' })));
        content += text('NVDA', 220, 420, { size: 60, font: 'caption', weight: 700, fill: '#c9d1e0' });
        let s = tradingFloor({ t, content, tickerCol: '#ff5a4f', red: ramp(t, tL, tL + 0.4) * 0.8 });
        const below = t > tL;
        s += at({ x: 540, y: 1640, s: 1.8 }, person(jensen, { ...idle(t, 1), legs: false, face: 0, lookY: -0.7, mood: below ? 'worried' : 'neutral', mouth: below ? 'wavy' : 'flat', sweat: below ? t : 0, armL: below ? 'chin' : 'down', armR: 'down' }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 760 }, s);
      },
    });
  }
  return out;
}
