# Why Samsung Burned 150,000 Phones (samsung-phone-bonfire)

Idea Board build, branch `short-samsung-phone-bonfire`.

- **Story:** Samsung's new Anycall phones (late 1994) kept failing, even the ones chairman Lee Kun-hee gave as New Year's
  gifts; more than one in ten was faulty. Lee had them recalled, and in March 1995 at the Gumi factory about 150,000
  devices were smashed with hammers and burned in front of about 2,000 workers in "Quality First" headbands. By August
  Samsung led Korea; in 2012 it passed Nokia as the world's biggest phone maker. Facts: `SOURCES.md`. Texts: `post.json`, `upload.md`.
- **Narration:** free Kokoro voice `am_michael`, speed 1.25 (draft; no ElevenLabs credits spent).
- **Length:** about 47.4 s, 136 words. 1080 x 1920, 30 fps, -14 LUFS. Last frame equals the first (loop).
- **Build:** `tools/build.sh videos/samsung-phone-bonfire`

Shots: hook, order, burn, launch, gifts, dead (`scenes/open.js`) · faulty, call, returns, gather, bands, mountain
(`scenes/mid.js`) · smash, ignite, tears, message, korea, world, loop (`scenes/close.js`). The poster picture shared by
the first and last shot is in `scenes/shared.js`. Props and sets for this video are in `props/` (`lee.js`: the chairman's
caricature and the headbanded workers; `phones.js`: phones, the pile, fire, smoke, hammer, podium; `sets.js`: the Gumi
yard, the chairman's office, the ranking hall). Lee is shown only giving the order, never at the fire (`SOURCES.md`).
The banner and headbands carry the real Korean slogans (품질은 나의 인격이요, 자존심! / 품질확보).

Revision 2026-12-08 (owner: "change the sound of the broken phones", "the writing on the headbands at 0:25 is not fully on the headband"): smashed phones now `crunch`, dying phones `fizzle` (new sounds in `tools/audio.py`); headband writing centred and clipped inside a taller band (`props/lee.js`), thumbnail re-rendered.

Review: a fresh reviewer went through the first cut; all five must-fix points (podium pass, flag under the top UI, hammer hits under the captions, stray smoke and torch at the ignition, legless figures) and most nice-to-haves were fixed.

Thumbnail: `thumbnail.js` (render with `--entry thumbnail.js --stills 0`, convert `build/stills_thumbnail/s_000.png` to `thumbnail.jpg`).
