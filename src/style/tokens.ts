// Every visual value in every video comes from here. A video never sets its
// own colours, fonts, sizes or easing: it picks a layout and composes the
// components in src/style/. Change a value here and every video changes.
// The house style is opuscar. STYLE.md explains each value in words.
// To change the look, change it here and in STYLE.md, never inside one video.

import { Easing } from "remotion";

// ---------------------------------------------------------------- canvas

export const CANVAS = { width: 1080, height: 1920, fps: 30 } as const;

// What the Instagram app covers on a 1080x1920 Reel. Keep anything that
// matters inside SAFE. Faces too.
export const SAFE = {
  top: Math.round(1920 * 0.14), // 269
  bottom: Math.round(1920 * 0.35), // 672 from the bottom -> content ends at y=1248
  side: Math.round(1080 * 0.06), // 65
  buttons: { width: Math.round(1080 * 0.21), height: Math.round(1920 * 0.4) }, // bottom-right
  get maxY() {
    return 1920 - this.bottom; // 1248
  },
  // The profile grid shows the middle 1080x1440 of the cover.
  grid: { top: 240, bottom: 1680 },
} as const;

// ---------------------------------------------------------------- colour

export const COLOR = {
  ink: "#0B0B0C",
  paper: "#F5F4F0",
  white: "#FFFFFF",
  accent: "#FF5A1F", // the one accent
  highlight: "rgba(255,90,31,0.30)", // highlighter sweep behind a named thing
  cardLineLight: "#E2E0DA", // white card border
  card: "#111214", // window cards
  cardLine: "#26282C",
  cardText: "#E8E6E1",
  muted: "#8A8D93",
  dots: ["#FF5F57", "#FEBC2E", "#28C840"], // window controls
} as const;

// ---------------------------------------------------------------- type

export const FONT_WEIGHTS = {
  sans: ["500", "700", "800"],
  mono: ["500"],
} as const;

// ---------------------------------------------------------------- motion
// Quick and punchy. No overshoot, no bouncy springs.

export const EASE = {
  // fast out, long settle: everything that arrives
  in: Easing.bezier(0.16, 1, 0.3, 1),
  // slow start, fast finish: everything that leaves
  out: Easing.bezier(0.7, 0, 0.84, 0),
  // zooms
  zoom: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

/** Durations in frames at 30 fps. */
export const DUR = {
  enter: 5, // 167 ms
  exit: 4, // 133 ms
  zoom: 6, // 200 ms
  wordFill: 2, // 67 ms: a caption word turning on
  minOnScreen: 18, // 600 ms: shortest a card may stay up
} as const;

export const ZOOM = {
  punch: 1.12, // normal emphasis
  big: 1.25, // the big moment, once or twice a video
} as const;

// Movement distances in px.
export const MOVE = {
  rise: 28, // cards rise this far as they enter
  scaleFrom: 0.94, // cards start at this scale
  drop: 90, // cards drop in from this far above
} as const;

// opuscar timings, in frames.
export const OPUSCAR = {
  drop: 3, // a card dropping into the top half
  sweep: 9, // the highlighter sweep
  slide: 8, // the face frame sliding between full screen and split
} as const;

/** Read check: on-screen text stays up at least (non-space characters / cps) + pad seconds. */
export const READ = { cps: 15, pad: 1.5 } as const;

// ---------------------------------------------------------------- sound
// Linear volumes for effects, relative to a voice mastered around -14 LUFS.
// Keep effects under the voice; check levels after every change.

export const SFX_VOLUME = {
  soft: 0.16, // word fills, small tags
  normal: 0.26, // cards, zooms
  hit: 0.34, // the hook, the big moment
} as const;

// ---------------------------------------------------------------- layouts
// opuscar has two layouts: the face full screen, or proof on top and the face in a frame below.

export type PresetName = "face" | "split";

export type Preset = {
  name: PresetName;
  caption: {
    weight: number;
    size: number; // px
    color: string;
    upcoming: string; // words not yet said
    lowercase: boolean;
    maxWords: number;
    maxChars: number;
    breakGap: number; // seconds of silence that end a phrase
    lineHeight: number;
    letterSpacing: string;
    shadow: string; // legibility over footage, never a glow
    /** centre of the caption block, px from top */
    y: number;
    /** punch words */
    emphasis: { color: string };
  };
  hook: { size: number; subSize: number; radius: number; padX: number; padY: number; y: number };
  card: { radius: number; width: number; titleSize: number; bodySize: number };
  tag: { size: number; radius: number };
};

export const PRESETS: Record<PresetName, Preset> = {
  // The face full screen: small bold lowercase words low on the frame, so the face carries the shot.
  face: {
    name: "face",
    caption: {
      weight: 800,
      size: 70,
      color: COLOR.white,
      upcoming: "rgba(255,255,255,0.25)",
      lowercase: true,
      maxWords: 2,
      maxChars: 14,
      breakGap: 0.2,
      lineHeight: 1.05,
      letterSpacing: "-0.03em",
      shadow: "0 3px 14px rgba(0,0,0,0.45)",
      y: 1212,
      emphasis: { color: COLOR.accent },
    },
    hook: { size: 78, subSize: 38, radius: 36, padX: 52, padY: 30, y: SAFE.top + 24 },
    card: { radius: 26, width: 950, titleSize: 28, bodySize: 30 },
    tag: { size: 26, radius: 10 },
  },
  // Proof on top (cards, screenshots, numbers), big caption on the seam, face in a frame below.
  split: {
    name: "split",
    caption: {
      weight: 800,
      size: 100,
      color: COLOR.ink,
      upcoming: "rgba(11,11,12,0.25)",
      lowercase: false,
      maxWords: 3,
      maxChars: 16,
      breakGap: 0.25,
      lineHeight: 1.0,
      letterSpacing: "-0.04em",
      shadow: "none",
      y: 880,
      emphasis: { color: COLOR.accent },
    },
    hook: { size: 112, subSize: 44, radius: 0, padX: 0, padY: 0, y: SAFE.top + 40 },
    card: { radius: 26, width: 950, titleSize: 28, bodySize: 30 },
    tag: { size: 26, radius: 10 },
  },
};

export const SPLIT_LAYOUT = {
  background: COLOR.paper,
  cardArea: { top: SAFE.top, bottom: 800 }, // where the card/screenshot sits
  face: { top: 960, radius: 56, side: 0, shift: -400 }, // rounded frame, bleeds off the bottom; shift moves the footage up so the head sits near its top
} as const;
