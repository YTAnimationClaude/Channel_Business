// The studio-lot shots: the hook (poster, L1), the win (L13) and the loop back to the poster (L14).
// The lot: sky, hills, two soundstages, palms, the Warner Bros. water tower; in front, the signing table with
// Netflix's boss and Warner Bros. Discovery's boss.
import { W, H, C, INK, at, rect, circle, line, path, tween, ramp, keys, pop, shake, ease, clamp, lerp, zoomAt } from '../../../engine/core.js';
import { idle, talk } from '../../../engine/character.js';
import { sparkle, confettiBurst } from '../../../engine/props/stagecraft.js';
import { studioLot, waterTower, palm, signingTable, contract } from '../props/sets.js';
import { blimp } from '../props/more.js';
import { hboMark, cnnLogo, paramountBadge } from '../props/logos.js';
import { netflixBoss, wbdBoss, david } from '../cast.js';

export const PZ = { zoom: 1.04, fx: 540, fy: 820 };   // poster framing (first and last frame)
const NF = { x: 215, y: 1250, s: 1.42 }, WB = { x: 590, y: 1250, s: 1.42 }, TOWER = { x: 830, y: 1290, h: 860 };
const TK = TOWER.h / 900, CATWALK = TOWER.y - 484 * TK;
const FAR = { x: 1500, y: 240, s: 0.7 }, NEAR = { x: 470, y: 400, s: 0.95 };   // FAR: off-screen right
const loc = (P, x, y) => [(x - P.x) / P.s, (y - P.y) / P.s];
const pen = at({ r: 30 }, rect(-6, -70, 12, 80, { fill: '#2a2932', r: 5, sw: 4 }) + path('M-6,10 L0,26 L6,10 Z', { fill: '#d9b25a', sw: 3 }));

// one function draws every state of the lot. o: { t, flag, flagUp, blimp: {x,y,s,r,lights}, shade, nf, wb, hand, sig,
// shield, people, extra }
export function lotFrame(o) {
  const t = o.t;
  let s = studioLot({ t, groundY: 1180 });
  const b = o.blimp || FAR;
  const blimpSvg = at({ x: b.x, y: b.y + Math.sin(t * 1.6) * 6, s: b.s, r: b.r || 0 }, blimp({ w: 620, t, lights: b.lights || 0 }));
  if (b.x < 1400 && b.s < 0.6) s += blimpSvg;                   // far away: behind the tower
  s += at({ x: 70, y: 1190 }, palm({ h: 540, sway: Math.sin(t * 0.8) }));
  s += at({ x: 1030, y: 1190 }, palm({ h: 470, sway: Math.sin(t * 0.8 + 1), seed: 4 }));
  s += at({ x: TOWER.x, y: TOWER.y }, waterTower({ h: TOWER.h, flag: o.flag || 'netflix', flagUp: o.flagUp ?? 1, t, shield: o.shield ?? 1 }));
  if (o.towerTop) s += o.towerTop;
  if (b.x < 1400 && b.s >= 0.6) s += blimpSvg;
  if (o.shade) s += rect(-100, -100, W + 200, H + 200, { fill: '#141a2e', stroke: 'none', op: 0.28 * o.shade });
  if (o.people !== false) {
    const hand = o.hand || 0;
    const nfR = hand > 0 ? loc(NF, lerp(370, 400, hand), lerp(1110, 990, hand)) : loc(NF, 370, 1110);
    const wbL = hand > 0 ? loc(WB, lerp(470, 404, hand), lerp(1100, 990, hand)) : 'table';
    s += at(NF, netflixBoss({ ...idle(t, 1), face: 0.35, lookX: 0.5, lookY: 0.4, mood: 'happy', legs: false, armL: 'table', armR: nfR, holdR: hand > 0 ? '' : pen, ...(o.nf || {}) }));
    s += at(WB, wbdBoss({ ...idle(t, 2), face: -0.35, lookX: -0.5, lookY: 0.3, mood: 'happy', legs: false, armL: wbL, armR: 'table', ...(o.wb || {}) }));
  }
  s += at({ x: 540, y: 1170 }, signingTable({ w: 1040, cloth: '#2c4a78' }));
  if (o.people !== false) {
    s += at({ x: 380, y: 1132, s: 1 }, contract({ w: 250, h: 120, sig: o.sig ?? 1 }));
    if ((o.hand || 0) > 0.95 && o.handSpark) s += at({ x: 402, y: 940, s: o.handSpark }, sparkle(34));
  }
  if (o.extra) s += o.extra;
  return s;
}
export const posterState = () => ({ t: 0, flag: 'netflix', blimp: FAR, sig: 1, hand: 0 });

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: Netflix's boss has signed; on "Warner" the shield on the tower glints, on "billion" the two bosses
  //    shake hands. On "Paramount" the blimp, far off at first, swoops in over the lot; on "hostile" its lights hit
  //    the table and both bosses stare up.
  {
    const from = 0, w = W_(from);
    const tA = w('L1', 'agreed'), tWa = w('L1', 'Warner'), tB = w('L1', 'billion'), tThen = w('L1', 'Then'), tP = w('L1', 'Paramount'), tH = w('L1', 'hostile');
    out.push({
      id: 'hook', from,
      sfx: [[tWa, 'sparkle', 0.5], [tB, 'pop', 0.6], [tB + 0.05, 'ding', 0.5], [tThen, 'rise', 0.4], [tP - 0.1, 'whoosh', 0.8], [tH, 'boom', 0.6]],
      render(t, ctx) {
        const st = posterState(); st.t = t;
        st.shield = 1 + 0.12 * Math.sin(clamp((t - tWa) / 0.35) * Math.PI);
        st.hand = ramp(t, tB - 0.25, tB + 0.05, ease.out) * (1 - ramp(t, tH - 0.1, tH + 0.1));
        st.handSpark = pop(t, tB, 0.3) * (1 - ramp(t, tThen, tThen + 0.2));
        const u = ramp(t, tP - 0.2, tH + 0.1, ease.out);
        st.blimp = { x: lerp(FAR.x, NEAR.x, u), y: lerp(FAR.y, NEAR.y, u) - Math.sin(u * Math.PI) * 60, s: lerp(FAR.s, NEAR.s, u), r: Math.sin(u * Math.PI) * -8, lights: ramp(t, tH, tH + 0.15) };
        st.shade = ramp(t, tH - 0.05, tH + 0.2);
        const up = t > tP + 0.1;
        st.nf = { mood: up ? (t > tH ? 'surprised' : 'worried') : 'happy', mouth: t > tH ? 'gasp' : undefined, wide: t > tH, lookX: up ? 0.6 : 0.5, lookY: up ? -1 : 0.4, face: up ? 0.5 : 0.35 };
        st.wb = { mood: up ? (t > tH ? 'surprised' : 'worried') : 'happy', mouth: t > tH ? 'o' : undefined, lookX: up ? 0.3 : -0.5, lookY: up ? -1 : 0.3, sweat: t > tH ? t : 0 };
        const zoom = tween(t, 0, ctx.dur, PZ.zoom, PZ.zoom + 0.05, ease.linear);
        return zoomAt({ zoom, fx: PZ.fx, fy: PZ.fy }, at({ x: shake(t, tH, 12, 0.45) }, lotFrame(st)));
      },
    });
  }

  // 13. win: the same lot, but Paramount's. David Ellison stands on the tower's catwalk; the Paramount flag runs up the
  //     pole on "Warner Bros.", HBO and CNN signs pop onto the soundstages on their names, confetti on "billion".
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const tWa = w('L13', 'Warner'), tHBO = w('L13', 'HBO'), tCNN = w('L13', 'CNN'), tB = w('L13', 'billion');
    out.push({
      id: 'win', from,
      sfx: [[0.1, 'swish', 0.4], [tWa, 'rise', 0.5], [tWa + 0.4, 'ding', 0.6], [tHBO, 'pop', 0.8], [tCNN, 'pop', 0.8], [tB, 'cheer', 0.7], [tB + 0.05, 'sparkle', 0.5]],
      render(t, ctx) {
        const flagUp = ramp(t, tWa - 0.1, tWa + 0.6, ease.out);
        const cheer = t > tB;
        // Ellison on the catwalk (tower coordinates: catwalk at y = 1150 - 460*0.978 = 700)
        const dv = at({ x: 720, y: CATWALK, s: 0.7 }, david({ ...idle(t, 3), face: 0.3, lookX: 0.6, lookY: -0.3, mood: 'smug', mouth: cheer ? 'grin' : 'smirk', armL: cheer ? 'cheer' : 'hip', armR: cheer ? 'cheer' : 'point' }));
        // HBO and CNN signs on the soundstages (tops at about y 1000)
        let extra = '';
        const h = pop(t, tHBO, 0.35), c = pop(t, tCNN, 0.35);
        if (h > 0) extra += at({ x: 215, y: 1000, s: h }, rect(-130, -60, 260, 120, { fill: '#fbf8f0', r: 10, sw: 7 }) + hboMark(62));
        if (c > 0) extra += at({ x: 600, y: 1000, s: c }, cnnLogo(230));
        if (cheer) extra += at({ x: 720, y: CATWALK - 300 }, confettiBurst(t - tB, { n: 36, seed: 5, speed: 950, up: -Math.PI / 2, spread: 1.6 }));
        const st = { t, flag: 'paramount', flagUp, blimp: { x: 300, y: 420, s: 0.75, lights: 0 }, people: false, towerTop: dv, extra };
        const z = tween(t, 0, ctx.dur, 1.1, 1.03, ease.inOut);
        return zoomAt({ zoom: z, fx: 640, fy: 800 }, lotFrame(st));
      },
    });
  }

  // 14. loop: "And it all began the day..." The picture rewinds to the poster: the blimp backs away to the hills, the
  //     Netflix flag runs back up, the bosses are back at the table. The last frames are exactly frame 0.
  {
    const from = n.start('L14') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0.05, 'whoosh', 0.5], [0.3, 'rise', 0.3]],
      render(t, ctx) {
        const k = ramp(t, 0.05, ctx.dur - 0.45, ease.inOut);
        if (k >= 1) return zoomAt(PZ, lotFrame(posterState()));
        const st = posterState();
        st.blimp = { x: lerp(300, FAR.x, k), y: lerp(420, FAR.y, k), s: lerp(0.75, FAR.s, k) };
        st.flag = k < 0.5 ? 'paramount' : 'netflix';
        st.flagUp = k < 0.5 ? 1 - k * 2 : (k - 0.5) * 2;
        st.people = true;
        let streak = '';
        const a = Math.sin(k * Math.PI);
        for (let i = 0; i < 6; i++) { const y = (i * 330 + (1 - k) * 2600) % 1920; streak += `<rect x="0" y="${y.toFixed(1)}" width="1080" height="${(10 + 8 * (i % 3))}" fill="#ffffff" opacity="${(0.18 * a).toFixed(2)}"/>`; }
        const z = lerp(PZ.zoom + 0.06, PZ.zoom, ease.out(k));
        return zoomAt({ zoom: z, fx: PZ.fx, fy: PZ.fy }, lotFrame(st)) + streak;
      },
    });
  }
  return out;
}
