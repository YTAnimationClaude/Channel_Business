// Dev entry: plays only the "smugglers" chapter (lines smugglers01-14), then a blank shot where the next chapter starts.
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_smugglers.js --stills 142,145,150,152,154,156,158,159.5,161,164,170,177,183,190,193.5,196.5,200,203,207,209.5 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import smugglers from './scenes/smugglers.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [blank('before', 0), ...smugglers(n), blank('after', n.start('customer01') - 0.3)] });
};
