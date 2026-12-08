// Dev entry: plays only the "end" chapter (lines end01-end07, the last chapter; it fades to black at the very end).
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_end.js --stills 544,545.8,548,550.6,552.5,555,557.5,560,563,566,568,569.5,571,573,575,577.5,578.8 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import end from './scenes/end.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, tail: 1.2, scenes: [blank('before', 0), ...end(n)] });
};
