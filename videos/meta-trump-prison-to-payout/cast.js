// Cast for "meta-trump-prison-to-payout". Donald Trump uses props/trump.js (the channel's loose caricature). Mark
// Zuckerberg is a loose caricature by three features: pale skin, short dark-brown curls, a black tee with a thin gold
// chain (his 2024-25 look); a dark suit at the inauguration. Everyone else (fact-checkers, reporters, guests, lawyers)
// is generic and never a likeness; the other tech CEOs at the inauguration are never drawn recognisably.
import { C } from '../../engine/core.js';

export const zuck = { skin: '#f7dcc0', hair: 'curly', hairColor: '#4a3224', outfit: { type: 'tee', color: '#24232b' } };
export const zuckSuit = { ...zuck, outfit: { type: 'suit', color: '#2a2d3a', shirt: '#fbf8f0', tie: '#3b4f8a' } };

// Meta's fact-checking contractors (generic)
export const checkers = [
  { skin: C.skin2, hair: 'bob', hairColor: '#2a1d18', glasses: 'round', outfit: { type: 'shirt', color: '#6f8fc9' } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin1, hair: 'bun', hairColor: '#b07a4e', glasses: 'rect', outfit: { type: 'jacket', color: '#7a5aa6', shirt: '#fbf8f0' } },
];
// reporters at the Mar-a-Lago press conference (generic)
export const reporters = [
  { skin: C.skin1, hair: 'parted', hairColor: '#8a6a4a', outfit: { type: 'jacket', color: '#3d6f9e', shirt: '#fbf8f0' } },
  { skin: C.skin3, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'jacket', color: C.red, shirt: '#fbf8f0' } },
  { skin: C.skin2, hair: 'short', hairColor: '#3a2a20', glasses: 'rect', outfit: { type: 'suit', color: '#4b4f58', tie: C.yellow } },
];
// inauguration guests in Zuckerberg's row (generic, not likenesses)
export const guests = [
  { skin: C.skin2, hair: 'sides', hairColor: '#8d8a86', outfit: { type: 'suit', color: '#2a2932', tie: C.red } },
  { skin: C.skin1, hair: 'bob', hairColor: '#c98a3a', outfit: { type: 'dress', color: '#3a4a6a' } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#34446a', tie: '#c9c6c0' } },
  { skin: C.skin1, hair: 'parted', hairColor: '#5c3a26', outfit: { type: 'suit', color: '#3a3f4a', tie: '#7a2a3a' } },
];
// Meta's lawyer at the settlement (generic)
export const lawyer = { skin: C.skin2, hair: 'bob', hairColor: '#3a2a20', glasses: 'round', outfit: { type: 'suit', color: '#2c3a5a', shirt: '#fbf8f0' } };
// the election-night crowd (generic)
export const crowd = [
  { skin: C.skin1, hair: 'cap', hairColor: '#c8423a', outfit: { type: 'tee', color: C.red } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'shirt', color: C.blue } },
  { skin: C.skin2, hair: 'bob', hairColor: '#e0b44c', outfit: { type: 'tee', color: '#fbf8f0' } },
  { skin: C.skin4, hair: 'curly', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.blueDark } },
];
