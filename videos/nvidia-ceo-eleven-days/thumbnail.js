// nvidia-ceo-eleven-days: the custom thumbnail (a composed picture, not the poster frame). Jensen (left, box at his side)
// and the board's chair (right, arms crossed) face to face over the empty CEO chair with the black jacket on it; above
// them President Trump on the boardroom's wall screen, pointing down at the chair; the Nvidia sign on the wall.
// Render: node tools/render.cjs videos/nvidia-ceo-eleven-days --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, circle, line, path, clipRect } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { execChair } from '../../engine/props/office.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { boardroom, exitBox, hangingJacket } from './props/sets.js';
import { nvidiaEye, nvidiaSign } from './props/logos.js';
import { deskFlag } from './props/borrowed.js';
import { trump } from './props/trump.js';
import { jensen, chair } from './cast.js';

export function thumbnail() {
  let s = boardroom({ t: 0.7, signX: 3000, winX: 230 });
  s += rect(-300, 0, W + 600, H, { fill: '#0b0f18', stroke: 'none', op: 0.25 });
  s += at({ x: 540, y: 200 }, nvidiaSign({ w: 460, h: 124 }));
  // the wall screen with Trump pointing down
  const [cd, cid] = clipRect(-260, -180, 520, 360, 8);
  let scr = rect(-282, -202, 564, 404, { fill: '#22262e', r: 14 }) + cd + at({ clip: cid }, rect(-260, -180, 520, 360, { fill: '#1f3a6b', stroke: 'none' }) +
    at({ x: -40, y: 470, s: 1.3 }, trump({ face: 0.25, lookX: 0.3, lookY: 0.7, mood: 'happy', mouth: 'smile', legs: false, armL: 'down', armR: [170, -250], shadow: false })));
  s += at({ x: 540, y: 560 }, line(-150, -202, -150, -290, { sw: 7 }) + line(150, -202, 150, -290, { sw: 7 }) + scr);
  s += at({ x: 860, y: 790, s: 0.7 }, deskFlag({ kind: 'us', t: 0.4, pole: 260, w: 150, h: 100 }));
  // spotlight on the empty chair
  s += `<ellipse cx="540" cy="1380" rx="330" ry="420" fill="#fff2b0" opacity="0.22" filter="url(#glow)"/>`;
  s += at({ x: 540, y: 1510, s: 1.15 }, execChair({ color: '#2c2b35', top: 600 }) + at({ y: -560 }, hangingJacket({ w: 200, h: 250 })) + at({ y: -230 }, nvidiaEye(60, { outline: true })));
  for (const [x, y, r] of [[370, 820, 26], [720, 860, 20], [700, 1040, 16]]) s += at({ x, y }, sparkle(r));
  // the two of them, face to face
  s += at({ x: 250, y: 1600, s: 1.75 }, person(jensen, { face: 0.5, lookX: 0.9, mood: 'determined', mouth: 'flat', armL: 'down', armR: [150, -260] }) + at({ x: -95, y: -40 }, exitBox({ w: 150, h: 100 })));
  s += at({ x: 850, y: 1600, s: 1.75 }, person(chair, { face: -0.5, lookX: -0.9, mood: 'angry', mouth: 'frown', armL: 'cross', armR: 'cross' }));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
