// anthropic-best-ai-switched-off: Why Anthropic Switched Off Its Best AI. Assembles the shots and the music sections
// on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'tense'], [at('launch'), 'lift'], [at('friday'), 'hold'], [at('lutnick'), 'tense'], [at('danger'), 'hold'], [at('noway'), 'tense'],
    [at('switch'), 'hold'], [at('back'), 'calm'], [at('july'), 'lift'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
