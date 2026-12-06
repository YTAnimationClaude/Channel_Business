// The checkpoint picture shared by the first shot (poster) and the last shot (loop back to the poster).
import { W, H, C, INK, at, text, lerp, clamp, pop } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { labelTag, sparkle } from '../../../engine/props/stagecraft.js';
import { checkpointSet, checkpointGate } from '../props/rooms.js';
import { h20, chipGlow } from '../props/sets.js';
import { jensen } from '../cast.js';

export const CP = { floorY: 1250, jx: 300, jy: 1340, js: 1.68, chipY: -196 };

// st: { clock, down, mood, mouth, talkK, glow, tagK, lean, armsUp }
export function checkpoint(st = {}) {
  const c = st.clock ?? 0, { floorY, jx, jy, js } = CP;
  const down = st.down ?? 0;
  const lift = st.lift ?? 0;                               // chip raised a little (0..1)
  const chipLocalY = CP.chipY - 24 * lift;
  let s = checkpointSet({ t: c, floorY, signBob: st.signBob || 0 });
  const pose = {
    ...idle(c, 2), face: 0.25, lookX: st.lookX ?? 0.4, lookY: st.lookY ?? 0, mood: st.mood || 'happy', mouth: st.mouth, talk: st.talkK || 0,
    armL: [-98, chipLocalY + 8], armR: [98, chipLocalY + 8], lean: st.lean || 0, wide: st.wide,
  };
  const cx = jx, cy = jy + chipLocalY * js;
  s += at({ x: cx, y: cy }, chipGlow(300, st.glow ?? 0.8));
  s += at({ x: jx, y: jy, s: js }, person(jensen, pose));
  // the chip held in front of the chest, with a gift ribbon and its tag
  s += at({ x: cx, y: cy }, h20({ w: 300 }));
  // gift ribbon across the top-left corner with a bow (keeps the H20 lettering clear)
  s += at({ x: cx, y: cy }, `<path d="M-150,-40 L-90,-99" stroke="${C.red}" stroke-width="22" stroke-linecap="round"/>` + at({ x: -118, y: -72, s: st.bowS ?? 1 }, `<path d="M0,0 c-50,-55 -95,-5 -30,10 Z M0,0 c50,-55 95,-5 30,10 Z" fill="${C.red}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + `<circle cx="0" cy="0" r="12" fill="${C.redDark}" stroke="${INK}" stroke-width="5"/>`));
  // twinkles around the chip
  for (const [dx, dy, r, ph] of [[-190, -120, 26, 0], [175, -150, 20, 1.7], [205, 40, 16, 3.1]]) s += at({ x: cx + dx, y: cy + dy, s: 0.75 + 0.25 * Math.sin(c * 5 + ph) }, sparkle(r, {}));
  const tk = st.tagK ?? 1;
  if (tk > 0) s += `<path d="M${cx + 150},${cy + 30} Q${cx + 200},${cy + 40} ${cx + 225},${cy + 85}" fill="none" stroke="${INK}" stroke-width="5"/>` + at({ x: cx + 240, y: cy + 105, s: tk, r: st.tagWig || 0 }, labelTag('FOR CHINA', { size: 54, fill: '#fffdf6', color: INK, rot: 8 }));
  s += checkpointGate({ px: 770, floorY, down, len: 400 });
  return s;
}
