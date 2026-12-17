// "Google's own AI": AI Mode drawn as a little character, a blue four-point sparkle with a face and line arms
// (no hands, like everyone in the channel) and a Google G badge saying whose it is. Origin = centre of the sparkle.
import { INK, at, path, circle, ellipse, line, clamp } from '../../../engine/core.js';
import { googleG } from './logos.js';
import { aiSpark } from './search.js';

// mood: 'happy' | 'guilty' | 'proud' | 'busy'; mouth: 'smile' | 'o' | 'grin' | 'chomp' | 'coin' (a coin in its teeth)
// look: -1..1 (eyes left/right); armL/armR: [x, y] end points; blink 0..1; glow 0..1 halo.
export function aiBot({ r = 150, t = 0, mood = 'happy', mouth = 'smile', look = 0, lookY = 0, armL = [-150, 60], armR = [150, 60], blink = 0, glow = 0, badge = true } = {}) {
  const k = r / 150;
  let s = '';
  if (glow > 0) s += circle(0, 0, r * 1.2, { fill: '#bcd4ff', stroke: 'none', op: 0.45 * glow }) + `<circle cx="0" cy="0" r="${r}" fill="#9fc0ff" opacity="${0.5 * glow}" filter="url(#glow)"/>`;
  // arms from the side points
  s += path(`M${-r * 0.42},${r * 0.12} Q${(armL[0] * k - r * 0.42) / 2 - 20 * k},${armL[1] * k * 0.4 + 30 * k} ${armL[0] * k},${armL[1] * k}`, { sw: 12 * k });
  s += path(`M${r * 0.42},${r * 0.12} Q${(armR[0] * k + r * 0.42) / 2 + 20 * k},${armR[1] * k * 0.4 + 30 * k} ${armR[0] * k},${armR[1] * k}`, { sw: 12 * k });
  s += aiSpark(r, { fill: '#4285f4', sw: 8 * k });
  s += path(`M${-r * 0.05},${-r * 0.72} C${r * 0.02},${-r * 0.3} ${r * 0.1},${-r * 0.2} ${r * 0.5},${-r * 0.08}`, { stroke: '#a9c6ff', sw: 7 * k, op: 0.8 });
  // face
  const ex = 26 * k, ey = -6 * k, lx = look * 6 * k, ly = lookY * 5 * k, b = clamp(blink);
  for (const sx of [-1, 1]) {
    s += ellipse(sx * ex, ey, 15 * k, 19 * k * (1 - b * 0.9), { fill: '#ffffff', sw: 5 * k });
    if (b < 0.6) s += circle(sx * ex + lx, ey + ly + 2 * k, 7.5 * k, { fill: INK, stroke: 'none' }) + circle(sx * ex + lx + 2.5 * k, ey + ly - 1 * k, 2.4 * k, { fill: '#fff', stroke: 'none' });
    if (mood === 'guilty') s += line(sx * ex - 14 * k, ey - 26 * k - sx * 4 * k, sx * ex + 12 * k, ey - 30 * k + sx * 6 * k, { sw: 5 * k });
    if (mood === 'proud') s += path(`M${sx * ex - 12 * k},${ey - 28 * k} Q${sx * ex},${ey - 36 * k} ${sx * ex + 12 * k},${ey - 28 * k}`, { sw: 5 * k });
  }
  const my = 30 * k;
  if (mouth === 'smile') s += path(`M${-14 * k},${my} Q0,${my + 14 * k} ${14 * k},${my}`, { sw: 5.5 * k });
  else if (mouth === 'grin') s += path(`M${-18 * k},${my - 2 * k} Q0,${my + 22 * k} ${18 * k},${my - 2 * k} Z`, { fill: '#7a2a3a', sw: 5 * k });
  else if (mouth === 'o') s += ellipse(0, my + 4 * k, 8 * k, 10 * k, { fill: '#7a2a3a', sw: 5 * k });
  else if (mouth === 'chomp') { const o = Math.abs(Math.sin(t * 16)); s += ellipse(0, my + 4 * k, 14 * k, (3 + 11 * o) * k, { fill: '#7a2a3a', sw: 5 * k }); }
  else if (mouth === 'coin') s += path(`M${-16 * k},${my + 4 * k} L${16 * k},${my + 4 * k}`, { sw: 5 * k }) + at({ y: my + 2 * k }, circle(0, 0, 15 * k, { fill: '#f4c43a', sw: 4 * k, stroke: '#7a5410' }) + circle(0, 0, 8 * k, { stroke: '#c48a1c', sw: 2.5 * k }));
  if (mood === 'guilty') s += path(`M${r * 0.3},${-r * 0.3} q-6,12 0,18 q6,-6 0,-18 Z`, { fill: '#9fd3ee', sw: 3 * k });
  if (badge) s += at({ x: 0, y: r * 0.56 }, circle(0, 0, 24 * k, { fill: '#ffffff', sw: 4.5 * k }) + googleG(15 * k, { sw: 2 * k }));
  return s;
}
