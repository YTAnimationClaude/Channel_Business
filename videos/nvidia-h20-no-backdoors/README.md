# The Chip Nobody Trusted (nvidia-h20-no-backdoors)

Idea Board build, branch `short-nvidia-h20-no-backdoors`.

- **Title:** Nvidia's $4.5 Billion China Chip (options: The Chip Nobody Trusted · How Nvidia's China Chip Got Stuck)
- **Story:** Nvidia built the slower H20 for China under the 2023 rules; Trump's administration required a licence
  in April 2025 ($4.5 billion charge); after sales were allowed again in July, China's regulator summoned Nvidia over
  alleged backdoors, Nvidia answered "No Backdoors. No Kill Switches. No Spyware.", and the next quarter it sold zero
  H20s to China. Facts: `SOURCES.md`. Texts for YouTube: `post.json`, `upload.md`.
- **Narration:** free Kokoro voice `am_michael`, speed 1.25 (draft; no ElevenLabs credits spent).
- **Length:** about 51.6 s, 139 words. 1080 x 1920, 30 fps, -14 LUFS. Last frame equals the first (loop).
- **Build:** `tools/build.sh videos/nvidia-h20-no-backdoors`

Shots: hook, rules2023, weaker, billions, licence, charge (`scenes/open.js`) · july, summons, backdoor, track,
blogDesk, blogScreen (`scenes/mid.js`) · avoid, zero, neither, loop (`scenes/close.js`). The checkpoint picture
shared by the first and last shot is in `scenes/shared.js`. Sets and props for this video are in `props/`.

Revision 1 (owner's feedback at voice review, 2026-12-06): Trump is drawn as a loose caricature (`props/trump.js`) in the
2025 shots (hook, licence, neither); the 2023 rules shot keeps a generic official (Biden era). Date tags, name and place
tags and labels that repeated the captions were removed.

Revision 2 (owner's feedback at final check, 2026-12-06): a custom thumbnail instead of the poster frame: Trump and the
Beijing official at one table, both reaching for the H20 between them, a small table flag at each end (U.S. left, China
right). Drawn in `thumbnail.js`; render with `node tools/render.cjs videos/nvidia-h20-no-backdoors --entry thumbnail.js --stills 0`
and convert `build/stills_thumbnail/s_000.png` to `thumbnail.jpg`. The video itself did not change.
