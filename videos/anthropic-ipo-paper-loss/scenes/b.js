// Shots for L7-L13: amazon, soared, rules, spent, ops, priced, opened, loop.
import { W, H, C, INK, at, tween, ramp, pop, popInOut, shake, rnd, text, rect, circle, ellipse, line, path, flat, poly, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { sparkle, confettiBurst, pedestal } from '../../../engine/props/stagecraft.js';
import { bill } from '../../../engine/props/money.js';
import { poster, zcam } from './shared.js';
import { hqOffice, deskFront, logoBalloon, notePaper, notePile, amazonVan, exchangeWall, quote, paperNumber, fullVault, visor, ruleBook, billRain, RED, GREEN, LIME } from '../props/sets.js';
import { amazonBox, amazonLogo, anthropicSign, CLAY } from '../props/logos.js';
import { dario, accountant, traders, staff } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 7. amazon (a flashback, warm sepia): an Amazon van waits outside the window; an Amazon parcel slides in; on "billions"
  //    it bursts open with cash; on "notes" three notes fly up and fan out; on "turn into shares" the middle one flips into
  //    a share certificate with Anthropic's mark.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tYe = w('L7', 'Years'), tAm = w('L7', 'Amazon'), tBi = w('L7', 'billions'), tNo = w('L7', 'notes'), tTu = w('L7', 'turn'), tSh = w('L7', 'shares');
    out.push({
      id: 'amazon', from,
      sfx: [[tYe, 'whoosh', 0.5], [tAm - 0.1, 'thud', 0.5], [tBi, 'cash', 0.7], [tNo, 'swish', 0.6], [tTu, 'whoosh', 0.4], [tSh, 'sparkle', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        const vanX = lerp(470, 40, ramp(t, 0, tAm - 0.1, ease.out));
        const view = at({ x: vanX, y: 230 }, amazonVan({ w: 400, h: 220 }));
        let s = hqOffice({ t, floorY: 1250, winX: 620, winY: 520, winW: 620, winH: 460, sign: { x: 250, y: 250 }, shelfX: null, plantX: 980, view, sepia: 1 });
        // the parcel slides in from the right and stops
        const bx = lerp(1300, 640, ramp(t, tYe - 0.1, tAm - 0.1, ease.out)) + shake(t, tAm - 0.1, 6, 0.25);
        const open = ramp(t, tBi - 0.1, tBi + 0.25, ease.back);
        s += at({ x: bx, y: 1170, s: 1.0 }, amazonBox({ w: 380, h: 250, d: 90, open }));
        // cash bursting out of the box
        if (t > tBi) for (let i = 0; i < 10; i++) {
          const tt = t - tBi, a = -Math.PI / 2 + (rnd(i * 3.1) - 0.5) * 2.2, v = 900 + rnd(i * 7.3) * 500;
          const x = 640 + 70 + Math.cos(a) * v * tt, y = 1020 + Math.sin(a) * v * tt + 1400 * tt * tt;
          if (y < 1300) s += at({ x, y, r: tt * 200 * (i % 2 ? 1 : -1) }, bill({ w: 120, h: 58, flip: Math.sin(tt * 8 + i) }));
        }
        // three notes fly up and hang in a fan; the middle one flips into a share
        [-1, 0, 1].forEach((k, i) => {
          const p = ramp(t, tNo - 0.1 + i * 0.08, tNo + 0.35 + i * 0.08, ease.back);
          if (p <= 0) return;
          const x = lerp(710, 640 + k * 300, p), y = lerp(1050, 600 + Math.abs(k) * 60, p) + Math.sin(t * 3 + i) * 8;
          const flip = k === 0 ? ramp(t, tTu, tSh + 0.1, ease.inOut) : 0;
          const sx = k === 0 ? Math.abs(Math.cos(flip * Math.PI)) : 1;
          s += at({ x, y, sx: Math.max(0.03, sx) * p, sy: p, r: k * 8 }, notePaper({ w: 280, h: 180, share: flip }));
          if (k === 0 && t > tSh) for (const [dx, dy, r] of [[-170, -90, 26], [170, -70, 20], [130, 110, 16]]) s += at({ x: x + dx, y: y + dy, s: pop(t, tSh) }, sparkle(r, {}));
        });
        // Dario receiving it at the left
        const happy = t > tBi;
        s += at({ x: 170, y: 1600, s: 1.3 }, person(dario, { ...idle(t, 1), face: 0.5, lookX: 0.8, lookY: t > tNo ? -0.5 : 0.2, mood: happy ? 'happy' : 'neutral', mouth: happy ? 'grin' : undefined, armL: 'hip', armR: happy ? 'cheer' : [120, -210] }));
        s += rect(-300, -300, W + 600, H + 600, { fill: '#7a4a1c', stroke: 'none', op: 0.08 });
        return zcam({ zoom, fx: 560, fy: 860 }, s);
      },
    });
  }

  // 8. soared: a gallery. At the left Anthropic's balloon soars up a rising green line; at the right Amazon's pile of
  //    notes on its pedestal (Amazon's logo on the front) grows into a tower on "grew"; the amount pops on "$109".
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tVal = w('L8', 'value'), tSo = w('L8', 'soared'), tGr = w('L8', 'grew'), t109 = w('L8', '$109');
    out.push({
      id: 'soared', from,
      sfx: [[tVal, 'rise', 0.5], [tSo, 'whoosh', 0.6], [tGr, 'rise', 0.6], [tGr + 0.3, 'scribble', 0.3], [t109, 'ding', 0.8], [t109 + 0.1, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = rect(-300, -300, W + 600, 1560, { fill: '#2c3e57', stroke: 'none' });
        for (let x = -260; x < W + 300; x += 160) s += rect(x, -300, 8, 1560, { fill: '#26364d', stroke: 'none' });
        s += rect(-300, 1240, W + 600, 700, { fill: '#4a5a70', stroke: 'none' }) + line(-300, 1240, W + 300, 1240);
        // the rising line on the wall behind the balloon
        const up = ramp(t, tVal - 0.1, tGr, ease.inOut);
        const pts = [[40, 1150], [120, 1110], [190, 1130], [260, 1020], [330, 1040], [400, 880], [440, 700], [470, 520]];
        const k = Math.max(2, Math.round(lerp(3, pts.length, up)));
        s += `<polyline points="${pts.slice(0, k).map(p => p.join(',')).join(' ')}" fill="none" stroke="${LIME}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>`;
        const head = pts[k - 1];
        s += path(`M${head[0] - 34},${head[1] + 14} L${head[0]},${head[1] - 34} L${head[0] + 30},${head[1] + 18} Z`, { fill: LIME, sw: 0, stroke: 'none' });
        // the balloon soaring
        const by = lerp(980, 430, ramp(t, tSo - 0.2, tSo + 1.2, ease.inOut));
        s += at({ x: 260 + Math.sin(t * 2) * 12, y: by }, logoBalloon({ r: 150, string: 260, t }));
        // the pedestal with Amazon's notes
        s += at({ x: 770, y: 1300 }, pedestal({ w: 360, h: 260, color: '#e9e2d2' }) + at({ y: -130 }, amazonLogo(56)));
        const nSheets = lerp(5, 46, ramp(t, tGr - 0.1, t109, ease.inOut));
        s += at({ x: 770, y: 1040 + 0 }, notePile(nSheets, { w: 300, sheet: 12, seed: 4, wobble: ramp(t, tGr, t109), t }));
        // the amount on a tag
        const tg = pop(t, t109);
        if (tg > 0) s += at({ x: 770, y: 1040 - 46 * 12 - 120, s: tg }, rect(-170, -64, 340, 128, { fill: '#fffdf6', sw: 7, r: 18 }) + text('$109B', 0, 34, { size: 96, font: 'marker', fill: GREEN }));
        return zcam({ zoom, fx: 540, fy: 860 }, s);
      },
    });
  }

  // 9. rules: an accountant in a green visor at his desk, the rule book open. On "jump" a green arrow leaps off the tower
  //    of notes and dives into his ledger, where it turns red; on "loss" the ledger's column fills red.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tAcc = w('L9', 'Accounting'), tCo = w('L9', 'count'), tJu = w('L9', 'jump'), tLo = w('L9', 'loss');
    out.push({
      id: 'rules', from,
      sfx: [[tAcc, 'swish', 0.4], [tCo, 'tick', 0.5], [tJu, 'whoosh', 0.7], [tJu + 0.45, 'thud', 0.5], [tLo, 'scribble', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = rect(-300, -300, W + 600, 1600, { fill: '#d6dccf', stroke: 'none' });
        for (let y = 0; y < 1300; y += 90) s += line(-300, y, W + 300, y, { stroke: 'rgba(28,27,34,0.06)', sw: 4 });
        // a filing-cabinet wall and a framed certificate
        for (let i = 0; i < 3; i++) s += at({ x: 870 + 0, y: 560 + i * 170 }, rect(-120, -80, 240, 160, { fill: '#9aa3ad', r: 6 }) + rect(-40, -10, 80, 18, { fill: '#5b6470', r: 6, sw: 4 }));
        s += at({ x: 620, y: 420 }, rect(-110, -80, 220, 160, { fill: '#c9a47a', r: 6 }) + rect(-86, -58, 172, 116, { fill: '#fffdf6', sw: 4 }) + circle(40, 30, 20, { fill: '#e0b44c', sw: 4 }));
        // the accountant, waist-up
        const ac = { ...idle(t, 2), legs: false, face: t > tJu ? -0.3 : 0.1, lookX: t > tJu && t < tLo ? -0.6 : 0, lookY: t > tLo ? 0.7 : 0.2, mood: t > tLo ? 'determined' : 'neutral', mouth: talk(t), armL: [-110, -180], armR: t > tCo ? [80, -150] : [120, -170] };
        s += at({ x: 600, y: 1480, s: 2.0 }, person(accountant, ac) + visor());
        s += at({ x: 540, y: 1300 }, deskFront(980, 360, { top: '#6e8a6a', front: '#4f6a4c' }));
        s += at({ x: 200, y: 1262, r: -4 }, ruleBook({ w: 240, h: 60 }) + at({ y: -58 }, ruleBook({ w: 220, h: 54, color: '#8a3a34' })));
        // the ledger on the desk (seen at an angle) with a red column filling
        const fill = ramp(t, tLo - 0.05, tLo + 0.5);
        s += at({ x: 600, y: 1250 }, poly([[-260, 0], [260, 0], [220, -120], [-220, -120]], { fill: '#fffdf6', sw: 6 }) + line(0, 0, 0, -120, { sw: 4 }) +
          [0, 1, 2, 3].map(i => line(-230 + i * 6, -24 - i * 26, -30, -24 - i * 26, { stroke: '#bdb6a6', sw: 5 })).join('') +
          (fill > 0 ? poly([[30, -10], [30 + 200 * fill, -10], [30 + 180 * fill, -110], [26, -110]], { fill: RED, stroke: 'none', op: 0.85 }) : ''));
        // the red pen in his right hand
        s += at({ x: 600 + 80 * 2, y: 1480 - 150 * 2 }, at({ r: 30 }, rect(-8, -70, 16, 90, { fill: RED, sw: 4, r: 6 })));
        // the tower of notes at the left on a cart
        s += at({ x: 170, y: 1210 }, notePile(30, { w: 220, sheet: 12, seed: 4 }));
        // the leaping arrow
        const p = ramp(t, tJu - 0.05, tJu + 0.45, ease.inOut);
        if (p > 0 && p < 1.01) {
          const x = lerp(170, 700, p), y = lerp(820, 1170, p) - Math.sin(p * Math.PI) * 420;
          const col = p > 0.85 ? RED : GREEN, ang = Math.atan2(lerp(-420, 420, p) * Math.PI * 0.4 + 350, 530) * 180 / Math.PI;
          s += at({ x, y, r: ang - 90 + (p < 0.5 ? -40 : 40) }, path('M-36,10 L0,-40 L36,10 Z', { fill: col, sw: 6 }) + rect(-14, 8, 28, 50, { fill: col, sw: 6 }));
        }
        if (t > tJu + 0.45) s += at({ x: 700, y: 1170, s: popInOut(t, tJu + 0.45, tJu + 1.0) }, sparkle(36, { fill: '#ffd9d2' }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 10. spent: the red "-$72B" drops in on its strings, a sheet of paper; on "Not one dollar" Dario swings the vault open
  //     and it is still full of money; on "spent" he smiles.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const t72 = w('L10', '$72'), tNot = w('L10', 'Not'), tDo = w('L10', 'dollar'), tSp = w('L10', 'spent');
    out.push({
      id: 'spent', from,
      sfx: [[0.05, 'whoosh', 0.5], [t72, 'swish', 0.5], [tNot - 0.1, 'thud', 0.5], [tDo, 'ding', 0.6], [tSp, 'sparkle', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = rect(-300, -300, W + 600, 1600, { fill: '#b9c3cc', stroke: 'none' });
        for (let x = -260; x < W + 300; x += 120) s += rect(x, -300, 60, 1600, { fill: '#aeb8c2', stroke: 'none' });
        s += rect(-300, 1260, W + 600, 700, { fill: '#7d8794', stroke: 'none' }) + line(-300, 1260, W + 300, 1260);
        s += at({ x: 540, y: 230 }, anthropicSign({ w: 380, h: 86, size: 48 }));
        const door = ramp(t, tNot - 0.15, tDo + 0.1, ease.out);
        s += at({ x: 640, y: 1290, s: 0.95 }, fullVault({ w: 560, h: 640, door, glow: door, t }));
        if (t > tSp) for (const [dx, dy, r] of [[-180, -520, 30], [200, -440, 24], [120, -200, 20]]) s += at({ x: 640 + dx, y: 1290 + dy, s: pop(t, tSp) }, sparkle(r, {}));
        // the paper number drops in on its strings and sways, light as paper
        const drop = ramp(t, 0.0, t72 + 0.15, ease.outQuad || ease.out);
        s += at({ x: 600, y: lerp(-300, 420, drop) }, paperNumber('-$72B', { w: 500, h: 200, size: 136, sway: Math.sin(t * 3.1) * 5, strings: 600 }));
        // Dario at the left, pulling the door
        const glad = t > tSp - 0.1;
        s += at({ x: 160, y: 1620, s: 1.3 }, person(dario, { ...idle(t, 1), face: 0.5, lookX: 0.8, lookY: 0, mood: glad ? 'happy' : 'determined', mouth: glad ? 'grin' : undefined, armR: door < 0.5 ? [200, -300] : 'cheer', armL: glad ? 'cheer' : 'hip', lean: door < 0.5 ? -0.05 : 0 }));
        return zcam({ zoom, fx: 560, fy: 880 }, s);
      },
    });
  }

  // 11. ops: the business at work: staff at their laptops, servers blinking. On "Running" the big red paper number behind
  //     them crumples away; on "$693" a small red tag drops onto a clip on the wall: that is all the business lost.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tRun = w('L11', 'Running'), tBus = w('L11', 'business'), tJust = w('L11', 'just'), t693 = w('L11', '$693');
    out.push({
      id: 'ops', from,
      sfx: [[tRun, 'crunch', 0.5], [tBus, 'type', 0.5], [t693, 'pop', 0.7], [t693 + 0.3, 'tick', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = hqOffice({ t, floorY: 1250, winX: 820, winY: 520, winW: 420, winH: 440, sign: { x: 260, y: 300 }, shelfX: null, plantX: null });
        // the crumpling paper number at the top
        const cr = ramp(t, tRun - 0.05, tBus + 0.3, ease.in);
        if (cr < 1) s += at({ x: 540, y: 380 - cr * 120 }, paperNumber('-$80.7B', { w: 560, h: 200, size: 130, sway: Math.sin(t * 3) * 3, crumple: cr, strings: 600 }));
        // two staff at a long bench with laptops, typing
        s += rect(80, 1040, 920, 24, { fill: '#c98f5c', r: 8 }) + rect(100, 1064, 880, 200, { fill: '#a5703f' });
        [[250, staff[0], 3], [590, staff[1], 4]].forEach(([x, cfg, sd], i) => {
          s += at({ x, y: 1230, s: 1.15 }, person(cfg, { ...idle(t, sd), legs: false, face: 0, lookY: 0.6, mood: 'happy', mouth: 'smile', armL: [-60, -150 + Math.sin(t * 18 + i) * 6], armR: [60, -150 + Math.cos(t * 17 + i) * 6] }));
          s += at({ x, y: 1040 }, path('M-90,0 L-70,-110 L70,-110 L90,0 Z', { fill: '#c9ccd3', sw: 6 }) + rect(-62, -100, 124, 88, { fill: '#2f6f8f', stroke: 'none' }) + at({ y: -56 }, text('A\\', 0, 14, { size: 40, font: 'print', weight: 700, fill: '#fbf8f0' })));
        });
        // the small red tag drops onto a hook beside the window
        const tg = ramp(t, t693 - 0.05, t693 + 0.25, ease.back);
        if (tg > 0) s += at({ x: 830, y: lerp(420, 700, tg) }, paperNumber('-$693M', { w: 270, h: 96, size: 64, sway: Math.sin(t * 4) * 6, strings: 80 }));
        // Dario walks in from the right, relaxed
        const wx = lerp(1200, 880, ramp(t, 0, tJust, ease.out));
        s += at({ x: wx, y: 1620, s: 1.25 }, person(dario, { ...idle(t, 1), face: -0.5, lookX: -0.6, lookY: -0.3, mood: 'happy', mouth: 'smile', stride: t < tJust ? Math.sin(t * 12) * 0.7 : 0, armL: t > t693 ? 'point' : 'down', armR: 'hip' }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 12. priced: the exchange. As the shot starts the wall lights up; on "investors" the traders throw their arms up with cash;
  //     on "$83" the price lands on the big screen.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tNov = w('L12', 'November'), tInv = w('L12', 'investors'), t83 = w('L12', '$83');
        out.push({
      id: 'priced', from,
      sfx: [[0.1, 'ring', 0.6], [tInv, 'cash', 0.6], [t83, 'ding', 0.8], [t83 + 0.1, 'cheer', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const lit = ramp(t, 0.05, 0.5);
        const pk = pop(t, t83);
        const content = at({ x: 540, y: 630 }, pk > 0 ? quote({ price: '$83.00', col: '#e8eefc', pop: pk, arrow: 0, chart: 0 }) : quote({ price: '', arrow: 0 }));
        let s = exchangeWall({ t, floorY: 1270, content, glow: lit, flash: t > 0.1 ? Math.max(0, 1 - (t - 0.1) * 3) * 0.6 : 0 });
        if (lit < 1) s += rect(-300, -300, W + 600, H + 600, { fill: '#000', stroke: 'none', op: 0.35 * (1 - lit) });
        // traders in the foreground, backs to us, looking up at the screen
        [[170, 0, 1500, 1.25], [450, 3, 1540, 1.3], [720, 2, 1510, 1.25], [960, 4, 1560, 1.3]].forEach(([x, i, y, sc], j) => {
          const buy = t > tInv + j * 0.08;
          s += at({ x, y, s: sc }, person(traders[i], { ...idle(t, j + 2), view: 'back', legs: false, shadow: false, armL: buy ? [-110, -520 + Math.sin(t * 7 + j) * 12] : 'down', armR: buy && j % 2 ? 'cheer' : 'down',
            holdL: buy ? at({ y: -20, r: Math.sin(t * 8 + j) * 10 }, bill({ w: 120, h: 58 })) : '' }));
        });
        return zcam({ zoom, fx: 540, fy: 840 }, s);
      },
    });
  }

  // 13. opened: close on the screen. On "opened" the price races up from $83 to $111.50 and turns green, the line jumps,
  //     confetti bursts and the traders cheer.
  {
    const from = n.word('L12', 'it') - 0.1, w = W_(from);
    const tOp = w('L12', 'opened'), tPr = w('L12', '$111.50');
    out.push({
      id: 'opened', from,
      sfx: [[tOp, 'rise', 0.7], [tPr + 0.35, 'ding', 0.8], [tPr + 0.4, 'cheer', 0.7], [tPr + 0.45, 'pop', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.12, 1.2, ease.linear);
        const k = ramp(t, tOp, tPr + 0.35, ease.inOut);
        const v = lerp(83, 111.5, k);
        const done = k >= 1;
        const content = at({ x: 540, y: 630 }, quote({ price: '$' + v.toFixed(2), col: done ? LIME : '#e8eefc', pop: done ? 1 + 0.15 * Math.exp(-(t - tPr - 0.35) * 6) : 1, arrow: k > 0.05 ? 1 : 0, chart: k }));
        let s = exchangeWall({ t, floorY: 1270, content, glow: 1, flash: done ? Math.max(0, 1 - (t - tPr - 0.35) * 3) * 0.5 : 0 });
        if (done) s += confettiBurst(t - tPr - 0.35, { n: 50, seed: 4, speed: 1100 }).replace(/^/, '<g transform="translate(540 700)">') + '</g>';
        [[220, 0, 1480], [540, 3, 1500], [860, 2, 1480]].forEach(([x, i, y], j) => {
          s += at({ x, y, s: 1.2 }, person(traders[i], { ...idle(t, j + 4), view: 'back', legs: false, shadow: false, armL: done ? 'cheer' : 'down', armR: done ? 'cheer' : 'down', bob: done ? -Math.abs(Math.sin((t - tPr) * 9 + j)) * 14 : 0 }));
        });
        return zcam({ zoom, fx: 540, fy: 760 }, s);
      },
    });
  }

  // 14. loop: back to the poster. The screen's line draws itself; on "valuable" the bills fall into the sack and on
  //     "that" Dario's card pulses: the picture becomes exactly the first frame.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tSo = w('L13', 'so'), tVal = w('L13', 'valuable');
    out.push({
      id: 'loop', from,
      sfx: [[tSo, 'whoosh', 0.4], [tVal, 'cash', 0.5]],
      render(t, ctx) {
        const end = ctx.dur;
        const zoom = tween(t, 0, end, 1.0, 1.03, ease.linear);
        const s = poster({ clock: t - end, chart: Math.max(0.12, ramp(t, 0, tVal + 0.3, ease.out)), rain: t > tVal && t < end - 0.05 ? t - tVal : -1 });
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }
  return out;
}
