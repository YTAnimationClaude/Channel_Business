// Cast for "spacex-fourth-launch". Musk is drawn as a neutral generic figure (the idea's caution: no caricature):
// short brown hair, dark blazer over a white tee, the same in every shot. The engineers and the NASA official are generic.
import { C } from '../../engine/core.js';

export const musk = { skin: C.skin1, hair: 'short', hairColor: '#5a3b26', outfit: { type: 'jacket', color: '#3a4257', shirt: '#f1ece0' } };
export const crew = [
  { skin: C.skin2, hair: 'spiky', hairColor: '#3a2a1e', outfit: { type: 'shirt', color: '#2c4a78', badge: true } },
  { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'shirt', color: '#e9e4d8', badge: true } },
  { skin: C.skin1, hair: 'curly', hairColor: '#c98a4a', beard: true, outfit: { type: 'tee', color: C.teal, print: false } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'plaid', color: '#b8463c' } },
];
export const nasaMan = { skin: C.skin2, hair: 'parted', hairColor: '#8d8a86', glasses: 'rect', outfit: { type: 'suit', color: '#2c4a78', tie: '#c8423a' } };
