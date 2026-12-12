// Cast for "openai-five-days". Everyone is a generic person (the idea's caution: real, living people, no likeness
// caricatures; company logos redrawn by hand in props/logos.js, owner 2026-12-08). Each keeps the same look for the whole video.
import { C } from '../../engine/core.js';

// the CEO: plain blue-grey crew-neck, short brown hair
export const ceo = { skin: C.skin1, hair: 'short', hairColor: '#5a3e2b', outfit: { type: 'tee', color: '#6f8099', print: false } };
// the company's president: plaid shirt, spiky dark hair
export const president = { skin: C.skin2, hair: 'spiky', hairColor: '#2a2022', outfit: { type: 'plaid', color: C.teal } };
// the four board members who fired him (generic). board[0] later signs the letter and regrets it; board[2] stays on.
export const board = [
  { skin: C.skin1, hair: 'parted', hairColor: '#7a6a5a', glasses: 'round', outfit: { type: 'suit', color: '#4b4f58', tie: '#2c4a78' } },
  { skin: C.skin2, hair: 'bob', hairColor: '#2a1d18', outfit: { type: 'dress', color: C.purple } },
  { skin: C.skin1, hair: 'sides', hairColor: '#b9b3a6', glasses: 'rect', outfit: { type: 'suit', color: '#2c3a5a', tie: C.red } },
  { skin: C.skin1, hair: 'bun', hairColor: '#d9a84a', outfit: { type: 'shirt', color: '#e9e4d8' } },
];
// Microsoft's side (generic executive)
export const msExec = { skin: C.skin3, hair: 'curly', hairColor: '#2a1d18', outfit: { type: 'suit', color: '#3a6e9e', tie: C.yellow } };
// the two interim CEOs (generic)
export const interimA = { skin: C.skin1, hair: 'bob', hairColor: '#7a4a2a', outfit: { type: 'jacket', color: '#7a2a3a', shirt: '#e9e4d8' } };
export const interimB = { skin: C.skin2, hair: 'side', hairColor: '#3a2a20', glasses: 'rect', outfit: { type: 'tee', color: C.purple } };
// staff
export const staff = [
  { skin: C.skin1, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'hoodie', color: C.orange } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'shirt', color: C.blue } },
  { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'tee', color: C.green } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.red } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#c98a3a', glasses: 'round', outfit: { type: 'hoodie', color: '#4a4f7a' } },
  { skin: C.skin2, hair: 'cap', hairColor: C.red, outfit: { type: 'tee', color: C.yellow } },
  { skin: C.skin3, hair: 'parted', hairColor: '#3a2a20', outfit: { type: 'plaid', color: C.red } },
  { skin: C.skin1, hair: 'side', hairColor: '#8a5a3c', beard: true, outfit: { type: 'shirt', color: '#e9e4d8' } },
];
