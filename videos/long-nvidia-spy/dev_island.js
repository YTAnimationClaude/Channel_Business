// Dev entry: plays only the "island" chapter (island01-island12).
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_island.js --stills 88,92,95.5,98,101.8,104,107,109.8,111.4,112.5,113.8,115.6,121.5,124.5,127.5,131.5,134.8,137,138.6,140.9 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import island from './scenes/island.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [blank('before', 0), ...island(n), blank('after', n.start('smugglers01') - 0.3)] });
};
