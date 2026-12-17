// nvidia-ceo-eleven-days: Nvidia's board accepts its co-founder's resignation, then takes him back eleven days later.
// Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import open from './scenes/open.js';
import turn from './scenes/turn.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...open(n), ...turn(n)].sort((a, b) => a.from - b.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('keynote'), 'lift'], [at('papers'), 'tense'], [at('letter'), 'hold'], [at('exit'), 'tense'], [at('post'), 'lift'],
    [at('call'), 'tense'], [at('vote'), 'lift'], [at('claim'), 'hold'], [at('lower'), 'calm'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
