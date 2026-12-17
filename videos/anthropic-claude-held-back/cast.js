// Cast for "anthropic-claude-held-back". Loose caricatures of the two founders named in the script
// (Dario: dark curly hair, rectangular glasses; Daniela: long dark-brown hair, warm jacket); everyone else is generic.
import { C } from '../../engine/core.js';

export const dario = { skin: C.skin1, hair: 'curly', hairColor: '#3b2a22', glasses: 'rect', outfit: { type: 'shirt', color: '#5d7fa8' } };
export const daniela = { skin: C.skin1, hair: 'bob', hairColor: '#4a2f22', outfit: { type: 'jacket', color: '#b5563e', shirt: '#f3e9d6' } };
export const team = [
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin2, hair: 'bun', hairColor: '#7a4a2c', glasses: 'round', outfit: { type: 'tee', color: C.yellow } },
  { skin: C.skin4, hair: 'spiky', hairColor: '#1c1b22', outfit: { type: 'plaid', color: C.red } },
  { skin: C.skin1, hair: 'parted', hairColor: '#c9a06a', beard: true, outfit: { type: 'shirt', color: '#8fb07a' } },
];
export const crowd = [
  { skin: C.skin2, hair: 'cap', hairColor: '#3a3942', outfit: { type: 'hoodie', color: C.orange } },
  { skin: C.skin1, hair: 'bob', hairColor: '#e0b860', outfit: { type: 'tee', color: C.blue } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'shirt', color: '#e9e4d8' } },
  { skin: C.skin4, hair: 'curly', hairColor: '#1c1b22', outfit: { type: 'tee', color: C.green } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#8a5a3c', outfit: { type: 'plaid', color: C.purple } },
  { skin: C.skin2, hair: 'bun', hairColor: '#3a2a22', outfit: { type: 'dress', color: C.pink } },
  { skin: C.skin3, hair: 'bald', hairColor: '#3a3942', moustache: true, outfit: { type: 'suit', color: C.grey4, tie: C.red } },
];
export const host = { skin: C.skin2, hair: 'parted', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#2c4a78', tie: C.yellow } };
