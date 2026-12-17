// nvidia-valeo-screen-share: the custom thumbnail (a composed picture, not the poster frame). Left: the Nvidia side,
// the engineer at his desk, caught; right: the Valeo side, two of its engineers pointing in shock; between them the
// shared screen with the ValeoDocs folder ringed in red. Sides shown by the two logos, no extra text.
// Render: node tools/render.cjs videos/nvidia-valeo-screen-share --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, INK, at, rect, circle, line, path, flat, rays } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { mug } from '../../engine/props/basics.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { flatMonitor } from './props/call.js';
import { sharedDesk } from './scenes/call.js';
import { nvidiaSign, nvidiaEye, valeoSign } from './props/logos.js';
import { engineer, valeoA, valeoD } from './cast.js';

function thumbnail() {
  // two walls split by a slanted seam: Nvidia's dark office left, Valeo's light room right
  let s = rect(0, 0, W, H, { fill: '#e3e6dc', stroke: 'none' });
  for (let i = 0; i < 9; i++) s += flat(`M${520 + i * 120},-100 h60 V2000 h-60 Z`, 'rgba(255,255,255,0.25)');
  s += flat(`M0,0 H600 L480,${H} H0 Z`, '#3c4256');
  for (let i = 0; i < 5; i++) s += flat(`M${-40 + i * 120},-100 h60 V2000 h-60 Z`, 'rgba(255,255,255,0.04)');
  s += line(600, 0, 480, H, { sw: 10 });
  // the two signs high on the walls
  s += at({ x: 250, y: 250, r: -3 }, nvidiaSign({ w: 400, h: 130 }));
  s += at({ x: 830, y: 250, r: 3 }, valeoSign({ w: 360, h: 130 }));
  // the shared screen, big, in the middle, ringed path
  const MW = 900, MH = 560, iw = MW - 36, ih = MH - 36, sc = iw / 876;
  const content = at({ s: sc, y: (ih - 414 * sc) / 2 }, sharedDesk(0, { slide: 0, code: 1, hiPath: 1, glow: 0.6, ring: 1 }));
  const MY = 1150;
  s += at({ x: 540, y: MY - 130 - MH / 2 + 60 }, rays(0, 0, 330, 560, 16, '#fff6c8', 0.1, 0.35));
  // desk
  s += rect(-40, MY - 14, W + 80, 40, { fill: '#8a5a3a', r: 6 }) + rect(-40, MY + 26, W + 80, H, { fill: '#6e4a32', stroke: 'none' }) + line(-40, MY + 26, W + 40, MY + 26);
  s += at({ x: 540, y: MY }, flatMonitor(MW, MH, { content, body: '#24232b' }));
  // the engineer, lower left, caught: sweating, looking at the screen
  s += at({ x: 205, y: 1990, s: 1.42 }, person(engineer, { face: 0.55, lookX: 0.9, lookY: -0.4, mood: 'worried', mouth: 'gasp', wide: true, sweat: 0.4, legs: false, shadow: false, armL: 'face', armR: 'down', tilt: -4 }));
  s += at({ x: 420, y: MY + 4, s: 0.95 }, mug({ color: '#fbf8f0' }) + at({ y: -40, s: 0.42 }, nvidiaEye(100)));
  // two Valeo engineers, lower right, pointing at the screen
  s += at({ x: 990, y: 1950, s: 1.3 }, person(valeoD, { face: -0.55, lookX: -0.9, lookY: -0.4, mood: 'surprised', mouth: 'gasp', wide: true, legs: false, shadow: false, armL: 'point', armR: 'down' }));
  s += at({ x: 790, y: 2000, s: 1.42 }, person(valeoA, { face: -0.4, lookX: -0.8, lookY: -0.5, mood: 'angry', mouth: 'o', wide: true, legs: false, shadow: false, armL: 'point', armR: 'hip' }));
  for (const [x, y, r] of [[120, 640, 26], [960, 600, 30], [540, 420, 22]]) s += at({ x, y }, sparkle(r));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
