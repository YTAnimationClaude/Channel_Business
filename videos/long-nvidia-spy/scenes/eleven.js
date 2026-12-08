// Chapter "eleven" (lines eleven01-eleven13): the eleven days, from the apology (Nov 8) to the return (Nov 23).
// A small calendar in the top-right corner keeps the clock visible in most shots. Horizontal frame: W = 1920, H = 1080.
// Facts on screen follow SOURCES.md 1f: Nov 9 about -$190B (-4.3%); Nov 20 about -14%, worst week since 2008;
// Nov 22 unanimous vote; Nov 23 about +31%, about +$950B. Trump's words are his own: "convinced them".
import { W, H, C, INK, at, rect, circle, ellipse, line, path, poly, text, flat, bg, ramp, tween, ease, pop, wob, rnd, clamp, lerp, shake, zoomAt, clipRect, keys } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { lineSub, mouth, subtitle } from '../../../engine/longform.js';
import { room, mug } from '../../../engine/props/basics.js';
import { execDesk, execChair, execDoor, lightSpill, deskLamp, plant, workDesk, curtain, wallClock } from '../../../engine/props/office.js';
import { boothBack, dinerTable, dinerWindow, napkinSketch, pendantLamp, sauceBottle, napkinDispenser } from '../../../engine/props/diner.js';
import { tearCalendar } from '../../../engine/props/drama.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { coatRack, DARK } from '../props/common.js';
import { jensen, kress, director, director2, trump, extra } from '../cast.js';
import { jensenOffice, tableTop, chartLine, chartTip, chartGrid, clothFlag } from '../props/spy.js';
import { cornerCal, flatMonitor, mailScreen, briefcase, boardRoom, boardTable, ringPhone, confMic, calculator, ledgerBook, magnifier, rulesPacket, envelope, assuranceLetter, serverRack, tradingWall, bigPhoneBase, bigHandset, cord, jacketOnHanger } from '../props/eleven.js';

const fig = (cfg, x, y, s, pose) => at({ x, y, s }, person(cfg, pose));
const jensenTee = { ...jensen, outfit: { type: 'tee', color: '#2a2932', print: false } };           // jacket off
const youngJensen = { ...jensen, hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#9fb6d6' } }; // 1993
const founder2 = { skin: C.skin1, hair: 'sides', hairColor: '#6b4226', beard: true, glasses: 'round', outfit: { type: 'plaid', color: '#7a8a5a' } };
const founder3 = { skin: C.skin1, hair: 'short', hairColor: '#c9772f', moustache: true, glasses: 'rect', outfit: { type: 'shirt', color: '#e9e4d8' } };
const suit = (i, color, tie) => ({ ...extra(i), outfit: { type: 'suit', color, tie, shirt: '#fbf8f0' } });
const lawyers = [suit(5, '#2a2932', '#8a3a34'), suit(2, '#3a3942', '#34446a'), suit(7, '#4b4f58', '#76b82a')];
const board3 = suit(1, '#34446a', '#d9b25a'), board4 = suit(6, '#5b5a60', '#8a3a34'), board5 = suit(3, '#2c4a5a', '#c8423a');
const regulator = suit(4, '#5b5a60', '#2c4a78');
const money = (v) => '$' + Math.round(v).toLocaleString('en-US');

// corner calendar: shows `prev` until flipAt, then tears it away to `day`. appear: time it pops in (or -1 = already there)
function cal(t, day, prev = null, flipAt = -1, appear = -1, o = {}) {
  const s = appear >= 0 ? pop(t, appear, 0.35) : 1;
  if (s <= 0) return '';
  const showPrev = prev !== null && t < flipAt;
  const flip = prev !== null && t >= flipAt ? ramp(t, flipAt, flipAt + 0.35) : 1;
  const page = showPrev ? cornerCal(prev, o) : cornerCal(day, { ...o, prev: prev ?? '', flip: flip < 1 ? flip : 0 });
  return at({ x: 1790, y: 160, s }, page);
}

export default function (n) {
  const S = (id) => n.start(id), Wd = (id, w, k) => n.word(id, w, k);
  const T = {
    letter: S('eleven01') - 0.3, lawyers: Wd('eleven01', 'The') - 0.15, drop: S('eleven02') - 0.25, rack: S('eleven03') - 0.25,
    diner: Wd('eleven03', 'founded') - 0.2, empty: Wd('eleven03', 'has') - 0.25, dir: Wd('eleven04', 'does') - 0.1,
    kress: S('eleven05') - 0.25, rules: Wd('eleven05', 'Washington') - 0.15, books: Wd('eleven05', 'Regulators') - 0.15,
    week: S('eleven06') - 0.25, ring: S('eleven07') - 0.25, who: S('eleven08') - 0.2, all: S('eleven09') - 0.2,
    callers: S('eleven10') - 0.07, trump: Wd('eleven10', 'who') - 0.15, days: S('eleven11') - 0.25, vote: Wd('eleven11', 'the', 1) - 0.16,
    assur: S('eleven12') - 0.25, jacket: S('eleven13') - 0.25, rocket: Wd('eleven13', 'thirty') - 0.3, back: Wd('eleven13', 'The', 1) - 0.17,
  };
  const L = (abs, from) => abs - from;
  const officeDesk = () => at({ x: 960, y: 860 }, execDesk(1150, 300, { depth: 150 }));

  return [
    // ------------------------------------------------------------------ eleven01a: Nov 8, the apology to employees
    { id: 'elevenLetter', from: T.letter, sfx: [[L(Wd('eleven01', 'November'), T.letter), 'pop', 0.6], [L(Wd('eleven01', 'apologises'), T.letter), 'type', 0.6]],
      render(t, ctx) {
        const p = ramp(t, L(Wd('eleven01', 'apologises'), T.letter) - 0.3, ctx.dur - 0.1, ease.linear);
        const z = tween(t, 0, ctx.dur, 1, 1.07, ease.inOut), typing = p > 0 && p < 1;
        const kx = typing ? Math.sin(t * 22) * 8 : 0;
        return zoomAt({ zoom: z, fx: 1000, fy: 520 },
          jensenOffice(t, { night: true }) +
          at({ x: 540, y: 1110, s: 1.85 }, execChair({ top: 360 })) +
          fig(jensen, 540, 1110, 1.85, { ...idle(t, 2), legs: false, face: 0.6, lookX: 0.9, lookY: 0.2, mood: 'sad', armL: [-30 + kx, -150], armR: [150 - kx, -160] }) +
          at({ x: 960, y: 900 }, execDesk(1500, 300, { depth: 120 })) +
          at({ x: 820, y: 872 }, at({ sy: 0.45 }, rect(-170, -50, 340, 100, { fill: '#e3ded2', r: 10 }) + [0, 1, 2].map(r => line(-150, -24 + r * 26, 150, -24 + r * 26, { sw: 4, stroke: C.grey3, dash: '16 8' })).join(''))) +
          at({ x: 1260, y: 860 }, flatMonitor({ w: 700, h: 420, content: mailScreen(p, { w: 700, h: 420 }) })) +
          at({ x: 1660, y: 860, s: 0.7 }, mug({ color: '#2a2932', steam: t }))) +
          cal(t, 8, null, -1, L(Wd('eleven01', 'November'), T.letter));
      } },

    // ------------------------------------------------------------------ eleven01b: outside lawyers walk into the boardroom
    { id: 'elevenLawyers', from: T.lawyers, sfx: [[0.1, 'whoosh', 0.4], [L(Wd('eleven01', 'hires'), T.lawyers), 'thud', 0.3], [L(Wd('eleven01', 'hires'), T.lawyers) + 0.35, 'thud', 0.3]],
      render(t, ctx) {
        const open = ramp(t, 0, 0.45, ease.out), w0 = L(Wd('eleven01', 'hires'), T.lawyers) - 0.5;
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut), look = ramp(t, 0.2, 0.6);
        const walker = (i, x1) => {
          const k = ramp(t, w0 + i * 0.35, w0 + i * 0.35 + 1.1, ease.out), x = lerp(1600, x1, k), moving = k > 0 && k < 1;
          if (t < w0 + i * 0.35) return '';
          return fig(lawyers[i], x, 960, 1.18, { ...idle(t, 21 + i), face: -0.5, lookX: -0.4, mood: 'determined', stride: moving ? Math.sin(t * 9 + i) * 0.6 : 0, bob: moving ? Math.abs(Math.sin(t * 9 + i)) * -10 : 0, armL: 'down', armR: 'down', holdR: at({ y: 130, x: -4 }, briefcase({ color: ['#5c3a26', '#2a2932', '#6e3f26'][i] })) });
        };
        return zoomAt({ zoom: z, fx: 960, fy: 520 },
          boardRoom(t) +
          at({ x: 1600, y: 880 }, execDoor({ w: 380, h: 640, open, swing: 1 })) + at({ x: 1600, y: 880 }, lightSpill(380, 220, { open })) +
          at({ x: 420, y: 1010, s: 1.5 }, execChair({ top: 380 })) + at({ x: 820, y: 1010, s: 1.5 }, execChair({ top: 380 })) +
          fig(director2, 420, 1010, 1.5, { ...idle(t, 5), legs: false, face: lerp(0, 0.7, look), lookX: 0.8, mood: 'worried', armL: 'table', armR: 'table' }) +
          fig(director, 820, 1010, 1.5, { ...idle(t, 6), legs: false, face: lerp(0, 0.7, look), lookX: 0.8, mood: 'neutral', armL: 'table', armR: 'table' }) +
          at({ x: 600, y: 860 }, boardTable({ w: 1000, depth: 110 })) +
          walker(2, 1700) + walker(1, 1490) + walker(0, 1280)) +
          cal(t, 8);
      } },

    // ------------------------------------------------------------------ eleven02: Nov 9, about $190 billion gone (dark stage)
    { id: 'elevenDrop', from: T.drop, sfx: [[L(Wd('eleven02', 'day'), T.drop), 'tick', 0.7], [L(Wd('eleven02', 'gone'), T.drop), 'thud', 0.7]],
      render(t, ctx) {
        const c0 = L(Wd('eleven02', 'hundred'), T.drop), c1 = L(Wd('eleven02', 'dollars'), T.drop) + 0.2, k = ramp(t, c0, c1, ease.out);
        const vals = [0.78, 0.8, 0.77, 0.79, 0.76, 0.6, 0.5, 0.46];
        const p = ramp(t, 0.2, L(Wd('eleven02', 'gone'), T.drop), ease.inOut), [tx, ty] = chartTip(vals, { w: 900, h: 300, p });
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 540 },
          bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5) +
          text('NVIDIA MARKET VALUE', W / 2, 170, { font: 'hand', weight: 700, size: 64, fill: DARK.soft, op: ramp(t, 0.1, 0.5) }) +
          text('-' + money(Math.round(190 * k) * 1e9), W / 2, 380, { font: 'hand', weight: 700, size: 190, fill: DARK.red, op: ramp(t, 0.15, 0.5) }) +
          at({ x: 510, y: 520 }, chartGrid(900, 300, { cols: 7, rows: 3 }) + chartLine(vals, { w: 900, h: 300, p, color: p > 0.6 ? DARK.red : DARK.green, sw: 10 }) +
            (p > 0.98 ? at({ x: tx + 120, y: ty + 10, s: pop(t, L(Wd('eleven02', 'gone'), T.drop), 0.3) }, text('-4.3%', 0, 0, { font: 'hand', weight: 700, size: 80, fill: DARK.red })) : ''))) +
          cal(t, 9, 8, L(Wd('eleven02', 'day'), T.drop));
      } },

    // ------------------------------------------------------------------ eleven03a: Nov 12, the jacket stays on the rack
    { id: 'elevenRack', from: T.rack, sfx: [[0.15, 'swish', 0.5], [L(Wd('eleven03', 'twelfth'), T.rack), 'tick', 0.7]],
      render(t, ctx) {
        const turn = L(Wd('eleven03', 'announces'), T.rack), tk = ramp(t, turn - 0.2, turn + 0.3), walk = ramp(t, turn, ctx.dur + 0.4, ease.inOut);
        const sway = Math.sin(t * 5) * 9 * Math.exp(-t * 1.2);
        const x = lerp(1145, 990, walk), moving = walk > 0 && walk < 1;
        const reach = 1 - ramp(t, 0.25, 0.7);
        const z = tween(t, 0, ctx.dur, 1, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 1100, fy: 520 },
          jensenOffice(t, { night: false, plant: false }) +
          at({ x: 520, y: 1000, s: 1.4 }, execChair({ top: 360 }) + rect(-120, -200, 240, 60, { fill: '#2c2b35', r: 20 })) +
          at({ x: 520, y: 900 }, execDesk(700, 260, { depth: 90 })) + at({ x: 300, y: 820, s: 0.8 }, deskLamp({ on: 0 })) +
          at({ x: 1330, y: 900 }, coatRack({ jacket: true, sway })) +
          fig(jensenTee, x, 900, 1.15, { ...idle(t, 2), face: lerp(0.6, -0.7, tk), lookY: 0.5, mood: 'sad', stride: moving ? Math.sin(t * 6) * 0.5 : 0, bob: moving ? -Math.abs(Math.sin(t * 6)) * 6 : 0,
            armL: 'down', armR: reach > 0 ? [lerp(96, 230, reach), lerp(-132, -400, reach)] : 'down' })) +
          cal(t, 12, 9, L(Wd('eleven03', 'twelfth'), T.rack));
      } },

    // ------------------------------------------------------------------ eleven03b: memory flash, three engineers at a diner booth, 1993
    { id: 'elevenDiner', from: T.diner, punch: false, sfx: [[0, 'sparkle', 0.6]],
      render(t, ctx) {
        const flash = 1 - ramp(t, 0, 0.35), z = tween(t, 0, ctx.dur, 1.04, 1.1, ease.inOut), draw = ramp(t, 0.3, ctx.dur - 0.3, ease.linear);
        const scene =
          bg('#8a5a44') + rect(-20, 70, W + 40, 6, { fill: '#c8423a', stroke: 'none' }) +
          at({ x: 960, y: 330 }, dinerWindow(1240, 460, { t, blinds: 0.14 })) +
          at({ x: 380, y: 120 }, pendantLamp({ glow: 1, w: 130, cord: 200 })) + at({ x: 1540, y: 120 }, pendantLamp({ glow: 1, w: 130, cord: 200 })) +
          at({ x: 960, y: 860 }, boothBack(1600, 330)) +
          fig(founder2, 560, 1080, 1.4, { ...idle(t, 31), legs: false, face: 0.5, lookX: 0.6, mood: 'happy', armL: 'table', armR: [130, -180] }) +
          fig(youngJensen, 960, 1080, 1.4, { ...idle(t, 2), legs: false, face: 0, lookY: 0.7, mood: 'determined', armL: [-90, -170], armR: [110, -150] }) +
          fig(founder3, 1360, 1080, 1.4, { ...idle(t, 33), legs: false, face: -0.5, lookX: -0.6, mood: 'surprised', armL: [-130, -180], armR: 'table' }) +
          at({ x: 960, y: 880 }, dinerTable(1400, 120, { leg: 300 })) +
          at({ x: 960, y: 830 }, at({ sy: 0.42 }, napkinSketch({ w: 340, h: 240, p: draw }))) +
          at({ x: 640, y: 850, s: 0.6 }, mug({ color: '#fbf8f0', steam: t })) + at({ x: 1290, y: 850, s: 0.6 }, mug({ color: '#fbf8f0' })) +
          at({ x: 1500, y: 858 }, napkinDispenser()) + at({ x: 430, y: 858, s: 0.8 }, sauceBottle({ color: C.red }));
        return zoomAt({ zoom: z, fx: 960, fy: 560 }, scene) +
          // old-photo tint and soft white edge of a memory
          rect(0, 0, W, H, { fill: '#d9b27a', stroke: 'none', extra: 'style="mix-blend-mode:multiply"', op: 0.55 }) +
          `<rect x="-40" y="-40" width="${W + 80}" height="${H + 80}" fill="none" stroke="#fff6e0" stroke-width="160" opacity="0.7" filter="url(#soft)"/>` +
          at({ x: 1790, y: 160, s: 1 }, cornerCal('1993', { header: 'YEAR', color: '#8a6a3a' })) +
          (flash > 0 ? rect(0, 0, W, H, { fill: '#ffffff', stroke: 'none', op: flash }) : '');
      } },

    // ------------------------------------------------------------------ eleven03c: "...has resigned." The empty chair
    { id: 'elevenEmpty', from: T.empty, sfx: [[0.05, 'thud', 0.4]],
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1.02, 1.1, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 560 },
          jensenOffice(t, { night: false, plant: false }) +
          at({ x: 1440, y: 900 }, coatRack({ jacket: true, sway: 0 })) +
          at({ x: 960, y: 1090, s: 1.95 }, execChair({ top: 360 }) + rect(-120, -200, 240, 60, { fill: '#2c2b35', r: 20 })) +
          officeDesk() + at({ x: 1360, y: 800 }, deskLamp({ on: 0 })) + at({ x: 600, y: 810, s: 0.7 }, mug({ color: '#2a2932' }))) +
          cal(t, 12) + lineSub(ctx, ['eleven04'], { y: H - 70 });
      } },

    // ------------------------------------------------------------------ eleven04: the board member on the earnings call
    { id: 'elevenDirector', from: T.dir, captions: false,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.07, ease.inOut), m = mouth(ctx, 'eleven04');
        const wave = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => line(-130 + i * 28, -14 - Math.abs(Math.sin(t * 9 + i)) * 40 * (m > 0 ? 1 : 0.15), -130 + i * 28, 14 + Math.abs(Math.sin(t * 9 + i)) * 40 * (m > 0 ? 1 : 0.15), { sw: 8, stroke: '#8fd14f' })).join('');
        return zoomAt({ zoom: z, fx: 900, fy: 440 },
          boardRoom(t) +
          at({ x: 900, y: 1260, s: 2.15 }, execChair({ top: 380 })) +
          fig(director, 900, 1260, 2.15, { ...idle(t, 6), legs: false, face: 0.25, lookX: 0.3, mood: 'determined', brow: 3, talk: m, armL: 'table', armR: [120, -190] }) +
          at({ x: 960, y: 930 }, boardTable({ w: 2200, depth: 120 })) +
          at({ x: 1290, y: 920, s: 1.6 }, confMic({ on: 1 })) +
          at({ x: 470, y: 905 }, path('M-210,0 L210,0 L190,-20 L-190,-20 Z', { fill: '#c7c9cf' }) + rect(-190, -290, 380, 270, { fill: '#2a2932', r: 10 }) + rect(-170, -272, 340, 234, { fill: '#101a14', sw: 4 }) +
            text('EARNINGS CALL', 0, -220, { size: 38, font: 'print', fill: '#e3ded2', weight: 700 }) + at({ y: -130 }, wave)) +
          lineSub(ctx, ['eleven04'], { y: H - 70 }));
      } },

    // ------------------------------------------------------------------ eleven05a: the finance chief takes the big chair, with a calculator
    { id: 'elevenKress', from: T.kress, sfx: [[0.6, 'tick', 0.4], [0.9, 'tick', 0.4], [1.2, 'tick', 0.4]],
      render(t, ctx) {
        const sit = ramp(t, 0, 0.5, ease.out), tap = Math.max(0, Math.sin(t * 18)) * ramp(t, 0.5, 0.7);
        const digits = ['0', '7', '71', '713', '7132', '71324', '713248'][Math.min(6, Math.max(0, Math.floor((t - 0.5) * 3)))];
        const z = tween(t, 0, ctx.dur, 1, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 560 },
          jensenOffice(t, { night: false, plant: false }) +
          at({ x: 1440, y: 900 }, coatRack({ jacket: true, sway: 0 })) +
          at({ x: 960, y: 1090, s: 1.95 }, execChair({ top: 360 })) +
          fig(kress, 960, 1090 + (1 - sit) * 60, 1.95, { ...idle(t, 9), legs: false, face: 0.2, lookY: 0.7, lookX: 0.4, mood: 'determined', armL: [-100, -150], armR: [80 + tap * 6, -150 + tap * 10] }) +
          officeDesk() + at({ x: 1360, y: 800 }, deskLamp({ on: 0 })) +
          at({ x: 1150, y: 790 }, at({ sy: 0.6 }, calculator({ display: digits, w: 190, h: 250 })))) +
          cal(t, 12);
      } },

    // ------------------------------------------------------------------ eleven05b: new rules from Washington land on the desk
    { id: 'elevenRules', from: T.rules, sfx: [[0.3, 'thud', 0.7], [L(Wd('eleven05', 'rules'), T.rules), 'thud', 0.7]],
      render(t, ctx) {
        const d1 = ramp(t, 0.05, 0.3, ease.in), d2 = ramp(t, L(Wd('eleven05', 'rules'), T.rules) - 0.25, L(Wd('eleven05', 'rules'), T.rules), ease.in);
        const sh = shake(t, 0.3, 8, 0.3) + shake(t, L(Wd('eleven05', 'rules'), T.rules), 8, 0.3);
        const z = tween(t, 0, ctx.dur, 1.12, 1.2, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 600 },
          at({ y: sh },
            jensenOffice(t, { night: false, plant: false }) +
            at({ x: 960, y: 1090, s: 1.95 }, execChair({ top: 360 })) +
            fig(kress, 960, 1090, 1.95, { ...idle(t, 9), legs: false, face: 0, lookY: 0.9, mood: 'worried', sweat: t > 0.4 ? t * 0.8 : 0, armL: 'table', armR: 'table' }) +
            officeDesk()) +
          (d1 > 0 ? at({ x: lerp(300, 650, d1), y: lerp(-400, 700, d1), r: lerp(-40, -9, d1), s: 0.72 }, rulesPacket({})) : '') +
          (d2 > 0 ? at({ x: lerp(1800, 1300, d2), y: lerp(-400, 720, d2), r: lerp(40, 8, d2), s: 0.72 }, rulesPacket({ title: 'LICENCES', sheets: 4 })) : '')) +
          cal(t, 16, 12, 0.35);
      } },

    // ------------------------------------------------------------------ eleven05c: regulators ask about the books (magnifier over the ledger)
    { id: 'elevenBooks', from: T.books, sfx: [[0.2, 'swish', 0.5]],
      render(t, ctx) {
        const k = ramp(t, 0.1, 0.7, ease.out), mx = lerp(2200, 1180, k) + Math.sin(t * 1.7) * 90 * ramp(t, 0.7, 1.2), my = lerp(700, 470, k) + Math.cos(t * 1.3) * 40;
        const z = tween(t, 0, ctx.dur, 1, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 540 },
          tableTop(W, H, { color: '#8a5e40', seed: 12 }) +
          at({ x: 900, y: 560, r: -2 }, ledgerBook({ w: 1200, h: 640, title: 'ACCOUNTS' })) +
          at({ x: 230, y: 200 }, circle(0, 0, 80, { fill: '#fbf8f0' }) + circle(0, 0, 60, { fill: '#5c3a26', sw: 5 })) +
          at({ x: 260, y: 900, r: 20 }, rect(-140, -10, 280, 20, { fill: C.yellow, r: 8 })) +
          // the regulator's arm (an ink line from off-frame) holding the magnifier handle
          path(`M${W + 60},${H + 60} Q${mx + 520},${my + 520} ${mx + 170},${my + 170}`, { sw: 14 }) +
          at({ x: mx, y: my }, magnifier({ r: 190 }))) +
          cal(t, 17, 16, 0.25);
      } },

    // ------------------------------------------------------------------ eleven06: worst week since 2008 (dark stage)
    { id: 'elevenWeek', from: T.week, sfx: [[L(Wd('eleven06', 'worst'), T.week), 'boom', 0.5]],
      render(t, ctx) {
        const vals = [0.86, 0.83, 0.8, 0.79, 0.76, 0.46];
        const worst = L(Wd('eleven06', 'worst'), T.week);
        const p = keys(t, [[0.1, 0], [worst - 0.2, 0.8, ease.inOut], [worst + 0.4, 1, ease.in]]);
        const [tx, ty] = chartTip(vals, { w: 1100, h: 520, p });
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 540 },
          bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5) +
          text('NVIDIA SHARES, ONE WEEK', W / 2, 160, { font: 'hand', weight: 700, size: 64, fill: DARK.soft }) +
          at({ x: 410, y: 270 }, chartGrid(1100, 520, { cols: 5, rows: 4 }) + chartLine(vals, { w: 1100, h: 520, p, color: p > 0.85 ? DARK.red : DARK.green }) +
            ['MON', 'TUE', 'WED', 'THU', 'FRI'].map((d, i) => text(d, 1100 * (i + 1) / 5, 580, { font: 'hand', weight: 700, size: 46, fill: DARK.soft })).join('') +
            (p > 0.95 ? at({ x: tx - 40, y: ty + 110, s: pop(t, worst + 0.35, 0.35) }, text('-14%', 0, 0, { font: 'hand', weight: 700, size: 130, fill: DARK.red })) : ''))) +
          cal(t, 20, 17, 0.2);
      } },

    // ------------------------------------------------------------------ eleven07: "The phone is ringing." (two-shot)
    { id: 'elevenRing', from: T.ring, captions: false, sfx: [[0.05, 'ring', 0.6], [1.0, 'ring', 0.4]],
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 480 },
          boardRoom(t) +
          at({ x: 620, y: 1060, s: 1.75 }, execChair({ top: 380 })) + at({ x: 1300, y: 1060, s: 1.75 }, execChair({ top: 380 })) +
          fig(director2, 620, 1060, 1.75, { ...idle(t, 5), legs: false, face: 0.5, lookX: 0.7, mood: 'worried', sweat: t, talk: mouth(ctx, 'eleven07'), armL: 'table', armR: 'table' }) +
          fig(director, 1300, 1060, 1.75, { ...idle(t, 6), legs: false, face: -0.4, lookX: -0.4, lookY: 0.6, mood: 'neutral', armL: 'table', armR: 'table' }) +
          at({ x: 960, y: 880 }, boardTable({ w: 1800, depth: 150 })) +
          [[420, 0], [960, 1], [1500, 2]].map(([x, i]) => at({ x, y: 840, s: 0.85 }, ringPhone(t, { seed: i * 2.3 }))).join('') +
          lineSub(ctx, ['eleven07', 'eleven08', 'eleven09'], { y: H - 70 }));
      } },

    // ------------------------------------------------------------------ eleven08: "Who is it?"
    { id: 'elevenWho', from: T.who, captions: false, sfx: [[0.1, 'ring', 0.4]],
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 420 },
          boardRoom(t) +
          at({ x: 960, y: 1300, s: 2.4 }, execChair({ top: 380 })) +
          fig(director, 960, 1300, 2.4, { ...idle(t, 6), legs: false, face: -0.15, lookX: -0.5, mood: 'surprised', talk: mouth(ctx, 'eleven08'), armL: 'table', armR: 'table' }) +
          at({ x: 960, y: 1000 }, boardTable({ w: 2400, depth: 130 })) +
          at({ x: 430, y: 970, s: 1.3 }, ringPhone(t, { seed: 1 })) + at({ x: 1500, y: 970, s: 1.3 }, ringPhone(t, { seed: 4 })) +
          lineSub(ctx, ['eleven07', 'eleven08', 'eleven09'], { y: H - 60 }));
      } },

    // ------------------------------------------------------------------ eleven09: "Everyone." Every phone on the table rings
    { id: 'elevenEveryone', from: T.all, captions: false, sfx: [[0.05, 'ring', 0.7], [0.4, 'ring', 0.5]],
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1.06, 1.0, ease.out);
        let phones = '';
        for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) phones += at({ x: 420 + c * 270 + (r ? 135 : 0), y: 690 + r * 130, s: 0.62 + r * 0.12 }, ringPhone(t, { seed: r * 5 + c, color: ['#3a3942', '#c8423a', '#e3ded2', '#2c4a78', '#3a3942'][(c + r) % 5] }));
        return zoomAt({ zoom: z, fx: 960, fy: 600 },
          boardRoom(t) +
          at({ x: 170, y: 1080, s: 1.7 }, execChair({ top: 380 })) + at({ x: 1750, y: 1080, s: 1.7 }, execChair({ top: 380 })) +
          fig(director2, 170, 1080, 1.7, { ...idle(t, 5), legs: false, face: 0.6, lookX: 0.6, lookY: 0.5, mood: 'worried', sweat: t, talk: mouth(ctx, 'eleven09'), armL: 'table', armR: 'table' }) +
          fig(director, 1750, 1080, 1.7, { ...idle(t, 6), legs: false, face: -0.6, lookX: -0.6, lookY: 0.5, mood: 'surprised', armL: 'table', armR: 'table' }) +
          path(`M180,920 L360,560 L1560,560 L1740,920 Z`, { fill: '#5a311d' }) + rect(170, 920, 1580, 34, { fill: '#5a311d', r: 6 }) + rect(190, 954, 1540, 200, { fill: '#46261a' }) +
          phones +
          lineSub(ctx, ['eleven07', 'eleven08', 'eleven09'], { y: H - 60 }));
      } },

    // ------------------------------------------------------------------ eleven10a: the callers, split screen: investors, customers, the President
    { id: 'elevenCallers', from: T.callers, sfx: [[0.05, 'whoosh', 0.5], [L(Wd('eleven10', 'Customers'), T.callers), 'whoosh', 0.5], [L(Wd('eleven10', 'President'), T.callers), 'whoosh', 0.6]],
      render(t, ctx) {
        const PW = 620, a = [0.0, L(Wd('eleven10', 'Customers'), T.callers) - 0.1, L(Wd('eleven10', 'President'), T.callers) - 0.15];
        const handset = at({ r: -20 }, rect(-14, -60, 28, 120, { fill: '#3a3942', r: 12 }));
        const panel = (i, content, wall) => {
          const k = ramp(t, a[i], a[i] + 0.4, ease.out); if (k <= 0) return '';
          const x0 = 10 + i * (PW + 25), [defs, id] = clipRect(x0, 10, PW, H - 20, 10);
          return defs + at({ clip: id }, at({ x: x0, y: (1 - k) * H }, rect(0, 0, PW, H, { fill: wall, stroke: 'none' }) + content)) + rect(x0, 10, PW, H - 20, { r: 10, sw: 10 });
        };
        const p1 = at({ x: 310, y: 300, s: 0.72 }, tradingWall(t, { cols: 2, rows: 2 })) + rect(-10, 820, PW + 20, 300, { fill: '#3a3f4a', stroke: 'none' }) +
          fig(extra(2), 310, 1120, 1.5, { ...idle(t, 41), legs: false, face: 0.2, mood: 'worried', sweat: t, talk: Math.max(0, Math.sin(t * 11)) * 0.7, armL: 'table', armR: 'phone', holdR: handset }) +
          rect(-10, 860, PW + 20, 300, { fill: '#5b5a60', sw: 6 });
        const p2 = at({ x: 110, y: 830 }, serverRack(t)) + at({ x: 510, y: 830 }, serverRack(t, { seed: 3 })) + rect(-10, 830, PW + 20, 300, { fill: '#2a3340', stroke: 'none' }) + line(-10, 830, PW + 10, 830) +
          fig(extra(4), 310, 1120, 1.5, { ...idle(t, 43), legs: false, face: -0.2, mood: 'worried', talk: Math.max(0, Math.sin(t * 9 + 1)) * 0.7, armL: 'phone', armR: 'down', holdL: at({ r: 40 }, rect(-14, -60, 28, 120, { fill: '#e3ded2', r: 12 })) });
        const p3 = at({ x: 310, y: 420 }, rect(-170, -260, 340, 420, { fill: '#bfe3f2', sw: 8 }) + line(0, -260, 0, 160, { sw: 8 }) + line(-170, -50, 170, -50, { sw: 8 })) +
          at({ x: 95, y: 130 }, curtain(640, 170, { color: '#d9b25a', side: -1 })) + at({ x: 525, y: 130 }, curtain(640, 170, { color: '#d9b25a', side: 1 })) +
          at({ x: 330, y: 1140, s: 1.45 }, trump({ ...idle(t, 45), legs: false, face: 0.15, mood: 'smug', talk: Math.max(0, Math.sin(t * 10)) * 0.8, armL: 'table', armR: 'phone', holdR: at({ x: 4, y: 0, r: 10, s: 0.75 }, bigHandset({})) })) +
          at({ x: 310, y: 900 }, execDesk(700, 260, { depth: 60 })) + at({ x: 130, y: 870, s: 0.6 }, bigPhoneBase({}));
        return bg('#111015') + panel(0, p1, '#c9ccd6') + panel(1, p2, '#2f3a48') + panel(2, p3, '#efe6d0');
      } },

    // ------------------------------------------------------------------ eleven10b: the President on the big phone: "convinced them"
    { id: 'elevenTrump', from: T.trump,
      render(t, ctx) {
        const c0 = L(Wd('eleven10', 'convinced'), T.trump), z = tween(t, 0, ctx.dur, 1, 1.08, ease.inOut);
        const q = t >= c0 - 0.05 ? subtitle('“…convinced them.”', { y: H - 80, size: 78 }) : '';
        return zoomAt({ zoom: z, fx: 960, fy: 420 },
          bg('#efe6d0') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => rect(i * 230 - 40, -20, 6, 940, { fill: '#e2d6b8', stroke: 'none' })).join('') +
          at({ x: 960, y: 420 }, rect(-330, -380, 660, 640, { fill: '#bfe3f2', sw: 10 }) + line(-110, -380, -110, 260, { sw: 8 }) + line(110, -380, 110, 260, { sw: 8 }) + line(-330, -60, 330, -60, { sw: 8 }) +
            path('M-330,200 Q-200,120 -60,170 T200,140 L330,160 L330,260 L-330,260 Z', { fill: '#8fbf6a', sw: 5 })) +
          at({ x: 560, y: -10 }, curtain(980, 240, { color: '#d9b25a', side: -1 })) + at({ x: 1360, y: -10 }, curtain(980, 240, { color: '#d9b25a', side: 1 })) +
          at({ x: 250, y: 1000 }, clothFlag({ t, kind: 'us', pole: 820, w: 300, h: 190, seed: 1 })) +
          at({ x: 960, y: 1330, s: 2.3 }, trump({ ...idle(t, 45), legs: false, face: 0.1, mood: 'smug', talk: t < c0 + 0.8 ? Math.max(0, Math.sin(t * 10)) * 0.8 : 0, armL: 'table', armR: 'phone', holdR: at({ x: 52, y: 10, r: 12, s: 0.75 }, bigHandset({})) })) +
          at({ x: 960, y: 950 }, execDesk(1700, 300, { depth: 60 })) + at({ x: 1450, y: 930, s: 1.1 }, bigPhoneBase({})) +
          q);
      } },

    // ------------------------------------------------------------------ eleven11a: the days tear off, Nov 11 to Nov 22
    { id: 'elevenDays', from: T.days, sfx: dayTicks(n, T.days),
      render(t, ctx) {
        const f0 = L(Wd('eleven11', 'eleven'), T.days) - 0.3, f1 = L(Wd('eleven11', 'resignation'), T.days) + 0.3;
        const steps = 11, prog = clamp((t - f0) / (f1 - f0)) * steps, done = Math.floor(prog), frac = prog - done;
        const day = 11 + done, sky = (Math.sin(prog * Math.PI * 2 + 1.2) + 1) / 2;
        const z = tween(t, 0, ctx.dur, 1, 1.06, ease.inOut);
        return zoomAt({ zoom: z, fx: 960, fy: 520 },
          room({ wall: '#cfc6b4', floor: '#8a7a68', floorY: 900 }) +
          at({ x: 380, y: 380 }, rect(-210, -230, 420, 400, { fill: '#9aa0b4', r: 6 }) + rect(-190, -210, 380, 360, { fill: `rgb(${Math.round(lerp(40, 190, sky))},${Math.round(lerp(50, 227, sky))},${Math.round(lerp(90, 242, sky))})`, sw: 5 }) +
            circle(lerp(-120, 120, frac), lerp(-60, -150, Math.sin(frac * Math.PI)), 34, { fill: sky > 0.5 ? '#f6d37a' : '#e8edf5', sw: 4 }) + line(0, -210, 0, 150, { sw: 8, stroke: '#9aa0b4' })) +
          at({ x: 1530, y: 330 }, wallClockFast(prog)) + at({ x: 1640, y: 900 }, plant({ h: 420 })) + at({ x: 1180, y: 330 }, rect(-110, -80, 220, 160, { fill: C.woodDark, r: 6 }) + rect(-94, -64, 188, 128, { fill: '#8fb5c9', sw: 5 }) + path('M-90,40 L-30,-20 L10,20 L50,-30 L90,30', { sw: 5, stroke: '#3f7a2c' })) +
          at({ x: 960, y: 900 }, rect(-520, -40, 1040, 40, { fill: C.woodDark, r: 4 }) + rect(-480, 0, 960, 200, { fill: '#6e4a30' })) +
          at({ x: 960, y: 860, s: 1.75 }, tearCalendar({ label: String(done < steps ? day + 1 : day), sub: 'NOVEMBER' }) +
            (done < steps ? tornPage(day, ease.out(frac)) : '')));
      } },

    // ------------------------------------------------------------------ eleven11b: the same board votes to bring him back. Unanimously.
    { id: 'elevenVote', from: T.vote, sfx: [[L(Wd('eleven11', 'voted'), T.vote), 'swish', 0.4], [L(Wd('eleven11', 'Unanimously'), T.vote), 'ding', 0.7]],
      render(t, ctx) {
        const v0 = L(Wd('eleven11', 'voted'), T.vote), v1 = L(Wd('eleven11', 'Unanimously'), T.vote);
        const cast = [[board3, 330, 0], [director2, 645, 1], [director, 960, 2], [board4, 1275, 3], [board5, 1590, 4]];
        const order = [2, 0, 3, 1, 4];
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut);
        let ppl = '', chairs = '';
        for (const [cfg, x, i] of cast) {
          const up = ramp(t, v0 + order[i] * ((v1 - v0) / 5), v0 + order[i] * ((v1 - v0) / 5) + 0.25, ease.back);
          const arm = [lerp(104, 165, up), lerp(-196, -500, up)];
          chairs += at({ x, y: 1040, s: 1.4 }, execChair({ top: 380 }));
          ppl += fig(cfg, x, 1040, 1.4, { ...idle(t, 50 + i), legs: false, face: (960 - x) / 1400, mood: up > 0.5 ? 'determined' : 'neutral', armL: 'table', armR: arm });
        }
        return zoomAt({ zoom: z, fx: 960, fy: 500 },
          boardRoom(t) + chairs + ppl + at({ x: 960, y: 880 }, boardTable({ w: 1800, depth: 130 })) +
          [400, 800, 1120, 1520].map((x, i) => at({ x, y: 850, s: 0.55 }, mug({ color: ['#fbf8f0', '#2c4a78', '#fbf8f0', C.red][i] }))).join('') +
          (t > v1 ? [[960, 160], [640, 230], [1280, 230]].map(([x, y], i) => at({ x, y, s: pop(t, v1 + i * 0.08, 0.3) * 1.2 }, sparkle(34, { fill: '#fff6c8' }))).join('') : '')) +
          cal(t, 22);
      } },

    // ------------------------------------------------------------------ eleven12: the letter of assurance on the table
    { id: 'elevenAssurance', from: T.assur, sfx: [[0.15, 'swish', 0.6], [L(Wd('eleven12', 'assured'), T.assur), 'whoosh', 0.4], [L(Wd('eleven12', 'no'), T.assur), 'scribble', 0.5]],
      render(t, ctx) {
        const slide = ramp(t, 0, 0.45, ease.out), op = ramp(t, L(Wd('eleven12', 'officials'), T.assur) - 0.2, L(Wd('eleven12', 'officials'), T.assur) + 0.2);
        const out = ramp(t, L(Wd('eleven12', 'assured'), T.assur) - 0.3, L(Wd('eleven12', 'assured'), T.assur) + 0.5, ease.inOut);
        const hi = ramp(t, L(Wd('eleven12', 'no'), T.assur), L(Wd('eleven12', 'risk'), T.assur) + 0.2, ease.linear);
        const z = keys(t, [[0, 1], [L(Wd('eleven12', 'assured'), T.assur) + 0.4, 1.02], [ctx.dur, 1.22]]), fy = lerp(540, 760, ramp(t, L(Wd('eleven12', 'assured'), T.assur), ctx.dur));
        return zoomAt({ zoom: z, fx: 960, fy },
          tableTop(W, H, { color: '#6e4630', seed: 21 }) +
          at({ x: 300, y: 860 }, circle(0, 0, 80, { fill: '#fbf8f0' }) + circle(0, 0, 60, { fill: '#5c3a26', sw: 5 })) +
          at({ x: 1660, y: 200, r: 12 }, rect(-150, -100, 300, 200, { fill: '#f4f1e6', sw: 5 }) + line(-110, -50, 110, -50, { sw: 4, op: 0.4 }) + line(-110, -10, 60, -10, { sw: 4, op: 0.4 })) +
          at({ x: lerp(-700, 960, slide), y: lerp(560, 700, out), r: lerp(-30, -6, slide), op: 1 - out }, envelope({ open: op })) +
          (out > 0 ? at({ x: 960, y: lerp(620, 560, out), s: lerp(0.5, 0.95, out), r: lerp(-6, 0, out) }, assuranceLetter({ hi })) : '')) +
          cal(t, 22);
      } },

    // ------------------------------------------------------------------ eleven13a: Nov 23, the jacket comes off the rack
    { id: 'elevenJacket', from: T.jacket, sfx: [[L(Wd('eleven13', 'morning'), T.jacket), 'tick', 0.7], [L(Wd('eleven13', 'Nvidia'), T.jacket) - 0.2, 'swish', 0.6]],
      render(t, ctx) {
        const lift = ramp(t, L(Wd('eleven13', 'Nvidia'), T.jacket) - 0.5, ctx.dur, ease.inOut);
        const hook = [1390, 448], hx = lerp(hook[0], 1310, lift), hy = lerp(hook[1], 500, lift);
        const jx = 1140, js = 1.15, hand = [(hx - jx) / js, (hy - 900) / js];
        const z = tween(t, 0, ctx.dur, 1, 1.07, ease.inOut);
        return zoomAt({ zoom: z, fx: 1200, fy: 480 },
          jensenOffice(t, { night: false, plant: false, wall: '#e3cba3' }) + flat('M0,0 L700,0 L1100,1080 L0,1080 Z', '#fff2c0', 0.15) +
          at({ x: 520, y: 1000, s: 1.4 }, execChair({ top: 360 }) + rect(-120, -200, 240, 60, { fill: '#2c2b35', r: 20 })) +
          at({ x: 520, y: 900 }, execDesk(700, 260, { depth: 90 })) +
          at({ x: 1330, y: 900 }, coatRack({ jacket: false })) +
          fig(jensenTee, jx, 900, js, { ...idle(t, 2), face: 0.5, lookX: 0.5, lookY: -0.3, mood: 'determined', armL: 'down', armR: hand }) +
          at({ x: hx, y: hy }, jacketOnHanger(Math.sin(t * 4) * 4 * lift))) +
          cal(t, 23, 22, L(Wd('eleven13', 'morning'), T.jacket));
      } },

    // ------------------------------------------------------------------ eleven13b: +31%, about $950 billion in one day (dark stage)
    { id: 'elevenRocket', from: T.rocket, sfx: [[0.3, 'rise', 0.7], [L(Wd('eleven13', 'thirty'), T.rocket), 'boom', 0.5], [L(Wd('eleven13', 'nine'), T.rocket), 'cash', 0.6], [L(Wd('eleven13', 'dollars'), T.rocket) + 0.1, 'ding', 0.6]],
      render(t, ctx) {
        const vals = [0.16, 0.18, 0.15, 0.17, 0.14, 0.16, 0.13, 0.95];
        const r0 = L(Wd('eleven13', 'thirty'), T.rocket);
        const p = keys(t, [[0, 0.3], [r0 - 0.2, 0.85, ease.linear], [r0 + 0.35, 1, ease.in]]);
        const c0 = L(Wd('eleven13', 'nine'), T.rocket), c1 = L(Wd('eleven13', 'dollars'), T.rocket) + 0.2, ck = ramp(t, c0, c1, ease.out);
        const [tx, ty] = chartTip(vals, { w: 760, h: 620, p });
        const z = tween(t, 0, ctx.dur, 1, 1.05, ease.inOut), sh = shake(t, r0 + 0.3, 10, 0.4);
        return zoomAt({ zoom: z, fx: 960, fy: 540 },
          bg(DARK.bg) + flat(`M0,${H} H${W} V${H - 200} Q${W / 2},${H - 300} 0,${H - 200} Z`, DARK.glow, 0.5) +
          at({ x: 140 + sh, y: 240 }, chartGrid(760, 620, { cols: 7, rows: 5 }) + chartLine(vals, { w: 760, h: 620, p, color: DARK.green, sw: 14 }) +
            text('NVIDIA SHARES', 380, -40, { font: 'hand', weight: 700, size: 56, fill: DARK.soft }) +
            (p > 0.97 ? `<circle cx="${tx}" cy="${ty}" r="70" fill="${DARK.green}" opacity="0.35" filter="url(#glow)"/>` : '')) +
          at({ x: 1380, y: 400, s: pop(t, r0 + 0.25, 0.4) * 1 }, text('+31%', 0, 0, { font: 'hand', weight: 700, size: 260, fill: DARK.green })) +
          (t >= c0 - 0.05 ? at({ x: 1380, y: 720 }, text('+' + money(Math.round(950 * ck) * 1e9), 0, 0, { font: 'hand', weight: 700, size: 124, fill: DARK.green })) : '')) +
          cal(t, 23);
      } },

    // ------------------------------------------------------------------ eleven13c: Jensen back in the chair. Not smiling.
    { id: 'elevenBack', from: T.back,
      render(t, ctx) {
        const z = tween(t, 0, ctx.dur, 1, 1.12, ease.inOut), down = ramp(t, L(Wd('eleven13', 'ever'), T.back), L(Wd('eleven13', 'ever'), T.back) + 0.6);
        return zoomAt({ zoom: z, fx: 960, fy: 470 },
          jensenOffice(t, { night: false, plant: false, wall: '#d9c7a6' }) + flat('M0,0 L700,0 L1100,1080 L0,1080 Z', '#fff2c0', 0.12) +
          at({ x: 1450, y: 900 }, coatRack({ jacket: false })) +
          at({ x: 960, y: 1090, s: 1.95 }, execChair({ top: 360 })) +
          fig(jensen, 960, 1090, 1.95, { ...idle(t, 2), legs: false, face: 0, lookY: lerp(0, 0.6, down), mood: 'neutral', mouth: 'flat', brow: 2, armL: [-104, -150], armR: [104, -150] }) +
          officeDesk() + at({ x: 1360, y: 800 }, deskLamp({ on: 1 })) + at({ x: 600, y: 810, s: 0.7 }, mug({ color: '#2a2932', steam: t }))) +
          cal(t, 23);
      } },
  ];
}

// one tick per page torn off in elevenDays
function dayTicks(n, from) {
  const f0 = n.word('eleven11', 'eleven') - 0.3 - from, f1 = n.word('eleven11', 'resignation') + 0.3 - from;
  return Array.from({ length: 11 }, (_, i) => [f0 + (f1 - f0) * (i + 0.5) / 11, 'tick', 0.5]);
}

// wall clock whose hands spin with the days (prog = days passed). Origin = centre.
function wallClockFast(prog) {
  return wallClock(0, { r: 120, hour: (prog * 12) % 12, minute: (prog * 720) % 60 });
}

// the top page of the tear-off calendar flying away, with its own day number. Same geometry as tearCalendar (w 280, h 300).
function tornPage(day, k) {
  return at({ x: k * 320, y: -240 - k * 220, r: k * 70, op: 1 - k * k }, rect(-140, 0, 280, 230, { fill: '#fffdf6', r: 6 }) + text(String(day), 0, 150, { size: 150, font: 'marker' }));
}
