// Cast for "paramount-steals-warner-bros". Real, living business leaders are loose caricatures built on the house rig
// with two or three signature features (docs/STYLE.md, Characters); board members and shareholders are generic.
// Each keeps the same look for the whole video.
import { C, INK, path, ellipse, at, flat } from '../../engine/core.js';
import { person, handPos, tone } from '../../engine/character.js';

// David Ellison (Paramount Skydance): short dark hair swept up at the front, dark stubble along the jaw, a navy
// suit with an open-collared white shirt and no tie.
export const davidCfg = { skin: C.skin1, hair: 'side', hairColor: '#3a2a20', outfit: { type: 'suit', color: '#24305a', shirt: '#fbf8f0', tie: '#fbf8f0' } };
// Larry Ellison (his father, Oracle's founder): tanned, short white hair, a short white beard, a dark suit over a
// black shirt.
export const larryCfg = { skin: '#e2a878', hair: 'short', hairColor: '#e9e5dc', browColor: '#b9b3a6', outfit: { type: 'suit', color: '#2a2932', shirt: '#1c1b22', tie: '#1c1b22' } };
// Netflix (co-CEO Ted Sarandos, loosely): grey hair, short grey beard, black suit, Netflix-red tie.
export const netflixCfg = { skin: C.skin1, hair: 'short', hairColor: '#9a958c', browColor: '#6b675f', outfit: { type: 'suit', color: '#1f1f24', shirt: '#fbf8f0', tie: '#e50914' } };
// Warner Bros. Discovery's CEO (David Zaslav, loosely): grey hair at the sides, high forehead, grey suit, blue tie.
export const wbdCfg = { skin: '#efc49a', hair: 'sides', hairColor: '#b9b3a6', glasses: false, outfit: { type: 'suit', color: '#5b5a68', shirt: '#fbf8f0', tie: '#1d5bbf' } };

// WBD's board (generic)
export const board = [
  { skin: C.skin2, hair: 'bob', hairColor: '#2a1d18', outfit: { type: 'dress', color: C.purple } },
  { skin: C.skin1, hair: 'parted', hairColor: '#7a6a5a', glasses: 'round', outfit: { type: 'suit', color: '#4b4f58', tie: '#2c4a78' } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#2c3a5a', tie: C.red } },
  { skin: C.skin1, hair: 'bun', hairColor: '#d9a84a', outfit: { type: 'shirt', color: '#e9e4d8' } },
];
// shareholders (generic crowd)
export const crowd = [
  { skin: C.skin1, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'shirt', color: C.orange } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#4a7fc1', tie: C.yellow } },
  { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'plaid', color: C.green } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.red } },
  { skin: C.skin1, hair: 'sides', hairColor: '#c9c6c0', glasses: 'round', outfit: { type: 'suit', color: '#5c3a26', tie: C.teal } },
  { skin: C.skin2, hair: 'cap', hairColor: C.blue, outfit: { type: 'tee', color: C.yellow, print: false } },
];

// the open collar: a white shirt V painted over the rig's tie (passed as holdL and moved back to the body, like the
// tie overlay of video nvidia-h20-no-backdoors), with the collar points.
const openCollar = (shirt) => path('M-30,-310 L0,-196 L30,-310 Z', { fill: shirt, sw: 5 }) + path('M-30,-310 L-8,-268 L-22,-258 Z M30,-310 L8,-268 L22,-258 Z', { fill: tone(shirt, -0.08), sw: 4 }) + path('M0,-262 L0,-232', { stroke: tone(shirt, -0.25), sw: 3 });
function withCollar(cfg, p) {
  const aL = handPos(-1, p.armL);
  return person(cfg, { ...p, holdL: at({ x: -aL[0], y: -aL[1] }, openCollar(cfg.outfit.shirt)) + (p.holdL || '') });
}
// stubble: a soft shaded jaw drawn over the face (head coordinates), then the mouth is still the rig's on top? The
// rig draws the mouth inside the head group, so the stubble goes under a re-drawn nothing: keep it light and low.
function stubble(face) {
  const fx = face * 22;
  return flat(`M${-88 + fx * 0.3},10 C${-80 + fx * 0.3},70 ${-40 + fx},100 ${fx},100 C${40 + fx},100 ${80 + fx * 0.3},70 ${88 + fx * 0.3},10 C${70 + fx * 0.3},40 ${40 + fx},48 ${fx},${66} C${-40 + fx},48 ${-70 + fx * 0.3},40 ${-88 + fx * 0.3},10 Z`, '#3a2a20', 0.22);
}
const headGroup = (p, inner) => {
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  return `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${inner}</g></g>`;
};

export const david = (p = {}) => {
  let s = withCollar(davidCfg, p);
  if (p.view !== 'back') s += headGroup(p, stubble(p.face ?? 0));
  return s;
};
// a short trimmed beard along the jaw that stays clear of the mouth (the rig's own beard is a full one)
function shortBeard(face, color) {
  const fx = face * 24, X = (x) => x + fx * (1 - Math.abs(x) / 130);
  const d = `M${X(-92)},6 C${X(-88)},70 ${X(-50)},102 ${X(0)},102 C${X(50)},102 ${X(88)},70 ${X(92)},6 C${X(84)},34 ${X(62)},46 ${X(46)},50 C${X(34)},68 ${X(18)},76 ${X(0)},76 C${X(-18)},76 ${X(-34)},68 ${X(-46)},50 C${X(-62)},46 ${X(-84)},34 ${X(-92)},6 Z`;
  return path(d, { fill: color, sw: 5 }) + path(`M${X(-56)},70 q4,10 2,18 M${X(0)},84 v12 M${X(56)},70 q-4,10 -2,18`, { stroke: tone(color, -0.3), sw: 3.5, op: 0.6 });
}
export const larry = (p = {}) => {
  let s = withCollar(larryCfg, p);
  if (p.view !== 'back') s += headGroup(p, shortBeard(p.face ?? 0, '#e9e5dc'));
  return s;
};
export const netflixBoss = (p = {}) => {
  let s = person(netflixCfg, p);
  if (p.view !== 'back') s += headGroup(p, shortBeard(p.face ?? 0, '#9a958c'));
  return s;
};
export const wbdBoss = (p = {}) => person(wbdCfg, p);
