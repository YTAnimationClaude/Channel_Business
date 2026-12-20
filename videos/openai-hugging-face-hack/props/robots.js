// The AI agents of this story, drawn as little robots: OpenAI's test models (an unreleased internal model and GPT-5.6
// Sol) running as hundreds of agents. Same house line as the bean rig: INK outlines, line arms and legs that simply end
// (no hands, no claws), small feet. The OpenAI mark sits on the chest panel, where a product carries its maker's badge.
// Local origin = the point on the floor between the feet; standing height about 360 units (a little shorter than a person).
import { C, INK, path, rect, circle, ellipse, line, at, flat, clamp, lerp } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { openaiBlossom } from './logos.js';

export const BOT = {
  body: '#e8ecf1', screen: '#1d2735', glow: '#6ff0e6', bulb: '#7ce07a', panel: '#c9d1db',
};
// a few body tints so a crowd is not a copy-paste
export const TINTS = ['#e8ecf1', '#dfe6ee', '#eef0ea', '#e3e9e4', '#e9e4ee', '#f0ebe2'];

const SHOULDER = [74, -176];
const ARMS = {
  down: s => [s * 92, -86], hip: s => [s * 112, -128], up: s => [s * 120, -330], cheer: s => [s * 150, -300],
  forward: s => [s * 150, -190], out: s => [s * 170, -170], shrug: s => [s * 150, -230], chest: s => [s * 20, -150],
  type: s => [s * 70, -120], hold: s => [s * 60, -150], back: s => [s * 40, -96], face: s => [s * 36, -250],
};
export const botHand = (side, a) => typeof a === 'string' ? ARMS[a](side) : (a || ARMS.down(side));

// p: { tint, eyes: 'normal'|'happy'|'sly'|'scared'|'worried'|'x'|'glare'|'off', mouth: 'line'|'smile'|'grin'|'o'|'wavy'|'flat',
//      lookX, lookY (-1..1), blink 0..1, armL, armR (preset or [x, y]), holdL, holdR (svg at the arm end), stride -1..1,
//      bob, tilt (head), lean (body), sweat 0..1, bulb (antenna colour), legs (false hides them), logo (false hides it),
//      shadow, glow (screen colour), alarm 0..1 (bulb flashes red) }
export function robot(p = {}) {
  const body = p.tint || BOT.body, dark = tone(body, -0.16), glow = p.glow || BOT.glow;
  const bob = p.bob || 0, lean = p.lean || 0, tilt = p.tilt || 0, st = p.stride || 0;
  let s = '';
  if (p.shadow !== false) s += ellipse(0, 0, 96, 16, { fill: 'rgba(20,18,28,0.22)', stroke: 'none' });
  // legs
  if (p.legs !== false) {
    for (const sx of [-1, 1]) {
      const swing = st * sx * 22, lift = Math.max(0, st * sx) * 14;
      s += line(sx * 30, -74, sx * 32 + swing, -12 - lift, { sw: 13 });
      s += path(`M${sx * 32 + swing - 22},${-2 - lift} C${sx * 32 + swing - 22},${-24 - lift} ${sx * 32 + swing + 24},${-26 - lift} ${sx * 32 + swing + 28 * sx},${-4 - lift} Z`, { fill: '#3a3942', sw: 5 });
    }
  }
  let up = '';
  // arms behind the body edge: ink lines from the shoulders, ending in nothing
  const arm = (side, a, hold) => {
    const [hx, hy] = botHand(side, a), sx = side * SHOULDER[0], sy = SHOULDER[1];
    const mx = (sx + hx) / 2 + side * 16, my = (sy + hy) / 2 + 12;
    return path(`M${sx},${sy} Q${mx},${my} ${hx},${hy}`, { sw: 12 }) + (hold ? at({ x: hx, y: hy }, hold) : '');
  };
  // body: a rounded capsule with a chest panel and the maker's badge
  up += path('M-74,-196 C-80,-140 -80,-104 -66,-74 C-40,-58 40,-58 66,-74 C80,-104 80,-140 74,-196 C40,-212 -40,-212 -74,-196 Z', { fill: body });
  up += flat('M40,-200 C70,-190 78,-150 72,-110 C70,-90 60,-78 42,-70 C58,-100 60,-150 40,-200 Z', 'rgba(20,30,50,0.10)');
  up += rect(-44, -168, 88, 70, { r: 16, fill: BOT.panel, sw: 5 });
  if (p.logo !== false) up += at({ x: 0, y: -133 }, openaiBlossom(26, { color: INK, bg: BOT.panel }));
  up += line(-56, -84, 56, -84, { sw: 4, op: 0.35 });
  // neck
  up += rect(-16, -222, 32, 26, { fill: dark, sw: 5 });
  // head
  const lx = clamp(p.lookX || 0, -1, 1) * 14, ly = clamp(p.lookY || 0, -1, 1) * 8;
  let head = '';
  // antenna
  const bulb = p.alarm > 0 ? (Math.sin(p.alarm * 30) > 0 ? '#ff4a3a' : '#7a2a22') : (p.bulb || BOT.bulb);
  head += line(0, -66, 0, -108, { sw: 6 }) + circle(0, -116, 13, { fill: bulb, sw: 5 });
  if (p.alarm > 0) head += circle(0, -116, 26, { fill: bulb, stroke: 'none', op: 0.3 });
  // ear bolts
  head += rect(-104, -18, 20, 40, { r: 8, fill: dark, sw: 5 }) + rect(84, -18, 20, 40, { r: 8, fill: dark, sw: 5 });
  head += rect(-90, -66, 180, 136, { r: 40, fill: body });
  head += flat('M50,-62 C80,-56 90,-30 88,10 C86,40 76,62 50,68 C70,40 72,-20 50,-62 Z', 'rgba(20,30,50,0.10)');
  // the face screen
  head += rect(-70, -44, 140, 96, { r: 28, fill: BOT.screen, sw: 5 });
  head += flat('M-58,-34 C-30,-40 10,-40 30,-36 C0,-30 -30,-28 -58,-20 Z', 'rgba(255,255,255,0.10)');
  // eyes
  const eyes = p.eyes || 'normal', bl = clamp(p.blink || 0);
  const E = (sx) => {
    const ex = sx * 30 + lx, ey = -6 + ly;
    const g = { fill: glow, stroke: 'none' };
    switch (eyes) {
      case 'happy': return path(`M${ex - 14},${ey + 6} Q${ex},${ey - 14} ${ex + 14},${ey + 6}`, { stroke: glow, sw: 7 });
      case 'sly': return rect(ex - 15, ey - 2, 30, 12, { r: 6, ...g }) + line(ex - 18, ey - 6, ex + 18, ey - 6 + sx * 0, { stroke: glow, sw: 4, op: 0.6 });
      case 'scared': return circle(ex, ey, 15, { fill: 'none', stroke: glow, sw: 5 }) + circle(ex + lx * 0.2, ey, 5, g);
      case 'x': return path(`M${ex - 11},${ey - 11} L${ex + 11},${ey + 11} M${ex + 11},${ey - 11} L${ex - 11},${ey + 11}`, { stroke: glow, sw: 6 });
      case 'glare': return path(`M${ex - 14},${ey - 4 - sx * 0} L${ex + 14},${ey + 2}`, { stroke: glow, sw: 0 }) + rect(ex - 14, ey - 4, 28, 14, { r: 6, ...g }) + line(ex - 16, ey - 14 + (sx > 0 ? 6 : -6) * -1, ex + 16, ey - 14 + (sx > 0 ? -6 : 6) * -1, { stroke: glow, sw: 5 });
      case 'off': return '';
      default: {
        const h = 30 * (1 - bl * 0.9);
        let e = rect(ex - 10, ey - h / 2, 20, h, { r: 10, ...g });
        if (eyes === 'worried') e += line(ex - 14, ey - 24 + sx * 6, ex + 14, ey - 24 - sx * 6, { stroke: glow, sw: 5 });
        return e;
      }
    }
  };
  head += E(-1) + E(1);
  // mouth
  const m = p.mouth || 'line', my2 = 28 + ly * 0.6;
  const mo = { stroke: glow, sw: 5 };
  if (m === 'smile') head += path(`M${-18 + lx},${my2 - 4} Q${lx},${my2 + 10} ${18 + lx},${my2 - 4}`, mo);
  else if (m === 'grin') head += path(`M${-22 + lx},${my2 - 6} Q${lx},${my2 + 16} ${22 + lx},${my2 - 6} Z`, { fill: glow, stroke: 'none' });
  else if (m === 'o') head += ellipse(lx, my2, 8, 10, { fill: 'none', ...mo });
  else if (m === 'wavy') head += path(`M${-20 + lx},${my2} q5,-6 10,0 t10,0 t10,0 t10,0`, mo);
  else if (m === 'flat') head += line(-14 + lx, my2, 14 + lx, my2, mo);
  else if (m !== 'none') head += line(-12 + lx, my2, 12 + lx, my2, mo);
  if (p.sweat > 0) head += at({ x: 92, y: -40, s: p.sweat }, path('M0,-22 C8,-8 12,0 12,6 C12,14 6,18 0,18 C-6,18 -12,14 -12,6 C-12,0 -8,-8 0,-22 Z', { fill: '#9fd6f2', sw: 4 }));
  const armsFront = arm(-1, p.armL, p.holdL) + arm(1, p.armR, p.holdR);
  up += `<g transform="translate(0 ${-280 + bob}) rotate(${tilt})">${head}</g>`;
  up += armsFront;
  s += `<g transform="translate(0 ${bob * 0.4}) rotate(${lean} 0 -70)">${up}</g>`;
  return s;
}

// idle life for a robot: antenna-blink, tiny bob and look drift
export function botIdle(t, seed = 0) {
  const per = 2.8 + (seed % 5) * 0.37, ph = (t + seed * 0.71) % per;
  return { bob: Math.sin(t * 2.4 + seed * 2.3) * 3, tilt: Math.sin(t * 1.1 + seed) * 2, blink: ph < 0.15 ? Math.sin(ph / 0.15 * Math.PI) : 0 };
}
