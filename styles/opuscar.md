# Style card: opuscar (the default)

**In one sentence:** a split-screen explainer where the top half proves what the bottom-half face is saying, one idea at a
time, on warm paper with one orange accent, hard and quick, never decorated.

The full spec is `STYLE.md`. This page is the one-glance summary to check drafts against.

## The look

- **Canvas:** warm paper `#F5F4F0` in split; the raw footage in full screen. No grade beyond the footage's own.
- **Palette:** paper `#F5F4F0` · ink `#0B0B0C` · white `#FFFFFF` · accent `#FF5A1F` (the only saturated colour on screen).
- **Type:** Geist 800 for captions and headlines, tight; Geist Mono 500 for labels and card titles.
- **Surfaces:** rounded window cards, white or near-black, soft drop shadow for legibility only.

## The motion

- **Arrive:** cards drop in from the top in 3 frames. No overshoot.
- **Leave:** 4 frames, accelerating out; or a hard cut with the layout.
- **The face frame:** full screen ↔ split by sliding its top edge, 8 frames; the caption lands after the edge has passed.
- **The camera:** still, except punch-ins (1.12×, 1.25× once or twice), 6 frames.
- **Between takes:** hard cuts, in removed pauses.

## The rhythm

- **Pace:** a big picture change about every 3 s.
- **A graphic stays up:** at least (characters ÷ 15) + 1.5 s.
- **How busy:** one idea at a time; graphics on screen most of the runtime.

## Signature moves

1. **Proof drops in on the word**, and the named thing gets an orange highlighter sweep.
2. **Numbers that build:** steady-digit counters, bars landing one at a time, segmented score bars.
3. **Captions with one orange word**, words faint → solid as they're said.

## Never

Emojis, glows, gradients, bouncy springs, a face bubble, anything over the face, more than one accent.

## Checking a draft

Read a frame-exact burst through two or three entrances:
`ffmpeg -ss <t> -t 0.6 -i <draft.mp4> -vf "scale=180:-1,tile=9x2" -frames:v 1 burst.jpg`.
A card should arrive in 3–5 tiles, the face edge slide in about 8, the caption after the edge.
