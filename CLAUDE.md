# Sketchy Business

**Repository (owner, 2026-12-06):** this channel lives in `YTAnimationClaude/Channel_Business`, whose GitHub secrets hold the YouTube keys of the Sketchy Business channel (`UCM3EHLarim54A89t2Qwi8Nw`, `publish/config.json`). It was moved here, with its history and branches, from `YTAnimationClaude/Business-Shorts-New`, which is no longer used: never push there.

YouTube Shorts about famous companies, in the animation style of the two videos in `reference/`. Everything
else (research, style, narration, tools, how the videos are made) is decided by the sessions working here
and written down in this repository as they go.

## The owner's standing rules (never break these)
1. **Free voice first.** Every narration is made with the free local Kokoro voice until the owner approves the
   free-voice draft (Approve voice on the Idea Board, or a yes in chat).
2. **No ElevenLabs credits without the owner's yes** for that specific use: a yes in chat, or, on the Idea Board,
   the owner's Approve voice tap, which pays for exactly one take of that video (owner, 2026-12-07). State what would be
   generated and roughly how many credits first. Subagents never call ElevenLabs.
3. **Subagents run on Opus 5.5 at high effort** (`model: "opus"`, `effort: "high"`), always. Since 2026-12-19 no
   subagents are used on this channel at all (owner: "Remove them on sketchy", to cut Claude usage;
   `ideas/AUTOMATION.md`, standing rule 2): every session does its research, scenes and review itself.
4. **This repository only.** Do not read, clone or copy from any other repository; build everything fresh. The
   one exception, approved by the owner on 2026-12-07 ("same as the others"): the board page is the owner's
   shared Idea Board page, and the board's daily round is started by the owner's shared scheduled tasks
   (`ideas/DISPATCHER.md` of `Giuse002/Shorts_History`; until 2026-12-17 the shared dispatcher).
5. Keys and tokens are never written into files, commits or chat.

**Autopilot (owner, 2026-12-17, in chat):** the channel posts by itself, three videos a day, 8 hours apart, with no
taps from the owner, and reviews its own numbers every 2 days with "full changing powers". While
`autopilot.enabled` is `true` in `channel.json`: rule 1 and 2, the pilot's approval stands in for the Approve voice
tap (exactly one ElevenLabs take per video, nothing else; free Kokoro when credits run low); "do not publish"
below, the pilot's approval stands in for Approve & publish, only after the gate. **Daily round and learner
(owner, 2026-12-17: "remove dispatchers completely ... replace hourly dispatchers with once a day round", "dont
make them run every day on the same session otherwise they read too much cache every time", "Everyone should have
a learner that every 3 days learns from feedback, also for the agents"):** a fresh `round` session at 09:13 CET
each day starts the work (it replaced the hourly dispatcher, the three-times-a-day pilot and the daily check), a
build session carries its video through the gate and the one take to YouTube in the same session, and `learn`
every 2 days (since 2026-12-18; owner: "move the learner to every 2 days not 3") learns from the owner's feedback and the numbers with **full power** (owner, 2026-12-17: "the learner should change anything at any tume so all the videos ideas also if that is the case that its decided by it whatever they want full power"): at any time it may change anything about future videos and the board, every rule in this file included (the standing rules too), every agent's instructions, the posting times and videos per day, the round's and autopilot's numbers, and the ideas themselves (re-rank, rewrite, keep, drop with a written reason, add). Its only limits are the safety floor in `ideas/AUTOMATION.md`, `learn`, "Full power": no keys or tokens anywhere; never `published.json`, `publish/` or `.github/`; never a video already published or scheduled on YouTube; never more than one ElevenLabs take per video and no other credit use; nothing against YouTube's policies (no hook the video does not back up, nothing unproven about a real person or company stated as fact). Every
session that makes, voices, publishes, learns or researches runs on Opus 5.5 at high effort; only the round, which
starts sessions and settles cards by plain rules, runs on Sonnet 5.5 at medium effort (the owner's shared round
contract). The whole arrangement, its limits and how to stop it: `ideas/AUTOMATION.md`, "Autopilot", `round` and
`learn`. What it has changed and why: "Learned from the numbers" below and `ideas/PERFORMANCE.md`.

## What this repository is (decided 2026-12-06)

The channel is **Sketchy Business** (the owner's choice on 2026-12-06; the working name before was "Napkin
Empires"): one turning point of a famous company per Short, 45-52 seconds,
hand-drawn-looking 2D cartoon, one narrator, handwritten captions. Videos are made entirely in code:
scenes are JavaScript functions that return SVG for a 1080 x 1920 frame, headless Chromium renders the
frames, Python makes the narration and synthesizes all music and sound effects, ffmpeg joins it.
No stock assets, no footage, no copied logo files (company logos are redrawn by hand, see "Learned from the owner's feedback").

| Read this | For |
|---|---|
| `docs/CHANNEL.md` | identity, topics, packaging, monetisation safety |
| `docs/SCRIPTING.md` | story shape, sentence rules, `script.json` format |
| `docs/STYLE.md` | the look: frame zones, line, colour, characters, lettering, motion |
| `docs/ENGINE.md` | API of `engine/` (core, character rig, video timeline, props) |
| `docs/PIPELINE.md` | step-by-step production, review loop, build, voice rules |
| `docs/SCENE-BRIEF.md` | the brief for whoever builds shots (the session itself; no subagents since 2026-12-19) |
| `docs/research/` | the research behind the rules |
| `ideas/IDEA_BOARD.md` | the Idea Board: link, idea fields, what fits the channel, hooks |
| `ideas/AUTOMATION.md` | the automatic jobs (build, revise, voice, publish, learn, refill) and the daily `round` that starts them |
| `ideas/DISPATCHER.md` | how the daily round is started (no dispatcher since 2026-12-17) |
| `ideas/PERFORMANCE.md` | the channel's numbers at every review and what was changed because of them |
| `publish/README.md` | the YouTube publishing hub and its one-time setup |

## Working rules for sessions

- New container: run `tools/setup.sh` first (models are not in git).
- Make a video: new folder `videos/NNN-slug/` with `script.json`, `SOURCES.md`, `cast.js`, `scenes/`, `video.js`,
  then `tools/build.sh videos/NNN-slug`. `videos/001-nvidia-sega/` is the worked example.
- Every factual claim is verified (by the session itself: no subagents on this channel since 2026-12-19) and recorded in the video's `SOURCES.md` before
  the script is final. Prefer dated milestones over present-tense superlatives.
- All picture timing comes from the narration helper (`n.start`, `n.word`), never hard-coded seconds, so a
  new voice take re-syncs the picture automatically.
- Judge by looking: render stills and previews (`tools/render.cjs`) and read the images. The first frame
  must work as a poster, the last frame must equal the first (seamless loop).
- Reuse the engine, the rig and props; draw new sets and stage new shots for every video (the channel must
  not look templated).
- The same look every time: `INK` outlines, palette `C`, the detailed bean rig, straight Fredoka Bold
  captions, Kokoro `am_michael` at speed 1.25 unless the owner has approved another voice.
- Videos started from the Idea Board follow `ideas/AUTOMATION.md`: folder `videos/<slug>/` (the idea's slug, no
  number), branch `short-<slug>`, new props in `videos/<slug>/props/`, delivery on the board.
- Do not publish, schedule or post anything. Deliver the MP4 to the owner in the session. The one path to
  YouTube is the board's `publish` steps (`ideas/AUTOMATION.md`), which run only after the owner's own Approve &
  publish tap on that video (the owner asked on 2026-12-06 for every feature of the other boards, publishing
  included; under autopilot, the pilot's approval after the gate).
- Commit to `main` and push when a video or a pipeline change is finished. `build/`, `.venv/` and `models/`
  stay out of git; the final MP4 goes in `videos/NNN-slug/` if it is under 95 MB.

## Idea Board (built 2026-12-06)

**Board:** https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2 (page source `ideas/idea-board.html`; the data lives
on the artifact). What the owner decided for it:

- It works like the boards of the owner's other channels, with every feature they have: review of ideas,
  automatic builds, Approve voice, Request changes, Final check, Approve & publish, learning from feedback,
  automatic new ideas.
- **Same as the other channels (owner, 2026-12-07: "same as the others"):** the board page is the owner's shared
  Idea Board page (copied from the other channels, set up for this board in its `BOARD` line), and the board is
  served like the other channels: since 2026-12-17 by a **daily round** (09:13 CET, `ideas/AUTOMATION.md`, `round`;
  owner: "replace hourly dispatchers with once a day round"), started by the owner's shared scheduled tasks
  (`ideas/DISPATCHER.md` of `Giuse002/Shorts_History`, key `sketchybusiness`); from 2026-12-07 to 2026-12-17 by the
  shared hourly "Idea Board dispatcher". The board keeps its two reviews: Approve voice, then Final check (both
  passed by the pilot under autopilot). The channel's own launcher and scheduled task were retired on 2026-12-07.
- Board builds run on Opus 5.5 at high effort if they reach the quality of video 001; if they do not, the owner
  decides whether to switch them to Fable 5.2 (the round starts every worker on Opus 5.5 high, `round` step 6 in
  `ideas/AUTOMATION.md`, so that would be a change there).
- Decided: (a) **the owner's Approve voice tap is the yes for exactly one ElevenLabs take of that video**
  (owner, 2026-12-07; `eleven.tap_is_consent` is `true` in `channel.json`); any other ElevenLabs use still needs a
  yes in chat (standing rule 2). (b) 2026-12-06: the channel's ElevenLabs voice is **Will** (`eleven.voice_id` in
  `channel.json`), chosen by the owner from the account's free samples. (c) 2026-12-06: the YouTube channel is
  `UCM3EHLarim54A89t2Qwi8Nw` (`publish/config.json`); its keys are this repository's GitHub secrets. (d) 2026-12-17:
  posting times are **3 videos a day, 8 hours apart**, at 03:00, 11:00 and 19:00 Central European time (`slots`
  and `autopilot.per_day` in `channel.json`; owner: "posting 3 vidoes a day … 8 hours apart").
- **One video per slot, always (owner, 2026-12-08: "every channel to occupy the slots, always 1 slot per video"):** every slot holds exactly one video and every video takes exactly one slot. The publishing hub refuses to upload a second video on a slot another video holds (`youtube.slot_conflict` in its `published.json`); give that video the next free slot. A video held by YouTube's daily upload limit keeps its slot (the hub tries again every 2 hours, earliest slot first) and is held for the next free slot if its slot passes, never released late in a burst.

## Learned from the numbers

Written by the `learn` job every 2 days (`ideas/AUTOMATION.md`; until 2026-12-17 the pilot's `review`); every build reads it. One dated line per
change: what changed, the numbers behind it, when it is judged again.

- 2026-12-17 (first review, 5 videos, public numbers only): **titles name the famous company and the famous rival or
  product as a clash or a choice** ("Why Anthropic Let ChatGPT Go First" 14.1 views/hour, "The Week OpenAI Almost
  Broke" 14.3, against SpaceX 9.7, Samsung 7.0). Rule in `docs/CHANNEL.md`, Packaging. Judged again on 2026-12-20.
- 2026-12-17: **Ideas:** recent (2022 or later) AI and big-tech power stories first; pre-2000 classics last (the two
  AI stories of 2022-2023 lead; Samsung 1995 is the weakest normal video). The board's ranking already does this; `refill`
  keeps at most one older classic in ten new ideas. Judged again on 2026-12-20.
- 2026-12-20 (second review, 12 public videos): **a Short lives about two days here** (the five videos of 7-12 December
  gained 0-7 views each in 2.7 days), so videos are compared at the same age and the total at 48 hours is the result
  (`ideas/AUTOMATION.md`, learn step 3b). Judged 2026-12-17 rules: recent stories first is supported (Nike, 1971: 1,133
  views at 38 h against an average of 1,850 for the three 2025-2026 stories aged 30-46 h), kept; the clash-title rule is mixed
  (Google vs Its Own AI 2,237, but Nvidia Said No. Then Trump Stepped In 1,223), kept and judged again on 2026-12-22.
- 2026-12-20: **hooks put the famous name in the first three words and never open on a date** (the two date-first
  hooks, Samsung "In 1995, ..." and Nvidia CEO "In November 2026, ...", are in the bottom third; the three winners open
  on the name). `ideas/IDEA_BOARD.md`, Hooks; builds rewrite an old card hook that breaks this (`ideas/AUTOMATION.md`,
  build step 3). Judged again on 2026-12-22.

## Learned from the owner's feedback

Every build, revision and voice job reads this section; the `revise` and `learn` jobs add to it
(`ideas/FEEDBACK_LOG.md` has the history). First entries: 2026-12-06, on the first cut of video 001.

- Captions must be straight, not slanted, in a uniform font. Done in the engine (`CAPTION` in `engine/video.js`).
- Characters must be higher quality and more detailed. The rig was redrawn (version 2 in `engine/character.js`).
- Hands: the round mitten hands "look really bad"; the owner wants them exactly like the reference videos
  (the owner named the source as "Crayon Capital"), which draw arms as plain black lines with no hands. All
  characters now follow that; see `docs/STYLE.md`.
- "Make the video with Fable 5.2." This session's reading: picture work on a video (rig, captions, shot
  fixes, final assembly) is done by the main session, which runs on Fable 5.2, not handed to subagents.
  No subagents are used since 2026-12-19 (standing rule 3). Ask the owner if a
  future session needs this settled differently.
- On the revised cut (straight captions, detailed rig, line arms without hands) the owner said: "i like this
  look". Treat this look as the channel's approved style. It is not the final approval of video 001 and not a
  yes to ElevenLabs credits.
- The owner then asked for an Idea Board for this channel "just like the others", to be built in a separate
  session. That replaces the first brief's "no idea boards" line for this channel. Publishing and schedules
  are still only done when the owner asks for them.
- Little text on screen (2026-12-06, nvidia-h20-no-backdoors: "remove extra unnecessary text like for china,
  dates like OCT 2023, too late, etc."). No date tags, no name or place tags with arrows, no labels or stamps
  that only repeat the caption; lettering only where the picture cannot be read without it (the key document
  or screen, the key amount once, a chart title, the product's own name). `docs/STYLE.md`, Lettering.
- Real political leaders in the story are drawn as recognisable loose caricatures (2026-12-06: "make the
  American president look like Trump"), only in shots set during their term; unnamed officials stay generic.
  `docs/STYLE.md`, Characters.
- Hooks name who decides and frame the decision as a tension, not a flat fact. Owner's notes: "Trump's rules"
  instead of "America's rules" (nvidia-h20-no-backdoors); "Anthropic could have beaten ChatGPT to launch. It chose
  not to." instead of "Anthropic finished its first chatbot months before ChatGPT existed." (2026-12-07,
  anthropic-claude-held-back). Name the decider (the leader or the company) and the famous rival, say what was
  within reach, then the surprising choice, without its outcome; two short sentences are fine. Only where it is
  true: when the owner's exact wording would be false, use the nearest true wording and say why on the idea's card.
  `ideas/IDEA_BOARD.md` (Hooks) and `docs/SCRIPTING.md`.
- Thumbnails (2026-12-06, nvidia-h20-no-backdoors: "a custom one where you include trump, the chinese guy at a desk with
  the Nvidia chip and add the two small flags"): the thumbnail is its own composed picture, not just the poster frame.
  Put the story's main players together (rivals face to face) with the key object between them, big enough to read at phone
  size, and show whose side is whose with small picture signs (table flags, colours), not with text. Draw it in
  `videos/<slug>/thumbnail.js` (same props and cast as the video) and render it with `--entry thumbnail.js --stills 0`.
- Video descriptions are short (2026-12-06, nvidia-h20-no-backdoors: the owner asked to remove the "Sources:" list and the
  "Not affiliated with the companies mentioned. Dialogue is dramatised" line): one sentence of story, a blank line, the
  hashtags. Sources live only in the video's `SOURCES.md`. `docs/CHANNEL.md` and `ideas/AUTOMATION.md` (build step 4).
- Ideas: the owner wants recent stories and shocking hooks (2026-12-07, chat: "The ideas in the board have weak hooks
  and I don't like the ideas. Include more recent things that happened and put more shocking hooks"). What the owner
  has kept and made so far is mostly AI, chips and big tech (Nvidia, OpenAI, Anthropic, SpaceX), with power, money and
  politics in the story. So a refill is mostly events of the last two or three years (firings, bans, lawsuits,
  collapses, record deals, government fights), with at most a quarter older classics, and never a gentle origin
  story ("X started as a Y") unless the hook is truly startling. Every hook must make a stranger stop: the
  biggest true number or the most extreme true act, the famous name first, stated as a clash or a reversal
  ("X fired its founder. Eleven days later it begged him back."). True wording always; shock comes from the
  fact, never from exaggeration. `ideas/IDEA_BOARD.md` (Hooks) and `ideas/AUTOMATION.md` (refill).
- **Company logos in the picture (2026-12-08, anthropic-claude-held-back: "add the anthropic and open ai logos wherever you see fit"):** this replaces the first brief's "no real logos". The story's companies show their real logos, redrawn by hand in `INK` outline in `videos/<slug>/props/logos.js`, where they tell whose place or product it is (the company's building or shop sign, the badge on its product, a plaque on its office wall), about one per company per shot, never as the channel's branding or implying endorsement. The first frame shows the main company's logo when it fits. **Logos look like the real mark (2026-12-12: "make the nike logo look like the real thing and put it on the shoes too"):** true silhouette, proportions and colour, checked side by side with the real mark at phone size, and the company's products carry it where the real ones do (the swoosh on the shoes, placed and turned as on the real product), not only the sign. An idea card's older caution against drawing the real logo no longer applies (nike-35-dollar-swoosh, 2026-12-17). `docs/STYLE.md`, Lettering.
- **Lettering sits fully on its band, sign or screen (2026-12-08, samsung-phone-bonfire: "the writing on the headbands at 0:25 is
  not fully on the headband"):** centred inside the shape with a margin, clipped to it, checked at full size in every pose.
  `docs/STYLE.md`, Lettering.
- **Broken phones and gadgets get a sound of their own (2026-12-08, samsung-phone-bonfire: "change the sound of the broken
  phones to something else"):** a smashed device uses `crunch` (plastic crack and flying bits), a dying one `fizzle`
  (crackle, buzz, falling beep); not the plain `thud` or the sad-trombone `fail`. Both are new defaults in `tools/audio.py`
  (`docs/ENGINE.md`).
- **No stutter when a new sentence starts (2026-12-08, owner on Glass Gearbox and Map Says So: "when the voice starts a new phrase, it says the first letter of the new word, like a stutter"):** no short piece of a word may be left alone before a pause. Silence is added or cut only inside the real quiet between words, found from the sound, never at the voice service's word times (they run up to 0.1 s late), and a line is never voiced with the next line's text as context (ElevenLabs `next_text`). Code default: `tools/stray_check.py`, run by `tools/build.sh` right after the narration, stops the build when it hears one; fix it by re-cutting the same take from the history (free), never a new take.
- **No smoke at all; flights shown flying (2026-12-10, spacex-fourth-launch: first "I don't like the circles that indicate
  the rocket smoke", then on the ribbon version "Smoke still looks bad just remove it completely"):** draw no smoke,
  exhaust trails, smoke banks, puffs, clouds of debris or steam, in any form. Rockets, planes and cars show their flame or
  motion lines only. Where the picture needs a past flight's route, use a thin dashed flight-path line; a breakup or crash
  is a hot flash star with metal shards flying off (`engine/props/flight.js`, which replaced `smoke.js`). Flying things
  are shown flying: a curved path, a lean into the climb, a shudder; a failure plays out (flight, then break) instead of
  sitting as a finished static picture. `docs/STYLE.md`, Motion.
- **Things breaking apart sound like it (2026-12-10, spacex-fourth-launch: "change the sound when something breaks, it
  sounds bad"):** a rocket, plane, car or machine breaking up, exploding or crashing uses `breakup` (sharp crack, short
  tight blast, metal tear, debris tinkling down), a new default in `tools/audio.py`; not the low rumbling `boom`, a plain
  `thud` or the sad-trombone `fail`. An engine cutting out uses `fizzle`. `docs/ENGINE.md`.
