// Cast for "nvidia-h20-no-backdoors". Loose caricature for Jensen (same look as video 001, grey hair for 2023-2025);
// everyone else is a generic person, labelled by role. Officials on both sides are drawn the same way, no caricature.
import { C } from '../../engine/core.js';

export const jensen = { skin: C.skin1, hair: 'side', hairColor: '#c9c6c0', glasses: 'rect', outfit: { type: 'jacket', color: '#2a2932', shirt: '#4b4a55' } };
export const engineer = { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'shirt', color: '#e9e4d8', badge: true } };
export const usOfficial = { skin: C.skin2, hair: 'short', hairColor: '#8d8a86', outfit: { type: 'suit', color: '#34446a', tie: C.red } };
export const cnOfficial = { skin: C.skin1, hair: 'parted', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#4b4f58', tie: '#7a2a2a' } };
export const secChief = { skin: C.skin1, hair: 'short', hairColor: '#6b4226', outfit: { type: 'shirt', color: '#5e8f4e' } };
export const buyers = [
  { skin: C.skin1, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin2, hair: 'spiky', hairColor: '#3a3942', glasses: 'rect', outfit: { type: 'shirt', color: C.blue } },
  { skin: C.skin1, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'tee', color: C.orange } },
];
