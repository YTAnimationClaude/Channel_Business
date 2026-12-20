# Idea Board

**This channel's board:** [Idea Board Sketchy Business](https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2) — `https://claude.ai/artifact/Ke4psNTZSrjd81jZpEYLH2`

The board is the page where the owner reviews video ideas (Keep, ★ Priority, Drop), watches drafts, approves the
voice and the final video, and asks for changes. Sessions work on its database with the `ArtifactData` tool
(ToolSearch `select:ArtifactData`; every call takes the board's `url`). It was built on 2026-12-06 to work like
the owner's other channel boards (same stages, buttons, fields and job queue); since 2026-12-07 the page is the
owner's shared Idea Board page (owner: "same as the others"); since 2026-12-17 a daily round serves it (owner:
"replace hourly dispatchers with once a day round"), no dispatcher.

- This file: the ideas themselves.
- `ideas/AUTOMATION.md`: the automatic jobs (build, revise, voice, publish, learn, refill) and the daily `round`
  that starts them.
- `ideas/DISPATCHER.md`: how the daily round is started.
- `ideas/idea-board.html`: the page. To change it, edit the file and publish it with the Artifact tool, `url` =
  the board's url (read the artifact first in a new session), without changing `capabilities` (`{"db": {}, "assets": {}}`; `assets` lets workers upload review videos and thumbnails).

## The data

Collection `ideas`, one document per idea. The document id is the **slug** (lowercase letters, digits, dashes,
e.g. `fedex-blackjack`): it is also the video's folder `videos/<slug>/` and branch `short-<slug>`.

| Field | Written by | Meaning |
|---|---|---|
| `title` | Claude | Working title as it could appear on YouTube: under 40 characters, on a pattern from `docs/CHANNEL.md` |
| `company` | Claude | The company the video is about |
| `summary` | Claude | **Required.** 2-4 plain sentences that make the idea clear on their own: who, where, when, what happened, the key number. The owner decides from the card alone. |
| `hook` | Claude | The first spoken line, written like a title (see "Hooks") |
| `reveal` | Claude | The payoff held for the end (the card calls it "Payoff") |
| `why` | Claude | Why it can work: the pattern, or a comparable hit |
| `caution` | Claude | What is disputed or must not be said (the card calls it "Careful") |
| `source`, `source_url` | Claude | Where the main fact can be checked |
| `seconds` | Claude | Expected length (45-52) |
| `rank` | Claude | Optional; lower = more promising; To review is shown in this order |
| `added`, `added_by` | Claude | ISO time; the session that added it |
| `status` | see below | `new`, `kept`, `dropped`, the pipeline statuses of `ideas/AUTOMATION.md`, `published` |
| `priority` | owner | `true` when starred |
| `note`, `note_at` | owner (page) | Free text for Claude. **Read it before making the video.** Every note is feedback that becomes a rule. |
| `decided`, `updated` | page / Claude | ISO times |
| `error` | Claude | What the owner must know or decide; shown on the card as "Needs attention" |

**Status flow:** `new` → owner: `kept` or `dropped` → automatic: `in_production` → `voice_review` (owner: Approve
voice) → `voicing` → `final_review` (owner: Approve & publish) → `publishing` → `published`. Request changes
sends it through `revising` and back.

- Only the owner moves an idea out of `new`, and only the owner drops or restores ideas, except the round under autopilot (`ideas/AUTOMATION.md`, "Autopilot", rule 5) and the learner (job `learn`; owner, 2026-12-17: "whatever they want full power"), which may keep, drop with a written reason (`dropped_by: "learn"`, `drop_reason`), restore, rewrite, re-rank or add ideas.
- Claude sets `new` when adding ideas and the pipeline statuses as each job finishes.
- Never delete documents: the board is the record of what was considered.
- The page cannot remove a field, so it writes `null`. A `null` field counts as a missing field everywhere.

## What makes an idea fit this channel

One turning point of one famous company: a near-death moment, a lucky break, a bet-the-company gamble or a
strange origin (`docs/CHANNEL.md`, `docs/SCRIPTING.md`). The company is one a general US audience knows by name.
The story has a real number or date, a payoff that can be held for the end, pictures that can be drawn with bean
characters and drawn sets (logos redrawn by hand, no footage), and a reputable source. Prefer dated milestones over
present-tense superlatives. The research step of the `build` job verifies every claim again and writes
`SOURCES.md`; an idea's `source_url` is the starting point, not the proof.

## Hooks

The hook is the first spoken line and is written like a title: one concrete, surprising claim of about 5-12
words, with the number or detail that makes it land. No vague teasers ("then this happened"), no unknown names
before they mean something ("a student", "one brother"; famous names stay), and never the payoff itself.
Name who decides and frame the turning point as a choice or a tension, not a flat fact: what was within reach,
then the surprising decision ("Anthropic could have beaten ChatGPT to launch. It chose not to." beats "Anthropic
finished its first chatbot months before ChatGPT existed."). Two short sentences are fine. Naming the leader or
the famous rival behind the decision is good where true ("Trump's rules", not "America's rules").

**Shocking, and true (owner, 2026-12-07).** A hook has to make a stranger stop scrolling. Open on the most extreme
true fact of the story: the biggest number, the firing, the ban, the collapse, the betrayal. Put the famous name
first and state it as a clash or a reversal ("OpenAI fired its CEO. Five days later, 700 employees threatened to
quit."). No gentle scene-setting ("In 1993, three engineers..."), no flat facts without tension. The shock comes
from the fact itself, never from exaggeration, and an accusation stays an accusation.

**Famous name first, never a date first (review 2026-12-20).** The company or the famous person is in the first
three words of the hook; a hook never opens on a date or a year ("In 1995, Samsung's boss ...", "In November 2026,
Nvidia's board ..."): the year goes later in the line or into the setup. The two hooks that opened on a date sat in
the bottom third of their age group (Samsung 1,443 views at plateau, Nvidia CEO 1,223 at 30 hours), against 2,090-2,692
for "Anthropic could have ...", "Google lost half ..." and "An Nvidia engineer ...". A hypothesis on few videos,
judged again at the next review.

## Rules for every session

- **Writes need the version.** Read an idea first and pass its `version` as `if_version` on every `update`.
  Creating a new idea needs none. Up to 50 writes per `batch`.
- **No repeats.** Before adding ideas, read the whole board (every status, dropped included), `videos/CATALOG.md`
  and, once YouTube is connected, `ideas/youtube_uploads.sh`. The same company and the same story is a repeat,
  whatever the title. A dropped idea never comes back.
- **Claim before you make** (`ideas/AUTOMATION.md`, "How a worker starts").
- **Keep the board current.** Update the status the moment it changes.
