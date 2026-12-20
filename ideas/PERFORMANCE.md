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

## Review 2026-12-20 (second review, 08:25 UTC)

Age counted from the real release time (`MODE=stats`). Gained = views since the 2026-12-17 table (64.5 hours ago).
Two videos scheduled and still private (Musk vs OpenAI, 11:00 CET today; Nvidia DGX-1, 19:00 CET today) are left out.

| Slug | Title | Company | Hook (first words) | Slot (CET) | Age (h) | Views | Likes | Comments | Views/hour | Gained |
|---|---|---|---|---|---|---|---|---|---|---|
| spirit-airlines-last-flight | Trump Tried to Buy Spirit Airlines | Spirit / Trump | Trump's team offered ... | 12-20 03:00 | 6.4 | 767 | 17 | 0 | 119.7 | new |
| anthropic-best-ai-switched-off | Why Anthropic Switched Off Its Best AI | Anthropic | Trump's government banned ... | 12-19 19:00 | 14.4 | 1297 | 8 | 0 | 90.0 | new |
| paramount-steals-warner-bros | Why Netflix Let Paramount Win | Netflix / Paramount | Netflix agreed to ... | 12-19 11:00 | 22.4 | 1065 | 16 | 0 | 47.5 | new |
| nvidia-ceo-eleven-days | Nvidia Said No. Then Trump Stepped In | Nvidia | In November 2026, ... | 12-19 03:00 | 30.4 | 1223 | 26 | 0 | 40.2 | new |
| nike-35-dollar-swoosh | Nike's $35 Logo | Nike | Nike's logo was ... | 12-18 19:00 | 38.4 | 1133 | 10 | 0 | 29.5 | new |
| nvidia-valeo-screen-share | Nvidia's Worst Screen Share | Nvidia | An Nvidia engineer ... | 12-18 11:00 (out 11:42) | 45.7 | 2090 | 30 | 0 | 45.7 | new |
| alphabet-ai-mode-half-trillion | Google vs Its Own AI | Alphabet | Google lost half ... | 12-18 03:00 (out 11:41) | 45.7 | 2237 | 30 | 0 | 48.9 | new |
| openai-five-days | The Week OpenAI Almost Broke | OpenAI | OpenAI's board fired ... | 12-12 19:00 | 182 | 1681 | 19 | 1 | 9.2 | +1 |
| spacex-fourth-launch | SpaceX Was One Launch From Dying | SpaceX | SpaceX's first three ... | 12-11 19:00 | 206 | 1378 | 22 | 0 | 6.7 | +1 |
| anthropic-claude-held-back | Why Anthropic Let ChatGPT Go First | Anthropic | Anthropic could have ... | 12-09 19:00 | 254 | 2692 | 49 | 1 | 10.6 | +7 |
| samsung-phone-bonfire | Why Samsung Burned 150,000 Phones | Samsung | In 1995, Samsung's ... | 12-09 03:00 | 270 | 1443 | 32 | 0 | 5.3 | 0 |
| nvidia-h20-no-backdoors | Nvidia's $4.5 Billion China Chip | Nvidia | Nvidia built a ... | 12-07 03:00 | 318 | 33 | 1 | 0 | 0.1 | 0 |

**The main finding: a Short lives about two days here.** The five videos of the first review gained 0-7 views each in
2.7 days. So lifetime views per hour (the first review's measure) mostly says how old a video is; from now on videos
are compared at the same age, and a video's total at 48 hours is its result (`ideas/AUTOMATION.md`, learn step 3b).

**Ranking (videos at least a day old, H20 outlier left out; totals near plateau for the 46-hour and older ones).**
Top third: Anthropic vs ChatGPT 2,692; Google vs Its Own AI 2,237 (46 h); Nvidia's Worst Screen Share 2,090 (46 h).
Middle: OpenAI 1,681; Samsung 1,443; SpaceX 1,378. Bottom third: Nvidia CEO 1,223 (30 h); Nike 1,133 (38 h); Paramount
1,065 (22 h, still young). Too young to rank: Spirit (767 in 6 hours, the fastest start yet) and Anthropic's switched-off
AI (1,297 in 14 hours, the second fastest, but the lowest like rate, 0.6%).

**What the winners share and the losers lack (hypotheses, nine comparable videos).**
- Hook opening: the three winners open on the famous name doing something ("Anthropic could have ...", "Google lost
  half ...", "An Nvidia engineer ..."). Two of the losers open on a date ("In 1995, Samsung's ...", "In November 2026,
  Nvidia's ..."), although the hook rules already ban scene-setting: both came from old cards whose hook the build copied
  unchanged.
- Story age: the one pre-2000 classic made since the first review (Nike, 1971) is the second weakest; supports the
  "recent first" rule.
- Title: mixed. Clash titles both win (Google vs Its Own AI) and lose (Nvidia Said No. Then Trump Stepped In; Why Netflix
  Let Paramount Win, still young); a blunder title without a rival also won (Nvidia's Worst Screen Share).
- Trump in the first words: the two fastest starts (Spirit, Anthropic switched off) both open on Trump or his
  government; the Nvidia CEO video names Trump only in the title and is weak. Watch at the next review, no change yet.
- Slot: no pattern (03:00, 11:00 and 19:00 each have a winner and a loser). Length 46-51 s and the voice (Will) are the
  same everywhere: no signal.
- Overall the newer videos start faster (90-120 views an hour in their first half day against about 50 before): the
  channel seems to be gaining reach from posting three a day.

**Earlier changes judged.**
1. Title rule of 2026-12-17 (famous company plus rival as a clash or choice): mixed evidence (above). Kept as it is, judged
   again on 2026-12-22.
2. Ideas, recent AI and big-tech power stories first: supported (Nike had 1,133 views at 38 hours, the three 2025-2026
   stories aged 30-46 hours averaged 1,850; the round already takes the recent ones first). Kept.

**Changes (judge on 2026-12-22).**
1. Hooks: the famous name in the first three words, never a date first (`ideas/IDEA_BOARD.md`, Hooks); builds rewrite a
   card's old hook that breaks the current rules instead of copying it (`ideas/AUTOMATION.md`, build step 3). The one
   waiting card that opened on a date was rewritten (nvidia-arm-deal-collapse), and nvidia-singapore-invoices now names
   Nvidia first.
2. Review method: compare at the same age; totals at 48 hours are the result (learn step 3b).

**Agents (2026-12-20).**
- agents: changed the learner's rhythm from 47.5 to 40 hours since the last start (round step 5, learn), and
  `autopilot.learn_every_days` from 3 to 2, because with a once-a-day round the 47.5-hour test was missed by a few hours on
  2026-12-19 and this run came three days after the last review instead of two.
- agents: build step 1 now checks today's news for the hook's record or superlative before any drawing, because
  spacex-75-billion-ipo was drawn in full and failed the gate twice when Anthropic's November 2026 IPO had become the
  record ("biggest IPO ever" no longer true).
- agents: build step 3 rewrites a card's hook that breaks today's Hooks rules (see change 1).
- Noted, not changeable here: on 2026-12-18 uploads were held by GitHub Actions billing, and the 03:00 video (Google)
  went out at 11:41 CET, one minute before the 11:00 video, as a burst. That is the publishing hub's behaviour
  (`publish/`, outside the learner's reach); the owner may want to look at it.
- Board tidy-up: musk-openai-two-hour-verdict was published with `worker`, `worker_started`, `heartbeat` and `progress`
  still on its card (its closing update missed them); removed.
