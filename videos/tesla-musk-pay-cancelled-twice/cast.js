// Cast for "tesla-musk-pay-cancelled-twice". Elon Musk is the channel's loose caricature (props/people.js). The
// Chancery judge (named in the narration, Kathaleen McCormick) is drawn as a loose generic judge in her public role:
// light-brown shoulder-length hair, black robe, no invented features. The shareholder who sued, the Tesla board, the
// voting shareholders and the five Supreme Court justices are generic. Each keeps the same look for the whole video.
import { C } from '../../engine/core.js';

export const judge = { skin: C.skin1, hair: 'bob', hairColor: '#9a6a42', outfit: { type: 'dress', color: '#1f1f26' } };
// the shareholder with nine shares: an ordinary investor in a cardigan-ish plaid shirt, round glasses
export const holder = { skin: C.skin1, hair: 'sides', hairColor: '#8a7a68', glasses: 'round', moustache: true, outfit: { type: 'plaid', color: '#4f7a5a' } };
export const board = [
  { skin: C.skin1, hair: 'parted', hairColor: '#b9b3a6', glasses: 'rect', outfit: { type: 'suit', color: '#3a4256', tie: '#8a2a34' } },
  { skin: C.skin3, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#5b4a6a', shirt: '#fbf8f0' } },
  { skin: C.skin2, hair: 'short', hairColor: '#4a3426', outfit: { type: 'suit', color: '#2f4a3a', tie: '#d9b25a' } },
  { skin: C.skin4, hair: 'bald', hairColor: '#1c1b22', beard: true, outfit: { type: 'suit', color: '#4b4f58', tie: '#2c4a78' } },
];
export const justices = [
  { skin: C.skin1, hair: 'parted', hairColor: '#d9d4c8', glasses: 'rect', outfit: { type: 'dress', color: '#1f1f26' } },
  { skin: C.skin2, hair: 'short', hairColor: '#3a2a22', outfit: { type: 'dress', color: '#1f1f26' } },
  { skin: C.skin1, hair: 'sides', hairColor: '#a9a39a', glasses: 'round', outfit: { type: 'dress', color: '#1f1f26' } },
  { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'dress', color: '#1f1f26' } },
  { skin: C.skin1, hair: 'short', hairColor: '#6b4a32', beard: true, outfit: { type: 'dress', color: '#1f1f26' } },
];
export const voters = [
  { skin: C.skin1, hair: 'bun', hairColor: '#7a4a2c', outfit: { type: 'shirt', color: C.teal } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'jacket', color: '#5b6a8a' } },
  { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'tee', color: C.orange } },
  { skin: C.skin4, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.purple } },
  { skin: C.skin1, hair: 'sides', hairColor: '#b9b3a6', outfit: { type: 'suit', color: '#4b4f58', tie: C.red } },
  { skin: C.skin2, hair: 'spiky', hairColor: '#3a2a22', outfit: { type: 'hoodie', color: C.green } },
  { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'shirt', color: C.yellow } },
  { skin: C.skin1, hair: 'side', hairColor: '#c98a3a', outfit: { type: 'tee', color: C.blue } },
];
