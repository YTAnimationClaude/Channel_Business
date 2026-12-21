// meta-trump-prison-to-payout: Trump's 2024 book said Zuckerberg could spend his life in prison; within five months came
// the Mar-a-Lago dinner, Meta's $1 million inaugural gift, the end of its U.S. fact-checking, a VIP seat and a $25
// million settlement. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('dinner'), 'lift'], [at('ban'), 'tense'], [at('reading'), 'hold'], [at('won'), 'lift'], [at('arrive'), 'calm'],
    [at('donate'), 'lift'], [at('factcheck'), 'tense'], [at('probably'), 'hold'], [at('vip'), 'lift'], [at('settle'), 'tense'], [at('pay'), 'lift'],
    [at('noadmit'), 'hold'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
