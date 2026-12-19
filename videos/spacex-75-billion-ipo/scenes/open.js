// Shots for L1, L2 and L13: hook (the poster), nasdaq (Times Square, the listing), loop (back to the poster).
import { W, H, C, INK, at, tween, ramp, pop, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { confettiBurst, sparkle } from '../../../engine/props/stagecraft.js';
import { bill } from '../../../engine/props/money.js';
import { poster, queuer } from './shared.js';
import { zcam } from '../props/camera.js';
import { timesSquare, cab } from '../props/sets.js';
import { spacexLogo, nasdaqLogo } from '../props/logos.js';
import { falcon9 } from '../props/rocket.js';
import { musk, investors } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. Frame 0 is the finished picture. On "lost" the engines flare and spit far more notes; on
  //    "three months" three bursts of notes; on "Investors" the queue bounces and cheers; on "lined up" two more
  //    investors hurry in from the right and join the line.
  {
    const from = 0, w = W_(from);
    const tLost = w('L1', 'lost'), tFour = w('L1', 'four'), tThree = w('L1', 'three'), tInv = w('L1', 'Investors'), tLined = w('L1', 'lined');
    out.push({
      id: 'hook', from,
      sfx: [[tLost, 'whoosh', 0.5], [tFour, 'fizzle', 0.45], [tThree, 'cash', 0.4], [tThree + 0.25, 'cash', 0.4], [tThree + 0.5, 'cash', 0.4], [tInv, 'cheer', 0.5], [tLined, 'pop', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        const flare = t < tLost ? 1 : 1 + 0.6 * ramp(t, tLost, tLost + 0.2) - 0.3 * ramp(t, tInv, tInv + 0.6);
        const burn = t < tLost ? 1 : 1 + 1.2 * ramp(t, tLost, tLost + 0.3);
        let s = poster({ clock: t, flame: flare, burn });
        // three extra bursts of burning notes on "three months"
        for (let k = 0; k < 3; k++) {
          const t0 = tThree + k * 0.25, a = t - t0;
          if (a > 0 && a < 1.2) for (let i = 0; i < 5; i++) {
            const ang = -0.4 + i * 0.4 + k * 0.2, d = 200 + 260 * a;
            s += at({ x: 470 + Math.sin(ang) * d, y: 900 + Math.cos(ang) * d * 0.4 + 200 * a * a, r: (i - 2) * 40 * a + k * 30, s: 0.6 * (1 - a / 1.4), op: 1 - a / 1.2 }, bill({ w: 150, h: 74 }));
          }
        }
        // two latecomers run in on "lined up" and stand at the end of the line (front right, just off the poster's queue)
        const late = ramp(t, tLined - 0.35, tLined + 0.15, ease.out);
        if (late > 0) {
          const late2 = ramp(t, tLined - 0.2, tLined + 0.3, ease.out);
          s += queuer(1, t + 0.4, { x: lerp(1200, 590, late2), y: 1020, s: 0.43, hold: 'bag', walk: late2 < 1 });
          s += queuer(3, t, { x: lerp(1200, 548, late), y: 975, s: 0.38, hold: 'notes', walk: late < 1 });
        }
        return zcam({ zoom, fx: 540, fy: 960, dx: shake(t, tLost, 6, 0.3) }, s);
      },
    });
  }

  // 2. nasdaq: Times Square at dusk. The Nasdaq tower's screen first shows a live feed of a Falcon 9 on its pad; on "Elon Musk's" a video
  //    tile of Musk (he joined by video from Starbase) pops onto it; on "SpaceX" the screen wipes to the SpaceX logo
  //    over a rising Falcon 9; on "public" confetti bursts and the crowd below cheers; on "Nasdaq" the crown sign glints.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tJune = w('L2', 'June'), tMusk = w('L2', 'Elon'), tSx = w('L2', 'SpaceX'), tPub = w('L2', 'public'), tNas = w('L2', 'Nasdaq');
    out.push({
      id: 'nasdaq', from,
      sfx: [[tJune, 'whoosh', 0.35], [tMusk, 'pop', 0.5], [tSx, 'swish', 0.6], [tSx + 0.1, 'rise', 0.4], [tPub, 'cheer', 0.7], [tPub + 0.05, 'ding', 0.5], [tNas, 'sparkle', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.07, ease.linear);
        const wipe = ramp(t, tSx - 0.1, tSx + 0.35, ease.inOut);
        // screen content, drawn around (0,0) inside a 560 x 780 box
        let scr = '';
        scr += rect(-300, -400, 600, 800, { fill: '#0b3a63', stroke: 'none' });
        // the opening feed: a Falcon 9 on its pad at dawn (one flew Starlink satellites hours before trading began)
        if (wipe < 1) {
          let feed = rect(-300, -400, 600, 800, { fill: '#f19f74', stroke: 'none' }) + rect(-300, -400, 600, 300, { fill: '#e98a6a', stroke: 'none' });
          feed += circle(-150, 120, 80, { fill: '#ffe4a3', sw: 5 }) + rect(-300, 120, 600, 60, { fill: '#5d8fb0', stroke: 'none' }) + rect(-300, 180, 600, 260, { fill: '#c9b48a', stroke: 'none' }) + line(-300, 120, 300, 120, { sw: 5 });
          feed += at({ x: 40, y: 160, s: 0.36 }, falcon9({ flame: 0, t }));
          feed += at({ x: 40, y: 182 }, rect(-70, -10, 140, 20, { fill: '#6d6b72', sw: 5, r: 4 }));
          feed += at({ x: -230, y: -350 }, circle(0, 0, 12, { fill: C.red, stroke: 'none', op: 0.5 + 0.5 * Math.abs(Math.sin(t * 4)) }));
          scr += feed;
        }
        // Musk's video tile (bottom of the screen) from "Elon"
        const tile = pop(t, tMusk, 0.35) * (1 - ramp(t, tSx - 0.1, tSx + 0.2));
        if (tile > 0) scr += at({ x: 0, y: 190, s: tile }, rect(-200, -150, 400, 300, { fill: '#e98a6a', r: 14, sw: 7 }) + rect(-200, 90, 400, 60, { fill: '#c9b48a', stroke: 'none' }) +
          at({ y: 320, s: 0.78 }, person(musk, { ...idle(t, 1), legs: false, mood: 'happy', mouth: 'smile', talk: talk(t, 2) * 0.6, armR: 'wave', armL: 'down' })));
        if (wipe > 0) {
          const [d, id] = [`<clipPath id="wp"><rect x="-300" y="${400 - 800 * wipe}" width="600" height="${800 * wipe}"/></clipPath>`, 'wp'];
          let sx = rect(-300, -400, 600, 800, { fill: '#10131f', stroke: 'none' });
          for (let i = 0; i < 26; i++) sx += circle(-280 + rnd(i * 2.1) * 560, -380 + rnd(i * 5.3) * 760, 3, { fill: '#fffbe6', stroke: 'none', op: 0.6 });
          const rise = ramp(t, tSx, ctx.dur, ease.inOut);
          sx += at({ x: 160, y: 470 - 260 * rise, s: 0.3, r: 4 }, falcon9({ flame: 1, t }));
          sx += at({ x: -40, y: -190 }, spacexLogo(52, { color: '#fbf8f0' }));
          scr += d + `<g clip-path="url(#${id})">${sx}</g>`;
        }
        let s = timesSquare({ t, towerX: 540, screen: scr, screenW: 560, screenH: 780, screenY: 690, floorY: 1250 });
        // crown sign glint on "Nasdaq"
        if (t > tNas) s += at({ x: 760, y: 220, s: pop(t, tNas) * (1 - ramp(t, tNas + 0.5, tNas + 0.9)) }, sparkle(34));
        // a cab rolls past behind the crowd
        s += at({ x: lerp(-300, 1400, (t / Math.max(ctx.dur, 0.1))), y: 1380 }, cab({ t }));
        // the crowd on the pavement, seen from behind, looking up; cheering from "public"
        const cheer = t > tPub;
        const crowd = [[150, 1525, 0], [320, 1545, 1], [490, 1520, 2], [660, 1540, 3], [830, 1522, 4], [990, 1548, 5]];
        crowd.forEach(([x, y, i]) => {
          const hop = cheer ? -Math.abs(Math.sin((t - tPub) * 8 + i)) * 18 : 0;
          s += at({ x, y, s: 0.84 }, person(investors[i], { ...idle(t, i + 4), view: 'back', bob: hop, armL: cheer ? 'cheer' : 'down', armR: cheer ? 'cheer' : (i % 2 ? 'hip' : 'down') }));
        });
        if (cheer) s += at({ x: 540, y: 380 }, confettiBurst(t - tPub, { n: 50, seed: 4, speed: 1000 }));
        return zcam({ zoom, fx: 540, fy: 760 }, s);
      },
    });
  }

  // 13. loop: back to the poster. The queue walks in and the notes start burning, so the last frame is the first.
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tAll = w('L13', 'All'), tEven = w('L13', 'even');
    out.push({
      id: 'loop', from,
      sfx: [[tAll, 'whoosh', 0.4], [tEven, 'fizzle', 0.35]],
      render(t, ctx) {
        const end = ctx.dur;
        const zoom = tween(t, 0, end, 1.12, 1.04, ease.out);
        const q = ramp(t, 0, end * 0.85, ease.out);
        const s = poster({ clock: t - end, queue: q, burn: ramp(t, tEven - 0.3, end * 0.9), wave: ramp(t, 0.1, end * 0.8) });
        return zcam({ zoom, fx: 540, fy: 960 }, s);
      },
    });
  }
  return out;
}
