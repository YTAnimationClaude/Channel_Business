// The poster picture shared by the first shot and the last shot (loop): the Delaware Chancery courtroom. The judge at
// her raised bench (left) lifts her gavel; the giant $56,000,000,000 cheque made out to Elon Musk stands on an easel in
// the middle; Musk (left, in front) reaches for it with a grin. Also the judge figure with her gavel, used everywhere.
import { W, H, C, INK, at, cam, lerp, clamp, rect, circle, ellipse, line, path, ramp, ease } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { chanceryRoom, judgeBench, gavel, soundBlock, tornCheque, easel, impact } from '../props/sets.js';
import { musk } from '../props/people.js';
import { judge } from '../cast.js';

export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// The gavel swing: g 0 = raised high, 1 = slammed down on the block. Returns arm end and gavel angle.
export function swing(g) {
  return { arm: [lerp(150, 196, g), lerp(-400, -250, g)], ang: lerp(-28, 92, g) };
}
// The judge behind her bench with the gavel in her right arm (screen right). Origin = her feet (hidden by the bench).
// g: gavel swing 0..1, mood, look, talk, armL.
export function judgeFig(t, { g = 0, mood = 'determined', face = 0.25, lookX = 0.5, lookY = 0.1, talkK = 0, armL = 'table', mouth, nod = 0 } = {}) {
  const sw = swing(g);
  return person(judge, { ...idle(t, 4), legs: false, face, lookX, lookY: lookY + nod * 0.4, mood, mouth, talk: talkK, armL, armR: sw.arm,
    tilt: (idle(t, 4).tilt || 0) + nod * 6,
    holdR: at({ r: sw.ang }, at({ x: -20 }, gavel({ len: 190, head: 110 }))) });
}

// The gavel's swing over time: up by default, a fast slam at tHit (arrives at tHit), back up after.
export function gavelAt(t, tHit, { up = 0.35, hold = 0.25, back = 0.45 } = {}) {
  if (t < tHit - up) return 0;
  if (t < tHit) return ease.in(clamp((t - (tHit - up)) / up));
  if (t < tHit + hold) return 1;
  return 1 - ramp(t, tHit + hold, tHit + hold + back, ease.inOut);
}

export const P = { floorY: 1300, benchX: 300, benchY: 760, chX: 650, chY: 960, chS: 0.78, muskX: 205, muskY: 1660 };

// st: { t, g (gavel), pieces, apart, fall, tape, amount, glow, muskMood, muskMouth, reach (0..1), judgeMood, snow,
//       hit (0..1 impact lines at the block) }
export function poster(st = {}) {
  const t = st.t ?? 0, { floorY, benchX, benchY } = P;
  let s = chanceryRoom({ t, floorY, rail: 760, win: [850, 240], snow: st.snow || 0, flag: 60 });
  // the judge and her bench
  s += at({ x: benchX, y: benchY + 70, s: 1.15 }, judgeFig(t, { g: st.g ?? 0, mood: st.judgeMood || 'determined', face: 0.3, lookX: 0.7, lookY: 0.35, talkK: st.judgeTalk || 0 }));
  s += at({ x: benchX, y: benchY }, judgeBench({ w: 560, h: floorY - benchY }));
  s += at({ x: benchX + 190, y: benchY - 16 }, soundBlock(60));
  if (st.hit) s += at({ x: benchX + 190, y: benchY - 30 }, impact(st.hit, { r: 90 }));
  // the cheque on its easel
  s += at({ x: P.chX, y: floorY + 40 }, easel({ top: floorY + 40 - P.chY - 110, spread: 170 }));
  s += at({ x: P.chX, y: P.chY, s: P.chS }, tornCheque({ pieces: st.pieces || 1, apart: st.apart || 0, fall: st.fall || 0, tape: st.tape || 0, amount: st.amount, glow: st.glow || 0 }));
  // Musk reaching for it
  const r = st.reach ?? 1;
  s += at({ x: P.muskX, y: P.muskY, s: 1.36 }, musk({ ...idle(t, 1), face: 0.45, lookX: 0.8, lookY: -0.35, mood: st.muskMood || 'happy', mouth: st.muskMouth || 'grin',
    armR: [lerp(90, 170, r), lerp(-200, -380, r)], armL: st.muskArmL || 'hip', lean: 4 * r, sweat: st.sweat || 0 }));
  return s;
}
// The poster camera: a slow push. k = 0 at the very first (and very last) frame.
export const POSTER_CAM = { zoom: 1.03, fx: 560, fy: 900 };
