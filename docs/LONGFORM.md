# Long-form videos (about 10 minutes, horizontal)

Started 2026-12-08 with `videos/long-nvidia-spy/` ("Nvidia, Singapore and the Spy Nobody Can Prove"). The owner's
instruction: rely heavily on the two reference videos in `reference/` (Crayon Capital), study their structure,
their tension points and the build-up to the key moment. This page is what that study found and how we use it.
Shorts are unchanged; everything here applies only when `script.json` has `"format": "wide"`.

## What the reference videos do (structure)

Measured on `example-1-nvidia.mp4` (14.5 min, about 2,150 words, 148 words a minute, a cut about every 5 s) and
`example-2-anthropic.mp4` (17.8 min, a cut about every 3.3 s).

1. **Cold open, 20-30 s.** One sentence that is a paradox ("This dishwasher boy built a five trillion dollar
   empire from the table of a Denny's"), two or three escalating numbers, then a threat that is NOT explained
   ("And just as he started winning, the government moved to bring him down"). That last sentence is an open loop:
   the video pays it off near the end.
2. **Black title card**, handwritten white text that writes itself. Three seconds.
3. **Chapters of 60-110 s, each built the same way:** a calm set-up, a "but", a short dialogue scene where the
   problem is said out loud by characters, a decision, and a last line that points at the next chapter
   ("There was only one problem.", "Then in Toronto, someone found it.", "Until in 2022, Washington made a phone call.").
4. **Dialogue is about a third of the running time.** Two or three characters, four to eight short lines, dry
   deadpan humour, one of them always the worried one ("I miss normal employment."). The dialogue states stakes
   in human terms (a mortgage, payroll) and repeats a phrase that returns later ("Not yet.").
5. **Clocks and counts keep tension measurable:** "six months", "one month of payroll", "six years passed",
   a percentage read out at a ceremony. A number is always the payoff of a scene, never its opening.
6. **The key moment is delayed.** Before the biggest scene the video steps sideways (a flashback, an
   explanation by analogy, a black card "Six years passed") so the viewer waits for it. The reference even puts
   its sponsor break on the cliffhanger ("I'll need a few days.").
7. **Technical ideas are one analogy each** (a CPU is one smart employee, a GPU is ten thousand interns), drawn
   as a picture, then never explained again.
8. **The antagonist arrives late and blunt** (Washington, by phone, in three lines).
9. **Ending:** a fast run of the biggest numbers, a callback to the worst moment of the first act ("a company
   that once had 30 days of cash left"), and a last line that is a quotation.

How "Nvidia, Singapore and the Spy Nobody Can Prove" maps onto it: cold open with the $23.7 billion island and the
eleven days (open loops: where did the chips go, who was the spy, why eleven days); the wall (2022 rules); the
island (the number that makes no sense); the smugglers (the trick, and "There's no evidence", planted to be
reversed); the customer (Megaspeed, the taped boxes); the delayed key moment (the spy reports, which nobody can
prove); eleven days (the clock); the hearing (the planted line reversed: "Regretfully, I do believe..."); the
ending (callback to the island; last line "nobody checked").

## What the reference videos do (picture)

- Horizontal 16:9. Thick ink outlines, bean people with line arms, fully drawn sets with furniture and wall
  details, a soft vignette. Our rig and palette already match.
- **No word-by-word captions.** Narration has no text on screen. Spoken dialogue appears as a handwritten white
  subtitle with a dark outline near the bottom (sometimes the top), written with the voice, or in a speech bubble.
- **Black cards** with handwritten white text for the title and for time jumps.
- **Dark infographic scenes** (near-black green background, glowing green handwriting) for money and charts:
  a number counting up, bars growing, one chart line.
- Documents, screens and signs are drawn large and readable when they carry the story (a contract, a calendar,
  a results board). Otherwise few labels.
- Split screens (two or three panels) for "meanwhile" and for montage; slow push-ins on a face for a decision.
- Real company names and hand-redrawn logos appear where they say whose place or product it is.
- A new shot or a clear change inside the shot every 3-6 seconds. Dialogue scenes cut between speakers
  (two-shot, then singles), they do not sit on one picture.

## How a long-form video is made here

```
videos/<id>/make_script.py     the script as a readable table (speaker | text | say); writes script.json
videos/<id>/script.json        "format": "wide"; every line has "speaker"; dialogue lines carry their own "voice"
videos/<id>/cast.js            who appears
videos/<id>/props/common.js    shared props for this video; props/<chapter>.js per builder
videos/<id>/scenes/<chapter>.js one file per chapter
videos/<id>/video.js           joins the chapters, music sections, captions: false
tools/tts.py                   free Kokoro voices: narrator am_michael, one other Kokoro voice per character
tools/render.cjs               renders 1920 x 1080 when the script says "wide"; long videos render in 1-minute segments
```

- Frame: `W` = 1920, `H` = 1080 (live values from `engine/core.js`). A standing character is 470 units tall: for a
  full figure use scale 0.9-1.1 with the floor line near y 900; for a medium shot scale 1.6-2.2 with `legs: false`
  behind a desk or cropped by the frame edge; for a close-up scale 3.
- `engine/longform.js`: `subtitle(text, {y, size})`, `lineSub(ctx, [ids], {y})` (the subtitle of whichever of those
  dialogue lines is being spoken, word by word), `mouth(ctx, id)` (0..1 for `talk` while that line is spoken),
  `activeLine(ctx, ids)`, `card(text, t)` (black card), `bigNumber(label, value)`.
- Line ids are `<chapter>NN` (`island04`). All timing comes from `n.start(id)`, `n.end(id)`, `n.word(id, 'word')`.
- Target 9.5-10.5 minutes: about 1,450-1,550 words including dialogue at narrator speed 1.08.
- Voice: free Kokoro until the owner approves; an ElevenLabs take of a long script is about 9,000 characters and
  needs the owner's yes in chat (standing rule 2).
- Facts: `SOURCES.md` in the video folder says what is solid, what is only reported, and the exact wordings that
  are safe. Nothing unproven about a real person is stated as fact; a private person who has not been charged
  is never drawn.
