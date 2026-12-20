// Sets and props for "openai-hugging-face-hack". Every prop is drawn around a local origin stated in its comment;
// place with at({x, y, s}, prop()). Animated props take a time or a 0..1 progress, never a clock of their own.
import { C, INK, W, H, path, rect, circle, ellipse, line, poly, text, flat, at, clamp, lerp, rnd, wob, rays } from '../../../engine/core.js';
import { tone } from '../../../engine/character.js';
import { hfLogo, hfSign, openaiSign, openaiBadge, openaiBlossom } from './logos.js';

// ------------------------------------------------------------------ Hugging Face's server room
export const SR = { wall: '#3c4a5c', wallDark: '#313d4d', floor: '#5d6878', tile: '#4d5766', rack: '#2a2f3a', rackFace: '#343a47', tray: '#8d96a3' };

// One server rack seen from the front. Origin = bottom centre. t animates the blinking lights. open 0..1 swings the
// front door open (to the left). hot: 0..1 turns the lights red (intruder). seed varies the pattern.
export function serverRack({ w = 230, h = 760, t = 0, seed = 1, open = 0, hot = 0 } = {}) {
  let s = rect(-w / 2 + 14, -h + 14, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 10 });
  s += rect(-w / 2, -h, w, h, { fill: SR.rack, r: 10 });
  s += rect(-w / 2 + 14, -h + 16, w - 28, h - 40, { fill: SR.rackFace, r: 6, sw: 5 });
  const units = 11, uh = (h - 70) / units;
  for (let i = 0; i < units; i++) {
    const y = -h + 26 + i * uh;
    s += rect(-w / 2 + 24, y, w - 48, uh - 10, { fill: '#232833', r: 4, sw: 4 });
    // drive slots
    for (let k = 0; k < 4; k++) s += line(-w / 2 + 40 + k * 18, y + 10, -w / 2 + 40 + k * 18, y + uh - 20, { stroke: '#5b6475', sw: 4 });
    // leds
    for (let k = 0; k < 3; k++) {
      const on = Math.sin(t * (3 + rnd(seed * 31 + i * 7 + k) * 9) + rnd(seed + i + k * 3) * 9) > -0.1;
      const col = hot > 0.5 ? (on ? '#ff5a4a' : '#5a2220') : (k === 0 ? (on ? '#7ce07a' : '#2c4a2c') : (on ? '#6fd3f0' : '#25404a'));
      s += circle(w / 2 - 40 - k * 20, y + uh / 2 - 5, 6, { fill: col, stroke: 'none' });
    }
  }
  s += rect(-w / 2 + 6, -20, w - 12, 14, { fill: '#1d2129', stroke: 'none' });
  if (open > 0) {
    // the glass door swung open to the left: a thin panel in perspective
    const dw = (w - 10) * Math.cos(open * Math.PI * 0.42);
    s += path(`M${-w / 2},${-h + 6} L${-w / 2 - (w - 10) + dw},${-h - 30 * open} L${-w / 2 - (w - 10) + dw},${-6 + 30 * open} L${-w / 2},-6 Z`, { fill: 'rgba(170,210,230,0.35)', sw: 6 });
  }
  return s;
}

// The red rotating alarm beacon on a wall bracket. Origin = base. p = time while the alarm runs (0 = off).
export function alarmBeacon(p = 0) {
  let s = rect(-46, -14, 92, 18, { fill: '#5b5a60', r: 4, sw: 5 });
  const on = p > 0;
  if (on) {
    const a = p * 6;
    const bx = Math.cos(a) * 1;
    s += at({ y: -50 }, path(`M0,0 L${-420 * (0.4 + 0.6 * Math.abs(bx))},${-180} L${-420 * (0.4 + 0.6 * Math.abs(bx))},${180} Z`, { fill: 'rgba(255,70,50,0.18)', stroke: 'none' }));
  }
  s += path('M-36,-14 C-36,-70 36,-70 36,-14 Z', { fill: on ? (Math.sin(p * 18) > -0.3 ? '#ff4a3a' : '#c0302a') : '#a8423a', sw: 6 });
  s += path('M-18,-46 C-12,-56 0,-60 10,-58', { stroke: 'rgba(255,255,255,0.7)', sw: 5 });
  return s;
}

// The whole server room, full frame. floorY = wall/floor line. o: { t, alarm (time since the alarm started, 0 = off),
// logoGlow, racks: [[x, scale, seed, open, hot]], sign: false hides the HF sign }
export function serverRoom({ t = 0, floorY = 1230, alarm = 0, logoGlow = 0, racks = null, sign = true, red = 0, signY = 400, beacons = [[160, 560], [920, 560]] } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: SR.wall, stroke: 'none' });
  // wall panels
  for (let x = -200; x < W + 200; x += 180) s += line(x, -300, x, floorY, { stroke: SR.wallDark, sw: 6 });
  s += flat(`M-300,-300 H${W + 300} V260 Q${W / 2},380 -300,260 Z`, 'rgba(0,0,0,0.18)');
  // cable tray along the ceiling with cables drooping
  s += rect(-300, 150, W + 600, 34, { fill: SR.tray, sw: 6 });
  for (let x = -200; x < W + 200; x += 90) s += line(x, 150, x, 184, { sw: 4, op: 0.6 });
  for (let i = 0; i < 6; i++) { const x0 = -40 + i * 220; s += path(`M${x0},184 C${x0 + 30},${250 + (i % 2) * 30} ${x0 + 110},${250 + (i % 2) * 30} ${x0 + 140},184`, { stroke: ['#e8553a', '#3a9be0', '#f6c945'][i % 3], sw: 7 }); }
  // the Hugging Face sign high on the back wall
  if (sign) s += at({ x: 540, y: signY }, hfSign({ w: 560, h: 140, glow: logoGlow }));
  // floor: raised-floor tiles in perspective
  s += rect(-300, floorY, W + 600, H - floorY + 300, { fill: SR.floor, stroke: 'none' });
  for (let i = 1; i < 7; i++) { const y = floorY + Math.pow(i / 6, 1.6) * (H - floorY + 100); s += line(-300, y, W + 300, y, { stroke: SR.tile, sw: 5 }); }
  for (let i = -6; i <= 6; i++) s += line(540 + i * 120, floorY, 540 + i * 330, H + 100, { stroke: SR.tile, sw: 5 });
  s += rect(-300, floorY - 26, W + 600, 26, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + line(-300, floorY, W + 300, floorY);
  // back row of racks (small, behind) then front racks
  const back = racks || [[90, 0.72, 1], [300, 0.72, 2], [780, 0.72, 3], [990, 0.72, 4]];
  for (const [x, sc, seed, open, hot] of back) s += at({ x, y: floorY + 10, s: sc }, serverRack({ t, seed, open: open || 0, hot: hot ?? red }));
  // alarm beacons on the wall
  beacons.forEach(([bx, by], i) => { s += at({ x: bx, y: by, sx: i % 2 ? -1 : 1 }, alarmBeacon(alarm ? alarm + i * 0.3 : 0)); });
  if (alarm > 0) s += rect(-300, -300, W + 600, H + 600, { fill: '#ff3a2a', stroke: 'none', op: 0.06 + 0.06 * Math.max(0, Math.sin(alarm * 9)) });
  return s;
}

// A big key with a crown on its bow: the admin key. Origin = centre of the bow. size = bow radius.
export function adminKey(size = 60, { color = '#f2c14e', rot = 0 } = {}) {
  const k = size / 60;
  let s = '';
  s += rect(40 * k, -12 * k, 170 * k, 24 * k, { fill: color, r: 6 * k, sw: 6 * k });
  s += path(`M${160 * k},${12 * k} L${160 * k},${46 * k} L${182 * k},${46 * k} L${182 * k},${28 * k} L${196 * k},${28 * k} L${196 * k},${52 * k} L${212 * k},${52 * k} L${212 * k},${12 * k}`, { fill: color, sw: 6 * k });
  s += circle(0, 0, 60 * k, { fill: color, sw: 7 * k }) + circle(0, 0, 24 * k, { fill: tone(color, -0.35), sw: 5 * k });
  // crown on the bow
  s += path(`M${-26 * k},${-34 * k} L${-30 * k},${-62 * k} L${-14 * k},${-48 * k} L${0},${-70 * k} L${14 * k},${-48 * k} L${30 * k},${-62 * k} L${26 * k},${-34 * k} Z`, { fill: '#ffe27a', sw: 5 * k });
  s += path(`M${-34 * k},${-30 * k} C${-20 * k},${-10 * k} ${20 * k},${-10 * k} ${34 * k},${-30 * k}`, { stroke: 'rgba(255,255,255,0.6)', sw: 5 * k });
  return at({ r: rot }, s);
}

// ------------------------------------------------------------------ OpenAI's office and test lab
export const OA = { wall: '#e4ddcf', wallDark: '#cfc6b4', floor: '#a7977f', floorDark: '#8f7f68', desk: '#d8c7a6', deskFront: '#b8a586' };

// OpenAI office back wall with a window on the city, the OpenAI sign, plants. Full frame. floorY = wall/floor line.
export function openaiRoom({ t = 0, floorY = 1220, sign = { x: 540, y: 330 }, window: win = true, clock = null, night = 0 } = {}) {
  let s = rect(-300, -300, W + 600, floorY + 300, { fill: OA.wall, stroke: 'none' });
  // wood slat feature wall stripes
  for (let x = -200; x < W + 200; x += 46) s += line(x, 520, x, floorY - 30, { stroke: OA.wallDark, sw: 4, op: 0.6 });
  s += line(-300, 520, W + 300, 520, { stroke: OA.wallDark, sw: 8 });
  s += flat(`M-300,-300 H${W + 300} V200 Q${W / 2},330 -300,200 Z`, 'rgba(0,0,0,0.06)');
  if (win) {
    // a wide window with the San Francisco skyline (a bridge tower in the distance)
    const wx = 780, wy = 300, ww = 360, wh = 330, sky = night ? '#29305a' : '#bfe3f2';
    s += rect(wx - ww / 2 - 14, wy - wh / 2 - 14, ww + 28, wh + 28, { fill: '#fbf8f0', r: 8 });
    s += rect(wx - ww / 2, wy - wh / 2, ww, wh, { fill: sky, stroke: 'none' });
    s += path(`M${wx - 150},${wy + 165} L${wx - 150},${wy - 40} L${wx - 136},${wy - 40} L${wx - 136},${wy + 165} M${wx - 60},${wy + 165} L${wx - 60},${wy - 40} L${wx - 46},${wy - 40} L${wx - 46},${wy + 165}`, { fill: '#c8553a', stroke: '#a8432e', sw: 4 });
    s += path(`M${wx - 180},${wy + 40} Q${wx - 143},${wy - 30} ${wx - 105},${wy + 40} Q${wx - 53},${wy - 30} ${wx},${wy + 40}`, { stroke: '#c8553a', sw: 4 });
    s += path(`M${wx - ww / 2},${wy + 60} L${wx - 160},${wy + 60} L${wx - 150},${wy + 40} L${wx + 20},${wy + 40} L${wx + 20},${wy - 10} L${wx + 60},${wy - 10} L${wx + 60},${wy - 70} L${wx + 90},${wy - 100} L${wx + 120},${wy - 70} L${wx + 120},${wy + 20} L${wx + ww / 2},${wy + 20} L${wx + ww / 2},${wy + wh / 2} L${wx - ww / 2},${wy + wh / 2} Z`, { fill: night ? '#3a4270' : '#8f9bb5', stroke: 'none' });
    for (let i = 0; i < 8; i++) s += rect(wx + 30 + (i % 4) * 20, wy - 40 + Math.floor(i / 4) * 40, 10, 14, { fill: night ? '#ffe6a0' : 'rgba(255,255,255,0.5)', stroke: 'none' });
    s += rect(wx - ww / 2, wy - wh / 2, ww, wh, { sw: 7 }) + line(wx, wy - wh / 2, wx, wy + wh / 2, { sw: 6 });
  }
  if (sign) s += at({ x: sign.x, y: sign.y, s: sign.s || 1 }, openaiSign({ w: 400, h: 124 }));
  if (clock !== null) s += at({ x: 160, y: 330 }, simpleClock(clock));
  s += rect(-300, floorY, W + 600, H - floorY + 300, { fill: OA.floor, stroke: 'none' });
  for (let i = 1; i < 6; i++) s += line(-300, floorY + i * 70 + i * i * 8, W + 300, floorY + i * 70 + i * i * 8, { stroke: OA.floorDark, sw: 4, op: 0.5 });
  s += rect(-300, floorY - 28, W + 600, 28, { fill: 'rgba(0,0,0,0.14)', stroke: 'none' }) + line(-300, floorY, W + 300, floorY);
  return s;
}

// A plain round wall clock whose hands read `hours` (0..12, fractional). Origin = centre.
export function simpleClock(hours = 10.1, { r = 92, face = '#fbf8f0' } = {}) {
  const ma = (hours % 1) * Math.PI * 2, ha = (hours / 12) * Math.PI * 2;
  let s = circle(6, 8, r, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + circle(0, 0, r, { fill: '#3a3942', sw: 7 }) + circle(0, 0, r - 12, { fill: face, sw: 5 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += line(Math.sin(a) * (r - 24), -Math.cos(a) * (r - 24), Math.sin(a) * (r - 34), -Math.cos(a) * (r - 34), { sw: i % 3 ? 4 : 7 }); }
  s += line(0, 0, Math.sin(ha) * r * 0.45, -Math.cos(ha) * r * 0.45, { sw: 10 }) + line(0, 0, Math.sin(ma) * r * 0.68, -Math.cos(ma) * r * 0.68, { sw: 6 }) + circle(0, 0, 8, { fill: C.red, sw: 4 });
  return s;
}

// A small exam desk seen from the front, with a laptop and the exam paper on top. Draw it OVER a seated robot.
// Origin = centre of the top's front edge. paper: 0..1 how far the paper has slid on; done: answers ticked 0..1.
export function examDesk({ w = 260, laptop = true, paper = 1, done = 0, screen = '#1d2735', tick = 0 } = {}) {
  let s = '';
  // legs
  s += line(-w / 2 + 20, 20, -w / 2 + 24, 210, { sw: 9 }) + line(w / 2 - 20, 20, w / 2 - 24, 210, { sw: 9 });
  if (laptop) {
    s += path(`M-70,-24 L-60,-130 L60,-130 L70,-24 Z`, { fill: '#c9ced6', sw: 6 }) + path('M-56,-120 L-48,-36 L48,-36 L56,-120 Z', { fill: screen, sw: 4 });
    // a skull-and-lock glyph: the hacking task on screen (a padlock with a crack)
    s += at({ x: 0, y: -80 }, rect(-16, -6, 32, 26, { r: 4, fill: '#6ff0e6', stroke: 'none' }) + path('M-10,-6 L-10,-16 C-10,-30 10,-30 10,-16 L10,-6', { stroke: '#6ff0e6', sw: 5 }) + line(-2, 0, 4, 12, { stroke: screen, sw: 4 }));
  }
  if (paper > 0) {
    const px = lerp(-w * 0.9, -w * 0.26, paper);
    s += at({ x: px, y: -30, r: -8 }, rect(-46, -22, 92, 40, { fill: '#fffdf6', sw: 4 }) + line(-34, -8, 20, -8, { sw: 3, op: 0.5 }) + line(-34, 4, 26, 4, { sw: 3, op: 0.5 }) +
      (done > 0 ? path(`M10,-6 l8,8 l16,-16`, { stroke: '#2f9a4a', sw: 5, op: clamp(done * 2) }) : ''));
  }
  s += path(`M${-w / 2 - 10},-26 L${w / 2 + 10},-26 L${w / 2 + 22},0 L${-w / 2 - 22},0 Z`, { fill: OA.desk, sw: 6 });
  s += rect(-w / 2 - 22, 0, w + 44, 24, { fill: OA.deskFront, sw: 6 });
  return s;
}

// The big safeguard switch on a wall plate: a shield icon above, a lever that swings from ON (up, green) to OFF (down,
// red). Origin = centre of the plate. p 0..1 = the lever's travel.
export function safeguardSwitch(p = 0, { w = 300, h = 470 } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { r: 26, fill: 'rgba(0,0,0,0.22)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { r: 26, fill: '#e9e6de', sw: 8 });
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += circle(x * (w / 2 - 30), y * (h / 2 - 30), 9, { fill: '#bdb8ae', sw: 4 });
  // the shield (safety) icon: green while on, grey and cracked once off
  const on = p < 0.5, sh = on ? '#3fa35a' : '#9a978f';
  s += at({ y: -h / 2 + 100 }, path('M0,-62 C26,-50 46,-48 58,-48 C58,10 40,44 0,64 C-40,44 -58,10 -58,-48 C-46,-48 -26,-50 0,-62 Z', { fill: sh, sw: 7 }) +
    (on ? path('M-22,0 L-6,18 L26,-18', { stroke: '#ffffff', sw: 10 }) : path('M-6,-50 L8,-16 L-10,4 L10,40', { stroke: INK, sw: 6 })));
  // slot and lever
  s += rect(-26, -40, 52, 200, { r: 26, fill: '#3a3942', sw: 6 });
  const a = lerp(-38, 38, clamp(p));       // angle of the lever: up (ON) to down (OFF)
  const ly = 60, L = 150, ex = Math.sin(a * Math.PI / 180) * 0, ey = -Math.cos(a * Math.PI / 180) * L;
  const knobY = ly + lerp(-120, 80, clamp(p));
  s += line(0, ly, 0, knobY, { sw: 22 }) + line(0, ly, 0, knobY, { sw: 12, stroke: '#8d8a86' });
  s += circle(0, knobY, 40, { fill: on ? '#3fa35a' : C.red, sw: 7 }) + path(`M-16,${knobY - 18} C-8,${knobY - 26} 6,${knobY - 28} 14,${knobY - 24}`, { stroke: 'rgba(255,255,255,0.6)', sw: 6 });
  // ON / OFF marks (the switch's own printing)
  s += text('ON', -w / 2 + 50, -24, { size: 46, font: 'Fredoka', weight: 700, fill: on ? '#2f8a4a' : '#bdb8ae' });
  s += text('OFF', -w / 2 + 52, 176, { size: 46, font: 'Fredoka', weight: 700, fill: on ? '#bdb8ae' : C.red });
  return s;
}

// A glass sandbox: a big glass tank with sand inside, a toy bucket and spade. Origin = bottom centre. crack 0..1 opens a
// hole in the right wall (a jagged hole with glass bits), hole at (hx, hy) local.
export function sandbox({ w = 420, h = 380, crack = 0, hx = null, hy = -200, seed = 1, toys = true } = {}) {
  const X = w / 2;
  let s = rect(-X + 14, -h + 14, w, h, { r: 10, fill: 'rgba(0,0,0,0.18)', stroke: 'none' });
  // back glass and the sand
  s += rect(-X, -h, w, h, { r: 10, fill: 'rgba(190,225,240,0.35)', stroke: 'none' });
  s += path(`M${-X},-70 C${-X + 80},-96 ${-60},-60 0,-82 C${60},-104 ${X - 80},-70 ${X},-88 L${X},0 L${-X},0 Z`, { fill: '#f0d494', sw: 6 });
  for (let i = 0; i < 14; i++) s += circle(-X + 30 + rnd(seed * 9 + i) * (w - 60), -30 - rnd(seed * 3 + i) * 40, 3, { fill: '#c9a45a', stroke: 'none' });
  if (toys) {
    s += at({ x: -X + 80, y: -40 }, path('M-30,-56 L30,-56 L22,0 L-22,0 Z', { fill: '#e8553a', sw: 5 }) + path('M-26,-56 C-26,-96 26,-96 26,-56', { sw: 5 }));
    s += at({ x: X - 70, y: -50, r: 28 }, line(0, -90, 0, 0, { sw: 8, stroke: '#3a9be0' }) + path('M-20,0 L20,0 L14,34 L-14,34 Z', { fill: '#3a9be0', sw: 5 }));
  }
  return s;
}
// The front glass of the sandbox and its frame (drawn OVER whoever is inside). Same origin and size as sandbox().
export function sandboxFront({ w = 420, h = 380, crack = 0, hx = null, hy = -220, lock = 1 } = {}) {
  const X = w / 2;
  let s = rect(-X, -h, w, h, { r: 10, fill: 'rgba(200,235,250,0.18)', sw: 8 });
  s += path(`M${-X + 30},${-h + 40} L${-X + 90},${-h + 40} M${-X + 30},${-h + 70} L${-X + 60},${-h + 70}`, { stroke: 'rgba(255,255,255,0.8)', sw: 8 });
  // a lid with a padlock
  s += rect(-X - 14, -h - 26, w + 28, 30, { r: 8, fill: '#8d96a3', sw: 6 });
  if (lock > 0) s += at({ x: 0, y: -h - 8, s: lock }, path('M-18,0 L-18,-20 C-18,-44 18,-44 18,-20 L18,0', { sw: 7 }) + rect(-28, -4, 56, 44, { r: 8, fill: '#f2c14e', sw: 6 }) + circle(0, 16, 6, { fill: INK, stroke: 'none' }));
  if (crack > 0) {
    const x = hx ?? X, r = 70 * clamp(crack);
    // jagged hole through the glass wall at the right
    let d = '';
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, rr = r * (0.75 + rnd(i * 7) * 0.45); d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr * 0.5) + ',' + (hy + Math.sin(a) * rr) + ' '; }
    s += path(d + 'Z', { fill: '#1d2735', sw: 5 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; s += line(x + Math.cos(a) * r * 0.5, hy + Math.sin(a) * r, x + Math.cos(a) * r * 0.9, hy + Math.sin(a) * r * 1.6, { stroke: 'rgba(255,255,255,0.9)', sw: 4 }); }
  }
  return s;
}

// A folded paper note. Origin = centre. r = rotation.
export function note({ w = 90, h = 64, r = 0, color = '#fff4a8' } = {}) {
  return at({ r }, rect(-w / 2, -h / 2, w, h, { r: 4, fill: color, sw: 5 }) + path(`M${-w / 2},${-h / 2} L0,4 L${w / 2},${-h / 2}`, { sw: 4 }) + line(-w / 2 + 14, h / 2 - 14, w / 2 - 24, h / 2 - 14, { sw: 3, op: 0.4 }));
}

// The answer key: a tall sheet with rows of ticks, a gold star on top. Origin = centre. p 0..1 ticks appear.
export function answerKey({ w = 360, h = 470, p = 1, glow = 0 } = {}) {
  let s = '';
  if (glow > 0) s += rays(0, 0, w * 0.5, w * 1.15, 18, '#fff2b0', glow * 0.6, 0.55 * glow);
  s += rect(-w / 2 + 12, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 6, sw: 7 });
  const rows = 7, n = Math.floor(p * rows + 0.001);
  for (let i = 0; i < rows; i++) {
    const y = -h / 2 + 70 + i * ((h - 100) / rows);
    s += line(-w / 2 + 40, y, w / 2 - 110, y, { sw: 5, op: 0.4 });
    if (i < n) s += path(`M${w / 2 - 90},${y - 4} l16,16 l30,-32`, { stroke: '#2f9a4a', sw: 9 });
  }
  return s;
}

// The grader: a big scoring machine with one searching eye, a submission slot and a stamp arm. Origin = bottom centre.
// look -1..1 (pupil), beam 0..1 a searchlight from the eye toward (bx, by) local, stamp 0..1 the arm swings down.
export function grader({ w = 420, h = 760, t = 0, look = 0, beam = 0, bx = -300, by = 200, angry = 0 } = {}) {
  let s = ellipse(0, 0, w * 0.6, 26, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  if (beam > 0) s += path(`M0,${-h + 210} L${bx - 160},${by} L${bx + 160},${by} Z`, { fill: 'rgba(255,90,70,0.20)', stroke: 'none', op: beam });
  s += rect(-w / 2, -h, w, h - 20, { r: 40, fill: '#4b5568' });
  s += flat(`M${w / 2 - 60},${-h + 20} C${w / 2 - 10},${-h + 40} ${w / 2 - 6},-80 ${w / 2 - 40},-30 L${w / 2 - 70},-30 C${w / 2 - 40},-200 ${w / 2 - 40},${-h + 200} ${w / 2 - 60},${-h + 20} Z`, 'rgba(0,0,0,0.18)');
  // feet
  s += rect(-w / 2 + 20, -30, 90, 30, { r: 10, fill: '#2a2f3a', sw: 6 }) + rect(w / 2 - 110, -30, 90, 30, { r: 10, fill: '#2a2f3a', sw: 6 });
  // the eye: a camera lens
  const ey = -h + 210;
  s += circle(0, ey, 120, { fill: '#2a2f3a', sw: 8 }) + circle(0, ey, 92, { fill: '#f4f0e6', sw: 6 });
  const px = clamp(look, -1, 1) * 40;
  s += circle(px, ey + 6, 46, { fill: angry ? '#ff4a3a' : '#e8553a', sw: 6 }) + circle(px, ey + 6, 20, { fill: INK, stroke: 'none' }) + circle(px - 16, ey - 10, 9, { fill: '#ffffff', stroke: 'none' });
  // an angry lid when it suspects
  if (angry > 0) s += path(`M-110,${ey - 100 + 60 * angry} L110,${ey - 60 - 40 * angry} L110,${ey - 130} L-110,${ey - 130} Z`, { fill: '#4b5568', sw: 7 });
  // the submission slot and a meter of dials
  s += rect(-120, -h + 380, 240, 30, { r: 10, fill: INK, stroke: 'none' });
  s += rect(-150, -h + 450, 300, 170, { r: 18, fill: '#e9e6de', sw: 6 });
  for (let i = 0; i < 3; i++) {
    const cx = -90 + i * 90, cy = -h + 540, a = -1 + Math.sin(t * (1.5 + i) + i) * 0.6 + angry * 1.2;
    s += circle(cx, cy, 34, { fill: '#fbf8f0', sw: 5 }) + line(cx, cy, cx + Math.sin(a) * 26, cy - Math.cos(a) * 26, { sw: 5, stroke: C.red });
  }
  // antenna lights on top
  s += line(-120, -h, -120, -h - 60, { sw: 7 }) + circle(-120, -h - 70, 16, { fill: Math.sin(t * 6) > 0 ? '#ff4a3a' : '#7a2a22', sw: 5 });
  s += line(120, -h, 120, -h - 60, { sw: 7 }) + circle(120, -h - 70, 16, { fill: Math.sin(t * 6 + 2) > 0 ? '#ff4a3a' : '#7a2a22', sw: 5 });
  return s;
}

// ------------------------------------------------------------------ outdoors: the two buildings
// A modern office building facade. Origin = bottom centre. o: { w, h, color, logo: svg drawn at the sign spot, lit }
export function building({ w = 440, h = 900, color = '#e9e4d8', glass = '#9fc4d8', t = 0, seed = 1, logo = '', door = 0, doorGlow = 0, night = 1 } = {}) {
  let s = rect(-w / 2 + 16, -h + 16, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h, w, h, { fill: color });
  const cols = 4, rows = 7, gw = (w - 80) / cols, gh = (h - 330) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const lit = rnd(seed * 17 + r * 5 + c) > 0.35;
    s += rect(-w / 2 + 40 + c * gw + 6, -h + 200 + r * gh + 6, gw - 12, gh - 14, { fill: night && lit ? '#ffe6a0' : glass, sw: 4 });
  }
  // door at the bottom centre
  s += rect(-70, -150, 140, 150, { fill: doorGlow ? '#ffe9a8' : '#3a3942', sw: 6 });
  if (door > 0) s += rect(-70, -150, 140 * (1 - door), 150, { fill: '#6a7486', sw: 6 });
  s += line(0, -150, 0, 0, { sw: 5, op: door ? 0 : 1 });
  if (logo) s += at({ x: 0, y: -h + 105 }, logo);
  return s;
}

// A night street scene behind two buildings, full frame. groundY = street line.
export function nightCity({ t = 0, groundY = 1260 } = {}) {
  let s = rect(-300, -300, W + 600, groundY + 300, { fill: '#2a3158', stroke: 'none' });
  for (let i = 0; i < 40; i++) { const x = rnd(i * 3.1) * W, y = rnd(i * 7.7) * 600 + 40; s += circle(x, y, 2 + rnd(i) * 3, { fill: '#fff6d0', stroke: 'none', op: 0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i)) }); }
  s += at({ x: 900, y: 230 }, circle(0, 0, 70, { fill: '#fff3c4', sw: 6 }) + circle(26, -14, 12, { fill: 'rgba(0,0,0,0.08)', stroke: 'none' }));
  // far skyline
  let d = `M-300,${groundY - 380}`;
  for (let i = 0; i < 16; i++) { const x = -300 + i * 110, hh = 260 + rnd(i * 13) * 260; d += ` L${x},${groundY - hh} L${x + 100},${groundY - hh}`; }
  d += ` L${W + 300},${groundY} L-300,${groundY} Z`;
  s += path(d, { fill: '#3a4270', stroke: 'none' });
  s += rect(-300, groundY, W + 600, H - groundY + 300, { fill: '#4a4f63', stroke: 'none' }) + line(-300, groundY, W + 300, groundY);
  s += rect(-300, groundY + 120, W + 600, 14, { fill: '#e9d27a', stroke: 'none', op: 0.0 });
  return s;
}

// ------------------------------------------------------------------ the FBI call, the wanted poster, the podium
// A wanted poster pinned to a cork board. Origin = centre. reveal 0..1 turns the "?" silhouette into the robot.
// face: svg of the culprit to show (drawn at the photo's centre, scaled by the caller).
export function wantedPoster({ w = 400, h = 520, reveal = 0, face = '', t = 0 } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { fill: '#f3e6c4', sw: 7 });
  s += text('WANTED', 0, -h / 2 + 86, { size: 78, font: 'marker', fill: '#7a2a22' });
  // the photo box
  const pw = w - 80, ph = h - 170, py = -h / 2 + 120;
  s += rect(-pw / 2, py, pw, ph, { fill: '#d6c9a6', sw: 6 });
  const [cd, cid] = [`<clipPath id="wp${Math.round(w)}"><rect x="${-pw / 2}" y="${py}" width="${pw}" height="${ph}"/></clipPath>`, `wp${Math.round(w)}`];
  s += `<defs>${cd}</defs>`;
  let inner = '';
  if (reveal < 1) {
    // a dark silhouette with a big question mark
    inner += at({ op: 1 - reveal }, path(`M${-90},${py + ph} C${-90},${py + ph - 120} ${-60},${py + ph - 140} 0,${py + ph - 140} C60,${py + ph - 140} 90,${py + ph - 120} 90,${py + ph} Z`, { fill: '#3a3942', stroke: 'none' }) +
      circle(0, py + ph - 200, 66, { fill: '#3a3942', stroke: 'none' }) + text('?', 0, py + ph - 168, { size: 110, font: 'marker', fill: '#f3e6c4' }));
  }
  if (reveal > 0) inner += at({ op: reveal }, face);
  s += at({ clip: cid }, inner);
  // pins
  s += circle(-w / 2 + 26, -h / 2 + 24, 12, { fill: C.red, sw: 4 }) + circle(w / 2 - 26, -h / 2 + 24, 12, { fill: C.red, sw: 4 });
  return s;
}

// A press podium with the OpenAI badge on the front and two microphones. Origin = bottom centre.
export function podium({ w = 360, h = 420 } = {}) {
  let s = path(`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 30},0 L${-w / 2 + 30},0 Z`, { fill: '#2e3442' });
  s += rect(-w / 2 - 20, -h - 26, w + 40, 30, { r: 8, fill: '#3e4658', sw: 7 });
  s += flat(`M${w / 2 - 70},${-h + 10} L${w / 2 - 8},${-h + 10} L${w / 2 - 36},-10 L${w / 2 - 90},-10 Z`, 'rgba(255,255,255,0.06)');
  s += at({ x: 0, y: -h * 0.55 }, openaiBadge(70));
  for (const sx of [-1, 1]) s += path(`M${sx * 40},${-h - 20} C${sx * 40},${-h - 80} ${sx * 50},${-h - 110} ${sx * 70},${-h - 140}`, { sw: 7 }) + at({ x: sx * 76, y: -h - 150, r: sx * 30 }, rect(-14, -26, 28, 44, { r: 12, fill: '#3a3942', sw: 5 }));
  return s;
}

// A press camera on a tripod, seen from behind/side. Origin = floor. flash 0..1.
export function pressCamera({ flash = 0 } = {}) {
  let s = line(0, -300, -70, 0, { sw: 8 }) + line(0, -300, 70, 0, { sw: 8 }) + line(0, -300, 0, 0, { sw: 8 });
  s += rect(-80, -390, 160, 100, { r: 14, fill: '#3a3942', sw: 7 }) + rect(70, -370, 60, 60, { r: 8, fill: '#2a2932', sw: 6 }) + circle(-40, -400, 18, { fill: '#5b5a60', sw: 5 });
  if (flash > 0) s += at({ x: 150, y: -340, s: flash }, rays(0, 0, 10, 120, 12, '#fff6c8', 0, 0.9) + circle(0, 0, 40, { fill: '#ffffff', stroke: 'none' }));
  return s;
}

// A big round pause button on a console. Origin = centre of the button. press 0..1.
export function pauseButton({ r = 170, press = 0, glow = 0 } = {}) {
  let s = '';
  if (glow > 0) s += circle(0, 0, r + 50, { fill: '#ffd76a', stroke: 'none', op: 0.35 * glow });
  s += ellipse(0, 40, r + 40, r * 0.55 + 30, { fill: '#3a3942', sw: 8 });
  const dy = press * 26;
  s += ellipse(0, 26, r, r * 0.5, { fill: '#a8322b', sw: 8 });
  s += rect(-r, -30 + dy, r * 2, 56 - dy, { fill: '#a8322b', stroke: 'none' }) + line(-r, -30 + dy, -r, 26, { sw: 8 }) + line(r, -30 + dy, r, 26, { sw: 8 });
  s += ellipse(0, -30 + dy, r, r * 0.5, { fill: '#e8553a', sw: 8 });
  s += at({ y: -30 + dy, sy: 0.5 }, rect(-56, -42, 36, 84, { r: 8, fill: '#ffffff', sw: 8 }) + rect(20, -42, 36, 84, { r: 8, fill: '#ffffff', sw: 8 }));
  return s;
}

// A training treadmill for a robot (the RL "gym"). Origin = floor centre. t moves the belt; speed 0..1.
export function treadmill({ w = 340, t = 0, speed = 1 } = {}) {
  let s = rect(-w / 2, -60, w, 50, { r: 25, fill: '#3a3942', sw: 7 });
  const off = (t * 220 * speed) % 40;
  for (let x = -w / 2 + 20 - off; x < w / 2 - 10; x += 40) if (x > -w / 2 + 10) s += line(x, -54, x, -16, { stroke: '#5b5a60', sw: 5 });
  s += circle(-w / 2 + 25, -35, 18, { fill: '#8d8a86', sw: 5 }) + circle(w / 2 - 25, -35, 18, { fill: '#8d8a86', sw: 5 });
  // handrail and display
  s += line(w / 2 - 40, -60, w / 2 - 10, -300, { sw: 9 }) + rect(w / 2 - 80, -340, 110, 70, { r: 10, fill: '#2a2f3a', sw: 6 });
  s += rect(w / 2 - 66, -326, 82, 42, { r: 6, fill: speed > 0.1 ? '#6ff0e6' : '#3a4250', stroke: 'none' });
  return s;
}

// A lawsuit: a thick stapled document with a red seal ribbon. Origin = centre. hit 0..1 the slap's squash.
export function lawsuit({ w = 420, h = 540, seal = true } = {}) {
  let s = rect(-w / 2 + 18, -h / 2 + 20, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 6 });
  s += rect(-w / 2 + 10, -h / 2 + 10, w, h, { fill: '#ece6d6', sw: 6, r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 7, r: 6 });
  s += line(-w / 2 + 40, -h / 2 + 30, -w / 2 + 70, -h / 2 + 30, { sw: 8, stroke: '#8d8a86' });
  for (let i = 0; i < 9; i++) s += line(-w / 2 + 50, -h / 2 + 150 + i * 36, w / 2 - 50 - (i % 3) * 40, -h / 2 + 150 + i * 36, { sw: 5, op: 0.35 });
  s += line(-w / 2 + 70, -h / 2 + 90, w / 2 - 70, -h / 2 + 90, { sw: 9, op: 0.7 });
  if (seal) s += at({ x: w / 2 - 80, y: h / 2 - 80 }, path('M-14,10 L-30,70 L-6,56 L4,80 L14,14', { fill: C.red, sw: 4 }) + circle(0, 0, 46, { fill: '#c8352b', sw: 6 }) + circle(0, 0, 30, { stroke: '#f0c0b0', sw: 4 }));
  return s;
}
