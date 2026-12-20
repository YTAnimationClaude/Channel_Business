// tesla-musk-pay-cancelled-twice: a Delaware judge cancelled Elon Musk's $56 billion Tesla paycheck twice (January and
// December 2024); in December 2025 the Delaware Supreme Court gave it all back, unanimously. Assembles the shots and
// the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('deal'), 'lift'], [at('sued'), 'hold'], [at('sided'), 'tense'], [at('cozy'), 'hold'], [at('cancel'), 'tense'],
    [at('vote'), 'lift'], [at('december'), 'tense'], [at('appeal'), 'hold'], [at('supreme'), 'lift'], [at('dollar'), 'calm'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
