// alphabet-ai-mode-half-trillion: Google's half-trillion-dollar day (29 Oct 2026). Assembles the shots and the music
// sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import open from './scenes/open.js';
import story from './scenes/story.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...open(n), ...story(n)].sort((a, b) => a.from - b.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('blame'), 'tense'], [at('twenty'), 'calm'], [at('launch'), 'lift'], [at('less'), 'hold'], [at('call'), 'tense'],
    [at('half'), 'hold'], [at('crash'), 'tense'], [at('nvidia'), 'hold'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
