// Shots for L8-L12: launch (control room), orbit, cheer, call, contract, station, loop (back to the poster).
import { W, H, C, INK, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, ease, clamp, lerp, clipRect, rays } from '../../../engine/core.js';
import { person, idle, talk, bubble } from '../../../engine/character.js';
import { poster, controlShot } from './shared.js';
import { spaceSet, officeCorner, islet } from '../props/sets.js';
import { falcon, stage1, stage2, flame, contrail, smokeBank, launchStand, launchTower, capsule, ROCKET } from '../props/rocket.js';
import { zcam, orbitArc, riseLines, contractDoc, station, sweatDrops } from '../props/extras.js';
import { execDesk, deskPhone, wallClock } from '../../../engine/props/office.js';
import { confettiBurst, confettiRain, sparkle } from '../../../engine/props/stagecraft.js';
import { musk, crew } from '../cast.js';

const STAGE_GAP = ROCKET.s1 + ROCKET.inter;

// what the control-room screen shows during the launch: the rocket on the island pad at dusk, lifting off at tLift
function padScreen(t, tLift) {
  const [cd, cid] = clipRect(-390, -232, 780, 464, 8);
  let s = rect(-400, -240, 800, 480, { fill: '#f2b27a', stroke: 'none' }) + rect(-400, 60, 800, 200, { fill: '#2f6f96', stroke: 'none' }) + line(-400, 60, 400, 60, { sw: 5 });
  s += at({ x: 0, y: 120, s: 0.36 }, at({ x: -540, y: -1080 }, islet({ t, padX: 540, padY: 1080 })));
  const up = t > tLift ? Math.pow(t - tLift, 2) * 260 : 0;
  s += at({ x: 0, y: 84, s: 0.3 }, launchTower({ h: 1100, x: 150, arms: 1 - ramp(t, tLift - 0.3, tLift) }) + launchStand());
  // exhaust: a ribbon from the pad up to the nozzle as it climbs, and a smoke bank rolling out over the pad
  if (t > tLift) s += contrail([[0, 84, 1], [0, 84 - up * 0.5, 0.5], [0, 84 - up + 6, 0]], { w0: 5, w1: 26, wave: 0.3, seed: 7, t, sw: 4 });
  if (t > tLift - 0.15) s += at({ y: 86 }, smokeBank(ramp(t, tLift - 0.15, tLift + 0.8, ease.out), { w: 150, h: 40, t, seed: 7 }));
  s += at({ x: 0, y: 66 - up, s: 0.3 }, falcon({ t, flame: t > tLift - 0.1 ? 1 : 0 }));
  return cd + at({ clip: cid }, s);
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 13. launch: the control room on the day. Everyone leans in; on "Liftoff" the rocket on the screen rises.
  {
    const from = n.start('L8') - 0.1, w = W_(from);
    const tSe = w('L8', 'September'), tL = w('L8', 'Liftoff');
    out.push({
      id: 'launch', from,
      sfx: [[tSe, 'tick', 0.4], [tSe + 0.6, 'tick', 0.4], [tSe + 1.2, 'tick', 0.4], [tL - 0.1, 'rise', 0.8]],
      render(t, ctx) {
        const react = t > tL ? 'tense' : 'watch';
        const mk = t > tL ? { mood: 'surprised', mouth: 'o', armL: 'chest', armR: 'chin', lookY: -0.6 } : { mood: 'determined', armL: 'cross', armR: 'chin' };
        const s = controlShot({ t, screen: padScreen(t, tL), react, mk, lean: t > tL ? 4 : 0 });
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.1, ease.linear), fx: 540, fy: 720, dx: shake(t, tL, 5, 0.6) }, s);
      },
    });
  }

  // 14. orbit: "Stage one..." the first stage falls away cleanly, "stage two..." the upper engine lights,
  //     "orbit": it reaches the dashed orbit line, which lights up gold all the way round.
  {
    const from = n.start('L9') - 0.1, w = W_(from);
    const t1 = w('L9', 'one'), t2 = w('L9', 'two'), tO = w('L9', 'orbit');
    out.push({
      id: 'orbit', from,
      sfx: [[t1, 'swish', 0.6], [t2, 'whoosh', 0.6], [tO, 'sparkle', 0.8], [tO + 0.05, 'ding', 0.7]],
      render(t, ctx) {
        let s = spaceSet({ t: t + 12, earthY: 1500, rot: 300 + t * 30 });
        const og = ramp(t, tO, tO + 0.3, ease.out);
        const [ocx, ocy, orr] = [540, 2700, 2100];
        if (og > 0) s += rays(540, 560, 60, 700, 16, '#fff2b0', t * 8, 0.12 * og);
        if (og > 0) s += orbitArc(ocx, ocy, orr, -Math.PI * 0.72, -Math.PI * 0.28, { sw: 30, color: '#fff7d0', dash: '1 0', op: 0.3 * og });
        s += orbitArc(ocx, ocy, orr, -Math.PI * 0.72, -Math.PI * 0.28, { sw: 10 + 4 * og, color: og > 0 ? '#ffd84a' : '#fff2b0', dash: og > 0 ? '1 0' : '6 30' });
        // the stack rises from below; the first stage drops away on "one"
        const rise = ramp(t, 0, tO, ease.out);
        const tip = lerp(1150, 600, rise), bx = lerp(820, 560, ramp(t, 0, tO, ease.inOut));                       // where the top of stage 2 is heading (the orbit line)
        const sc = 0.62;
        const s2y = tip + (ROCKET.s2 + ROCKET.nose) * sc;
        const sepT = Math.max(0, t - t1);
        const s1y = s2y + STAGE_GAP * sc + 30 * sc + sepT * sepT * 420 + sepT * 80;
        // gentle turn along the orbit at the end
        const turnAt = tt => ramp(tt, tO - 0.2, ctx.dur, ease.inOut) * 50, turn = turnAt(t);
        // exhaust ribbon behind the stack until the first stage lets go, then a thin one behind the upper stage
        {
          const BX = tt => lerp(820, 560, ramp(tt, 0, tO, ease.inOut)), TIP = tt => lerp(1150, 600, ramp(tt, 0, tO, ease.out));
          const n1 = tt => [BX(tt), TIP(tt) + (ROCKET.s2 + ROCKET.nose) * sc + STAGE_GAP * sc + 30 * sc + 70 * sc];
          const e1 = Math.min(t, t1), pts = [];
          for (let k = 0; k < 16; k++) { const tt = e1 - k * 0.12; const [px, py] = n1(Math.max(0, tt)); pts.push([px + k * 10, py + (tt < 0 ? -tt * 900 : 0) + k * 30, Math.min(1, (t - tt) / 1.4)]); }
          s += contrail(pts, { w0: 9, w1: 46, wave: 0.3, seed: 5, t, op: 1 - ramp(t, t1, t1 + 0.45) });
        }
        s += at({ x: bx - (t > t1 ? sepT * 30 : 0), y: s1y, s: sc, r: t > t1 ? -sepT * 14 : 0 }, stage1({ t, flame: t < t1 ? 1 : 0 }));
        s += at({ x: bx + turn * 2, y: s2y, s: sc, r: turn }, stage2({ t, nozzleShow: t > t1, flame: t > t2 - 0.05 ? (t > tO + 0.6 ? 0.3 : 1) : 0 }));
        if (og > 0) for (const [dx, dy, r, ph] of [[-200, -60, 40, 0], [190, -110, 30, 1.6], [260, 60, 24, 3]]) s += at({ x: 540 + dx, y: 600 + dy, s: og * (0.8 + 0.2 * Math.sin(t * 6 + ph)) }, sparkle(r, {}));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fx: 540, fy: 820 }, s);
      },
    });
  }

  // 15. cheer: the control room erupts. Confetti on "first", the screen shows the rocket going round the Earth.
  {
    const from = n.start('L10') - 0.1, w = W_(from);
    const tF = w('L10', 'first'), tLq = w('L10', 'liquid');
    out.push({
      id: 'cheer', from,
      sfx: [[0.05, 'cheer', 0.9], [tF, 'pop', 0.5], [tLq, 'sparkle', 0.5]],
      render(t, ctx) {
        const [cd, cid] = clipRect(-390, -232, 780, 464, 8);
        let scr = '';
        for (let i = 0; i < 24; i++) scr += circle(-380 + rnd(i * 3.7) * 760, -220 + rnd(i * 6.3) * 440, 3, { fill: '#fffbe6', stroke: 'none', op: 0.7 });
        scr += circle(0, 10, 150, { fill: '#2f78b4', sw: 6 }) + path('M-90,-60 q40,-40 80,-10 q20,40 -30,60 q-50,0 -50,-50 Z', { fill: '#6fae5a', sw: 5 }) + path('M30,40 q50,-20 80,10 q-10,40 -60,40 Z', { fill: '#6fae5a', sw: 5 });
        scr += ellipse(0, 10, 290, 120, { stroke: '#ffd84a', sw: 7 });
        const a = t * 1.6;
        scr += at({ x: Math.cos(a) * 290, y: 10 + Math.sin(a) * 120, r: (a * 180 / Math.PI) + 180, s: 0.2 }, at({ r: 90 }, stage2({ t, nozzleShow: true })));
        scr = cd + at({ clip: cid }, scr);
        let s = controlShot({ t, screen: scr, react: 'cheer', mk: { mood: 'happy', mouth: 'grin', armL: 'cheer', armR: 'cheer', lookX: -0.2, lookY: 0 }, glow: 1, cheerT: t - 0.05 });
        if (t > tF) s += confettiRain(t - tF, { n: 34, seed: 4 });
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.08, 1.0, ease.out), fx: 540, fy: 760 }, s);
      },
    });
  }

  // 16. call: three months later (a Christmas wreath on the door says December). Musk at his desk; the phone
  //     rings on "NASA".
  {
    const from = n.start('L11') - 0.1, w = W_(from);
    const tN = w('L11', 'NASA'), tAw = w('L11', 'awarded');
    out.push({
      id: 'call', from,
      sfx: [[tN - 0.05, 'ring', 0.8], [tAw + 0.1, 'ring', 0.6], [tAw + 0.5, 'pop', 0.4]],
      render(t, ctx) {
        let s = officeCorner({ t, floorY: 1240 });
        // wreath with a red bow and string lights along the top (December)
        s += at({ x: 820, y: 560 }, circle(0, 0, 120, { stroke: INK, sw: 48 }) + circle(0, 0, 120, { stroke: '#3d6f2e', sw: 36 }) +
          Array.from({ length: 10 }, (_, i) => { const a2 = i * Math.PI / 5; return circle(Math.cos(a2) * 120, Math.sin(a2) * 120, 12, { fill: i % 2 ? C.red : '#ffd84a', sw: 4 }); }).join('') +
          at({ y: 110 }, path('M0,0 c-50,-40 -80,10 -20,16 Z M0,0 c50,-40 80,10 20,16 Z', { fill: C.red, sw: 5 }) + path('M-6,8 l-30,60 M6,8 l30,60', { stroke: C.red, sw: 14 })));
        s += path('M-100,300 Q200,360 540,300 Q880,360 1180,300', { sw: 5 });
        for (let i = 0; i < 9; i++) { const x = 20 + i * 130, y = 300 + 30 * Math.sin((x / 1080) * Math.PI * 2 + 0.6) + 26; s += rect(x - 10, y, 20, 30, { fill: [C.red, '#ffd84a', '#7be36a', C.blue][i % 4], sw: 4, r: 8, op: Math.sin(t * 4 + i) > -0.3 ? 1 : 0.5 }); }
        // Musk at the desk; phone rings on the right
        const ring = t > tN - 0.05;
        const pick = ramp(t, tAw + 0.1, tAw + 0.4, ease.out);
        s += at({ x: 380, y: 1270, s: 1.6 }, person(musk, { ...idle(t, 1), legs: false, face: ring ? 0.5 : 0.1, lookX: ring ? 0.9 : 0, lookY: ring ? 0.3 : 0.5, mood: ring ? 'surprised' : 'sad', armL: [-112, -56], armR: pick > 0 ? [lerp(112, 230, pick), lerp(-56, -320, pick)] : [112, -56] }));
        s += at({ x: 540, y: 1190 }, execDesk(1100, 340, { top: '#8a6a4a', front: '#6e5238', inlay: '#5a4430' }));
        const jig = ring && pick < 1 ? Math.sin(t * 50) * 6 : 0;
        s += at({ x: 820 + jig, y: 1150 }, deskPhone({ lifted: pick }));
        if (ring && pick < 1) for (let i = 0; i < 3; i++) { const ph = ((t - tN) * 2 + i / 3) % 1; s += path(`M${880 + 40 * ph},${1020 - 30 * ph} q30,30 0,60`, { sw: 6, op: 1 - ph }) + path(`M${760 - 40 * ph},${1020 - 30 * ph} q-30,30 0,60`, { sw: 6, op: 1 - ph }); }
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.08, ease.linear), fx: 560, fy: 860 }, s);
      },
    });
  }

  // 17. contract: the contract slaps down in front of a delighted Musk, $1.6 BILLION; he blurts out his reply.
  {
    const from = n.word('L11', '$1.6') - 0.5, w = W_(from);
    const tB = w('L11', '$1.6'), tC = w('L11', 'contract');
    out.push({
      id: 'contract', from,
      sfx: [[tB - 0.15, 'whoosh', 0.6], [tB, 'stamp', 0.9], [tB + 0.1, 'cash', 0.8], [tC + 0.3, 'pop', 0.5]],
      render(t, ctx) {
        let s = rect(-300, -300, W + 600, H + 600, { fill: '#f6c945', stroke: 'none' });
        s += rays(540, 760, 0, 1500, 18, '#ffe08a', t * 6, 1);
        const dk = ramp(t, tB - 0.2, tB, ease.in);
        const hit = t > tB;
        s += at({ x: 320, y: 1500, s: 1.9 }, person(musk, { ...idle(t, 1), legs: false, face: 0.35, lookX: 0.7, lookY: -0.2, mood: hit ? 'happy' : 'surprised', mouth: hit ? 'grin' : 'o', talk: t > tC + 0.3 ? talk(t, 2) : 0, armL: hit ? 'cheer' : 'down', armR: hit ? [95, -368] : 'down', blush: hit }));
        // the contract drops in from above
        s += at({ x: 740, y: lerp(-500, 760, dk), r: lerp(-20, 5, dk), s: hit ? 1 + 0.06 * Math.sin(clamp((t - tB) / 0.3) * Math.PI) : 1 }, contractDoc({ w: 480, h: 500, title: 'NASA CONTRACT', amount: '$1.6 BILLION', sig: ramp(t, tB + 0.3, tB + 0.9), seal: pop(t, tB + 0.1, 0.3) }));
        const bk = pop(t, tC + 0.3, 0.3);
        if (bk > 0) s += at({ x: 330, y: 430, s: bk }, bubble('I love you guys!', 0, 0, { size: 62, tx: -20, ty: 150 }));
        if (hit) s += at({ x: 540, y: 600 }, confettiBurst(t - tB, { n: 36, seed: 8, speed: 1200 }));
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fx: 540, fy: 860, dy: shake(t, tB, 12, 0.35) }, s);
      },
    });
  }

  // 18. station: twelve cargo capsules pop up in a line on "twelve" and fly one after another to the space station.
  {
    const from = n.word('L11', 'twelve') - 0.12, w = W_(from);
    const t12 = w('L11', 'twelve'), tF = w('L11', 'flights');
    out.push({
      id: 'station', from,
      sfx: [[t12, 'pop', 0.5], [t12 + 0.2, 'pop', 0.5], [t12 + 0.4, 'pop', 0.5], [t12 + 0.6, 'pop', 0.5], [tF, 'whoosh', 0.6], [tF + 0.5, 'ding', 0.6]],
      render(t, ctx) {
        let s = spaceSet({ t: t + 20, earthY: 1520, rot: 500 + t * 25 });
        s += at({ x: 600, y: 520, s: 0.9, r: -4 + Math.sin(t) * 1.5 }, station({ t }));
        // twelve capsules in a curving queue from the Earth up to the station
        for (let i = 0; i < 12; i++) {
          const k = pop(t, t12 + i * 0.07, 0.25);
          if (k <= 0) continue;
          const u = i / 11;
          let x = lerp(120, 900, u), y = lerp(1180, 820, u) - Math.sin(u * Math.PI) * 120;
          // after "flights" they move up the queue into the station, one by one
          const go = ramp(t, tF + i * 0.08, tF + i * 0.08 + 0.7, ease.in);
          x = lerp(x, 600, go); y = lerp(y, 560, go);
          if (go >= 1) continue;
          s += at({ x, y, s: k * 0.5 * (1 - go * 0.6), r: 20 - u * 30 }, capsule({}) + (go > 0 ? at({ y: 40 }, flame(1, t + i, { w: 70, len: 120 })) : ''));
        }
        return zcam({ zoom: tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear), fx: 540, fy: 820 }, s);
      },
    });
  }

  // 19. loop: back on the beach, a slow pull back that ends exactly on the poster (frame 0).
  {
    const from = n.start('L12') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0.1, 'whoosh', 0.4]],
      render(t, ctx) {
        const end = ctx.dur - 0.12;
        if (t >= end) return poster({ clock: 0 });
        const zoom = tween(t, 0, end, 1.14, 1.0, ease.inOut);
        return zcam({ zoom, fx: 540, fy: 820 }, poster({ clock: t - end }));
      },
    });
  }
  return out;
}
