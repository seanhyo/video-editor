// Every visual value in every video comes from here. A video never sets its
// own colours, fonts, sizes or easing: it picks a layout and composes the
// components in src/style/. Change a value here and every video changes.
// These are plain placeholder values, no style of anyone's. When you give Claude a reference
// reel, it replaces them with the reel's, and STYLE.md says what they are in words.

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
  ink: "#111111",
  paper: "#FFFFFF",
  white: "#FFFFFF",
  accent: "#FFD400", // the one accent (placeholder yellow)
  highlight: "rgba(255,212,0,0.45)", // highlighter sweep behind a named thing
  cardLineLight: "#E5E5E5", // white card border
  card: "#1A1A1A", // dark cards
  cardLine: "#2E2E2E",
  cardText: "#F2F2F2",
  muted: "#8A8A8A",
  dots: ["#FF5F57", "#FEBC2E", "#28C840"], // window controls
} as const;

// ---------------------------------------------------------------- type

// System fonts, nothing to download. A style swaps these for its own.
export const FONT = {
  sans: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  mono: 'Menlo, "SF Mono", Consolas, monospace',
} as const;

// ---------------------------------------------------------------- motion
// Plain, smooth, no overshoot.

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
  enter: 8, // 267 ms
  exit: 6, // 200 ms
  zoom: 8, // 267 ms
  wordFill: 2, // a caption word turning on (only shows if caption.fadeFrom < 1)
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
  drop: 40, // cards drop in from this far above
} as const;

// Timings, in frames.
export const TIMING = {
  drop: 8, // a card dropping in
  sweep: 10, // the highlighter sweep
  slide: 10, // the face frame sliding between full screen and split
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
// Two layouts to pick per cut: the face full screen, or proof on top and the face in a frame below.

export type PresetName = "face" | "split";

export type Preset = {
  name: PresetName;
  caption: {
    weight: number;
    size: number; // px
    color: string;
    upcoming: string; // words not yet said
    fadeFrom: number; // opacity a word starts at as it's said (1 = no fade)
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
  face: {
    name: "face",
    caption: {
      weight: 700,
      size: 64,
      color: COLOR.white,
      upcoming: COLOR.white,
      fadeFrom: 1,
      lowercase: false,
      maxWords: 4,
      maxChars: 24,
      breakGap: 0.35,
      lineHeight: 1.1,
      letterSpacing: "0",
      shadow: "0 2px 10px rgba(0,0,0,0.5)",
      y: 1150,
      emphasis: { color: COLOR.accent },
    },
    hook: { size: 72, subSize: 36, radius: 24, padX: 44, padY: 26, y: SAFE.top + 24 },
    card: { radius: 20, width: 940, titleSize: 26, bodySize: 30 },
    tag: { size: 26, radius: 8 },
  },
  // Proof on top (cards, screenshots, numbers), caption on the seam, face in a frame below.
  split: {
    name: "split",
    caption: {
      weight: 700,
      size: 72,
      color: COLOR.ink,
      upcoming: COLOR.ink,
      fadeFrom: 1,
      lowercase: false,
      maxWords: 4,
      maxChars: 22,
      breakGap: 0.35,
      lineHeight: 1.05,
      letterSpacing: "0",
      shadow: "none",
      y: 880,
      emphasis: { color: COLOR.ink },
    },
    hook: { size: 96, subSize: 40, radius: 0, padX: 0, padY: 0, y: SAFE.top + 40 },
    card: { radius: 20, width: 940, titleSize: 26, bodySize: 30 },
    tag: { size: 26, radius: 8 },
  },
};

export const SPLIT_LAYOUT = {
  background: COLOR.paper,
  cardArea: { top: SAFE.top, bottom: 800 }, // where the card/screenshot sits
  face: { top: 960, radius: 40, side: 0, shift: -400 }, // rounded frame, bleeds off the bottom; shift moves the footage up so the head sits near its top
} as const;
