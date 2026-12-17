# Idea Board dispatcher (Sketchy Business)

**Since 2026-12-07 this board is served by the owner's shared "Idea Board dispatcher"**, like the other channels
(owner: "same as the others"). Its instruction and BOARDS list are in `ideas/DISPATCHER.md` of
`Giuse002/Shorts_History`; this board's line there:

```
sketchybusiness | https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2 | https://github.com/YTAnimationClaude/Channel_Business | Sketchy Business | sketchybusiness
```

It reads the `jobs` queue of the board about every 30 minutes (hourly from 02:00 to 12:00 Central European time)
and starts one fresh Opus 5.5 high session per queued job, titled `Sketchy Business · <job> <slug>`, tagged
`["sketchybusiness", "idea-board-auto"]`, with this repository and `ideas/AUTOMATION.md` as its instruction.
It also queues a `check` every 4 hours. The queue contract is unchanged (`ideas/AUTOMATION.md`, "The jobs queue").

Retired on 2026-12-07: this channel's own scheduled task "Sketchy Business dispatcher" and its "Sketchy Business
launcher" sessions (`session_01Bctgto2kB52ydb2pRBUUhW`, `session_01BctgtoWfwZvPnXX31JZLbp`); `ideas/dispatcher_plan.py`
here is no longer used. To pause this board's automatic work, ask for its line to be taken out of the shared BOARDS.

## Autopilot clock (owner, 2026-12-17)

The pilot (`job=auto` in `ideas/AUTOMATION.md`) is not started by the shared dispatcher. This channel's own
scheduled task **"Sketchy Business autopilot"** fires at 05:40, 13:40 and 21:40 Central European time into the
small session "Sketchy Business · autopilot clock", which starts one fresh worker session each time (this
repository, Opus 5.5, high effort, title `Sketchy Business · auto`, tags `["sketchybusiness", "idea-board-auto"]`,
the standard worker prompt ending `job=auto`). The jobs the pilot queues (build, voice, publish, refill) are
started by the shared dispatcher as before. To stop the autopilot: `autopilot.enabled: false` in `channel.json`
(the pilot then stops at its step 0), and disable the scheduled task.
