// Cast for "anthropic-best-ai-switched-off". Loose caricatures of the people the script names: Dario Amodei (dark curly
// hair, rectangular glasses, as in anthropic-claude-held-back), Commerce Secretary Howard Lutnick (silver hair combed
// back, dark suit, light-blue tie, a broad grin) and President Trump (props/trump.js, only in 2026 shots, during his term).
// Everyone else is generic.
import { C } from '../../engine/core.js';

export const dario = { skin: C.skin1, hair: 'curly', hairColor: '#3b2a22', glasses: 'rect', outfit: { type: 'shirt', color: '#5d7fa8' } };
export const lutnick = { skin: '#f1cba4', hair: 'short', hairColor: '#cfcbc4', browColor: '#9a958c', outfit: { type: 'suit', color: '#22283e', shirt: '#fbf8f0', tie: '#8fb4e0' } };
export const staff = [
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.teal } },
  { skin: C.skin2, hair: 'bun', hairColor: '#7a4a2c', glasses: 'round', outfit: { type: 'tee', color: C.yellow } },
  { skin: C.skin4, hair: 'spiky', hairColor: '#1c1b22', outfit: { type: 'plaid', color: C.red } },
  { skin: C.skin1, hair: 'parted', hairColor: '#c9a06a', beard: true, outfit: { type: 'shirt', color: '#8fb07a' } },
];
export const users = [
  { skin: C.skin2, hair: 'cap', hairColor: '#3a3942', outfit: { type: 'hoodie', color: C.orange } },
  { skin: C.skin1, hair: 'bob', hairColor: '#e0b860', outfit: { type: 'tee', color: C.blue } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'shirt', color: '#e9e4d8' } },
  { skin: C.skin4, hair: 'curly', hairColor: '#1c1b22', outfit: { type: 'tee', color: C.green } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#8a5a3c', outfit: { type: 'plaid', color: C.purple } },
  { skin: C.skin2, hair: 'bun', hairColor: '#3a2a22', outfit: { type: 'dress', color: C.pink } },
];
