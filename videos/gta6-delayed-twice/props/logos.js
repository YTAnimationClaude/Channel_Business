// Logos and product art for "gta6-delayed-twice", redrawn by hand (docs/STYLE.md, Lettering). No copied image files,
// no GTA characters or key art: the boxes carry a drawn sunset / city of our own and the product's name lettered in
// our fonts.
import { C, INK, at, rect, circle, line, path, poly, flat, text, clipRect } from '../../../engine/core.js';

export const RS_YELLOW = '#fcaf17';

// Rockstar Games' mark: a rounded yellow square, a heavy black slanted "R" and a white five-pointed star with a black
// outline tucked against the R's upper right. Origin = centre, w = side length.
export function rockstarLogo({ w = 160, glint = 0 } = {}) {
  const k = w / 160;
  let s = rect(-80 * k, -80 * k, 160 * k, 160 * k, { fill: RS_YELLOW, r: 20 * k, sw: Math.max(3, 6 * k) });
  // the R: heavy, slightly italic
  const R = 'M-52,58 L-30,-52 L12,-52 C44,-52 56,-36 51,-14 C47,4 34,14 16,17 L34,58 L6,58 L-9,20 L-17,20 L-25,58 Z M-13,0 L4,0 C18,0 26,-6 28,-16 C30,-27 23,-32 10,-32 L-6,-32 Z';
  s += at({ s: k, x: -6 * k, y: 4 * k }, path(R, { fill: INK, stroke: 'none', extra: 'fill-rule="evenodd"' }));
  // the star
  const star = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 13 : 30;
    star.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  s += at({ x: 40 * k, y: -34 * k, s: k }, poly(star, { fill: '#ffffff', sw: 6 }));
  if (glint > 0) s += at({ x: -46 * k, y: -50 * k, s: k * (0.6 + glint * 0.6) }, path('M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5 Z', { fill: '#fffbe6', sw: 3, op: glint }));
  return s;
}

// a drawn sunset over the sea with palm silhouettes (our own picture, for the GTA VI box and the trailer on the TV).
// Origin = top-left of a w x h panel. p: 0..1 how far the sun has risen into view.
export function sunsetArt(w, h, { p = 1, palms = true } = {}) {
  const bands = ['#3b2a6e', '#6a3b8c', '#b9488f', '#ee6a7f', '#f79a59', '#fbc35a'];
  let s = '';
  const bh = (h * 0.66) / bands.length;
  bands.forEach((c, i) => { s += rect(0, i * bh - 1, w, bh + 2, { fill: c, stroke: 'none' }); });
  const hy = h * 0.66;
  // sun sinking into the sea
  const sr = w * 0.26, sy = hy + sr * 0.25 - p * sr * 0.55;
  s += circle(w * 0.55, sy, sr, { fill: '#ffe08a', stroke: 'none' });
  for (let i = 1; i < 4; i++) s += rect(w * 0.55 - sr, sy - sr + i * sr * 0.5, sr * 2, sr * 0.08, { fill: '#f79a59', stroke: 'none' });
  // sea
  s += rect(0, hy, w, h - hy, { fill: '#2b3f7a', stroke: 'none' });
  for (let i = 0; i < 5; i++) s += line(w * 0.3 + i * 8, hy + 12 + i * 16, w * 0.8 - i * 8, hy + 12 + i * 16, { stroke: '#ffd27a', sw: Math.max(2, w * 0.012), op: 0.6 });
  if (palms) {
    const palm = (x, y, hgt, lean) => {
      let d = path(`M${x},${y} Q${x + lean * 0.5},${y - hgt * 0.6} ${x + lean},${y - hgt}`, { stroke: INK, sw: Math.max(4, w * 0.03) });
      const tx = x + lean, ty = y - hgt, L = hgt * 0.42;
      for (const a of [-160, -125, -70, -30, 10]) {
        const r = (a * Math.PI) / 180;
        d += path(`M${tx},${ty} Q${tx + Math.cos(r) * L * 0.6},${ty + Math.sin(r) * L * 0.6 - L * 0.25} ${tx + Math.cos(r) * L},${ty + Math.sin(r) * L + L * 0.25}`, { stroke: INK, sw: Math.max(5, w * 0.04) });
      }
      return d;
    };
    s += palm(w * 0.14, h, h * 0.62, w * 0.1) + palm(w * 0.88, h, h * 0.5, -w * 0.08);
  }
  return s;
}

// a drawn city at dusk under a green sky, for the GTA V box (our own picture). Origin = top-left of a w x h panel.
export function cityArt(w, h) {
  let s = rect(0, 0, w, h, { fill: '#9fd08a', stroke: 'none' }) + rect(0, h * 0.45, w, h * 0.55, { fill: '#6fb35a', stroke: 'none' });
  const xs = [0, 0.12, 0.26, 0.4, 0.55, 0.68, 0.82];
  xs.forEach((x, i) => {
    const bw = w * 0.13, bh = h * (0.35 + ((i * 37) % 5) * 0.09);
    s += rect(x * w, h - bh, bw, bh, { fill: i % 2 ? '#2f5a3a' : '#3d6f45', stroke: INK, sw: Math.max(2, w * 0.012) });
    for (let yy = h - bh + 10; yy < h - 10; yy += 18) s += rect(x * w + bw * 0.25, yy, bw * 0.18, 8, { fill: '#e8f0a8', stroke: 'none', op: 0.8 }) + rect(x * w + bw * 0.6, yy, bw * 0.18, 8, { fill: '#e8f0a8', stroke: 'none', op: 0.5 });
  });
  return s;
}

// The game case, front view. Origin = centre. ver 'VI' or 'V'. w = width (height = 1.25 w).
export function gameBox({ w = 300, ver = 'VI', glint = 0, tilt = 0 } = {}) {
  const h = w * 1.25, x0 = -w / 2, y0 = -h / 2;
  const [cd, id] = clipRect(x0 + w * 0.06, y0 + h * 0.1, w * 0.88, h * 0.86, 4);
  let s = rect(x0 + 10, y0 + 14, w, h, { fill: 'rgba(20,18,28,0.25)', stroke: 'none', r: 10 });
  s += rect(x0, y0, w, h, { fill: '#1f3e8a', r: 10, sw: Math.max(5, w * 0.022) });
  // top strip
  s += rect(x0 + w * 0.06, y0 + h * 0.025, w * 0.88, h * 0.06, { fill: '#fbf8f0', stroke: 'none', r: 3 });
  // cover art
  const aw = w * 0.88, ah = h * 0.86, ax = x0 + w * 0.06, ay = y0 + h * 0.1;
  s += cd + `<g clip-path="url(#${id})">` + at({ x: ax, y: ay }, ver === 'VI' ? sunsetArt(aw, ah) : cityArt(aw, ah)) + '</g>';
  s += rect(ax, ay, aw, ah, { sw: Math.max(3, w * 0.012), r: 4 });
  // title lettering
  const big = ver === 'VI' ? w * 0.5 : w * 0.56;
  s += text('GTA', 0, ay + ah * 0.2, { size: w * 0.15, font: 'caption', weight: 700, fill: '#fbf8f0', outline: INK, ow: w * 0.025, ls: w * 0.01 });
  s += text(ver, 0, ay + ah * 0.2 + big * 0.85, { size: big, font: 'marker', fill: ver === 'VI' ? '#ff7aa8' : '#fbf8f0', outline: INK, ow: w * 0.04 });
  // Rockstar logo, bottom right of the cover
  s += at({ x: ax + aw - w * 0.12, y: ay + ah - w * 0.12 }, rockstarLogo({ w: w * 0.16 }));
  if (glint > 0) {
    const gx = x0 + w * (glint * 1.6 - 0.3);
    const [cd2, id2] = clipRect(x0, y0, w, h, 10);
    s += cd2 + `<g clip-path="url(#${id2})">` + path(`M${gx},${y0} L${gx + w * 0.18},${y0} L${gx - w * 0.22},${y0 + h} L${gx - w * 0.4},${y0 + h} Z`, { fill: '#ffffff', stroke: 'none', op: 0.35 }) + '</g>';
  }
  return tilt ? at({ r: tilt }, s) : s;
}
