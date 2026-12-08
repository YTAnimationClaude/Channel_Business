// Shots for L1-L8a: hook (poster), founding, siblings, finished, stop, testing, race, locked, calendar.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { sparkle, thoughtCloud, confettiBurst } from '../../../engine/props/stagecraft.js';
import { boxOfStuff, wallClock } from '../../../engine/props/office.js';
import { desk } from '../../../engine/props/basics.js';
import { poster, P } from './shared.js';
import { officeSet, streetSet, chatBot, closetDoor, seasonCalendar, raceToCliff, whiteboardDiagram, plantPot, CLAY, CREAM } from '../props/sets.js';
import { zcam, shopSign, shield, clipboard, magnifier } from '../props/more.js';
import { dario, daniela, team } from '../cast.js';
import { anthropicLogo } from '../props/logos.js';

export const SHOP = { floorY: 1250, towerX: 270, shopX: 830 };
export const signAt = (k = 1) => k > 0 ? at({ x: SHOP.shopX, y: SHOP.floorY - 760 + 288, s: k }, shopSign('ANTHROPIC', { w: 420, h: 80, size: 54 })) : '';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the poster. On "launch" Dario's arm sinks toward the glowing button and the bot bounces;
  //    on "chose" he pulls back and folds his arms, the safety cover flips shut over the button.
  {
    const from = 0, w = W_(from);
    const tLa = w('L1', 'launch'), tCh = w('L1', 'chose'), tNot = w('L1', 'not');
    out.push({
      id: 'hook', from,
      sfx: [[w('L1', 'ChatGPT'), 'sparkle', 0.4], [tLa, 'rise', 0.5], [tCh, 'whoosh', 0.5], [tNot + 0.05, 'thud', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.06, 1.13, ease.linear);
        const reach = 1 - ramp(t, tCh - 0.05, tCh + 0.3);
        const press = ramp(t, tLa - 0.1, tLa + 0.3) * reach * 0.5;
        const cover = ramp(t, tNot - 0.15, tNot + 0.08, ease.in);
        const bounce = t > tLa && t < tCh ? Math.abs(Math.sin((t - tLa) * 9)) * 18 : 0;
        const after = t > tCh + 0.1;
        const s = poster({ clock: t, reach, press, cover, btnGlow: 0.7 + 0.3 * ramp(t, tLa - 0.1, tLa + 0.2) - 0.6 * cover, bounce,
          face: after ? 'o' : 'happy', look: after ? -0.9 : -0.6, dMood: after ? 'determined' : 'happy', glow: 0.9 - 0.3 * cover });
        return zcam({ zoom, fx: 520, fy: 960, dx: shake(t, tNot + 0.05, 9, 0.3) }, s);
      },
    });
  }

  // 2. founding: the street. A small group walks out of the glass tower with boxes and into the little brick
  //    shop; on "Anthropic" the shop sign pops up.
  {
    const from = n.start('L2') - 0.1, w = W_(from);
    const tLeft = w('L2', 'left'), tStart = w('L2', 'start'), tAn = w('L2', 'Anthropic');
    const walkers = [dario, daniela, team[0], team[1], team[3]];
    out.push({
      id: 'founding', from,
      sfx: [[0.1, 'whoosh', 0.4], [tLeft, 'swish', 0.5], [tAn, 'pop'], [tAn + 0.1, 'ding', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = streetSet({ t, ...SHOP });
        s += signAt(pop(t, tAn - 0.05, 0.35));
        // the walkers: they leave the tower door one by one and walk right
        walkers.forEach((cfg, i) => {
          const t0 = tLeft - 1.5 + i * 0.3, p = (t - t0) / 2.8;
          if (p < 0) return;
          const x = lerp(SHOP.towerX - 40, SHOP.shopX - 30 - i * 75, clamp(p, 0, 1));
          const walking = p < 1;
          const sc = 0.9 - (i % 2) * 0.04;
          const holdR = at({ x: 10, y: 30, s: 0.9 }, boxOfStuff({ w: 150, h: 100, seed: i + 1 }));
          s += at({ x, y: SHOP.floorY + 40 + (i % 2) * 24, s: sc }, person(cfg, { ...idle(t, i), face: 0.6, lookX: 1, mood: i < 2 && t > tAn ? 'happy' : 'determined',
            stride: walking ? Math.sin(t * 11 + i) * 0.8 : 0, bob: walking ? Math.abs(Math.sin(t * 11 + i)) * -6 : 0, armL: walking ? [-60, -200] : 'down', armR: [60, -200], holdR }));
        });
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  // 3. siblings: Dario and Daniela waist-up at a desk; each turns on their name; on "safety" a big shield
  //    is drawn on the whiteboard behind them.
  {
    const from = n.start('L3') - 0.08, w = W_(from);
    const tDa = w('L3', 'Dario'), tDn = w('L3', 'Daniela'), tAm = w('L3', 'Amodei'), tSa = w('L3', 'safety'), tFo = w('L3', 'focused');
    out.push({
      id: 'siblings', from,
      sfx: [[tDa, 'pop', 0.5], [tDn, 'pop', 0.5], [tFo, 'scribble', 0.6], [tSa, 'ding', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 0.92, 0.97, ease.linear);
        let s = officeSet({ t, floorY: 1300, doorX: null, winX: 870, winY: 560, winW: 420, winH: 420, clock: false, board: false });
        // big whiteboard
        const BX = 540, BY = 520;
        s += at({ x: BX, y: BY }, rect(-300, -210, 600, 420, { fill: '#fbfaf5', r: 8 }) + rect(-310, 210, 620, 20, { fill: C.grey3, r: 6, sw: 5 }));
        s += at({ x: BX, y: BY }, at({ x: -150, y: -140 }, anthropicLogo(34)) + path('M160,130 l30,-40 l25,25 l35,-60', { sw: 6, stroke: C.red, op: 0.6 }));
        const sp = ramp(t, tFo, tSa + 0.35, ease.linear);
        if (sp > 0) s += at({ x: BX, y: BY - 10, s: 1.25 + 0.12 * Math.sin(clamp((t - tSa) / 0.35) * Math.PI) }, shield(sp, {}));
        if (t > tSa + 0.2) for (const [dx, dy, r] of [[-190, -130, 26], [190, -110, 20], [180, 120, 16]]) s += at({ x: BX + dx, y: BY + dy, s: pop(t, tSa + 0.2) }, sparkle(r, {}));
        const dTurn = ramp(t, tDa - 0.1, tDa + 0.2), nTurn = ramp(t, tDn - 0.1, tDn + 0.2);
        const both = t > tAm;
        s += at({ x: 235, y: 1470, s: 2.0 }, person(dario, { ...idle(t, 1), legs: false, face: lerp(-0.2, 0.5, dTurn), lookX: lerp(-0.2, 0.8, dTurn), lookY: t > tSa ? -0.4 : 0,
          mood: 'happy', armR: t > tDa && t < tDn + 0.2 ? 'wave' : [70, -150], armL: [-70, -150], tilt: t > tSa ? -6 : 0 }));
        s += at({ x: 820, y: 1475, s: 1.95 }, person(daniela, { ...idle(t, 4), legs: false, face: lerp(0.2, -0.5, nTurn), lookX: lerp(0.2, -0.8, nTurn), lookY: t > tSa ? -0.4 : 0,
          mood: both ? 'happy' : 'neutral', armL: t > tDn && t < tSa ? 'wave' : [-70, -150], armR: [70, -150] }));
        s += at({ x: 540, y: 1330 }, desk(820, 400, { top: '#c9a477', front: '#a0764e' }));
        s += at({ x: 540, y: 1290, s: 0.55 }, plantPot(1, t));
        return zcam({ zoom, fx: 540, fy: 880 }, s);
      },
    });
  }

  // 4. finished: the team around the dark machine; on "finished" the screen flickers on, on "Claude" it smiles,
  //    everyone cheers, confetti.
  {
    const from = n.start('L4') - 0.08, w = W_(from);
    const tFin = w('L4', 'finished'), tCb = w('L4', 'chatbot'), tCl = w('L4', 'Claude');
    out.push({
      id: 'finished', from,
      sfx: [[w('L4', 'summer'), 'tick', 0.5], [tFin, 'type', 0.6], [tCb, 'ding', 0.6], [tCl, 'cheer', 0.7], [tCl, 'sparkle', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 0.93, 0.99, ease.linear);
        let s = officeSet({ t, floorY: 1262, doorX: 960, winX: 400, winY: 600, winW: 560, winH: 440 });
        const flick = t < tFin ? 0 : t < tFin + 0.45 ? (Math.sin((t - tFin) * 60) > 0 ? 0.8 : 0.2) : 1;
        const cheer = t > tCl;
        const pose = (seed, face, look) => ({ ...idle(t, seed), face, lookX: look, lookY: 0.2, mood: cheer ? 'happy' : 'neutral', mouth: cheer ? 'grin' : undefined, armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : 'chin', bob: cheer ? -Math.abs(Math.sin((t - tCl) * 9)) * 14 : 0 });
        s += at({ x: 785, y: 1235, s: 1.25 }, person(team[1], pose(6, -0.5, -0.8)));
        s += at({ x: 300, y: 1240, s: 1.25 }, person(team[0], pose(7, 0.5, 0.8)));
        s += at({ x: 545, y: 1300, s: 1.05 }, chatBot({ t, on: flick, face: t < tCb ? 'off' : 'happy', glow: cheer ? 1 : flick * 0.4, bounce: cheer ? Math.abs(Math.sin((t - tCl) * 8)) * 16 : 0, look: 0 }));
        s += at({ x: 150, y: 1360, s: 1.5 }, person(dario, { ...pose(1, 0.5, 0.8), armR: cheer ? 'cheer' : [130, -200] }));
        s += at({ x: 930, y: 1360, s: 1.45 }, person(daniela, pose(5, -0.5, -0.8)));
        if (cheer) {
          s += at({ x: 545, y: 640 }, confettiBurst(t - tCl, { n: 40, seed: 3, speed: 900 }));
          for (const [dx, dy, r] of [[-200, -720, 30], [210, -700, 26], [0, -800, 20]]) s += at({ x: 545 + dx, y: 1300 + dy, s: pop(t, tCl + 0.05) }, sparkle(r, {}));
        }
        return zcam({ zoom, fx: 545, fy: 900 }, s);
      },
    });
  }

  // 5. stop: the bot rolls toward the open front door and the bright street; on "didn't" Dario steps in front.
  {
    const from = n.start('L5') - 0.1, w = W_(from);
    const tDi = w('L5', "didn't"), tRe = w('L5', 'release');
    out.push({
      id: 'stop', from,
      sfx: [[0, 'swish', 0.5], [tDi, 'whoosh', 0.6], [tRe, 'thud', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.08, ease.linear);
        let s = officeSet({ t, floorY: 1262, doorX: null, winX: 300, winY: 600, winW: 440, winH: 440, clock: true });
        // the open front door on the right, sunlight spilling in
        s += at({ x: 900, y: 1262 }, rect(-170, -680, 340, 680, { fill: '#f6f0e4' }) + rect(-150, -660, 300, 660, { fill: '#fff3c4', stroke: 'none' }) +
          path('M-150,-200 L-150,-660 L150,-660 L150,-200 Z', { fill: '#bfe3f2', stroke: 'none' }) + rect(-150, -200, 300, 200, { fill: '#c9c2b2', stroke: 'none' }) +
          rect(-150, -660, 300, 660, {}) + path('M150,-660 L230,-630 L230,-30 L150,0 Z', { fill: '#c9a477' }));
        const roll = ramp(t, 0, tRe + 0.05, ease.out);
        const bx = lerp(300, 600, roll) + shake(t, tRe, 6, 0.3);
        s += at({ x: bx, y: 1300 }, chatBot({ t, face: t > tRe ? 'o' : 'happy', look: t > tRe ? 0.8 : 0.9, roll: roll * 4, glow: 0.6 }));
        const step = ramp(t, tDi - 0.15, tDi + 0.15, ease.out);
        s += at({ x: lerp(1130, 860, step), y: 1352, s: 1.55 }, person(dario, { ...idle(t, 1), face: -0.5, lookX: -0.9, mood: 'determined', armL: step > 0.5 ? 'out' : 'down', armR: step > 0.5 ? 'up' : 'down', stride: step < 1 && step > 0 ? 0.7 : 0 }));
        return zcam({ zoom, fx: 620, fy: 900 }, s);
      },
    });
  }

  // 6. testing: the bot on the bench, an engineer peering with a magnifier; Daniela's clipboard ticks fill in.
  {
    const from = n.start('L6') - 0.08, w = W_(from);
    const tSa = w('L6', 'safety'), tTe = w('L6', 'testing');
    out.push({
      id: 'testing', from,
      sfx: [[tSa, 'tick', 0.7], [tSa + 0.25, 'tick', 0.6], [tTe, 'tick', 0.7]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.05, ease.linear);
        let s = officeSet({ t, floorY: 1262, doorX: null, winX: 780, winY: 560, winW: 460, winH: 420, clock: false, board: true });
        s += at({ x: 230, y: 1290 }, chatBot({ t, face: 'o', look: 0.8, glow: 0.3 }));
        const peer = 0.5 + 0.5 * Math.sin(t * 3);
        s += at({ x: 530, y: 1340, s: 1.45 }, person(team[3], { ...idle(t, 8), face: -0.6, lookX: -1, lookY: -0.2, mood: 'neutral', armL: [-150, -250 + peer * 20], armR: 'hip', lean: -6,
          holdL: at({ x: -20, y: -30, r: -30 }, magnifier(46)) }));
        s += at({ x: 850, y: 1355, s: 1.5 }, person(daniela, { ...idle(t, 4), face: -0.3, lookX: -0.4, lookY: 0.6, mood: 'determined', armL: [-90, -150], armR: [40, -160] }));
        const ticks = ramp(t, tSa - 0.05, tSa + 0.2, ease.linear) + ramp(t, tSa + 0.25, tSa + 0.45, ease.linear) + ramp(t, tTe, tTe + 0.2, ease.linear);
        s += at({ x: 760, y: 1110, r: -8, s: 0.95 }, clipboard({ ticks }));
        return zcam({ zoom, fx: 560, fy: 900 }, s);
      },
    });
  }

  // 7. race: Dario close up, worried; in his thought cloud race cars speed toward a cliff edge.
  {
    const from = n.word('L6', 'and') - 0.05, w = W_(from);
    const tKi = w('L6', 'kick'), tRa = w('L6', 'race');
    out.push({
      id: 'race', from,
      sfx: [[0, 'pop', 0.5], [tKi, 'whoosh', 0.7], [tRa, 'boom', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = officeSet({ t, floorY: 1330, doorX: null, winX: 160, winY: 560, winW: 380, winH: 440, clock: false, board: false });
        const ck = pop(t, 0.05, 0.35);
        const go = ramp(t, tKi - 0.1, tKi + 0.3);
        if (ck > 0) s += at({ x: 590, y: 620, s: ck }, thoughtCloud(360, 260, { tx: -250, ty: 380, seed: 4 }) + at({ y: 0, s: 1.25 }, raceToCliff(t * (0.4 + 2 * go), 1 + 3 * go)));
        if (t > tRa) s += at({ x: 590, y: 620 }, rays(0, 0, 400, 450, 18, C.red, t, 0.35 * (1 - ramp(t, tRa + 0.4, tRa + 0.8))));
        s += at({ x: 290, y: 1480, s: 2.35 }, person(dario, { ...idle(t, 1), legs: false, face: 0.4, lookX: 0.8, lookY: -0.8, mood: t > tKi ? 'worried' : 'neutral', armR: 'chin', armL: 'cross', sweat: t > tRa ? t : 0 }));
        s += at({ x: 540, y: 1335 }, desk(1000, 400, { top: '#c9a477', front: '#a0764e' }));
        return zcam({ zoom, fx: 560, fy: 860, dx: shake(t, tRa, 8, 0.35) }, s);
      },
    });
  }

  // 8. locked: the dust sheet drops over the bot on "Claude"; Daniela walks it into the closet; on "locked" she
  //    shuts the door and the padlock snaps on.
  {
    const from = n.start('L7') - 0.08, w = W_(from);
    const tCl = w('L7', 'Claude'), tSt = w('L7', 'stayed'), tLo = w('L7', 'locked');
    out.push({
      id: 'locked', from,
      sfx: [[tCl - 0.05, 'swish', 0.7], [tSt, 'whoosh', 0.4], [tLo, 'thud', 0.9], [tLo + 0.14, 'tick', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const doorX = 720, open = 1 - ramp(t, tLo - 0.22, tLo, ease.in);
        const sheet = ramp(t, tCl - 0.12, tCl + 0.22, ease.out);
        const into = ramp(t, tSt - 0.3, tLo - 0.25);
        const bx = lerp(470, doorX, into);
        const bot = at({ x: bx - doorX, y: 0, s: 0.9 }, chatBot({ t, face: 'sleepy', glow: 0, on: 0.6, sheet, roll: into * 3 }));
        let s = officeSet({ t, floorY: 1262, doorX: null, winX: 220, winY: 600, winW: 360, winH: 440, clock: false, board: false });
        s += at({ x: doorX, y: 1262 }, closetDoor({ open, w: 340, h: 700, inside: into > 0.6 ? bot : '', lock: pop(t, tLo + 0.08, 0.25) }));
        if (into <= 0.6) s += at({ x: doorX, y: 1262 }, bot);
        // Daniela behind the cart: her arms reach its side while she walks; at the end she swings the door shut
        const dx = Math.min(bx - 255, 450), walking = into > 0.02 && into < 0.98;
        const shut = ramp(t, tLo - 0.3, tLo);
        const reach = [((bx - 140) - dx) / 1.5, -230];
        const doorHand = [((doorX - 170) - dx) / 1.5, -240];
        s += at({ x: dx, y: 1350, s: 1.5 }, person(daniela, { ...idle(t, 4), face: 0.5, lookX: 0.8, mood: 'determined', lean: walking ? 6 : 0,
          armL: into < 0.95 ? [reach[0] - 20, -250] : [lerp(reach[0] - 20, doorHand[0], shut), -250], armR: into < 0.95 ? reach : [lerp(reach[0], doorHand[0], shut), lerp(-230, -240, shut)],
          stride: walking ? Math.sin(t * 13) * 0.8 : 0, bob: walking ? -Math.abs(Math.sin(t * 13)) * 6 : 0 }));
        if (t > tLo) s += at({ x: doorX, y: 1262 - 360 }, rays(0, 0, 220, 260, 14, '#fff6c8', 0, 0.5 * (1 - ramp(t, tLo, tLo + 0.4))));
        return zcam({ zoom, fx: 560, fy: 900, dx: shake(t, tLo, 8, 0.3) }, s);
      },
    });
  }

  // 9. calendar: close on the wall by the locked closet; the calendar page flips from summer to autumn.
  {
    const from = n.start('L8') - 0.08, w = W_(from);
    const tNo = w('L8', 'November');
    out.push({
      id: 'calendar', from,
      sfx: [[tNo - 0.05, 'swish', 0.8], [tNo + 0.25, 'tick', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = officeSet({ t, floorY: 1500, doorX: null, winX: -200, winY: 600, winW: 300, winH: 400, clock: false, board: false });
        s += at({ x: 860, y: 1500 }, closetDoor({ open: 0, w: 340, h: 900, lock: 1 }));
        // cobweb in the closet corner
        s += path('M690,600 Q760,640 790,600 M690,600 Q720,680 690,720 M690,600 L790,700', { sw: 3, stroke: '#fbf8f0', op: 0.8 });
        const fl = ramp(t, tNo - 0.08, tNo + 0.3, ease.inOut);
        s += at({ x: 380, y: 470, s: 1.9 }, seasonCalendar({ kind: 'leaf', prev: 'sun', flip: fl }));
        return zcam({ zoom, fx: 420, fy: 800 }, s);
      },
    });
  }
  return out;
}
