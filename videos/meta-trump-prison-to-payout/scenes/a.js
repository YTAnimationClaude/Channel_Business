// Shots for L1-L8: hook (poster: the book, the cell door drops on "prison"), dinner (three months later, the two at one
// table), ban (2021: the Facebook profile chained and locked), sue (the lawsuit, Facebook and Zuckerberg himself),
// reading (Zuckerberg reads the book in his office; the window's shadow turns to bars on "prison"), won (election
// night), arrive (Mar-a-Lago's doors open for Zuckerberg), donate (Meta's $1 million cheque into the inaugural fund).
import { W, H, C, INK, at, tween, ramp, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { room, frame, windowPane } from '../../../engine/props/basics.js';
import { cheque } from '../../../engine/props/drama.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { poster, zcam, POSTER_CAM, ovalPhoto, metaLaptop } from './shared.js';
import { goldRoom, dinnerTable, cloche, giltChair, bigPhone, fbProfile, chainsLock, tv, capitolMini, courthouse, lawsuit, metaOffice, bigBook, pageLines,
  electionStage, podium, maraExterior, capitolFront, fundBox, GOLD } from '../props/sets.js';
import { metaMark, fbBadge } from '../props/logos.js';
import { trump } from '../props/trump.js';
import { zuckerberg } from '../props/people.js';
import { crowd } from '../cast.js';

// Zuckerberg's head and shoulders for a photo (origin = photo centre).
export const zuckPhoto = (t = 0, mood = 'neutral') => at({ y: 150, s: 0.42 }, zuckerberg({ ...idle(t, 6), face: 0.1, mood, legs: false, shadow: false }));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. The caption on the right page writes itself on "wrote"; Zuckerberg's photo glows on his name;
  //    on "prison" the cell door slams down in front of him; Trump smirks.
  {
    const from = 0, w = W_(from);
    const tWr = w('L1', 'wrote'), tZu = w('L1', 'Zuckerberg'), tPr = w('L1', 'prison.');
    out.push({
      id: 'hook', from,
      sfx: [[tWr, 'scribble', 0.4], [tZu, 'pop', 0.3], [tPr - 0.32, 'whoosh', 0.5], [tPr, 'stamp', 1.0], [tPr + 0.03, 'thud', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, POSTER_CAM.zoom, 1.1, ease.inOut);
        const drop = ramp(t, tPr - 0.32, tPr, ease.linear), hit = t > tPr ? clamp((t - tPr) / 0.4) : 0;
        const s = poster({ t, drop, hit, lines: t < tWr ? 1 : 1, glow: popInOut(t, tZu, tZu + 1.0) * 0.8,
          zMood: t > tPr ? 'surprised' : 'worried', zMouth: t > tPr ? 'gasp' : undefined, tMood: 'smug', tMouth: t > tPr ? 'smirk' : undefined, sweat: t > tPr ? 1 : 0 });
        return zcam({ zoom, fx: POSTER_CAM.fx + ramp(t, tZu, ctx.dur) * 60, fy: POSTER_CAM.fy, dy: shake(t, tPr, 12, 0.4) }, s);
      },
    });
  }

  // 2. dinner: three months later, the two of them at one long table in the gilded room; on "dinner" the cloches lift.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tLa = w('L2', 'later,'), tDi = w('L2', 'dinner.');
    out.push({
      id: 'dinner', from,
      sfx: [[0.02, 'swish', 0.5], [tLa, 'tick', 0.3], [tDi, 'ding', 0.6], [tDi + 0.05, 'sparkle', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.12, ease.linear);
        let s = goldRoom({ t, wins: [540], chand: 540, frameX: null, floorY: 1250 });
        s += at({ x: 150, y: 1250, s: 0.9 }, giltChair()) + at({ x: 930, y: 1250, s: 0.9 }, giltChair());
        const lift = ramp(t, tDi - 0.05, tDi + 0.35, ease.out);
        s += at({ x: 280, y: 1250, s: 1.3 }, trump({ ...idle(t, 1), legs: false, face: 0.5, lookX: 0.8, mood: 'happy', mouth: t > tDi ? 'grin' : undefined, talk: t < tDi ? talk(t, 1) : 0, armL: 'table', armR: 'table' }));
        s += at({ x: 800, y: 1250, s: 1.3 }, zuckerberg({ ...idle(t, 2), legs: false, face: -0.5, lookX: -0.8, mood: 'happy', mouth: 'smile', armL: 'table', armR: 'table' }));
        s += at({ x: 540, y: 1150 }, dinnerTable({ w: 960, t, served: 0 }));
        for (const x of [252, 828]) s += at({ x, y: 1110 }, cloche({ lift, w: 120 }));
        if (t > tDi) for (const [x, y] of [[252, 960], [828, 960]]) s += at({ x, y, s: popInOut(t, tDi + 0.1, tDi + 0.9) }, sparkle(26));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 3. ban: 2021. Trump's Facebook page on a giant phone; the TV shows the Capitol on "Capitol riot"; on "banned" chains
  //    and a padlock slam across it and the page greys out; Trump turns angry.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tCa = w('L3', 'Capitol'), tFb = w('L3', 'Facebook'), tBa = w('L3', 'banned') + 0.1;
    out.push({
      id: 'ban', from,
      sfx: [[0.02, 'whoosh', 0.4], [tCa, 'pop', 0.35], [tFb, 'pop', 0.4], [tBa - 0.2, 'whoosh', 0.5], [tBa, 'thud', 0.9], [tBa + 0.05, 'stamp', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = room({ wall: '#cdd5df', floor: '#8a7f72', floorY: 1250 });
        s += at({ x: 860, y: 520 }, frame(220, 170, { fill: '#e9dfc9', art: at({ y: 40 }, capitolMini(120)) }));
        s += at({ x: 840, y: 1150 }, rect(-200, 0, 400, 100, { fill: '#7a5a3a', sw: 6 }));
        const tvOn = ramp(t, tCa - 0.1, tCa + 0.2);
        s += at({ x: 840, y: 1150 }, tv({ w: 360, h: 240, content: rect(0, 0, 320, 200, { fill: tvOn > 0 ? '#9ec4e2' : '#1c1b22', stroke: 'none' }) + (tvOn > 0 ? at({ x: 160, y: 190, s: tvOn }, capitolMini(220)) + rect(0, 170, 320, 30, { fill: '#c9b896', stroke: 'none' }) : '') }));
        const ban = ramp(t, tBa - 0.1, tBa + 0.15);
        const face = at({ y: 160, s: 0.55 }, trump({ ...idle(t, 1), legs: false, face: 0.1, mood: t > tBa ? 'angry' : 'happy', mouth: t > tBa ? 'frown' : 'smile', shadow: false }));
        const ph = at({ s: 1 + popInOut(t, tFb, tFb + 0.5) * 0.03 }, bigPhone({ w: 500, h: 940, content: fbProfile(456, 820, { face, banned: ban }) }));
        s += at({ x: 380, y: 760 }, ph + chainsLock({ w: 440, h: 820, p: ease.out(ramp(t, tBa - 0.15, tBa + 0.05)) }));
        s += at({ x: 840, y: 1560, s: 1.25 }, trump({ ...idle(t, 1), face: -0.45, lookX: -0.8, lookY: -0.3, mood: t > tBa ? 'angry' : 'neutral', mouth: t > tBa ? 'gasp' : undefined, armL: t > tBa ? 'up' : 'hip', armR: 'hip' }));
        return zcam({ zoom, fx: 540, fy: 900, dx: shake(t, tBa, 10, 0.35) }, s);
      },
    });
  }

  // 4. sue: the courthouse steps. Trump slams down a fat lawsuit on "sued"; the Facebook badge pops on "Facebook"; on
  //    "Zuckerberg himself" a photo of Zuckerberg drops onto it and is clipped on.
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tSu = w('L4', 'sued'), tFb = w('L4', 'Facebook,'), tZu = w('L4', 'Zuckerberg'), tHi = w('L4', 'himself.');
    out.push({
      id: 'sue', from,
      sfx: [[0.02, 'swish', 0.4], [tSu, 'thud', 0.9], [tFb, 'pop', 0.5], [tZu, 'whoosh', 0.4], [tHi, 'stamp', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.05, 1.12, ease.linear);
        let s = courthouse({ t, floorY: 1260 });
        const sl = ramp(t, tSu - 0.25, tSu, ease.in);
        const docY = lerp(-500, 820, sl);
        s += at({ x: 640, y: docY, r: lerp(-20, -3, sl) }, lawsuit({ w: 440, h: 560, badge: pop(t, tFb, 0.4), photo: zuckPhoto(t, t > tHi ? 'surprised' : 'worried'), photoP: ease.out(ramp(t, tZu, tHi)) }));
        if (t > tSu) s += at({ x: 640, y: 1110 }, path('M-260,0 l-50,30 M-240,-30 l-60,-10 M260,0 l50,30 M240,-30 l60,-10', { sw: 8, op: 1 - clamp((t - tSu) / 0.4) }));
        s += at({ x: 230, y: 1640, s: 1.35 }, trump({ ...idle(t, 1), face: 0.45, lookX: 0.8, mood: 'angry', mouth: t < tSu + 0.6 ? undefined : 'smirk', talk: t < tSu ? talk(t, 3) : 0, armR: t > tSu - 0.3 ? [230, -330] : 'up', armL: 'hip' }));
        return zcam({ zoom, fx: 560, fy: 880, dy: shake(t, tSu, 10, 0.3) }, s);
      },
    });
  }

  // 5. reading: Zuckerberg in his office at Meta, the book open in his arms. The page's caption writes itself on
  //    "accused"; on "plotting" a red ring scrawls round him in the photo; on "prison" the window's shadow becomes bars
  //    across the room and he sweats.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tBo = w('L5', 'book'), tAc = w('L5', 'accused'), tPl = w('L5', 'plotting'), tWa = w('L5', 'warned'), tPr = w('L5', 'prison.');
    out.push({
      id: 'reading', from,
      sfx: [[0.02, 'whoosh', 0.4], [tBo, 'swish', 0.5], [tAc, 'scribble', 0.4], [tPl, 'scribble', 0.6], [tPr - 0.1, 'rise', 0.4], [tPr, 'thud', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.12, ease.inOut);
        const bars = ramp(t, tPr - 0.2, tPr + 0.4, ease.out);
        let s = metaOffice({ t, floorY: 1250, signX: 220, signY: 470, winX: 770, bars });
        const open = ramp(t, tBo - 0.2, tBo + 0.3, ease.out);
        const ring = ramp(t, tPl - 0.05, tPl + 0.5);
        const ringSvg = ring > 0 ? `<path d="M40,-70 C110,-80 120,40 60,70 C0,96 -30,20 -10,-40 C4,-80 60,-90 90,-60" fill="none" stroke="${C.red}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - ring}"/>` : '';
        const pl = ovalPhoto(240, 186, t) + ringSvg;
        const pr = pageLines(270, 360, { n: 7, y0: -120, seed: 2, p: ramp(t, tAc, tWa) });
        const zs = 1.5;
        s += at({ x: 330, y: 1640, s: zs }, zuckerberg({ ...idle(t, 2), face: 0.45, lookX: 0.7, lookY: 0.3, mood: t > tPr ? 'surprised' : t > tPl ? 'worried' : 'neutral', mouth: t > tPr ? 'gasp' : t > tPl ? 'wavy' : undefined,
          armR: [200, -330], armL: 'down', sweat: t > tAc ? 1 : 0 }));
        s += at({ x: 700, y: lerp(1900, 1170, open), r: lerp(14, 4, open) }, bigBook({ w: 560, h: 380, pageL: pl, pageR: pr }));
        return zcam({ zoom, fx: lerp(560, 600, ramp(t, tPl, ctx.dur)), fy: 920 }, s);
      },
    });
  }

  // 6. won: election night. Trump at a campaign podium under the light rigs; on "won" he throws his arms up, confetti
  //    bursts and the crowd cheers.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tWo = w('L6', 'won');
    out.push({
      id: 'won', from,
      sfx: [[0.02, 'whoosh', 0.4], [tWo, 'cheer', 0.8], [tWo, 'pop', 0.5], [tWo + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.out);
        const up = t > tWo - 0.05;
        let s = electionStage({ t, floorY: 1200, flash: up ? 1 : 0 });
        s += at({ x: 540, y: 1200, s: 1.45 }, trump({ ...idle(t, 1), legs: false, face: 0, mood: 'happy', mouth: up ? 'grin' : 'smile', armL: up ? 'cheer' : 'table', armR: up ? 'cheer' : 'table', bob: up ? -Math.abs(Math.sin((t - tWo) * 8)) * 8 : 0 }));
        s += at({ x: 540, y: 1300 }, podium({ w: 300, h: 340 }));
        crowd.forEach((c, i) => { s += at({ x: 120 + i * 280, y: 1860 + (i % 2) * 30, s: 1.15 }, person(c, { ...idle(t, 20 + i), view: 'back', armL: up ? 'cheer' : 'down', armR: up && i % 2 ? 'cheer' : 'down', bob: up ? -Math.abs(Math.sin((t - tWo) * 9 + i)) * 10 : 0 })); });
        if (up) s += at({ x: 540, y: 500 }, confettiBurst(t - tWo, { n: 50, seed: 3, speed: 1300 })) + at({ x: 200, y: 400 }, confettiBurst(t - tWo - 0.08, { n: 24, seed: 7, speed: 900 })) + at({ x: 880, y: 400 }, confettiBurst(t - tWo - 0.12, { n: 24, seed: 9, speed: 900 }));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 7. arrive: Mar-a-Lago at dusk. Zuckerberg walks up the drive with his laptop; on "Mar-a-Lago" the great doors swing
  //    open and Trump stands in the light, arms wide; on "dinner" the windows glow brighter.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tZu = w('L7', 'Zuckerberg'), tMa = w('L7', 'Mar-a-Lago'), tDi = w('L7', 'dinner.');
    out.push({
      id: 'arrive', from,
      sfx: [[0.02, 'swish', 0.4], [tZu, 'tick', 0.3], [tMa, 'whoosh', 0.5], [tMa + 0.2, 'ding', 0.5], [tDi, 'sparkle', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.1, ease.inOut);
        const gate = ramp(t, tMa - 0.1, tMa + 0.6, ease.out);
        let s = maraExterior({ t, floorY: 1230, gate, glow: 1 });
        if (gate > 0.3) s += at({ x: 540, y: 1225, s: 0.72 }, trump({ ...idle(t, 1), face: 0, mood: 'happy', mouth: 'smile', armL: t > tDi - 0.3 ? 'out' : 'wave', armR: 'out', shadow: false }));
        const walk = ramp(t, 0, tMa + 0.4, ease.out), x = lerp(-80, 360, walk), y = lerp(1720, 1420, walk);
        const moving = walk < 0.98;
        s += at({ x, y, s: lerp(1.15, 0.95, walk) }, zuckerberg({ ...idle(t, 2), face: 0.6, lookX: 0.8, lookY: -0.2, mood: 'happy', mouth: 'smile', stride: moving ? Math.sin(t * 11) : 0, bob: moving ? -Math.abs(Math.sin(t * 11)) * 8 : 0,
          armL: [-110, -240], holdL: at({ x: -36, y: 72, r: -8 }, metaLaptop(200)), armR: t > tDi ? 'wave' : 'down' }));
        if (t > tDi) s += `<rect x="-300" y="0" width="1680" height="1920" fill="#ffd98a" opacity="${0.08 * ramp(t, tDi, tDi + 0.4)}"/>`;
        return zcam({ zoom, fx: lerp(500, 540, walk), fy: lerp(1000, 960, walk) }, s);
      },
    });
  }

  // 8. donate: the Capitol with the inaugural stands going up. Zuckerberg holds out a giant cheque from Meta; the amount
  //    pops on "$1 million"; on "inauguration" it folds into the red-white-and-blue fund box.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tMe = w('L8', 'Meta'), tAm = w('L8', '$1'), tIn = w('L8', 'inauguration.');
    out.push({
      id: 'donate', from,
      sfx: [[0.02, 'whoosh', 0.4], [tMe, 'pop', 0.6], [tAm, 'cash', 0.8], [tIn - 0.1, 'whoosh', 0.6], [tIn + 0.4, 'ding', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.03, 1.1, ease.linear);
        let s = capitolFront({ t, floorY: 1260 });
        s += at({ x: 820, y: 1560 }, fundBox({ w: 300, h: 380 }));
        const fly = ramp(t, tIn - 0.1, tIn + 0.45, ease.inOut);
        const cs = pop(t, tMe, 0.45) * lerp(0.82, 0.12, fly), cx = lerp(470, 820, fly), cy = lerp(700, 1170, fly);
        if (cs > 0.01) s += at({ x: cx, y: cy, s: cs, r: lerp(-4, 30, fly) }, cheque({ w: 780, h: 360, amount: t > tAm ? '$1,000,000' : '', payTo: 'INAUGURAL FUND', words: 'one million dollars', from: ' ', paper: '#e8eefa' }) +
          at({ x: -260, y: -105 }, metaMark(80)) + (t > tAm ? at({ x: 360, y: -170, s: popInOut(t, tAm, tAm + 0.8) * 0.6 }, sparkle(40)) : ''));
        if (fly >= 1) s += at({ x: 820, y: 1120, s: popInOut(t, tIn + 0.4, tIn + 1.2) }, sparkle(40));
        s += at({ x: 210, y: 1650, s: 1.3 }, zuckerberg({ ...idle(t, 2), face: 0.45, lookX: 0.8, lookY: -0.3, mood: 'happy', mouth: 'smile', armR: fly < 0.3 && t > tMe ? 'point' : 'hip', armL: 'down' }));
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  return out;
}
