# Performance

The `learn` job (`ideas/AUTOMATION.md`; until 2026-12-17 the pilot's `review`) appends one block here every 2 days: the numbers of every video, what
the better ones share, and the one to three changes made because of it. Only public numbers are available (views,
likes, comments); the channel's key cannot read retention or swipe-away rate.

Read the numbers with `MODE=stats ideas/youtube_uploads.sh`.

## Review 2026-12-17 (first review, 15:50 UTC)

Age counted from the release slot (Central European time). No earlier table, so no views gained yet.

| Slug | Title | Company | Hook (first line) | Slot (CET) | Age (h) | Views | Likes | Comments | Views/hour | Gained |
|---|---|---|---|---|---|---|---|---|---|---|
| openai-five-days | The Week OpenAI Almost Broke | OpenAI | OpenAI's board fired its CEO over a video call. | 2026-12-12 19:00 | 118 | 1680 | 19 | 1 | 14.3 | n/a |
| anthropic-claude-held-back | Why Anthropic Let ChatGPT Go First | Anthropic | Anthropic could have beaten ChatGPT to launch. It chose not to. | 2026-12-09 19:00 | 190 | 2685 | 49 | 1 | 14.1 | n/a |
| spacex-fourth-launch | SpaceX Was One Launch From Dying | SpaceX | SpaceX's first three rockets all failed to reach orbit. | 2026-12-11 19:00 | 142 | 1377 | 22 | 0 | 9.7 | n/a |
| samsung-phone-bonfire | Why Samsung Burned 150,000 Phones | Samsung | In 1995, Samsung's boss ordered 150,000 of his company's own phones burned. | 2026-12-09 03:00 | 206 | 1443 | 32 | 0 | 7.0 | n/a |
| nvidia-h20-no-backdoors | Nvidia's $4.5 Billion China Chip | Nvidia | Nvidia built a special chip for China... then Trump's rules blocked it. | 2026-12-07 03:00 | 254 | 33 | 1 | 0 | 0.1 | n/a |

**Ranking.** Top: OpenAI and Anthropic (about 14 views an hour, Anthropic also the most likes, 49). Middle: SpaceX.
Bottom: Samsung and the Nvidia H20 video.

**What the winners share (hypotheses, five videos only).**
- Both are AI stories of 2022-2023 with names a stranger knows in the title (OpenAI; Anthropic *and ChatGPT*), told
  as a clash or a choice. The weakest normal video is the oldest story (Samsung, 1995).
- Slot: the three 19:00 videos all beat the two 03:00 ones. Confounded with topic and with the H20 video, so not
  acted on; the autopilot now fills all three slots, which lets the next review compare them fairly.
- The Nvidia H20 video (33 views in ten days) is an outlier, not a verdict on the story: it was the channel's very
  first upload and seems never to have been pushed to viewers. Public numbers cannot say why; the owner can look
  in YouTube Studio (reach, "made for kids", restrictions) if they want to know.
- Length (52-53 s) and voice (ElevenLabs Will) are the same on all five, so they say nothing yet.
- Like rate: Samsung 2.2%, Anthropic 1.8%, SpaceX 1.6%, OpenAI 1.1%.

**Changes (judge each at the next review, 2026-12-20).**
1. Changed the title rule in `docs/CHANNEL.md` (Packaging): name the famous company and the famous rival or product
   as a clash or a choice; dropped the "Why X Started as a Y" origin pattern, because the two titles built that way
   led (14.1 and 14.3 views/hour against 7.0-9.7).
2. Ideas: recent AI and big-tech power stories first, pre-2000 classics last (CLAUDE.md, "Learned from the
   numbers"). The board's current ranking already does this, so no re-rank today.

Also noted: nothing was scheduled after 12 December, so the channel was silent for five days before the autopilot
started; this run queued four builds.
