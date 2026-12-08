// Dev entry: plays only the "eleven" chapter (eleven01-eleven13).
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_eleven.js --stills 382,385.5,390 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import eleven from './scenes/eleven.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [blank('before', 0), ...eleven(n), blank('after', n.start('hearing01') - 0.3)] });
};
