// The poster picture shared by the first shot and the last shot (loop): inside Hugging Face's server room. The big
// Hugging Face sign on the back wall; at the right a server rack with its door swung open and its lights gone red; in
// the middle an OpenAI robot (the mark on its chest) holding up a giant crowned admin key with a sly grin; a second
// robot crawling out of a floor hatch behind it, a third peeking from a ceiling vent at the left.
import { W, H, C, INK, at, cam, lerp, clamp, clipRect, rect, circle, line, path, ellipse, rays } from '../../../engine/core.js';
import { sparkle } from '../../../engine/props/stagecraft.js';
import { robot, botIdle, TINTS } from '../props/robots.js';
import { serverRoom, serverRack, adminKey } from '../props/sets.js';

export const zcam = (o, ...kids) => cam({ zoom: o.zoom, fx: o.fx, fy: o.fy, rot: o.rot, dx: o.fx - W / 2 + (o.dx || 0), dy: o.fy - H / 2 + (o.dy || 0) }, ...kids);

// A ceiling vent with its grille swung down. Origin = centre of the opening.
export function vent({ w = 220, h = 120, open = 1 } = {}) {
  let s = rect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, { r: 10, fill: '#8d96a3', sw: 6 }) + rect(-w / 2, -h / 2, w, h, { r: 6, fill: '#141821', sw: 5 });
  const a = open * 70;
  s += at({ x: -w / 2, y: h / 2, r: a }, rect(0, -h, w, h, { r: 6, fill: '#aab2be', sw: 5 }) + [1, 2, 3, 4].map(i => line(12, -h + i * h / 5, w - 12, -h + i * h / 5, { sw: 4 })).join(''));
  return s;
}

// A floor hatch (a lifted raised-floor tile). Origin = centre of the opening. lift 0..1.
export function hatch({ w = 220, lift = 1 } = {}) {
  // the lifted tile stands propped up behind the hole
  let s = lift > 0 ? path(`M${-w / 2 + 10},-6 L${w / 2 - 10},-6 L${w / 2 - 30},${-6 - 150 * lift} L${-w / 2 + 30},${-6 - 150 * lift} Z`, { fill: '#7a8494', sw: 6 }) +
    line(-w / 2 + 40, -6 - 75 * lift, w / 2 - 40, -6 - 75 * lift, { sw: 4, op: 0.4 }) : '';
  s += ellipse(0, 0, w / 2, 30, { fill: '#141821', sw: 6 });
  return s;
}

// st: { t (idle clock), keyUp 0..1, shine 0..1, glow 0..1 (HF sign), alarm (seconds since the alarm began, 0 = off),
//       red 0..1 (the open rack's lights), peek 0..1 (vent robot), crawl 0..1 (hatch robot) }
export function poster(st = {}) {
  const t = st.t ?? 0, floorY = 1150;
  let s = serverRoom({ t, floorY, alarm: st.alarm || 0, logoGlow: st.glow || 0, racks: [[90, 0.7, 1], [310, 0.7, 2], [560, 0.7, 5]], beacons: [[180, 600], [640, 600]] });
  // foreground: cables snaking over the floor and robot footprints from the hatch
  s += path('M-60,1620 C200,1560 330,1700 560,1640 C760,1590 900,1700 1140,1650', { stroke: '#e8553a', sw: 12 }) + path('M-60,1700 C240,1650 420,1780 620,1720 C820,1660 960,1760 1140,1740', { stroke: '#3a9be0', sw: 12 });
  for (let i = 0; i < 5; i++) { const fx = 230 + i * 50, fy = 1300 + i * 20 + (i % 2) * 16; s += ellipse(fx, fy, 16, 8, { fill: 'rgba(20,24,33,0.35)', stroke: 'none' }); }
  // the open rack at the right with its lights red
  s += at({ x: 850, y: 1300, s: 1.05 }, serverRack({ t, seed: 7, open: 1, hot: st.red ?? 1 }));
  // the floor hatch at the left and a robot climbing out of it (clipped at the rim)
  const cr = st.crawl ?? 1, hx = 170, hy = 1250;
  s += at({ x: hx, y: hy }, hatch({ lift: 1 }));
  const [cd, cid] = clipRect(-300, -300, 1700, hy + 4 + 300);
  s += `<defs>${cd}</defs>` + at({ clip: cid }, at({ x: hx, y: hy + 90 + 200 * (1 - cr), s: 0.78 }, robot({ ...botIdle(t, 5), tint: TINTS[4], eyes: 'sly', mouth: 'smile', legs: false, shadow: false, armL: 'up', armR: [150, -110], lookX: 0.6 })));
  s += at({ x: hx, y: hy }, path('M-110,0 C-110,34 110,34 110,0', { sw: 7 }));
  // the hero robot with the admin key held high
  const up = st.keyUp ?? 1;
  const hand = [lerp(110, 150, up), lerp(-180, -380, up)];
  const key = at({ x: 0, y: -10, s: 1.15 }, adminKey(48, { rot: lerp(-10, -64, up) })) + (st.shine > 0 ? at({ x: 40, y: -100, s: st.shine }, sparkle(42, {})) : '');
  s += at({ x: 480, y: 1400, s: 1.5 }, robot({ ...botIdle(t, 1), tint: TINTS[0], eyes: 'sly', mouth: 'grin', lookX: 0.7, lookY: -0.2, armL: 'hip', armR: hand, holdR: key, alarm: st.alarm || 0 }));
  return s;
}
