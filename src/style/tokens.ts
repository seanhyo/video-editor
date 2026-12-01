// Every visual value lives here, so a style is changed in one place.
// Bare bones until you give Claude a reference reel: then the style's values go here
// (and its components in src/style/), and STYLE.md says what they are in words.

export const CANVAS = { width: 1080, height: 1920, fps: 30 } as const;

// What the Instagram app covers on a 1080x1920 Reel. Keep anything that matters inside SAFE.
export const SAFE = {
  top: 269, // 14%
  bottom: 672, // 35% from the bottom -> content ends at y=1248
  side: 65, // 6%
  buttons: { width: 227, height: 768 }, // bottom-right
  maxY: 1248,
  grid: { top: 240, bottom: 1680 }, // the profile grid shows the middle 1080x1440
} as const;

// Plain captions: white, centred, low. Replace with the reference's.
export const CAPTION = {
  font: "Helvetica Neue, Arial, sans-serif",
  weight: 700,
  size: 64,
  color: "#FFFFFF",
  shadow: "0 2px 10px rgba(0,0,0,0.5)",
  y: 1150, // centre of the caption, px from top
  maxWords: 4,
  maxChars: 24,
  breakGap: 0.35, // seconds of silence that end a phrase
} as const;

// Sound-effect volumes, relative to a voice mastered around -14 LUFS.
export const SFX_VOLUME = { soft: 0.16, normal: 0.26, hit: 0.34 } as const;
