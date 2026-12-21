// meta-trump-prison-to-payout: the custom thumbnail (a composed picture, not the poster frame). In Trump's gilded room,
// Zuckerberg (right) holds out Meta's giant $25,000,000 cheque to a grinning Trump (left); behind Zuckerberg an iron
// cell door stands open (the prison threat); a U.S. desk flag on Trump's side, the Meta mark on Zuckerberg's laptop.
// Render: node tools/render.cjs videos/meta-trump-prison-to-payout --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, rays } from '../../engine/core.js';
import { cheque } from '../../engine/props/drama.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { goldRoom, cellBars } from './props/sets.js';
import { metaMark } from './props/logos.js';
import { trump } from './props/trump.js';
import { zuckerberg } from './props/people.js';
import { standFlag } from './scenes/b.js';

export function thumbnail() {
  let s = goldRoom({ t: 0.4, wins: [160, 920], chand: 540, floorY: 1300 });
  s += rect(-300, 0, W + 600, H, { fill: '#1c1b22', stroke: 'none', op: 0.1 });
  // the open cell door behind Zuckerberg, and a U.S. flag behind Trump
  s += at({ x: 870, y: 260 }, cellBars({ w: 400, h: 1060, n: 6 }));
  s += at({ x: 110, y: 1330 }, standFlag(0.6, { pole: 1000, w: 260, h: 170 }));
  s += `<ellipse cx="540" cy="1120" rx="360" ry="220" fill="#fff2b0" opacity="0.45" filter="url(#glow)"/>`;
  s += at({ x: 250, y: 1560, s: 1.7 }, trump({ face: 0.5, lookX: 0.8, lookY: 0.2, mood: 'happy', mouth: 'grin', armR: [170, -230], armL: 'hip' }));
  s += at({ x: 830, y: 1560, s: 1.7 }, zuckerberg({ face: -0.5, lookX: -0.8, lookY: 0.2, mood: 'worried', mouth: 'smile', sweat: 1, armL: [-170, -230], armR: 'hip' }));
  // the cheque between them
  s += at({ x: 540, y: 1160, r: -4, s: 0.62 }, cheque({ w: 800, h: 360, amount: '$25,000,000', payTo: 'SETTLEMENT', words: 'twenty-five million dollars', from: ' ', paper: '#e8eefa' }) + at({ x: -270, y: -105 }, metaMark(84)));
  for (const [x, y, r] of [[540, 900, 30], [450, 1010, 20], [880, 1240, 22]]) s += at({ x, y }, sparkle(r));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
