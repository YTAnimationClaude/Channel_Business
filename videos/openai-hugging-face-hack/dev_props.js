// Dev entry: the new props side by side (robots in every mood, the two logos, Altman). Not part of the video.
import { makeVideo } from '../../engine/video.js';
import { at, bg, rect } from '../../engine/core.js';
import { robot, TINTS } from './props/robots.js';
import { hfLogo, hfSign, openaiSign, openaiBadge, californiaFlag } from './props/logos.js';
import { altman } from './props/people.js';
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, scenes: [{ id: 'props', from: 0, captions: false, render: () => {
  let s = bg('#d9d2c2');
  const moods = [['normal', 'line', 'down', 'down'], ['happy', 'grin', 'cheer', 'cheer'], ['sly', 'smile', 'hip', 'forward'], ['scared', 'o', 'shrug', 'shrug'], ['worried', 'wavy', 'face', 'down'], ['glare', 'flat', 'out', 'up']];
  moods.forEach(([eyes, mouth, armL, armR], i) => { s += at({ x: 110 + (i % 3) * 330, y: 520 + Math.floor(i / 3) * 420, s: 0.95 }, robot({ tint: TINTS[i], eyes, mouth, armL, armR, sweat: eyes === 'scared' ? 1 : 0, stride: i === 2 ? 0.8 : 0 })); });
  s += at({ x: 250, y: 1100 }, hfLogo(140));
  s += at({ x: 720, y: 1080 }, hfSign({}));
  s += at({ x: 720, y: 1250 }, openaiSign({}));
  s += at({ x: 160, y: 1400 }, californiaFlag(200));
  s += at({ x: 560, y: 1880, s: 0.8 }, altman({ face: -0.2, mood: 'worried' }));
  s += at({ x: 900, y: 1500 }, openaiBadge(90));
  s += at({ x: 900, y: 1750 }, hfLogo(60));
  return s;
} }] });
