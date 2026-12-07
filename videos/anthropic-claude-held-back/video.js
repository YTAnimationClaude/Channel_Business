// anthropic-claude-held-back: The Chatbot Anthropic Kept Back. Assembles the shots and the music sections on the narration clock.
import { makeVideo, narration } from '../../engine/video.js';
import a from './scenes/a.js';
import b from './scenes/b.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [...a(n), ...b(n)].sort((x, y) => x.from - y.from);
  const at = id => all.find(s => s.id === id).from;
  const music = [
    [0, 'intro'], [at('founding'), 'calm'], [at('finished'), 'lift'], [at('stop'), 'hold'], [at('race'), 'tense'], [at('locked'), 'hold'],
    [at('kiosk'), 'tense'], [at('boom'), 'hold'], [at('march'), 'calm'], [at('billions'), 'tense'], [at('interview'), 'calm'], [at('valued'), 'lift'], [at('loop'), 'intro'],
  ];
  return makeVideo({ script, timings, scenes: all, music, tail: 0.25 });
};
