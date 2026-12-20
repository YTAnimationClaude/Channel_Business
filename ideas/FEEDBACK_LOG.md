# Feedback log (Sketchy Business)

Every lesson taken from the owner's feedback (Idea Board, idea notes, chat), so it is applied in all future
jobs. Written by the session that received the feedback and checked by the `learn` job (`ideas/AUTOMATION.md`).
One entry per run, newest last: date, slug, the owner's words, the lesson, where it was written.

## 2026-12-06 (chat, on video 001, recorded when the board was built)
- "Captions must be straight, not slanted, in a uniform font." Lesson: captions are straight Fredoka Bold. In `engine/video.js` (`CAPTION`) and `CLAUDE.md`.
- "Characters must be higher quality and more detailed." Lesson: the detailed bean rig, version 2. In `engine/character.js` and `docs/STYLE.md`.
- The round mitten hands "look really bad". Lesson: arms are plain black lines with no hands. In `docs/STYLE.md`.
- "i like this look" (revised cut). Lesson: that look is the channel's approved style; do not change it without the owner asking.

## 2026-12-06 (Idea Board, nvidia-h20-no-backdoors, revise from voice review)
- Note: "change hook to: Trump's rules instead of america's rules". Lesson: a hook may name the leader behind the decision, only where true; otherwise the nearest true wording, explained on the card. In `CLAUDE.md`.
- "Make the American president look like Trump." Lesson: named political leaders are recognisable loose caricatures, only in shots from their term. In `CLAUDE.md` and `docs/STYLE.md` (Characters).
- "Remove extra unnecessary text like for china at 0:00, dates like OCT 2023 at 0:05, too late at 0:41, etc." Lesson: no date, name or place tags and no labels that repeat the caption; lettering only where the picture needs it. In `CLAUDE.md`, `docs/STYLE.md` (Lettering) and `docs/SCRIPTING.md`.

## 2026-12-06 (Idea Board, nvidia-h20-no-backdoors, revise from final check)
- "Change the thumbnail to a custom one where you include trump, the chinese guy at a desk with the Nvidia chip and add the two small flags, one at each side of the table." Lesson: the thumbnail is its own composed picture (main players face to face, the key object between them, sides shown by small table flags, no text), drawn in `videos/<slug>/thumbnail.js`. In `CLAUDE.md` and `ideas/AUTOMATION.md` (build step 4).
- "Remove from the description this text: Sources: … Not affiliated with the companies mentioned. Dialogue is dramatised." Lesson: a video description is one sentence of story plus the hashtags, with no source list and no disclaimer line; sources stay in `SOURCES.md`. In `CLAUDE.md`, `docs/CHANNEL.md` (Packaging) and `ideas/AUTOMATION.md` (build step 4).

## 2026-12-07 (learn job: all board feedback and notes up to 2026-12-07T01:10Z)
- Checked: the five lessons from nvidia-h20-no-backdoors (commits 09016ef, 36549b0, dbed5d4) are on `main`.
- Note on anthropic-claude-held-back: "change hook to 'Anthropic could have beaten ChatGPT to launch. It chose not to.'" (was "Anthropic finished its first chatbot months before ChatGPT existed."). Lesson: hooks name who decides and frame the decision as a tension (what was within reach, then the surprising choice), not a flat fact; two short sentences are fine. Merged with the earlier "Trump's rules" hook lesson into one rule. In `CLAUDE.md`, `ideas/IDEA_BOARD.md` (Hooks) and `docs/SCRIPTING.md`.
- No dropped ideas yet, so no "Ideas:" lessons.

## 2026-12-07 (chat, about the board's ideas)
- "The ideas in the board have weak hooks and I don't like the ideas. Include more recent things that happened and put more shocking hooks." Lesson: refills are mostly events of the last two or three years, mostly AI, chips and big tech with power, money and politics; hooks open on the most extreme true fact as a clash or reversal. Written in `CLAUDE.md` ("Ideas:" line), `ideas/IDEA_BOARD.md` (Hooks) and `ideas/AUTOMATION.md` (refill step 3). A new batch of recent ideas was researched the same day and ranked above the older ones.


## 2026-12-08 (anthropic-claude-held-back, voice review)
- "add the anthropic and open ai logos wherever you see fit". Lesson: the story's companies show their real logos, redrawn by hand in our ink style where they tell whose place or product it is; replaces the first brief's "no real logos". Written in `CLAUDE.md`, `docs/STYLE.md` (Lettering), `docs/SCENE-BRIEF.md`, `ideas/IDEA_BOARD.md`. Applied in the video: shop sign, OpenAI tower sign and kiosk badge, office plaque in the poster frame, whiteboard, thumbnail.

## 2026-12-08 (samsung-phone-bonfire, Request changes at voice review)
- "change the sound of the broken phones to something else." Lesson: broken or dying gadgets sound like `crunch` (smashed) or `fizzle` (dying), never the plain `thud` or the sad-trombone `fail`. New sound effects in `tools/audio.py`; written in `CLAUDE.md` and `docs/ENGINE.md`.
- "the writing on the headbands at 0:25 is not fully on the headband, fix it." Lesson: lettering on a band, sign or screen is centred inside its shape with a margin and clipped to it, checked at full size in every pose. Written in `CLAUDE.md` and `docs/STYLE.md` (Lettering).

## 2026-12-09 (learn job: all board feedback and notes up to 2026-12-08T20:00Z)
- Checked: both feedback entries since the last run (anthropic-claude-held-back, logos, 2026-12-08T19:56Z; samsung-phone-bonfire, broken-phone sound and headband lettering, 2026-12-08T20:00Z) have their lessons on `main` (commits 7d23d11, c0ac56c) and in the ideas' `lessons`. No new notes.
- Logged here for the history (rule already in `CLAUDE.md` and `tools/stray_check.py`, commit 6a82d71): the owner's note on two other channels' videos, "when the voice starts a new phrase, it says the first letter of the new word, like a stutter". Lesson: pauses are added or cut only in real silence found from the sound, never at the voice service's word times; the build stops when it hears a stray word piece.
- Rules re-read for duplicates and contradictions: none found (logos now in `CLAUDE.md`, `docs/STYLE.md`, `docs/SCENE-BRIEF.md` and `ideas/IDEA_BOARD.md` agree).
- No dropped ideas yet, so no "Ideas:" lessons.

## 2026-12-10 (spacex-fourth-launch, Request changes at voice review)
- "Change the animation of the tickets flying. I don't like the circles that indicate the rocket smoke" ("tickets" read as
  rockets). Lessons: smoke is never circles (ribbons, banks, one ragged cloud; `engine/props/smoke.js`); flying things
  fly along curved paths with their trail drawn behind them, and failures play out instead of sitting as static trails.
  `CLAUDE.md` and `docs/STYLE.md` (Motion).
- Second request at voice review: "Smoke still looks bad just remove it completely. Also change the sound when something
  breaks, it sounds bad". Lessons: no smoke at all, in any form (dashed flight-path lines for routes, flash star and metal
  shards for breakups; `engine/props/flight.js` replaced `smoke.js`); breakups, explosions and crashes use the new
  `breakup` sound in `tools/audio.py`, not `boom`, `thud` or `fail`. `CLAUDE.md`, `docs/STYLE.md`, `docs/ENGINE.md`.

## 2026-12-11 (learn job: all board feedback and notes up to 2026-12-10T11:31Z)
- Checked: both feedback entries since the last run (spacex-fourth-launch, 2026-12-10T11:03Z "circles that indicate the rocket smoke" and 2026-12-10T11:31Z "remove smoke completely; change the breaking sound") have their lessons on `main` (commits d23cdf3, 1014148) and in the idea's `lessons`. The first smoke lesson (ribbons instead of circles) was already replaced by the owner's newer word, no smoke at all; `CLAUDE.md`, `docs/STYLE.md`, `docs/ENGINE.md`, `engine/props/flight.js` and `tools/audio.py` agree. No new notes or drop reasons.

## 2026-12-12 (revise: nvidia-valeo-screen-share, feedback 2026-12-12T15:14Z)
- "make the nike logo look like the real thing and put it on the shoes too": posted on the Nvidia/Valeo card, which has no Nike logo, so that video was not changed (most likely meant for nike-35-dollar-swoosh; the owner was asked on the card). Lesson kept for all videos: logos look like the real mark (silhouette, proportions, colour, checked side by side at phone size) and sit on the company's products where the real ones do. `CLAUDE.md`, `docs/STYLE.md` (Lettering).

## 2026-12-14 (learn job: all board feedback and notes up to 2026-12-12T15:14Z)
- Checked: the one feedback entry since the last run (nvidia-valeo-screen-share, 2026-12-12T15:14Z "make the nike logo look like the real thing and put it on the shoes too") has its lesson on `main` (commit 5b3d0bc) and in the idea's `lessons`; `CLAUDE.md` and `docs/STYLE.md` (Lettering) agree, no duplicate or contradicting rule. No new notes and no drop reasons since then.

## 2026-12-17 (revise: nike-35-dollar-swoosh, feedback 2026-12-17T16:10Z)
- "make the nike logo look like the real thing and put it on the shoes too" (the owner's note of 2026-12-12, moved to this card): the rough grey tick became the real Swoosh silhouette, redrawn by hand (pencil in Carolyn's 1971 sketches, the finished filled mark from "It grew" on: red on the shoe, black on the shirt and banner, white on the 1983 cake, gold on the ring); a white shoe with the red Swoosh added to the thumbnail. Lesson sharpened in `docs/STYLE.md` (Lettering) and `CLAUDE.md`: place the logo on the product as the real one sits; logo-origin stories show drafts in the real silhouette; old "no real logo" cautions on idea cards are outdated.

## 2026-12-20 (learn job: all board feedback and notes up to 2026-12-17T16:10Z)
- Checked: the one feedback entry since the last run (nike-35-dollar-swoosh, 2026-12-17T16:10Z, the owner's Nike-logo note of 2026-12-12 moved to its card) has its lesson on `main` (commit de8a8f1) and in the idea's `lessons`; `CLAUDE.md` and `docs/STYLE.md` (Lettering) agree. No new notes and no drop reasons from the owner (the one drop, spacex-75-billion-ipo, was the round's after a failed fact gate, not a taste signal).
- Rules re-read for duplicates and contradictions: none found. The owner's newest standing word (2026-12-19, no subagents) is reflected in every job.
