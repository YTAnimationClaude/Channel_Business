// Spirit's yellow Airbus, side view, redrawn by hand in the channel's ink style (owner, 2026-12-08 and 2026-12-12: the
// company's real logo sits on its products where the real ones carry it: here the big black lowercase "spirit" on the
// yellow fuselage). Nose to the right. Origin = on the ground under the middle of the fuselage; length about 960 units.
import { C, INK, path, rect, circle, ellipse, line, at, flat, clipPathD } from '../../../engine/core.js';
import { spiritWord, SPIRIT_YELLOW } from './logos.js';

const FUSE = 'M-370,-188 L320,-188 C392,-188 442,-166 462,-128 C466,-114 458,-96 440,-88 C416,-78 392,-74 360,-74 L-250,-74 C-320,-78 -400,-118 -462,-160 C-468,-172 -458,-182 -440,-185 Z';

// gear: 0 up (flying) .. 1 down; lit: cabin windows lit (0..1); word: false hides the wordmark; tilt handled by caller
export function spiritPlane({ gear = 1, lit = 0, word = true, yellow = SPIRIT_YELLOW, flame = 0, t = 0, dim = 0 } = {}) {
  const dark = '#c9a800', belly = '#e2c400';
  let s = '';
  // far wing (behind the fuselage), a darker sliver
  s += path('M-40,-150 L-150,-206 L-190,-206 L-110,-150 Z', { fill: dark, sw: 5 });
  // vertical fin
  s += path('M-262,-186 L-388,-372 L-456,-372 L-438,-176 Z', { fill: yellow, sw: 7 });
  s += path('M-300,-230 L-405,-372', { stroke: 'rgba(0,0,0,0.08)', sw: 24 });
  s += path('M-424,-334 L-452,-334', { stroke: dark, sw: 5 });
  // fuselage
  const [cd, cid] = clipPathD(FUSE);
  let inner = flat('M-500,-120 H520 V-60 H-500 Z', belly) + flat('M-500,-188 H520 V-176 H-500 Z', 'rgba(255,255,255,0.35)');
  // windows
  for (let x = -240; x <= 300; x += 34) {
    if (x > -10 && x < 30) continue;
    inner += rect(x, -158, 16, 22, { r: 8, fill: lit ? '#fff2b8' : '#3a4a5c', sw: 3.5 });
  }
  // doors
  inner += rect(312, -170, 36, 80, { r: 10, stroke: 'rgba(0,0,0,0.35)', sw: 4 }) + rect(-292, -168, 34, 78, { r: 10, stroke: 'rgba(0,0,0,0.35)', sw: 4 });
  inner += rect(-2, -166, 24, 56, { r: 6, stroke: 'rgba(0,0,0,0.3)', sw: 4 });
  // cockpit windows
  inner += path('M382,-162 L420,-162 L440,-142 L380,-140 Z', { fill: '#3a4a5c', sw: 4 }) + line(408, -162, 404, -140, { sw: 4 });
  // the wordmark, big and black on the forward fuselage (the real livery's place for it)
  if (word) inner += at({ x: 120, y: -82 }, spiritWord(64, { fill: INK }));
  s += path(FUSE, { fill: yellow }) + cd + `<g clip-path="url(#${cid})">${inner}</g>` + path(FUSE);
  // horizontal tail
  s += path('M-352,-150 L-470,-136 L-486,-124 L-372,-128 Z', { fill: yellow, sw: 6 });
  // near wing: swept, coming down toward us
  s += path('M-90,-104 L80,-104 L-60,-6 L-150,-6 Z', { fill: yellow, sw: 7 }) + path('M-150,-6 L-60,-6 L-70,-24 L-152,-24 Z', { fill: dark, sw: 5 });
  s += path('M-150,-6 L-168,-46 L-158,-46 L-138,-12 Z', { fill: yellow, sw: 5 });
  // engine under the wing
  s += ellipse(-10, -52, 92, 34, { fill: yellow, sw: 7 }) + ellipse(76, -52, 12, 30, { fill: '#2a2932', sw: 5 }) + path('M-80,-40 C-40,-30 20,-30 60,-36', { stroke: 'rgba(0,0,0,0.18)', sw: 8 });
  s += path('M-102,-52 L-128,-48 L-102,-40 Z', { fill: '#8d8a86', sw: 4 });
  if (flame > 0) s += path(`M-128,-48 l${-60 * flame},-10 l${30 * flame},10 l${-60 * flame},10 Z`, { fill: C.orange, sw: 4 });
  // landing gear
  if (gear > 0.02) {
    const g = gear;
    const wheel = (x, y, r) => circle(x, y, r, { fill: '#2a2932', sw: 5 }) + circle(x, y, r * 0.42, { fill: '#8d8a86', sw: 3 });
    s += line(-30, -74, -30, -74 + 50 * g, { sw: 9 }) + wheel(-44, -74 + 50 * g, 24 * g) + wheel(-14, -74 + 50 * g, 24 * g);
    s += line(370, -76, 370, -76 + 52 * g, { sw: 8 }) + wheel(370, -76 + 56 * g, 19 * g);
  }
  if (dim) s += path(FUSE, { fill: '#0b1020', stroke: 'none', op: dim });
  return s;
}

// A plane seen almost head-on through a terminal window, parked at the gate (simplified). Origin = ground under the nose.
export function planeNoseOn({ yellow = SPIRIT_YELLOW, lit = 0 } = {}) {
  let s = '';
  s += path('M-420,-176 L-40,-150 L-40,-128 L-420,-146 Z', { fill: yellow, sw: 6 }) + path('M420,-176 L40,-150 L40,-128 L420,-146 Z', { fill: yellow, sw: 6 });
  s += ellipse(-170, -110, 52, 50, { fill: yellow, sw: 6 }) + ellipse(-170, -110, 32, 30, { fill: '#2a2932', sw: 4 });
  s += ellipse(170, -110, 52, 50, { fill: yellow, sw: 6 }) + ellipse(170, -110, 32, 30, { fill: '#2a2932', sw: 4 });
  s += path('M0,-350 L-18,-250 L18,-250 Z', { fill: yellow, sw: 6 });
  s += circle(0, -190, 110, { fill: yellow, sw: 7 }) + path('M-60,-214 L-20,-222 L-20,-200 L-66,-196 Z', { fill: lit ? '#fff2b8' : '#3a4a5c', sw: 4 }) + path('M60,-214 L20,-222 L20,-200 L66,-196 Z', { fill: lit ? '#fff2b8' : '#3a4a5c', sw: 4 });
  s += line(0, -80, 0, -26, { sw: 9 }) + circle(0, -20, 20, { fill: '#2a2932', sw: 5 });
  return s;
}
