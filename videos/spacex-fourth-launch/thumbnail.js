// spacex-fourth-launch: the custom thumbnail (CLAUDE.md, "Thumbnails"): the main players with the key object between
// them. Musk (left, sweating) and the NASA man (right, holding out the contract) on the beach at dusk; between them the
// fourth rocket lifts off past the three failed trails towards the orbit line. No extra text.
// Render: node tools/render.cjs videos/spacex-fourth-launch --entry thumbnail.js --stills 0
import { makeVideo } from '../../engine/video.js';
import { at, rect, circle, path, rays } from '../../engine/core.js';
import { person } from '../../engine/character.js';
import { islandSet, beachFront } from './props/sets.js';
import { falcon, contrail, smokeBank, launchStand, launchTower } from './props/rocket.js';
import { orbitArc, redX, contractDoc } from './props/extras.js';
import { sparkle } from '../../engine/props/stagecraft.js';
import { TRAILS, sample, PO, brokenRocket } from './scenes/shared.js';
import { musk, nasaMan } from './cast.js';

export function thumbnail() {
  const { padX, padY } = PO;
  let s = islandSet({ t: 0.5, sky: 'dusk', horizon: 1000, padX, padY: padY + 10 });
  s += rays(540, 420, 80, 1200, 18, '#fff2b0', 4, 0.18);
  s += orbitArc(540, 2440, 2040, -Math.PI * 0.68, -Math.PI * 0.32, { sw: 14, dash: '6 30' });
  TRAILS.forEach((tr, i) => {
    const sp = sample(tr.pts, 30), n = sp.length;
    s += contrail(sp.map(([x, y], j) => [x, y, 1 - j / (n - 1)]), { w0: 5, w1: 36, wave: 0.3, color: '#fbf3e4', shade: 'rgba(120,70,60,0.2)', seed: 3 + i * 9, t: 0.5 });
    s += brokenRocket(tr.end[0], tr.end[1], tr.rot, 1.3, 0.5, i);
    s += at({ x: tr.end[0] + tr.xo[0], y: tr.end[1] + tr.xo[1], s: 1.2, r: -6 + i * 5 }, redX(58, 1, { sw: 14 }));
  });
  // the fourth rocket climbing on its flame, big, in the middle
  s += at({ x: padX, y: padY - 6, s: PO.rs }, launchTower({ h: 1120, x: 150, arms: 0 }) + launchStand());
  s += contrail([[700, 1030, 1], [660, 990, 0.7], [610, 930, 0.35], [592, 900, 0]], { w0: 14, w1: 60, wave: 0.3, seed: 2, t: 0.5 });
  s += at({ x: 700, y: 1060 }, smokeBank(1, { w: 300, h: 90, t: 0.5, seed: 2 }));
  s += at({ x: 590, y: 720, s: 0.74, r: 4 }, falcon({ t: 0.3, flame: 1 }));
  for (const [x, y, r] of [[420, 520, 34], [880, 640, 26], [760, 330, 22]]) s += at({ x, y }, sparkle(r, {}));
  s += beachFront({ y: 1430 });
  // Musk on the left, hopeful and sweating, eyes on the rocket
  s += at({ x: 230, y: 1560, s: 1.7 }, person(musk, { face: 0.5, lookX: 0.7, lookY: -0.8, mood: 'worried', mouth: 'o', armL: 'chest', armR: 'chin', sweat: 1 }));
  // the NASA man on the right holding out the contract
  s += at({ x: 870, y: 1580, s: 1.6 }, person(nasaMan, { face: -0.5, lookX: -0.7, lookY: -0.2, mood: 'happy', mouth: 'smile', armL: [-190, -230], armR: 'hip' }));
  s += at({ x: 600, y: 1240, s: 0.5, r: -8 }, contractDoc({ w: 480, h: 500, title: 'NASA CONTRACT', amount: '$1.6 BILLION', sig: 1, seal: 1 }));
  return s;
}

export default ({ script, timings }) => makeVideo({ script, timings: { ...timings, duration: 0.5 }, scenes: [{ id: 'thumb', from: 0, captions: false, render: () => thumbnail() }] });
