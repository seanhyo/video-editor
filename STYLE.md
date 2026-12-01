# Style: opuscar

The house style. Every video uses it unless you name another style card in `styles/`.
A split-screen explainer: the top half proves what the face is saying, one idea at a time, on warm paper with one
orange accent. Hard and quick, never decorated. (Named after [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar),
whose motion ideas it borrows.)

**Changing the look:** every number here lives in `src/style/tokens.ts`. To change the style, change the value there and
the line here (and `styles/opuscar.md`), never inside one video. Videos never set their own colours, fonts, sizes or easing.

## Colour
| Token | Hex | Use |
|---|---|---|
| `paper` | `#F5F4F0` | background in split |
| `ink` | `#0B0B0C` | type on paper, the hook panel |
| `white` | `#FFFFFF` | type on footage, white cards |
| `accent` | `#FF5A1F` | the one accent: punch words, highlighter sweeps, the standout number, tags |
| `card` | `#111214` | dark cards, with `cardLine` `#26282C` (white cards use `cardLineLight` `#E2E0DA`) |
| `muted` | `#8A8D93` | card titles, mono labels |

One accent, and only one. No gradients. No glow: shadows are soft drop shadows for legibility only.

## Type
| Role | Font | Weights |
|---|---|---|
| Captions, headlines, big numbers | **Geist** | 800 (500 and 700 for sub-lines) |
| Labels, card titles, code, `EXAMPLE` | **Geist Mono** | 500 |

No serif, no cursive.

## Two layouts only
- **face:** the footage full screen. Captions small and low: Geist 800, lowercase, 70 px, white, centred at y 1212,
  1–2 words at a time.
- **split:** proof in the top half (y 269–800), caption on the seam (Geist 800, 100 px, `ink`, centred at y 880, 1–3 words),
  face in a rounded frame below (from y 960, 56 px corners, bleeds off the bottom, head near its top).
- The face frame **slides** between them in 8 frames: the top edge glides and the footage moves with it.
  The caption waits until the edge has passed. Switches sit in a removed pause, so they land on a word.
- Never a face bubble or circle. Nothing over the face.

## Captions
Words go faint → solid as they're said (25% → 100%, 2 frames). Punch words in `accent`. A phrase breaks at a
pause (0.2 s face, 0.25 s split), at punctuation, or when it's full.

## Proof (top half)
- Real screenshots and built cards (white or dark window cards, 950 px wide, 26 px corners, mono title bar)
  **drop in from the top in 3 frames** on the word they're named on (`PopCard`).
- The named thing gets an orange **highlighter sweep**, 9 frames (`Highlight`).
- Typed commands appear letter by letter. Anything illustrative is tagged `EXAMPLE` (`Tag`).
- **Numbers are built graphics:** counters in steady digits (`Slots`), bars landing one at a time with the
  standout in orange and a **pinned note** (`PinnedNote`), lines drawing linearly (`DrawnLine`), scores as
  **segmented bars** (`SegmentBar`). Timing helpers: `snap`, `steps`, `track`.

## Motion
| | Duration | Easing |
|---|---|---|
| Card drop | 3 frames | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Leave | 4 frames | `cubic-bezier(0.7, 0, 0.84, 0)` |
| Face frame slide, punch-in | 8 / 6 frames | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Highlighter sweep | 9 frames | same |

- No overshoot, no bouncy springs. Cuts between takes are hard cuts.
- Punch-in: 1.12× for emphasis, 1.25× for the big moment (once or twice a video), towards the face.
- **Read check:** every on-screen text stays up at least (non-space characters ÷ 15) + 1.5 s, and never under 18 frames.
  If it can't, start it earlier or hold the layout past the next line.

## Sound
Every move gets its sound on its frame, from earshot, through the component's `sound` prop.
Volumes relative to the voice: `soft` 0.16 (ticks, tags), `normal` 0.26 (cards, zooms), `hit` 0.34 (hook, big moment).
Effects sit under the voice. No sound on a layout switch. No meme sounds.

## Never
Emojis; glows or gradients; bouncy springs; stock pop captions; transitions between talking takes;
a face bubble; anything over the face; more than one accent colour.

## Safe zones (1080×1920)
Keep what matters inside x 65–1015, y 269–1248, and out of the bottom-right 227×768 (the buttons).
The grid cover shows y 240–1680.
