// Cast for "spirit-airlines-last-flight". President Trump uses props/trump.js (shots in spring 2026, his term). Everyone
// else is generic and never a likeness: Spirit's boss, the officials, the lenders (no firm is named or drawn), the judge,
// the crew and the passengers.
import { C } from '../../engine/core.js';
import { SPIRIT_YELLOW } from './props/logos.js';

// Spirit's chief executive (generic), yellow tie
export const boss = { skin: C.skin1, hair: 'short', hairColor: '#6b5a4a', glasses: 'rect', outfit: { type: 'suit', color: '#2a2932', tie: SPIRIT_YELLOW } };
// Trump's officials (generic)
export const officials = [
  { skin: C.skin2, hair: 'parted', hairColor: '#3a2a20', outfit: { type: 'suit', color: '#34446a', tie: C.red } },
  { skin: C.skin1, hair: 'bob', hairColor: '#c98a3a', outfit: { type: 'jacket', color: '#2c3a5a', shirt: '#fbf8f0' } },
];
// the senior lenders (generic, unnamed)
export const lenders = [
  { skin: C.skin1, hair: 'spiky', hairColor: '#c98a3a', outfit: { type: 'suit', color: '#3a3f4a', tie: '#5b5a60' } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#2a2932', tie: '#7a2a3a' } },
  { skin: C.skin2, hair: 'bun', hairColor: '#2a1d18', glasses: 'rect', outfit: { type: 'jacket', color: '#4b4f58', shirt: '#e9e4d8' } },
  { skin: C.skin1, hair: 'parted', hairColor: '#8a6a4a', outfit: { type: 'suit', color: '#24305a', tie: '#c9c6c0' } },
];
// the bankruptcy judge (generic): black robe, grey bun, so she never looks like one of the lenders
export const judge = { skin: C.skin3, hair: 'bob', hairColor: '#b9b6b0', glasses: 'rect', outfit: { type: 'dress', color: '#1f1e26' } };
// Spirit crew (generic): black uniforms with a yellow tie or scarf
export const crew = [
  { skin: C.skin2, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#2a2932', tie: SPIRIT_YELLOW } },
  { skin: C.skin1, hair: 'short', hairColor: '#8a6a4a', outfit: { type: 'suit', color: '#2a2932', tie: SPIRIT_YELLOW } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#2a2932', tie: SPIRIT_YELLOW } },
  { skin: C.skin3, hair: 'bob', hairColor: '#3a2a20', outfit: { type: 'suit', color: '#2a2932', tie: SPIRIT_YELLOW } },
];
// passengers (generic)
export const passengers = [
  { skin: C.skin1, hair: 'curly', hairColor: '#c98a3a', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin3, hair: 'cap', hairColor: C.red, outfit: { type: 'tee', color: C.blue } },
  { skin: C.skin2, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.pink } },
  { skin: C.skin4, hair: 'spiky', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'plaid', color: C.green } },
  { skin: C.skin1, hair: 'side', hairColor: '#e8d28a', outfit: { type: 'shirt', color: C.orange } },
];
// Trump's transport chief (named only by his job in the script): tall, short dark-brown hair, clean-shaven, dark suit
export const chief = { skin: C.skin1, hair: 'short', hairColor: '#4a3426', outfit: { type: 'suit', color: '#232a3e', tie: '#2c4a78' } };
