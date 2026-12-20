// ea-55-billion-buyout: EA's $55 billion sale. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = (id) => all.find((s) => s.id === id).from;
  const music = [
    [0, 'intro'], [at('office'), 'calm'], [at('chart'), 'hold'], [at('buyers'), 'tense'], [at('offer'), 'lift'],
    [at('borrow'), 'tense'], [at('senate'), 'hold'], [at('vote'), 'lift'], [at('delist'), 'tense'], [at('record'), 'lift'],
    [at('pie'), 'hold'], [at('cuts'), 'calm'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
