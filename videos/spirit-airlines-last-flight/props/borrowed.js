// Set pieces reused from videos/nvidia-h20-no-backdoors (same repository): the desk flag, the domed building for a
// window view and the Washington office. Copied so this video does not depend on another video's folder.
import { W, H, C, INK, path, rect, circle, ellipse, line, poly, text, flat, at, clipRect, wob, rnd } from '../../../engine/core.js';
import { bigWindow, curtain } from '../../../engine/props/office.js';
const X0 = -260, XW = W + 520;
export function deskFlag({ kind = 'us', t = 0, pole = 300, w = 170, h = 110 } = {}) {
  const P = -pole + 8, s1 = Math.sin(t * 3.2), a = s1 * 4;
  const d = `M0,${P} C${w * 0.33},${P - 8 * s1} ${w * 0.66},${P + 8 * s1} ${w},${P + a} L${w},${P + h + a} C${w * 0.66},${P + h + 8 * s1} ${w * 0.33},${P + h - 8 * s1} 0,${P + h} Z`;
  const [defs, id] = clipRect(-2, P - 30, w + 4, h + 60);
  let cloth = '';
  if (kind === 'us') {
    cloth += rect(-2, P - 30, w + 4, h + 60, { fill: '#f4ecd8', stroke: 'none' });
    for (let i = 0; i < 7; i++) cloth += rect(-2, P - 30 + 30 + i * (h / 6.5) - 4, w + 4, h / 13, { fill: C.red, stroke: 'none' });
    cloth += rect(-2, P - 30, w * 0.45, 30 + h * 0.55, { fill: C.blueDark, stroke: 'none' });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cloth += circle(10 + c * w * 0.1, P + 10 + r * h * 0.15, 3.4, { fill: '#fbf8f0', stroke: 'none' });
  } else {
    cloth += rect(-2, P - 30, w + 4, h + 60, { fill: '#d63a2f', stroke: 'none' });
    const star = (cx, cy, r) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return poly(pts, { fill: C.yellow, stroke: 'none' }); };
    cloth += star(w * 0.2, P + h * 0.3, h * 0.17);
    for (const [k, dx, dy] of [[0, 0.36, 0.12], [1, 0.43, 0.26], [2, 0.43, 0.44], [3, 0.36, 0.58]]) cloth += star(w * dx, P + h * dy, h * 0.06);
  }
  const [defs2, id2] = [`<clipPath id="fl${id}"><path d="${d}"/></clipPath>`, 'fl' + id];
  let s = defs + defs2;
  s += line(0, 0, 0, -pole, { sw: 12 }) + line(0, 0, 0, -pole, { sw: 5, stroke: '#d8c7a6' });
  s += `<g clip-path="url(#${id2})">${cloth}</g>` + path(d, { sw: 5 });
  s += circle(0, -pole - 6, 10, { fill: C.yellow, sw: 5 });
  s += path('M-46,0 Q0,-30 46,0 Z', { fill: '#3a3942', sw: 5 });
  return s;
}
export function domeBuilding({ w = 520, col = '#efe9dc', shade = '#cfc6b4' } = {}) {
  const s1 = w / 520;
  let s = '';
  // wings
  s += rect(-w / 2, -120 * s1, w, 120 * s1, { fill: col, sw: 5 });
  for (let i = 0; i < 12; i++) s += rect(-w / 2 + 18 + i * (w - 36) / 12, -100 * s1, (w - 36) / 12 - 14, 70 * s1, { fill: shade, stroke: 'none' });
  // centre block + columns
  s += rect(-w * 0.2, -190 * s1, w * 0.4, 190 * s1, { fill: col, sw: 5 });
  for (let i = 0; i < 6; i++) s += rect(-w * 0.17 + i * w * 0.068, -170 * s1, 10 * s1, 150 * s1, { fill: '#fbf8f0', sw: 3 });
  s += poly([[-w * 0.22, -190 * s1], [w * 0.22, -190 * s1], [0, -232 * s1]], { fill: col, sw: 5 });
  // drum + dome + lantern
  s += rect(-w * 0.14, -300 * s1, w * 0.28, 70 * s1, { fill: col, sw: 5 });
  for (let i = 0; i < 7; i++) s += line(-w * 0.12 + i * w * 0.04, -292 * s1, -w * 0.12 + i * w * 0.04, -240 * s1, { sw: 3, op: 0.5 });
  s += path(`M${-w * 0.15},${-300 * s1} C${-w * 0.15},${-420 * s1} ${w * 0.15},${-420 * s1} ${w * 0.15},${-300 * s1} Z`, { fill: col, sw: 5 });
  s += path(`M${-w * 0.07},${-305 * s1} C${-w * 0.07},${-380 * s1} ${w * 0.02},${-395 * s1} ${w * 0.03},${-398 * s1}`, { stroke: shade, sw: 6 });
  s += rect(-12 * s1, -440 * s1, 24 * s1, 34 * s1, { fill: col, sw: 4 }) + line(0, -440 * s1, 0, -470 * s1, { sw: 4 });
  return s;
}
export function washingtonOffice({ t = 0, floorY = 1240, winX = 560, winY = 560, winW = 440, winH = 520, flagX = 140, shelfX = 900 } = {}) {
  const wall = '#c9d3dc', wainTop = floorY - 320;
  let s = rect(X0, -300, XW, floorY + 300, { fill: wall, stroke: 'none' });
  for (let x = -240; x < W + 260; x += 120) s += rect(x, -300, 4, wainTop + 300, { fill: 'rgba(255,255,255,0.35)', stroke: 'none' });
  s += flat(`M${X0},-300 H${X0 + XW} V250 Q${W / 2},360 ${X0},250 Z`, 'rgba(0,0,0,0.06)');
  s += rect(X0, 214, XW, 30, { fill: '#f1ece0', sw: 5 }) + rect(X0, 244, XW, 10, { fill: 'rgba(0,0,0,0.12)', stroke: 'none' });
  s += rect(X0, wainTop, XW, floorY - wainTop, { fill: '#eae4d6', stroke: 'none' }) + rect(X0, wainTop - 14, XW, 20, { fill: '#f6f1e6', sw: 5 });
  for (let x = -220; x < W + 220; x += 200) s += rect(x, wainTop + 36, 160, floorY - wainTop - 80, { stroke: 'rgba(0,0,0,0.16)', sw: 4, r: 4 });
  // window with a dome view
  const view = at({ x: 0, y: winH / 2 + 10 }, rect(-winW, -110, winW * 2, 140, { fill: '#9fc07e', stroke: 'none' }) + at({ x: 40, y: -96 }, path('M-22,0 L-16,-300 L0,-336 L16,-300 L22,0 Z', { fill: '#efe9dc', sw: 5 }) + path('M8,-300 L14,-10', { stroke: '#cfc6b4', sw: 6 })) +
    path(`M${-winW},-90 C-120,-120 120,-120 ${winW},-90 V40 H${-winW} Z`, { fill: '#86ad66', stroke: 'none' }));
  const cloud = at({ x: -winW * 0.2 + wob(t, 0.2, 3) * 10, y: -winH * 0.3 }, path('M-70,14 C-80,-12 -50,-32 -30,-22 C-24,-46 20,-48 28,-24 C52,-36 82,-12 66,14 Z', { fill: '#fbf8f0', sw: 5 }));
  s += at({ x: winX, y: winY }, bigWindow(winW, winH, { sky: '#cfe8f4', view: cloud + view, cols: 2, frame: '#f4efe4' }));
  s += at({ x: winX - winW / 2 - 50, y: winY - winH / 2 - 50 }, curtain(winH + 150, 120, { side: -1, color: '#2c4a78' }));
  s += at({ x: winX + winW / 2 + 50, y: winY - winH / 2 - 50 }, curtain(winH + 150, 120, { side: 1, color: '#2c4a78' }));
  s += rect(winX - winW / 2 - 130, winY - winH / 2 - 72, winW + 260, 18, { fill: '#c8a24a', r: 8 });
  // bookshelf
  if (shelfX !== null) {
    let b = rect(-120, -560, 240, 560, { fill: '#7a4a2c', r: 4 });
    for (let r = 0; r < 4; r++) {
      const y = -530 + r * 130;
      b += rect(-104, y, 208, 112, { fill: '#5c3a26', stroke: 'none' });
      let x = -100; let i = 0;
      while (x < 96) { const bw = 16 + rnd(r * 9 + i) * 16, bh = 70 + rnd(r * 7 + i * 3) * 34; b += rect(x, y + 112 - bh, bw, bh, { fill: [C.red, C.blueDark, '#d9b25a', C.greenDark, '#e9e4d8'][(r + i) % 5], sw: 3 }); x += bw + 2; i++; }
      b += rect(-112, y + 110, 224, 12, { fill: '#8a5a3a', sw: 4 });
    }
    s += at({ x: shelfX, y: floorY }, b);
  }
  // flag
  if (flagX !== null) s += at({ x: flagX, y: floorY }, deskFlag({ kind: 'us', t, pole: 640, w: 230, h: 150 }));
  // carpet
  s += rect(X0, floorY, XW, H - floorY + 300, { fill: '#2f3f63', stroke: 'none' }) + line(X0, floorY, X0 + XW, floorY);
  for (let y = floorY + 60; y < H + 100; y += 90) s += line(X0, y, X0 + XW, y, { stroke: 'rgba(255,255,255,0.05)', sw: 30 });
  return s;
}
