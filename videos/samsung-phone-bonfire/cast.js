// Cast for "samsung-phone-bonfire". Chairman Lee Kun-hee is a loose caricature drawn by props/lee.js (combed-back
// black hair, heavy lids, dark suit, deep red tie); everyone else is a generic person. Workers wear the light
// blue-grey company jacket and the white headband of the day.
import { C } from '../../engine/core.js';

export const JACKET = '#9fb4c8';
export const workers = [
  { skin: C.skin2, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'jacket', color: JACKET, shirt: '#fbf8f0' } },
  { skin: C.skin1, hair: 'bob', hairColor: '#2a2420', outfit: { type: 'jacket', color: JACKET, shirt: '#fbf8f0' } },
  { skin: C.skin1, hair: 'parted', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'jacket', color: JACKET, shirt: '#fbf8f0' } },
  { skin: C.skin2, hair: 'spiky', hairColor: '#1c1b22', outfit: { type: 'jacket', color: JACKET, shirt: '#fbf8f0' } },
];
export const engineer = { skin: C.skin1, hair: 'side', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'jacket', color: JACKET, shirt: '#fbf8f0' } };
export const guest = { skin: C.skin2, hair: 'sides', hairColor: '#3a3942', glasses: 'rect', outfit: { type: 'suit', color: '#5b5a60', shirt: '#fbf8f0', tie: C.blue } };
export const tester = { skin: C.skin1, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#fbf8f0', badge: true } };
