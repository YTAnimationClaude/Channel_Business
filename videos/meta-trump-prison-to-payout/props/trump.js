// Loose caricature of President Trump for this video (the owner asked for it on 2026-12-06), drawn with the house
// rig plus three signature features the rig has no option for: the big swept golden hair, the pale "goggle" patches
// around the eyes on a tanned face, and the very long red tie. Use trump(pose) like person(cfg, pose).
// Here he is the story's other main player, named in nearly every line (SOURCES.md, "Drawing Trump outside his terms"). Copied from videos/nvidia-ceo-eleven-days/props/trump.js.
import { C, INK, path, ellipse, circle, at } from '../../../engine/core.js';
import { person, handPos, tone } from '../../../engine/character.js';

export const trumpCfg = { skin: '#f2b67c', hair: 'bald', hairColor: '#f0c35a', browColor: '#b98a3a',
  outfit: { type: 'suit', color: '#24305a', shirt: '#fbf8f0', tie: '#d4352c' } };

const GOLD = '#f0c35a', GOLD_HI = '#fbe7a6', GOLD_LO = '#c48f35';

// hair, in head coordinates (head centre 0,0, radius 96)
function hair(face) {
  const k = face < -0.2 ? -1 : 1;           // the swoop always sweeps toward the side the face turns to
  const X = (x) => x * k;
  const P = (pts) => pts.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${X(+x)},${y}`);
  let s = '';
  // back volume and the sides swept back over the ears
  s += path(P('M-104,8 C-124,-56 -100,-126 -30,-146 C34,-162 108,-132 120,-66 C128,-30 118,0 104,10 C98,-24 92,-40 80,-50 C40,-48 -10,-46 -50,-60 C-74,-50 -94,-26 -104,8 Z'), { fill: GOLD, sw: 6 });
  // the front swoop: from the parting on one side, over the top, curling down over the other side of the forehead
  s += path(P('M-84,-86 C-96,-150 -10,-176 60,-150 C110,-130 134,-84 118,-40 C112,-30 104,-28 100,-34 C98,-50 88,-60 72,-60 C56,-46 26,-46 4,-54 C-26,-62 -60,-62 -84,-86 Z'), { fill: GOLD, sw: 6 });
  s += path(P('M100,-34 C108,-44 112,-56 104,-66'), { stroke: GOLD_LO, sw: 4, op: 0.7 });
  s += path(P('M-74,-112 C-40,-150 40,-152 96,-110'), { stroke: GOLD_HI, sw: 10, op: 0.9 });
  s += path(P('M-40,-82 C0,-98 54,-96 92,-74'), { stroke: GOLD_LO, sw: 4, op: 0.7 });
  s += path(P('M-20,-66 C14,-76 60,-74 96,-54'), { stroke: GOLD_LO, sw: 4, op: 0.6 });
  s += path(P('M-96,-40 C-100,-70 -88,-100 -60,-120'), { stroke: GOLD_LO, sw: 4, op: 0.55 });
  s += path(P('M-78,-92 C-84,-80 -92,-66 -98,-50'), { stroke: GOLD_LO, sw: 4, op: 0.55 });
  return s;
}

// pale patches around the eyes, with the eyes redrawn on top (same geometry as the rig's face())
function goggles(p) {
  const fx = (p.face ?? 0) * 22 + (p.lookX ?? 0) * 6, ey = -6 + (p.lookY ?? 0) * 6;
  const b = Math.min(1, Math.max(0, p.blink ?? 0)), ry = 12 + (1.2 - 12) * b, wide = p.wide ? 1.35 : 1;
  let s = '';
  for (const sx of [-1, 1]) s += ellipse(sx * 31 + fx, ey + 3, 21, 15, { fill: '#f8dcc0', stroke: 'none' });
  for (const sx of [-1, 1]) {
    const cx = sx * 31 + fx + (p.lookX ?? 0) * 3;
    if (b > 0.85) s += path(`M${cx - 11},${ey + 1} Q${cx},${ey + 8} ${cx + 11},${ey + 1}`, { sw: 5.5 });
    else s += ellipse(cx, ey, 8.2 * wide, ry * wide, { fill: INK, stroke: 'none' }) + (b < 0.3 ? circle(cx + 2.8, ey - 4.5, 2.8, { fill: '#fff', stroke: 'none' }) : '');
  }
  return s;
}

// a long red tie down past the belt, drawn under the arm lines (passed to the rig as holdL, then moved back)
const longTie = path('M-9,-280 L9,-280 L19,-120 L0,-96 L-19,-120 Z', { fill: '#d4352c', sw: 4.5 }) +
  path('M-5,-250 L12,-234 M-9,-210 L15,-190 M-12,-168 L17,-146', { stroke: 'rgba(255,255,255,0.3)', sw: 4 });

export function trump(p = {}) {
  const aL = handPos(-1, p.armL);
  const hold = at({ x: -aL[0], y: -aL[1] }, longTie) + (p.holdL || '');
  let s = person(trumpCfg, { ...p, holdL: hold });
  if (p.view === 'back') return s;
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  const head = goggles(p) + hair(p.face ?? 0);
  s += `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${head}</g></g>`;
  return s;
}
