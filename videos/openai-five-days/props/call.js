// The video call: a laptop on a desk at night whose screen fills the frame. Four board tiles in a row on top,
// the CEO's big tile below, a control bar with a red hang-up button. Used by the hook (poster) and the last shots.
import { W, H, C, INK, at, rect, circle, ellipse, line, path, flat, text, clipRect, lerp, clamp, rnd } from '../../../engine/core.js';
import { person, idle, tone } from '../../../engine/character.js';
import { skyline } from '../../../engine/props/office.js';
import { ceo, board } from '../cast.js';

export const CALL = {
  scr: { x: 46, y: 236, w: 988, h: 942 },           // the laptop screen
  tiles: [0, 1, 2, 3].map(i => ({ x: 82 + i * 232, y: 300, w: 220, h: 206 })),
  main: { x: 82, y: 530, w: 916, h: 610 },
  hang: { x: 540, y: 1100 },                           // the red hang-up button (frame coords)
};
const TILE_WALL = ['#c9d6c4', '#e3cfc0', '#c7cde0', '#e6dcb8'];
const TILE_ART = [
  (w, h) => rect(w * 0.62, 24, 58, 70, { fill: '#fbf8f0', sw: 4 }) + path(`M${w * 0.62 + 8},80 l14,-22 l12,14 l10,-18 l14,26`, { sw: 3.5, stroke: C.teal }),
  (w, h) => rect(18, 30, 70, 10, { fill: C.woodDark, sw: 4 }) + rect(24, 6, 12, 24, { fill: C.red, sw: 3 }) + rect(38, 10, 12, 20, { fill: C.blue, sw: 3 }) + rect(52, 4, 12, 26, { fill: C.yellow, sw: 3 }),
  (w, h) => circle(w * 0.8, 52, 26, { fill: '#fbf8f0', sw: 4 }) + line(w * 0.8, 52, w * 0.8, 36, { sw: 3.5 }) + line(w * 0.8, 52, w * 0.8 + 12, 56, { sw: 3.5 }),
  (w, h) => path(`M24,${h} L24,70 Q24,50 40,40`, { sw: 4, stroke: C.greenDark }) + ellipse(44, 40, 16, 9, { fill: C.green, sw: 3.5 }) + ellipse(20, 60, 14, 8, { fill: C.green, sw: 3.5 }) + rect(10, 150, 30, 40, { fill: '#c06a45', sw: 4 }),
];

// one board tile. st: { on 0..1 (camera on), mood, talk, lookX, speaking 0..1, t }
export function boardTile(i, st = {}) {
  const T = CALL.tiles[i], { w, h } = T, t = st.t ?? 0;
  const [d, id] = clipRect(0, 0, w, h, 14);
  let inner = rect(0, 0, w, h, { fill: TILE_WALL[i], stroke: 'none' }) + flat(`M0,${h * 0.72} H${w} V${h} H0 Z`, 'rgba(0,0,0,0.07)') + TILE_ART[i](w, h);
  inner += at({ x: w / 2 + (i % 2 ? 6 : -6), y: h + 150, s: 0.6 }, person(board[i], { ...idle(t, 11 + i), face: (i < 2 ? 0.18 : -0.18), lookX: st.lookX ?? (i < 2 ? 0.3 : -0.3), lookY: 0.3,
    mood: st.mood || 'determined', mouth: st.mouth, talk: st.talk || 0, legs: false, armL: 'cross', armR: 'cross', sweat: st.sweat, blush: st.blush }));
  const off = 1 - clamp(st.on ?? 1);
  if (off > 0) inner += rect(0, 0, w, h, { fill: '#2b2e3b', stroke: 'none', op: off }) +
    at({ x: w / 2, y: h / 2 + 6, s: 0.9, op: off }, circle(0, -26, 26, { fill: '#5b6075', stroke: 'none' }) + path('M-46,40 Q-46,6 0,6 Q46,6 46,40 Z', { fill: '#5b6075', stroke: 'none' }));
  let s = d + at({ clip: id }, inner) + rect(0, 0, w, h, { r: 14, sw: 6, stroke: '#0e1018' });
  if ((st.speaking || 0) > 0) s += rect(-4, -4, w + 8, h + 8, { r: 16, sw: 8, stroke: '#5fd38a', op: st.speaking });
  // little mic-off / name bar at the bottom: a dark pill (no names)
  s += rect(10, h - 30, 54, 22, { r: 11, fill: 'rgba(14,16,24,0.6)', stroke: 'none' }) + circle(26, h - 19, 5, { fill: off > 0.5 ? C.red : '#fff', stroke: 'none' });
  return at({ x: T.x, y: T.y }, s);
}

// the CEO's big tile. st: { t, present 0..1, lift (px the chair has risen), mood, mouth, talk, dark 0..1, smoke 0..1, lookY, face, eyes }
export function mainTile(st = {}) {
  const M = CALL.main, { w, h } = M, t = st.t ?? 0;
  const [d, id] = clipRect(0, 0, w, h, 18);
  // hotel room at night: dusky wall, a window onto city lights, a floor lamp, a framed print
  let r = rect(0, 0, w, h, { fill: '#6d6a86', stroke: 'none' }) + flat(`M0,${h * 0.84} H${w} V${h} H0 Z`, '#57546e');
  const [dw, idw] = clipRect(560, 60, 300, 380, 6);
  r += rect(548, 48, 324, 404, { fill: '#cfc8b4', r: 8, sw: 6 }) + dw + at({ clip: idw }, rect(560, 60, 300, 380, { fill: '#232a48', stroke: 'none' }) +
    circle(800, 120, 26, { fill: '#f4ecd8', sw: 4 }) + circle(812, 112, 22, { fill: '#232a48', stroke: 'none' }) + at({ x: 540, y: 440 }, skyline(360, 300, { seed: 9, far: '#3a4268', near: '#2c3354', lit: '#ffd98a', unlit: 'rgba(0,0,0,0.25)', tower: false, litShare: 0.5 })));
  r += rect(554, 54, 312, 392, { r: 6, sw: 6 }) + line(710, 60, 710, 440, { sw: 8, stroke: '#cfc8b4' }) + line(710, 60, 710, 440, { sw: 3 });
  r += rect(530, 30, 40, 450, { fill: '#8a3a4a', r: 6, sw: 5 }) + rect(850, 30, 40, 450, { fill: '#8a3a4a', r: 6, sw: 5 });
  r += rect(60, 70, 150, 120, { fill: '#e9e2d2', r: 4, sw: 6 }) + rect(76, 86, 118, 88, { fill: '#7fb0c9', sw: 4 }) + path('M76,160 L110,120 L136,146 L156,128 L194,170 L194,174 L76,174 Z', { fill: '#4f8a3a', sw: 4 });
  // floor lamp glow
  r += `<circle cx="120" cy="300" r="140" fill="#ffd98a" opacity="0.28" filter="url(#glow)"/>` + line(120, 330, 120, h, { sw: 8 }) + path('M70,330 L170,330 L150,262 L90,262 Z', { fill: '#f4e3b0', sw: 6 });
  const lift = st.lift || 0, pres = st.present ?? 1;
  if (pres > 0) {
    const cx = w / 2 - 20, fy = h + 215 - lift;
    // chair back behind him
    r += at({ x: cx, y: fy - 600 }, rect(-180, -130, 360, 640, { fill: '#2c2b35', r: 80 }) + line(-130, -90, 130, -90, { sw: 5, stroke: 'rgba(255,255,255,0.15)' }));
    r += at({ x: cx, y: fy, s: 1.4 }, person(ceo, { ...idle(t, 1), face: st.face ?? 0, lookX: st.lookX ?? 0, lookY: st.lookY ?? 0.1, mood: st.mood || 'happy', mouth: st.mouth, talk: st.talk || 0,
      eyes: st.eyes, wide: st.wide, legs: false, armL: st.armL || [-120, -40], armR: st.armR || [120, -40], sweat: st.sweat, tilt: st.tilt }));
    if (lift > 0) for (let k = 0; k < 6; k++) r += line(cx - 250 + k * 100, fy - 560 + 200 + (k % 2) * 90, cx - 250 + k * 100, fy - 560 + 420 + (k % 2) * 90, { sw: 6, stroke: '#fbf8f0', op: 0.7 });
    if (lift > 0) { // rocket flames under the seat while it launches
      const fl = clamp(lift / 120);
      for (let k = -1; k <= 1; k += 2) r += at({ x: cx + k * 130, y: fy - 90 }, path(`M-34,0 Q0,${160 + 40 * Math.sin(t * 40 + k)} 34,0 Z`, { fill: C.orange, sw: 5, op: fl }) + path('M-16,0 Q0,90 16,0 Z', { fill: C.yellow, stroke: 'none', op: fl }));
    }
  }
  // smoke left behind
  const sm = st.smoke || 0;
  if (sm > 0) for (let k = 0; k < 7; k++) {
    const a = rnd(k + 3), x = 200 + k * 90 + Math.sin(t * 2 + k) * 14, y = h - 60 - sm * (120 + a * 220);
    r += circle(x, y, (40 + a * 50) * (0.6 + sm * 0.6), { fill: '#e9e4d8', sw: 5, op: clamp(1.4 - sm) });
  }
  const dark = clamp(st.dark || 0);
  if (dark > 0) r += rect(0, 0, w, h, { fill: '#2b2e3b', stroke: 'none', op: dark });
  let s = d + at({ clip: id }, r) + rect(0, 0, w, h, { r: 18, sw: 7, stroke: '#0e1018' });
  if ((st.speaking || 0) > 0) s += rect(-5, -5, w + 10, h + 10, { r: 20, sw: 9, stroke: '#5fd38a', op: st.speaking });
  return at({ x: M.x, y: M.y }, s);
}

// mouse pointer (arrow). Origin = tip. click 0..1 squashes it.
export const pointer = (click = 0) => at({ s: 1 - 0.15 * click }, path('M0,0 L0,64 L16,50 L28,76 L40,70 L28,46 L48,44 Z', { fill: '#fbf8f0', sw: 5 }));

// the control bar: mic, camera, red hang-up. press 0..1 lights the hang-up.
export function controlBar(press = 0) {
  const { x, y } = CALL.hang;
  let s = rect(x - 190, y - 40, 380, 80, { r: 40, fill: 'rgba(14,16,24,0.72)', stroke: 'none' });
  s += circle(x - 120, y, 28, { fill: '#3a3e52', sw: 5 }) + rect(x - 128, y - 16, 16, 24, { r: 8, fill: '#fbf8f0', sw: 3 }) + path(`M${x - 134},${y + 2} q14,16 28,0 M${x - 120},${y + 12} v8`, { sw: 3, stroke: '#fbf8f0' });
  s += circle(x + 120, y, 28, { fill: '#3a3e52', sw: 5 }) + rect(x + 104, y - 11, 24, 22, { r: 4, fill: '#fbf8f0', sw: 3 }) + path(`M${x + 128},${y - 2} l10,-7 v18 l-10,-7`, { fill: '#fbf8f0', sw: 3 });
  s += at({ x, y, s: 1 + 0.12 * press }, rect(-52, -28, 104, 56, { r: 28, fill: press > 0.5 ? '#ff5a4a' : C.red, sw: 5 }) + path('M-26,6 Q0,-16 26,6 L20,12 L10,4 L-10,4 L-20,12 Z', { fill: '#fbf8f0', sw: 3 }));
  return s;
}

// The whole frame: night room, laptop lid around the screen, the call, the keyboard deck and desk.
// st: { t, board: [st x4], main: st, cursor: {x, y, click}, bar: press }
export function callFrame(st = {}) {
  const { scr } = CALL;
  let s = rect(0, 0, W, H, { fill: '#2c2f45', stroke: 'none' });
  // the room behind the laptop: a bookcase edge and a lamp glow peeking out at the top corners
  s += `<circle cx="980" cy="120" r="180" fill="#ffd98a" opacity="0.22" filter="url(#glow)"/>` + rect(-20, 40, 140, 240, { fill: '#4a3a5a', sw: 6 }) + rect(-20, 120, 140, 10, { fill: '#2c2238', stroke: 'none' });
  // laptop lid
  s += rect(scr.x - 26, scr.y - 30, scr.w + 52, scr.h + 66, { r: 34, fill: '#3a3942' }) + circle(W / 2, scr.y - 12, 6, { fill: '#1c1b22', stroke: 'none' });
  s += rect(scr.x, scr.y, scr.w, scr.h, { r: 10, fill: '#1b1e2b', sw: 5 });
  for (let i = 0; i < 4; i++) s += boardTile(i, { t: st.t, ...(st.board ? st.board[i] : {}) });
  s += mainTile({ t: st.t, ...(st.main || {}) });
  s += controlBar(st.bar || 0);
  // keyboard deck in perspective, then the desk (calm area under the captions)
  const y0 = scr.y + scr.h + 36;
  s += path(`M${scr.x - 26},${y0} L${scr.x + scr.w + 26},${y0} L${W + 120},${y0 + 230} L-120,${y0 + 230} Z`, { fill: '#8d8a96' });
  for (let r = 0; r < 3; r++) {
    const yy = y0 + 30 + r * 52, k = r / 3, xl = lerp(scr.x + 20, -20, k * 0.6 + 0.1), xr = lerp(scr.x + scr.w - 20, W + 20, k * 0.6 + 0.1);
    s += rect(xl, yy, xr - xl, 36, { r: 8, fill: '#6f6c78', sw: 4, op: 0.85 });
  }
  s += rect(-20, y0 + 230, W + 40, H, { fill: '#6b4a34', stroke: 'none' }) + line(-20, y0 + 230, W + 20, y0 + 230, { sw: 7 }) + flat(`M-20,${y0 + 232} H${W + 20} V${y0 + 262} H-20 Z`, 'rgba(0,0,0,0.25)');
  // mug and a phone on the desk (background, under the UI)
  s += at({ x: 120, y: 1640 }, rect(-50, -90, 100, 90, { r: 10, fill: '#fbf8f0' }) + path('M50,-70 C90,-70 90,-20 50,-20', { sw: 8 }));
  s += at({ x: 720, y: 1660, r: -8 }, rect(-70, -40, 140, 80, { r: 14, fill: '#2a2932' }) + rect(-58, -30, 116, 60, { r: 8, fill: '#3e4a6a', sw: 3 }));
  if (st.cursor) s += at({ x: st.cursor.x, y: st.cursor.y }, pointer(st.cursor.click || 0));
  return s;
}
