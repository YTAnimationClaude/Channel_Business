// paramount-steals-warner-bros: Why Netflix Let Paramount Win. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import lot from './scenes/lot.js';
import story from './scenes/story.js';
import story2 from './scenes/story2.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...lot(n), ...story(n), ...story2(n)].sort((a, b) => a.from - b.from);
    const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('won'), 'lift'], [at('lost'), 'hold'], [at('rally'), 'tense'], [at('rejected'), 'hold'], [at('guarantee'), 'tense'],
    [at('sued'), 'tense'], [at('superior'), 'lift'], [at('walk'), 'calm'], [at('fee'), 'lift'], [at('win'), 'lift'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
