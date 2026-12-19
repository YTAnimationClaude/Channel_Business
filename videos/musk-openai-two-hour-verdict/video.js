// musk-openai-two-hour-verdict: Elon Musk's lawsuit against OpenAI sought up to $134 billion; the jury took under two
// hours. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('lab'), 'lift'], [at('leave'), 'hold'], [at('grow'), 'lift'], [at('sued'), 'tense'], [at('oakland'), 'hold'],
    [at('partly'), 'tense'], [at('jury'), 'hold'], [at('right'), 'calm'], [at('toolate'), 'tense'], [at('appeal'), 'hold'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
