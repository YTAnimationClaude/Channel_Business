// The poster picture shared by the first shot and the last shot (loop): the 2022 office, Dario's arm hovering
// over the big red launch button, the finished chatbot beaming beside it.
import { C, at, lerp, clamp, ease } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { officeSet, chatBot, launchButton, plantPot } from '../props/sets.js';
import { dario } from '../cast.js';

export const P = { floorY: 1262, dx: 230, dy: 1345, ds: 1.62, bx: 482, by: 1302, botX: 745, botY: 1302 };

// st: { clock, reach (1 = hovering over the button, 0 = arms crossed), press, cover, glow, face, look, bounce, dMood, dMouth, nMood, nNod, lean }
export function poster(st = {}) {
  const c = st.clock ?? 0, reach = st.reach ?? 1;
  const { floorY, dx, dy, ds, bx, by, botX, botY } = P;
  let s = officeSet({ t: c, floorY, doorX: null, winX: 470, winY: 600, winW: 600, winH: 460, clock: false, logo: { x: 925, y: 430 } });
  s += at({ x: 960, y: floorY + 8 }, plantPot(1.25, c));
  // the chatbot, beaming
  s += at({ x: botX, y: botY }, chatBot({ t: c, glow: st.glow ?? 0.9, face: st.face || 'happy', look: st.look ?? -0.6, bounce: st.bounce || 0 }));
  for (const [ddx, ddy, r, ph] of [[-150, -640, 22, 0], [170, -560, 18, 1.9], [150, -720, 14, 3.3]]) s += at({ x: botX + ddx, y: botY + ddy, s: (0.7 + 0.3 * Math.sin(c * 5 + ph)) * (st.glow ?? 0.9) }, sparkle(r, {}));
  // the launch button
  s += at({ x: bx, y: by }, launchButton({ press: st.press || 0, glow: st.btnGlow ?? 0.7, cover: st.cover || 0 }));
  // Dario, arm hovering over the button (or crossed when he decides)
  const hover = [(bx - dx) / ds, (by - 345 - dx * 0 - dy + 0) / ds];
  const hand = [lerp(-36, hover[0], ease.inOut(reach)), lerp(-190, hover[1] - (st.press || 0) * 10, ease.inOut(reach))];
  s += at({ x: dx, y: dy, s: ds }, person(dario, { ...idle(c, 1), face: 0.35, lookX: reach > 0.5 ? 0.7 : 0.3, lookY: reach > 0.5 ? 0.5 : 0, mood: st.dMood || 'happy', mouth: st.dMouth,
    armR: hand, armL: reach > 0.5 ? 'hip' : 'cross', bendR: 0.8, lean: st.lean || 0 }));
  return s;
}
