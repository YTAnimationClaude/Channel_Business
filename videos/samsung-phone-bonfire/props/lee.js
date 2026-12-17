// Loose caricature of Samsung chairman Lee Kun-hee (1995) and the factory workers' headband, built on the house rig.
// Lee: black hair combed straight back from a high forehead (glossy, with comb lines), heavy straight brows,
// heavy upper lids, a dark navy suit with a white shirt and a deep red tie. Use lee(pose) like person(cfg, pose).
import { C, INK, path, ellipse, circle, rect, line, flat, text, at } from '../../../engine/core.js';
import { person, tone } from '../../../engine/character.js';

export const leeCfg = { skin: '#efc49a', hair: 'bald', hairColor: '#1c1b22',
  outfit: { type: 'suit', color: '#262a3a', shirt: '#fbf8f0', tie: '#8e2a33' } };

const HAIR = '#22212a', HAIR_HI = '#5b5a68';

// in head coordinates (centre 0,0, radius 96)
function slick(face) {
  const k = face < -0.2 ? -1 : 1;
  const X = (pts) => pts.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${+x * k},${y}`);
  let s = '';
  // a smooth helmet of hair, combed back: hairline high and gently rounded, full at the sides above the ears
  s += path(X('M-101,-6 C-112,-70 -78,-122 -6,-126 C70,-128 112,-82 101,-6 C97,-30 92,-46 82,-58 C58,-76 30,-84 0,-84 C-30,-84 -58,-78 -80,-60 C-90,-46 -97,-28 -101,-6 Z'), { fill: HAIR, sw: 6 });
  // sides
  s += path('M-99,-10 C-104,6 -102,18 -96,26 C-94,12 -94,0 -94,-12 Z', { fill: HAIR, sw: 4 }) + path('M99,-10 C104,6 102,18 96,26 C94,12 94,0 94,-12 Z', { fill: HAIR, sw: 4 });
  // comb lines running back, and a sheen
  for (const d of ['M-50,-80 C-46,-100 -30,-114 -10,-120', 'M-14,-84 C-8,-104 6,-116 26,-120', 'M24,-82 C34,-100 50,-110 66,-112', 'M58,-72 C72,-88 86,-92 96,-90'])
    s += path(X(d), { stroke: HAIR_HI, sw: 4, op: 0.8 });
  s += path(X('M-70,-92 C-40,-114 10,-122 52,-114'), { stroke: '#8a8a98', sw: 8, op: 0.55 });
  return s;
}
// heavy lids drawn over the rig's eyes (same geometry as the rig's face())
function lids(p) {
  const fx = (p.face ?? 0) * 22 + (p.lookX ?? 0) * 6, ey = -6 + (p.lookY ?? 0) * 6;
  if ((p.blink ?? 0) > 0.85 || p.eyes) return '';
  const wide = p.wide ? 1.35 : 1;
  let s = '';
  for (const sx of [-1, 1]) {
    const cx = sx * 31 + fx + (p.lookX ?? 0) * 3;
    const lo = wide > 1 ? 9 : 1;
    s += path(`M${cx - 15},${ey - lo} Q${cx},${ey - lo - 9} ${cx + 15},${ey - lo} L${cx + 15},${ey - 17} L${cx - 15},${ey - 17} Z`, { fill: leeCfg.skin, stroke: 'none' });
    s += path(`M${cx - 14},${ey - lo} Q${cx},${ey - lo - 9} ${cx + 14},${ey - lo}`, { sw: 5.5 });
  }
  return s;
}

export function lee(p = {}) {
  let s = person(leeCfg, { brow: p.brow, ...p });
  if (p.view === 'back') {
    const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
    return s + `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${path('M-99,20 C-118,-70 -56,-124 0,-120 C56,-124 118,-70 99,20 C70,60 -70,60 -99,20 Z', { fill: HAIR, sw: 6 })}</g></g>`;
  }
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  const fx = (p.face ?? 0) * 22;
  const jowl = path(`M${-70 + fx * 0.5},40 Q${-66 + fx * 0.5},70 ${-44 + fx * 0.5},80`, { stroke: tone(leeCfg.skin, -0.35), sw: 4.5 }) + path(`M${70 + fx * 0.5},40 Q${66 + fx * 0.5},70 ${44 + fx * 0.5},80`, { stroke: tone(leeCfg.skin, -0.35), sw: 4.5 });
  const head = jowl + lids(p) + slick(p.face ?? 0);
  s += `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${head}</g></g>`;
  return s;
}

let bandClips = 0;
// Factory worker with a white headband tied round the forehead (drawn over the rig's hair). cfg = any rig config.
// band = text on the band (keep it short), bandColor = cloth.
export function worker(cfg, p = {}, { band = '', bandColor = '#fbf8f0', bandInk = '#c8323a' } = {}) {
  let s = person(cfg, p);
  if (p.view === 'back') {
    const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
    const hb = path('M-100,-40 C-60,-28 60,-28 100,-40 L100,-14 C60,-2 -60,-2 -100,-14 Z', { fill: bandColor, sw: 5 }) +
      path('M-6,-22 C-30,0 -40,24 -30,44 M6,-22 C24,2 40,20 36,42', { stroke: bandColor, sw: 14 }) + path('M-6,-22 C-30,0 -40,24 -30,44 M6,-22 C24,2 40,20 36,42', { sw: 4 }) + circle(0, -22, 12, { fill: bandColor, sw: 4 });
    return s + `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${hb}</g></g>`;
  }
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0, fx = (p.face ?? 0) * 22;
  // The band is a little taller than the first cut and the writing sits centred inside it, clipped to the cloth, so no
  // letter ever hangs off the band (owner, 2026-12-08: "the writing on the headbands ... is not fully on the headband").
  const shape = `M-99,-62 C-60,-80 60,-80 99,-62 L97,-32 C60,-44 -60,-44 -97,-32 Z`;
  let hb = path(shape, { fill: bandColor, sw: 5 });
  if (band) {
    const id = `hbclip${++bandClips}`;
    hb += `<clipPath id="${id}"><path d="${shape}"/></clipPath><g clip-path="url(#${id})">` +
      text(band, fx * 0.5, -48, { size: 22, font: 'print', fill: bandInk, weight: 700 }) + '</g>' + path(shape, { fill: 'none', sw: 5 });
  }
  s += `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${hb}</g></g>`;
  return s;
}

// A worker seen from behind, waist up, for crowds in the foreground (the rig has no back of the clothes).
// Origin = the floor point under the figure, as person(). hair = 'short' | 'bob'; sway = small sideways lean (deg).
export function backWorker({ jacket = '#9fb4c8', hair = 'short', hairColor = '#1c1b22', skin = C.skin2, band = true, sway = 0, bob = 0, armUp = 0 } = {}) {
  const dark = tone(jacket, -0.22);
  let body = path('M-80,-60 C-96,-150 -92,-236 -66,-276 C-40,-300 40,-300 66,-276 C92,-236 96,-150 80,-60 Z', { fill: jacket });
  body += path('M-30,-292 C-12,-276 12,-276 30,-292 L36,-270 C12,-258 -12,-258 -36,-270 Z', { fill: dark, sw: 5 });          // collar
  body += line(0, -262, 0, -70, { stroke: dark, sw: 4 }) + flat('M30,-280 C60,-240 66,-150 56,-60 L80,-60 C96,-150 92,-236 66,-276 Z', 'rgba(0,0,0,0.13)');
  // arms hang at the sides (lines); armUp raises the right one (a fist-pump without a hand)
  body += path('M-70,-262 Q-104,-190 -96,-120', { sw: 12 }) + (armUp > 0 ? path(`M70,-262 Q${110 + 20 * armUp},${-300 - 60 * armUp} ${100 + 10 * armUp},${-330 - 140 * armUp}`, { sw: 12 }) : path('M70,-262 Q104,-190 96,-120', { sw: 12 }));
  let head = ellipse(-95, 0, 13, 18, { fill: skin, sw: 6 }) + ellipse(95, 0, 13, 18, { fill: skin, sw: 6 }) + circle(0, 0, 96, { fill: skin });
  head += hair === 'bob' ? path('M-108,84 C-134,-40 -78,-126 0,-122 C78,-126 134,-40 108,84 C70,96 -70,96 -108,84 Z', { fill: hairColor, sw: 6 }) : path('M-100,52 C-120,-70 -56,-124 0,-120 C56,-124 120,-70 100,52 C76,74 40,80 0,80 C-40,80 -76,74 -100,52 Z', { fill: hairColor, sw: 6 }) + path('M-50,56 L-46,74 M0,60 L0,80 M50,56 L46,74', { stroke: '#5b5a68', sw: 4, op: 0.5 });
  head += path('M-60,-80 C-30,-104 20,-108 60,-90', { stroke: '#5b5a68', sw: 6, op: 0.7 });
  if (band) head += path('M-101,-44 C-60,-32 60,-32 101,-44 L100,-18 C60,-6 -60,-6 -100,-18 Z', { fill: '#fbf8f0', sw: 5 }) +
    path('M-4,-24 C-26,-2 -36,20 -28,40', { stroke: '#fbf8f0', sw: 14 }) + path('M-4,-24 C-26,-2 -36,20 -28,40', { sw: 4 }) +
    path('M4,-24 C22,0 36,18 32,40', { stroke: '#fbf8f0', sw: 14 }) + path('M4,-24 C22,0 36,18 32,40', { sw: 4 }) + circle(0, -24, 12, { fill: '#fbf8f0', sw: 4 });
  return `<g transform="translate(0 ${bob}) rotate(${sway} 0 -60)">${body}<g transform="translate(0 -372)">${head}</g></g>`;
}
