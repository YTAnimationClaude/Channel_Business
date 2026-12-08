// Dev entry: plays only the "customer" chapter (customer01-customer18) plus a blank shot where the next chapter starts.
//   node tools/render.cjs videos/long-nvidia-spy --entry dev_customer.js --stills 212,216,219 --scale 0.5 --cols 4
import { makeVideo, narration } from '../../engine/video.js';
import customer from './scenes/customer.js';
export default ({ script, timings }) => {
  const n = narration(script, timings);
  const blank = (id, from) => ({ id, from, render: () => '' });
  return makeVideo({ script, timings, captions: false, scenes: [blank('before', 0), ...customer(n), blank('after', n.start('spy01') - 0.3)] });
};
