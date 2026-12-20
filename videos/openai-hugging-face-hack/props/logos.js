// The two company logos of this story (OpenAI, Hugging Face), hand-drawn in the channel's ink style (owner, 2026-12-08: "add the anthropic and open ai
// logos wherever you see fit"). Simplified drawings, not copies of the official artwork files.
// Every prop is drawn around its centre; place with at({x, y, s}, prop()).
import { C, INK, path, rect, circle, ellipse, flat, text, at } from '../../../engine/core.js';
// OpenAI's blossom: six rounded links woven into a hexagonal knot. r = outer radius. Origin = centre.
// bg = the colour of the gaps where the links cross.
const P = { dx: 0, dy: -48, rot: 0, L: 100, Wd: 42, sw: 12, a0: -95, a1: -165 };
let clipN = 0;
export function openaiBlossom(r = 60, { color = INK, bg = '#ffffff' } = {}) {
  const k = r / 100, L = P.L * k, Wd = P.Wd * k, sw = P.sw * k;
  const link = (i) => at({ r: i * 60 }, at({ x: P.dx * k, y: P.dy * k, r: P.rot }, rect(-L / 2, -Wd / 2, L, Wd, { r: Wd / 2, stroke: bg, sw: sw * 1.9, fill: 'none' }) + rect(-L / 2, -Wd / 2, L, Wd, { r: Wd / 2, stroke: color, sw, fill: 'none' })));
  let s = '';
  for (let i = 0; i < 6; i++) s += link(i);
  // weave: the first link goes back over the last one where they cross
  const id = `oaw${clipN++}`, R = 3 * r, rad = (a) => a * Math.PI / 180;
  s += `<defs><clipPath id="${id}"><path d="M0,0 L${R * Math.cos(rad(P.a0))},${R * Math.sin(rad(P.a0))} L${R * Math.cos(rad(P.a1))},${R * Math.sin(rad(P.a1))} Z"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${link(0)}</g>`;
  return s;
}

// A round badge with the blossom (for walls, towers, kiosks). r = badge radius. Origin = centre.
export function openaiBadge(r = 70, { fill = '#ffffff' } = {}) {
  return circle(0, 0, r, { fill, sw: Math.max(4, r * 0.08) }) + openaiBlossom(r * 0.78, { bg: fill });
}

// OpenAI office wall sign: a dark band with the blossom badge and the name. Origin = centre.
export function openaiSign({ w = 400, h = 124 } = {}) {
  return rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 14 }) + rect(-w / 2, -h / 2, w, h, { fill: '#2a2932', r: 14 }) +
    at({ x: -w / 2 + h / 2 + 4 }, openaiBadge(h * 0.4)) + text('OpenAI', h * 0.42, h * 0.17, { size: h * 0.46, font: 'print', fill: '#ffffff', weight: 700, ls: 2 });
}

// Hugging Face's mark (the hugging-face emoji it uses as its logo): a yellow round face with two dark eyes, rosy cheeks,
// a wide open smile with a red tongue, and two orange hands raised at the lower sides as if hugging. r = face radius.
// Origin = face centre. eyes: 'open' | 'shut' | 'wide' (for reactions), mouth: 'grin' | 'o' | 'flat'.
export function hfLogo(r = 100, { eyes = 'open', mouth = 'grin', hands = true, sw } = {}) {
  const k = r / 100, w = sw || Math.max(3, 7 * k);
  const Y = '#ffd21e', H = '#ff9d0b', HD = '#e07a00', D = '#3a3b45';
  let s = circle(0, 0, r, { fill: Y, sw: w });
  // the face's soft shadow (lower right) and highlight (upper left)
  s += flat(`M${70 * k},${-68 * k} A${r},${r} 0 0 1 ${-60 * k},${80 * k} C${10 * k},${82 * k} ${72 * k},${30 * k} ${70 * k},${-68 * k} Z`, 'rgba(230,140,0,0.22)');
  s += flat(`M${-62 * k},${-46 * k} C${-52 * k},${-70 * k} ${-28 * k},${-82 * k} ${-6 * k},${-84 * k}`, 'none');
  // eyes
  for (const sx of [-1, 1]) {
    const ex = sx * 36 * k, ey = -18 * k;
    if (eyes === 'shut') s += path(`M${ex - 14 * k},${ey + 2 * k} Q${ex},${ey - 14 * k} ${ex + 14 * k},${ey + 2 * k}`, { stroke: D, sw: 6 * k });
    else {
      const ry = (eyes === 'wide' ? 19 : 15) * k;
      s += ellipse(ex, ey, 12.5 * k, ry, { fill: D, stroke: 'none' }) + circle(ex - 4 * k, ey - 6 * k, 4 * k, { fill: '#ffffff', stroke: 'none' });
    }
    s += ellipse(sx * 64 * k, 18 * k, 15 * k, 10 * k, { fill: '#ff8a7a', stroke: 'none', op: 0.75 });
  }
  // mouth
  if (mouth === 'grin') {
    s += path(`M${-44 * k},${14 * k} C${-36 * k},${62 * k} ${36 * k},${62 * k} ${44 * k},${14 * k} Z`, { fill: D, sw: 4 * k });
    s += path(`M${-22 * k},${43 * k} C${-10 * k},${30 * k} ${10 * k},${30 * k} ${22 * k},${43 * k} C${12 * k},${52 * k} ${-12 * k},${52 * k} ${-22 * k},${43 * k} Z`, { fill: '#f0574e', stroke: 'none' });
  } else if (mouth === 'o') s += ellipse(0, 34 * k, 16 * k, 20 * k, { fill: D, sw: 4 * k });
  else s += path(`M${-26 * k},${34 * k} L${26 * k},${34 * k}`, { stroke: D, sw: 6 * k });
  // hands: rounded mitts with finger lines, raised at the lower left and right, over the face's edge
  if (hands) for (const sx of [-1, 1]) {
    const hx = sx * 70 * k, hy = 64 * k;
    const d = `M${hx - sx * 30 * k},${hy + 30 * k} C${hx - sx * 40 * k},${hy} ${hx - sx * 24 * k},${hy - 34 * k} ${hx},${hy - 34 * k} C${hx + sx * 26 * k},${hy - 34 * k} ${hx + sx * 38 * k},${hy - 8 * k} ${hx + sx * 30 * k},${hy + 20 * k} C${hx + sx * 22 * k},${hy + 40 * k} ${hx - sx * 14 * k},${hy + 44 * k} ${hx - sx * 30 * k},${hy + 30 * k} Z`;
    s += path(d, { fill: H, stroke: HD, sw: Math.max(2.5, 4 * k) });
    for (let i = 0; i < 3; i++) s += path(`M${hx - sx * (12 - i * 12) * k},${hy - 28 * k} L${hx - sx * (10 - i * 12) * k},${hy - 8 * k}`, { stroke: HD, sw: Math.max(2, 3.5 * k) });
    s += path(d, { stroke: INK, sw: w * 0.75 });
  }
  return s;
}

// Hugging Face wall sign: a white board with the mark and the name. Origin = centre.
export function hfSign({ w = 520, h = 130, fill = '#fffdf6', glow = 0 } = {}) {
  let s = rect(-w / 2 + 8, -h / 2 + 8, w, h, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 16 }) + rect(-w / 2, -h / 2, w, h, { fill, r: 16 });
  if (glow) s += rect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, { r: 22, stroke: '#ffd21e', sw: 8, op: glow });
  s += at({ x: -w / 2 + h * 0.55 }, hfLogo(h * 0.38));
  s += text('Hugging Face', h * 0.48, h * 0.16, { size: h * 0.42, font: 'Fredoka', weight: 700, fill: '#1c1b22' });
  return s;
}

// The California state flag, simplified: white field, red bar along the bottom, a red star top left and a brown bear
// walking left on a green patch. Small, for a desk stand. w = flag width. Origin = top-left corner of the cloth.
export function californiaFlag(w = 150) {
  const h = w * 0.66, k = w / 150;
  let s = rect(0, 0, w, h, { fill: '#fbf8f0', sw: 4 * k });
  s += rect(0, h * 0.8, w, h * 0.2, { fill: '#c8352b', stroke: 'none' }) + rect(0, 0, w, h, { sw: 4 * k });
  // star
  const st = [], cx = 18 * k, cy = 18 * k;
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 4.5 * k : 11 * k; st.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`); }
  s += `<polygon points="${st.join(' ')}" fill="#c8352b"/>`;
  // grass and bear
  s += path(`M${42 * k},${70 * k} L${112 * k},${70 * k}`, { stroke: '#3f7a2c', sw: 5 * k });
  s += path(`M${44 * k},${68 * k} C${42 * k},${54 * k} ${52 * k},${46 * k} ${62 * k},${46 * k} C${72 * k},${38 * k} ${92 * k},${38 * k} ${104 * k},${46 * k} C${110 * k},${50 * k} ${112 * k},${58 * k} ${110 * k},${68 * k} L${102 * k},${68 * k} L${100 * k},${58 * k} L${86 * k},${60 * k} L${84 * k},${68 * k} L${76 * k},${68 * k} L${74 * k},${58 * k} L${62 * k},${58 * k} L${58 * k},${68 * k} Z M${44 * k},${52 * k} C${38 * k},${50 * k} ${34 * k},${48 * k} ${36 * k},${44 * k} C${40 * k},${40 * k} ${48 * k},${42 * k} ${52 * k},${46 * k}`, { fill: '#7a4a2a', stroke: INK, sw: 2.5 * k });
  return s;
}
