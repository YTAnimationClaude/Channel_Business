// alphabet-ai-mode-half-trillion: the custom thumbnail (a composed picture, not the poster frame). Left, the Google boss
// points in fury; right, Google's own AI peeks over the cracked G coin jar with a coin in its teeth; between them the
// coins pour out; behind them the quote board glows red. Sides are told by colour and the G badges, no extra text.
// Render: node tools/render.cjs videos/alphabet-ai-mode-half-trillion --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { at, zoomAt } from '../../engine/core.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { crashSet } from './scenes/open.js';
import { aiBot } from './props/bot.js';

export function thumbnail() {
  let s = crashSet({ t: 0.42, bot: 0, point: true, bossMood: 'angry', bossFace: 0.6, bossLook: 1, flash: 0.6 });
  s += `<circle cx="790" cy="790" r="150" fill="#9fc0ff" opacity="0.45" filter="url(#glow)"/>`;
  s += at({ x: 790, y: 735, r: -8 }, aiBot({ r: 135, t: 0.3, mood: 'guilty', mouth: 'coin', look: -0.9, lookY: 0.2, armL: [-170, 120], armR: [170, 110], glow: 0.5 }));
  s += at({ x: 960, y: 690 }, sparkle(34)) + at({ x: 620, y: 650 }, sparkle(24));
  return zoomAt({ zoom: 1.22, fx: 495, fy: 860 }, s);
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
