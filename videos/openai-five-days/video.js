// openai-five-days: The Week OpenAI Almost Broke. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import call from './scenes/call.js';
import story from './scenes/story.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...call(n), ...story(n)].sort((a, b) => a.from - b.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('stage'), 'lift'], [at('statement'), 'tense'], [at('quit'), 'hold'], [at('badge'), 'tense'], [at('hire'), 'lift'],
    [at('letter'), 'tense'], [at('regret'), 'hold'], [at('back'), 'lift'], [at('gone'), 'calm'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
