// Shots for L8b-L14: kiosk launch, million, boom, march, billions, interview, valued, public, loop.
import { W, H, C, INK, FPS, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp, clipRect } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle, confettiBurst, confettiRain, thoughtCloud } from '../../../engine/props/stagecraft.js';
import { bigWindow, deskLamp } from '../../../engine/props/office.js';
import { desk } from '../../../engine/props/basics.js';
import { moneyBag, coin } from '../../../engine/props/money.js';
import { poster } from './shared.js';
import { SHOP, signAt } from './a.js';
import { officeSet, streetSet, chatBot, chatKiosk, cityHills, CLAY, CREAM } from '../props/sets.js';
import { zcam, shield, newspaper, wingedBill, firework, balance, studioSet, armchair, micStand, exchangeSet, bell, dayIcons, blossomTree } from '../props/more.js';
import { dario, daniela, team, crowd, host } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;
  const KX = SHOP.towerX, FY = SHOP.floorY;

  // 10. launch: the street. The tower's doors open, a glowing chat kiosk rises; on "ChatGPT" people run to it.
  //     The little shop next door keeps its shutter down.
  {
    const from = n.word('L8', 'OpenAI') - 0.1, w = W_(from);
    const tLa = w('L8', 'launched'), tCg = w('L8', 'ChatGPT');
    out.push({
      id: 'kiosk', from,
      sfx: [[tLa, 'rise', 0.7], [tLa + 0.3, 'pop'], [tCg, 'sparkle', 0.7], [tCg + 0.2, 'cheer', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = streetSet({ t, ...SHOP, shutter: 1 });
        s += signAt(1);
        const kp = ramp(t, tLa - 0.05, tLa + 0.4, ease.back);
        if (kp > 0) s += rays(KX, FY - 460, 260, 900, 16, '#fff6c8', t * 0.3, 0.3 * kp);
        const [kd, kc] = clipRect(-300, -600, W + 600, FY + 62 + 600);
        s += kd + at({ clip: kc }, at({ x: KX, y: FY + 60 }, chatKiosk({ p: kp, t, glow: kp })));
        // people rushing in from both sides
        crowd.forEach((cfg, i) => {
          const side = i % 2 ? 1 : -1, t0 = tCg - 0.15 + i * 0.07, p = ramp(t, t0, t0 + 0.9, ease.out);
          if (p <= 0) return;
          const x = lerp(KX + side * 720, KX + side * (150 + (i >> 1) * 70), p);
          s += at({ x, y: FY + 120 + (i % 3) * 30, s: 0.8 }, person(cfg, { ...idle(t, i + 2), face: -side * 0.6, lookX: -side, lookY: -0.4, mood: 'happy', mouth: 'grin',
            stride: p < 1 ? Math.sin(t * 14 + i) * 0.9 : 0, armL: p < 1 ? [-120, -300] : 'cheer', armR: p < 1 ? [120, -300] : 'hip' }));
        });
        return zcam({ zoom, fx: 480, fy: 950 }, s);
      },
    });
  }

  // 11. million: closer on the kiosk, a long happy queue; a counter above counts to 1,000,000 on "million",
  //     then five little suns pop for "five days".
  {
    const from = n.start('L9') - 0.08, w = W_(from);
    const tMi = w('L9', 'million'), tFi = w('L9', 'five');
    out.push({
      id: 'million', from,
      sfx: [[tMi - 0.2, 'rise', 0.5], [tMi + 0.35, 'cash', 0.8], [tFi, 'tick', 0.6], [tFi + 0.1, 'tick', 0.5], [tFi + 0.2, 'tick', 0.5], [tFi + 0.3, 'tick', 0.5], [tFi + 0.4, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = streetSet({ t, floorY: 1120, towerX: 540, shopX: 1500, towerLogo: false });
        s += rays(540, 700, 240, 1000, 16, '#fff6c8', t * 0.3, 0.25);
        // the queue: three rows of people, back rows smaller
        const row = (y, sc, n0, seed) => {
          let o = '';
          for (let i = 0; i < 8; i++) {
            const x = -120 + i * 170 + (seed % 2) * 80; if (Math.abs(x - 540) < 150 && y < 1300) continue;
            const cfg = crowd[(i + seed) % crowd.length];
            o += at({ x, y: y + Math.abs(Math.sin(t * 6 + i + seed)) * -8, s: sc }, person(cfg, { ...idle(t, i + seed), face: x < 540 ? 0.5 : -0.5, lookX: x < 540 ? 0.8 : -0.8, lookY: -0.5, mood: 'happy', armL: (i + seed) % 3 ? 'hip' : 'cheer', armR: (i + seed) % 2 ? 'phone' : 'down' }));
          }
          return o;
        };
        s += at({ x: 540, y: 1180, s: 0.9 }, chatKiosk({ p: 1, t, glow: 1 }));
        s += row(1215, 0.54, 0, 1);
        s += row(1395, 0.7, 0, 2);
        // counter board
        const val = Math.round(1000000 * ease.out(ramp(t, tMi - 0.35, tMi + 0.35)));
        const str = val.toLocaleString('en-US');
        s += at({ x: 540, y: 400 }, rect(-330, -90, 660, 180, { fill: '#2a2932', r: 20 }) + rect(-310, -70, 620, 140, { fill: '#1f3a2e', r: 12, sw: 5 }) +
          text(str, 0, 44, { size: 120, font: 'marker', fill: '#9bf0c0' }));
        s += at({ x: 540, y: 570 }, dayIcons(t, tFi - 0.05, { dt: 0.1, gap: 110, r: 26 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 12. boom: dusk; Dario and Daniela seen from behind at the office window, the covered bot beside them;
  //     fireworks burst over the city on "boom".
  {
    const from = n.start('L9b') - 0.08, w = W_(from);
    const tBo = w('L9b', 'boom'), tTo = w('L9b', 'took');
    out.push({
      id: 'boom', from,
      sfx: [[tBo - 0.3, 'rise', 0.5], [tBo, 'boom', 0.8], [tTo, 'boom', 0.5], [tTo + 0.3, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const fw = [[tBo, -120, -80, C.yellow], [tBo + 0.15, 150, -120, C.pink], [tTo, 20, -150, '#9bf0c0'], [tTo + 0.2, -200, -40, C.orange], [tBo + 0.35, 230, 0, C.blue]];
        let view = rect(-760, -620, 1520, 1240, { fill: '#3a3a6a', stroke: 'none' }) + at({ y: 60 }, cityHills({ w: 760, h: 620, t, dusk: 1 })) + rect(-760, -620, 1520, 400, { fill: '#2e3560', stroke: 'none', op: 0.75 });
        for (const [t0, x, y, c] of fw) {
          const p = (t - t0) / 0.9;
          if (p > -0.35 && p < 0) view += line(x, y + 300 + p * -800, x, y + 340 + p * -800, { sw: 6, stroke: '#fff6c8' });
          view += at({ x, y }, firework(p, { r: 190, color: c, n: 14 }));
        }
        let s = officeSet({ t, floorY: 1300, doorX: null, winX: 540, winY: 640, winW: 760, winH: 620, clock: false, board: false, dusk: 1 });
        s += at({ x: 540, y: 640 }, bigWindow(760, 620, { sky: '#2e3560', view, cols: 3, frame: '#f6f0e4' }));
        s += rect(-260, -300, W + 520, H + 600, { fill: '#2a2040', stroke: 'none', op: 0.25 });
        const flash = Math.max(0, 1 - Math.abs(t - tBo) * 4) * 0.15;
        if (flash > 0) s += rect(-260, -300, W + 520, H + 600, { fill: '#fff6c8', stroke: 'none', op: flash });
        s += at({ x: 360, y: 1420, s: 1.7 }, person(dario, { ...idle(t, 1), view: 'back', armL: 'down', armR: 'down', tilt: t > tBo ? 4 : 0 }));
        s += at({ x: 640, y: 1430, s: 1.65 }, person(daniela, { ...idle(t, 4), view: 'back', armL: 'down', armR: 'down', tilt: t > tBo ? -3 : 0 }));
        s += at({ x: 900, y: 1360, s: 0.95 }, chatBot({ t, sheet: 1, on: 0 }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 13. march: spring on the street; the shop shutter rolls up, the bot rolls out under a blossom tree and its
  //     first few users walk up to it.
  {
    const from = n.start('L10') - 0.08, w = W_(from);
    const tRe = w('L10', 'reached'), tFi = w('L10', 'first'), tMa = w('L10', 'March');
    out.push({
      id: 'march', from,
      sfx: [[0.05, 'whoosh', 0.6], [tRe, 'swish', 0.5], [tFi, 'pop', 0.5], [tMa, 'sparkle', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = streetSet({ t, ...SHOP, shutter: 1 - ramp(t, 0.05, 0.6) });
        s += signAt(1);
        s += at({ x: 250, y: FY + 40 }, blossomTree(t, { bloom: 0.4 + 0.6 * ramp(t, tMa - 0.2, tMa + 0.3, ease.back), h: 640 }));
        const off = ramp(t, 0.12, 0.55, ease.out);
        const bx = SHOP.shopX - 60;
        s += at({ x: bx, y: FY + 120, s: 0.82 }, chatBot({ t, face: t > tFi ? 'happy' : 'sleepy', look: -0.6, glow: 0.7 * off, sheet: 1 - off, bounce: t > tMa ? Math.abs(Math.sin((t - tMa) * 8)) * 10 : 0 }));
        if (off > 0 && off < 1) s += at({ x: bx + 120 + off * 260, y: FY - 420 - off * 300, r: off * 40, s: 0.82 * (1 - off) }, path('M-120,-60 Q0,-100 120,-60 L140,80 Q0,40 -140,80 Z', { fill: '#e9e3d6' }));
        // first users: three people arriving from the left
        [crowd[2], crowd[5], crowd[4]].forEach((cfg, i) => {
          const t0 = tFi - 0.4 + i * 0.25, p = ramp(t, t0, t0 + 0.9, ease.out);
          if (p <= 0) return;
          const x = lerp(-150, 260 + i * 120, p);
          s += at({ x, y: FY + 140 + (i % 2) * 30, s: 0.8 }, person(cfg, { ...idle(t, i + 9), face: 0.6, lookX: 0.9, mood: 'happy', stride: p < 1 ? Math.sin(t * 12 + i) * 0.8 : 0,
            armR: p >= 1 && i === 2 ? [170, -220] : 'down', armL: 'down' }));
        });
        return zcam({ zoom, fx: 620, fy: 950 }, s);
      },
    });
  }

  // 14. billions: Dario at his desk reading the paper; behind him a money bag springs a leak and winged bills
  //     flap away out of the window on "billions".
  {
    const from = n.start('L11') - 0.08, w = W_(from);
    const tRep = w('L11', 'reported'), tCo = w('L11', 'cost'), tBi = w('L11', 'billions');
    out.push({
      id: 'billions', from,
      sfx: [[tRep, 'swish', 0.6], [tCo, 'fail', 0.4], [tBi, 'whoosh', 0.8], [tBi + 0.2, 'cash', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        let s = officeSet({ t, floorY: 1300, doorX: null, winX: 760, winY: 560, winW: 480, winH: 460, clock: false, board: true });
        // money bag on a side shelf, shrinking as bills fly away
        const leak = ramp(t, tBi - 0.15, tBi + 1.0, ease.linear);
        s += at({ x: 760, y: 1000 }, rect(-200, 0, 400, 26, { fill: '#a0764e', r: 6 }));
        s += at({ x: 760, y: 1000, s: 1.3 - 0.55 * leak }, moneyBag({ size: 1.3, label: '$' }));
        for (let i = 0; i < 9; i++) {
          const t0 = tBi - 0.15 + i * 0.12, p = (t - t0) / 1.3;
          if (p <= 0 || p >= 1) continue;
          const x = 760 + (i % 3 - 1) * 40 + p * (180 + i * 30), y = 900 - p * (520 + (i % 4) * 60);
          s += at({ x, y, r: Math.sin(t * 5 + i) * 15 }, wingedBill(t + i, { s: 0.9 }));
        }
        const read = t > tRep;
        s += at({ x: 330, y: 1420, s: 2.0 }, person(dario, { ...idle(t, 1), legs: false, face: t > tBi ? 0.55 : 0.1, lookX: t > tBi ? 0.9 : 0.2, lookY: t > tBi ? -0.6 : 0.6,
          mood: t > tBi ? 'surprised' : 'neutral', armL: [-130, -230], armR: [130, -230] }));
        s += at({ x: 330, y: 1000, r: -3 }, newspaper({ w: 480, h: 320 }));
        s += at({ x: 540, y: 1300 }, desk(1000, 400, { top: '#c9a477', front: '#a0764e' }));
        s += at({ x: 870, y: 1260, s: 0.9 }, deskLamp({ on: 1 }));
        return zcam({ zoom, fx: 520, fy: 880 }, s);
      },
    });
  }

  // 15. interview: a TV studio; Dario in an armchair talks; above him a balance with the safety shield on one pan
  //     and coins on the other settles toward the shield on "right".
  {
    const from = n.start('L12') - 0.08, w = W_(from);
    const tSu = w('L12', 'suspects'), tRi = w('L12', 'right');
    out.push({
      id: 'interview', from,
      sfx: [[0.05, 'whoosh', 0.4], [tSu, 'pop', 0.6], [tRi, 'thud', 0.5], [tRi + 0.1, 'ding', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = studioSet({ t, floorY: 1270 });
        s += at({ x: 300, y: 1390 }, armchair('#b5563e'));
        s += at({ x: 300, y: 1400, s: 1.5 }, person(dario, { ...idle(t, 1), legs: 'sit', face: 0.4, lookX: 0.8, mood: t > tRi ? 'happy' : 'neutral', talk: talk(t, 2), armR: t > tSu ? 'shrug' : 'table', armL: 'table', tilt: t > tRi ? Math.sin((t - tRi) * 8) * 4 * Math.exp(-(t - tRi) * 2) : 0 }));
        s += at({ x: 820, y: 1390 }, armchair('#2c4a78'));
        s += at({ x: 830, y: 1400, s: 1.45 }, person(host, { ...idle(t, 6), legs: 'sit', face: -0.5, lookX: -0.9, mood: 'neutral', armL: 'chin', armR: 'table' }));
        s += at({ x: 570, y: 1380 }, micStand(380));
        const bk = pop(t, tSu - 0.1, 0.35);
        if (bk > 0) {
          const tilt = keys(t, [[tSu, 0], [tSu + 0.4, 0.5], [tSu + 0.8, -0.4], [tRi, -0.2], [tRi + 0.3, 0.8]], ease.inOut);
          const coins = at({ y: -30 }, coin({ r: 28 }) + at({ x: -30, y: 10 }, coin({ r: 24 })) + at({ x: 30, y: 12 }, coin({ r: 24 })));
          s += at({ x: 560, y: 480, s: 0.85 * bk }, thoughtCloud(330, 240, { tx: -230, ty: 330, seed: 7 }) + at({ y: 170, s: 0.8 }, balance({ tilt, left: coins, right: at({ y: -40, s: 0.3 }, shield(1)) })));
        }
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  // 16. valued: the street again; a tall clay tower rises behind the little shop; "$380 BILLION" pops in the sky.
  {
    const from = n.start('L13') - 0.08, w = W_(from);
    const tVa = w('L13', 'valued'), tNum = w('L13', '$380');
    out.push({
      id: 'valued', from,
      sfx: [[w('L13', '2026'), 'tick', 0.5], [tVa - 0.2, 'rise', 0.7], [tNum, 'cash', 0.9], [tNum + 0.1, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const grow = ramp(t, w('L13', '2026') - 0.05, tNum + 0.2, ease.out);
        let s = streetSet({ t, ...SHOP, shutter: 0, towerX: -200 });
        // the rising tower behind the shop (drawn over the far buildings, under the shop: re-draw shop region)
        const th = lerp(0, 1100, grow), tx = SHOP.shopX;
        let tower = rect(tx - 190, FY - 700 - th, 380, th + 10, { fill: CLAY });
        for (let r = 0; r < Math.floor(th / 90); r++) for (let c = 0; c < 3; c++) tower += rect(tx - 160 + c * 112, FY - 690 - th + 30 + r * 90, 90, 56, { fill: '#ffe6a0', sw: 4 });
        if (th > 120) tower += rect(tx - 210, FY - 700 - th - 20, 420, 40, { fill: '#a95a3a', r: 6 });
        const [cd, cid] = clipRect(-300, -600, W + 600, FY - 760 + 600 + 2);
        s += cd + at({ clip: cid }, tower);
        s += signAt(1);
        const nk = pop(t, tNum - 0.05, 0.35);
        if (nk > 0) {
          for (let i = 0; i < 16; i++) { const p = ((t - tNum) * 0.8 + rnd(i)) % 1; s += at({ x: 120 + rnd(i * 3) * 760, y: 300 + p * 850, r: p * 300, s: nk }, coin({ r: 30 })); }
          s += at({ x: SHOP.shopX, y: FY - 700 - 1100 * grow + 40 }, rays(0, 0, 120, 320, 14, '#fff6c8', t, 0.4 * nk));
        }
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 17. public: the exchange balcony; Dario rings the big bell on "public", confetti, the ticker below runs green.
  {
    const from = n.word('L13', 'and') - 0.05, w = W_(from);
    const tPu = w('L13', 'public'), tWe = w('L13', 'went');
    out.push({
      id: 'public', from,
      sfx: [[tWe, 'whoosh', 0.4], [tPu, 'ring', 1.0], [tPu + 0.1, 'cheer', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = exchangeSet({ t, railY: 1060 });
        const ring = t > tPu ? Math.sin((t - tPu) * 14) * 18 * Math.exp(-(t - tPu) * 1.5) : 0;
        s += at({ x: 540, y: 300 }, bell({ swing: ring, r: 85 }));
        const hit = t > tPu - 0.15;
        s += at({ x: 250, y: 1130, s: 1.5 }, person(dario, { ...idle(t, 1), face: 0.5, lookX: 0.8, lookY: -0.6, mood: hit ? 'happy' : 'determined', mouth: hit ? 'grin' : undefined, armR: hit ? [205, -400] : [150, -380], armL: 'hip' }));
        s += at({ x: 820, y: 1130, s: 1.45 }, person(daniela, { ...idle(t, 4), face: -0.5, lookX: -0.6, lookY: -0.6, mood: 'happy', armL: hit ? 'cheer' : 'hip', armR: hit ? 'cheer' : 'down' }));
        s += rect(-260, 1060, W + 520, 40, { fill: '#7a4a2c' });
        if (t > tPu) s += at({ x: 540, y: 400 }, confettiBurst(t - tPu, { n: 50, seed: 5, speed: 1000 }));
        if (t > tPu) s += at({ x: 540, y: 520 }, rays(0, 0, 160, 240, 14, '#fff6c8', t, 0.5 * (1 - ramp(t, tPu, tPu + 0.5))));
        return zcam({ zoom, fx: 540, fy: 800 }, s);
      },
    });
  }

  // 18. loop: back in the 2022 office; Dario uncrosses his arms and reaches toward the button again; the last
  //     frame equals the first frame.
  {
    const from = n.start('L14') - 0.05;
    out.push({
      id: 'loop', from,
      sfx: [[0, 'whoosh', 0.5]],
      render(t, ctx) {
        const end = (Math.ceil((from + ctx.dur) * FPS - 1e-6) - 1) / FPS - from;
        const k = clamp(t / Math.max(0.01, end));
        const reach = ramp(k, 0.15, 0.85);
        const zoom = lerp(1.17, 1.06, ease.out(k));
        return zcam({ zoom, fx: 520, fy: 960 }, poster({ clock: Math.min(0, t - end), reach, cover: 1 - ramp(k, 0.1, 0.6), btnGlow: 0.1 + 0.6 * ramp(k, 0.1, 0.6), glow: 0.6 + 0.3 * k, face: k > 0.6 ? 'happy' : 'wink', dMood: k > 0.5 ? 'happy' : 'neutral' }));
      },
    });
  }
  return out;
}
