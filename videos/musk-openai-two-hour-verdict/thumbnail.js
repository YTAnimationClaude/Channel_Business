// musk-openai-two-hour-verdict: the custom thumbnail (CLAUDE.md, "Thumbnails"). Musk at the left holding up the $134B
// claim; Altman at the right behind OpenAI's table with its logo; between and above them the courtroom clock with the
// time the jury took (yellow first hour, orange second lap). OpenAI's side is told by its logo on Altman's table; no
// extra text. Not part of the video.
// Render: node tools/render.cjs videos/musk-openai-two-hour-verdict --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { at } from '../../engine/core.js';
import { courtWall, counselTable } from './props/court.js';
import { clockLaps } from './scenes/a.js';
import { claimCard, juryBox } from './scenes/shared.js';
import { musk, altman } from './props/people.js';
import { openaiBadge } from './props/logos.js';

export function thumbnail() {
  let s = courtWall({ floorY: 1300, rail: 900, windows: [[90, 150], [990, 150]], t: 0.4 });
  s += at({ x: 540, y: 1310 }, juryBox(0.4, { w: 520, look: 0, mood: 'surprised' }));
  s += at({ x: 540, y: 500 }, clockLaps(230, 110));
  // Musk, left, the claim card held up high
  s += at({ x: 230, y: 1800, s: 1.9 }, musk({ face: 0.6, lookX: 0.9, lookY: -0.2, mood: 'angry', mouth: 'frown', armR: [130, -470], armL: 'hip',
    holdR: at({ x: 30, y: -48, s: 0.52, r: -6 }, claimCard({ shine: 1 })) }));
  s += at({ x: 210, y: 1860 }, counselTable(480, 300));
  // Altman, right, relieved smirk
  s += at({ x: 860, y: 1760, s: 1.85 }, altman({ face: -0.6, lookX: -0.9, lookY: -0.1, mood: 'smug', mouth: 'smile', armL: 'table', armR: 'table', legs: false }));
  s += at({ x: 870, y: 1860 }, counselTable(460, 300) + at({ y: -150 }, openaiBadge(66)));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, scenes: [{ id: 'thumb', from: 0, captions: false, render: () => thumbnail() }] });
