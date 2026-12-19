// nvidia-dgx1-openai: Musk asks to buy Nvidia's new AI supercomputer; Jensen Huang gives the first DGX-1 to OpenAI (2016);
// six years later ChatGPT, trained on Nvidia chips, sets off the AI boom. Assembles the shots and the music sections.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('stage'), 'lift'], [at('email'), 'hold'], [at('deliver'), 'lift'], [at('sign'), 'calm'],
    [at('later'), 'tense'], [at('chatgpt'), 'lift'], [at('boom'), 'lift'], [at('invest'), 'hold'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.3 });
};
