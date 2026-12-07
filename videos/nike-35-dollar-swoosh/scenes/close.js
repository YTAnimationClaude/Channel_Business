// Shots for L11-L15: bill, grew, ring, stock, loop.
import { W, H, FPS, C, INK, at, tween, ramp, keys, pop, shake, wob, rnd, text, rect, circle, ellipse, line, path, flat, rays, ease, clamp, lerp } from '../../../engine/core.js';
import { person, idle, talk } from '../../../engine/character.js';
import { confettiBurst } from '../../../engine/props/stagecraft.js';
import { mug } from '../../../engine/props/basics.js';
import { studioSet, trackSet, partySet } from '../props/sets.js';
import { invoice, swooshSketch, runningShoe, ringBox, shareEnvelope, pencil } from '../props/items.js';
import { poster } from './shared.js';
import { zcam, twinkle, speedLines, dust } from '../props/ui.js';
import { knight83, carolyn, carolyn83Cfg, colleague, students } from '../cast.js';

// a small pencil tick on a shirt/shoe/banner: always the rough sketch, never a finished logo
const tick = (s = 0.3, col) => at({ s }, swooshSketch({ p: 1, sw: 12, col }));

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 11. bill: Carolyn behind her desk holds up her invoice; it writes itself; on "$35" the total lands.
  {
    const from = n.start('L11') - 0.08, w = W_(from);
    const tBi = w('L11', 'bill'), t35 = w('L11', '$35');
    out.push({
      id: 'bill', from,
      sfx: [[tBi, 'scribble', 0.6], [t35, 'stamp', 0.8], [t35 + 0.1, 'cash', 0.6]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = studioSet({ t, pinned: 8 });
        const p = clamp(ramp(t, 0.05, t35, ease.linear) * 0.75 + (t > t35 ? 0.25 : 0));
        const cp = { ...idle(t, 2), face: 0.1, lookX: 0.3, mood: t > t35 ? 'happy' : 'neutral', mouth: t > t35 ? 'grin' : undefined, legs: false, armL: [-150, -250], armR: [150, -250] };
        s += at({ x: 540, y: 1300, s: 2.1 }, carolyn(cp));
        // desk front
        s += rect(-300, 1210, W + 600, 40, { fill: C.wood }) + rect(-300, 1250, W + 600, 400, { fill: C.woodDark, stroke: 'none' }) + line(-300, 1250, W + 300, 1250, { sw: 6 });
        s += at({ x: 900, y: 1212 }, mug({ steam: t }));
        s += at({ x: 160, y: 1200, r: 170, s: 0.7 }, pencil({}));
        // the invoice held up in front of her
        const ik = 1 + 0.08 * Math.sin(clamp((t - t35) / 0.35) * Math.PI);
        s += at({ x: 540, y: 935, s: ik, r: -2 }, invoice({ w: 500, h: 520, p, rows: [['LOGO DESIGN', ''], ['FOR B.R.S.', '']], total: '$35' }));
        return zcam({ zoom, fx: 540, fy: 820, dx: shake(t, t35, 6, 0.25) }, s);
      },
    });
  }

  // 12. grew: at a running track. Start tight on a runner's shoe with the tick ("shoes"), pull back to the
  //     runner's shirt ("shirts"), then to the whole stadium with ticks on the banners ("billboards").
  {
    const from = n.start('L12') - 0.08, w = W_(from);
    const tGr = w('L12', 'grew'), tSho = w('L12', 'shoes'), tShi = w('L12', 'shirts'), tBb = w('L12', 'billboards'), tWo = w('L12', 'world');
    out.push({
      id: 'grew', from,
      sfx: [[tSho, 'pop', 0.6], [tShi, 'pop', 0.6], [tBb, 'whoosh', 0.6], [tBb + 0.2, 'cheer', 0.6]],
      render(t, ctx) {
        // three beats with hard cuts inside the shot: shoe close-up, runner, whole stadium
        const tB = tShi - 0.12, tC = tBb - 0.1;
        const ph = t * 12;
        const runner = (x, y, sc, shirtK) => {
          const rp = { ...idle(t, 3), face: 0.6, lookX: 0.8, mood: 'determined', stride: Math.sin(ph) * 0.95, lean: 8, armL: [-110 - Math.sin(ph) * 60, -200 + Math.cos(ph) * 40], armR: [110 + Math.sin(ph) * 60, -200 - Math.cos(ph) * 40], bob: -Math.abs(Math.sin(ph)) * 10 };
          const yy = y - Math.abs(Math.sin(ph)) * 16 * sc / 1.5;
          let r = at({ x, y: yy, s: sc }, person({ ...students[0], hair: 'short', outfit: { type: 'tee', color: '#fbf8f0', print: false } }, rp));
          if (shirtK > 0) r += at({ x: x + 6 * sc, y: yy - 185 * sc, s: shirtK * sc / 1.5, r: 8 }, tick(0.42, C.red));
          return r;
        };
        if (t < tB) {
          // A: a new shoe on the track, tick pops on "shoes"
          const zoom = tween(t, 0, tB, 1.0, 1.08, ease.linear);
          let s = at({ x: 540, y: 1000, s: 1.9 }, at({ x: -540, y: -1100 }, trackSet({ t, crowd: 0 })));
          s += rect(-300, -300, W + 600, H + 600, { fill: '#fbf8f0', stroke: 'none', op: 0.12 });
          const sk = pop(t, tSho - 0.05, 0.3);
          const hop = Math.abs(Math.sin(t * 5)) * 18;
          s += ellipse(540, 1160, 380, 40, { fill: C.shadow, stroke: 'none' });
          s += at({ x: 540, y: 1150 - hop, s: 1.0, r: -3 }, runningShoe({ w: 820, col: '#fbf8f0', trim: C.blue, side: sk > 0 ? at({ s: sk * 1.2 }, tick(0.62, C.red)) : '' }));
          s += speedLines(200, 1040, 0.8, 4, 160);
          if (sk > 0) for (const [dx, dy, r, ph2] of [[-300, -330, 30, 0], [320, -360, 24, 1.4]]) s += at({ x: 540 + dx, y: 1150 + dy, s: sk * (0.7 + 0.3 * Math.sin(t * 6 + ph2)) }, twinkle(r));
          return zcam({ zoom, fx: 540, fy: 1000 }, s);
        }
        if (t < tC) {
          // B: the runner, chest close, tick on the shirt on "shirts"
          const lt = t - tB, zoom = tween(lt, 0, tC - tB, 1.0, 1.06, ease.linear);
          let s = at({ x: 540, y: 960, s: 1.6 }, at({ x: -540, y: -900 }, trackSet({ t, crowd: 0.4 })));
          s += runner(540, 1620, 2.6, pop(t, tShi, 0.3));
          s += speedLines(170, 900, 0.8, 4, 160);
          return zcam({ zoom, fx: 540, fy: 900 }, s);
        }
        // C: the whole stadium, ticks pop along the banner on "billboards"
        const lt = t - tC, zoom = tween(lt, 0, ctx.dur - tC, 1.06, 1.0, ease.out);
        const bk = (i) => pop(t, tBb + Math.abs(i) * 0.07, 0.3);
        let banner = '';
        for (let i = -3; i <= 3; i++) { const k = bk(i); if (k > 0) banner += at({ x: i * 290, y: 0, s: k }, tick(0.42, i % 2 ? C.red : INK)); }
        let s = trackSet({ t, banner, crowd: 1 });
        s += runner(540, 1470, 1.4, 1);
        s += speedLines(380, 1200, 0.8, 4, 140);
        if (t > tWo) s += at({ x: 540, y: 700 }, confettiBurst(t - tWo, { n: 40, seed: 4, speed: 1000 }));
        return zcam({ zoom, fx: 540, fy: 900 }, s);
      },
    });
  }

  // 13. ring: 1983, a small company celebration. Knight opens a ring box; on "gold" the lid opens, on "diamond" it sparkles.
  {
    const from = n.start('L13') - 0.08, w = W_(from);
    const tTw = w('L13', 'Twelve'), t83 = w('L13', '1983'), tKn = w('L13', 'Knight'), tGo = w('L13', 'gold'), tRi = w('L13', 'ring'), tDi = w('L13', 'diamond');
    out.push({
      id: 'ring', from,
      sfx: [[0.05, 'whoosh', 0.5], [t83, 'cheer', 0.4], [tGo, 'pop', 0.6], [tDi, 'sparkle', 0.9]],
      render(t, ctx) {
        const zoom = keys(t, [[0, 1.0], [tGo, 1.05], [tDi + 0.4, 1.28], [ctx.dur, 1.3]], ease.inOut);
        let s = partySet({ t });
        // cake table at the back right with a colleague
        s += at({ x: 900, y: 1290, s: 1.35 }, person(colleague, { ...idle(t, 6), face: -0.4, lookX: -0.6, mood: 'happy', mouth: 'grin', armL: t > tDi ? 'cheer' : 'hip', armR: 'hip' }));
        s += at({ x: 820, y: 1180 }, rect(-170, 0, 340, 26, { fill: '#fbf8f0', sw: 6 }) + rect(-150, 26, 300, 160, { fill: '#e9e0cc', sw: 6 }) +
          rect(-90, -80, 180, 80, { fill: '#7a4a2c', r: 10, sw: 6 }) + path('M-90,-60 q22,18 45,0 t45,0 t45,0 t45,0', { stroke: '#fbf8f0', sw: 8 }) +
          [-50, 0, 50].map(x => rect(x - 5, -120, 10, 40, { fill: C.blue, sw: 3 }) + path(`M${x},-124 q-8,-14 0,-26 q8,12 0,26 Z`, { fill: C.yellow, sw: 3 })).join(''));
        // Knight (1983) on the left holding the box out; Carolyn on the right, surprised then delighted
        const out_ = ramp(t, tKn - 0.2, tGo - 0.1, ease.out);
        const kp = { ...idle(t, 1), face: 0.45, lookX: 0.7, mood: 'happy', talk: t > tKn && t < tGo ? talk(t, 1) : 0, armL: 'hip', armR: [lerp(90, 200, out_), lerp(-200, -280, out_)] };
        s += at({ x: 300, y: 1440, s: 1.7 }, person(knight83, kp));
        const surprised = t > tGo;
        const cp = { ...idle(t, 2), face: -0.45, lookX: -0.8, lookY: 0.2, mood: surprised ? (t > tDi ? 'happy' : 'surprised') : 'neutral', mouth: surprised && t < tDi ? 'gasp' : (t > tDi ? 'grin' : undefined), wide: surprised, blush: t > tDi,
          armL: surprised ? 'face' : 'down', armR: surprised ? 'face' : 'down' };
        s += at({ x: 790, y: 1440, s: 1.7 }, carolyn(cp, carolyn83Cfg));
        const bx = 300 + lerp(90, 200, out_) * 1.7, by = 1440 + lerp(-200, -280, out_) * 1.7;
        const open = ramp(t, tGo - 0.05, tGo + 0.3, ease.back);
        if (t > tDi - 0.1) s += at({ x: bx + 30, y: by - 170 }, rays(0, 0, 60, 260, 14, '#fff2b0', t * 0.4, 0.6 * ramp(t, tDi - 0.1, tDi + 0.2)));
        s += at({ x: bx + 30, y: by + 40, s: 0.62 }, ringBox({ open, shine: t, ring: open > 0.2 }));
        if (t > tDi) for (const [dx, dy, r, ph] of [[-120, -260, 28, 0], [130, -240, 22, 1.5], [150, -60, 16, 3]]) s += at({ x: bx + 30 + dx, y: by + dy, s: pop(t, tDi, 0.3) * (0.7 + 0.3 * Math.sin(t * 7 + ph)) }, twinkle(r));
        return zcam({ zoom, fx: 560, fy: 860 }, s);
      },
    });
  }

  // 14. stock: Carolyn holds the envelope; the share certificates slide up on "stock". Confetti.
  {
    const from = n.start('L14') - 0.06, w = W_(from);
    const tEn = w('L14', 'envelope'), tNi = w('L14', 'Nike'), tSt = w('L14', 'stock');
    out.push({
      id: 'stock', from,
      sfx: [[tEn, 'swish', 0.5], [tSt, 'cash', 0.8], [tSt + 0.1, 'cheer', 0.5]],
      render(t, ctx) {
        const zoom = tween(t, 0, ctx.dur, 1.0, 1.06, ease.linear);
        let s = partySet({ t: t + 5 });
        const cp = { ...idle(t, 2), face: 0.05, lookX: 0, lookY: 0.4, mood: 'happy', mouth: t > tSt ? 'grin' : 'smile', blush: true, legs: false, armL: [-150, -180], armR: [150, -180] };
        s += at({ x: 540, y: 1500, s: 2.3 }, carolyn(cp, carolyn83Cfg));
        const outK = ramp(t, tEn, tSt + 0.1, ease.out);
        s += at({ x: 540, y: 1050, s: 1.1 + 0.08 * Math.sin(clamp((t - tSt) / 0.35) * Math.PI) }, shareEnvelope({ w: 520, h: 300, out: 0.02 + outK * 0.3 }));
        if (t > tSt) s += at({ x: 540, y: 820 }, confettiBurst(t - tSt, { n: 50, seed: 7, speed: 1200 }));
        for (const [dx, dy, r, ph] of [[-300, -420, 26, 0], [300, -440, 22, 1.8]]) s += at({ x: 540 + dx, y: 1500 - 230 * 2.3 + dy, s: pop(t, tSt, 0.3) * (0.7 + 0.3 * Math.sin(t * 6 + ph)) }, twinkle(r));
        return zcam({ zoom, fx: 540, fy: 800 }, s);
      },
    });
  }

  // 15. loop: back to the poster; the last frame equals the first frame.
  {
    const from = n.start('L15') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0, 'whoosh', 0.5]],
      render(t, ctx) {
        const end = (Math.ceil((from + ctx.dur) * FPS - 1e-6) - 1) / FPS - from;   // time of the very last frame
        const k = clamp(t / Math.max(0.01, end));
        const zoom = lerp(1.12, 1.0, ease.out(k));
        return zcam({ zoom, fx: 560, fy: 820 }, poster({ clock: Math.min(0, t - end), tagK: 0, billK: 1 }));
      },
    });
  }
  return out;
}
