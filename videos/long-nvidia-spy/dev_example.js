// Dev entry: plays only the cold open + title card (the model chapter).
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_example.js --stills 2,8,13,19,26,31 --scale 0.5 --cols 3
import { makeVideo, narration } from '../../engine/video.js';
import cold from './scenes/cold.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [...cold(n), blank('after', n.start('wall01') - 0.1)] });
};
