// The poster picture shared by the first shot and the last shot (loop): Anthropic's machine hall, the glowing Fable 5
// machine behind a red-and-white barrier that has slammed down; President Trump at the left pointing at it; people with
// passports held up stand locked out in front, and one of them, an Anthropic engineer, holds up her staff badge.
import { C, at, lerp, clamp, ease, ellipse } from '../../../engine/core.js';
import { person, idle } from '../../../engine/character.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { machineHall, modelTower, boomGate, passport, badge } from '../props/sets.js';
import { trump } from '../props/trump.js';
import { users, staff } from '../cast.js';

export const P = { floorY: 1300, towerX: 610, towerY: 1180, towerS: 0.8, gateX: 1040, gateY: 1160 };

// st: { clock, drop (0 = barrier up, 1 = down), bonk (px push of the crowd), point (Trump's arm 0..1), shock (0..1 the
// engineer turns to us), glow, face }
export function poster(st = {}) {
  const c = st.clock ?? 0, drop = st.drop ?? 1, shock = st.shock ?? 1;
  const { floorY, towerX, towerY, towerS, gateX, gateY } = P;
  let s = machineHall({ t: c, floorY, lights: 1, logo: { x: 540, y: 300 } });
  // the second machine, smaller, further back on the right
  s += at({ x: 905, y: towerY - 80, s: 0.5 }, modelTower({ t: c + 1, label: 'MYTHOS 5', accent: '#b9a2ff', glow: 0.6, face: 'happy', look: -0.6 }));
  s += at({ x: towerX, y: towerY, s: towerS }, modelTower({ t: c, label: 'FABLE 5', glow: st.glow ?? 1, face: st.face || 'happy', look: -0.3 }));
  for (const [dx, dy, r, ph] of [[-230, -660, 24, 0], [230, -720, 18, 1.9], [200, -470, 14, 3.3]]) s += at({ x: towerX + dx, y: towerY + dy, s: 0.7 + 0.3 * Math.sin(c * 5 + ph) }, sparkle(r, {}));
  // the barrier, arm pointing left across the hall
  s += at({ x: gateX, y: gateY, sx: -1 }, boomGate({ down: drop, len: 940 }));
  // the locked-out crowd, looking up at the machine, passports held up; the engineer turns to us holding up her badge
  const push = st.bonk || 0;
  s += at({ x: 420, y: 1480 + push, s: 1.05 }, person(users[0], { ...idle(c, 2), face: 0.35, lookX: 0.5, lookY: -0.7, mood: 'worried', armL: [-112, -440], armR: 'hip', holdL: at({ y: -30 }, passport({ color: '#8a2a34' })) }));
  s += at({ x: 890, y: 1500 + push, s: 1.04 }, person(users[3], { ...idle(c, 3), face: -0.3, lookX: -0.3, lookY: -0.8, mood: 'angry', armR: [100, -450], armL: 'hip', holdR: at({ y: -30 }, passport({ color: '#2c4a78' })) }));
  // the Anthropic engineer in the middle, her staff badge held up high
  s += at({ x: 650, y: 1490 + push, s: 1.06 }, person(staff[2], { ...idle(c, 5), face: lerp(-0.5, 0, shock), lookX: lerp(-0.6, 0, shock), lookY: shock > 0.5 ? 0 : -0.7,
    mood: shock > 0.5 ? 'surprised' : 'neutral', mouth: shock > 0.5 ? 'gasp' : undefined, wide: shock > 0.5, sweat: shock > 0.5,
    armR: [150, -545], armL: 'hip', holdR: at({ x: 64, y: -6 }, badge({ w: 122, h: 158, denied: st.denied || 0, lanyard: false })) }));
  // Trump, left foreground, pointing up at the barrier
  const pt = st.point ?? 1;
  s += at({ x: 150, y: 1640, s: 1.36 }, trump({ ...idle(c, 1), face: 0.45, lookX: 0.7, lookY: -0.3, mood: 'smug', armR: [lerp(90, 176, pt), lerp(-150, -420, pt)], armL: 'hip' }));
  return s;
}
