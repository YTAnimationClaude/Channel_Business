// anthropic-best-ai-switched-off: the custom thumbnail (CLAUDE.md, "Thumbnails"). Left, Washington: Trump in the navy
// Commerce office with the US flag, holding up the stamped letter. Right, Anthropic's hall: Dario with his hands on his head. Between them, the Fable 5 machine in chains with a padlock. Sides are told by the flag and the
// Anthropic sign, no extra text. Not part of the video.
// Render: node tools/render.cjs videos/anthropic-best-ai-switched-off --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { H, at, line, clipRect } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { commerceOffice, machineHall, modelTower, govLetter } from './props/sets.js';
import { trump } from './props/trump.js';
import { dario } from './cast.js';

const SPLIT = 540;

export function thumbnail() {
  const [d1, c1] = clipRect(-300, -300, SPLIT + 300, H + 600), [d2, c2] = clipRect(SPLIT, -300, 900, H + 600);
  let s = d1 + d2;
  s += at({ clip: c1 }, commerceOffice({ t: 0.4, floorY: 1300, winX: 380, flagX: 110 }));
  s += at({ clip: c2 }, machineHall({ t: 0.4, floorY: 1300, lights: 1, logo: { x: 800, y: 300 } }));
  s += line(SPLIT, -300, SPLIT, H + 300, { sw: 9 });
  // the machine in chains, centre
  s += at({ x: 545, y: 1290, s: 0.82 }, modelTower({ t: 0.4, label: 'FABLE 5', glow: 1, face: 'o', look: 0.2, chain: 1 }));
  for (const [x, y, r] of [[330, 520, 26], [770, 470, 22]]) s += at({ x, y }, sparkle(r, {}));
  // Trump, left, holding up the letter
  s += at({ x: 175, y: 1760, s: 1.9 }, trump({ face: 0.4, lookX: 0.6, lookY: -0.1, mood: 'smug', armR: [60, -470], armL: 'hip',
    holdR: at({ x: -40, y: -70, s: 0.25, r: -8 }, govLetter({ stamp: 1 })) }));
  // Dario, right, hands on his head
  s += at({ x: 905, y: 1770, s: 1.9 }, person(dario, { face: -0.4, lookX: -0.6, lookY: -0.1, mood: 'worried', mouth: 'gasp', wide: true, sweat: true, armR: 'head', armL: 'head' }));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, scenes: [{ id: 'thumb', from: 0, captions: false, render: () => thumbnail() }] });
