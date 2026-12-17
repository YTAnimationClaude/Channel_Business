// Cast for "nike-35-dollar-swoosh". Loose caricatures: Phil Knight (1971: young accounting teacher, short brown
// side-swept hair, sideburns, brown sport-coat suit and a thin tie; 1983: same face, a little grey at the sides,
// navy jacket) and Carolyn Davidson (design student, long straight brown hair parted in the middle, mustard
// sweater). Long hair is not a rig option, so carolyn() draws it behind person() (same transforms as the head).
import { C, path, at } from '../../engine/core.js';
import { person, tone } from '../../engine/character.js';

export const knight = { skin: C.skin2, hair: 'short', hairColor: '#a07848', outfit: { type: 'suit', color: '#7a5a3c', shirt: '#f1ead8', tie: '#2c4a78' }, shoeColor: '#4a3426' };
export const knight83 = { skin: C.skin2, hair: 'short', hairColor: '#9a8468', outfit: { type: 'suit', color: '#2f3a55', shirt: '#fbf8f0', tie: C.red }, shoeColor: '#2a2932' };
export const carolynCfg = { skin: C.skin1, hair: 'parted', hairColor: '#6e4428', outfit: { type: 'tee', color: '#d9a23a', print: false }, shoeColor: '#7a4a2c' };
export const carolyn83Cfg = { skin: C.skin1, hair: 'parted', hairColor: '#7a4c2e', outfit: { type: 'dress', color: '#3d8f8a' }, shoeColor: '#2a2932' };
export const students = [
  { skin: C.skin2, hair: 'curly', hairColor: '#3a2a1e', outfit: { type: 'tee', color: C.orange } },
  { skin: C.skin1, hair: 'bob', hairColor: '#c99a4a', outfit: { type: 'plaid', color: C.teal } },
];
// Jeff Johnson / early staff are not named in the narration: generic colleagues.
export const colleague = { skin: C.skin1, hair: 'short', hairColor: '#3a2a1e', moustache: true, outfit: { type: 'shirt', color: '#8fb0d0' } };

// long hair behind the head, following the rig's lean / bob / tilt transforms (person.js: head at (0,-372))
function longHair(cfg, p = {}, len = 1) {
  const col = cfg.hairColor, lean = p.lean || 0, bob = p.bob || 0, tilt = p.tilt || 0;
  const lo = tone(col, -0.3);
  const hair = path(`M-104,-30 C-126,40 -122,${110 * len} -100,${150 * len} C-60,${168 * len} 60,${168 * len} 100,${150 * len} C122,${110 * len} 126,40 104,-30 C90,-110 -90,-110 -104,-30 Z`, { fill: col }) +
    path(`M-92,20 C-96,70 -94,${110 * len} -84,${140 * len} M92,20 C96,70 94,${110 * len} 84,${140 * len}`, { stroke: lo, sw: 4, op: 0.6 });
  const head = `<g transform="translate(0 ${-288 + bob}) rotate(${tilt}) translate(0 -84)">${hair}</g>`;
  return `<g transform="translate(0 -88) rotate(${lean}) translate(0 ${88 + bob * 0.4})">${head}</g>`;
}
export function carolyn(pose = {}, cfg = carolynCfg) {
  if (pose.view === 'back') return person(cfg, pose);
  return longHair(cfg, pose, cfg === carolynCfg ? 1 : 0.75) + person(cfg, pose);
}
