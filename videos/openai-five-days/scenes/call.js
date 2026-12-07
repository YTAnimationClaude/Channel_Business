// Shots on the video call: the hook (poster, L1) and the last two shots (L13 the board's tiles go dark, L14 loop back).
import { C, at, tween, ramp, pop, shake, ease, clamp, lerp, keys, zoomAt } from '../../../engine/core.js';
import { talk } from '../../../engine/character.js';
import { callFrame, CALL } from '../props/call.js';

// the poster state (frame 0 and the last frame): the board stern, the CEO smiling, the pointer resting near the bar
export const CUR0 = { x: 690, y: 1035 };
export const PZ = { zoom: 1.1, fx: 540, fy: 720 };      // poster framing (first and last frame)
export function posterState(t) {
  return {
    t, board: [0, 1, 2, 3].map(i => ({ mood: 'angry', speaking: 0 })),
    main: { mood: 'happy', mouth: 'smile' }, cursor: { ...CUR0, click: 0 }, bar: 0,
  };
}

export default function (n) {
  const out = [];
  const W_ = (from) => (id, word, nth) => n.word(id, word, nth) - from;

  // 1. hook: the call. A board member speaks (green ring). On "fired" the CEO's chair launches out of his tile;
  //    on "video" the pointer slides to the red button, on "call" it clicks and the empty tile goes dark.
  {
    const from = 0, w = W_(from);
    const tB = w('L1', 'board'), tF = w('L1', 'fired'), tV = w('L1', 'video'), tC = w('L1', 'call');
    out.push({
      id: 'hook', from,
      sfx: [[tB, 'tick', 0.5], [tF, 'whoosh', 0.9], [tF + 0.05, 'boom', 0.5], [tV, 'swish', 0.4], [tC + 0.05, 'tick', 0.9], [tC + 0.1, 'fail', 0.6]],
      render(t, ctx) {
        const st = posterState(t);
        const sp = ramp(t, tB - 0.1, tB + 0.1) * (1 - ramp(t, tF + 0.3, tF + 0.5));
        st.board[1] = { ...st.board[1], speaking: sp, talk: t > tB - 0.1 && t < tF + 0.3 ? talk(t, 3) : 0, mood: 'determined' };
        const launched = t > tF;
        const lift = launched ? ramp(t, tF, tF + 0.75, ease.in) * 1150 : 0;
        st.main = { ...st.main, mood: t > tF - 0.35 ? 'surprised' : 'happy', mouth: t > tF - 0.35 ? 'gasp' : 'smile', wide: t > tF - 0.35, lift, smoke: ramp(t, tF + 0.3, tF + 1.6, ease.out) * (launched ? 1 : 0) };
        if (t > tF + 0.1) st.board = st.board.map((b, i) => ({ ...b, lookX: 0, mood: i === 1 ? 'determined' : 'neutral' }));
        // pointer: rest -> hang-up button on "video", click on "call"
        const mv = ramp(t, tV - 0.1, tC - 0.05, ease.inOut);
        st.cursor = { x: lerp(CUR0.x, CALL.hang.x + 10, mv), y: lerp(CUR0.y, CALL.hang.y + 4, mv), click: t > tC && t < tC + 0.18 ? 1 : 0 };
        st.bar = t > tC ? 1 : 0;
        st.main.dark = ramp(t, tC + 0.05, tC + 0.25);
        const zoom = tween(t, 0, ctx.dur, PZ.zoom, PZ.zoom + 0.05, ease.linear);
        return zoomAt({ zoom, fx: PZ.fx, fy: PZ.fy }, at({ x: shake(t, tF + 0.05, 10, 0.4) }, callFrame(st)));
      },
    });
  }

  // 13. gone: the call again, days later. The CEO is back in his tile, smiling; three of the four board tiles go
  //     dark one after another on "most", "board" and "gone".
  {
    const from = n.start('L13') - 0.1, w = W_(from);
    const offs = [w('L13', 'most'), w('L13', 'board'), w('L13', 'gone')];
    out.push({
      id: 'gone', from,
      sfx: offs.map(x => [x, 'tick', 0.9]).concat([[offs[2] + 0.1, 'fail', 0.4]]),
      render(t, ctx) {
        const st = posterState(t);
        st.main = { mood: 'smug', mouth: 'smirk' };
        const order = [0, 1, 3];            // board[2] stays on
        st.board = st.board.map((b, i) => {
          const j = order.indexOf(i);
          const on = j < 0 ? 1 : 1 - ramp(t, offs[j], offs[j] + 0.12);
          return { ...b, on, mood: j < 0 ? 'neutral' : 'worried', sweat: j >= 0 ? t : 0 };
        });
        st.cursor = { x: 900, y: 1010, click: 0 };
        return zoomAt({ zoom: tween(t, 0, ctx.dur, PZ.zoom, PZ.zoom + 0.05, ease.linear), fx: PZ.fx, fy: PZ.fy }, callFrame(st));
      },
    });
  }

  // 14. loop: "It all started when..." The picture rewinds: tiles flicker back on, the CEO's smile resets and the
  //     last frames are exactly the poster (frame 0).
  {
    const from = n.start('L14') - 0.1;
    out.push({
      id: 'loop', from,
      sfx: [[0.05, 'whoosh', 0.5], [0.4, 'rise', 0.3]],
      render(t, ctx) {
        const k = ramp(t, 0.05, ctx.dur - 0.45, ease.inOut);       // 0 = end of "gone", 1 = poster
        if (k >= 1) return zoomAt(PZ, callFrame(posterState(0)));
        const st = posterState(0);
        st.main = { mood: k > 0.5 ? 'happy' : 'smug', mouth: k > 0.5 ? 'smile' : 'smirk' };
        st.board = st.board.map((b, i) => ({ ...b, on: i === 2 ? 1 : clamp(k * 3 - i * 0.6) }));
        st.cursor = { x: lerp(900, CUR0.x, k), y: lerp(1010, CUR0.y, k), click: 0 };
        // rewind streaks
        let streak = '';
        const a = Math.sin(k * Math.PI);
        for (let i = 0; i < 6; i++) { const y = (i * 330 + (1 - k) * 2600) % 1920; streak += `<rect x="0" y="${y.toFixed(1)}" width="1080" height="${(10 + 8 * (i % 3))}" fill="#ffffff" opacity="${(0.18 * a).toFixed(2)}"/>`; }
        const z = lerp(PZ.zoom + 0.05, PZ.zoom, ease.out(k));
        return zoomAt({ zoom: z, fx: PZ.fx, fy: PZ.fy }, callFrame(st)) + streak;
      },
    });
  }
  return out;
}
