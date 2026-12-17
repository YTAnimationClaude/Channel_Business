// Shots for L2-L6: won (Netflix's trophies), lost (Ellison's five rejected bids), rally (to the shareholders),
// offer ($30, all cash, the whole company), rejected (the board shreds it).
import { W, H, C, INK, at, rect, circle, ellipse, line, path, flat, text, tween, ramp, keys, pop, shake, ease, clamp, lerp, rnd, zoomAt } from '../../../engine/core.js';
import { idle, talk, bubble } from '../../../engine/character.js';
import { execDesk, bigWindow, plant, wallClock, deskLamp } from '../../../engine/props/office.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { bill } from '../../../engine/props/money.js';
import { studioLot, waterTower, palm, room, priceBoard } from '../props/sets.js';
import { netflixOffice, shelf, towerModel, boardroomWall, boardTable, shredder, crate, megaphone, companyBoard, cashCase, paperBall, offerLetter, blimp } from '../props/more.js';
import { hboMark, paramountBadge, wbShield } from '../props/logos.js';
import { netflixBoss, wbdBoss, david, board, crowd } from '../cast.js';
import { person } from '../../../engine/character.js';

const push = (t, dur, a = 1, b = 1.06) => tween(t, 0, dur, a, b, ease.linear);

// the HBO plaque for the shelf (origin = bottom centre)
const hboPlaque = (s = 1) => at({ s }, rect(-110, -110, 220, 110, { fill: '#fbf8f0', r: 10, sw: 6 }) + at({ y: -55 }, hboMark(52)) + rect(-120, -12, 240, 14, { fill: '#d9b25a', sw: 4 }));

// WBD boardroom with the board behind the table. o: { t, moods, looks, zas (Zaslav pose), wall options }
export function boardroom(o) {
  const t = o.t;
  let s = boardroomWall({ floorY: 1240, ...(o.wall || {}) });
  if (o.behind) s += o.behind;
  const seats = [[120, 0], [320, 1], [760, 2], [960, 3]];
  for (const [x, i] of seats) s += at({ x, y: 1300, s: 1.15 }, person(board[i], { ...idle(t, 10 + i), legs: false, face: x < 540 ? 0.3 : -0.3, lookX: x < 540 ? 0.5 : -0.5, armL: 'table', armR: 'table', ...((o.board || [])[i] || {}) }));
  s += at({ x: 540, y: 1320, s: 1.35 }, wbdBoss({ ...idle(t, 2), legs: false, armL: 'table', armR: 'table', ...(o.zas || {}) }));
  s += at({ x: 540, y: 1180 }, boardTable(1140));
  if (o.front) s += o.front;
  return s;
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 2. won: Netflix's office in December. The wreath pops on "December"; the boss sets a model of the water tower on
  //    his trophy shelf on "studios" and the HBO plaque lands beside it on "HBO"; he cheers.
  {
    const from = n.start('L2') - 0.12, w = W_(from);
    const tD = w('L2', 'December'), tN = w('L2', 'Netflix'), tWon = w('L2', 'won'), tS = w('L2', 'studios'), tH = w('L2', 'HBO');
    out.push({
      id: 'won', from,
      sfx: [[tD, 'ring', 0.35], [tD + 0.05, 'sparkle', 0.5], [tS, 'pop', 0.8], [tH, 'pop', 0.8], [tH + 0.1, 'ding', 0.6], [tH + 0.3, 'cheer', 0.4]],
      render(t, ctx) {
        let s = netflixOffice({ t, tileX: 210, tileY: 470, tileS: 230, wreathX: 860, wreathY: 450, wreath: Math.max(0.0001, pop(t, tD, 0.35)) });
        s += at({ x: 560, y: 820 }, shelf(470));
        s += at({ x: 120, y: 1250 }, plant({ h: 420, sway: Math.sin(t) }));
        // the model: in his arms until "studios", then on the shelf
        const placed = t > tS;
        if (placed) s += at({ x: 680, y: 820, s: pop(t, tS, 0.3) * 1.15 }, towerModel(1));
        if (t > tH) s += at({ x: 905, y: 820, s: pop(t, tH, 0.3) * 1.1 }, hboPlaque(1));
        const cheer = t > tH + 0.2;
        const pose = { ...idle(t, 1), face: placed && !cheer ? 0.5 : 0.1, lookX: placed && !cheer ? 0.8 : 0.2, lookY: placed && !cheer ? -0.3 : 0, mood: 'happy', mouth: t > tWon ? 'grin' : 'smile',
          talk: t > tN - 0.1 && t < tS ? talk(t, 2) * 0.5 : 0,
          armL: cheer ? 'cheer' : (placed ? 'hip' : [-60, -120]), armR: cheer ? 'cheer' : (placed ? 'point' : [60, -120]) };
        s += at({ x: 400, y: 1330, s: 1.55 }, netflixBoss(pose));
        if (!placed) s += at({ x: 400, y: 1330 - 80 * 1.55 + Math.sin(t * 3) * 4 }, towerModel(1.05));
        if (cheer) s += at({ x: 600, y: 600 }, confettiBurst(t - tH - 0.2, { n: 24, seed: 2, speed: 800 }));
        if (placed) for (const [x, y, r, d] of [[740, 560, 24, 0], [960, 660, 20, 0.15]]) { const k = pop(t, (d ? tH : tS) + 0.05, 0.3) * (1 - ramp(t, (d ? tH : tS) + 0.6, (d ? tH : tS) + 0.9)); if (k > 0) s += at({ x, y, s: k }, sparkle(r)); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 600, fy: 800 }, s);
      },
    });
  }

  // 3. lost: Paramount's office. Ellison sits back, arms crossed, under the mountain; from "bid" six crumpled offers
  //    fly back in one after another and bounce on the desk; on "lost" he sinks his head.
  {
    const from = n.start('L3') - 0.1, w = W_(from);
    const tDv = w('L3', 'David'), tBid = w('L3', 'bid'), tL = w('L3', 'lost');
    const hits = [0, 1, 2, 3, 4, 5].map(i => tBid + 0.05 + i * ((tL - 0.15 - tBid) / 6));
    out.push({
      id: 'lost', from,
      sfx: hits.map(h => [h, 'thud', 0.55]).concat([[tL, 'fail', 0.45]]),
      render(t, ctx) {
        let s = room({ wall: '#cfd8e8', wall2: '#bfcadd', floor: '#6f7a8c', floorY: 1240 });
        s += at({ x: 820, y: 300 }, bigWindow(400, 520, { sky: '#bfe0ee', cols: 2, view: path('M-200,380 Q-80,250 20,320 Q120,240 200,330 V520 H-200 Z', { fill: '#b7a98c', sw: 5 }) }));
        s += at({ x: 230, y: 470 }, circle(0, 0, 140, { fill: '#e9e2d0', sw: 8 }) + paramountBadge(118));
        s += at({ x: 980, y: 1250 }, plant({ h: 380, sway: Math.sin(t) }));
        const sunk = ramp(t, tL - 0.05, tL + 0.25);
        let hitShake = 0; for (const h of hits) hitShake += shake(t, h, 5, 0.25);
        s += at({ x: 540 + hitShake, y: 1300, s: 1.85 }, david({ ...idle(t, 3), legs: false, face: 0, lookX: sunk ? 0 : (t > tBid ? 0.6 : 0), lookY: sunk ? 0.9 : (t > tBid ? 0.1 : 0),
          mood: sunk ? 'sad' : (t > tBid ? 'worried' : 'smug'), mouth: sunk ? 'frown' : (t > tBid ? 'wavy' : 'smirk'), tilt: sunk * 12, lean: sunk * 6,
          armL: sunk ? 'head' : (t > tBid ? 'table' : 'cross'), armR: sunk ? 'face' : (t > tBid ? 'table' : 'cross'), sweat: t > hits[2] ? t : 0 }));
        s += at({ x: 540, y: 1170 }, execDesk(1000, 360, { top: '#6e5a48', front: '#4e3e32', inlay: '#2c4a78' }));
        s += at({ x: 540, y: 1450 }, paramountBadge(60));
        s += at({ x: 170, y: 1110 }, deskLamp({ on: 1, shade: '#2c4a78' }));
        // the five balls: fly in from the upper right in an arc, bounce, settle in a pile
        const spots = [[640, 1080], [700, 1090], [760, 1082], [820, 1088], [680, 1040], [760, 1036]];
        hits.forEach((h, i) => {
          const t0 = h - 0.35; if (t < t0) return;
          const u = ramp(t, t0, h, ease.linear), [ex, ey] = spots[i];
          let x = lerp(1180, ex, u), y = lerp(250 + i * 40, ey, u) - Math.sin(u * Math.PI) * 160;
          if (t > h) { const b = clamp((t - h) / 0.3); y = ey - Math.sin(b * Math.PI) * 30 * (1 - b); }
          s += at({ x, y, r: u * 300 + i * 40 }, paperBall(34));
        });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.07), fx: 560, fy: 880 }, s);
      },
    });
  }

  // 4. rally: the street outside the lot. Three quick days and nights pass in the sky on "Three days later"; Ellison
  //    hops on a crate on "went", lifts the megaphone on "straight", and the shareholders all turn on "shareholders".
  {
    const from = n.start('L4') - 0.1, w = W_(from);
    const tTh = w('L4', 'Three'), tLat = w('L4', 'later'), tWent = w('L4', 'went'), tStr = w('L4', 'straight'), tSh = w('L4', 'shareholders');
    out.push({
      id: 'rally', from,
      sfx: [[tTh, 'whoosh', 0.3], [tTh + 0.3, 'whoosh', 0.3], [tTh + 0.6, 'whoosh', 0.3], [tWent, 'thud', 0.6], [tStr, 'swish', 0.5], [tSh, 'pop', 0.6], [tSh + 0.1, 'cheer', 0.35]],
      render(t, ctx) {
        // day-night flicker: three dips between "Three" and "later"+0.2
        const span = tLat + 0.25 - tTh, ph = clamp((t - tTh) / span);
        const night = ph > 0 && ph < 1 ? Math.pow(Math.sin(ph * Math.PI * 3), 2) : 0;
        let s = studioLot({ t, groundY: 1100 });
        if (night > 0) s += rect(-100, -100, W + 200, 1200, { fill: '#1b2148', stroke: 'none', op: 0.65 * night });
        s += at({ x: 760, y: 1110 }, waterTower({ h: 640, flag: 'netflix', t }));
        s += at({ x: 1000, y: 1110 }, palm({ h: 420, sway: Math.sin(t) }));
        // Ellison and the crate
        const onBox = ramp(t, tWent - 0.1, tWent + 0.15, ease.out);
        const hop = Math.sin(clamp((t - (tWent - 0.1)) / 0.3) * Math.PI) * 80;
        s += at({ x: 200, y: 1370 }, crate(240, 150));
        const up = t > tStr;
        const dv = david({ ...idle(t, 3), face: 0.5, lookX: 0.8, mood: up ? 'determined' : 'smug', mouth: up ? 'o' : 'smirk', talk: up && t < tSh + 0.6 ? talk(t, 4) : 0,
          armR: up ? [110, -330] : 'hip', armL: up ? 'up' : 'down', holdR: up ? at({ x: -10, y: 0, r: -8 }, megaphone(0.8)) : '' });
        s += at({ x: lerp(330, 200, onBox), y: lerp(1400, 1220, onBox) - hop, s: 1.25 }, dv);
        // the crowd: two rows, backs half turned toward the lot until "shareholders"
        const turned = ramp(t, tSh - 0.05, tSh + 0.2);
        const rows = [[700, 1290, 0, 1.0], [860, 1300, 1, 1.0], [1020, 1290, 2, 1.0], [640, 1470, 3, 1.15], [820, 1480, 4, 1.15], [1000, 1470, 5, 1.15]];
        rows.forEach(([x, y, i, sc]) => {
          const look = turned > 0.5;
          s += at({ x, y, s: sc }, person(crowd[i], { ...idle(t, 20 + i), legs: false, face: look ? -0.6 : 0.3, lookX: look ? -0.9 : 0.5, lookY: look ? -0.1 : -0.3, mood: look ? 'surprised' : 'neutral', mouth: look ? 'o' : undefined, wide: look, armL: i % 2 ? 'down' : 'chest', armR: 'down',
            holdL: i % 2 === 0 ? rect(-30, -24, 60, 46, { fill: '#5c3a26', r: 6, sw: 4 }) : '' }));
        });
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 460, fy: 900 }, s);
      },
    });
  }

  // 5. offer: Ellison opens a briefcase of cash under a billboard. "$30" pops on the price board, bills fly on
  //    "cash", the billboard fills with the studio and HBO on "whole company" and CNN lands on "CNN".
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const t30 = w('L5', '30'), tCash = w('L5', 'cash'), tWh = w('L5', 'whole'), tCNN = w('L5', 'CNN'), tInc = w('L5', 'included');
    out.push({
      id: 'offer', from,
      sfx: [[t30, 'stamp', 0.6], [tCash, 'cash', 0.8], [tWh, 'pop', 0.6], [tWh + 0.25, 'pop', 0.6], [tCNN, 'pop', 0.9], [tInc, 'ding', 0.5]],
      render(t, ctx) {
        let s = studioLot({ t, groundY: 1180, stages: false });
        s += at({ x: 560, y: 1180 }, companyBoard({ w: 860, h: 330, post: 560, show: [pop(t, 0.15, 0.3), pop(t, tWh, 0.3), pop(t, tCNN, 0.35)] }));
        const open = ramp(t, tCash - 0.25, tCash, ease.out);
        s += at({ x: 250, y: 1360, s: 1.4 }, david({ ...idle(t, 3), face: 0.4, lookX: 0.6, lookY: t > tWh ? -0.8 : 0.2, mood: 'smug', mouth: t > tCash ? 'grin' : 'smirk', armL: t > tWh ? 'point' : 'hip', armR: [(600 - 250) / 1.4 - 40, (1080 - 1360) / 1.4] }));
        s += at({ x: 600, y: 1190, s: 1.0 }, cashCase({ w: 300, open }));
        if (t > tCash) for (let i = 0; i < 12; i++) {
          const u = t - tCash - i * 0.03; if (u < 0) continue;
          const a = -Math.PI / 2 + (rnd(i) - 0.5) * 1.6, v = 900 + rnd(i + 5) * 400;
          s += at({ x: 600 + Math.cos(a) * v * u, y: 1010 + Math.sin(a) * v * u + 1400 * u * u, r: u * 400 * (rnd(i + 2) - 0.5) }, bill({ w: 110, h: 54, flip: Math.cos(u * 12 + i) }));
        }
        const pb = pop(t, t30 - 0.05, 0.35);
        if (pb > 0) s += at({ x: 870, y: 880, s: pb, r: shake(t, t30, 3, 0.3) }, priceBoard({ w: 380, h: 220, value: '$30', color: '#f6c945' }));
        if (t > tCNN) { const k = pop(t, tCNN, 0.3) * (1 - ramp(t, tCNN + 0.8, tCNN + 1.1)); if (k > 0) s += at({ x: 830, y: 520, s: k }, sparkle(30)); }
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 540, fy: 880 }, at({ y: shake(t, t30, 6, 0.3) }, s));
      },
    });
  }

  // 6. rejected: the WBD boardroom. Zaslav reads Paramount's letter; the whole board frowns on "inferior", and on
  //    "illusory" the letter goes through the shredder.
  {
    const from = n.start('L6') - 0.1, w = W_(from);
    const tB = w('L6', 'board'), tInf = w('L6', 'inferior'), tIll = w('L6', 'illusory');
    out.push({
      id: 'rejected', from,
      sfx: [[tInf, 'thud', 0.5], [tIll - 0.1, 'swish', 0.4], [tIll + 0.05, 'crunch', 0.6]],
      render(t, ctx) {
        const frown = t > tInf;
        const move = ramp(t, tInf + 0.2, tIll, ease.inOut), feed = ramp(t, tIll, tIll + 0.6, ease.linear);
        const front = feed < 0.02 ? at({ x: lerp(540, 900, move), y: lerp(1070, 880, move) - Math.sin(move * Math.PI) * 80, r: lerp(-6, 0, move), s: lerp(0.72, 0.62, move) }, offerLetter()) : '';
        const st = { t,
          board: [0, 1, 2, 3].map(i => ({ mood: frown ? 'angry' : 'neutral', mouth: frown ? 'frown' : undefined, lookX: frown ? (i < 2 ? 0.6 : -0.6) : (i < 2 ? 0.7 : -0.7), lookY: 0.2, armL: frown && i % 2 ? 'cross' : 'table', armR: frown && i % 2 ? 'cross' : 'table' })),
          zas: { face: 0, lookY: move > 0 ? 0 : 0.6, lookX: move > 0.3 ? 0.6 : 0, mood: frown ? 'determined' : 'neutral', mouth: frown ? 'flat' : undefined, talk: t > tB && t < tInf + 0.4 ? talk(t, 5) * 0.6 : 0, armL: move > 0 ? 'table' : [-60, -190], armR: move > 0 && move < 1 ? [150, -250] : (move > 0 ? 'table' : [60, -190]) },
          front: at({ x: 900, y: 1150 }, shredder({ feed, t })) + front };
        return zoomAt({ zoom: push(t, ctx.dur, 1.0, 1.06), fx: 620, fy: 900 }, at({ x: shake(t, tInf, 5, 0.3) }, boardroom(st)));
      },
    });
  }
  return out;
}
