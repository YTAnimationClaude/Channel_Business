// Cast for "alphabet-ai-mode-half-trillion". Everyone is a generic person (no likeness caricatures of the real,
// living executives: the boss stands for Google, the business chief for the man who spoke on the call). The company
// logo is drawn by hand in props/logos.js (owner, 2026-12-08). Each keeps the same look for the whole video.
import { C } from '../../engine/core.js';

// the Google boss: navy jacket over a white tee, short black hair going grey at the sides
export const boss = { skin: C.skin3, hair: 'short', hairColor: '#2a2022', outfit: { type: 'jacket', color: '#2f3f63', shirt: '#eef0f4' } };
// the business chief on the earnings call: grey suit, Google-blue tie, glasses, grey sides
export const chief = { skin: C.skin1, hair: 'sides', hairColor: '#a9a396', glasses: 'rect', outfit: { type: 'suit', color: '#4b4f58', tie: '#4285f4' } };
// the Nvidia boss in the last comparison (generic): black jacket, green tee
export const rival = { skin: C.skin2, hair: 'side', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'jacket', color: '#26252c', shirt: '#76b900' } };
// people searching, traders, analysts
export const folks = [
  { skin: C.skin1, hair: 'bob', hairColor: '#6b4226', outfit: { type: 'hoodie', color: C.orange } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'shirt', color: C.blue } },
  { skin: C.skin2, hair: 'curly', hairColor: '#2a1d18', outfit: { type: 'tee', color: C.green } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.red } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#c98a3a', glasses: 'round', outfit: { type: 'hoodie', color: '#4a4f7a' } },
  { skin: C.skin2, hair: 'cap', hairColor: C.red, outfit: { type: 'tee', color: C.yellow } },
  { skin: C.skin3, hair: 'parted', hairColor: '#3a2a20', outfit: { type: 'plaid', color: C.purple } },
  { skin: C.skin1, hair: 'side', hairColor: '#8a5a3c', beard: true, outfit: { type: 'shirt', color: '#e9e4d8' } },
];
// traders: shirts and ties
export const traders = [
  { skin: C.skin1, hair: 'parted', hairColor: '#5a3e2b', outfit: { type: 'suit', color: '#2c3a5a', tie: C.red } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#cfe0f0', badge: true } },
  { skin: C.skin2, hair: 'bob', hairColor: '#2a1d18', outfit: { type: 'suit', color: '#5a2a3a', tie: C.yellow } },
  { skin: C.skin1, hair: 'bald', hairColor: '#8a7a6a', moustache: true, outfit: { type: 'shirt', color: '#f1ede2', badge: true } },
];
