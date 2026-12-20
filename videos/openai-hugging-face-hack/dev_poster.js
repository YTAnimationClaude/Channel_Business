// Dev entry: the poster alone. Not part of the video.
import { makeVideo } from '../../engine/video.js';
import { poster } from './scenes/shared.js';
export default ({ script, timings }) => makeVideo({ script, timings, scenes: [{ id: 'p', from: 0, render: (t) => poster({ t }) }] });
