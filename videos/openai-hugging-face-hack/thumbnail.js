// openai-hugging-face-hack: the custom thumbnail (CLAUDE.md, "Thumbnails"). Inside Hugging Face's server room: at the left
// an OpenAI robot (OpenAI's mark on its chest) holding up the giant crowned admin key, sly grin; at the right a Hugging
// Face security staffer in the yellow hoodie, furious, pointing at it; the key between them. Sides are told by the logos:
// OpenAI's badge on the robot, the Hugging Face sign over the staffer. No extra text. Not part of the video.
// Render: node tools/render.cjs videos/openai-hugging-face-hack --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { at, circle, rays } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { serverRoom, serverRack, adminKey } from './props/sets.js';
import { robot } from './props/robots.js';
import { hfSign, openaiBadge } from './props/logos.js';
import { hfA } from './cast.js';

export function thumbnail() {
  let s = serverRoom({ t: 0.6, floorY: 1250, alarm: 0.5, signY: 420, racks: [[110, 0.8, 1, 0, 1], [970, 0.8, 4, 1, 1]], beacons: [[540, 640]] });
  // the key, centre, glowing
  s += at({ x: 540, y: 820 }, rays(0, 0, 90, 380, 16, '#fff2b0', 0.2, 0.35));
  // robot left
  s += at({ x: 270, y: 1640, s: 1.8 }, robot({ eyes: 'sly', mouth: 'grin', lookX: 0.8, lookY: -0.3, armL: 'hip', armR: [140, -400], holdR: at({ x: 10, y: -10, s: 1.3 }, adminKey(48, { rot: -50 })) + at({ x: 80, y: -120 }, sparkle(40, {})) }));
  // staffer right
  s += at({ x: 880, y: 1700, s: 1.7 }, person(hfA, { face: -0.6, lookX: -0.9, lookY: -0.2, mood: 'angry', mouth: 'gasp', armL: 'point', armR: 'hip' }));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, scenes: [{ id: 'thumb', from: 0, captions: false, render: () => thumbnail() }] });
