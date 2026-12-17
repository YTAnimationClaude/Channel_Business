# Nike's $35 Logo (nike-35-dollar-swoosh)

Idea Board build, branch `short-nike-35-dollar-swoosh`.

- **Title:** Nike's $35 Logo (options: The $35 Sketch Nike Didn't Love · How a Student Drew Nike's Logo)
- **Story:** in 1971 Phil Knight's shoe company needed a logo; he hired Portland State design student Carolyn Davidson
  (whom he had overheard saying she couldn't afford an oil painting class) at $2 an hour; out of time, he picked her
  curvy checkmark ("I don't love it, but maybe it will grow on me"); her bill was $35. In 1983 he gave her a gold swoosh
  ring with a diamond and an envelope of Nike stock. Facts: `SOURCES.md`. Texts for YouTube: `post.json`, `upload.md`.
- **Narration:** free Kokoro voice `am_michael`, speed 1.25 (draft; no ElevenLabs credits spent).
- **Length:** 46.4 s, 143 words. 1080 x 1920, 30 fps, -14 LUFS. Last frame equals the first (loop).
- **Build:** `tools/build.sh videos/nike-35-dollar-swoosh`

Shots: hook, logo71, accounting, hallway, offer (`scenes/open.js`) · brief, sketching, deadline, pick, shrug
(`scenes/mid.js`) · bill, grew, ring, stock, loop (`scenes/close.js`). The poster picture shared by the first and last
shot is in `scenes/shared.js`. Sets and props for this video are in `props/`; Carolyn's long hair is drawn in `cast.js`.
The Swoosh has the real mark's silhouette (`props/items.js`, `SWOOSH`; owner, 2026-12-12): Carolyn's 1971 drawings are
pencil sketches of it (`swooshSketch`); from "It grew" on it is the finished filled mark (`swoosh`): red on the side of
the white running shoe (mirrored, hook at the toe, as on the real shoes), black on the runner's shirt and the stadium
banner, white on the 1983 cake, gold on the ring. The shoes made before the logo was picked keep their empty spot.
Thumbnail: `thumbnail.js` (Carolyn and Knight face to face, the sketch with its $35 tag between them, the white shoe
with the red Swoosh on the desk in front).

Review: a fresh reviewer went through the first cut; its must-fix points (covered face in the ring shot, static hook,
running mime, short montage beat, characters cut by the frame edge, pencil away from the board, red finished-looking
ticks on products) were fixed before delivery.
