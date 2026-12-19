// nvidia-dgx1-openai: the custom thumbnail (a composed picture, not the poster frame). Musk (left, money held up) and
// Jensen (right, hand on the cart) face to face over the first DGX-1 with a red bow on it; the torn $129,000 price card
// flies apart between them. Sides: the plain OpenAI sign over Musk's shoulder, the Nvidia sign over Jensen's.
// Render: node tools/render.cjs videos/nvidia-dgx1-openai --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { at, zoomAt, rect } from '../../engine/core.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { priceCard } from './props/dgx.js';
import { nvidiaSign } from './props/logos.js';
import { openaiDoorSign } from './props/sets.js';
import { posterScene } from './scenes/a.js';

export function thumbnail() {
  let s = posterScene(0.6, { offer: 1, rip: 1, gift: 1, muskMood: 'surprised', jMood: 'happy' });
  s += at({ x: 250, y: 300 }, openaiDoorSign({ w: 320, h: 110 }));
  s += at({ x: 870, y: 330 }, nvidiaSign({ w: 360, h: 110 }));   // over the room's own door sign
  s += at({ x: 520, y: 880 }, priceCard('$129,000', { w: 340, h: 150, size: 70, rip: 0.35 }));
  for (const [x, y, r] of [[330, 820, 26], [720, 790, 22], [560, 700, 18]]) s += at({ x, y }, sparkle(r));
  return zoomAt({ zoom: 1.04, fx: 540, fy: 1060 }, s);
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
