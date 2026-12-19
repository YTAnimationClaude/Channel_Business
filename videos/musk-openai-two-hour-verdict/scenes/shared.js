// The poster picture shared by the first shot and the last shot (loop): the Oakland courtroom. Musk at the left at his
// table, pointing up at a giant $134B claim; the big wall clock above the bench; the nine jurors in their box at the
// right; Altman at OpenAI's table in front right, with the OpenAI logo on the table front.
import { C, INK, at, lerp, clamp, rect, circle, text, ellipse, line, path, rays } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { courtWall, bigClock, clockWedge, bench, juryRail, juryChair, counselTable, CR } from '../props/court.js';
import { musk, altman } from '../props/people.js';
import { openaiBadge } from '../props/logos.js';
import { jurors, judge } from '../cast.js';

export const P = { floorY: 1240, clockX: 830, clockY: 430, clockR: 118 };

// The claim board: a big framed card with the amount. Origin = centre.
export function claimCard({ w = 470, h = 210, amount = '$134B', shine = 0 } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { r: 18, fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { r: 18, fill: '#fffdf6', sw: 8 });
  s += rect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, { r: 12, stroke: '#3f8a4a', sw: 5 });
  s += text(amount, 0, 46, { size: 132, font: 'marker', fill: '#2f7a3a', anchor: 'middle' });
  if (shine > 0) s += at({ x: w / 2 - 30, y: -h / 2 + 20, s: shine }, sparkle(30, {}));
  return s;
}

// A row of seated jurors behind the jury rail. Origin = rail bottom-left. look -1..1, mood, t.
export function juryBox(t, { w = 560, look = -0.6, mood = 'neutral', moods = null, stand = 0, seeds = 0 } = {}) {
  let s = '';
  // back row of 5 chairs, front row of 4: nine jurors
  const rows = [[5, -310, 0.6], [4, -170, 0.66]];
  let k = 0;
  rows.forEach(([n, y, sc], r) => {
    for (let i = 0; i < n; i++) {
      const x = 60 + i * (w - 120) / (n - 1) + (r ? (w - 120) / (n - 1) / 2 - 30 : 0);
      s += at({ x, y: y - 10, s: sc }, juryChair({}));
      const cfg = jurors[k % jurors.length], m = moods ? moods[k] : mood;
      s += at({ x, y: y + 60 - stand * 40, s: sc * 0.92 }, person(cfg, { ...idle(t, k + 11 + seeds), legs: false, face: look * 0.6, lookX: look, lookY: 0.1, mood: m, armL: 'down', armR: 'down', shadow: false }));
      k++;
    }
  });
  s += at({ x: -20, y: 0 }, juryRail(w + 40, 160));
  return s;
}

// st: { clock (time for idle), min (minutes on the clock), wedge (0..1 shows the deliberation wedge), lift (0..1 Musk lifts
//       the card), card (0..1 card scale), shine, jury (look), juryMood, muskMood, muskMouth, muskTalk, altMood, altLook, glow }
export function poster(st = {}) {
  const c = st.clock ?? 0, { floorY } = P;
  let s = courtWall({ floorY, rail: 760, windows: [[175, 190]], t: c });
  s += at({ x: 40, y: floorY + 10 }, flagStand({ t: c }));
  // the clock above the jury
  const min = st.min ?? 0;
  s += at({ x: P.clockX, y: P.clockY }, bigClock({ r: P.clockR, hour: 2, min, glow: st.glow || 0, wedge: st.wedge ? [0, min * st.wedge] : null }));
  // the jury box, right
  s += at({ x: 545, y: floorY + 10 }, juryBox(c, { w: 520, look: st.jury ?? -0.7, mood: st.juryMood || 'neutral', moods: st.juryMoods }));
  // Musk, left, standing behind his table, holding the claim card up
  const lift = st.lift ?? 1, k = st.card ?? 1;
  const hand = [lerp(110, 140, lift), lerp(-200, -480, lift)];
  const card = k > 0 ? at({ x: 40, y: -62, s: k * 0.66, r: -5 }, claimCard({ shine: st.shine || 0 })) : '';
  s += at({ x: 270, y: 1500, s: 1.36 }, musk({ ...idle(c, 1), face: 0.3, lookX: 0.45, lookY: -0.2, mood: st.muskMood || 'smug', mouth: st.muskMouth,
    armR: hand, armL: 'hip', talk: st.muskTalk || 0, holdR: card }));
  s += at({ x: 230, y: 1560 }, counselTable(500, 250));
  // Altman at OpenAI's table, front right
  s += at({ x: 815, y: 1445, s: 1.12 }, altman({ ...idle(c, 2), face: -0.35, lookX: st.altLook ?? -0.6, lookY: -0.1, mood: st.altMood || 'worried', armL: 'table', armR: 'table', legs: false }));
  s += at({ x: 820, y: 1590 }, counselTable(430, 260) + at({ x: -30, y: -150 }, openaiBadge(58)));
  return s;
}

// A plain flag on a stand, colours only (no emblem). Origin = base.
export function flagStand({ t = 0, h = 640 } = {}) {
  let s = ellipse(0, -6, 46, 12, { fill: CR.brass }) + line(0, -10, 0, -h, { sw: 12 }) + line(0, -10, 0, -h, { sw: 5, stroke: CR.brass }) + circle(0, -h - 12, 14, { fill: CR.brass, sw: 5 });
  // the flag hangs furled down the pole: red and white folds with a blue top
  const fy = -h + 10, wv = Math.sin(t * 1.6) * 4;
  const d = `M6,${fy} C46,${fy + 30} 70,${fy + 140} 62 ,${fy + 300 + wv} L20,${fy + 330} C30,${fy + 200} 20,${fy + 90} 6,${fy + 60} Z`;
  s += path(d, { fill: '#fbf8f0', sw: 6 });
  for (let i = 0; i < 5; i++) s += path(`M${8 + i * 3},${fy + 70 + i * 52} C${30 + i * 5},${fy + 80 + i * 52} ${52 + i * 2},${fy + 100 + i * 52} ${58},${fy + 112 + i * 52}`, { stroke: '#d9483b', sw: 12 });
  s += path(`M6,${fy} C40,${fy + 26} 58,${fy + 70} 60,${fy + 120} L10,${fy + 120} Z`, { fill: '#2c4a78', sw: 5 });
  s += path(d, { sw: 6 });
  return s;
}
