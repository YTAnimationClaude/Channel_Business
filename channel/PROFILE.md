# Sketchy Business: channel profile kit

Everything to paste into YouTube Studio (Customisation and Settings). Made 2026-12-06. The pictures are drawn
in code: `channel/art.js`, rendered with `node channel/render.cjs`.

## Pictures

| What | File | Where in YouTube Studio |
|---|---|---|
| Profile picture, 800 x 800 | `channel/avatar.png` | Customisation → Profile → Picture |
| Banner, 2560 x 1440 | `channel/banner.jpg` (or `banner.png`) | Customisation → Profile → Banner image |
| Video watermark (optional) | `channel/avatar.png` | Customisation → Profile → Video watermark, "Entire video" |

The banner keeps the name, the tagline and both characters inside the middle strip that phones show;
`channel/banner_guides.png` shows that strip (not for upload).

## Name and handle

- **Name:** Sketchy Business
- **Handle:** `@SketchyBusiness` if free. Fallbacks, in this order: `@SketchyBusinessShorts`, `@SketchyBiz`,
  `@TheSketchyBusiness`. (Not checked: YouTube shows whether a handle is free when you type it.)

## Description (Customisation → Profile → Description)

```
Every giant started as a sketch.

Sketchy Business tells the one moment a famous company almost died, got lucky, or bet everything, in under a minute, as a hand-drawn cartoon.

The $5 million that kept Nvidia alive. The chip two governments refused to trust. The video call that ended in court. One company, one turning point, every video.

Every story is researched and sourced; the sources are in each video's description.

Not affiliated with the companies mentioned. Dialogue is dramatised.
```

Short version (for places with a character limit, 123 characters):

```
The one moment a famous company almost died, got lucky, or bet everything. Told in under a minute, as a hand-drawn cartoon.
```

## Settings → Channel → Basic info

- **Country of residence:** your own country (it does not limit who sees the videos).
- **Keywords** (paste as one line):

```
business stories, company history, business shorts, famous companies, startup stories, how companies started, business mistakes, corporate history, animated business, business explained, Nvidia, Apple, Nintendo, tech history, entrepreneurship
```

## Settings → Upload defaults

- **Category:** Education
- **Language:** English
- **Description default** (the per-video text goes above it):

```
Sources are listed above.
Not affiliated with the companies mentioned. Dialogue is dramatised.
#shorts #business
```

- **Audience:** "No, it's not made for kids".
- **Altered content:** leave the label off for these cartoons: they are clearly unrealistic animation. Check
  YouTube's current wording before the first upload (`docs/research/shorts-research.md`).

## Playlists to create once there are a few videos

1. **Near-Death Moments**: companies that almost ran out of money.
2. **Bets That Paid Off**: one gamble that changed everything.
3. **Strange Beginnings**: what famous companies started as.
4. **Big Mistakes**: deals and decisions that cost billions.

## First comment to pin on each video

The board writes one per video ("Pinned comment" on the card, with a Copy button); paste it in YouTube Studio.

## Links (Customisation → Profile → Links)

None needed at the start. Add a contact email under "Contact info" only if you want business enquiries.
