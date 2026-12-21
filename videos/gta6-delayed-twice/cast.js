// Cast for "gta6-delayed-twice". Nobody here is a real, named person: the fan who waits from 2013 to 2026 (clean-shaven
// in 2013, bearded and scruffy by the 2020s), a games-store clerk, a Rockstar developer, a Take-Two investor and a few
// other fans for the queue. Each keeps one look for the whole video.
import { C } from '../../engine/core.js';
import { person } from '../../engine/character.js';

export const fanYoung = { skin: C.skin2, hair: 'short', hairColor: '#4a3020', outfit: { type: 'hoodie', color: '#3d8f8a' } };
export const fanOld = { ...fanYoung, hair: 'curly', beard: true };
export const clerkCfg = { skin: C.skin4, hair: 'cap', hairColor: '#c8423a', outfit: { type: 'apron', color: '#c8423a', shirt: '#fbf8f0' } };
export const devCfg = { skin: C.skin1, hair: 'spiky', hairColor: '#2a2420', glasses: 'rect', beard: true, outfit: { type: 'tee', color: '#2a2932', print: false } };
export const investorCfg = { skin: '#efc49a', hair: 'parted', hairColor: '#7a6a5a', glasses: 'round', outfit: { type: 'suit', color: '#2f3b52', shirt: '#dfe8f3', tie: '#c8423a' } };
export const queue = [
  { skin: C.skin1, hair: 'bob', hairColor: '#b0532c', outfit: { type: 'hoodie', color: '#7a5aa6' } },
  { skin: C.skin3, hair: 'cap', hairColor: '#232a44', outfit: { type: 'tee', color: '#e8893a', print: false } },
  { skin: C.skin2, hair: 'spiky', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'plaid', color: C.red } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'jacket', color: '#4a7fc1' } },
  { skin: C.skin1, hair: 'curly', hairColor: '#e0b44a', outfit: { type: 'hoodie', color: C.green } },
];

export const fan = (p = {}, old = true) => person(old ? fanOld : fanYoung, p);
export const clerk = (p = {}) => person(clerkCfg, p);
export const dev = (p = {}) => person(devCfg, p);
export const investor = (p = {}) => person(investorCfg, p);
