# Sketchy Business: visual style

The look comes from studying the two videos in `reference/`: flat 2D cartoons with thick dark outlines,
round-headed characters with line limbs, drawn sets with real furniture and props, hand-lettered signs and bubbles, and limited
but constant motion. Everything here is our own artwork, drawn in code. Nothing is traced or copied from
the references. Company logos are redrawn by hand in our style where they tell who is who (see Lettering).

## The frame (1080 x 1920, 30 fps)

| Zone | Pixels | Rule |
|---|---|---|
| Action zone | x 65-1015, y 300-1180 | Faces, speech bubbles, labels and the key prop live here. |
| Caption band | y 1215-1390 (centre x 500, y 1300, at most 790 px wide) | Reserved for narration captions. Keep it calm: floor, desk front, a table top. No faces or lettering. |
| Shorts UI | y > 1500, x > 890 (lower right), y < 290 | Covered by YouTube's interface. Background art only. |

Fill the whole frame with the set: ceiling or wall at the top, floor or furniture at the bottom. Never
letterbox a 16:9 picture into the vertical frame. Check with `--guides` (see `docs/PIPELINE.md`).

## Line and colour

- One outline colour, `INK` (#1c1b22). Main outlines 7 px, inner details 4-5 px, round caps and joins.
- Flat fills from the palette `C` in `engine/core.js`. Muted walls and floors, saturated colour only on
  what matters (the prop, the character's clothes, a sign). One accent per shot.
- Shading is a second flat tone or a soft transparent shape, never gradients on objects. A soft ground
  shadow under characters and standing props. The engine adds a light vignette and paper grain on top.
- Sets have depth: wall and floor with a skirting line, at least two things on the wall or in the
  background (window, frame, shelf, clock, plant), furniture in front. Empty rooms look cheap.

## Characters (the bean rig, `engine/character.js`)

- Everybody is drawn by `person(cfg, pose)`: round head with ears, nose, shaded and stranded hair and a
  shadow side; a bean body wearing real clothes (collars, lapels, tie, zips, pockets, plaid, folds).
  People differ by skin, hair, glasses, facial hair and outfit.
- **Arms and legs are single thick ink lines that simply end. No hands are drawn, ever** (the owner's
  choice, matching the reference videos). Legs end in small shoes. A character "holds" something by having
  the arm line end at it or curl over its edge. Do not add mitten circles, fists or fingers in scene code.
  The only drawn hands are deliberate props (for example the giant reaching hand in video 001).
- A character keeps the same config for the whole video (`videos/<id>/cast.js`). Real founders are loose
  caricatures recognisable by two or three signature features (Jensen: black side-swept hair, rectangular
  glasses, black leather jacket).
  Political leaders the narration names or whose decision drives the story are drawn the same way, as
  recognisable loose caricatures (the owner, 2026-12-06: "make the American president look like Trump"), never
  as a generic official, and only in shots set during their time in office; officials nobody names stay
  generic. Features the rig has no option for go in the video's `props/` as an overlay on `person()`
  (example, on branch `short-nvidia-h20-no-backdoors` until published: `props/trump.js` there: swept golden hair, pale patches round the eyes,
  long red tie).
- Characters are never frozen: spread `idle(t, seed)` into every pose (breathing, blinking), use `talk(t)`
  for the mouth while their line is being narrated, and change `mood` when the story turns.
- Typical sizes: full figure scale 1.3-1.8, waist-up behind a desk or table 1.8-2.4, close-up 3+.
- Emotion is carried by brows, mouth and arms. Use the `mood` presets, sweat drops for stress.

## Lettering

- Narration captions: Fredoka Bold, one size, **straight (never tilted)**, white with a thick ink outline,
  1-3 words at a time, each word appearing as it is spoken, highlighted words (marked `*like this*` in the
  script) in yellow. The owner asked for straight captions in a uniform font; the engine does this.
- In-picture lettering (signs, documents, labels, name tags): Patrick Hand (`font: 'print'`), capitals
  for signs. Speech bubbles: Caveat bold (`bubble()`). Stamps and big numbers: Permanent Marker (`font: 'marker'`).
- Company names are hand-lettered in our fonts. **Company logos** (the owner, 2026-12-08, anthropic-claude-held-back: "add the
  anthropic and open ai logos wherever you see fit"): the story's companies show their real logos, redrawn by hand in
  `INK` outline in the video's `props/logos.js` (simplified shapes, never a copied image file), where they tell the viewer
  whose place or product it is: the sign on the company's building or shop, the badge on its product, a plaque on its
  office wall, a whiteboard corner. One logo per company per shot is plenty; never as the channel's own branding, never
  implying a company endorses the video. Mascots and characters stay out.
  **A logo must look like the real mark** (the owner, 2026-12-12, on the Nike swoosh: "make the nike logo look like the real
  thing and put it on the shoes too"): its true silhouette, proportions and colour, drawn from a careful look at the
  real mark, not a loose guess (the swoosh's thick rounded heel tapering to a sharp upturned tip). Compare it side by
  side with the real one at phone size before the draft is finished. And the company's own products carry it where
  the real ones do (the swoosh on the side of the shoe, the badge on the car's grille), not only the sign or the box.
  Placed the way the real product wears it: on a shoe seen with its toe to the right the swoosh is mirrored (hook at
  the toe, blade sweeping back to the heel), sized to sit inside the side panel. In a story about how a logo was made,
  the drafts already have the real silhouette (in pencil), and the finished filled mark takes over once it is the
  company's logo; only things made before it existed stay blank. An idea card's old caution "do not draw the real
  logo" (written before 2026-12-08) is outdated by this rule (nike-35-dollar-swoosh revise, 2026-12-17).
- **Little text in the picture** (the owner, 2026-12-06: "remove extra unnecessary text" such as "FOR CHINA",
  "OCT 2023", "TOO LATE"). The captions already carry every spoken word, so the picture does not repeat them: no
  date tags, no name or place tags with arrows, no floating labels or stamps that echo the caption. Show years,
  names and moves with the picture itself (a recognisable caricature, the right setting, a gate slamming
  down). Keep lettering only where the picture cannot be read without it: the story's key document or screen
  (a blog post title, a stamped letter), the key amount once, a chart title, the name on the product itself.
- Text on screen must be readable on a phone: nothing important under 40 px.
- **Lettering sits fully on what carries it** (owner, 2026-12-08, samsung-phone-bonfire: "the writing on the headbands
  ... is not fully on the headband"). Writing on a band, sash, sign, screen or label is centred inside its shape with a
  margin on every side, and clipped to the shape (`clipPath`) so no letter hangs off an edge, also when the face turns,
  the head tilts or the camera pushes in. Check every such still at full size.

## Motion

- Hard cuts between shots, like the references. The engine adds a tiny 6-frame zoom "punch" on each cut.
- Every shot has (1) a slow camera move, usually a push-in of 4-8 % over the shot, (2) living characters,
  (3) at least one timed event that lands on a narrated word: a prop pops in, a stamp hits, a bubble
  appears, a number counts up.
- Something new happens at least every 2-3 seconds. A stronger change (new place, big prop, colour shift)
  every 8-10 seconds.
- Entrances use `pop()` (overshoot) or a slide with `ease.out`; impacts get `shake()`. Nothing drifts in
  linearly.
- No smoke at all (owner, 2026-12-10: "Smoke still looks bad just remove it completely"): no exhaust trails, smoke
  banks, puffs, debris clouds or steam, neither circles nor ribbons. Rockets show their flame only. A past flight's
  route, where the picture needs it, is a thin dashed flight-path line; a breakup or crash is a hot flash star with metal
  shards flying off (`engine/props/flight.js`).
- Flying things fly: a rocket, plane or car follows a curved path, leans into it and shudders. A failure is shown
  happening (the flight plays, then it breaks), not as a finished, static picture. A flight path that must stay on a
  poster frame replays (draws itself again behind the flying thing) when the narration names it.
- Speech bubbles carry short paraphrases of what the narrator says. Dialogue is dramatised, never
  presented as a verbatim quote unless it is one.

## What we avoid

Photos, stock footage, copied logo files, copied characters, gradients and glossy effects, tiny text, static
slides, more than one idea per shot, anything important under the caption band or the Shorts UI.
