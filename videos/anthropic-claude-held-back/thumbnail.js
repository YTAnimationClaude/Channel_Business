// anthropic-claude-held-back: the custom thumbnail (CLAUDE.md, "Thumbnails"). Left, the 2022 office: Dario, arms folded,
// beside the chatbot half under its dust sheet; between the sides, the big red launch button under its closed cover;
// right, across the street at night, the rival's glowing chat kiosk with a cheering crowd. Sides are told by colour
// (warm clay office vs cool glowing street), no text. Not part of the video.
// Render: node tools/render.cjs videos/anthropic-claude-held-back --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { H, at, line, rect, clipRect, rays } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { officeSet, streetSet, chatBot, chatKiosk, launchButton } from './props/sets.js';
import { dario, crowd } from './cast.js';
import { zcam } from './props/more.js';

const SPLIT = 730;

export function thumbnail() {
  const [d1, c1] = clipRect(-300, -300, SPLIT + 300, H + 600), [d2, c2] = clipRect(SPLIT, -300, 900, H + 600);
  let s = d1 + d2;
  s += at({ clip: c1 }, officeSet({ t: 0.3, floorY: 1300, doorX: null, winX: 300, winY: 560, winW: 440, winH: 420, clock: false, board: false, logo: { x: 622, y: 380, s: 0.85 } }));
  let right = streetSet({ t: 0.3, floorY: 1300, towerX: 900, shopX: 2000, night: 1, towerLogo: false });
  right += rays(900, 820, 200, 900, 16, '#bff0d8', 0.2, 0.3);
  right += at({ x: 930, y: 1330, s: 1.0 }, chatKiosk({ p: 1, t: 1.2, glow: 1 }));
  crowd.slice(0, 5).forEach((cfg, i) => {
    right += at({ x: 800 + i * 80, y: 1600 + (i % 2) * 50, s: 0.85 }, person(cfg, { face: -0.3 + (i % 3) * 0.2, lookX: 0.2, lookY: -0.8, mood: 'happy', mouth: 'grin', armL: i % 2 ? 'cheer' : 'hip', armR: 'cheer' }));
  });
  s += at({ clip: c2 }, right);
  s += line(SPLIT, -300, SPLIT, H + 300, { sw: 9 });
  // the chatbot, longing to go, staring across at the crowd
  s += at({ x: 470, y: 1330, s: 1.0 }, chatBot({ t: 0.6, face: 'o', look: 1, glow: 0.8 }));
  // Dario holds it back with one arm, determined
  s += at({ x: 215, y: 1450, s: 1.75 }, person(dario, { face: 0.45, lookX: 0.9, lookY: -0.1, mood: 'determined', mouth: 'flat', armR: [150, -250], armL: 'hip' }));
  // the launch button between the two sides, under its closed cover
  s += at({ x: SPLIT, y: 1420, s: 1.25 }, launchButton({ glow: 1, cover: 1 }));
  for (const [dx, dy, r] of [[-100, -480, 24], [110, -440, 20]]) s += at({ x: SPLIT + dx, y: 1420 + dy }, sparkle(r, {}));
  return zcam({ zoom: 1.1, fx: 540, fy: 1060 }, s);
}

export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
