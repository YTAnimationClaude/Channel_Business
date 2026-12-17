// Shots for L7-L12: guarantee (Larry Ellison's $40.4 billion), sued (the door slams, the gavel falls), superior ($31),
// walk (Netflix walks away: "a nice to have"), fee (the $2.8 billion cheque).
import { W, H, C, INK, at, rect, circle, ellipse, line, path, flat, text, tween, ramp, keys, pop, shake, ease, clamp, lerp, rnd, zoomAt, typed } from '../../../engine/core.js';
import { idle, talk } from '../../../engine/character.js';
import { execDesk, bigWindow, plant, deskLamp, execDoor, lightSpill, wallClock } from '../../../engine/props/office.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { moneyBag } from '../../../engine/props/money.js';
import { cheque } from '../../../engine/props/drama.js';
import { studioLot, waterTower, palm, room, priceBoard } from '../props/sets.js';
import { netflixOffice, gavel, lawsuit, offerLetter, blimp } from '../props/more.js';
import { paramountBadge, wbShield, oracleWord, netflixN } from '../props/logos.js';
import { netflixBoss, david, larry } from '../cast.js';
import { boardroom } from './story.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);

// the guarantee: a big signed letter on the desk, the amount written in marker. Origin = centre.
function guarantee({ w = 540, h = 300, amount = '', sig = 0 } = {}) {
  let s = rect(-w / 2 + 10, -h / 2 + 12, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none', r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 8, sw: 6 });
  s += rect(-w / 2 + 30, -h / 2 + 30, w * 0.5, 14, { fill: '#5b5a60', stroke: 'none', r: 7 }) + rect(-w / 2 + 30, -h / 2 + 60, w * 0.75, 10, { fill: '#c9c2b2', stroke: 'none', r: 5 });
  if (amount) s += text(amount, 0, 30, { size: 60, font: 'marker', fill: '#1d6b3a' });
  s += line(-w / 2 + 30, h / 2 - 44, w / 2 - 150, h / 2 - 44, { sw: 3, stroke: '#8d8a86' });
  if (sig > 0) s += path(`M${-w / 2 + 40},${h / 2 - 54} q24,-34 40,-4 t36,-8 t40,6 t36,-14`, { stroke: '#2a3a8a', sw: 5, extra: `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - sig).toFixed(3)}"` });
  return s;
}
// a rolled-up contract (origin = centre), for carrying and tossing
const scroll = (r = 0) => at({ r }, rect(-70, -16, 140, 32, { fill: '#fffdf6', r: 14, sw: 5 }) + ellipse(-70, 0, 9, 16, { fill: '#e9e2d0', sw: 4 }) + line(-20, -16, -20, 16, { stroke: C.red, sw: 6 }));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 7. guarantee: night in Ellison's office. His father walks in on "father", stops beside him on "Larry Ellison",
  //    signs the guarantee on "personally guaranteed", the amount is written on "$40.4" and money bags land on "billion".
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const tF = w('L7', 'father'), tL = w('L7', 'Larry'), tP = w('L7', 'personally'), tG = w('L7', 'guaranteed'), tA = w('L7', '40'), tB = w('L7', 'billion');
    out.push({
      id: 'guarantee', from,
      sfx: [[tF - 0.1, 'swish', 0.4], [tP, 'scribble', 0.8], [tA, 'scribble', 0.6], [tB, 'cash', 0.8], [tB + 0.1, 'thud', 0.5], [tB + 0.3, 'ding', 0.6]],
      render(t, ctx) {
        let s = room({ wall: '#3a3550', wall2: '#2f2b44', floor: '#4a3a3a', floorY: 1240 });
        s += at({ x: 820, y: 300 }, bigWindow(360, 480, { sky: '#1f2550', cols: 2, glare: false, view: circle(110, 90, 34, { fill: '#fff6c8', sw: 5 }) }));
        s += at({ x: 400, y: 380 }, rect(-150, -100, 300, 200, { fill: '#c9a46a', r: 6, sw: 8 }) + rect(-126, -76, 252, 152, { fill: '#9fc6dd', sw: 5 }) + path('M-126,40 Q-40,0 20,30 Q80,0 126,20 V76 H-126 Z', { fill: '#3d6f8f', stroke: 'none' }) + path('M-20,30 L-20,-50 L30,20 Z', { fill: '#fbf8f0', sw: 4 }) + path('M-40,34 H24 L14,48 H-30 Z', { fill: '#5c3a26', sw: 4 }));
        s += at({ x: 120, y: 1250 }, plant({ h: 380, sway: Math.sin(t) }));
        // Larry walks in from the left
        const walkU = ramp(t, tF - 0.3, tL + 0.1, ease.out), walking = t < tL + 0.1 && t > tF - 0.3;
        const signing = t > tP - 0.1 && t < tA + 0.4, done = t > tB;
        const larryX = lerp(-150, 330, walkU);
        // David first (worried), then relieved
        s += at({ x: 720, y: 1300, s: 1.7 }, david({ ...idle(t, 3), legs: false, face: -0.3, lookX: t > tF ? -0.7 : 0, lookY: signing ? 0.6 : 0, mood: done ? 'happy' : (t > tL ? 'surprised' : 'worried'), mouth: done ? 'grin' : undefined, armL: 'table', armR: done ? 'cheer' : 'table' }));
        s += at({ x: larryX, y: 1300 + (walking ? Math.abs(Math.sin(t * 10)) * -8 : 0), s: 1.7 }, larry({ ...idle(t, 6), legs: false, face: 0.4, lookX: signing ? 0.6 : 0.7, lookY: signing ? 0.7 : 0, mood: done ? 'smug' : 'determined', mouth: done ? 'smirk' : 'flat',
          armL: walking ? 'down' : 'hip', armR: signing ? [100, -100] : (done ? [180, -330] : 'down') }));
        s += at({ x: 540, y: 1170 }, execDesk(1000, 360, { top: '#5c3a26', front: '#4a2c1c', inlay: '#2f4a3a' }));
        s += at({ x: 870, y: 1110 }, deskLamp({ on: 1, shade: '#7a2a3a' }));
        const gp = pop(t, tP - 0.15, 0.35);
        if (gp > 0) s += at({ x: 520, y: 1040, s: gp * 0.85, r: -4 }, guarantee({ amount: t > tA - 0.05 ? typed('$40.4 BILLION', t, tA - 0.05, 16) : '', sig: ramp(t, tP, tG + 0.4, ease.linear) }));
        if (done) [[110, 1160, 0], [240, 1180, 1], [850, 1180, 2], [980, 1160, 3]].forEach(([x, y, i]) => {
          const d = tB + i * 0.08, k = pop(t, d, 0.3); if (k <= 0) return;
          const fall = 1 - ramp(t, d - 0.25, d, ease.in);
          s += at({ x, y: y - fall * 600, s: k * 0.85 }, moneyBag({ size: 1, label: '$' }));
        });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, at({ y: shake(t, tB + 0.1, 6, 0.3) }, s));
      },
    });
  }

  // 8. sued: the boardroom door. Ellison knocks with a new offer; on "no" the door slams and the letter bounces back;
  //    on "Paramount sued" a lawsuit lands on the floor and the gavel falls.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tNo = w('L8', 'no'), tAg = w('L8', 'again'), tP = w('L8', 'Paramount'), tS = w('L8', 'sued');
    out.push({
      id: 'sued', from,
      sfx: [[0.15, 'tick', 0.6], [0.35, 'tick', 0.6], [tNo, 'thud', 1.0], [tAg, 'swish', 0.4], [tS, 'stamp', 0.9], [tS + 0.05, 'boom', 0.4]],
      render(t, ctx) {
        let s = room({ wall: '#d9cdb8', wall2: '#cbbea6', floor: '#7b6a5a', floorY: 1240 });
        const open = 1 - ramp(t, tNo - 0.15, tNo, ease.in);
        s += at({ x: 720, y: 1240 }, execDoor({ w: 380, h: 700, open: open * 0.8, swing: -1, leaf: '#6e3f26', leafDark: '#5a311d', casing: '#4a2a18' }));
        s += at({ x: 720, y: 440 }, wbShield(130));
        s += at({ x: 150, y: 640 }, wallClock(t, { r: 70 }));
        if (open > 0) s += lightSpill(380, 260, { open: open * 0.5 }).replace('<path', `<path transform="translate(720 1240)"`);
        const knock = t < tNo - 0.2;
        const slammed = t > tNo;
        const sue = t > tS;
        s += at({ x: 300, y: 1420, s: 1.6 }, david({ ...idle(t, 3), face: 0.6, lookX: sue ? 0.3 : 0.9, lookY: sue ? 0.6 : 0, mood: slammed ? (sue ? 'angry' : 'surprised') : 'determined', mouth: slammed ? (sue ? 'flat' : 'o') : 'smirk', wide: slammed && !sue,
          armR: knock ? [150 + Math.max(0, Math.sin(t * 22)) * 20, -320] : (sue ? 'point' : [140, -250]), armL: 'hip' }));
        // the letter: in his hand, then bounced off the door and fluttering down
        if (!slammed) s += at({ x: 300 + 140 * 1.6, y: 1420 - 250 * 1.6, r: 8, s: 0.6 }, offerLetter());
        else { const u = clamp((t - tNo) / 1.2); s += at({ x: 524 - u * 120, y: 1020 + u * 320 + Math.sin(u * 9) * 20, r: 8 + u * 200, s: 0.6 }, offerLetter()); }
        if (sue) {
          s += at({ x: 640, y: 1110, s: pop(t, tS - 0.05, 0.3) * 0.8, r: -6 }, lawsuit());
          s += at({ x: 860, y: 1060, s: pop(t, tP - 0.1, 0.3) * 0.9 }, gavel({ swing: ramp(t, tS - 0.12, tS, ease.in) }));
        } else if (t > tP - 0.1) s += at({ x: 860, y: 1060, s: pop(t, tP - 0.1, 0.3) * 0.9 }, gavel({ swing: 0 }));
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, at({ x: shake(t, tNo, 12, 0.35) + shake(t, tS, 10, 0.35) }, s));
      },
    });
  }

  // 9. superior: the boardroom again, snow in the windows. Paramount's new letter slides in on "raised"; the price
  //    board ticks from $30 to $31 on "$31"; on "superior" the whole board smiles.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tF = w('L9', 'February'), tR = w('L9', 'raised'), t31 = w('L9', '31'), tB = w('L9', 'board'), tS = w('L9', 'superior');
    out.push({
      id: 'superior', from,
      sfx: [[tR, 'swish', 0.5], [t31, 'tick', 0.8], [t31 + 0.05, 'cash', 0.6], [tS, 'ding', 0.7], [tS + 0.1, 'sparkle', 0.6]],
      render(t, ctx) {
        const happy = t > tS;
        // snow in the two windows (x 70-340 and 740-1010, y 300-700)
        let snow = '';
        for (let i = 0; i < 26; i++) { const wx = i % 2 ? 740 : 70, x = wx + 10 + rnd(i) * 250 + Math.sin(t * 2 + i) * 10, y = 300 + ((rnd(i + 3) * 400 + t * 90) % 400); snow += circle(x, y, 5 + rnd(i + 7) * 3, { fill: '#ffffff', stroke: 'none', op: 0.9 }); }
        const val = t > t31 ? '$31' : '$30';
        const bump = 1 + 0.12 * Math.sin(clamp((t - t31) / 0.3) * Math.PI);
        const behind = snow + at({ x: 540, y: 470, s: bump }, rect(-230, -150, 460, 300, { fill: '#5c3a26', stroke: 'none' }) + priceBoard({ w: 400, h: 230, value: val, color: t > t31 ? '#9fd3ee' : '#f6c945' }) + at({ x: 0, y: -150 }, paramountBadge(44, { word: false })));
        const slide = ramp(t, tR - 0.1, tR + 0.25, ease.out);
        const st = { t, behind,
          board: [0, 1, 2, 3].map(i => ({ mood: happy ? 'happy' : 'neutral', mouth: happy ? 'grin' : undefined, lookX: i < 2 ? 0.6 : -0.6, lookY: happy ? 0 : -0.5, armL: happy && i % 2 === 0 ? 'cheer' : 'table', armR: 'table' })),
          zas: { lookY: t < t31 + 0.3 ? -0.8 : 0.4, mood: happy ? 'happy' : (t > t31 ? 'surprised' : 'neutral'), mouth: happy ? 'grin' : (t > t31 ? 'o' : undefined), talk: t > tB && t < tS + 0.5 ? talk(t, 5) * 0.6 : 0, armL: 'table', armR: happy ? 'cheer' : 'table' },
          front: slide > 0 ? at({ x: lerp(1250, 600, slide), y: 1120, r: lerp(20, -4, slide), s: 0.62 }, offerLetter()) : '' };
        let s = boardroom(st);
        if (happy) for (const [x, y, r, d] of [[300, 760, 28, 0], [780, 740, 24, 0.1], [540, 640, 32, 0.05], [960, 820, 22, 0.15]]) { const k = pop(t, tS + d, 0.3); if (k > 0) s += at({ x, y, s: k }, sparkle(r)); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.04, 1.0), fx: 540, fy: 800 }, s);
      },
    });
  }

  // 10-11. walk: the lot, the Paramount blimp over the tower. Netflix's boss looks at the contract on "matched", turns
  //    and walks away on "walked away", shrugs on "nice to have" and flips the contract over his shoulder on "must have".
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tM = w('L10', 'matched'), tW = w('L10', 'walked'), tN = w('L11', 'nice'), tMu = w('L11', 'must');
    out.push({
      id: 'walk', from,
      sfx: [[tW, 'swish', 0.5], [tN, 'pop', 0.4], [tMu, 'whoosh', 0.6]],
      render(t, ctx) {
        let s = studioLot({ t, groundY: 1180 });
        s += at({ x: 380, y: 300 + Math.sin(t * 1.6) * 6, s: 0.8 }, blimp({ w: 620, t }));
        s += at({ x: 840, y: 1200 }, waterTower({ h: 760, flag: '', t }));
        s += at({ x: 80, y: 1190 }, palm({ h: 500, sway: Math.sin(t * 0.8) }));
        // until "walked": facing us, weighing the contract; then he turns his back and walks off to the left, into
        // the distance, shrugging on "nice to have" and flipping the contract back over his shoulder on "must have"
        const turned = t > tW - 0.08;
        const walkU = ramp(t, tW - 0.05, ctx.dur, ease.linear), walking = turned;
        const shrug = t > tN - 0.05 && t < tMu - 0.1;
        const tossing = t > tMu - 0.1;
        const toss = ramp(t, tMu - 0.05, tMu + 0.8, ease.linear);
        const x = lerp(540, 170, walkU), y = lerp(1470, 1330, walkU), sc = lerp(1.6, 1.1, walkU);
        const pose = { ...idle(t, 1), view: turned ? 'back' : 'front', face: -0.2, lookX: -0.3, lookY: 0.6, mood: t > tM ? 'smug' : 'neutral', mouth: t > tM ? 'smirk' : 'flat',
          stride: walking ? Math.sin(t * 9) * 0.6 : 0, bob: walking ? Math.abs(Math.sin(t * 9)) * -7 : 0,
          armL: shrug ? 'shrug' : (turned ? 'down' : 'chin'), armR: shrug ? 'shrug' : (tossing && toss < 0.2 ? [60, -430] : [80, -170]) };
        s += at({ x, y, s: sc }, netflixBoss(pose));
        // the contract: in his right hand (screen right when facing us, screen left when his back is turned)
        if (!tossing) {
          const [hx, hy] = shrug ? [138, -268] : [80, -170];
          s += at({ x: x + (turned ? -hx : hx) * sc, y: y + hy * sc }, scroll(-20));
        } else {
          const u = toss, sx = x - 60 * sc, sy = y - 430 * sc;
          s += at({ x: sx + u * 700, y: sy - Math.sin(u * Math.PI) * 260 + u * u * 700, s: 1 + u * 1.2 }, scroll(u * 900));
        }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 500, fy: 900 }, s);
      },
    });
  }

  // 12. fee: Netflix's office. The boss leans back; the cheque slides up into his hands on "collected", the amount is
  //    written on "$2.8 billion", and Paramount's mountain stamps the corner on "Paramount".
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tC = w('L12', 'collected'), tA = w('L12', '2.8'), tB = w('L12', 'billion'), tP = w('L12', 'Paramount', 1);
    out.push({
      id: 'fee', from,
      sfx: [[tC, 'whoosh', 0.5], [tA, 'scribble', 0.7], [tB, 'cash', 0.9], [tP, 'stamp', 0.9]],
      render(t, ctx) {
        let s = netflixOffice({ t, tileX: 880, tileY: 470, tileS: 200, wreath: 0 });
        s += at({ x: 120, y: 1250 }, plant({ h: 400, sway: Math.sin(t) }));
        const up = ramp(t, tC - 0.1, tC + 0.25, ease.out);
        const cy = lerp(1500, 1060, up);
        s += at({ x: 540, y: 1330, s: 1.8 }, netflixBoss({ ...idle(t, 1), legs: false, face: 0, lookY: up > 0.5 ? 0.7 : 0, lookX: 0, mood: t > tB ? 'happy' : 'smug', mouth: t > tB ? 'grin' : 'smirk', lean: -4,
          armL: up > 0.5 ? [-170, (cy - 1330) / 1.8] : 'table', armR: up > 0.5 ? [170, (cy - 1330) / 1.8] : 'table' }));
        s += at({ x: 540, y: 1170 }, execDesk(1040, 360, { top: '#2b2a30', front: '#1f1e24', inlay: '#e50914' }));
        if (up > 0) {
          let c = cheque({ w: 640, h: 300, amount: t > tA - 0.05 ? typed('$2,800,000,000', t, tA - 0.05, 18) : '', payTo: 'NETFLIX', words: '', paper: '#e6f1d8', sign: t > tB, num: '0227' });
          const st = pop(t, tP - 0.05, 0.3);
          if (st > 0) c += at({ x: -255, y: -105, s: st * 1.0, r: -12 }, paramountBadge(54, { word: false }));
          s += at({ x: 540, y: cy, r: shake(t, tP, 3, 0.3) }, c);
        }
        if (t > tB) { const k = 1 - ramp(t, tB + 0.6, tB + 0.9); for (const [x, y, r, d] of [[220, 860, 26, 0], [870, 880, 22, 0.1]]) { const p = pop(t, tB + d, 0.3) * k; if (p > 0) s += at({ x, y, s: p }, sparkle(r)); } }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 900 }, at({ y: shake(t, tP, 6, 0.3) }, s));
      },
    });
  }
  return out;
}
