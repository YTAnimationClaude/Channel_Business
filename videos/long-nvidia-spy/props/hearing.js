// Props for the "hearing" chapter (Senate hearing and what Washington did next). One function per prop; origin
// stated per prop. Drawn fresh for this video; all lettering is hand-lettered in the house fonts, no seals, no logos.
import { C, INK, at, rect, circle, ellipse, line, path, poly, text, textBlock, flat, rnd, wob, clamp, lerp, clipPathD, clipRect } from '../../../engine/core.js';
import { person, ARM_W, tone, handPos } from '../../../engine/character.js';

// The rig draws the front of the clothes even in view:'back' (tie, zip, lapels). personBack() draws a plain back
// of the garment over them (passed in as holdL so it sits under the arms and head, the trick props/trump.js uses).
const BODY = 'M-76,-264 C-80,-298 -56,-307 -30,-307 L30,-307 C56,-307 80,-298 76,-264 L86,-130 C90,-94 68,-84 44,-84 L-44,-84 C-68,-84 -90,-94 -86,-130 Z';
export function personBack(cfg, pose = {}) {
  const col = (cfg.outfit || {}).color || C.blue, aL = handPos(-1, pose.armL), dk = tone(col, -0.25);
  const back = path(BODY, { fill: col }) + flat('M36,-306 C56,-220 56,-150 40,-88 L80,-96 L86,-130 L76,-264 C78,-290 60,-304 36,-306 Z', 'rgba(0,0,0,0.13)') +
    path('M-42,-306 Q0,-292 42,-306 Q0,-280 -42,-306 Z', { fill: dk, sw: 4 }) + line(0, -284, 0, -96, { stroke: dk, sw: 4, op: 0.6 }) +
    path('M-60,-150 q60,10 120,0', { stroke: dk, sw: 4, op: 0.5 });
  return person(cfg, { ...pose, view: 'back', holdL: at({ x: -aL[0], y: -aL[1] }, back) + (pose.holdL || '') });
}

export const WOOD = { wall: '#8a5a3a', inset: '#99673f', dark: '#5e3a22', lite: '#a87a52', dais: '#7a4a2c', daisTop: '#93603b' };
export const CARPET = '#40597d';

// Wood-panelled wall: tall raised panels above a low wainscot, a cornice on top. Origin = top-left; spans w x h.
export function woodWall(w = 1920, h = 700, { base = WOOD.wall, inset = WOOD.inset, pw = 240, cornice = true } = {}) {
  let s = rect(-20, 0, w + 40, h, { fill: base, stroke: 'none' });
  const n = Math.ceil(w / pw) + 1, top = cornice ? 70 : 30, mid = h * 0.7;
  for (let i = -1; i < n; i++) {
    const x = i * pw + 28;
    s += rect(x, top, pw - 56, mid - top - 26, { fill: inset, sw: 4, stroke: WOOD.dark, op: 1 }) +
      line(x + 10, top + 12, x + pw - 66, top + 12, { stroke: 'rgba(255,255,255,0.18)', sw: 5 }) +
      rect(x, mid, pw - 56, h - mid - 24, { fill: inset, sw: 4, stroke: WOOD.dark });
    s += line(i * pw, 0, i * pw, h, { stroke: 'rgba(0,0,0,0.18)', sw: 6 });
  }
  s += rect(-20, mid - 16, w + 40, 12, { fill: WOOD.dark, stroke: 'none' });
  if (cornice) s += rect(-20, 0, w + 40, 46, { fill: WOOD.dark, stroke: 'none' }) + rect(-20, 46, w + 40, 12, { fill: WOOD.lite, stroke: 'none' });
  return s;
}

// Indoor US flag on a pole with a gold finial; the cloth waves gently. Origin = bottom of the pole. side -1 flies left.
export function usFlag({ pole = 560, w = 230, h = 150, t = 0, side = 1, seed = 0 } = {}) {
  const top = -pole + 34, a = wob(t, 0.8, seed) * 10 - 14, b = wob(t, 0.8, seed + 2) * 12;
  const off = (s) => 2 * s * (1 - s) * a + s * s * b;
  const band = (y0, y1, s0 = 0, s1 = 1, fill) => {
    const pts = []; for (let i = 0; i <= 8; i++) { const s = lerp(s0, s1, i / 8); pts.push([w * s, y0 + off(s)]); }
    for (let i = 8; i >= 0; i--) { const s = lerp(s0, s1, i / 8); pts.push([w * s, y1 + off(s)]); }
    return poly(pts, { fill, stroke: 'none' });
  };
  let cloth = band(top, top + h, 0, 1, '#fbf8f0');
  const sh = h / 13;
  for (let i = 0; i < 13; i += 2) cloth += band(top + i * sh, top + (i + 1) * sh, 0, 1, C.red);
  cloth += band(top, top + sh * 7, 0, 0.42, '#2c4a78');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const s = 0.05 + c * 0.075 + (r % 2) * 0.035; cloth += circle(w * s, top + 12 + r * 21 + off(s), 3.6, { fill: '#fbf8f0', stroke: 'none' }); }
  const outline = []; for (let i = 0; i <= 8; i++) outline.push([w * i / 8, top + off(i / 8)]); for (let i = 8; i >= 0; i--) outline.push([w * i / 8, top + h + off(i / 8)]);
  cloth += poly(outline, { sw: 5 }) + band(top + h * 0.55, top + h, 0.55, 1, 'rgba(0,0,0,0.1)');
  return at({ sx: side }, rect(-6, -pole, 12, pole, { fill: '#d9b25a', sw: 4 }) + circle(0, -pole - 14, 16, { fill: '#e8c25a', sw: 5 }) + cloth + ellipse(0, 0, 40, 10, { fill: '#3a3942', sw: 4 }));
}

// Singapore-style flag (red over white, white crescent and five small stars), simplified. Origin = bottom of the pole.
export function sgFlag({ pole = 560, w = 230, h = 150, t = 0, side = 1, seed = 1 } = {}) {
  const top = -pole + 34, a = wob(t, 0.8, seed) * 10 - 14, b = wob(t, 0.8, seed + 2) * 12;
  const off = (s) => 2 * s * (1 - s) * a + s * s * b;
  const band = (y0, y1, fill, o = {}) => { const pts = []; for (let i = 0; i <= 8; i++) pts.push([w * i / 8, y0 + off(i / 8)]); for (let i = 8; i >= 0; i--) pts.push([w * i / 8, y1 + off(i / 8)]); return poly(pts, { fill, stroke: 'none', ...o }); };
  const cy = top + h * 0.25 + off(0.2);
  let cloth = band(top, top + h, '#fbf8f0') + band(top, top + h / 2, C.red) + circle(w * 0.2, cy, 24, { fill: '#fbf8f0', stroke: 'none' }) + circle(w * 0.25, cy - 2, 22, { fill: C.red, stroke: 'none' });
  for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * 2 * Math.PI / 5; cloth += circle(w * 0.33 + Math.cos(an) * 14, cy + Math.sin(an) * 14, 4, { fill: '#fbf8f0', stroke: 'none' }); }
  cloth += band(top, top + h, 'none', { stroke: INK, sw: 5 });
  return at({ sx: side }, rect(-6, -pole, 12, pole, { fill: '#c9c6c0', sw: 4 }) + circle(0, -pole - 14, 16, { fill: '#e3ded2', sw: 5 }) + cloth + ellipse(0, 0, 40, 10, { fill: '#3a3942', sw: 4 }));
}

// Long raised senate dais seen from the front. Origin = centre of the top's front edge. Draw it OVER the seated senators.
export function dais(w = 1500, h = 170, { top = WOOD.daisTop, front = WOOD.dais } = {}) {
  let s = path(`M${-w / 2 - 20},-40 L${w / 2 + 20},-40 L${w / 2 + 40},0 L${-w / 2 - 40},0 Z`, { fill: top }) +
    rect(-w / 2 - 44, 0, w + 88, 26, { fill: WOOD.dark }) + rect(-w / 2 - 30, 26, w + 60, h, { fill: front });
  const n = Math.max(2, Math.round(w / 230)), pw = (w + 20) / n;
  for (let i = 0; i < n; i++) s += rect(-w / 2 - 10 + i * pw + 16, 46, pw - 32, h - 46, { fill: tone(front, 0.08), sw: 4, stroke: WOOD.dark }) + line(-w / 2 - 10 + i * pw + 28, 58, -w / 2 - 10 + i * pw + pw - 44, 58, { stroke: 'rgba(255,255,255,0.15)', sw: 4 });
  return s + flat(`M${-w / 2 - 30},${26 + h - 18} H${w / 2 + 30} V${26 + h} H${-w / 2 - 30} Z`, 'rgba(0,0,0,0.2)');
}

// Gooseneck table microphone. Origin = base centre. bend: lean of the neck (deg). on: red ring lit 0..1.
export function gooseMic({ len = 150, bend = -20, on = 1 } = {}) {
  const r = bend * Math.PI / 180, hx = Math.sin(r) * len, hy = -Math.cos(r) * len;
  return ellipse(0, -8, 46, 14, { fill: '#2a2932', sw: 5 }) + path(`M0,-14 Q${hx * 0.1},${hy * 0.6} ${hx},${hy}`, { sw: 8, stroke: '#3a3942' }) +
    at({ x: hx, y: hy, r: bend }, rect(-11, -46, 22, 50, { fill: '#2a2932', r: 10, sw: 5 }) + rect(-12, -4, 24, 8, { fill: on ? '#e0473b' : '#5b5a60', stroke: 'none', r: 3 }));
}

// Wedge nameplate seen from the front. Origin = bottom centre. Without a label it carries two pencil lines.
export function deskPlate({ w = 170, label = '', size = 30, face = '#e9e1cc' } = {}) {
  return path(`M${-w / 2},0 L${-w / 2 + 8},-44 L${w / 2 - 8},-44 L${w / 2},0 Z`, { fill: face, sw: 5 }) +
    (label ? text(label, 0, -12, { size, font: 'print' }) : line(-w / 2 + 26, -24, w / 2 - 26, -24, { sw: 5, stroke: C.grey3 }));
}

// Witness table covered with a cloth skirt. Origin = centre of the top's front edge. Draw it OVER a seated witness.
export function witnessTable(w = 760, h = 230, { cloth = '#3f6a5c', top = '#4c7b6b' } = {}) {
  let s = path(`M${-w / 2},-34 L${w / 2},-34 L${w / 2 + 26},0 L${-w / 2 - 26},0 Z`, { fill: top }) + rect(-w / 2 - 26, 0, w + 52, h, { fill: cloth });
  for (let i = 1; i < 7; i++) { const x = -w / 2 - 26 + (w + 52) * i / 7; s += path(`M${x},14 q${i % 2 ? 8 : -8},${h * 0.5} 0,${h - 10}`, { stroke: 'rgba(0,0,0,0.22)', sw: 5 }); }
  return s + line(-w / 2 - 26, 14, w / 2 + 26, 14, { stroke: 'rgba(255,255,255,0.2)', sw: 5 });
}

// Camera flash burst. Origin = centre. k 0..1 brightness.
export function flashBurst(k = 1, r = 90) {
  if (k <= 0.02) return '';
  let s = circle(0, 0, r * 1.6, { fill: '#fffbe6', stroke: 'none', op: 0.25 * k }) + circle(0, 0, r * 0.7, { fill: '#ffffff', stroke: 'none', op: 0.85 * k });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += line(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, Math.cos(a) * r * (i % 2 ? 1.1 : 1.6), Math.sin(a) * r * (i % 2 ? 1.1 : 1.6), { stroke: '#fffbe6', sw: 9, op: k }); }
  return s;
}
// Flash timing helper: a bright pop at each time in `times` (seconds), fading in 0.25 s.
export const flashAt = (t, times) => times.reduce((m, f) => Math.max(m, t >= f && t < f + 0.28 ? 1 - (t - f) / 0.28 : 0), 0);

// Press camera (SLR). Origin = body centre. back: the operator side (screen) faces us.
export function pressCamera({ w = 150, back = false, flash = 0 } = {}) {
  const h = w * 0.62;
  let s = rect(-w * 0.26, -h / 2 - 24, w * 0.34, 30, { fill: '#2a2932', sw: 5, r: 4 }) + rect(-w / 2, -h / 2, w, h, { fill: '#3a3942', r: 12, sw: 6 }) + rect(-w / 2, -h / 2 + 10, w, 14, { fill: '#2a2932', stroke: 'none' });
  if (back) s += rect(-w * 0.32, -h * 0.22, w * 0.5, h * 0.52, { fill: '#5b7a8a', sw: 4, r: 4 }) + circle(w * 0.32, 0, 9, { fill: '#5b5a60', sw: 3 });
  else s += circle(0, 4, h * 0.42, { fill: '#2a2932', sw: 6 }) + circle(0, 4, h * 0.27, { fill: '#4a6a8a', sw: 4 }) + circle(-6, -4, 6, { fill: '#cfe3ef', stroke: 'none' });
  s += rect(-w * 0.2, -h / 2 - 54, w * 0.26, 30, { fill: '#e3ded2', sw: 4, r: 3 });
  return s + at({ x: -w * 0.07, y: -h / 2 - 40 }, flashBurst(flash, w * 0.6));
}

// Crouching press photographer holding a camera to the face. Origin = floor centre. view 'front' (lens to us) or 'back'.
export function photographer(cfg, { t = 0, seed = 0, flash = 0, view = 'front', blinkP = {} } = {}) {
  const drop = 44, bob = Math.sin(t * 2 + seed) * 2;
  const shoe = '#3a3942';
  let legs = '';
  for (const k of [-1, 1]) legs += path(`M${k * 26},${-96 + drop} L${k * 84},${-80 + drop} L${k * 70},-18`, { sw: ARM_W }) + path(`M${k * 70 - k * 14},-20 L${k * 70 + k * 14},-20 C${k * 70 + k * 34},-20 ${k * 70 + k * 42},-10 ${k * 70 + k * 40},0 L${k * 70 - k * 14},0 Z`, { fill: shoe, sw: 6 });
  const cam = at({ x: 0, y: -360 + drop + bob }, pressCamera({ w: 150, back: view === 'back', flash }));
  const arms = view === 'back' ? { armL: [-74, -354], armR: [74, -354] } : { armL: [-70, -350], armR: [70, -350] };
  const body = at({ y: drop + bob }, (view === 'back' ? personBack : person)(cfg, { legs: false, view, shadow: false, ...arms, mood: 'neutral', blink: 0, ...blinkP }));
  return ellipse(0, 4, 110, 15, { fill: C.shadow, stroke: 'none' }) + legs + (view === 'back' ? cam + body : body + cam);
}

// Rows of public seating seen from the front with people sitting in them (back of the hearing room).
// Origin = centre of the front row's bench top. people: array of person configs; rows of `per` seats.
export function gallery({ w = 1700, rows = 2, per = 7, people = [], t = 0, look = 0, s = 0.52, seed = 0 } = {}) {
  let out = '';
  for (let r = rows - 1; r >= 0; r--) {
    const y = -r * 118, ww = w - r * 60, k = 1 - r * 0.08;
    out += rect(-ww / 2, y - 120 * k, ww, 64 * k, { fill: tone(WOOD.dais, -0.05 * r), sw: 5 });
    for (let i = 0; i < per; i++) {
      const cfg = people[(r * per + i) % Math.max(1, people.length)];
      if (!cfg || rnd(seed + r * 11 + i * 3.7) < 0.12) continue;
      const x = -ww / 2 + ww * (i + 0.5) / per + (rnd(seed + i + r) - 0.5) * 40;
      const sd = seed + r * 9 + i;
      out += at({ x, y: y + 40 * k, s: s * k }, person(cfg, { legs: false, shadow: false, face: (look + (rnd(sd) - 0.5) * 0.3), blink: 0, breath: Math.sin(t * 2 + sd), bob: Math.sin(t * 2 + sd) * 2, tilt: Math.sin(t * 0.8 + sd) * 2 }));
    }
    out += rect(-ww / 2 - 10, y - 20 * k, ww + 20, 30 * k, { fill: tone(WOOD.dais, 0.1 - 0.05 * r), sw: 5 });
  }
  return out;
}

// Back wall of the hearing room (seen from the witness table): panels, a doorway and a clock. Origin = top-left; w x h.
export function backWall(w = 1920, h = 620, { door = 1500, clock = 380, sec = 0 } = {}) {
  let s = woodWall(w, h, { pw: 260 });
  if (door) s += at({ x: door, y: h }, rect(-120, -440, 240, 440, { fill: WOOD.dark, sw: 7 }) + rect(-100, -420, 98, 420, { fill: '#6e4429', sw: 5 }) + rect(2, -420, 98, 420, { fill: '#6e4429', sw: 5 }) + circle(-18, -200, 8, { fill: '#d9b25a', sw: 3 }) + circle(18, -200, 8, { fill: '#d9b25a', sw: 3 }) + rect(-90, -500, 180, 46, { fill: '#2a2932', sw: 5, r: 6 }) + text('EXIT', 0, -466, { size: 32, font: 'print', fill: '#e0473b' }));
  if (clock) { const a = sec * 6 * Math.PI / 180; s += at({ x: clock, y: 150 }, circle(0, 0, 58, { fill: '#fbf8f0', sw: 7 }) + line(0, 0, 0, -36, { sw: 6 }) + line(0, 0, 26, 8, { sw: 6 }) + line(0, 0, Math.sin(a) * 44, -Math.cos(a) * 44, { sw: 3, stroke: C.red })); }
  return s;
}

// Sheet of a quarterly report with region rows. Origin = centre. strike/fix 0..1: the header changes from
// "BY BILLING LOCATION" to "BY CUSTOMER HQ"; ring 0..1 pencils a ring round the Singapore row; erase 0..1 rubs it out.
export function reportPage({ w = 860, h = 1060, strike = 0, fix = 0, ring = 0, erase = 0, rowOnly = false } = {}) {
  let s = rect(-w / 2 + 14, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.18)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', sw: 6 });
  s += text('NVIDIA', -w / 2 + 60, -h / 2 + 96, { size: 64, font: 'marker', anchor: 'start', fill: '#4f8a1f' });
  s += text('QUARTERLY REPORT', w / 2 - 60, -h / 2 + 90, { size: 40, font: 'print', anchor: 'end', fill: C.grey4 });
  s += line(-w / 2 + 50, -h / 2 + 130, w / 2 - 50, -h / 2 + 130, { sw: 5 });
  s += text('REVENUE', -w / 2 + 60, -h / 2 + 250, { size: 56, font: 'print', anchor: 'start' });
  const hx = -w / 2 + 290, hy = -h / 2 + 250;
  s += text('BY BILLING LOCATION', hx, hy, { size: 56, font: 'print', anchor: 'start', fill: INK });
  if (strike > 0) s += line(hx - 6, hy - 18, hx - 6 + 500 * strike, hy - 22, { sw: 8, stroke: C.red });
  if (fix > 0) { const str = 'by customer HQ', k = Math.ceil(str.length * fix); s += text(str.slice(0, k), hx + 30, hy - 60, { size: 58, font: 'hand', weight: 700, anchor: 'start', fill: C.red, rot: -3 }); }
  const rows = ['UNITED STATES', 'SINGAPORE', 'TAIWAN', 'CHINA', 'OTHER'];
  rows.forEach((r, i) => {
    const y = -h / 2 + 370 + i * 112, sg = r === 'SINGAPORE';
    let row = text(r, -w / 2 + 60, y, { size: 50, font: 'print', anchor: 'start' });
    row += sg ? text('$23.7B', w / 2 - 60, y, { size: 56, font: 'print', anchor: 'end' }) : path(`M${w / 2 - 230},${y - 14} q16,-12 32,0 t32,0 t32,0 t32,0 t32,0 t32,0`, { sw: 5, stroke: C.grey3 });
    row += path(`M${-w / 2 + 400},${y - 6} h${w - 680}`, { sw: 3, stroke: C.grey2, dash: '4 12' });
    if (sg && erase > 0) {
      const ex = -w / 2 + 40 + (w - 80) * erase;
      const [cd, cid] = clipRect(ex, y - 70, w, 110);
      s += cd + at({ clip: cid }, row);
      // smudge left behind by the eraser
      s += flat(`M${-w / 2 + 50},${y - 40} H${ex} V${y + 14} H${-w / 2 + 50} Z`, 'rgba(200,180,170,0.28)');
      for (let k = 0; k < 9; k++) { const cx = -w / 2 + 60 + rnd(k + 3) * (ex + w / 2 - 60); s += ellipse(cx, y + 30 + rnd(k) * 30, 8, 4, { fill: '#e7b6b6', stroke: 'none', op: 0.8 }); }
    } else s += row;
    if (sg && ring > 0) s += path(`M${-w / 2 + 40},${y - 22} C${-w / 2 + 60},${y - 80} ${w / 2 - 20},${y - 84} ${w / 2 - 30},${y - 20} C${w / 2 - 40},${y + 36} ${-w / 2 + 50},${y + 40} ${-w / 2 + 44},${y - 10}`, { sw: 7, stroke: '#e0473b', dash: `${2400 * ring} 3000` });
  });
  for (let i = 0; i < 4; i++) s += path(`M${-w / 2 + 60},${h / 2 - 210 + i * 40} h${w - 140 - (i % 2) * 120}`, { sw: 4, stroke: C.grey2 });
  return s;
}

// Pink rubber eraser. Origin = rubbing edge centre (bottom). Pencil: origin = the tip; it points down-left.
export function eraser() { return at({ r: -18 }, rect(-70, -120, 140, 120, { fill: '#f0a6a6', r: 14 }) + rect(-70, -120, 140, 44, { fill: '#4a7fc1', r: 0 }) + line(-60, -30, 60, -30, { stroke: 'rgba(255,255,255,0.4)', sw: 5 })); }
export function pencil() { return at({ r: 38 }, poly([[0, 0], [-16, -46], [16, -46]], { fill: '#f1d7a8', sw: 5 }) + poly([[0, 0], [-6, -16], [6, -16]], { fill: INK, stroke: 'none' }) + rect(-16, -330, 32, 284, { fill: '#f6c945', sw: 5 }) + rect(-16, -370, 32, 40, { fill: '#f0a6a6', sw: 5 }) + rect(-16, -342, 32, 14, { fill: '#c9c6c0', sw: 4 })); }

// Press-room lectern. Origin = floor centre. Front panel colour; no seal, plain wood moulding.
export function lectern({ w = 320, h = 440, color = '#6e4429', mics = 2 } = {}) {
  let s = ellipse(0, 6, w * 0.62, 18, { fill: C.shadow, stroke: 'none' });
  s += path(`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 30},0 L${-w / 2 + 30},0 Z`, { fill: color });
  s += rect(-w / 2 + 40, -h + 70, w - 80, h - 150, { fill: tone(color, 0.08), sw: 4, stroke: WOOD.dark });
  s += path(`M${-w / 2 - 20},${-h - 30} L${w / 2 + 20},${-h - 30} L${w / 2},${-h} L${-w / 2},${-h} Z`, { fill: tone(color, 0.15) });
  for (let i = 0; i < mics; i++) s += at({ x: (i - (mics - 1) / 2) * 60, y: -h - 26 }, gooseMic({ len: 110, bend: (i - (mics - 1) / 2) * 24 }));
  return s;
}

// Wall map of the Singapore Strait: the Malay peninsula, Singapore, Sumatra; crates fly along a curve that
// swings past Singapore into Malaysia. Origin = centre; w x h. k 0..1 = progress of the crates; inv 0..1 the invoice.
export function straitMap({ w = 1500, h = 860, t = 0, k = 0, inv = 0, labels = true } = {}) {
  const [cd, cid] = clipRect(-w / 2, -h / 2, w, h, 20);
  let m = rect(-w / 2, -h / 2, w, h, { fill: '#a9d3e6', stroke: 'none' });
  for (let i = 0; i < 6; i++) m += path(`M${-w / 2 + 80 + i * 240},${-h / 2 + 120 + (i % 3) * 230} q20,-12 40,0 t40,0`, { stroke: 'rgba(255,255,255,0.6)', sw: 5 });
  // peninsula from the top-left down to the strait
  m += path(`M${-w / 2 - 20},${-h / 2 - 20} L${-60},${-h / 2 - 20} C${40},${-260} ${30},${-120} ${120},${-10} C${170},${50} ${150},${80} ${90},${86} C${20},${92} ${-30},${40} ${-90},${-30} C${-170},${-110} ${-300},${-170} ${-w / 2 - 20},${-140} Z`, { fill: '#cfe0a6', sw: 6 });
  // Singapore: small island just south of the tip
  m += path(`M${60},${126} C${84},${110} ${140},${112} ${158},${126} C${170},${140} ${132},${154} ${96},${150} C${70},${148} ${46},${140} ${60},${126} Z`, { fill: '#f6c945', sw: 6 });
  // Sumatra (bottom-left) and islands
  m += path(`M${-w / 2 - 20},${120} C${-400},${150} ${-200},${200} ${-80},${300} C${-20},${360} ${-40},${h / 2 + 20} ${-60},${h / 2 + 20} L${-w / 2 - 20},${h / 2 + 20} Z`, { fill: '#cfe0a6', sw: 6 });
  m += ellipse(320, 290, 70, 34, { fill: '#cfe0a6', sw: 5 }) + ellipse(470, 220, 40, 22, { fill: '#cfe0a6', sw: 5 });
  if (labels) m += text('MALAYSIA', -250, -250, { size: 50, font: 'print', fill: '#5a6a3a', rot: -20 }) + text('SINGAPORE', 108, 212, { size: 46, font: 'print', fill: INK, outline: '#fbf8f0', ow: 10 });
  // the route the crates take: in from the sea (right), round the tip, up into Malaysia
  const P = (u) => { const a = [700, -60], b = [260, 260], c = [-40, 200], d = [-80, -230]; const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]; };
  let route = ''; for (let i = 0; i <= 40; i++) { const p = P(i / 40); route += (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }
  m += path(route, { sw: 6, stroke: '#3a3942', dash: '18 16', op: 0.55 * clamp(k * 4) });
  for (let j = 0; j < 4; j++) {
    const u = clamp(k * 1.5 - j * 0.17); if (u <= 0 || u >= 1) continue;
    const p = P(u), q = P(Math.min(1, u + 0.01));
    m += at({ x: p[0], y: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3 * 0.2 }, rect(-40, -30, 80, 60, { fill: '#c99a62', sw: 5 }) + rect(-14, -18, 28, 30, { fill: '#2a2932', sw: 3 }) + rect(-8, -10, 16, 14, { fill: '#76b82a', stroke: 'none' }));
  }
  // the paperwork goes straight to Singapore
  if (inv > 0) { const x = lerp(700, 120, inv), y = lerp(-300, 110, inv) - Math.sin(inv * Math.PI) * 120; m += at({ x, y, r: lerp(-30, 8, inv) }, rect(-34, -44, 68, 88, { fill: '#fffdf6', sw: 5 }) + line(-20, -22, 20, -22, { sw: 4, stroke: C.grey3 }) + line(-20, -2, 20, -2, { sw: 4, stroke: C.grey3 }) + line(-20, 18, 10, 18, { sw: 4, stroke: C.grey3 })); }
  return cd + at({ clip: cid }, m) + rect(-w / 2, -h / 2, w, h, { r: 20, sw: 10, stroke: '#3a3942' });
}

// Cork pinboard with a hand-lettered title card. Origin = centre.
export function corkboard({ w = 900, h = 620, title = 'ENTITY LIST' } = {}) {
  let s = rect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, { fill: WOOD.dark, r: 8 }) + rect(-w / 2, -h / 2, w, h, { fill: '#c9a26a', sw: 5 });
  for (let i = 0; i < 70; i++) s += circle(-w / 2 + 20 + rnd(i) * (w - 40), -h / 2 + 20 + rnd(i + 99) * (h - 40), 3 + rnd(i + 7) * 3, { fill: '#a9824e', stroke: 'none', op: 0.7 });
  if (title) s += at({ y: -h / 2 + 64 }, rect(-250, -50, 500, 96, { fill: '#fffdf6', sw: 5, r: 4 }) + text(title, 0, 20, { size: 64, font: 'marker', fill: C.redDark }) + circle(0, -40, 10, { fill: C.red, sw: 4 }));
  return s;
}
// Company index card for the pinboard. Origin = pin point at the top centre. name '' = unnamed (pencil lines).
export function companyCard({ w = 230, h = 150, name = '', color = '#fffdf6', pin = C.red, size = 40 } = {}) {
  let s = rect(-w / 2 + 6, 10, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-w / 2, 0, w, h, { fill: color, sw: 5 }) + line(-w / 2, 34, w / 2, 34, { stroke: '#e88fa0', sw: 3 });
  if (name) s += text(name, 0, h / 2 + 34, { size, font: 'marker' });
  else for (let i = 0; i < 3; i++) s += line(-w / 2 + 24, 64 + i * 30, w / 2 - 24 - (i % 2) * 50, 64 + i * 30, { stroke: C.grey3, sw: 4 });
  return s + circle(0, 12, 13, { fill: pin, sw: 4 }) + circle(-3, 8, 4, { fill: 'rgba(255,255,255,0.7)', stroke: 'none' });
}

// Farm-style gate between two posts, with a country sign above and a licence tag. Origin = bottom centre.
// open 0 (closed) .. 1 (swung open), stamp 0..1 = pop of the red LICENCE tag.
export function gate({ w = 170, h = 150, label = '', open = 0, stamp = 0, size = 38 } = {}) {
  let s = rect(-w / 2 - 18, -h - 40, 22, h + 40, { fill: '#8a5a3a', sw: 5 }) + rect(w / 2 - 4, -h - 40, 22, h + 40, { fill: '#8a5a3a', sw: 5 });
  const sx = 1 - open * 0.8;
  let leaf = rect(0, -h + 10, w - 8, 16, { fill: '#c9c6c0', sw: 4 }) + rect(0, -26, w - 8, 16, { fill: '#c9c6c0', sw: 4 });
  for (let i = 0; i < 5; i++) leaf += rect(6 + i * (w - 30) / 4, -h + 14, 10, h - 30, { fill: '#e3ded2', sw: 3 });
  leaf += line(4, -20, w - 12, -h + 18, { stroke: '#8d8a86', sw: 6 });
  s += at({ x: -w / 2 + 4, sx }, leaf);
  if (label) s += at({ y: -h - 76 }, rect(-w / 2 - 40, -34, w + 80, 62, { fill: '#fffdf6', sw: 5, r: 6 }) + text(label, 0, 14, { size, font: 'print' }));
  if (stamp > 0) s += at({ x: 0, y: -h / 2, s: stamp, r: -8 }, rect(-92, -32, 184, 64, { r: 10, fill: '#fbe7e3', stroke: C.red, sw: 7 }) + text('LICENCE', 0, 16, { size: 42, font: 'marker', fill: C.red }));
  return s;
}
// Fence posts and two rails along a polyline. pts in local coords; k 0..1 builds it from the first point.
export function fence(pts, { k = 1, gap = 70, color = '#8a5a3a' } = {}) {
  let total = 0; const segs = [];
  for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push([pts[i - 1], pts[i], L, total]); total += L; }
  const upto = total * k; let rails = '', posts = '';
  for (const [a, b, L, t0] of segs) {
    if (t0 > upto) break;
    const f = Math.min(1, (upto - t0) / L), ex = lerp(a[0], b[0], f), ey = lerp(a[1], b[1], f);
    rails += line(a[0], a[1] - 34, ex, ey - 34, { sw: 7, stroke: color }) + line(a[0], a[1] - 12, ex, ey - 12, { sw: 7, stroke: color });
    for (let d = 0; d <= L * f; d += gap) { const x = lerp(a[0], b[0], d / L), y = lerp(a[1], b[1], d / L); posts += rect(x - 6, y - 50, 12, 52, { fill: '#b07a4e', sw: 4 }); }
  }
  return rails + posts;
}

// Month wall calendar. Origin = centre. day = the circled day; cross 0..1 strikes it; late 0..1 pencils LATE.
export function monthCalendar({ w = 620, h = 640, month = 'DECEMBER', first = 2, days = 31, day = 4, note = 'FILING', cross = 0, late = 0, ring = 1 } = {}) {
  let s = rect(-w / 2 + 12, -h / 2 + 14, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6', r: 8 }) +
    rect(-w / 2, -h / 2, w, 110, { fill: C.red, r: 8 }) + text(month, 0, -h / 2 + 78, { size: 66, font: 'marker', fill: '#fbf8f0' }) +
    circle(-w / 4, -h / 2, 12, { fill: C.grey4, sw: 4 }) + circle(w / 4, -h / 2, 12, { fill: C.grey4, sw: 4 });
  const cw = (w - 40) / 7, ch = (h - 150) / 5, x0 = -w / 2 + 20, y0 = -h / 2 + 130;
  let target = null;
  for (let i = 0; i < days; i++) {
    const c = (i + first) % 7, r = Math.floor((i + first) / 7); if (r > 4) continue;
    const x = x0 + c * cw, y = y0 + r * ch;
    s += rect(x, y, cw, ch, { sw: 2, stroke: C.grey2 }) + text(String(i + 1), x + 12, y + 34, { size: 30, font: 'print', anchor: 'start', fill: C.grey4 });
    if (i + 1 === day) target = [x + cw / 2, y + ch / 2];
  }
  if (target) {
    const [tx, ty] = target;
    if (ring) s += ellipse(tx, ty + 4, cw * 0.62, ch * 0.5, { stroke: '#2c4a78', sw: 6 }) + text(note, tx, ty + 36, { size: 26, font: 'print', fill: '#2c4a78' });
    if (cross > 0) { const a = clamp(cross * 2), b = clamp(cross * 2 - 1); s += line(tx - cw * 0.5, ty - ch * 0.4, lerp(tx - cw * 0.5, tx + cw * 0.5, a), lerp(ty - ch * 0.4, ty + ch * 0.45, a), { stroke: C.red, sw: 10 }); if (b > 0) s += line(tx + cw * 0.5, ty - ch * 0.4, lerp(tx + cw * 0.5, tx - cw * 0.5, b), lerp(ty - ch * 0.4, ty + ch * 0.45, b), { stroke: C.red, sw: 10 }); }
    if (late > 0) { const str = 'LATE', k = Math.ceil(str.length * late); s += text(str.slice(0, k), tx - cw * 0.45, ty + ch * 1.05, { size: 88, font: 'hand', weight: 700, fill: '#5b5a60', rot: -10, anchor: 'start' }); }
  }
  return s;
}

// Open ledger seen from above. Origin = centre of the spine.
export function ledgerBook({ w = 1100, h = 700, title = 'INTERNAL CONTROLS' } = {}) {
  let s = rect(-w / 2 - 20, -h / 2 - 16, w + 40, h + 32, { fill: '#2f4a3a', r: 14 });
  s += path(`M0,${-h / 2} C${-w * 0.2},${-h / 2 - 20} ${-w * 0.4},${-h / 2 - 10} ${-w / 2},${-h / 2} L${-w / 2},${h / 2} C${-w * 0.4},${h / 2 - 10} ${-w * 0.2},${h / 2 - 20} 0,${h / 2} Z`, { fill: '#f7f1df' });
  s += path(`M0,${-h / 2} C${w * 0.2},${-h / 2 - 20} ${w * 0.4},${-h / 2 - 10} ${w / 2},${-h / 2} L${w / 2},${h / 2} C${w * 0.4},${h / 2 - 10} ${w * 0.2},${h / 2 - 20} 0,${h / 2} Z`, { fill: '#f7f1df' });
  s += flat(`M-40,${-h / 2} H0 V${h / 2} H-40 Z`, 'rgba(0,0,0,0.08)') + line(0, -h / 2, 0, h / 2, { sw: 5 });
  s += text(title, -w / 4, -h / 2 + 76, { size: 44, font: 'print' });
  for (const side of [-1, 1]) {
    for (let i = 0; i < 11; i++) { const y = -h / 2 + 130 + i * 48; s += line(side * 40, y, side * (w / 2 - 30), y, { stroke: '#9fc3d6', sw: 2.5 }); }
    for (const fx of [0.55, 0.78]) s += line(side * w / 2 * fx, -h / 2 + 110, side * w / 2 * fx, h / 2 - 30, { stroke: '#e88fa0', sw: 2.5 });
    for (let i = 0; i < 10; i++) { const y = -h / 2 + 150 + i * 48 + (side < 0 && i === 0 ? 12 : 0); if (side < 0 && i === 0) continue; const x = side < 0 ? -w / 2 + 50 : 60; s += path(`M${x},${y} q10,-10 20,0 t20,0 t20,0 t20,0 ${i % 3 ? 't20,0 t20,0' : ''}`, { sw: 4, stroke: '#3a3942', op: 0.7 }); s += path(`M${side * w / 2 * 0.62},${y} q8,-8 16,0 t16,0 t16,0`, { sw: 4, stroke: '#3a3942', op: 0.7 }); }
  }
  return s;
}
// Magnifying glass. Origin = lens centre; the handle runs down-right. crack 0..1 grows a crack across the glass.
export function magnifier({ r = 170, crack = 0 } = {}) {
  let s = at({ r: 40 }, rect(-22, r + 4, 44, 220, { fill: '#5a311d', r: 14 }) + rect(-26, r - 10, 52, 30, { fill: '#c9c6c0', sw: 5 }));
  s += circle(0, 0, r, { fill: 'rgba(200,230,245,0.28)', sw: 18, stroke: '#3a3942' }) + circle(0, 0, r, { sw: 4, stroke: INK, fill: 'none' }) + path(`M${-r * 0.55},${-r * 0.4} Q${-r * 0.4},${-r * 0.65} ${-r * 0.1},${-r * 0.7}`, { stroke: 'rgba(255,255,255,0.85)', sw: 10 });
  if (crack > 0) {
    const pts = [[-r * 0.9, -r * 0.3], [-r * 0.45, -r * 0.1], [-r * 0.2, r * 0.18], [r * 0.15, r * 0.05], [r * 0.45, r * 0.35], [r * 0.85, r * 0.4]];
    const n = Math.max(1, Math.round(crack * (pts.length - 1)));
    s += path('M' + pts.slice(0, n + 1).map(p => p.join(',')).join(' L'), { sw: 5, stroke: '#fbf8f0' }) + path('M' + pts.slice(0, n + 1).map(p => p.join(',')).join(' L'), { sw: 2.5, stroke: INK });
    if (crack > 0.6) s += path(`M${-r * 0.2},${r * 0.18} L${-r * 0.3},${r * 0.6} M${r * 0.15},${r * 0.05} L${r * 0.25},${-r * 0.5}`, { sw: 3, stroke: INK });
  }
  return s;
}

// Easel board with hand lettering (two lines). Origin = floor centre.
export function easelBoard({ w = 560, h = 380, l1 = 'NVIDIA:', l2 = 'NOT A TARGET', fill = '#fffdf6', color = INK, size = 72 } = {}) {
  return line(-w * 0.32, 0, -w * 0.2, -h - 200, { sw: 12, stroke: WOOD.dark }) + line(w * 0.32, 0, w * 0.2, -h - 200, { sw: 12, stroke: WOOD.dark }) + line(0, -80, 0, -h - 220, { sw: 10, stroke: WOOD.dark }) +
    rect(-w / 2 - 10, -h - 120, w + 20, 18, { fill: WOOD.lite, sw: 4 }) +
    rect(-w / 2, -h - 120 - h, w, h, { fill, sw: 7, r: 6 }) +
    text(l1, 0, -h - 120 - h * 0.6, { size, font: 'marker', fill: color }) + text(l2, 0, -h - 120 - h * 0.22, { size, font: 'marker', fill: color });
}

// Court filing on blue legal backing. Origin = centre. stamp 0..1 pops the ALLEGATIONS stamp.
export function indictment({ w = 640, h = 820, stamp = 0 } = {}) {
  let s = rect(-w / 2 + 16, -h / 2 + 18, w, h, { fill: 'rgba(0,0,0,0.2)', stroke: 'none' }) + rect(-w / 2 - 14, -h / 2 - 30, w + 28, h + 30, { fill: '#7fa0c8', r: 6 }) + rect(-w / 2, -h / 2, w, h, { fill: '#fffdf6' });
  s += path(`M${-40},${-h / 2 - 8} h80`, { sw: 8, stroke: '#a9a9b4' });
  s += text('UNITED STATES DISTRICT COURT', 0, -h / 2 + 70, { size: 30, font: 'print', fill: C.grey4 }) + line(-w / 2 + 50, -h / 2 + 96, w / 2 - 50, -h / 2 + 96, { sw: 4 });
  s += text('INDICTMENT', 0, -h / 2 + 196, { size: 84, font: 'marker' });
  for (let i = 0; i < 11; i++) s += line(-w / 2 + 60, -h / 2 + 290 + i * 42, w / 2 - 60 - (i % 3) * 60, -h / 2 + 290 + i * 42, { sw: 4, stroke: C.grey2 });
  if (stamp > 0) s += at({ y: 120, s: stamp, r: -12 }, rect(-270, -62, 540, 124, { r: 16, stroke: C.red, sw: 12, fill: 'rgba(255,240,236,0.85)' }) + text('ALLEGATIONS', 0, 26, { size: 74, font: 'marker', fill: C.red }));
  return s;
}

// Rack server box (1U-ish chassis stack). Origin = bottom centre.
export function serverBox({ w = 220, h = 120 } = {}) {
  let s = rect(-w / 2, -h, w, h, { fill: '#3a3942', r: 6, sw: 6 });
  for (let i = 0; i < 3; i++) s += rect(-w / 2 + 14, -h + 12 + i * (h - 24) / 3, w - 28, (h - 24) / 3 - 6, { fill: '#2a2932', sw: 3 }) + circle(w / 2 - 28, -h + 12 + i * (h - 24) / 3 + (h - 24) / 6 - 3, 5, { fill: '#76b82a', stroke: 'none' });
  return s;
}

// Exhibit diagram on an easel: servers, a dashed arrow and a destination label. Origin = floor centre. k 0..1 draws the arrow.
export function exhibitBoard({ w = 760, h = 420, k = 1, dest = 'CHINA' } = {}) {
  let s = line(-w * 0.3, 0, -w * 0.18, -h - 210, { sw: 12, stroke: WOOD.dark }) + line(w * 0.3, 0, w * 0.18, -h - 210, { sw: 12, stroke: WOOD.dark }) +
    rect(-w / 2 - 10, -170, w + 20, 18, { fill: WOOD.lite, sw: 4 }) + rect(-w / 2, -170 - h, w, h, { fill: '#fffdf6', sw: 7, r: 6 });
  const cy = -170 - h / 2;
  s += text('EXHIBIT', -w / 2 + 30, -170 - h + 50, { size: 34, font: 'print', anchor: 'start', fill: C.grey4 });
  s += at({ x: -w / 2 + 150, y: cy + 90 }, serverBox({ w: 170, h: 70 })) + at({ x: -w / 2 + 150, y: cy + 14 }, serverBox({ w: 170, h: 70 }));
  const x0 = -w / 2 + 260, x1 = w / 2 - 215;
  s += path(`M${x0},${cy + 10} Q${(x0 + x1) / 2},${cy - 90} ${lerp(x0, x1, k)},${cy + 10 - Math.sin(k * Math.PI) * 0}`, { sw: 8, stroke: C.red, dash: '22 16' });
  if (k > 0.95) s += poly([[x1 + 10, cy + 10], [x1 - 26, cy - 14], [x1 - 22, cy + 30]], { fill: C.red, sw: 4 });
  s += text(dest, w / 2 - 105, cy + 90, { size: 52, font: 'marker', fill: INK, op: clamp(k * 3 - 2) });
  return s;
}

// Index card propped up on a little stand. Origin = bottom centre.
export function signCard({ w = 760, h = 360, l1 = 'MEGASPEED:', l2 = 'NOT CHARGED', size = 84, color = INK } = {}) {
  return rect(-w / 2 + 14, -h + 14, w, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none' }) + rect(-w / 2, -h, w, h, { fill: '#fffdf6', sw: 7, r: 6 }) + line(-w / 2, -h + 60, w / 2, -h + 60, { stroke: '#e88fa0', sw: 4 }) +
    text(l1, 0, -h + 156, { size, font: 'marker', fill: color }) + text(l2, 0, -h + 276, { size, font: 'marker', fill: color }) +
    rect(-w * 0.3, -10, w * 0.6, 14, { fill: WOOD.dark, sw: 4 });
}

// Wooden gavel lying on its block. Origin = centre of the block.
export function gavel() {
  return ellipse(0, 0, 90, 26, { fill: '#5a311d' }) + ellipse(0, -10, 90, 26, { fill: '#7a4a2c' }) +
    at({ x: 30, y: -40, r: -14 }, rect(-150, -8, 210, 16, { fill: '#8a5a3a', r: 8, sw: 5 }) + rect(40, -40, 70, 80, { fill: '#6e3f26', r: 14, sw: 6 }) + line(50, -40, 50, 40, { sw: 4, stroke: '#d9b25a' }) + line(100, -40, 100, 40, { sw: 4, stroke: '#d9b25a' }));
}

// Tall arched courtroom/office window with a view. Origin = centre of the bottom sill. view = svg in window coords (0,0 = centre of glass).
export function archWindow({ w = 300, h = 520, sky = '#cfe6f2', view = '' } = {}) {
  const d = `M${-w / 2},0 L${-w / 2},${-h + w / 2} A${w / 2},${w / 2} 0 0 1 ${w / 2},${-h + w / 2} L${w / 2},0 Z`;
  const [cd, cid] = clipPathD(d);
  return cd + path(d, { fill: sky, stroke: 'none' }) + at({ clip: cid }, at({ y: -h / 2 }, view)) + path(d, { sw: 14, stroke: '#e9e4d8' }) + path(d, { sw: 5 }) +
    line(0, -h, 0, 0, { sw: 8, stroke: '#e9e4d8' }) + line(-w / 2, -h * 0.45, w / 2, -h * 0.45, { sw: 8, stroke: '#e9e4d8' }) + rect(-w / 2 - 20, -4, w + 40, 24, { fill: '#e9e4d8', sw: 5 });
}
// Washington Monument and a sliver of the Mall, drawn small for a window view. Origin = ground centre.
export function monumentView() {
  return rect(-400, 0, 800, 400, { fill: '#9fbf7a', stroke: 'none' }) + poly([[-18, 0], [18, 0], [11, -330], [0, -360], [-11, -330]], { fill: '#f2efe6', sw: 5 }) +
    rect(-200, -30, 90, 30, { fill: '#b9c9a0', stroke: 'none' }) + ellipse(-150, -20, 60, 26, { fill: '#7fa86a', stroke: 'none' }) + ellipse(130, -16, 70, 24, { fill: '#7fa86a', stroke: 'none' });
}
// Bookcase of law books. Origin = bottom-left; w x h.
export function bookcase(w = 360, h = 560, { seed = 4 } = {}) {
  let s = rect(0, -h, w, h, { fill: WOOD.dark, sw: 6 });
  const shelves = 4, sh = (h - 30) / shelves, cols = ['#7a2a3a', '#2c4a78', '#3f6a5c', '#8a5a3a', '#5b5a60', '#b07a4e'];
  for (let r = 0; r < shelves; r++) {
    const y = -h + 15 + (r + 1) * sh; let x = 20;
    while (x < w - 40) { const bw = 22 + rnd(seed + x * 0.1 + r) * 18, bh = sh * (0.62 + rnd(seed + x + r * 3) * 0.28); s += rect(x, y - bh - 10, bw, bh, { fill: cols[Math.floor(rnd(x + r * 7 + seed) * cols.length)], sw: 3 }) + line(x + 4, y - bh * 0.7, x + bw - 4, y - bh * 0.7, { stroke: '#d9b25a', sw: 3 }); x += bw + 2; }
    s += rect(8, y - 10, w - 16, 12, { fill: WOOD.wall, sw: 4 });
  }
  return s;
}
