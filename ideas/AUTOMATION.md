# Idea Board automation (Sketchy Business)

The owner works on the [Idea Board](https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2): keep ideas, watch
drafts, approve or ask for changes (under "Autopilot" none of that is needed). Everything else is done by automatic
sessions, one fresh session per job, with this repository checked out. The board, the round and the workers write
each job into the `jobs` queue; **once a day, at 09:13 Central European time, a fresh "round" session** (Sonnet 5.5
at medium effort, title `Sketchy Business · round`, prompt line `job=round`) reads the board and the queue and
starts one worker session per job itself (job `round` below; how it is started: `ideas/DISPATCHER.md`). Owner,
2026-12-17: "remove dispatchers completely ... replace hourly dispatchers with once a day round", "dont make them
run every day on the same session otherwise they read too much cache every time". The round replaced the hourly
dispatcher, the scheduled task "Sketchy Business autopilot" (the pilot, three times a day) and the daily `check`;
their steps are in it. A job queued between two rounds (an owner's tap, a retry) is started by the next round, up to
24 hours later; to have one started at once, ask in a chat session. A worker never waits for a round to go on with
its own video: under autopilot a `build` session carries its video through the voice to YouTube ("Auto-advance").
This file is the complete instruction for those workers. `CLAUDE.md`, `ideas/IDEA_BOARD.md` and the `docs/`
pages still apply in full: the look, the scripting rules and the pipeline stay exactly as documented.

Board url: `https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2`. Title prefix: `Sketchy Business`. Tag: `sketchybusiness`.

## Rules that outrank every job

1. Free Kokoro voice for every draft. ElevenLabs credits need the owner's yes for that specific video
   (`CLAUDE.md`, standing rule 2). The `voice` steps are the only place a take is made (the `voice` job, or a
   `build` or `revise` session going on through them under autopilot), at most one per approval,
   never by a subagent, never for auditions. The owner's Approve voice tap is that yes for exactly one take of that
   video (owner, 2026-12-07; `eleven.tap_is_consent` is `true` in `channel.json`). If that flag is ever `false`
   again, the `voice` job spends nothing (see its step 1).
2. **No subagents (owner, 2026-12-19: "Remove them on sketchy", to cut Claude usage).** Every job on this channel
   (build, revise, voice, publish, learn, refill, round) does all its work in its own session: research, scenes,
   review and the gate. Never call the Agent tool or start a Workflow. (Before 2026-12-19: research, scene and
   reviewer subagents on Opus 5.5 high, about $20 a video.)
3. Nothing is published without the owner's Approve & publish tap.
4. This repository only. Keys and tokens are never written into files, commits, the board or chat.
5. Never move an idea out of `new`; never keep, drop or delete ideas. The owner decides, except the round under autopilot and the `learn` job, which has full power over ideas (owner, 2026-12-17: "whatever they want full power"; `learn`, "Full power"). Nobody deletes ideas.

## Autopilot (owner, 2026-12-17)

The owner asked in chat on 2026-12-17 for a fully automatic channel: "posting 3 vidoes a day … i dont even have to
press keep, 8 hours apart", with a check "every 3 days … to see which videos did better than others" and "full
changing powers, you can change whatever you want", always on Opus 5.5, and answered "Yes please start now and use
the metrice you have access to" to the setup session's list (one ElevenLabs take per video without a tap;
publishing without the owner's review; the public numbers only; the cards already waiting go out too).

While `autopilot.enabled` is `true` in `channel.json` (and `meta/autopilot.paused` is not `true`) this section
changes the rules above and the jobs below. With it `false`, everything works by the owner's taps as before.

"The pilot" below means autopilot's own approval (`approved_by: "autopilot"`). Since 2026-12-17 it is no longer a
job of its own (the `auto` job, three times a day, was retired with the dispatcher): the daily `round` starts builds
and settles cards, each `build` session carries its own video through the gate to YouTube ("Auto-advance"), and
`learn` reviews the numbers every 2 days.

- **Models (2026-12-17).** Every session that makes, revises, voices, publishes, learns or researches runs on Opus 5.5
  at high effort. Only the round runs on Sonnet 5.5 at medium effort (the owner's shared round contract,
  `ideas/DISPATCHER.md`): it only reads the board, starts sessions and settles cards by the plain tests of its
  steps. Every judgement about a video's content (the gate, whether the story still holds, what to change) stays in
  the Opus sessions.
- **Rule 1 and the voice tap.** The pilot's approval stands in for the owner's Approve voice tap: exactly one
  ElevenLabs take per video, about 800-900 credits, made only in the `voice` steps. Nothing else may spend credits
  (no second take, no auditions, no other voice). Before the take the `voice` steps read the account
  (`eleven.get("/v1/user/subscription")`: `character_limit - character_count`); with less than
  `autopilot.min_credits_left` plus the estimate left, they spend nothing and finish the video with the free
  Kokoro narration instead (same checks, `final-videos/<slug>.mp4`, `voice: "kokoro"` and `voice_note` (why) on the
  idea); the next round names it in `meta/round.last_summary`. Posting does not stop for credits.
- **Rule 3.** The pilot's approval stands in for the Approve & publish tap, only for a video that passed the gate.
- **Rule 5.** The round picks ideas itself and drops cards by its step 2; `learn` may keep, drop with a written reason, restore, rewrite, re-rank or add ideas, with or without autopilot (full power, owner 2026-12-17).
- **Auto-advance (2026-12-17: the same session goes on, so nothing waits a day mid-video).** A session (`build`,
  `revise`, `voice`) that would leave an idea in `voice_review` without `error` does not stop there: it `update`s
  (with `if_version`) `status: "voicing"`, `job: "voice"`, `job_requested` and `voice_approved` = now,
  `approved_by: "autopilot"`, `worker` = its own title, `worker_started` = now, and runs the `voice` steps itself
  in the same session. One that would leave it in `final_review` without `error` sets `status: "publishing"`,
  `job: "publish"`, `job_requested` and `publish_approved` = now, `approved_by: "autopilot"`, `worker` and
  `worker_started` as before, and runs the `publish` steps itself. No `jobs` document is written for these steps.
  Only if the session cannot go on (it is out of time, or a step needs a fresh container) does it end with the
  closing update of that status and queue `jobs/job-voice-slug-<slug>` or `jobs/job-publish-slug-<slug>` (as in
  "The jobs queue") for the next round. The `voice` and `publish` jobs stay for those cases, retries and the
  owner's taps. A closing update with an `error` stays in its review status: the round settles it (round step 2).
- **The gate (build step 5, and again whenever the script changes).** It runs inside the Opus session that made or
  changed the video, never in the round. Nobody watches before YouTube, so the session itself (no subagent,
  standing rule 2) re-reads `script.json`, `SOURCES.md`, the texts, the thumbnail and contact sheets of the
  finished file as a strict reviewer would, claim by claim, and must confirm all of: (a) every spoken or
  written claim is in `SOURCES.md` with a primary source or two independent ones, numbers and dates exact;
  (b) nothing unproven about a real person or company is stated as fact (allegations are worded as reports, with
  who said it), no private person is named or drawn, living people are not mocked beyond a loose caricature;
  (c) monetisation safety of `docs/CHANNEL.md`; (d) it is not a repeat; (e) the picture reaches
  `videos/001-nvidia-sega/` and every lesson in `CLAUDE.md`. Fix what it finds and run the whole check again.
  Fails twice on (a)-(d): closing update with `error` ("gate: …"), status `kept`, `job` removed; that story is
  not published. The owner's "don't worry too much about fact checking" (long-form, 2026-12-08) does not loosen
  (a) and (b) for videos nobody reviews.
- **The owner can still step in**: Request changes, Drop and Retry on the board work as before, and a card the
  owner gave feedback on is revised first and then auto-advances. To stop everything: set `autopilot.enabled` to
  `false` in `channel.json`, or `meta/autopilot.paused` to `true` on the board (any session can do it on the
  owner's word). The round then starts only the owner's taps and the jobs already queued.

## The flow on the board

| Status | Section | Who moves it on |
|---|---|---|
| `new` | To review | owner: Keep or Drop |
| `kept` | Kept | automatic: the round starts `build` (under autopilot it picks the ideas itself; otherwise when 5 kept ideas wait, or the owner taps Start now, and there is room) |
| `in_production` | In production | worker (`build`) |
| `voice_review` | **Approve voice** (free-voice draft) | owner: Approve voice, or Request changes (under autopilot the session goes on by itself) |
| `voicing` | In production | worker (`voice`): one ElevenLabs take, final video |
| `final_review` | **Final check** | owner: Approve & publish, or Request changes (under autopilot the session goes on by itself) |
| `revising` | In production | worker (`revise`), then back to the review it came from |
| `publishing` | In production | worker (`publish`) |
| `published` | Published | done |

"In the pipeline" = `in_production`, `voice_review`, `voicing`, `final_review`, `revising`, `publishing`. Limits
for **automatic builds** only: at most **18** in the pipeline until published, at most **10** being worked on at
once (`in_production`, `voicing`, `revising`, `publishing`). Cards with an `error` count toward neither limit nor
toward the supply of round step 3 (a failed card never blocks the channel). Jobs the owner starts with a tap are
never held back.

Fields besides those in `IDEA_BOARD.md`:
- Job control: `job` (`build`, `revise`, `voice`, `publish`), `job_requested`, `worker`, `worker_started`,
  `heartbeat` (optional ISO time a long job renews), `progress` (a few words shown on the card, e.g. "drawing
  scenes"), `restarts` (automatic requeues, capped at 2; the owner's Retry resets it), `queue_failed`.
- What the owner sees: `preview_url`, `thumbnail_url`, `script_text`, `yt_title`, `title_options`,
  `yt_description`, `pinned_comment`, `branch`.
- Feedback: `feedback` (`[{at, stage, text}]`, written by the board), `note_at`, `revise_from`, `changes`
  (`[{point, done, how, verified, lesson}]`), `compare_url`, `lessons_commit`, `lessons`
  (`[{feedback_at, lesson, commit}]`, appended, **never cleared**).
- Voice and publishing: `voice_approved`, `voice_take_started`, `publish_approved`, `publish_at`, `video_url`.
- **`error`** is how a session talks to the owner: plain words, shown as "Needs attention". Anything the owner
  must know or decide goes there, never only in the session's chat, which nobody reads. Neither the board nor
  the round requeues an idea that has an `error` (under autopilot the round settles it by its step 2); the owner's
  Retry clears it.

## The jobs queue

Collection `jobs`, one document per idea and job, with a fixed id: the job line with every run of characters
other than letters, digits, `_` and `-` replaced by `-` (`job=build slug=fedex-blackjack` →
`job-build-slug-fedex-blackjack`; `job=learn` → `job-learn`; `job=refill count=50` → `job-refill-count-50`;
the round itself has no document). Fields: `{title: "Sketchy Business · <job> <slug>", line: "job=<job> slug=<slug>",
status: "queued", requested: <ISO>}`. Written with `set` (read first and pass `if_version` when it exists), so a
requeue replaces the old document. The round moves it `queued` → `started` (with `session` and `started`) when it
creates the session (a document left `starting` by the old dispatcher counts as `queued`). Never queue a job whose
document is `queued` already.

What the page does, so workers read its writes right: it writes `null` for "removed"; it sets `queue_failed`
when it changed an idea for a job but could not write the `jobs` document (the round requeues those at once); it has no version check, so before requeueing it skips a job that is `queued`, `starting` for under an
hour, or `started` after the idea's `job_requested` under an hour ago; its automatic run holds a short lease on
`meta/autostart` (workers ignore that document); it merges into `meta/learn` and `meta/refill` and never
replaces them. Retry shows on a pipeline card with `error` or `queue_failed`, when nobody picked the job up 75
minutes after `job_requested`, or 4 hours after the later of `worker_started` and `heartbeat`. The page's
waits date from the hourly dispatcher (its messages say "at the next daily round" since 2026-12-17): a queued job waits for
the next daily round, and while it waits the page may requeue it (the same `queued` document again) and raise
the idea's `restarts`; the round therefore counts its own requeues in `round_restarts`, never in `restarts`. The page
also queues `jobs/job-learn` after 5 new notes or a day; that document waits until `learn` is due (round step 5).
The page also writes `running_since` into `meta/learn` and `meta/refill` whenever it is open and thinks one is due,
so the round never reads `running_since` to decide whether a learner or refill ran: only `worker_started`,
`last_run` and the round's own `last_started` count.

## How a worker starts

The worker's prompt ends with the job line: `job=<job> slug=<slug>`, or `job=learn`, `job=refill count=50`, or
`job=round` (the round follows only its own section).

1. The repository is checked out; work on `main` unless a step says otherwise.
2. Load `ArtifactData` (ToolSearch `select:ArtifactData`). Collection `ideas`, document id = slug.

Steps 3-6 are for jobs about one idea. `learn`, `refill` and `round` claim their `meta` document instead.

3. `get` the idea. Run the job only if the status matches (`build`: `in_production` with `job: "build"`;
   `revise`: `revising`; `voice`: `voicing`; `publish`: `publishing`) and `job` is that job. Refuse only if
   another worker holds **this** job: `worker_started` is newer than `job_requested` and less than 3 hours old.
   Otherwise stop and say why in one line.
4. Claim it: `update` (with `if_version`) `worker: <this session's title>`, `worker_started: <now>`,
   `updated: <now>`. If the version check fails, re-read and repeat step 3.
5. Only now set up: run `tools/setup.sh` if `.venv` or `models/kokoro-v1.0.onnx` is missing.
6. Run the job. Whatever happens, end with one **closing update** that removes `worker`, `worker_started`,
   `heartbeat` and `progress` (`{"__delete__": true}`) and sets `updated`:
   - **done:** the next status, `job` removed;
   - **an error that changes the status:** `error` in plain words, the new status, `job` removed;
   - **an error that keeps the status:** `error` in plain words; status and `job` stay.
   During long work, `update` `progress` and `heartbeat` now and then.

## Jobs

### build: make the free-voice draft

1. **Not a repeat.** Read `videos/CATALOG.md` and, if YouTube is connected, run `ideas/youtube_uploads.sh`. If
   the same story is already on the channel: closing update with `error` ("already published as …"), status
   `kept`, `job` removed. Stop. Under autopilot also stop the same way, with `error` ("news: …"), when later news
   has overtaken the story (this judgement was the pilot's; since 2026-12-17 it is made here, on Opus, not in the
   Sonnet round). Before any drawing, search today's news for the hook's and the summary's key fact, above all every
   record or superlative ("biggest", "first", "only", "record"): if a newer event has broken the record, the story
   goes on only if it still works with the record dated ("then the biggest ever"), never as a present record;
   otherwise it stops here with `error` ("news: …"). (Learn
   2026-12-20: spacex-75-billion-ipo was drawn in full and then failed the gate twice because Anthropic's November
   2026 IPO had become the biggest ever; a check at this step costs minutes, a failed draft a whole session.)
2. **Branch** `short-<slug>` from the latest `main` (`git fetch origin main`). Read "Learned from the owner's
   feedback" in `CLAUDE.md` and `ideas/FEEDBACK_LOG.md`: every lesson applies. The idea's `summary`, `hook`,
   `reveal`, `caution`, `source_url` and the owner's `note` are the brief.
3. **Make the video** in `videos/<slug>/` exactly as `docs/PIPELINE.md` says, steps 1-5, all in this session (no subagents, standing rule 2): research →
   `SOURCES.md` (every claim verified; if the key fact does not hold, closing update with `error` saying what
   failed, status `kept`, `job` removed, and stop); `script.json` by `docs/SCRIPTING.md` (the first line is the
   idea's hook, unless it breaks "Hooks" in `ideas/IDEA_BOARD.md` as it stands today, e.g. it opens on a date or
   holds the famous name back: then rewrite it by those rules, true and without the payoff, and `update` the card's
   `hook` with the new line (learn 2026-12-20: two cards' old date-first hooks went out unchanged); 45-52 s; loop line); free voice with `tools/tts.py`; `cast.js`, `scenes/`, `video.js` by
   `docs/STYLE.md`, `docs/ENGINE.md` and `docs/SCENE-BRIEF.md`; the review loop with stills, previews and the
   gate's own check; `tools/build.sh videos/<slug>`. New props and sets for this video go in
   `videos/<slug>/props/`, not in `engine/`: a video branch never changes `engine/`, `tools/`, `docs/` or
   `ideas/` (parallel workers would collide; shared changes reach `main` only as lessons, see `revise` step 6).
   `videos/001-nvidia-sega/` is the quality bar: sets with depth and detail, characters alive, events on the
   words. A draft that does not reach it is not finished.
4. **Texts and thumbnail.**
   - Title: under 40 characters, on a pattern from `docs/CHANNEL.md`, true, not giving away the payoff; two
     alternatives.
   - Description: one sentence of story, a blank line, then one line of 3-5 hashtags (`#shorts #business` plus
     the company). No source list and no disclaimer line (owner's feedback; see `CLAUDE.md`).
   - Pinned comment: one or two sentences adding a sourced fact the video did not say. No question, no call to
     action. (Nobody can pin it automatically; the owner pastes it in YouTube Studio.)
   - Thumbnail: a composed picture of its own (see "Thumbnails" in `CLAUDE.md`): the main players face to face with the
     key object between them, sides shown by small picture signs such as table flags, no extra text. Draw it in
     `videos/<slug>/thumbnail.js`, `node tools/render.cjs videos/<slug> --entry thumbnail.js --stills 0`, then convert
     `build/stills_thumbnail/s_000.png` to `videos/<slug>/thumbnail.jpg` (1080x1920, under 2 MB). Look at it at phone size.
   - `videos/<slug>/post.json` (format in `publish/README.md`) with `"approved": false` and a provisional
     `publish_at` (the next free slot as in `publish` step 1, not reserved); `videos/<slug>/upload.md` with the
     title options and the pinned comment. Run `python3 publish/publish.py check`.
5. **Check the finished file**: frame 0 works as a poster; last frame equals first; 45-52 s (never over 59);
   nothing important in the caption band or under the Shorts UI; on-screen text matches `SOURCES.md`; about
   -14 LUFS; every lesson in "Learned from the owner's feedback". Fix and rebuild until all pass.
6. **Review copy**: `ffmpeg -i videos/<slug>/<slug>.mp4 -vf scale=720:-2 -c:v libx264 -crf 26 -preset veryfast
   -c:a aac -b:a 128k -movflags +faststart preview.mp4` (under 15 MB). Upload it and the thumbnail to the board
   as assets (Artifact tool: `url` = the board url, `file_path`, `asset: true`); use the returned urls.
7. Commit and push the branch (`videos/<slug>/` without `build/`; the MP4 is not committed on draft branches).
   Closing update: `status: "voice_review"`, `preview_url`, `thumbnail_url`, `branch: "short-<slug>"`,
   `script_text` (the caption text of every line joined, `*` removed), `yt_title`, `title_options`,
   `yt_description`, `pinned_comment`, `job` removed. Under autopilot: the gate first, then auto-advance: this same
   session goes on with the `voice` steps and then the `publish` steps ("Autopilot", "Auto-advance").
8. Last message, one line: "<title> is ready for voice approval on the board." (under autopilot: "<title> is
   scheduled for <slot>.", or the error).

### revise: apply the owner's feedback

Every point gets done, or gets a clear reason why not. Nothing is skipped silently.

1. Read the last entry of `feedback`, `revise_from`, and the earlier entries (never undo an earlier fix). Check
   out the idea's `branch`, then `git fetch origin main && git merge origin/main` (conflicts outside
   `videos/<slug>/` resolve in favour of `main`). Read "Learned from the owner's feedback" in `CLAUDE.md`.
2. Split the feedback into points and write them to the idea at once: `changes: [{point, done: false}]`.
3. Handle each point by kind: **thumbnail** (re-render, upload, `thumbnail_url`); **text** (title, description,
   pinned comment: `post.json`, `upload.md` and the idea's fields; no new render); **picture** (fix the scene
   code, never the rendered file; a timestamp refers to the review copy, so find the line and word from
   `build/timings.json`; with no timestamp, fix every scene where the problem shows; make a BEFORE / AFTER
   sheet from the old review copy and the new file with ffmpeg `hstack`, upload it, set `compare_url`);
   **script or voice** (`script.json`: words, `say`, `pronounce`, `gap`, `speed`); **open requests** ("more
   exciting"): turn each into concrete changes and list each as its own row.
4. For every point set `done: true` and `how`, or `done: false` and `how` = why not. Set `verified: false` on
   fixes that stills cannot confirm (motion, sound, timing feel).
5. Voice and render. If `revise_from` is `final_review` and `script.json` changed in any way, the approved take
   no longer matches: when only caption text or timing fields changed, re-cut the same take for free
   (`HISTORY_ID=<id from narration/timings.json> .venv/bin/python tools/tts_eleven.py videos/<slug>`); when the
   spoken words changed, remove `videos/<slug>/narration/`, rebuild with the free voice and go back to
   `voice_review`. **Never a new ElevenLabs generation in this job.** Rebuild, run the checks of build step 5,
   upload a new review copy, and for `final_review` replace `final-videos/<slug>.mp4` on the branch. Commit, push.
6. **Every point becomes a lesson for future jobs.** Write the general lesson ("the sign at 0:12 is too small"
   becomes "signs and labels are readable at phone size") into `CLAUDE.md`, "Learned from the owner's
   feedback", or sharpen an existing line; where it is a default in `engine/` or `tools/`, change the default
   and name it in that section. Add one line to `ideas/FEEDBACK_LOG.md`. Lessons go to `main` only, through a
   worktree (`git worktree add <scratchpad>/main-rules origin/main`, edit, commit "Learned from feedback
   (<slug>): …", `git push origin HEAD:main`; on rejection fetch, reset the worktree to `origin/main`, redo).
   Record `changes[].lesson` (or "none: <why>"), `lessons_commit`, and **append** `{feedback_at, lesson, commit}`
   to `lessons`. Limits as in `learn`.
7. Closing update: `status: <revise_from, or voice_review as in step 5>`, new `preview_url` (if any), `changes`,
   `compare_url`, `script_text`, the text fields, `thumbnail_url`, `lessons_commit`, `lessons`, `job` removed.
   Under autopilot: auto-advance in this same session (after the gate again if `script.json` changed).

### voice: one ElevenLabs take, then the final video

An approval covers exactly one take of this video. Only the main session of this worker runs these commands; no
subagent. Started by the round for the owner's Approve voice tap, a retry, or a card a session left waiting; under
autopilot a `build` or `revise` session runs these steps itself ("Auto-advance").

1. **Before any credit is spent:** if `eleven.tap_is_consent` in `channel.json` is not `true`: generate nothing.
   Run `DRY_RUN=1 .venv/bin/python tools/tts_eleven.py videos/<slug>` for the estimate, then closing update with
   `error` ("Voice approved on the board. An ElevenLabs take of this video costs about <N> credits and needs
   your yes in chat: tell Claude in a session on this repository 'yes, ElevenLabs take for <slug>'."), status
   `voice_review`, `job` removed. Stop. (A chat session that gets that yes runs steps 2-5 itself, by hand.)
   Under autopilot a `voice_approved` with `approved_by: "autopilot"` counts as the tap; check the credits left
   first (see "Autopilot"). If `channel.json` has no `eleven.voice_id`, closing update with `error` ("No
   ElevenLabs voice has been chosen for this channel yet. Tell Claude in chat which voice to use, then tap
   Approve voice again."), status `voice_review`, `job` removed. Stop. Otherwise check out the `branch`, merge
   `origin/main`, read the lessons. If a lesson merged since the draft changes the spoken words: do not
   generate; apply it, rebuild with the free voice, upload a new review copy, closing update `voice_review`
   with a `changes` row. Stop.
2. **Double-spend guard.** If `voice_take_started` is at or after `voice_approved`, a take may already exist: do
   not generate. Look in the history (free): `eleven.get("/v1/history?page_size=100&voice_id=<voice_id>")` from
   `tools/eleven.py`, for exactly this text (`DRY_RUN=1 .venv/bin/python tools/tts_eleven.py videos/<slug>`
   prints it) made after `voice_take_started`. Found: use `HISTORY_ID=<id>` in step 3. Not found: closing
   update `voice_review`, `job` removed, `error` ("A take may already have been paid for this approval but it
   is not in the ElevenLabs history; tap Approve voice again to pay for a new take"). Stop.
3. Print the estimate (`DRY_RUN=1 …`). `update` the idea with `voice_take_started: <now>` just before the call,
   then run **once**: `ELEVENLABS_CONSENT=yes .venv/bin/python tools/tts_eleven.py videos/<slug>`. It prints the
   take's history id at once and saves `videos/<slug>/narration/` (`narration.wav`, `timings.json` with
   `history_id`, `script.sha1`). If anything fails after the take was made, never run it with consent again:
   re-cut for free with `HISTORY_ID=<id>`. Note the credits in `upload.md`.
4. Read the "heard:" line and listen-check by transcript. A real problem (wrong or garbled word, over 59 s
   even after the tool's tempo step): no second take; closing update `voice_review`, `job` removed, `error`
   (the problem; "tap Approve voice again to pay for a new take, or Request changes"). Under autopilot: first
   re-cut the same take for free (`HISTORY_ID`); if the problem is in the take itself, finish with the free
   Kokoro narration as in "Autopilot" and note it on the idea. Still no second take.
5. `tools/build.sh videos/<slug>` (it uses `narration/` while `script.json` is unchanged and stops if it
   changed). Run the checks of build step 5, upload a review copy, commit the final file to the branch as
   `final-videos/<slug>.mp4` with `narration/` and `upload.md`. Push. Closing update: `status: "final_review"`,
   `preview_url`, `changes` and `compare_url` removed, `job` removed. Under autopilot: auto-advance, in this same
   session, to the `publish` steps.

### publish: schedule it on YouTube

Started by the round for the owner's Approve & publish tap or a retry; under autopilot the session that finished
the final video runs these steps itself ("Auto-advance").


0. **Is YouTube connected?** `publish/config.json` must have `youtube.channel_id`. If it is empty: closing
   update with `error` ("YouTube is not connected for this channel yet (publish/README.md, one-time setup).
   The final video is on branch short-<slug> as final-videos/<slug>.mp4. Tap Retry once it is connected."),
   status and `job` kept. Stop. If `main` already has `videos/<slug>/post.json` with `"approved": true` or a
   `published.json`, keep its `publish_at` and go to step 4, unless its `published.json` shows
   `youtube.needs_new_slot` (YouTube's daily upload limit held it past its slot) or `youtube.slot_conflict` (another
   video holds the slot): then pick the next free slot as in step 1, reserve it (removing this slug's old entry),
   change only `publish_at` in that `post.json` on `main` (commit "New slot for <slug>: <publish_at>", push) and
   go to step 4.
1. **Slot.** The next free slot among `slots` in `channel.json` (Central European time, `Europe/Berlin`; skip a
   slot less than 30 minutes away; compare instants, not clock text). Taken when: the channel has a video
   published or scheduled then (`ideas/youtube_uploads.sh`, dates in UTC); a `post.json` on `main` has that
   `publish_at`; or `meta/schedule.reserved` (`[{slot: <UTC ISO>, slug}]`) holds it for another video. Reuse
   this slug's own reservation when still valid. Reserve with `if_version`; drop entries older than a week.
2. **Stage**: `git fetch origin short-<slug>`, `git show FETCH_HEAD:final-videos/<slug>.mp4 > <scratchpad>/<slug>.mp4`,
   then `publish/stage_media.sh <slug> <scratchpad>/<slug>.mp4` (branch `media/<slug>`).
3. On `main`: add the whole `videos/<slug>/` folder from the branch (`git checkout FETCH_HEAD -- videos/<slug>`;
   no MP4, no `build/`), set `"approved": true` and the real `publish_at` in `post.json`, add the row to
   `videos/CATALOG.md`, run `python3 publish/publish.py check`, commit, push. The workflow uploads the video
   and YouTube releases it at the slot.
4. Wait for `videos/<slug>/published.json` on `main` to show `youtube.done` (`git fetch` every 30 s, up to 90
   minutes: the hub uploads one video after another when many arrive together). Then closing update:
   `status: "published"`, `video_url`, `publish_at`, `job` removed. If `youtube.thumbnail` starts with "refused":
   also `error` ("Published, but YouTube did not take the thumbnail: …; set it in YouTube Studio"). If it shows
   `needs_new_slot` or `slot_conflict`, do as step 0 says and wait again. After 90 minutes without
   `youtube.done` (or with `quota_waits`: YouTube's daily upload limit): **not an error**, the video is with the hub.
   Closing update: `status: "published"`, `publish_at`, `upload_note` ("With the hub, not confirmed yet; the daily
   round checks it"), `job` removed, no `video_url`, slot kept. The round finishes it (round step 2e).
5. If `published.json` shows the upload failed 3 times: `error` with its `last_error`, status kept, and remove
   this slug from `meta/schedule.reserved`.

### learn: every 2 days, learn from the feedback and the numbers (Opus 5.5 at high effort)

Owner, 2026-12-17: "Everyone should have a learner that every 3 days learns from feedback, also for the agents". Since 2026-12-18 it runs **every 2 days** (owner, 2026-12-18: "move the learner to every 2 days not 3").
This one job holds both the feedback learner (until 2026-12-17 queued after 5 new notes or within a day) and the
pilot's `review` of the numbers (owner, 2026-12-17: "every 3 days you do a check to see which videos did better
than others and you maybe change something to make them better you have full changing powers"); it may also improve
the agents' own instructions, this file included. Each `revise` still writes its lessons the same day; this job is
the catch-all and the look at the numbers.

Started by the round (round step 5), title `Sketchy Business · learn`, when `last_learn` (the latest of
`meta/learn.last_started`, which the round writes when it STARTS a learn session, `meta/learn.last_run` and
`meta/autopilot.last_review`, the old review's mark) is 40 hours old or more
(two days, `autopilot.learn_every_days` in `channel.json`; 40 hours, not 47.5, because the round runs once a day:
with 47.5 hours a learner due in the afternoon waited for the next morning's round, and the run of 2026-12-20 came
three days after the one before). State in `meta/learn`: `last_at` (newest
feedback handled), `last_started` (written by the round when it starts this session, so the rhythm is counted from
start to start and never slips to every 3 days), `last_run`, `running_since`, `worker`, `worker_started`,
`last_summary` (shown on the board for a week). The table of numbers and the reasoning go to `ideas/PERFORMANCE.md`.

1. **Claim.** `get` `meta/learn` (create with `set` `{}` if missing). Stop if another learn worker holds it
   (`worker_started` newer than `last_run` and under 4 hours old), or if `last_run` is under 1 hour old (then
   remove `running_since`). Otherwise `update` with `if_version`: `running_since`, `worker`, `worker_started`.
2. **Feedback.** `list` all ideas; collect each `feedback` entry with `at` > `last_at` and each `note` with
   `note_at` > `last_at`, with its slug. Read `ideas/FEEDBACK_LOG.md` and `CLAUDE.md`. For each, an entry in the
   idea's `lessons` with that `feedback_at` whose `commit` is on `main` means done. Otherwise write the lesson now as
   in `revise` step 6 and append it to `lessons`. Drop reasons teach which stories the owner does not want: write
   them as lessons marked "Ideas:" for the `refill` job. Merge rules that say the same thing; where two
   contradict, the owner's newer word wins. One entry in `ideas/FEEDBACK_LOG.md`.
3. **Numbers** (when the channel has public videos). The channel's key reads only public numbers (views, likes,
   comments); retention and swipe-away rate are not available, so read them with care.
   a. `MODE=stats ideas/youtube_uploads.sh` → one `STAT` line per video. Append a dated table to
      `ideas/PERFORMANCE.md` (slug, title, company, hook, slot, age in hours, views, likes, comments, and views
      gained since the last table), so growth between reviews can be computed.
   b. Compare only public videos at least 24 hours old, like with like (similar age, or views gained over the same
      window). Rank them; name the top and bottom third. On this channel a Short gets nearly all its views in its
      first two days (review 2026-12-20: the five videos of 7-12 December gained 0-7 views each in the 2.7 days
      after the first review), so lifetime views per hour say only how old a video is: compare views at the same
      age, and a video's total once it is 48 hours old is its result. Keep each video's views at about 24 and 48
      hours in the table (from the review nearest those ages).
   c. Say what the winners share and the losers lack: company and topic, how recent the story is, the hook's shape
      and its first three words, title pattern, thumbnail, slot, length, voice. With few videos this is a guess:
      write it as a hypothesis and test it, do not treat it as proven.
   d. **Change** whatever the evidence supports (a few strong changes beat many small ones; "Full power" below), each written as "changed X because Y,
      check on <date>": the hook and title rules, thumbnail rules, script shape and pacing, music and sound, the
      look (`docs/STYLE.md`, `engine/` defaults), which ideas come next (re-rank the board, drop weak ideas, tell
      `refill` what to look for in an "Ideas:" line), the posting times and how many videos a day, the autopilot numbers in `channel.json`. Judge each earlier change by the videos made after it:
      keep it, sharpen it, or undo it and say so.
4. **The agents' own instructions** ("also for the agents"). Read the last 2 days of `meta/round.log`, the cards'
   `error`s, `restarts`, `round_restarts` and gate failures, the `jobs` documents and the `refill` and `learn`
   summaries. Where an instruction made sessions fail, wait, repeat work or waste tokens (a step that keeps
   failing, an unclear or contradicting rule, a check that catches nothing), sharpen it where it lives: this file,
   `docs/PIPELINE.md`, `docs/SCENE-BRIEF.md`, `.claude/skills/`, `tools/` defaults. As many such changes as
   needed, each a dated line in `ideas/PERFORMANCE.md` ("agents: changed X because Y").
5. **Write it on `main`**: each rule where it lives; feedback lessons under "Learned from the owner's feedback" and
   number changes as one dated line each under "Learned from the numbers" in `CLAUDE.md` (with the numbers behind
   it). Commit ("Learn <date>: …"), push (on rejection fetch, rebase, redo).
6. `update` `meta/learn`: `last_at`, `last_run`, `last_summary` (two or three plain sentences for the owner: what
   was learned from the feedback, what the numbers say, what changed); remove `running_since`, `worker`,
   `worker_started`. On failure still write `last_run`, remove those three, keep `last_at`, and put the reason in
   `last_summary`.

**Full power (owner, 2026-12-17: "the learner should change anything at any tume so all the videos ideas also if that is the case that its decided by it whatever they want full power").** This replaces the earlier limits and the "Not open to change" list. At any run the learner may change anything about future videos and the board, on the feedback, the numbers or its own judgement, with or without autopilot: the rules, format, look (`INK`, palette `C`, the bean rig and the rest of `docs/STYLE.md`), voice, pace, length, hooks and titles, thumbnails, descriptions, the posting times and videos per day, the autopilot numbers in `channel.json`, the round's numbers and thresholds (the 18 / 10 limits, sessions per round, the gate's procedure, this job's rhythm), its own and every agent's instructions (this file and its "Rules that outrank every job", `CLAUDE.md` and its standing rules, `docs/`, `.claude/skills/`, `tools/` and `engine/` defaults); and the ideas themselves: re-rank, rewrite (`title`, `hook`, `summary`), keep, restore, drop with a written reason (`status: "dropped"`, `dropped_by: "learn"`, `drop_reason`, `decided`, `updated`, with `if_version`) or add new ones. Videos not yet scheduled follow a change from their next step; an instruction the owner gives in chat after a run wins over that run's changes. **The only limits (safety floor):** never write keys, tokens or secrets anywhere; never edit `published.json`, `publish/` or `.github/` (the shared publishing hub); never touch a video already published or scheduled on YouTube (no deleting or re-uploading either); never more than one ElevenLabs take per video and no other credit use; never more subagents than the owner allowed (2026-12-19: none on this channel, to cut Claude usage) (the learner itself never calls ElevenLabs); nothing against YouTube's policies (no misleading metadata: a hook, title or thumbnail the video does not back up; no harassment: nothing unproven about a real person or company stated as fact, no private person named or drawn, the gate's points (a) and (b) in substance). Ideas are dropped, never deleted, so `refill` never repeats them. The round's start time and model are set by the owner's shared launcher in another repository, which serves every channel: a change to them goes into `last_summary` as a request.

### refill: research new ideas when To review runs low

Started by the round (round step 4): when 50 or fewer ideas wait in To review (under autopilot: when few eligible
ideas remain), and `meta/refill` shows no run in 24 hours (round step 4). State in
`meta/refill`: `running_since` (also written by the page; not read by the round), `last_started` (written by the
round when it starts the session), `last_run`, `added`, `worker`, `worker_started`, `last_summary`.

0. **Claim** as in `learn` step 1 (holding window 6 hours).
1. **Know everything that exists**: the whole board (every status), `videos/CATALOG.md`, and
   `ideas/youtube_uploads.sh` if YouTube is connected. Same company and same story is a repeat.
2. **Learn the owner's taste**: compare kept, starred and published with dropped; read notes, feedback and the
   "Ideas:" lessons. Write three or four lines of what they like and dislike.
3. **Research in this session** (no subagents, standing rule 2), area by area, four or five areas (for example:
   technology and games; food, retail and consumer brands; cars, transport and space; entertainment, media and
   finance; older industrial giants and international brands), about 20 candidates each. Give each the taste
   notes, the full list of what exists, `docs/CHANNEL.md`, `docs/SCRIPTING.md` and "What makes an idea fit this
   channel" and "Hooks" from `ideas/IDEA_BOARD.md` in mind. Write every field of `IDEA_BOARD.md` for each.
   Owner, 2026-12-07: at least three quarters of every refill are events of the last two or three years
   (search the news for them: firings, bans, lawsuits, collapses, record deals, fights with governments), mostly
   AI, chips and big tech; hooks follow "Shocking, and true" in `ideas/IDEA_BOARD.md`.
4. **Pick and check**: merge, remove repeats, check each finalist's key fact against its source, keep the best
   `count` (default 50), ranked.
   Under autopilot the new ideas get `rank` values below every idea already waiting (negative numbers, best
   lowest), so the round takes them before the older ones, and "Ideas:" lines under "Learned from the numbers" in
   `CLAUDE.md` steer the search as much as the owner's taste.
5. Write them with `batch` (`op: "set"`, `status: "new"`, `added`, `added_by: "Sketchy Business · new ideas
   <date>"`), never overwriting an existing slug.
6. `update` `meta/refill`: `last_run`, `added`, `last_summary` (one sentence: how many, the mix); remove
   `running_since`, `worker`, `worker_started`. On failure still write `last_run` and the reason.

### round: the daily round (09:13 CET; owner, 2026-12-17)

Once a day at 09:13 Central European time the owner's shared scheduled task "Round · Sketchy Business" has a fresh
session started on this repository: Sonnet 5.5 at medium effort, title `Sketchy Business · round`, prompt line
`job=round` (`ideas/DISPATCHER.md`). Owner, 2026-12-17: "remove dispatchers completely ... replace hourly
dispatchers with once a day round", "dont make them run every day on the same session otherwise they read too much
cache every time". It holds the steps of the pilot (`job=auto`, three times a day from the retired scheduled task
"Sketchy Business autopilot") and of the daily `check`, with "queue a job" become "start the session". It never
makes, voices or publishes a video itself.

**Sonnet, not Opus.** The pilot's decisions ran on Opus 5.5; in the round they run on Sonnet 5.5, so the round decides
only by the plain tests below (status, `error` text, times, counts, ranks). Every judgement about a video's content
stays in the Opus sessions: the gate and the story checks in `build` and `revise`, what to change in `learn`. A case
that fits none of the tests is left as it is and named in `last_summary`.

State in `meta/round`: `last_run`, `worker`, `worker_started`, `last_summary` (two or three plain sentences for the
owner), `log` (the last 30 summaries, `[{at, text}]`). Every board write reads the document first and passes
`if_version`. Steps marked **Autopilot** run only while `autopilot.enabled` is `true` and `meta/autopilot.paused` is
not `true`; the rest always run.

0. **Tools and claim.** ToolSearch `select:mcp__claude-code-remote__create_session,mcp__claude-code-remote__list_sessions,mcp__claude-code-remote__archive_session,ArtifactData`.
   Claim `meta/round` as in `learn` step 1, with a holding window of **12 hours** and no minimum time between
   runs: stop with one line if `worker_started` is newer than `last_run` (or there is no `last_run`) and under 12
   hours old (another round claimed it, so a round started twice never starts everything twice); otherwise
   `update` with `if_version` `worker`, `worker_started` = now (if the version check fails, re-read and decide
   again). Do not run `tools/setup.sh`: the round needs no models.
1. **Read** the whole board (`ideas`, all pages; `jobs`; `meta`), `videos/CATALOG.md`, `channel.json`,
   `ideas/youtube_uploads.sh` (dates in UTC), and once `list_sessions` (`mine: true`, `limit: 100`) for steps 2 and 7.
2. **Keep it moving.**
   a. `queue_failed` on a pipeline card without `error`: set its `jobs` document `queued` again at once and remove
      the mark.
   b. **Dead worker**: a pipeline card with `job` and `worker_started`, the later of `worker_started` and
      `heartbeat` over 6 hours old, its session (`jobs` document `session`, or the title) not running, and its
      status unchanged since. With `round_restarts` under 2: `job_requested` = now, `round_restarts + 1`, worker
      fields removed, `jobs` document `queued`. Otherwise `error` "stopped after 2 automatic restarts; tap Retry",
      `job` kept. A job that never had a worker and is still `queued` is not dead: step 6 starts it.
      **Never started**: a `jobs` document `started` over 6 hours ago, with no worker claim on its idea after
      `started` (`worker_started` missing or older than the document's `started`) and its session not running
      (refused, or left pending when too many sessions ran at once): set the document `queued` again (with
      `if_version`) and, for a job about an idea, `job_requested` = now and `round_restarts + 1` on the card (it counts
      as one try; at 2 or more, the `error` of this step instead). A `learn` or `refill` document like that is set
      `queued` again and started only by steps 4 and 5.
   c. **Autopilot: settle cards with `error`** (as the pilot did). Retry once when the error is about a timeout, a
      failed or unconfirmed upload, a slot conflict, a restart limit or a session that stopped: remove `error`,
      `auto_retries + 1`, `job_requested` = now, `jobs` document `queued`. Drop (`status: "dropped"`,
      `drop_reason` = the error, `job` and `error` removed) when the error starts with "gate:", "news:" or "already
      published", says the key fact did not hold, or the card already has `auto_retries` 1 or more; `kept` ideas with
      such an error from a failed build are dropped the same way. **Never drop a card whose video is with the hub**
      (`videos/<slug>/post.json` on `main` with `"approved": true`): its error is settled by step 2e (a held video or
      a slot conflict gets a new slot; an upload that is not confirmed yet is only waiting), or, if the hub gave up
      (3 failed attempts), it is left for the owner and named in `last_summary`. Leave anything else (an error about a
      take, credits or the ElevenLabs history, a question for the owner) and name it in `last_summary`.
   d. **Autopilot: cards left waiting**: `voice_review` or `final_review` without `error` and without `job` (a
      session that stopped before it could go on): set them up as in "Auto-advance" (`voicing` / `voice`, or
      `publishing` / `publish`, the approval fields, `approved_by: "autopilot"`, no worker fields) and set their
      `jobs` document `queued`.
   e. **Hand-offs and the schedule, one video per slot** (owner, 2026-12-08: "every channel to occupy the slots,
      always 1 slot per video"; as Follow That Dollar's round). `git pull -q origin main` first. For every video
      approved on `main` (`post.json` with `"approved": true`) that is not yet on YouTube, read its
      `published.json`:
      - `youtube.done` on a card without `video_url` (a `publish` session that stopped waiting, `upload_note`):
        `update` the card with `video_url`, `status: "published"`, `upload_note` and `error` removed.
      - `youtube.needs_new_slot` (its slot passed while YouTube's daily upload limit held it; the hub never uploads
        it public late) or `youtube.slot_conflict` (another video holds its slot): pick the next free slot exactly as
        in `publish` step 1, reserve it in `meta/schedule` (removing this slug's old entry), change only
        `publish_at` in that video's own `post.json` on `main` (commit "New slot for <slug>: <publish_at>", push;
        `git pull --rebase` and retry on a race) and write `publish_at` on the card, removing an `error` about the
        slot or the upload. Such a card is never dropped and never counted as a failure.
      - `youtube.attempts` 3 without `done`: leave it with `error` = its `last_error` for the owner.
      - Nothing yet, or `quota_waits`: it is waiting; leave it.
      Then tidy `meta/schedule.reserved` (with `if_version`): remove entries more than a day in the past. For each
      reserved slot less than 12 hours away whose video has not reached the hub (no approved `post.json` on `main`)
      and whose card has an `error`, was dropped, or has no worker running: remove that entry, and if a video is
      approved on `main` but not yet on YouTube (no `youtube.done`, no `needs_new_slot`) with a later `publish_at`,
      move the one with the latest `publish_at` into the freed slot: change only `publish_at` in its `post.json` on
      `main` (commit "Fill empty slot <publish_at> with <slug>", push), move its entry in `meta/schedule.reserved`
      and write `publish_at` on its card. Never change any other part of a `post.json`, never a `published.json`.
3. **Fill the slots.**
   **Autopilot:** supply = videos scheduled on YouTube for a future slot + `post.json` on `main` approved and not yet
   uploaded + pipeline cards without `error`. Target = every slot of the next 48 hours (`slots` in `channel.json`,
   Central European time; `autopilot.buffer_slots`, 6). Start builds for the difference, at most
   `autopilot.max_builds_per_run` (4) and within the 18 / 10 limits: `kept` ideas without `job` and `error` first
   (starred, then oldest `decided`), then `new` ideas with `rank` below `autopilot.eligible_rank_below`, lowest
   `rank` first. Skip an idea whose company is in two of the last three videos scheduled or in the pipeline.
   Each: `update` to `status: "in_production"`, `job: "build"`, `job_requested` and `decided` = now,
   `approved_by: "autopilot"`, removing `worker`, `worker_started`, `progress`, `error`; then `set`
   `jobs/job-build-slug-<slug>` `queued`.
   **Without autopilot:** if 5 or more `kept` ideas without `job` and without `error` wait, the same for them
   (starred first, then oldest `decided`, without `approved_by`), up to the free places (18 / 10).
4. **Ideas.** **Autopilot:** `autopilot.refill_when_eligible_at_most` (15) or fewer eligible ideas (`kept` without
   `error`, or `new` with `rank` below `autopilot.eligible_rank_below`). Without autopilot: 50 or fewer `new`. Either
   way only when no refill session actually started in the last 24 hours: `meta/refill.last_started` (the round's),
   `worker_started` and `last_run` (the refill worker's) all missing or over 24 hours old. The page's `running_since`
   is not read: the page writes it whenever it is open. Then set `meta/refill.running_since` and
   `jobs/job-refill-count-50` `queued` (title `Sketchy Business · new ideas`); step 6 writes `last_started` when it
   starts the session.
5. **Learner** every 2 days: when `last_learn` (the latest of `meta/learn.last_started`, `meta/learn.last_run` and
   `meta/autopilot.last_review`) is 40 hours old or more, or missing, and no learn session is running (the `job-learn` document is not
   `started` with a session still running; the page's `running_since` alone does not count): set
   `meta/learn.running_since` and `jobs/job-learn` `queued` (title `Sketchy Business · learn`); when step 6 starts
   it, it writes `meta/learn.last_started` = now (with `if_version`), so the next learner is due 2 days after this
   one STARTED, not after it finished. A `job-learn` that the page queued while it is not due stays `queued` and is
   not started.
6. **Start the sessions.** Every `jobs` document `queued` (or `starting` from the old dispatcher), in this order:
   the owner's taps and retries (`revise`, `voice`, `publish`), then `learn` (only when due) and `refill`, then
   `build`; oldest `requested` first (a due `learn` and `refill` always get their places before builds). **How
   many:** first count the account's sessions that are running now (`list_sessions`, `mine: true`, `limit: 100`:
   status running or pending), then start at most min(10, 18 − that count) new sessions this round (the account
   refuses more than about 20 at once); the rest stay `queued` for tomorrow (each round fills two days of slots, so
   one short day empties no slot; a start that was refused or left pending is requeued by step 2b). Before starting a job about an idea, check the
   idea still waits for it (its status and `job` match, as in "How a worker starts" step 3); if not, `update` the
   document to `status: "skipped"` with `skip_reason`. Each start: `create_session` with
   `source_url: "https://github.com/YTAnimationClaude/Channel_Business"`, `model: "claude-opus-5-5"`,
   `effort: "high"`, `environment_id: "env_01A9uStgp4HgreWs7kgUmLBE"`, `title` = the document's `title`
   (`Sketchy Business · <job> <slug>`), `tags: ["idea-board-auto", "sketchybusiness"]`, and as prompt the worker
   prompt below followed by the document's `line`. Then `update` the document (with `if_version`) to
   `{status: "started", session, started}`; for `learn` and `refill` also `update` `meta/learn` or `meta/refill`
   with `last_started` = now. Never a placeholder, test or empty prompt; if `create_session` fails (too many
   sessions), start nothing more, leave the documents `queued` and name it in `last_summary`.
7. **Archive.** From the list of step 1: `archive_session` each session whose title starts with
   `Sketchy Business · `, that is not running and was last updated over 2 hours ago (earlier rounds included).
   Never this session, never a session without the prefix (the owner's own chats).
8. **Is it really posting three a day?** From the uploads list: every slot of the next 24 hours should hold one
   video. If one is empty and nothing can reach it, say so in `last_summary` (which slot, why). Never publish two
   videos on one slot and never release a video outside the slots to catch up.
9. `update` `meta/round`: `last_run`, `last_summary` (what started, what was dropped or retried, empty slots,
   errors left for the owner), `log`; remove `worker`, `worker_started`. Last message, one line.

Worker prompt: "You are an automatic worker for the Sketchy Business channel's Idea Board. Read CLAUDE.md, then
ideas/AUTOMATION.md: it is your complete instruction; follow it exactly, together with every rule in CLAUDE.md and
the channel's skills. The repository is already checked out. Work autonomously: the owner is not watching this
session. Do not ask questions in chat; record anything the owner must decide in the idea's `error` field on the
board (for learn and refill: the meta document's `last_summary`), and end with a one-line summary. Your job: "

Retired on 2026-12-17 (owner: "remove dispatchers completely ... replace hourly dispatchers with once a day round"):
the `auto` job (the pilot) and its scheduled task "Sketchy Business autopilot", the `review` inside it (now in
`learn`), and the daily `check` job (once a day on Sonnet since 2026-12-16, every 4 hours on Opus before). Their
steps are above; `meta/autopilot` keeps only `paused` (the stop switch) and `last_review` (read by step 5).
