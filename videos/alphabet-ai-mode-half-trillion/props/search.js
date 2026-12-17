// The search page, the old way and the AI Mode way, for "alphabet-ai-mode-half-trillion".
// Everything is drawn around the origin named in the comment; place with at({x, y, s}, prop()).
import { C, INK, at, rect, circle, line, path, text, clipRect, lerp, clamp, rnd } from '../../../engine/core.js';
import { googleWord, GC } from './logos.js';

// A four-point AI sparkle (the "AI answer" sign). r = tip radius. Origin = centre.
export function aiSpark(r = 40, { fill = GC.blue, sw } = {}) {
  const k = r * 0.22;
  const d = `M0,${-r} C${k},${-k} ${k},${-k} ${r},0 C${k},${k} ${k},${k} 0,${r} C${-k},${k} ${-k},${k} ${-r},0 C${-k},${-k} ${-k},${-k} 0,${-r} Z`;
  return path(d, { fill, sw: sw ?? Math.max(3, r * 0.12) });
}

// The search box: rounded pill with a magnifier, typed text and a blinking caret. Origin = centre.
export function searchBox({ w = 760, h = 110, query = '', caret = 0, fill = '#ffffff', size } = {}) {
  const fs = size ?? h * 0.42;
  let s = rect(-w / 2, -h / 2, w, h, { r: h / 2, fill, sw: 6 });
  s += at({ x: -w / 2 + h * 0.5, y: 0 }, circle(-4, -4, h * 0.15, { sw: 6 }) + line(h * 0.08, h * 0.08, h * 0.2, h * 0.2, { sw: 7 }));
  s += text(query, -w / 2 + h * 0.95, fs * 0.35, { size: fs, font: 'print', anchor: 'start', fill: '#3a3942' });
  if (caret) { const cx = -w / 2 + h * 0.95 + query.length * fs * 0.42 + 6; s += line(cx, -fs * 0.5, cx, fs * 0.5, { sw: 4, stroke: GC.blue }); }
  return s;
}

// One result row: a coloured title bar and grey text lines. ad = a "Sponsored" ad row (small tag, gold edge).
// Origin = top-left. w = row width.
export function resultRow(w = 680, { ad = false, seed = 1, title = GC.blue, glow = 0 } = {}) {
  let s = '';
  if (ad) s += rect(-14, -12, w + 28, 128, { r: 16, fill: '#fff7d6', stroke: glow > 0 ? C.yellow : '#e8d9a0', sw: glow > 0 ? 6 + glow * 4 : 4 });
  if (ad) s += text('Sponsored', 0, 8, { size: 26, font: 'print', anchor: 'start', fill: '#3a3942', weight: 700 });
  const y0 = ad ? 22 : 0;
  s += rect(0, y0 + 10, w * (0.55 + rnd(seed) * 0.3), 22, { r: 11, fill: title, stroke: 'none' });
  s += rect(0, y0 + 46, w * (0.85 + rnd(seed + 3) * 0.12), 13, { r: 6, fill: '#b9b6c2', stroke: 'none' });
  s += rect(0, y0 + 70, w * (0.5 + rnd(seed + 5) * 0.3), 13, { r: 6, fill: '#b9b6c2', stroke: 'none' });
  return s;
}

// Browser window frame with a page area. content = svg drawn inside the page (origin = page top-left, clipped).
// Origin = centre of the whole window.
export function browser({ w = 900, h = 1000, content = '', url = '', bar = '#dfe3ea', page = '#ffffff' } = {}) {
  const x0 = -w / 2, y0 = -h / 2, bh = 78;
  const [defs, id] = clipRect(x0 + 4, y0 + bh, w - 8, h - bh - 4, 10);
  let s = rect(x0 + 14, y0 + 16, w, h, { r: 26, fill: 'rgba(0,0,0,0.25)', stroke: 'none' });
  s += rect(x0, y0, w, h, { r: 26, fill: page, sw: 8 });
  s += path(`M${x0},${y0 + bh} V${y0 + 26} Q${x0},${y0} ${x0 + 26},${y0} H${x0 + w - 26} Q${x0 + w},${y0} ${x0 + w},${y0 + 26} V${y0 + bh} Z`, { fill: bar, sw: 6 });
  [C.red, C.yellow, C.green].forEach((c, i) => { s += circle(x0 + 40 + i * 34, y0 + bh / 2, 11, { fill: c, sw: 4 }); });
  s += rect(x0 + 160, y0 + 18, w - 200, bh - 36, { r: 21, fill: '#fbfbf8', sw: 4 });
  if (url) s += text(url, x0 + 186, y0 + bh / 2 + 10, { size: 28, font: 'print', anchor: 'start', fill: '#5b5a60' });
  s += `<defs>${defs}</defs>` + at({ clip: id }, at({ x: x0 + 4, y: y0 + bh }, content));
  return s;
}

// The classic results page (page content for browser()). pw = page width. drop 0..1 makes the links fall away
// (the AI answer pushes them out); ads = how many sponsored rows; glow lights the ads (a click pays).
export function linksPage(pw = 892, { query = '', ads = 2, rows = 5, drop = 0, glow = 0, logo = true, tab = 0, aiTab = true } = {}) {
  let s = '';
  if (logo) s += at({ x: 150, y: 92 }, googleWord(66, { ow: 6 }));
  s += at({ x: pw / 2 + 120, y: 70 }, searchBox({ w: pw - 330, h: 84, query }));
  // tabs: All / AI Mode
  s += tabsRow(pw, tab, aiTab);
  for (let i = 0; i < rows; i++) {
    const fall = clamp(drop * 1.6 - i * 0.12);
    const yy = 230 + i * 150 + fall * fall * 1400, r = fall * (i % 2 ? 25 : -20);
    s += at({ x: 60 + fall * (i % 2 ? 80 : -60), y: yy, r }, resultRow(pw - 120, { ad: i < ads, seed: i + 2, glow: i < ads ? glow : 0 }));
  }
  return s;
}

// The row of tabs under the search box: "All" and "AI Mode" (tab = 0..1 slides the underline to AI Mode).
export function tabsRow(pw = 892, tab = 0, aiTab = true) {
  let s = text('All', 300, 166, { size: 34, font: 'print', fill: '#3a3942', weight: 700 });
  if (aiTab) s += at({ x: 470, y: 154 }, aiSpark(16, { sw: 3 })) + text('AI Mode', 560, 166, { size: 34, font: 'print', fill: '#3a3942', weight: 700 });
  s += text('Images', aiTab ? 720 : 470, 166, { size: 34, font: 'print', fill: '#8d8a96', weight: 700 });
  const ux = lerp(300, 540, tab), uw = lerp(70, 170, tab);
  s += rect(ux - uw / 2, 180, uw, 8, { r: 4, fill: GC.blue, stroke: 'none' });
  return s;
}

// The AI Mode answer: the sparkle, then lines of written answer appearing (p 0..1), a small source chip.
// Origin = top-left of the answer card; w = card width.
export function aiAnswer(w = 760, { p = 1, lines = 7, h } = {}) {
  const H_ = h ?? 140 + lines * 46;
  let s = rect(0, 0, w, H_, { r: 30, fill: '#eef3fe', sw: 5 });
  s += at({ x: 60, y: 62 }, aiSpark(30)) + rect(110, 48, 260, 26, { r: 13, fill: '#7fa6f0', stroke: 'none' });
  for (let i = 0; i < lines; i++) {
    const k = clamp(p * lines - i);
    if (k <= 0) break;
    const lw = (w - 110) * (i === lines - 1 ? 0.55 : 0.82 + rnd(i + 11) * 0.15) * k;
    s += rect(54, 118 + i * 46, lw, 18, { r: 9, fill: '#5b6b8c', stroke: 'none', op: 0.75 });
  }
  return s;
}
