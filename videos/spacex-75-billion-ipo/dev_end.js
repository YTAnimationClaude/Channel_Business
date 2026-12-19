// Dev entry: plays only the shots of scenes/end.js (others blank).
//   node tools/render.cjs videos/spacex-75-billion-ipo --entry dev_end.js --stills 12.1,13.4 --guides --scale 0.5
import { makeVideo, narration } from '../../engine/video.js';
import part from './scenes/end.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  return makeVideo({ script, timings, scenes: [{ id: 'blank', from: 0, render: () => '' }, ...part(n)].sort((a, b) => a.from - b.from), tail: 0.25 });
};
