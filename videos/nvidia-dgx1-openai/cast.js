// Cast for "nvidia-dgx1-openai". Jensen Huang is the channel's loose caricature (video 001: side-swept hair, rectangular
// glasses, black leather jacket): dark hair in 2016, grey from 2025 on. Elon Musk, named in the narration, is a loose
// caricature by two features only (short swept-back brown hair, dark jacket over an open black shirt), never mocked.
// Everyone else is generic: OpenAI's researchers, the people at Microsoft, the person who takes the 2026 money.
import { C } from '../../engine/core.js';

export const jensen = { skin: C.skin1, hair: 'side', hairColor: '#2b2a33', glasses: 'rect', outfit: { type: 'jacket', color: '#26252d', shirt: '#4b4a55' } };
export const jensenNow = { ...jensen, hairColor: '#c9c6c0' };
export const musk = { skin: C.skin1, hair: 'short', hairColor: '#6a4a30', outfit: { type: 'jacket', color: '#2f3442', shirt: '#1c1b22' } };
// OpenAI's 2016 researchers (generic)
export const team = [
  { skin: C.skin2, hair: 'curly', hairColor: '#3a2a20', outfit: { type: 'hoodie', color: '#4a7fc1' } },
  { skin: C.skin1, hair: 'bob', hairColor: '#c98a3a', glasses: 'round', outfit: { type: 'tee', color: C.teal } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'plaid', color: C.red } },
  { skin: C.skin1, hair: 'spiky', hairColor: '#8a5a3c', beard: true, outfit: { type: 'hoodie', color: '#5b5a60' } },
  { skin: C.skin4, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#e9e4d8' } },
];
// people using ChatGPT in 2022 (generic)
export const users = [
  { skin: C.skin2, hair: 'cap', hairColor: C.red, outfit: { type: 'tee', color: C.yellow } },
  { skin: C.skin1, hair: 'parted', hairColor: '#3a2a20', outfit: { type: 'shirt', color: C.blue } },
  { skin: C.skin3, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.purple } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'hoodie', color: C.orange } },
];
// the OpenAI executive who takes the 2026 money (generic, never a likeness)
export const exec = { skin: C.skin2, hair: 'parted', hairColor: '#5a3e2b', outfit: { type: 'jacket', color: '#3d6f9e', shirt: '#fbf8f0' } };
