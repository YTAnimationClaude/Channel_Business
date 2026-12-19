// Google's "G" mark, redrawn by hand (owner, 2026-12-08: real logos redrawn where they tell whose product it is; 2026-12-12:
// true silhouette and colours). A thick ring open at the upper right, red at the top, yellow at the left, green at the
// bottom, blue at the right with the bar into the middle. Origin = centre; r = outer radius.
import { INK, path, circle, at } from '../../../engine/core.js';

const arc = (r, a0, a1) => {
  const p = a => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r].map(v => Math.round(v * 10) / 10);
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`;
};
export function googleG(r = 60, { badge = true } = {}) {
  const w = r * 0.38, rm = r - w / 2;
  let s = badge ? circle(0, 0, r * 1.45, { fill: '#ffffff', sw: Math.max(3, r * 0.08) }) : '';
  s += path(arc(rm, 195, 318), { stroke: '#ea4335', sw: w, cap: 'butt' });
  s += path(arc(rm, 140, 196), { stroke: '#fbbc05', sw: w, cap: 'butt' });
  s += path(arc(rm, 38, 141), { stroke: '#34a853', sw: w, cap: 'butt' });
  s += path(arc(rm, 0, 39), { stroke: '#4285f4', sw: w, cap: 'butt' });
  s += path(`M${-r * 0.02},${-w / 2} L${r},${-w / 2} L${r},${w / 2 * 0.9} L${-r * 0.02},${w / 2 * 0.9} Z`, { fill: '#4285f4', stroke: 'none' });
  return s;
}
