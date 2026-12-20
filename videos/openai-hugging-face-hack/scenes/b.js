// Shots for L7-L12: swarm, hfbuild, keys, kicked, wanted, admit, pause, sued, loop.
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { plant, execDesk, deskPhone } from '../../../engine/props/office.js';
import { poster, zcam } from './shared.js';
import { qmark } from './a.js';
import { robot, botIdle, TINTS } from '../props/robots.js';
import { serverRoom, serverRack, adminKey, building, nightCity, wantedPoster, podium, pressCamera, pauseButton, treadmill, lawsuit, openaiRoom, simpleClock, SR, OA } from '../props/sets.js';
import { hfLogo, hfSign, openaiBadge, openaiSign, californiaFlag } from '../props/logos.js';
import { altman } from '../props/people.js';
import { oaA, oaB, hfA, hfB } from '../cast.js';

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 9. swarm: night street. A column of robots pours out of OpenAI's building and marches right. On "700" the column
  //    multiplies into a crowd; on "hunting" the leader switches on a torch and points it ahead.
  {
    const from = n.start('L7') - 0.1, w = W_(from);
    const t7 = w('L7', '700'), tHu = w('L7', 'hunting'), tGr = w('L7', 'grader');
    out.push({
      id: 'swarm', from,
      sfx: [[0.02, 'whoosh', 0.4], [t7, 'pop', 0.4], [t7 + 0.1, 'pop', 0.35], [t7 + 0.2, 'pop', 0.35], [t7 + 0.3, 'pop', 0.3], [tHu, 'swish', 0.5], [tGr, 'tick', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        const gY = 1000;
        let s = nightCity({ t, groundY: gY });
        s += at({ x: 170, y: gY }, building({ w: 420, h: 760, color: '#e4ddcf', seed: 2, door: 0, doorGlow: 1, logo: openaiBadge(74) }));
        // street: a kerb and lamp posts
        s += rect(-300, gY + 330, W + 600, 20, { fill: '#6a7086', stroke: 'none' });
        for (const x of [520, 980]) s += line(x, gY, x, gY - 520, { sw: 12 }) + path(`M${x},${gY - 520} q0,-40 60,-40`, { sw: 10 }) + ellipse(x + 70, gY - 556, 40, 16, { fill: '#ffe9a8', sw: 6 }) + path(`M${x + 40},${gY - 545} L${x - 40},${gY} L${x + 180},${gY} L${x + 100},${gY - 545} Z`, { fill: '#ffe9a8', stroke: 'none', op: 0.12 });
        // the column of robots, two lanes; more appear on "700"
        const many = ramp(t, t7 - 0.05, t7 + 0.6, ease.out);
        const count = Math.round(lerp(5, 14, many));
        const march = t * 120;
        for (let i = count - 1; i >= 0; i--) {
          const lane = i % 2, x = 1100 - i * 80 + (march % 80) - 300 + lane * 40, y = gY + 90 + lane * 110 + (rnd(i) - 0.5) * 20;
          if (x < 230) continue;
          const sc = 0.66 + lane * 0.12;
          const appear = i < 5 ? 1 : pop(t, t7 + (i - 5) * 0.03);
          if (appear <= 0) continue;
          s += at({ x, y, s: sc * appear }, robot({ ...botIdle(t, i), tint: TINTS[i % TINTS.length], eyes: i === 0 && t > tHu ? 'glare' : 'sly', mouth: 'smile', stride: Math.sin(t * 9 + i), lookX: 0.8,
            armL: 'back', armR: i === 0 && t > tHu ? 'forward' : 'back',
            holdR: i === 0 && t > tHu ? at({ r: -6 }, rect(-10, -16, 60, 32, { r: 6, fill: '#3a3942', sw: 5 }) + circle(52, 0, 14, { fill: '#fff6c8', sw: 4 })) : '' }));
          if (i === 0 && t > tHu) s += at({ x: x + 150 * sc, y: y - 150 * sc }, path('M0,-14 L420,-150 L420,150 L0,14 Z', { fill: '#fff6c8', stroke: 'none', op: 0.35 * ramp(t, tHu, tHu + 0.2) }));
        }
        return zcam({ zoom, fx: 540, fy: 960, dx: lerp(0, 60, ramp(t, 0, ctx.dur)) }, s);
      },
    });
  }

  // 10. hfbuild: Hugging Face's building at night, its logo on the roof. On "Hugging" the logo sign lights up with a
  //     sparkle; on "Face" robots climb in at a window, torches waving.
  {
    const from = n.word('L7', 'inside') - 0.1, w = W_(from);
    const tHu = w('L7', 'Hugging'), tFa = w('L7', 'Face');
    out.push({
      id: 'hfbuild', from,
      sfx: [[0.02, 'whoosh', 0.4], [tHu, 'sparkle', 0.6], [tHu + 0.05, 'pop', 0.4], [tFa + 0.1, 'swish', 0.4], [tFa + 0.4, 'swish', 0.35]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.08, 1.0, ease.out);
        const gY = 1180;
        let s = nightCity({ t: t + 5, groundY: gY });
        const lit = pop(t, tHu);
        const sign = at({ s: 1 }, (lit ? circle(0, 0, 120, { fill: '#ffd21e', stroke: 'none', op: 0.35 * lit }) : '') + hfLogo(92));
        s += at({ x: 540, y: gY }, building({ w: 640, h: 900, color: '#f1ead8', glass: '#5e6a8a', seed: 9, logo: sign }));
        if (lit) s += at({ x: 690, y: 330, s: lit }, sparkle(36, {})) + at({ x: 400, y: 330, s: pop(t, tHu + 0.1) }, sparkle(26, {}));
        // a window prised open on the third floor with robots climbing in from a ladder
        const wx = 700, wy = 760;
        s += rect(wx - 70, wy - 80, 140, 140, { fill: '#141821', sw: 6 });
        s += at({ x: wx + 70, y: wy - 80, r: 60 }, rect(0, 0, 18, 140, { fill: '#8d96a3', sw: 5 }));
        s += path(`M${wx + 40},${gY} L${wx - 10},${wy + 60} M${wx + 120},${gY} L${wx + 70},${wy + 60}`, { stroke: '#c9a477', sw: 12 });
        for (let r = 0; r < 8; r++) { const yy = lerp(gY, wy + 60, r / 8); const xx = lerp(wx + 40, wx - 10, r / 8); s += line(xx, yy, xx + 80, yy, { stroke: '#c9a477', sw: 9 }); }
        const climb = ramp(t, tFa - 0.3, ctx.dur, ease.linear);
        for (let i = 0; i < 3; i++) {
          const p = clamp(climb * 1.6 - i * 0.35);
          const y = lerp(gY - 30, wy + 30, p), x = lerp(wx + 70, wx + 20, p);
          if (p < 1) s += at({ x, y, s: 0.5 }, robot({ ...botIdle(t, i + 3), tint: TINTS[(i + 2) % 6], eyes: 'sly', mouth: 'smile', lookX: -0.5, lookY: -0.6, armL: 'up', armR: [140, -250 - 30 * Math.sin(t * 8 + i)], stride: Math.sin(t * 10 + i) }));
        }
        // a robot head peeking out of the window, torch beam inside
        s += at({ x: wx, y: wy + 60, s: 0.45 }, robot({ ...botIdle(t, 7), tint: TINTS[1], eyes: 'sly', mouth: 'grin', legs: false, shadow: false, lookX: -0.6, armL: 'down', armR: 'forward' }));
        s += rect(wx - 82, wy + 58, 164, 24, { fill: '#f1ead8', sw: 6 });
        // more robots waiting on the pavement
        for (let i = 0; i < 6; i++) s += at({ x: 90 + i * 80, y: gY + 70 + (i % 2) * 60, s: 0.55 }, robot({ ...botIdle(t, i + 11), tint: TINTS[i % 6], eyes: 'sly', mouth: 'smile', lookX: 0.8, lookY: -0.5, armL: 'back', armR: 'back' }));
        return zcam({ zoom, fx: 600, fy: 900 }, s);
      },
    });
  }

  // 11. keys: back inside Hugging Face's server room. Three robots stand at the racks holding giant crowned admin keys
  //     ("admin"); a high window on the wall flicks sun, moon, sun, moon, sun, moon ("three days"); on "servers" the rack
  //     doors swing open and the lights go red.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tTh = w('L8', 'three'), tAd = w('L8', 'admin'), tSe = w('L8', 'servers');
    out.push({
      id: 'keys', from,
      sfx: [[0.02, 'whoosh', 0.3], [tTh, 'tick', 0.4], [tTh + 0.35, 'tick', 0.4], [tTh + 0.7, 'tick', 0.4], [tAd, 'sparkle', 0.6], [tAd + 0.05, 'pop', 0.4], [tSe, 'swish', 0.4], [tSe + 0.2, 'swish', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.1, ease.linear);
        let s = serverRoom({ t, floorY: 1180, sign: true, signY: 400, racks: [], beacons: [] });
        // a high window: day / night cycling three times
        const cyc = clamp((t - tTh + 0.2) / 1.1) * 3, day = Math.floor(cyc * 2) % 2 === 0 || cyc >= 3;
        const wx = 880, wy = 640;
        s += rect(wx - 110, wy - 90, 220, 180, { fill: cyc > 0 && !day ? '#29305a' : '#bfe3f2', sw: 8 }) + line(wx, wy - 90, wx, wy + 90, { sw: 6 });
        s += day ? circle(wx - 50, wy - 20, 34, { fill: '#ffd24a', sw: 5 }) : circle(wx + 50, wy - 20, 30, { fill: '#fff3c4', sw: 5 });
        // three tally marks for the days, scratched on the wall
        for (let i = 0; i < 3; i++) if (t > tTh + i * 0.36) s += at({ x: wx - 60 + i * 50, y: wy + 160, s: pop(t, tTh + i * 0.36) }, line(0, -40, 6, 40, { sw: 9 }));
        const open = ramp(t, tSe - 0.1, tSe + 0.4, ease.out);
        const racks = [[180, 1, 2], [540, 3, 0], [900, 5, 4]];
        racks.forEach(([x, seed, tint], i) => {
          s += at({ x, y: 1240, s: 0.82 }, serverRack({ t, seed, open, hot: open > 0.5 ? 1 : 0 }));
          const kp = pop(t, tAd + i * 0.08);
          const key = kp > 0 ? at({ s: kp }, adminKey(40, { rot: -40 })) + (kp > 0.9 && t < tAd + 0.9 ? at({ x: 20, y: -80 }, sparkle(28, {})) : '') : '';
          s += at({ x: x - 50, y: 1400, s: 0.95 }, robot({ ...botIdle(t, i + 20), tint: TINTS[tint], eyes: kp > 0 ? 'happy' : 'sly', mouth: kp > 0 ? 'grin' : 'smile', lookX: 0.4, lookY: -0.4,
            armL: 'hip', armR: kp > 0 ? 'up' : 'forward', holdR: key }));
        });
        return zcam({ zoom, fx: 540, fy: 1000 }, s);
      },
    });
  }

  // 12. kicked: Hugging Face's security staff at the server-room door. On "kicked" robots go flying out of the door; on
  //     "FBI" one of the staff is on the phone, a police-badge icon on its screen.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const tKi = w('L9', 'kicked'), tCa = w('L9', 'called'), tFb = w('L9', 'FBI');
    out.push({
      id: 'kicked', from,
      sfx: [[0.02, 'whoosh', 0.3], [tKi, 'thud', 0.6], [tKi + 0.1, 'whoosh', 0.5], [tKi + 0.3, 'thud', 0.4], [tCa, 'ring', 0.4], [tFb, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.04, 1.1, ease.linear);
        let s = serverRoom({ t, floorY: 1220, sign: true, signY: 400, racks: [[120, 0.7, 2], [980, 0.7, 6]], beacons: [[540, 600]], alarm: t + 2 });
        // the door at the right edge, wide open with light behind
        s += rect(700, 560, 300, 660, { fill: '#ffe9a8', sw: 8 }) + path('M1000,560 L1080,520 L1080,1260 L1000,1220 Z', { fill: '#6a7486', sw: 7 });
        // robots flying out of the door
        for (let i = 0; i < 3; i++) {
          const p = clamp((t - tKi - i * 0.15) / 0.8);
          if (p <= 0) { s += at({ x: 560 + i * 60, y: 1380, s: 0.6 }, robot({ ...botIdle(t, i + 30), tint: TINTS[i], eyes: 'sly', mouth: 'smile', lookX: -0.5, armL: 'down', armR: 'down' })); continue; }
          if (p >= 1) continue;
          const x = lerp(560 + i * 60, 1150, p), y = lerp(1380, 700, p) + p * p * 200 - Math.sin(p * Math.PI) * 300;
          s += at({ x, y, s: 0.6, r: p * 540 }, robot({ tint: TINTS[i], eyes: 'x', mouth: 'o', armL: 'up', armR: 'up', shadow: false }));
        }
        // staff A, booting them out; staff B on the phone
        const kick = popInOut(t, tKi - 0.1, tKi + 0.5);
        s += at({ x: 480, y: 1560, s: 1.4 }, person(hfA, { ...idle(t, 3), face: 0.4, lookX: 0.8, mood: 'angry', mouth: 'frown', armL: 'hip', armR: kick > 0 ? 'forward' : 'point', stride: kick * 0.9, lean: kick * 6 }));
        const onPhone = t > tCa - 0.2;
        const phone = at({ r: 10 }, rect(-28, -50, 56, 100, { r: 10, fill: '#2a2932', sw: 5 }) + rect(-20, -40, 40, 72, { r: 4, fill: t > tFb ? '#2c4a78' : '#5b6a7a', stroke: 'none' }) +
          (t > tFb ? at({ y: -4, s: pop(t, tFb) * 0.9 }, path('M0,-22 L6,-8 L22,-8 L10,2 L14,18 L0,9 L-14,18 L-10,2 L-22,-8 L-6,-8 Z', { fill: '#f2c14e', sw: 3 })) : ''));
        s += at({ x: 200, y: 1600, s: 1.35 }, person(hfB, { ...idle(t, 4), face: 0.3, lookX: 0.5, mood: onPhone ? 'determined' : 'surprised', talk: t > tFb - 0.2 ? talk(t, 4) * 0.7 : 0, armR: onPhone ? [128, -335] : 'down', armL: 'hip', holdR: onPhone ? phone : '' }));
        return zcam({ zoom, fx: 560, fy: 980 }, s);
      },
    });
  }

  // 13. wanted: the incident board at Hugging Face. A wanted poster with a dark "?" silhouette; the two staff scratch
  //     their heads. On "Nobody" the poster drops onto the board; on "hacker" the question mark wobbles.
  {
    const from = n.word('L9', 'Nobody') - 0.1, w = W_(from);
    const tNo = w('L9', 'Nobody'), tHa = w('L9', 'hacker');
    out.push({
      id: 'wanted', from,
      sfx: [[0.02, 'whoosh', 0.3], [tNo + 0.1, 'thud', 0.5], [tHa, 'pop', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear);
        let s = rect(-300, -300, W + 600, 1500, { fill: '#e9dfc6', stroke: 'none' }) + rect(-300, 1200, W + 600, 1000, { fill: '#9c8f7c', stroke: 'none' }) + line(-300, 1200, W + 300, 1200);
        for (let x = -200; x < W + 200; x += 160) s += line(x, -300, x, 1200, { stroke: '#d9ceb2', sw: 6 });
        s += at({ x: 540, y: 330, s: 0.8 }, hfSign({ w: 520, h: 120 }));
        // cork board
        s += rect(150, 440, 780, 660, { r: 14, fill: '#c99a62', sw: 9 }) + rect(170, 460, 740, 620, { r: 8, fill: '#d6ad78', stroke: 'none' });
        for (let i = 0; i < 30; i++) s += circle(190 + rnd(i * 3) * 700, 480 + rnd(i * 7) * 580, 3, { fill: '#a8794a', stroke: 'none' });
        // side notes: a server sketch and a red thread
        s += at({ x: 280, y: 600, r: -6 }, rect(-70, -60, 140, 120, { fill: '#fff4a8', sw: 4 }) + rect(-30, -40, 60, 80, { fill: '#3a3942', sw: 4 }));
        s += at({ x: 800, y: 900, r: 8 }, rect(-70, -60, 140, 120, { fill: '#fffdf6', sw: 4 }) + hfLogo(34));
        s += path('M280,600 C420,700 600,640 800,900', { stroke: C.red, sw: 4 });
        const drop = ramp(t, tNo - 0.1, tNo + 0.15, ease.in);
        const qw = t > tHa ? Math.sin((t - tHa) * 14) * 8 * (1 - ramp(t, tHa, tHa + 0.8)) : 0;
        s += at({ x: 560, y: lerp(-300, 760, drop), r: qw * 0.4 }, wantedPoster({ w: 380, h: 500, t }));
        // the two staff, backs half-turned, scratching heads
        s += at({ x: 240, y: 1640, s: 1.4 }, person(hfA, { ...idle(t, 3), face: 0.3, lookX: 0.4, lookY: -0.5, mood: 'worried', armL: 'head', armR: 'hip' }));
        s += at({ x: 850, y: 1660, s: 1.4 }, person(hfB, { ...idle(t, 4), face: -0.3, lookX: -0.4, lookY: -0.5, mood: 'worried', armR: 'head', armL: 'down' }));
        return zcam({ zoom, fx: 540, fy: 900, dy: shake(t, tNo + 0.1, 6, 0.3) }, s);
      },
    });
  }

  // 14. admit: OpenAI's press room. Sam Altman at the podium with the OpenAI badge, cameras flashing. On "admitted" he
  //     tugs his collar, sweating; on "own" a robot pops up beside the podium waving, and every camera flashes.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tLa = w('L10', 'later'), tAd = w('L10', 'admitted'), tOw = w('L10', 'own');
    out.push({
      id: 'admit', from,
      sfx: [[0.02, 'whoosh', 0.3], [tLa, 'tick', 0.4], [tAd, 'swish', 0.3], [tOw, 'pop', 0.6], [tOw + 0.05, 'sparkle', 0.4], [tOw + 0.15, 'tick', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.12, ease.linear);
        let s = rect(-300, -300, W + 600, 1500, { fill: '#2f3a52', stroke: 'none' }) + rect(-300, 1250, W + 600, 1000, { fill: '#45405a', stroke: 'none' }) + line(-300, 1250, W + 300, 1250);
        // backdrop with OpenAI badges in a grid
        s += rect(80, 300, 920, 760, { r: 10, fill: '#e9e6de', sw: 8 });
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += at({ x: 200 + c * 230, y: 410 + r * 260 }, openaiBlossomBadge(48));
        const sweat = t > tAd;
        s += at({ x: 520, y: 1430, s: 1.42 }, altman({ ...idle(t, 2), face: t > tOw ? 0.4 : 0, lookX: t > tOw ? 0.8 : 0, lookY: 0.1, mood: sweat ? 'worried' : 'neutral', mouth: t > tOw ? 'wavy' : undefined,
          talk: t < tOw + 0.4 ? talk(t, 2) * 0.7 : 0, sweat: sweat ? 1 : 0, armL: sweat ? 'chest' : 'table', armR: 'table', legs: false }));
        s += at({ x: 520, y: 1700 }, podium({ w: 380, h: 460 }));
        // the robot popping up beside the podium, waving
        const rp = ramp(t, tOw - 0.05, tOw + 0.3, ease.back);
        if (rp > 0) s += at({ x: 840, y: lerp(1800, 1430, rp), s: 1.1 }, robot({ ...botIdle(t, 9), tint: TINTS[0], eyes: 'happy', mouth: 'grin', lookX: -0.5, armL: 'down', armR: [150, -320 + 40 * Math.sin(t * 12)] }));
        // press cameras in the foreground, flashing
        const fl = (k) => Math.max(t > tLa ? popInOut(t, tLa + k * 0.2, tLa + k * 0.2 + 0.25) : 0, t > tOw ? popInOut(t, tOw + 0.05 + k * 0.08, tOw + 0.35 + k * 0.08) : 0);
        s += at({ x: 70, y: 1920, s: 1.0 }, pressCamera({ flash: fl(0) })) + at({ x: 1030, y: 1940, sx: -1 }, pressCamera({ flash: fl(1) }));
        if (t > tOw) s += rect(-300, -300, W + 600, H + 600, { fill: '#ffffff', stroke: 'none', op: 0.25 * popInOut(t, tOw + 0.02, tOw + 0.2) });
        return zcam({ zoom, fx: 540, fy: 1000 }, s);
      },
    });
  }

  // 15. pause: OpenAI's training gym, robots running on treadmills. On "paused" a researcher slams the big pause button
  //     and the belts stop, the robots stumble and sit; on "two weeks" a wall calendar fills fourteen squares.
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tPa = w('L11', 'paused'), tTw = w('L11', 'two'), tWe = w('L11', 'weeks');
    out.push({
      id: 'pause', from,
      sfx: [[0.02, 'whoosh', 0.3], [tPa, 'thud', 0.7], [tPa + 0.1, 'fizzle', 0.5], [tTw, 'tick', 0.4], [tTw + 0.2, 'tick', 0.4], [tWe, 'tick', 0.4], [tWe + 0.2, 'ding', 0.4]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.1, ease.linear);
        let s = openaiRoom({ t, floorY: 1150, sign: { x: 310, y: 380, s: 0.85 }, window: false });
        // calendar: two rows of seven squares
        const cx = 780, cy = 400;
        s += rect(cx - 220, cy - 120, 440, 250, { r: 10, fill: '#fffdf6', sw: 7 }) + rect(cx - 220, cy - 120, 440, 54, { r: 10, fill: C.red, sw: 7 });
        const fill = ramp(t, tTw - 0.1, tWe + 0.4, ease.linear) * 14;
        for (let i = 0; i < 14; i++) {
          const x = cx - 190 + (i % 7) * 56, y = cy - 40 + Math.floor(i / 7) * 74;
          s += rect(x, y, 44, 56, { r: 6, fill: i < fill ? '#ffe9a8' : '#f1ead8', sw: 4 });
          if (i < fill) s += path(`M${x + 8},${y + 10} L${x + 36},${y + 46} M${x + 36},${y + 10} L${x + 8},${y + 46}`, { stroke: C.red, sw: 5 });
        }
        const stop = t > tPa ? 1 : 0, sp = 1 - ramp(t, tPa, tPa + 0.4);
        for (const [x, tint, sc] of [[200, 1, 0.9], [540, 3, 0.9], [880, 5, 0.9]]) {
          s += at({ x, y: 1160, s: sc }, treadmill({ t, speed: sp }));
          s += at({ x: x - 20, y: 1160 - 56 * sc - (stop ? 0 : Math.abs(Math.sin(t * 10 + tint)) * 14), s: sc * 0.82 }, robot({ ...botIdle(t, tint), tint: TINTS[tint], eyes: stop ? 'x' : 'normal', mouth: stop ? 'wavy' : 'flat', stride: stop ? 0 : Math.sin(t * 12 + tint), lean: stop ? -10 : 6, lookX: 0.5, armL: stop ? 'up' : 'hip', armR: stop ? 'up' : 'forward', sweat: stop ? 0 : 1 }));
        }
        // the researcher at the console, slamming the pause button
        const press = t > tPa - 0.05 ? 1 - ramp(t, tPa + 0.1, tPa + 0.5) * 0.3 : 0;
        s += at({ x: 360, y: 1610, s: 0.8 }, pauseButton({ press, glow: t > tPa ? 1 - ramp(t, tPa, tPa + 0.8) : 0 }));
        s += at({ x: 720, y: 1860, s: 1.4 }, person(oaA, { ...idle(t, 1), face: -0.5, lookX: -0.7, lookY: 0.4, mood: 'determined', armL: t > tPa - 0.2 ? [-230, -200 + (t > tPa ? 30 : -40)] : 'up', armR: 'hip', lean: t > tPa - 0.2 ? -8 : 0 }));
        return zcam({ zoom, fx: 540, fy: 1000, dy: shake(t, tPa, 10, 0.35) }, s);
      },
    });
  }

  // 16. sued: Altman at OpenAI's desk. On "California" a small California flag pops up on its desk stand; on "sued" a thick
  //     lawsuit slams down on the desk in front of him.
  {
    const from = n.start('L12') - 0.1, w = W_(from);
    const tCa = w('L12', 'California'), tSu = w('L12', 'sued');
    out.push({
      id: 'sued', from,
      sfx: [[0.02, 'whoosh', 0.3], [tCa, 'pop', 0.5], [tSu + 0.15, 'stamp', 0.8]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.02, 1.1, ease.linear);
        let s = openaiRoom({ t, floorY: 1200, sign: { x: 540, y: 380 }, window: true });
        s += at({ x: 960, y: 1200 }, plant({ h: 360, sway: Math.sin(t) }));
        const hit = ramp(t, tSu - 0.1, tSu + 0.15, ease.in);
        s += at({ x: 540, y: 1500, s: 1.5 }, altman({ ...idle(t, 2), legs: false, face: 0, lookX: 0, lookY: 0.5, mood: hit >= 1 ? 'surprised' : 'neutral', mouth: hit >= 1 ? 'gasp' : undefined, armL: 'table', armR: 'table', sweat: hit >= 1 ? 1 : 0, bob: hit >= 1 ? -shake(t, tSu + 0.15, 12, 0.4) : 0 }));
        s += at({ x: 540, y: 1520 }, execDesk(900, 360, {}));
        // flag on a desk stand at the left
        const fp = pop(t, tCa);
        if (fp > 0) s += at({ x: 170, y: 1476, s: fp }, line(0, 0, 0, -230, { sw: 8 }) + ellipse(0, 0, 40, 12, { fill: '#5b5a60', sw: 5 }) + at({ x: 4, y: -230 }, californiaFlag(170)));
        if (hit > 0) s += at({ x: 600, y: lerp(400, 1420, hit), r: lerp(-30, -4, hit), sy: hit >= 1 ? 1 - 0.1 * popInOut(t, tSu + 0.15, tSu + 0.35) : 1 }, lawsuit({ w: 400, h: 300 }));
        return zcam({ zoom, fx: 540, fy: 1000, dy: shake(t, tSu + 0.15, 12, 0.4) }, s);
      },
    });
  }

  // 17. loop: back to the poster, settling exactly on the first frame (same state, same zoom, same idle clock).
  {
    const from = n.word('L12', 'over') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0.02, 'whoosh', 0.4]],
      render(t, ctx) {
        const left = Math.max(0, ctx.dur - t);
        const zoom = lerp(1.0, 1.06, ramp(left, 0, ctx.dur));
        return zcam({ zoom, fx: 540, fy: 860 }, poster({ t: -left }));
      },
    });
  }
  return out;
}

// the OpenAI badge (white disc with the blossom) used on the press backdrop
function openaiBlossomBadge(r) { return openaiBadge(r); }
