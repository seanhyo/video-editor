# Style

**No style yet.** The building blocks work, with plain placeholder values in `src/style/tokens.ts`:
system fonts, white captions, a yellow accent, simple fades.

## Building blocks (`src/style/`)

| Block | What it does |
|---|---|
| `Captions` | captions for a cut; `emphasize` colours punch words |
| `Style` + `FaceFrame` | the layout of a cut: `face` (full screen) or `split` (proof on top, face below), sliding between them |
| `PunchIn` | zoom towards the face on a word |
| `PopCard` | a card with a screenshot, logo, big number or lines, landing on a word |
| `HookTitle` | the hook headline in the first second |
| `Tag` | a small label, optionally with a box around something |
| `Highlight` | a highlighter sweep behind a word |
| `Slots`, `SegmentBar`, `DrawnLine`, `PinnedNote` | numbers: counters, score bars, line charts, notes on a mark |
| `Sfx` / `sound` prop | a sound effect on the same frame as its move |

## Making one from a reference reel

Give Claude a Reel whose look you want ("study this style: <link or file>"). Claude:

1. Downloads it and measures it: colours, type, layout, how things move (frame by frame), pace and sound.
2. Writes a style card from `styles/TEMPLATE.md` to `styles/<name>.md` and shows you the key lines.
3. Puts the values in `src/style/tokens.ts`, restyles the blocks to match, and fills in the sections below.

## The default style

{{the style card every video uses unless you name another, e.g. `styles/<name>.md`}}

## House rules

{{anything you want in every video whatever the style, e.g. "no emojis", "nothing covers my face"}}
