// openai-five-days: the custom thumbnail (a composed picture, not the poster frame). Left: the CEO with his staff
// behind him; right: the board on a laptop, four stern faces on the call; between them on the table, the staff's
// letter full of signatures. Render: node tools/render.cjs videos/openai-five-days --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { W, H, C, at, rect, circle, line, path, flat, clipRect } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { execDesk, hangingLamp } from '../../engine/props/office.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { officeRoom, headWall } from './props/sets.js';
import { ceo, board, staff } from './cast.js';

function laptopCall(x, y) {
  // laptop facing left-front, screen with a 2x2 grid of the board
  let s = path('M-250,0 L250,0 L300,40 L-300,40 Z', { fill: '#8d8a96' });
  s += rect(-260, -470, 520, 470, { r: 24, fill: '#3a3942' }) + rect(-238, -448, 476, 426, { r: 8, fill: '#1b1e2b', sw: 5 });
  const walls = ['#c9d6c4', '#e3cfc0', '#c7cde0', '#e6dcb8'];
  for (let i = 0; i < 4; i++) {
    const tx = -226 + (i % 2) * 230, ty = -436 + Math.floor(i / 2) * 206, tw = 222, th = 198;
    const [d, id] = clipRect(tx, ty, tw, th, 12);
    s += d + at({ clip: id }, rect(tx, ty, tw, th, { fill: walls[i], stroke: 'none' }) + at({ x: tx + tw / 2, y: ty + th + 160, s: 0.62 }, person(board[i], { face: -0.35, lookX: -0.8, mood: 'angry', mouth: 'frown', legs: false, armL: 'cross', armR: 'cross' })));
    s += rect(tx, ty, tw, th, { r: 12, sw: 6, stroke: '#0e1018' });
  }
  return at({ x, y }, s);
}

export function thumbnail() {
  let s = officeRoom({ wall: '#2f3350', wall2: '#2a2d48', floor: '#4a3a3a', floorY: 1240, planks: false });
  s += `<circle cx="540" cy="760" r="420" fill="#ffd98a" opacity="0.25" filter="url(#glow)"/>`;
  s += at({ x: 540, y: 60 }, hangingLamp({ drop: 160, on: 1, cone: 900, coneW: 900, shade: '#2f6b47' }));
  // staff behind the CEO, peeking over his shoulders
  [[90, 960, 0.4, 0], [480, 900, 0.1, 3]].forEach(([x, y, f, i]) => { s += at({ x, y, s: 1.25 }, person(staff[i], { face: f, lookX: 0.8, mood: 'angry', legs: false, armL: 'cheer', armR: 'cheer' })); });
  // the CEO leaning in, holding up the signed letter toward the board
  const lx = 660, ly = 450, cx = 290, cy = 1300, cs = 1.75;
  s += at({ x: cx, y: cy, s: cs }, person(ceo, { face: 0.5, lookX: 1, mood: 'determined', mouth: 'flat', legs: false, lean: 6, armL: 'hip', armR: [(lx - 100 - cx) / cs, (ly + 20 - cy) / cs] }));
  s += at({ x: 540, y: 1160 }, execDesk(1160, 360, { top: '#6e3f26', front: '#5a311d' }));
  s += at({ x: 815, y: 1150, s: 1.0 }, laptopCall(0, 0));
  s += at({ x: lx, y: ly, r: 8, s: 0.8 }, rect(-150, -190, 300, 250, { fill: '#fffdf6' }) + at({ x: -136, y: -170 }, headWall(200, { cols: 17, rows: 13, cell: 16, total: 221 })));
  for (const [dx, dy, r] of [[-170, -250, 30], [160, -240, 22], [170, 60, 18]]) s += at({ x: lx + dx, y: ly + dy }, sparkle(r));
  return s;
}
export default ({ script, timings }) => makeVideo({ script, timings, captions: false, tail: 0.25, scenes: [{ id: 'thumbnail', from: 0, captions: false, render: () => thumbnail() }] });
