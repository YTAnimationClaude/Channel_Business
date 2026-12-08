// Dev entry: plays only the "hearing" chapter (hearing01-hearing13), then a blank shot where the ending starts.
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_hearing.js --stills 452,455,457.5 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import hearing from './scenes/hearing.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  const before = blank('before', 0);
  return makeVideo({ script, timings, captions: false, scenes: [before, ...hearing(n), blank('after', n.start('end01') - 0.3)] });
};
