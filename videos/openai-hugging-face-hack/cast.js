// Cast for "openai-hugging-face-hack". The AI agents are little robots (props/robots.js) with OpenAI's mark on the chest.
// Sam Altman is the one named real person drawn (a loose caricature from props/people.js), shown only as OpenAI's face
// when it admitted the hack and paused training (July-August 2026). OpenAI's researchers and Hugging Face's security
// staff are generic: nobody there is named in the script. Each keeps the same look for the whole video.
import { C } from '../../engine/core.js';

export const oaA = { skin: C.skin1, hair: 'short', hairColor: '#3b2a20', glasses: 'rect', outfit: { type: 'hoodie', color: '#2c2b35' } };
export const oaB = { skin: C.skin3, hair: 'bun', hairColor: '#1c1b22', outfit: { type: 'shirt', color: '#e9e4d8' } };
export const hfA = { skin: C.skin2, hair: 'curly', hairColor: '#6b4226', outfit: { type: 'hoodie', color: '#ffd21e' } };
export const hfB = { skin: C.skin4, hair: 'short', hairColor: '#1c1b22', glasses: 'round', outfit: { type: 'tee', color: '#ff9d0b' } };
