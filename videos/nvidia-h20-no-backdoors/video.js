// nvidia-h20-no-backdoors: The Chip Nobody Trusted. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import open from './scenes/open.js';
import mid from './scenes/mid.js';
import close from './scenes/close.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...open(n), ...mid(n), ...close(n)].sort((a, b) => a.from - b.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('rules2023'), 'tense'], [at('weaker'), 'lift'], [at('licence'), 'tense'], [at('july'), 'lift'],
    [at('summons'), 'hold'], [at('track'), 'tense'], [at('blogScreen'), 'lift'], [at('avoid'), 'tense'], [at('neither'), 'calm'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
