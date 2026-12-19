// Shots for L3-L7 of "spacex-75-billion-ipo": filing, xai, starlink, demand, price, slice, raised.
// All timing comes from the narration helper (n.start / n.word); local offsets are relative to those.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp, clipRect } from '../../../engine/core.js';
import { person, idle, talk, ARM_W } from '../../../engine/character.js';
import { bill, coin, moneyBag, goldBar, billStack, moneyMountain, MONEY } from '../../../engine/props/money.js';
import { deskLamp } from '../../../engine/props/office.js';
import { mug } from '../../../engine/props/basics.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { zcam } from '../props/camera.js';
import { spacexLogo } from '../props/logos.js';
import {
  armLine, nightOffice, prospectus, BOOK, dataHall, fanRack, FANRACK, spacexPlate, moneyDrain, swirl,
  spaceView, rimAt, starlinkSat, dishHouse, beam, exchangeHall, shareCert, shareBooth, BOOTH,
  wallStOffice, easel, priceTag, bulb, pieHall, pie, pieSlice, PIE, knife, plate, vaultHangar, vaultDoor, counterBoard,
} from '../props/mid_props.js';
import { musk, investors, banker } from '../cast.js';

// a data-hall engineer (generic extra, only in the xai shot)
const engineer = { skin: C.skin3, hair: 'curly', hairColor: '#2a1c14', outfit: { type: 'hoodie', color: '#4a5472' } };

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;
  const push = (z0, z1, dur, t) => tween(t, 0, dur, z0, z1, ease.linear);

  // 1. filing: at night in a lawyer's office the thick prospectus thumps onto the desk, the banker reading
  //    jumps; on "showed" he flips the cover open; on "loss" the red line on the open page plunges and the page
  //    flashes red, he gasps.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tLand = w('L3', 'filing'), tShow = w('L3', 'showed'), tLoss = w('L3', 'loss');
    const tO0 = tShow - 0.14, tO1 = tShow + 0.3;
    out.push({
      id: 'filing', from,
      sfx: [[Math.max(0.02, tLand - 0.2), 'whoosh', 0.4], [tLand, 'thud', 0.9], [tO0 + 0.05, 'swish', 0.6], [tLoss, 'boom', 0.45], [tLoss + 0.05, 'stamp', 0.4]],
      render(t, ctx) {
        const deskY = 820;
        let s = nightOffice({ t, deskY });
        // the banker behind the desk (clipped at the desk's far edge)
        const jolt = t > tLand ? Math.exp(-(t - tLand) * 7) : 0;
        const shocked = t > tLoss;
        const [cd, cid] = clipRect(-300, -300, W + 600, deskY + 302);
        const bx = 540, by = 1040, bs = 1.5;
        const flipping = t > tO0 - 0.12 && t < tO0 + (tO1 - tO0) * 0.62;
        const pose = {
          ...idle(t, 4), legs: false, shadow: false,
          face: 0, lookY: shocked ? 0.5 : (t > tLand ? 0.7 : 0.2), lookX: 0,
          mood: shocked ? 'surprised' : (t > tLand ? 'worried' : 'neutral'), mouth: shocked ? 'gasp' : undefined,
          wide: shocked, sweat: shocked ? (t - tLoss) * 1.5 : 0,
          tilt: -jolt * 8, bob: -jolt * 26 + (shocked ? -10 * ramp(t, tLoss, tLoss + 0.15) : 0),
          armL: shocked ? [-70, -360] : [-110, -150],
          armR: shocked ? [70, -360] : (flipping ? [110, -150] : [110, -150]),
        };
        s += cd + at({ clip: cid }, at({ x: bx, y: by, s: bs }, person(banker, pose)));
        // desk things: the green lamp, a mug, a pen
        s += at({ x: 905, y: 905, s: 1.05 }, deskLamp({ on: 1 }));
        s += at({ x: 150, y: 960, s: 0.9 }, mug({ color: '#fbf8f0', steam: t }));
        s += at({ x: 870, y: 1120, r: -24 }, rect(-90, -8, 180, 16, { fill: '#c8a24a', sw: 5, r: 8 }) + path('M90,-8 L118,0 L90,8 Z', { fill: INK, stroke: INK, sw: 3 }));
        // the prospectus: falls in, squashes, flips open
        const op = ramp(t, tO0, tO1, ease.inOut);
        const fall = t < tLand ? ease.in(clamp(t / tLand)) : 1;
        const by0 = 1030, bookY = lerp(-500, by0, fall);
        const squash = t > tLand ? 1 - 0.08 * Math.exp(-(t - tLand) * 10) * Math.cos((t - tLand) * 30) : 1;
        const spine = lerp(540 - BOOK.PW / 2, 540, op);
        const chart = ramp(t, tLoss - 0.04, tLoss + 0.34, ease.linear);
        const flash = t > tLoss ? Math.max(0, 1 - (t - tLoss) * 1.3) * (0.65 + 0.35 * Math.sin((t - tLoss) * 28)) : 0;
        // soft shadow on the desk, bigger as it lands
        s += ellipse(spine + (op > 0.5 ? 0 : BOOK.PW / 2), by0 + BOOK.PH / 2 + 30, lerp(120, BOOK.PW * (op > 0.5 ? 1.05 : 0.6), fall), 24, { fill: 'rgba(0,0,0,0.3)', stroke: 'none' });
        s += at({ x: spine, y: bookY + (1 - squash) * 120, sy: squash, sx: 2 - squash }, prospectus({ open: op, chart, flash }));
        // impact lines when it lands
        const k = popInOut(t, tLand, tLand + 0.3, 0.08);
        if (k > 0) for (const d of [-1, 1]) s += at({ x: 540 + d * 250, y: 1150, s: k }, path(`M0,0 L${d * 60},-30 M${d * 6},30 L${d * 74},34 M${d * 4},-40 L${d * 40},-86`, { sw: 7 }));
        // the banker's arm reaching over the desk to flip the cover
        if (flipping) {
          const c = Math.cos(op * Math.PI), edgeX = spine + BOOK.PW * c, edgeY = bookY - Math.sin(op * Math.PI) * 46 - 40;
          s += armLine(bx + 110 * bs, deskY + 4, edgeX, edgeY, { w: ARM_W * bs, bulge: -30 });
        }
        // red alarm tint over the frame on "loss"
        if (flash > 0) s += rect(-100, -100, W + 200, H + 200, { fill: C.red, stroke: 'none', op: 0.14 * flash });
        return zcam({ zoom: push(1.0, 1.07, ctx.dur, t), fx: 540, fy: 960, dx: shake(t, tLand, 10, 0.3) + shake(t, tLoss, 8, 0.35) }, s);
      },
    });
  }

  // 2. xai: the AI data hall. Banknotes whirl out of an engineer's SpaceX money bag into the big intake fan, like
  //    water down a drain. On "xAI" the mark on the far wall lights up; on "AI company" the fan speeds up and pulls
  //    harder; on "bought" a SpaceX plate slaps onto the rack.
  {
    const from = n.word('L3', 'biggest') - 0.25, w = W_(from);
    const tX = w('L3', 'xai'), tCo = w('L3', 'company'), tB = w('L3', 'bought');
    out.push({
      id: 'xai', from,
      sfx: [[0.02, 'whoosh', 0.55], [tX, 'sparkle', 0.6], [tX + 0.02, 'rise', 0.35], [tCo, 'whoosh', 0.5], [tB - 0.05, 'swish', 0.4], [tB, 'stamp', 0.95]],
      render(t, ctx) {
        const glow = ramp(t, tX - 0.05, tX + 0.25, ease.out) * (0.85 + 0.15 * Math.sin(t * 9));
        let s = dataHall({ t, glow });
        const hard = ramp(t, tCo - 0.1, tCo + 0.3);
        const rx = 650, ry = 1190, fx = rx, fy = ry + FANRACK.fanY;
        s += at({ x: rx, y: ry }, fanRack({ t, spin: t * lerp(500, 1100, hard) }));
        // the SpaceX plate slapped on the rack's status strip
        if (t > tB - 0.12) {
          const u = ramp(t, tB - 0.12, tB, ease.in), sc = lerp(2.3, 1, u);
          s += at({ x: rx + 2, y: ry - FANRACK.h + 76, s: sc, op: u * 1.5, r: lerp(-14, -3, u) }, spacexPlate({ w: 370, h: 108 }));
          const k = popInOut(t, tB, tB + 0.35, 0.08);
          if (k > 0) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += at({ x: rx + Math.cos(a) * 230, y: ry - FANRACK.h + 76 + Math.sin(a) * 90, s: k, r: a * 180 / Math.PI }, line(0, 0, 40, 0, { sw: 7 })); }
        }
        // swirl of air and the money drain into the fan's throat
        s += at({ x: fx, y: fy }, swirl(t, { r: lerp(300, 360, hard), op: lerp(0.25, 0.45, hard) }));
        // engineer clinging to the bag, leaning back against the pull
        const ex = 255 + 30 * hard + Math.sin(t * 20) * 3 * hard, ey = 1330, es = 1.3;
        const bagLocal = [175, -235], bagAng = 62;
        const bagX = ex + bagLocal[0] * es, bagY = ey + bagLocal[1] * es + 70 * 0.9 * 0.9;
        const mouth = [bagX + Math.sin(bagAng * Math.PI / 180) * 160 * 0.9, bagY - Math.cos(bagAng * Math.PI / 180) * 160 * 0.9];
        s += at({ x: fx, y: fy }, moneyDrain(t, { sx: mouth[0] - fx, sy: mouth[1] - fy, rate: lerp(7, 12, hard), life: 1.6, s: lerp(1.0, 1.15, hard), spread: 0.35 }));
        // a second stream from the top left (more money than one bag)
        s += at({ x: fx, y: fy }, moneyDrain(t + 0.3, { sx: -520, sy: -560, rate: lerp(3, 6, hard), life: 1.7, s: 0.95, seed: 21, spread: 0.6 }));
        const look = t > tB + 0.05;
        s += at({ x: ex, y: ey, s: es }, person(engineer, {
          ...idle(t, 7), face: look ? 0.45 : 0.55, lookX: 0.8, lookY: look ? -0.6 : -0.1, lean: -9 - 6 * hard + Math.sin(t * 14) * 1.5 * hard,
          mood: look ? 'surprised' : 'worried', mouth: hard > 0.5 && !look ? 'gasp' : undefined, sweat: t * 1.2, stride: 0.7,
          armL: [150, -250], armR: [195, -215],
          holdR: at({ x: -20, y: 70, r: bagAng, s: 0.9 }, moneyBag({ size: 0.9, label: '' }) + at({ y: -56, s: 0.9 }, spacexLogo(20))),
        }));
        return zcam({ zoom: push(1.0, 1.07, ctx.dur, t), fx: 600, fy: 860, dx: shake(t, tB, 14, 0.35) }, s);
      },
    });
  }

  // 3. starlink: space above the Earth. On "Starlink" a train of flat satellites glides in; on "satellite internet"
  //    beams reach down to houses on the Earth's rim and their windows and dishes light up; on "profit" green notes
  //    and coins float up the beams to the satellites.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tS = w('L4', 'starlink'), tSat = w('L4', 'satellite'), tP = w('L4', 'profit');
    const angs = [-0.24, -0.12, 0, 0.12, 0.24];
    out.push({
      id: 'starlink', from,
      sfx: [[Math.max(0.02, tS - 0.25), 'whoosh', 0.6], [tSat, 'rise', 0.45], [tSat + 0.35, 'ding', 0.45], [tP, 'cash', 0.85], [tP + 0.1, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = spaceView({ t });
        const slide = ease.out(ramp(t, 0, tS + 0.25, ease.linear));
        const drift = (t - tS) * 22;
        const sats = angs.map((a, i) => [lerp(-700, 0, slide) + drift + 135 + i * 205, 400 + i * 62 + Math.sin(t * 1.5 + i) * 5]);
        const houses = angs.map(a => rimAt(a));
        // beams first (under the satellites)
        sats.forEach(([x, y], i) => {
          const [hx, hy] = houses[i];
          const p = ramp(t, tSat + i * 0.06, tSat + 0.35 + i * 0.06, ease.out);
          s += beam(x, y + 22, hx + 20, hy - 120, p, { op: 0.28 + 0.06 * Math.sin(t * 8 + i) });
        });
        // houses on the rim
        houses.forEach(([hx, hy], i) => {
          const lit = ramp(t, tSat + 0.3 + i * 0.06, tSat + 0.45 + i * 0.06);
          s += at({ x: hx, y: hy + 6, r: angs[i] * 57.3 }, dishHouse({ lit, w: 112, roof: [C.red, C.teal, '#e8893a', C.blue, C.purple][i], wall: ['#e9dfc8', '#f1ece0', '#e3d6b8', '#efe6d0', '#e9dfc8'][i] }));
        });
        // a Starlink user next to the middle house: waves at the sky, cheers on "profit"
        const [ux, uy] = rimAt(0.062);
        const cheer = t > tP;
        s += at({ x: ux, y: uy + 4, s: 0.42, r: 3.5 }, person(investors[2], { ...idle(t, 3), face: -0.3, lookY: -0.8, mood: cheer ? 'happy' : (t > tSat + 0.4 ? 'happy' : 'neutral'), mouth: cheer ? 'grin' : undefined,
          armL: cheer ? 'cheer' : (t > tSat + 0.4 ? [-150, -410 + Math.sin(t * 12) * 30] : 'down'), armR: cheer ? 'cheer' : 'hip', bob: cheer ? -Math.abs(Math.sin(t * 10)) * 20 : 0 }));
        // satellites
        sats.forEach(([x, y], i) => { s += at({ x, y, s: 0.62, r: -8 + Math.sin(t * 1.2 + i) * 2 }, starlinkSat({ glow: cheer ? 0.6 + 0.4 * Math.sin(t * 10 + i) : 0, dir: -1 })); });
        // profit: green money floating up each beam
        if (t > tP) sats.forEach(([x, y], i) => {
          const [hx, hy] = houses[i];
          for (let j = 0; j < 3; j++) {
            const u = ease.out(clamp((t - tP - j * 0.12 - i * 0.03) / 0.7));
            if (u <= 0) continue;
            const px = lerp(hx + 20, x, u) + Math.sin(t * 9 + j + i) * 10, py = lerp(hy - 140, y + 40, u);
            const sc = pop(t, tP + j * 0.12 + i * 0.03, 0.25) * (1 - 0.3 * u);
            s += j === 1 ? at({ x: px, y: py, s: sc * 1.0 }, coin({ r: 34, spin: Math.cos(t * 8 + i) })) : at({ x: px, y: py, s: sc * 0.75, r: Math.sin(t * 6 + j) * 20 }, bill({ flip: Math.cos(t * 7 + i + j) }));
          }
        });
        return zcam({ zoom: push(1.0, 1.06, ctx.dur, t), fx: 540, fy: 760 }, s);
      },
    });
  }

  // 4. demand: the share booth at the exchange holds one small neat stack of SpaceX certificates; a crowd of
  //    investors waves cash at it. On "four times" the crowd swells to four times its size and a marker "4x" pops;
  //    on "were" the little stack wobbles and the clerk sweats.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const t4 = w('L5', 'four'), tWere = w('L5', 'were');
    // crowd rows: [y, scale, xs]; `early` people are there from the start, the rest pop in on "four times"
    const rows = [
      { y: 905, s: 0.5, xs: [500, 590, 680, 770, 860, 950, 1040], early: [] },
      { y: 975, s: 0.58, xs: [460, 560, 660, 760, 860, 960, 1060], early: [] },
      { y: 1075, s: 0.7, xs: [520, 640, 760, 880, 1000], early: [2, 3] },
      { y: 1215, s: 0.84, xs: [570, 720, 870, 1020], early: [0, 1, 2] },
    ];
    out.push({
      id: 'demand', from,
      sfx: [[0.05, 'cheer', 0.35], [t4, 'pop', 0.5], [t4 + 0.12, 'pop', 0.5], [t4 + 0.24, 'pop', 0.5], [t4 + 0.05, 'cheer', 0.7], [t4 + 0.1, 'stamp', 0.5], [tWere, 'swish', 0.5], [tWere + 0.1, 'tick', 0.5]],
      render(t, ctx) {
        let s = exchangeHall({ t, floorY: 1150 });
        // the booth with the clerk behind the glass
        const worried = t > t4;
        const clerk = at({ x: 0, y: -300, s: 0.82 }, person(banker, { ...idle(t, 9), legs: false, shadow: false, face: 0.4, lookX: 0.8, lookY: worried ? 0 : 0.2,
          mood: worried ? 'worried' : 'neutral', mouth: t > tWere ? 'wavy' : undefined, sweat: t > tWere ? (t - tWere) * 2 : (worried ? 0.2 : 0), armL: 'table', armR: 'table' }));
        const bx = 245, bfy = 1190, bsc = 0.9;
        s += at({ x: bx, y: bfy, s: bsc }, shareBooth({ inside: clerk }));
        // the one little stack of certificates on the counter (wobbles on "were")
        const cy = bfy + BOOTH.counterY * bsc;
        const wobA = t > tWere ? Math.sin((t - tWere) * 26) * 12 * Math.exp(-(t - tWere) * 3.5) : 0;
        let stack = '';
        for (let i = 0; i < 5; i++) stack += at({ x: (i % 2 ? 3 : -3), y: -8 - i * 9 }, at({ sy: 0.32 }, shareCert({ w: 150, h: 104, logo: false, sw: 5 })));
        stack += at({ x: 0, y: -50, sy: 0.36 }, shareCert({ w: 150, h: 104, logo: true, sw: 5 }));
        s += at({ x: bx + 85, y: cy, r: wobA }, at({ x: 0, y: 0 }, stack));
        // the crowd: back rows first; each holds cash up, faces the booth
        rows.forEach((row, ri) => {
          row.xs.forEach((x0, i) => {
            const early = row.early.includes(i);
            const delay = early ? -1 : t4 + ((i * 7 + ri * 3) % 9) * 0.035;
            const k = early ? 1 : pop(t, delay, 0.3);
            if (k <= 0) return;
            const id = (ri * 3 + i * 2 + 1) % investors.length;
            const c = t + i * 0.7 + ri;
            const push_ = t > t4 ? Math.sin(t * 5 + i + ri) * 6 : 0;
            const hold = (i + ri) % 3 === 0 ? at({ y: 40, s: 0.55 }, moneyBag({ size: 1 })) : at({ y: -4 }, at({ r: -12, x: -14 }, bill({ w: 120, h: 60 })) + at({ r: 10, x: 12 }, bill({ w: 120, h: 60 })));
            s += at({ x: x0 + push_, y: row.y + (1 - k) * 60, s: row.s * k }, person(investors[id], {
              ...idle(c, i + ri), face: -0.55, lookX: -0.8, lookY: -0.2, mood: (i + ri) % 2 ? 'happy' : 'determined', mouth: (i + ri) % 3 === 1 ? 'o' : ((i + ri) % 2 ? 'grin' : undefined),
              talk: (i + ri) % 3 === 2 ? talk(c, i) : 0, bob: -Math.abs(Math.sin(c * 6 + i)) * 10,
              armL: [-165 + Math.sin(c * 5) * 14, -500 + Math.sin(c * 7 + i) * 26], armR: (i + ri) % 2 ? 'hip' : [120, -380 + Math.sin(c * 6) * 20], holdL: hold,
            }));
          });
        });
        // "4x" in marker, once
        const k4 = pop(t, t4 + 0.08, 0.35);
        if (k4 > 0) s += at({ x: 720, y: 600, s: k4, r: -8 + Math.sin(t * 5) * 2 }, text('4x', 0, 70, { size: 230, font: 'marker', fill: C.yellow, outline: INK, ow: 22 }));
        return zcam({ zoom: push(1.0, 1.06, ctx.dur, t), fx: 520, fy: 860, dx: shake(t, t4 + 0.1, 8, 0.3) }, s);
      },
    });
  }

  // 5. price: a Wall Street office. The banker studies a big SpaceX share certificate on an easel; a light bulb on
  //    "June"; he winds up on "shares" and on "priced" flings a price tag that lassoes the certificate's corner and
  //    swings, spinning, until it shows "$135" on the word.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tJ = w('L6', 'june'), tSh = w('L6', 'shares'), tPr = w('L6', 'priced'), t135 = w('L6', '135');
    const tCatch = tPr + 0.24;
    out.push({
      id: 'price', from,
      sfx: [[tJ, 'pop', 0.55], [tJ + 0.05, 'ding', 0.35], [tSh + 0.05, 'swish', 0.45], [tPr, 'whoosh', 0.65], [tCatch, 'thud', 0.4], [t135, 'cash', 0.95], [t135 + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        let s = wallStOffice({ t, floorY: 1230 });
        // easel + certificate
        const cx = 650, cy = 560, cw = 420, ch = 290;
        s += at({ x: cx, y: 1235 }, easel({ shelf: 1235 - (cy + ch / 2), h: 900 }));
        s += at({ x: cx, y: cy, r: 1.5 }, shareCert({ w: cw, h: ch }));
        const pin = [cx + cw / 2 - 22, cy - ch / 2 + 22];
        s += circle(pin[0], pin[1], 10, { fill: C.red, sw: 4 });
        // the banker
        const bx = 255, by = 1290, bs = 1.5;
        const wind = ramp(t, tSh - 0.05, tPr - 0.05), thrown = t > tPr;
        const hand = thrown ? [lerp(190, 110, ramp(t, tPr + 0.3, tPr + 0.7)), lerp(-400, -160, ramp(t, tPr + 0.3, tPr + 0.7))] : [lerp(150, 70, wind), lerp(-330, -450, wind)];
        const done = t > t135;
        s += at({ x: bx, y: by, s: bs }, person(banker, {
          ...idle(t, 5), face: thrown ? 0.5 : 0.35, lookX: thrown ? 0.9 : 0.6, lookY: thrown ? -0.5 : -0.3,
          mood: done ? 'smug' : (t > tJ ? 'determined' : 'neutral'), mouth: done ? 'smirk' : undefined,
          armL: t < tSh ? 'chin' : (done ? 'hip' : 'down'), armR: done ? 'hip' : hand, lean: thrown ? lerp(6, 0, ramp(t, tPr + 0.2, tPr + 0.7)) : -wind * 6,
        }));
        // the idea bulb on "June"
        const kb = popInOut(t, tJ, tSh + 0.1, 0.25);
        if (kb > 0) s += at({ x: bx + 40, y: by - 372 * bs - 230 + Math.sin(t * 6) * 6, s: kb }, bulb({ on: 1, r: 46 }));
        // the price tag: in his hand, then flying, then caught by the pin and swinging
        if (!thrown || t < tPr) {
          const hx = bx + hand[0] * bs, hy = by + hand[1] * bs;
          s += at({ x: hx, y: hy, r: -30 - wind * 20 }, priceTag({ face: 'back', dir: 1, w: 210, h: 104 }));
        } else {
          const hold0 = [bx + 190 * bs, by - 400 * bs];
          const hang = [pin[0] - 10, pin[1] + 175];
          if (t < tCatch) {
            const u = ramp(t, tPr, tCatch, ease.inOut);
            const x = lerp(hold0[0], hang[0], u), y = lerp(hold0[1], hang[1], u) - Math.sin(u * Math.PI) * 220;
            s += line(x, y, lerp(x, pin[0], 0.7), lerp(y, pin[1], 0.7) - 30, { sw: 4 });
            s += at({ x, y, r: -u * 340 }, priceTag({ face: 'back', dir: -1, w: 250, h: 124 }));
          } else {
            const dt = t - tCatch;
            const swing = 26 * Math.exp(-dt * 2.6) * Math.cos(dt * 9);
            const L = 175, a = swing * Math.PI / 180;
            const hx = pin[0] + Math.sin(a) * L, hy = pin[1] + Math.cos(a) * L;
            s += line(pin[0], pin[1], hx, hy, { sw: 4 });
            const spin = Math.max(0, t135 - t) * 15;
            const c = Math.cos(spin);
            s += at({ x: hx, y: hy, r: -18 + swing * 0.6 }, priceTag({ face: c > 0 ? 'front' : 'back', sx: c, dir: -1, w: 250, h: 124 }));
            const ks = popInOut(t, t135, t135 + 0.7, 0.2);
            if (ks > 0) s += at({ x: hx - 265, y: hy + 40, s: ks, r: t * 90 }, sparkle(34)) + at({ x: hx + 30, y: hy - 40, s: ks * 0.7, r: -t * 90 }, sparkle(30));
          }
        }
        return zcam({ zoom: push(1.0, 1.06, ctx.dur, t), fx: 560, fy: 760, dx: shake(t, tCatch, 6, 0.25) }, s);
      },
    });
  }

  // 6. slice: Musk hugs a giant SpaceX pie on a table. On "five percent" he chops a razor-thin slice (two knife
  //    cuts); it lifts out and slides onto the plate of the investor waiting on the right by "sold". The rest stays
  //    with Musk, who smirks.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const t5 = w('L7', 'five'), tSold = w('L7', 'sold');
    const a0 = -5, a1 = 11;     // 16 degrees = 4.4 % of the pie, pointing at the investor
    out.push({
      id: 'slice', from,
      sfx: [[Math.max(0.02, t5 - 0.15), 'swish', 0.4], [t5, 'thud', 0.6], [t5 + 0.3, 'thud', 0.6], [t5 + 0.6, 'swish', 0.4], [tSold, 'pop', 0.6], [tSold + 0.05, 'ding', 0.4]],
      render(t, ctx) {
        const tableY = 960;
        let s = pieHall({ t, tableY });
        const px = 400, py = 1010;
        const ePt = (a, k = 1) => [px + Math.cos(a * Math.PI / 180) * PIE.rx * k, py + Math.sin(a * Math.PI / 180) * PIE.ry * k];
        // Musk behind the table (his arms are drawn over the pie below)
        const mx = 370, my = 1185, ms = 1.5;
        const cutting = t > t5 - 0.3 && t < t5 + 0.65;
        s += at({ x: mx, y: my, s: ms }, person(musk, { ...idle(t, 1), face: 0.25, lookX: t > t5 + 0.6 ? 0.9 : 0.3, lookY: cutting ? 0.4 : 0,
          mood: 'smug', mouth: t > tSold ? 'grin' : 'smirk', armL: [-66, -252], armR: [66, -252] }));
        // investor waiting with a plate on the right
        const ix = 790, iy = 1075, is_ = 1.22;
        const got = t > tSold;
        const plateLocal = [-175, -222];
        const ppx = ix + plateLocal[0] * is_, ppy = iy + plateLocal[1] * is_ - 4;
        s += at({ x: ix, y: iy, s: is_ }, person(investors[0], { ...idle(t, 2), face: -0.45, lookX: -0.7, lookY: 0.3, mood: 'happy', mouth: got ? 'grin' : 'o',
          armL: plateLocal, armR: [-140, -205], bob: got ? -Math.abs(Math.sin((t - tSold) * 12)) * 12 : 0 }));
        // the table top is part of the set; the pie on its stand
        const cut = t > t5 + 0.55;
        const marks = ramp(t, t5, t5 + 0.35, ease.out);
        s += at({ x: px, y: py }, pie({ a0, a1, gap: cut ? 1 : 0, marks }));
        // the plate in the investor's arms (drawn over the pie side so it reads)
        s += at({ x: ppx, y: ppy }, plate({ r: 92 }));
        // the slice: lifts out, slides over to the plate and shrinks onto it
        if (cut) {
          const u = ramp(t, t5 + 0.6, tSold, ease.inOut);
          const [mx0, my0] = [px, py];
          const tx = lerp(mx0, ppx - 70, u), ty = lerp(my0, ppy - 30, u) - Math.sin(u * Math.PI) * 120 - ramp(t, t5 + 0.55, t5 + 0.7) * 40 * (1 - u);
          const sc = lerp(1, 0.5, u);
          s += at({ x: tx, y: ty, s: sc, r: u * -10 }, pieSlice({ a0, a1 }));
          if (got) { const ks = popInOut(t, tSold, tSold + 0.5, 0.15); if (ks > 0) s += at({ x: ppx + 40, y: ppy - 70, s: ks, r: t * 120 }, sparkle(26)); }
        }
        // Musk's arms around the pie; the right one holds the knife while cutting
        const sh = [mx - 72 * ms, my - 258 * ms], shR = [mx + 72 * ms, my - 258 * ms];
        const rimL = ePt(190, 1.0), rimR = ePt(-24, 1.0);
        s += armLine(sh[0], sh[1], rimL[0] + 6, rimL[1] - 4, { w: ARM_W * ms, bulge: 35 });
        if (cutting) {
          // chop positions: down on a0, up, down on a1
          const c1 = ePt(a0, 0.62), c2 = ePt(a1, 0.62);
          const up = (x, y) => [x + 20, y - 170];
          const tip = keys(t, [[t5 - 0.3, 0], [t5 - 0.02, 1], [t5 + 0.04, 2], [t5 + 0.22, 3], [t5 + 0.3, 4], [t5 + 0.5, 5]], ease.inOut);
          const seq = [up(...c1), up(...c1), c1, up(...c2), c2, up(...c2)];
          const i0 = Math.floor(clamp(tip, 0, 4.999)), f = tip - i0;
          const kx = lerp(seq[i0][0], seq[Math.min(5, i0 + 1)][0], f), ky = lerp(seq[i0][1], seq[Math.min(5, i0 + 1)][1], f);
          const kin = ramp(t, t5 - 0.3, t5 - 0.15), kout = 1 - ramp(t, t5 + 0.5, t5 + 0.65);
          s += at({ x: kx, y: ky, s: kin * kout, r: 6 }, knife({ len: 360 }));
          s += armLine(shR[0], shR[1], kx - 4, ky - 360 - 90, { w: ARM_W * ms, bulge: -40 });
        } else {
          s += armLine(shR[0], shR[1], rimR[0] - 6, rimR[1] - 4, { w: ARM_W * ms, bulge: -35 });
        }
        return zcam({ zoom: push(1.0, 1.07, ctx.dur, t), fx: 540, fy: 880, dx: shake(t, t5, 6, 0.2) + shake(t, t5 + 0.3, 6, 0.2) }, s);
      },
    });
  }

  // 7. raised: SpaceX's vault hangar. Money pours from above onto a growing pile; the board over it counts from
  //    $0 up to "$75 BILLION", landing on "billion" with confetti; Musk cheers under the rain of cash.
  {
    const from = n.word('L7', 'that') - 0.15, w = W_(from);
    const t75 = w('L7', '75'), tBil = w('L7', 'billion');
    const ticks = [];
    for (let k = 0.2; k < tBil - 0.05; k += 0.14) ticks.push([k, 'tick', 0.3]);
    out.push({
      id: 'raised', from,
      sfx: [[0.03, 'cash', 0.55], ...ticks, [t75, 'cash', 0.6], [tBil, 'ding', 0.85], [tBil + 0.03, 'cheer', 0.7], [tBil + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        const landed = t > tBil;
        let s = vaultHangar({ t, floorY: 1180, light: landed ? 1 : 0.3 });
        s += at({ x: 70, y: 820 }, vaultDoor({ r: 360 }));
        // the pile grows
        const ph = lerp(140, 400, ramp(t, 0, ctx.dur, ease.out));
        s += at({ x: 400, y: 1215 }, moneyMountain({ w: 820, h: ph, xmin: -420, xmax: 460, t, rowStep: 46, seed: 4 }));
        // falling money: notes, bags, gold bars, coins pour from the top onto the pile
        const ground = 1215 - ph * 0.75;
        for (let k = 0; k < 70; k++) {
          const born = (k / 70) * (ctx.dur + 1.2) - 1.2, age = t - born;
          const x = 120 + rnd(k * 3.7) * 600, y = -150 + age * 700 + age * age * 500;
          if (age < 0 || y > ground + 40) continue;
          const type = k % 6, r = (rnd(k) - 0.5) * 80 + age * 200 * (rnd(k * 2) - 0.5);
          s += type === 1 ? at({ x, y, s: 0.6, r: r * 0.3 }, moneyBag({ size: 1 })) : type === 3 ? at({ x, y, s: 0.85, r: r * 0.4 }, goldBar({})) : (type === 4 || type === 5) ? at({ x, y, s: 1.0 }, coin({ spin: Math.cos(age * 9 + k) })) : at({ x, y, s: 0.9, r }, bill({ flip: Math.cos(age * 8 + k) }));
        }
        // Musk cheering on the right
        const mx = 730, my = 1330, ms = 1.3;
        s += at({ x: mx, y: my, s: ms }, person(musk, { ...idle(t, 2), face: -0.3, lookX: -0.3, lookY: landed ? -0.6 : -0.9, mood: 'happy', mouth: landed ? 'grin' : 'o',
          armL: landed ? 'cheer' : [-150, -400 + Math.sin(t * 8) * 20], armR: landed ? 'cheer' : [150, -380 + Math.sin(t * 8 + 1) * 20], bob: landed ? -Math.abs(Math.sin((t - tBil) * 10)) * 16 : 0 }));
        // confetti behind the board, sparkles around it, then the counter board
        const v = Math.floor(75 * Math.pow(ramp(t, 0.15, tBil, ease.linear), 0.75) + (landed ? 0.5 : 0));
        const fl = landed ? Math.max(0, 1 - (t - tBil) * 2) : 0;
        const kb = landed ? 1 + 0.08 * Math.exp(-(t - tBil) * 6) * Math.cos((t - tBil) * 30) : 1;
        if (landed) s += at({ x: 300, y: 480 }, confettiBurst(t - tBil, { n: 30, speed: 1200, spread: 1.0, up: -Math.PI * 0.62, seed: 5 })) + at({ x: 700, y: 480 }, confettiBurst(t - tBil, { n: 30, speed: 1200, spread: 1.0, up: -Math.PI * 0.38, seed: 9 }));
        s += at({ x: 500, y: 430, s: kb, r: wob(t, 0.6, 3) * 1.2 }, counterBoard({ value: landed ? 75 : Math.min(74, v), flash: fl, w: 800 }));
        if (landed) for (const [dx, dy, r] of [[-400, -90, 40], [400, -100, 36], [-360, 120, 28], [380, 110, 30]]) s += at({ x: 500 + dx, y: 430 + dy, s: popInOut(t, tBil, tBil + 0.9, 0.2), r: t * 100 }, sparkle(r));
        return zcam({ zoom: push(1.0, 1.06, ctx.dur, t), fx: 540, fy: 820, dx: shake(t, tBil, 10, 0.3) }, s);
      },
    });
  }

  return out;
}
