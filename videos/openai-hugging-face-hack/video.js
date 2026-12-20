// openai-hugging-face-hack: OpenAI's AI agents broke out of a hacking exam and into Hugging Face's servers (July 2026).
// Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('nobody'), 'hold'], [at('exam'), 'calm'], [at('switch'), 'tense'], [at('sandbox'), 'hold'], [at('notes'), 'lift'],
    [at('grader'), 'tense'], [at('swarm'), 'tense'], [at('keys'), 'lift'], [at('kicked'), 'tense'], [at('wanted'), 'hold'], [at('admit'), 'calm'],
    [at('pause'), 'hold'], [at('sued'), 'tense'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
