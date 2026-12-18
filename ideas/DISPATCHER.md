# Daily round (Sketchy Business)

**Since 2026-12-17 there is no dispatcher.** Owner, 2026-12-17: "remove dispatchers completely ... replace hourly
dispatchers with once a day round", "dont make them run every day on the same session otherwise they read too much
cache every time". The shared contract for all the owner's channels is `ideas/DISPATCHER.md` of
`Giuse002/Shorts_History` ("Daily rounds"); this channel's line there:

```
sketchybusiness | Sketchy Business | https://github.com/YTAnimationClaude/Channel_Business | https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2 | Sketchy Business | sketchybusiness | ideas/AUTOMATION.md | 09:13
```

- **Once a day at 09:13 Central European time** the owner's scheduled task "Round · Sketchy Business" has the shared
  "Idea Board launcher" start one fresh session on this repository: Sonnet 5.5 at medium effort, title
  `Sketchy Business · round`, tags `["idea-board-auto", "sketchybusiness"]`, prompt line `job=round`. Every round is
  a new session, so nothing reads yesterday's history.
- The round follows the `round` section of `ideas/AUTOMATION.md`: it settles and requeues cards, starts builds to
  fill every slot of the next 48 hours, starts `refill` when ideas run low and `learn` every 2 days, then starts
  every queued job itself with create_session (Opus 5.5 at high effort, at most 10 sessions a round), archives this
  channel's finished sessions and writes `meta/round` on the board.
- The owner's taps (Request changes, Approve voice, Approve & publish, Retry) wait for the next round, up to 24
  hours; to have one started at once, ask in a chat session. Under autopilot a build session carries its video
  through the voice to YouTube itself, so no video waits a day mid-way.

Retired on 2026-12-17: the hourly shared "Idea Board dispatcher" (it served this board from 2026-12-07, every 30
minutes, hourly from 02:00 to 12:00 CET, with a `check` every 4 hours and later once a day), this channel's
scheduled task **"Sketchy Business autopilot"** (05:40, 13:40 and 21:40 CET, into the session "Sketchy Business ·
autopilot clock", which started the pilot `job=auto`) and the daily `check` job; their steps are in the round.
Retired on 2026-12-07: this channel's own scheduled task "Sketchy Business dispatcher" and its "Sketchy Business
launcher" sessions. `ideas/dispatcher_plan.py` is no longer used.

To stop the automatic work: `autopilot.enabled: false` in `channel.json` or `meta/autopilot.paused: true` on the
board (the round then serves only the owner's taps); to stop the round itself, ask for the task "Round · Sketchy
Business" to be disabled.
