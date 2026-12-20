// Cast for "ea-55-billion-buyout". Jared Kushner is a loose caricature on the house rig (docs/STYLE.md, Characters):
// neat dark side-parted hair, boyish clean-shaven face, slim navy suit, white shirt, thin dark tie. Everybody else is
// generic: the Saudi fund's man (white thobe, red-and-white shemagh with a black agal, short black beard; no real
// person), Silver Lake's partner, EA's boss, a banker, two senators, shareholders and EA staff. Each keeps one look.
import { C, INK, at, path, ellipse, circle, line, flat, clipPathD } from '../../engine/core.js';
import { person, tone } from '../../engine/character.js';
import { flagPin } from './props/logos.js';

export const kushnerCfg = { skin: '#f3d2b4', hair: 'side', hairColor: '#4a3326', outfit: { type: 'suit', color: '#1f2945', shirt: '#fbf8f0', tie: '#22232c' } };
export const saudiCfg = { skin: '#d9a77c', hair: 'bald', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#f4f1ea' } };
export const silverCfg = { skin: C.skin1, hair: 'sides', hairColor: '#b8b4ac', glasses: 'rect', outfit: { type: 'suit', color: '#4a4c58', shirt: '#fbf8f0', tie: '#3f6fb0' } };
export const eaBossCfg = { skin: '#efc49a', hair: 'short', hairColor: '#5a4030', outfit: { type: 'suit', color: '#2f3b52', shirt: '#dfe8f3', tie: '#c8423a' } };
export const bankerCfg = { skin: C.skin2, hair: 'sides', hairColor: '#6b5a4a', glasses: 'round', moustache: true, outfit: { type: 'suit', color: '#3a3a44', shirt: '#fbf8f0', tie: '#2f7a4a' } };
export const senators = [
  { skin: C.skin1, hair: 'bob', hairColor: '#c9c3b8', glasses: 'rect', outfit: { type: 'suit', color: '#2c4a78', shirt: '#fbf8f0', tie: '#2c4a78' } },
  { skin: '#efc49a', hair: 'parted', hairColor: '#9a958c', outfit: { type: 'suit', color: '#33343f', shirt: '#fbf8f0', tie: '#a8322b' } },
];
export const crowd = [
  { skin: C.skin1, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'shirt', color: C.orange } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#4a7fc1', tie: C.yellow } },
  { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'plaid', color: C.green } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.red } },
  { skin: C.skin1, hair: 'sides', hairColor: '#c9c6c0', glasses: 'round', outfit: { type: 'suit', color: '#5c3a26', tie: C.teal } },
  { skin: C.skin2, hair: 'spiky', hairColor: '#3a2a20', outfit: { type: 'hoodie', color: C.purple } },
  { skin: C.skin3, hair: 'bob', hairColor: '#6b4226', glasses: 'round', outfit: { type: 'shirt', color: C.teal } },
];
export const staff = [
  { skin: C.skin2, hair: 'curly', hairColor: '#2a1d18', glasses: 'round', outfit: { type: 'hoodie', color: '#3d8f8a' } },
  { skin: C.skin1, hair: 'bun', hairColor: '#b0532c', outfit: { type: 'tee', color: '#e8893a', print: false } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'plaid', color: '#7a5aa6' } },
  { skin: C.skin3, hair: 'spiky', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'hoodie', color: '#4a7fc1' } },
];

// the head group of the rig (same transforms as person(): lean about the waist, then neck, tilt, head centre)
const headGroup = (p, inner) => {
  const lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  return `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})"><g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${inner}</g></g>`;
};
// the body group (lean only), for things worn on the chest
const bodyGroup = (p, inner) => `<g transform="translate(0 -88) rotate(${p.lean || 0}) translate(0 ${88 + (p.bob || 0) * 0.4})">${inner}</g>`;

// shemagh: a white cloth with a red check over the head, framing the face and falling to the shoulders behind the
// cheeks, held by a black double agal. Drawn in head coordinates (centre of the head = 0,0; face radius 96).
function shemagh(face = 0, back = false) {
  const fx = face * 16;
  const outer = `M-118,150 C-124,60 -122,-30 -104,-74 C-86,-118 -46,-132 0,-132 C46,-132 86,-118 104,-74 C122,-30 124,60 118,150 C90,166 54,170 26,160 C60,120 84,40 92,-34 C60,-50 30,-54 ${fx},-54 C-30,-54 -60,-50 -92,-34 C-84,40 -60,120 -26,160 C-54,170 -90,166 -118,150 Z`;
  const full = `M-118,150 C-124,60 -122,-30 -104,-74 C-86,-118 -46,-132 0,-132 C46,-132 86,-118 104,-74 C122,-30 124,60 118,150 C60,176 -60,176 -118,150 Z`;
  const d = back ? full : outer;
  const [defs, id] = clipPathD(d);
  let check = '';
  for (let x = -460; x <= 460; x += 30) check += line(x, -140, x + 330, 190, { stroke: '#c8342e', sw: 4, op: 0.8 }) + line(x, -140, x - 330, 190, { stroke: '#c8342e', sw: 4, op: 0.8 });
  let s = path(d, { fill: '#fbf8f0', sw: 0, stroke: 'none' }) + defs + `<g clip-path="url(#${id})">${check}${flat('M60,-140 L140,-140 L140,190 L40,190 C80,100 96,0 60,-140 Z', 'rgba(0,0,0,0.12)')}</g>` + path(d, { sw: 6 });
  // folds
  if (!back) s += path('M-108,40 q-4,50 0,96 M108,40 q4,50 0,96', { stroke: tone('#fbf8f0', -0.35), sw: 4 });
  // agal: two black rings round the crown
  s += path(`M-104,-74 C-70,-96 70,-96 104,-74`, { stroke: INK, sw: 15 }) + path(`M-100,-60 C-66,-80 66,-80 100,-60`, { stroke: INK, sw: 13 });
  s += path(`M-96,-80 C-60,-98 60,-98 96,-80`, { stroke: 'rgba(255,255,255,0.25)', sw: 3 });
  return s;
}

export const kushner = (p = {}) => {
  let s = person(kushnerCfg, p);
  if (p.view !== 'back' && p.pin !== false) s += bodyGroup(p, at({ x: -48, y: -262 }, flagPin('us', 26)));
  return s;
};
// a short trimmed black beard along the jaw and a moustache, clear of the mouth (head coordinates)
function shortBeard(face, color = '#1c1b22') {
  const fx = face * 24, X = (x) => x + fx * (1 - Math.abs(x) / 130);
  const d = `M${X(-90)},8 C${X(-86)},70 ${X(-50)},100 ${X(0)},100 C${X(50)},100 ${X(86)},70 ${X(90)},8 C${X(82)},34 ${X(62)},46 ${X(44)},52 C${X(32)},70 ${X(16)},76 ${X(0)},76 C${X(-16)},76 ${X(-32)},70 ${X(-44)},52 C${X(-62)},46 ${X(-82)},34 ${X(-90)},8 Z`;
  const mx = fx * 1.1, my = 44;
  return path(d, { fill: color, sw: 5 }) + path(`M${mx},${my - 18} C${mx - 10},${my - 24} ${mx - 26},${my - 18} ${mx - 30},${my - 4} C${mx - 16},${my - 8} ${mx - 8},${my - 8} ${mx},${my - 12} C${mx + 8},${my - 8} ${mx + 16},${my - 8} ${mx + 30},${my - 4} C${mx + 26},${my - 18} ${mx + 10},${my - 24} ${mx},${my - 18} Z`, { fill: color, sw: 3 });
}
export const saudi = (p = {}) => {
  // the shemagh's back panel hangs behind the shoulders, the front frame goes over the head
  const back = headGroup(p, path('M-118,40 C-130,120 -124,190 -110,230 L110,230 C124,190 130,120 118,40 Z', { fill: '#efe9df', sw: 6 }) + line(-60, 60, -64, 220, { stroke: '#c8342e', sw: 4, op: 0.5 }) + line(60, 60, 64, 220, { stroke: '#c8342e', sw: 4, op: 0.5 }));
  let s = back + person(saudiCfg, p);
  s += headGroup(p, (p.view === 'back' ? '' : shortBeard(p.face ?? 0)) + shemagh(p.face ?? 0, p.view === 'back'));
  return s;
};
export const silver = (p = {}) => person(silverCfg, p);
export const eaBoss = (p = {}) => person(eaBossCfg, p);
export const banker = (p = {}) => person(bankerCfg, p);
