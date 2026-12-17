// "Nvidia's Worst Screen Share": the legal shots. court (L8), sue (L9), deny (L10), jury + settle (L11).
import { W, H, C, INK, zoomAt, at, tween, ramp, keys, pop, popInOut, shake, wob, rnd, ease, clamp, lerp, bg, rect, circle, ellipse, line, path, poly, flat, text, textBlock, rays } from '../../../engine/core.js';
import { person, idle, talk, bubble, nameTag } from '../../../engine/character.js';
import { stamp } from '../../../engine/props/basics.js';
import { labelTag, sparkle, wallCalendar, spotBeam } from '../../../engine/props/stagecraft.js';
import { bill, MONEY } from '../../../engine/props/money.js';
import { UI } from '../props/call.js';
import { CT, panelWall, judgeBench, gavel, soundBlock, scales, juryBox, lawsuit, standFlag } from '../props/court.js';
import { engineer, judgeDE, judgeUS, lawyer, spokes } from '../cast.js';
import { nvidiaEye, nvidiaLogo, valeoLogo, deFlag } from '../props/logos.js';

const push = (zoom, fx, fy, ...kids) => zoomAt({ zoom, fx, fy }, ...kids);
const slam = (t, t0) => keys(t, [[t0 - 0.35, -40], [t0 - 0.05, 30, ease.out], [t0, -30, ease.in], [t0 + 0.25, -20]]);

// ---------------------------------------------------------------- 8. COURT (Germany)
function drawCourt(t, w) {
  const tY = w('L8', '2023'), tG = w('L8', 'German'), tC = w('L8', 'convicted');
  const z = tween(t, 0, 3.1, 1.0, 1.06, ease.linear), sk = shake(t, tC, 16, 0.4);
  let s = bg(CT.wall) + panelWall(-200, 1230, { rail: 760 });
  // a round window and a clock on the upper wall
  s += at({ x: 170, y: 430 }, circle(0, 0, 110, { fill: '#bfe3f2' }) + line(-110, 0, 110, 0, { sw: 6 }) + line(0, -110, 0, 110, { sw: 6 }) + circle(0, 0, 110, { sw: 14, stroke: CT.woodDark }));
  s += at({ x: 920, y: 420 }, scales({ h: 200, tip: Math.sin(t * 2) * 0.3 }));
  const FY = 1230;
  s += rect(-60, FY, W + 120, H, { fill: '#7a5a40', stroke: 'none' }) + line(-60, FY, W + 60, FY);
  // the judge behind the bench with a gavel; it comes down on "convicted"
  const gA = keys(t, [[0, 10], [tC - 0.35, 35, ease.out], [tC, -30, ease.in], [tC + 0.3, -20]]);
  const BX = 540, BY = 1060;
  const gHand = [150, -280];
  s += at({ x: BX, y: BY - 20, s: 1.35 }, person(judgeDE, { ...idle(t, 6), legs: false, shadow: false, mood: t > tC - 0.1 ? 'angry' : 'neutral', talk: t > tG - 0.2 && t < tC + 0.4 ? talk(t, 6) * 0.6 : 0, armL: 'table', armR: gHand, holdR: at({ s: 0.8 / 1.35 }, gavel({ ang: gA })) }));
  s += at({ x: BX, y: BY }, judgeBench(780, 300));
  s += at({ x: BX + 375, y: BY - 300, sx: -1, sy: 1 }, deFlag({ t, pole: 170, w: 120, h: 78 }));
  s += at({ x: BX + 250, y: BY - 296 }, soundBlock());
  // the engineer, standing in front, head down
  s += at({ x: 175, y: FY - 25, s: 1.15 }, person(engineer, { ...idle(t, 4), face: 0.5, lookY: 0.5, lookX: 0.4, mood: 'sad', armL: 'down', armR: 'down', tilt: 6, sweat: t }));
  let out = at({ x: sk * 0.5, y: sk }, push(z, 540, 800, s));
  // impact lines at the gavel
  const hit = popInOut(t, tC, tC + 0.35, 0.06);
  if (hit > 0) out += at({ x: BX + 250, y: BY - 320, s: hit }, rays(0, 0, 60, 150, 10, '#fff6c8', 0, 0.9));
  return out;
}

// ---------------------------------------------------------------- 9. SUE (California)
function drawSue(t, w) {
  const tS = w('L9', 'sued'), tCa = w('L9', 'California'), tCl = w('L9', 'claiming'), tM = w('L9', 'millions');
  const z = tween(t, 0, 4.5, 1.0, 1.06, ease.linear), sk = shake(t, tS, 14, 0.35);
  let s = bg('#e8d9b8');
  for (let i = 0; i < 9; i++) s += flat(`M${-40 + i * 140},-100 h70 V1200 h-70 Z`, 'rgba(255,255,255,0.16)');
  // big window: sun, sea, palm trees
  const sun = ramp(t, tCa - 0.2, tCa + 0.4, ease.out);
  s += rect(80, 300, 920, 420, { fill: '#9fd3ee', r: 10 });
  s += circle(830, 420, 70 + sun * 16, { fill: '#f6c945', sw: 5 }) + rays(830, 420, 100, 170 + sun * 30, 12, '#f6c945', t * 0.3, 0.5 * sun);
  s += rect(80, 560, 920, 160, { fill: '#4a8fc1', stroke: 'none' }) + path('M80,600 q60,-14 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0', { stroke: '#e8f4f8', sw: 5 });
  const palm = (x, h, k) => at({ x, y: 720 }, path(`M0,0 Q${-10 + wob(t, 0.6, k) * 6},${-h / 2} ${10},${-h}`, { stroke: '#8a5a3c', sw: 18 }) +
    [-1, -0.4, 0.3, 1].map((d, i) => path(`M10,${-h} q${d * 70},${-50 + i * 6} ${d * 150 + wob(t, 0.8, k + i) * 8},${20 + Math.abs(d) * 40}`, { stroke: '#3f7a2c', sw: 20 })).join(''));
  s += palm(220, 300, 1) + palm(360, 220, 2) + palm(990, 260, 3);
  s += rect(80, 300, 920, 420, { r: 10, sw: 8 }) + line(540, 300, 540, 720, { sw: 8 }) + rect(64, 712, 952, 26, { fill: C.grey1, r: 6 });
  // floor + a long desk
  const DY = 1180;
  s += rect(-60, DY - 18, W + 120, 44, { fill: '#6e3f26', r: 8 }) + rect(-60, DY + 26, W + 120, H, { fill: '#5a311d', stroke: 'none' }) + line(-60, DY + 26, W + 60, DY + 26);
  // Valeo's lawyer pointing at the complaint
  s += at({ x: 200, y: DY + 110, s: 1.3 }, person(lawyer, { ...idle(t, 7), legs: false, shadow: false, face: 0.4, lookX: 0.5, mood: 'determined', talk: t > tCl - 0.1 && t < tM + 0.5 ? talk(t, 7) * 0.7 : 0, armR: t > tCl - 0.2 ? 'point' : 'table', armL: 'table' }));
  // the complaint slams onto the desk
  const dy = t < tS - 0.3 ? -1400 : tween(t, tS - 0.3, tS, -1400, 0, ease.in);
  let out = at({ x: sk * 0.4, y: sk }, push(z, 600, 820, s +
    at({ x: 640, y: 830 + dy, r: -3 }, lawsuit(500, 640, { court: 'U.S. DISTRICT COURT\nNORTHERN DISTRICT OF CALIFORNIA', top: 'VALEO', vs: 'v.', bottom: 'NVIDIA' }))));
  const ml = pop(t, tM - 0.05, 0.36);
  if (ml > 0) {
    for (let i = 0; i < 8; i++) {
      const dt = t - tM, x = 120 + rnd(i + 3) * 840 + Math.sin(dt * 3 + i) * 30, y = -80 + dt * (380 + rnd(i) * 200) + rnd(i + 9) * 300;
      out += at({ x, y, r: Math.sin(dt * 4 + i) * 40 + i * 30 }, bill({ w: 120, h: 58, flip: Math.cos(dt * 6 + i), color: [MONEY.bill, MONEY.bill3][i % 2] }));
    }
  }
  return out;
}

// ---------------------------------------------------------------- 10. DENY (Nvidia's answer)
function drawDeny(t, w) {
  const tN = w('L10', 'never'), tU = w('L10', 'used'), tF = w('L10', 'fired');
  const z = tween(t, 0, 3.6, 1.0, 1.06, ease.linear);
  let s = bg('#2a2932');
  // press wall with repeated hand-lettered name
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) s += at({ x: 140 + c * 280 + (r % 2) * 140, y: 110 + r * 150, s: 0.62 }, `<g opacity="0.35">${nvidiaEye(100)}</g>`);
  const FY = 1230;
  s += rect(-60, FY, W + 120, H, { fill: '#1d1c24', stroke: 'none' }) + rect(-60, FY - 30, W + 120, 30, { fill: '#76b82a', stroke: 'none', op: 0.6 }) + line(-60, FY, W + 60, FY);
  s += `<ellipse cx="400" cy="700" rx="420" ry="520" fill="#fff6d8" opacity="0.1" filter="url(#glow)"/>`;
  // spokesperson at a podium with microphones
  const speaking = t > 0.05 && t < tF + 0.4;
  s += at({ x: 390, y: FY + 40, s: 1.4 }, person(spokes, { ...idle(t, 8), legs: true, mood: t > tF - 0.1 ? 'determined' : 'neutral', talk: speaking ? talk(t, 8) : 0, face: t > tF - 0.2 ? 0.45 : 0.1, armL: 'table', armR: t > tF - 0.15 ? 'point' : 'forward' }));
  const PX = 390;
  s += at({ x: PX, y: FY }, path('M-150,0 L150,0 L125,-300 L-125,-300 Z', { fill: '#3a3942' }) + rect(-170, -340, 340, 50, { r: 10, fill: '#4b4a55' }) +
    at({ y: -170 }, nvidiaLogo(46, { ink: '#ffffff' })) + line(-110, -110, 110, -110, { stroke: UI.nv, sw: 5 }));
  for (const [dx, col] of [[-110, C.red], [-70, C.blue], [110, C.yellow]]) s += at({ x: PX + dx, y: FY - 340 }, line(0, 0, -dx * 0.25, -50, { sw: 6 }) + rect(-dx * 0.25 - 16, -86, 32, 44, { r: 14, fill: '#3a3942' }) + rect(-dx * 0.25 - 20, -52, 40, 18, { r: 6, fill: col, sw: 4 }));
  let out = push(z, 470, 760, s);
  // Nvidia's answer, drawn: a code file with a red "no" sign over it (never wanted, never used)
  const b = pop(t, tN - 0.1), bu = popInOut(t, tU - 0.05, tU + 0.45, 0.12);
  if (b > 0) {
    const doc = rect(-95, -120, 190, 240, { r: 10, fill: '#262833' }) + [[-60, -70, 40, '#7cc26a'], [-60, -30, 110, '#f2c14e'], [-40, 10, 70, '#8fb8f0'], [-60, 50, 90, '#e88a8a'], [-40, 90, 50, '#7cc26a']].map(([x, y, l, c]) => line(x, y, x + l, y, { stroke: c, sw: 12 })).join('');
    out += at({ x: 790, y: 420, s: b * (1 + bu * 0.1), r: 4 }, doc + circle(0, 0, 150, { stroke: C.red, sw: 26, fill: 'none' }) + line(-106, 106, 106, -106, { stroke: C.red, sw: 26 }));
  }
  // his badge appears; on "fired" it drops away
  const bd = pop(t, tU + 0.1);
  if (bd > 0) {
    // on "fired" the lanyard snaps and the badge drops out of the frame
    const tf = tF + 0.02, fall = t > tf ? (t - tf) : 0, dy = 1900 * fall * fall, dr = fall * 260;
    const cord = t < tf ? line(0, -260, 0, -150, { sw: 6, stroke: UI.nv }) : '';
    out += cord ? at({ x: 830, y: 860, s: bd, r: 6 }, cord) : at({ x: 830, y: 600, s: bd }, line(0, 0, 0, Math.max(0, 70 - fall * 300), { sw: 6, stroke: UI.nv }));
    out += at({ x: 830 + fall * 120, y: 860 + dy, s: bd, r: 6 + dr },
      rect(-130, -160, 260, 330, { r: 22, fill: '#fffdf6' }) + rect(-130, -160, 260, 76, { r: 22, fill: '#24232b' }) + rect(-130, -108, 260, 24, { fill: '#24232b', stroke: 'none' }) +
      at({ y: -116 }, nvidiaLogo(30, { ink: '#ffffff' })) + circle(0, 10, 62, { fill: '#bdb8ae' }) + circle(0, -6, 26, { fill: '#8d8a86', stroke: 'none' }) + path('M-40,54 q40,-44 80,0', { fill: '#8d8a86', stroke: 'none' }) + line(-80, 120, 80, 120, { sw: 8, op: 0.3 }));
  }
  return out;
}

// ---------------------------------------------------------------- 11a. JURY (US court, 2025)
function drawJury(t, w) {
  const tY = w('L11', '2025'), tJ = w('L11', 'judge'), tJu = w('L11', 'jury');
  const z = tween(t, 0, 3.0, 1.0, 1.07, ease.linear);
  let s = bg('#b8ab8e') + panelWall(-200, 1230, { wall: '#c7b994', rail: 720, cols: 4 });
  s += at({ x: 780, y: 1230 - 300 + 10 }, '');
  const FY = 1230;
  s += rect(-60, FY, W + 120, H, { fill: '#6e4a32', stroke: 'none' }) + line(-60, FY, W + 60, FY);
  // flag stand (colours only) and the judge's bench on the right
  s += at({ x: 1010, y: 980 }, standFlag({ h: 560, t, stripes: true }));
  const spot = ramp(t, tJu - 0.1, tJu + 0.2, ease.out);
  // jury box on the left with empty chairs
  if (spot > 0) s += `<ellipse cx="290" cy="900" rx="330" ry="300" fill="#fff3b0" opacity="${(0.35 * spot).toFixed(2)}" filter="url(#glow)"/>`;
  s += at({ x: 0, y: FY - 10 }, juryBox(560, { n: 6, rows: 2 }));
  const jp = tJ - 0.1;
  s += at({ x: 790, y: 1010 - 10, s: 1.3 }, person(judgeUS, { ...idle(t, 9), legs: false, shadow: false, face: t > tJu - 0.3 ? -0.5 : 0, lookX: t > tJu - 0.3 ? -0.8 : 0, mood: 'determined', talk: t > jp && t < tJu + 0.5 ? talk(t, 9) * 0.7 : 0, armL: t > tJu - 0.2 ? 'point' : 'table', armR: 'table' }));
  s += at({ x: 790, y: 1010 }, judgeBench(520, 290));
  let out = push(z, 540, 820, s);
  return out;
}

// ---------------------------------------------------------------- 11b. SETTLE
function drawSettle(t, w) {
  const tW = w('L11', 'Weeks'), tT = w('L11', 'trial'), tS = w('L11', 'settled'), tX = w('L11', 'Secret');
  const z = tween(t, 0, 3.6, 1.0, 1.07, ease.linear), sk = shake(t, tX, 16, 0.4);
  let s = bg('#cfc6b0');
  for (let i = 0; i < 9; i++) s += flat(`M${-40 + i * 140},-100 h70 V1200 h-70 Z`, 'rgba(255,255,255,0.15)');
  // calendar: January 2026, TRIAL circled, then crossed out
  const cx = 540, cyy = 470;
  s += at({ x: cx, y: cyy }, wallCalendar({ w: 360, h: 330, header: '', big: 'TRIAL', color: C.navy, bigSize: 84 }));
  const ring = ramp(t, tT - 0.1, tT + 0.3);
  if (ring > 0) s += `<ellipse cx="${cx}" cy="${cyy + 15}" rx="150" ry="62" fill="none" stroke="${C.red}" stroke-width="9" stroke-dasharray="700" stroke-dashoffset="${(700 * (1 - ring)).toFixed(0)}"/>`;
  const x1 = ramp(t, tS - 0.05, tS + 0.15), x2 = ramp(t, tS + 0.1, tS + 0.3);
  if (x1 > 0) s += line(cx - 150, cyy - 40, lerp(cx - 150, cx + 150, x1), lerp(cyy - 40, cyy + 80, x1), { stroke: C.red, sw: 16 });
  if (x2 > 0) s += line(cx + 150, cyy - 40, lerp(cx + 150, cx - 150, x2), lerp(cyy - 40, cyy + 80, x2), { stroke: C.red, sw: 16 });
  // table with the two sides
  const DY = 1170;
  s += rect(-60, DY - 18, W + 120, 44, { fill: '#6e3f26', r: 8 }) + rect(-60, DY + 26, W + 120, H, { fill: '#5a311d', stroke: 'none' }) + line(-60, DY + 26, W + 60, DY + 26);
  const sign = t > tS - 0.2 && t < tX - 0.1, shh = t > tX - 0.1;
  s += at({ x: 190, y: DY + 110, s: 1.3 }, person(lawyer, { ...idle(t, 7), legs: false, shadow: false, face: 0.35, lookX: 0.4, lookY: sign ? 0.6 : 0, mood: shh ? 'smug' : 'neutral', armL: 'table', armR: shh ? 'face' : sign ? [170, -170] : 'table' }));
  s += at({ x: 890, y: DY + 110, s: 1.3 }, person(spokes, { ...idle(t, 8), legs: false, shadow: false, face: -0.35, lookX: -0.4, lookY: sign ? 0.6 : 0, mood: shh ? 'smug' : 'neutral', armR: 'table', armL: shh ? 'face' : sign ? [-170, -170] : 'table' }));
  // envelope on the table: closes on "settled", SECRET stamp on "Secret"
  const close = ramp(t, tS, tS + 0.35, ease.out);
  const EX = 540, EY = 1000;
  let env = rect(-210, -130, 420, 260, { r: 10, fill: '#e8d6a8' }) + path('M-210,130 L0,10 L210,130', { sw: 5, op: 0.5 });
  env += close < 1 ? at({ y: -130, sy: lerp(-1, 1, close) }, path('M-210,0 L0,130 L210,0 Z', { fill: '#dcc792' })) : path('M-210,-130 L0,0 L210,-130 Z', { fill: '#dcc792' });
  if (close < 0.5) env += at({ y: -150 - (1 - close) * 60 }, rect(-170, -120, 340, 160, { r: 6, fill: '#fffdf6' }) + text('SETTLEMENT', 0, -50, { size: 44, font: 'marker' }) + line(-130, -10, 130, -10, { sw: 4, op: 0.4 }));
  if (close >= 1) env += circle(0, 0, 34, { fill: C.redDark }) + circle(0, 0, 20, { stroke: '#f0a090', sw: 4 });
  s += at({ x: EX, y: EY, r: -2 }, env);
  const tent = (logo) => path('M-120,0 L-100,-110 L100,-110 L120,0 Z', { fill: '#fbf8f0' }) + at({ y: -55 }, logo);
  s += at({ x: 190, y: DY - 10 }, tent(valeoLogo(56))) + at({ x: 890, y: DY - 10 }, tent(nvidiaLogo(36)));
  let out = at({ x: sk * 0.5, y: sk }, push(z, 540, 800, s));
  const sx = pop(t, tX + 0.02, 0.26);
  // "Secret": a padlock drops onto the sealed envelope
  if (sx > 0) out += at({ x: EX, y: EY + 30 - (1 - sx) * 160, s: 1.1, r: -4 }, path('M-50,-40 V-80 A50,50 0 0 1 50,-80 V-40', { stroke: '#8d8a86', sw: 22, fill: 'none' }) + path('M-50,-40 V-80 A50,50 0 0 1 50,-80 V-40', { stroke: INK, sw: 6, fill: 'none' }) +
    rect(-78, -46, 156, 124, { r: 16, fill: '#e2b33c' }) + circle(0, 4, 15, { fill: INK, stroke: 'none' }) + rect(-6, 6, 12, 34, { fill: INK, stroke: 'none', r: 4 }));
  return out;
}

export default function (n) {
  const rel = (from) => (id, word, nth) => n.word(id, word, nth) - from;
  const sC = n.start('L8') - 0.08, sS = n.start('L9') - 0.08, sD = n.start('L10') - 0.08, sJ = n.start('L11') - 0.08, sT = n.word('L11', 'Weeks') - 0.12;
  const a = rel(sC), b = rel(sS), c = rel(sD), d = rel(sJ), e = rel(sT);
  return [
    { id: 'court', from: sC, sfx: [[a('L8', 'convicted'), 'thud']], render: t => drawCourt(t, a) },
    { id: 'sue', from: sS, sfx: [[b('L9', 'sued') - 0.3, 'whoosh'], [b('L9', 'sued'), 'thud'], [b('L9', 'millions'), 'cash']], render: t => drawSue(t, b) },
    { id: 'deny', from: sD, sfx: [[c('L10', 'never') - 0.15, 'pop', 0.7], [c('L10', 'used') + 0.1, 'whoosh', 0.5], [c('L10', 'fired'), 'swish']], render: t => drawDeny(t, c) },
    { id: 'jury', from: sJ, sfx: [[d('L11', 'jury'), 'ding', 0.8]], render: t => drawJury(t, d) },
    { id: 'settle', from: sT, sfx: [[e('L11', 'trial'), 'scribble', 0.6], [e('L11', 'settled'), 'swish'], [e('L11', 'Secret'), 'thud', 0.8]], render: t => drawSettle(t, e) },
  ];
}
