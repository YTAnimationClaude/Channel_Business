// spirit-airlines-last-flight: Trump's team offered Spirit Airlines $500 million for up to 90% of it; the lenders would not
// back it and Spirit stopped flying at 3 a.m. on 2 May 2026. Assembles the shots and the music on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import open from './scenes/open.js';
import turn from './scenes/turn.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...open(n), ...turn(n)].sort((a, b) => a.from - b.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('gate'), 'lift'], [at('court'), 'tense'], [at('buy'), 'lift'], [at('refuse'), 'tense'], [at('night'), 'hold'],
    [at('jobs'), 'calm'], [at('chief'), 'tense'], [at('sold'), 'calm'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
