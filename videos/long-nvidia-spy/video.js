// long-nvidia-spy: "Nvidia, Singapore and the Spy Nobody Can Prove" (horizontal long-form). Joins the chapters.
import { makeVideo, narration } from '../../engine/video.js';
import cold from './scenes/cold.js';
import wall from './scenes/wall.js';
import island from './scenes/island.js';
import smugglers from './scenes/smugglers.js';
import customer from './scenes/customer.js';
import spy from './scenes/spy.js';
import eleven from './scenes/eleven.js';
import hearing from './scenes/hearing.js';
import end from './scenes/end.js';

export default ({ script, timings }) => {
  const n = narration(script, timings);
  const all = [cold, wall, island, smugglers, customer, spy, eleven, hearing, end].flatMap(f => f(n)).sort((a, b) => a.from - b.from);
  const music = [
    [0, 'intro'], [n.start('cold04'), 'tense'], [n.end('cold05') + 0.5, 'hold'], [n.start('wall01'), 'calm'], [n.start('wall11'), 'tense'],
    [n.start('island01'), 'lift'], [n.start('island12'), 'tense'], [n.start('smugglers01'), 'tense'], [n.start('smugglers13'), 'hold'],
    [n.start('customer01'), 'calm'], [n.start('customer07'), 'tense'], [n.start('customer17'), 'hold'],
    [n.start('spy01'), 'tense'], [n.start('spy13'), 'hold'], [n.start('eleven01'), 'tense'], [n.start('eleven11'), 'lift'],
    [n.start('hearing01'), 'tense'], [n.start('hearing06'), 'hold'], [n.start('hearing08'), 'calm'], [n.start('end01'), 'calm'], [n.start('end06'), 'out'],
  ];
  return makeVideo({ script, timings, scenes: all, music, captions: false, tail: 1.2 });
};
