import { makeVideo } from '../../engine/video.js';
import { poster, zcam, POSTER_CAM } from './scenes/shared.js';
export default ({ script, timings }) => makeVideo({ script, timings, scenes: [
  { id: 'a', from: 0, render: (t) => zcam(POSTER_CAM, poster({ t, g: 0 })) },
  { id: 'b', from: 1, render: (t) => zcam(POSTER_CAM, poster({ t, g: 1, pieces: 2, apart: 0.6, hit: 0.3, muskMood: 'surprised', muskMouth: 'gasp' })) },
  { id: 'c', from: 2, render: (t) => zcam(POSTER_CAM, poster({ t, g: 0.5, pieces: 4, apart: 0.5, fall: 0.3, snow: 1 })) },
  { id: 'd', from: 3, render: (t) => zcam(POSTER_CAM, poster({ t, g: 0, tape: 1 })) },
] });
