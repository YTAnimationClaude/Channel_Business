# SpaceX Was One Launch From Dying (spacex-fourth-launch)

Idea Board build, branch `short-spacex-fourth-launch`.

- **Title:** SpaceX Was One Launch From Dying (options: The Launch That Saved SpaceX · SpaceX's Last-Chance Rocket)
- **Story:** Falcon 1's first three flights (2006, 2007, 2008) failed to reach orbit: a corroded nut and a fire, a
  wobbling upper stage, a stage bump that lost three satellites and Scotty's ashes. Running on fumes, the team put
  together a fourth rocket; on 28 September 2008 it reached orbit, the first privately developed liquid-fuelled rocket
  to do it, and three months later NASA awarded SpaceX a $1.6 billion contract for 12 space station cargo flights.
  Facts: `SOURCES.md`. Texts for YouTube: `post.json`, `upload.md`.
- **Narration:** free Kokoro voice `am_michael`, speed 1.25 (draft; no ElevenLabs credits spent).
- **Length:** about 51 s, 146 words. 1080 x 1920, 30 fps, -14 LUFS. Last frame equals the first (loop).
- **Build:** `tools/build.sh videos/spacex-fourth-launch`
- **Thumbnail:** `thumbnail.js` (Musk and the NASA man with the contract, the fourth rocket lifting off between them);
  `node tools/render.cjs videos/spacex-fourth-launch --entry thumbnail.js --stills 0`, then convert to `thumbnail.jpg`.

Shots: hook, factory, island, nut, crash (`scenes/open.js`) · climb, wobble, bump, payload, fumes, build, pad4
(`scenes/mid.js`) · launch, orbit, cheer, call, contract, station, loop (`scenes/close.js`). The poster picture shared
by the first and last shot and the control-room picture are in `scenes/shared.js`. Sets and props for this video are in
`props/` (rocket, island, space, factory, control room, office).

Musk is drawn as a neutral generic figure (no caricature), as the idea's caution asked.

Revised 2026-12-10 (owner: rocket flights and smoke): smoke was redrawn as ribbons (since removed, see below); the hook replays the three failed
flights on "three rockets" (each trail rewinds, a small rocket flies it again and breaks); the crash arcs over on a
curve with its trail drawn from the nozzle; the climb leans and shudders with its exhaust streaming out of the frame.

Revised again 2026-12-10 (owner: "Smoke still looks bad just remove it completely. Also change the sound when something
breaks"): no smoke anywhere. Rockets show their flame only; the poster's three failed flights are thin dashed flight-path
lines (`flightPath`), each replayed on "three rockets" as a small rocket draws its line and breaks apart with a flash and
metal shards (`blast`, `props/rocket.js`); the pad smoke banks, exhaust ribbons, steam and grey crash clouds are gone.
Breakups (hook, reef crash, stage bump) use the new `breakup` sound, the second flight's engine cut-out `fizzle`, the red
crosses `stamp`; no `boom` or sad-trombone `fail` on a breakup.
