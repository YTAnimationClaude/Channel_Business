// spacex-75-billion-ipo: SpaceX's record IPO. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import open from './scenes/open.js';
import mid from './scenes/mid.js';
import end from './scenes/end.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...open(n), ...mid(n), ...end(n)].sort((a, b) => a.from - b.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('nasdaq'), 'intro'], [at('filing'), 'hold'], [at('xai'), 'tense'], [at('starlink'), 'calm'], [at('demand'), 'lift'],
    [at('raised'), 'lift'], [at('ever'), 'hold'], [at('dayone'), 'lift'], [at('fell'), 'hold'], [at('loop'), 'tense'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
