// gta6-delayed-twice: Rockstar delayed GTA 6 twice, then it made $3.79 billion on day one (Take-Two's figure).
// Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = (id) => all.find((s) => s.id === id).from;
  const music = [
    [0, 'intro'], [at('gta5'), 'lift'], [at('wait'), 'calm'], [at('trailer'), 'lift'], [at('delay1'), 'tense'],
    [at('stock1'), 'hold'], [at('delay2'), 'tense'], [at('polish'), 'calm'], [at('queue'), 'hold'], [at('launch'), 'lift'],
    [at('billions'), 'lift'], [at('record'), 'hold'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
