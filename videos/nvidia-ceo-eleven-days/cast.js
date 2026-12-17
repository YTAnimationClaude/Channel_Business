// Cast for "nvidia-ceo-eleven-days". Jensen Huang is the channel's loose caricature (video 001 and the H20 video: side-swept
// hair, rectangular glasses, black leather jacket; grey hair in 2026). President Trump uses props/trump.js (shots in Nov-Dec
// 2026, his term). Everyone else is a generic person: the board, the chair, the interim CEO, officials and staff are never
// likenesses. The woman in the reports is never drawn (SOURCES.md, "do not say").
import { C } from '../../engine/core.js';

export const jensen = { skin: C.skin1, hair: 'side', hairColor: '#c9c6c0', glasses: 'rect', outfit: { type: 'jacket', color: '#2a2932', shirt: '#4b4a55' } };
// the board's new chair (generic older director)
export const chair = { skin: C.skin1, hair: 'sides', hairColor: '#d8d4cc', glasses: 'round', outfit: { type: 'suit', color: '#3a3f4a', tie: '#76b900' } };
// the other directors (generic), left to right at the table
export const board = [
  { skin: C.skin2, hair: 'bob', hairColor: '#2a1d18', outfit: { type: 'jacket', color: '#7a2a3a', shirt: '#e9e4d8' } },
  { skin: C.skin1, hair: 'parted', hairColor: '#8a6a4a', outfit: { type: 'suit', color: '#2c3a5a', tie: C.red } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'suit', color: '#4b4f58', tie: C.yellow } },
  { skin: C.skin1, hair: 'bun', hairColor: '#b9b3a6', outfit: { type: 'dress', color: C.teal } },
];
// the finance chief who became interim CEO (generic)
export const cfo = { skin: C.skin1, hair: 'bob', hairColor: '#c98a3a', outfit: { type: 'jacket', color: '#3d6f9e', shirt: '#fbf8f0' } };
// U.S. officials reading the file (generic)
export const officials = [
  { skin: C.skin2, hair: 'short', hairColor: '#8d8a86', outfit: { type: 'suit', color: '#34446a', tie: C.red } },
  { skin: C.skin4, hair: 'bald', outfit: { type: 'suit', color: '#2a2932', tie: '#c9c6c0' } },
];
// China's foreign ministry spokesman (generic)
export const spokesman = { skin: C.skin1, hair: 'parted', hairColor: '#1c1b22', outfit: { type: 'suit', color: '#2a2932', tie: '#7a2a2a' } };
// staff and traders (generic)
export const staff = [
  { skin: C.skin1, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.orange } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'shirt', color: C.blue } },
  { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'tee', color: '#76b900' } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#e9e4d8' } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#c98a3a', glasses: 'round', outfit: { type: 'hoodie', color: '#4a4f7a' } },
  { skin: C.skin2, hair: 'side', hairColor: '#3a2a20', beard: true, outfit: { type: 'plaid', color: C.red } },
];
