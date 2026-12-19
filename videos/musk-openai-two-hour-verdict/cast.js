// Cast for "musk-openai-two-hour-verdict". Elon Musk and Sam Altman are loose caricatures (props/people.js). The
// judge is not named in the script and is drawn as a generic judge in a black robe; the nine jurors, the lawyers and
// everyone else are generic. Each keeps the same look for the whole video.
import { C } from '../../engine/core.js';

export const judge = { skin: C.skin2, hair: 'bob', hairColor: '#2a1d18', glasses: 'rect', outfit: { type: 'dress', color: '#1f1f26' } };
export const lawyer = { skin: C.skin1, hair: 'parted', hairColor: '#7a6a5a', glasses: 'round', outfit: { type: 'suit', color: '#4b4f58', tie: '#8a2a34' } };
export const jurors = [
  { skin: C.skin1, hair: 'bun', hairColor: '#7a4a2c', outfit: { type: 'shirt', color: C.teal } },
  { skin: C.skin3, hair: 'short', hairColor: '#1c1b22', glasses: 'rect', outfit: { type: 'shirt', color: '#e9e4d8' } },
  { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'tee', color: C.orange } },
  { skin: C.skin4, hair: 'bob', hairColor: '#1c1b22', outfit: { type: 'dress', color: C.purple } },
  { skin: C.skin1, hair: 'sides', hairColor: '#b9b3a6', outfit: { type: 'plaid', color: C.red } },
  { skin: C.skin2, hair: 'spiky', hairColor: '#3a2a22', outfit: { type: 'hoodie', color: C.green } },
  { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'shirt', color: C.yellow } },
  { skin: C.skin1, hair: 'side', hairColor: '#c98a3a', beard: true, outfit: { type: 'tee', color: C.blue } },
  { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', outfit: { type: 'shirt', color: C.pink } },
];
