import { makeVideo } from '../../engine/video.js';
import { bg, at } from '../../engine/core.js';
import { pairCheck, musk, altman } from './props/people.js';
export default ({ script, timings }) => makeVideo({ script, timings, scenes: [{ id: 'p', from: 0, captions: false, render: (t) => bg('#d9d2c2') + at({ x: 540, y: 900, s: 1.6 }, pairCheck(t)) + at({ x: 300, y: 1800, s: 1.2 }, musk({ face: -0.6, mood: 'angry' })) + at({ x: 800, y: 1800, s: 1.2 }, altman({ face: 0.6, mood: 'happy', mouth: 'smile' })) }] });
