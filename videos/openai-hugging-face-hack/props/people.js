// Loose caricatures of the two named people of this story, drawn with the house rig plus a few signature features
// the rig has no option for (docs/STYLE.md, Characters: real founders are recognisable by two or three features).
//  - Elon Musk: dark hair swept up and back from a high hairline with deep temples, a broad jaw, a dark suit with a
//    black tie (as he dressed for court in 2026).
//  - Sam Altman: slight build, short tousled light-brown hair pushed forward, big round eyes, navy suit with an open
//    collar and no tie.
// Use musk(pose) / altman(pose) like person(cfg, pose).
import { C, INK, path, ellipse, at, flat } from '../../../engine/core.js';
import { person, tone } from '../../../engine/character.js';

export const muskCfg = { skin: '#f1cfae', hair: 'bald', hairColor: '#3b2a20', browColor: '#2c201a',
  outfit: { type: 'suit', color: '#25252c', shirt: '#fbf8f0', tie: '#1f1f26' } };
export const altmanCfg = { skin: '#f6d6b6', hair: 'bald', hairColor: '#8a6142', browColor: '#6b4a32',
  outfit: { type: 'suit', color: '#34425f', shirt: '#fbf8f0', tie: '#7d9cc4' } };

// wraps head-space svg so it follows the rig's head (same transforms as person())
function onHead(p, svg) {
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  return `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${svg}</g></g>`;
}
const mirror = (svg, k) => k < 0 ? `<g transform="scale(-1 1)">${svg}</g>` : svg;

// Musk: swept-back hair with volume on top, deep temples, short sides; a broad jaw shadow
function muskHair(face) {
  const col = muskCfg.hairColor, hi = tone(col, 0.32), lo = tone(col, 0.55);
  let s = '';
  // sides, short, over the ears
  s += path('M-98,-6 C-104,-34 -100,-56 -88,-72 C-84,-50 -86,-28 -92,-4 Z', { fill: col, sw: 5 }) + path('M98,-6 C104,-34 100,-56 88,-72 C84,-50 86,-28 92,-4 Z', { fill: col, sw: 5 });
  // the top: a tall swept-back mass with an M-shaped hairline (deep temples, a rounded front tuft)
  s += path('M-90,-70 C-100,-128 -40,-160 10,-158 C70,-156 112,-118 96,-66 C86,-78 74,-84 62,-84 C52,-74 38,-72 26,-80 C14,-92 -10,-94 -26,-84 C-40,-76 -54,-76 -64,-84 C-76,-84 -86,-78 -90,-70 Z', { fill: col, sw: 6 });
  // swept-back strands and sheen
  s += path('M-48,-92 C-40,-122 -14,-142 22,-146', { stroke: hi, sw: 8, op: 0.85 }) + path('M30,-92 C40,-118 62,-132 82,-122', { stroke: hi, sw: 5, op: 0.8 });
  s += path('M-10,-90 C-6,-114 10,-132 40,-140', { stroke: lo, sw: 4, op: 0.5 }) + path('M-62,-84 C-66,-106 -54,-128 -30,-142', { stroke: lo, sw: 4, op: 0.5 }) + path('M58,-86 C66,-104 78,-114 92,-110', { stroke: lo, sw: 4, op: 0.5 });
  return mirror(s, face < -0.25 ? -1 : 1);
}
function muskJaw(p) {
  const fx = (p.face ?? 0) * 18;
  return flat(`M${-84 + fx * 0.3},40 C${-70 + fx * 0.3},92 ${-30 + fx},108 ${fx},108 C${30 + fx},108 ${70 + fx * 0.3},92 ${84 + fx * 0.3},40 C${70 + fx * 0.3},84 ${30 + fx},98 ${fx},98 C${-30 + fx},98 ${-70 + fx * 0.3},84 ${-84 + fx * 0.3},40 Z`, 'rgba(90,50,30,0.16)');
}
export function musk(p = {}) {
  let s = person(muskCfg, p);
  if (p.view === 'back') return s + onHead(p, path('M-96,10 C-110,-70 -56,-150 6,-152 C70,-150 112,-80 96,10 C70,30 -70,30 -96,10 Z', { fill: muskCfg.hairColor, sw: 6 }));
  return s + onHead(p, muskJaw(p) + muskHair(p.face ?? 0));
}

// Altman: short tousled hair pushed forward into a soft fringe, light brown
function altmanHair(face) {
  const col = altmanCfg.hairColor, hi = tone(col, 0.35), lo = tone(col, -0.3);
  let s = '';
  s += path('M-98,-4 C-104,-28 -100,-50 -90,-66 C-86,-44 -88,-24 -93,-2 Z', { fill: col, sw: 5 }) + path('M98,-4 C104,-28 100,-50 90,-66 C86,-44 88,-24 93,-2 Z', { fill: col, sw: 5 });
  // a tousled cap of hair with a choppy fringe falling forward
  s += path('M-98,-30 C-112,-98 -60,-136 0,-134 C62,-136 112,-98 98,-30 C92,-50 84,-58 74,-60 L64,-48 L52,-62 L36,-50 L22,-66 L4,-52 L-12,-68 L-28,-54 L-44,-68 L-60,-54 L-74,-64 C-86,-56 -94,-44 -98,-30 Z', { fill: col, sw: 6 });
  s += path('M-60,-96 C-40,-114 -8,-122 26,-118', { stroke: hi, sw: 8, op: 0.85 }) + path('M44,-110 C62,-100 76,-86 84,-70', { stroke: hi, sw: 5, op: 0.8 });
  s += path('M-36,-70 C-30,-90 -20,-104 -2,-112 M12,-70 C18,-88 30,-100 48,-104 M-70,-70 C-70,-88 -60,-102 -44,-112', { stroke: lo, sw: 4, op: 0.55 });
  return mirror(s, face < -0.25 ? -1 : 1);
}
export function altman(p = {}) {
  const s = person(altmanCfg, { wide: true, ...p });
  if (p.view === 'back') return s + onHead(p, path('M-96,10 C-110,-70 -56,-136 0,-136 C56,-136 110,-70 96,10 C70,30 -70,30 -96,10 Z', { fill: altmanCfg.hairColor, sw: 6 }));
  return s + onHead(p, altmanHair(p.face ?? 0));
}

// A tiny check render helper: both side by side. Origin = between their feet.
export function pairCheck(t = 0) {
  return at({ x: -220 }, musk({ face: 0.2, mood: 'smug' })) + at({ x: 220 }, altman({ face: -0.2, mood: 'neutral' }));
}
