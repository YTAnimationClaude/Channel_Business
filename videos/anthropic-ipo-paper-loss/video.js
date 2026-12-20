// anthropic-ipo-paper-loss: How Anthropic Lost $80 Billion. Assembles the shots and the music sections on the
// narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('filing'), 'intro'], [at('sales'), 'lift'], [at('bottom'), 'hold'], [at('five'), 'tense'], [at('amazon'), 'calm'],
    [at('soared'), 'lift'], [at('rules'), 'hold'], [at('spent'), 'calm'], [at('priced'), 'tense'], [at('opened'), 'lift'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
