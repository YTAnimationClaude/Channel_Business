// Dev entry: plays only the "wall" chapter (wall01-wall11).
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_wall.js --stills 31,34,37,39.9,42,45.5,48,49,51,54.5,56.5,59.5,62.5,64.2,66.5,70,73,77.8,79.5,82.5,85 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import wall from './scenes/wall.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [blank('before', 0), ...wall(n), blank('after', n.start('island01') - 0.3)] });
};
