// Dev entry: plays only the "spy" chapter (spy01-spy13).
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_spy.js --stills 320,324,330 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import spy from './scenes/spy.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [blank('before', 0), ...spy(n), blank('after', n.start('eleven01') - 0.3)] });
};
