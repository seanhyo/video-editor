import React, { createContext, useContext } from "react";
import { interpolate } from "remotion";
import { CANVAS, DUR, EASE, FONT, PRESETS, Preset, PresetName } from "./tokens";

export const FONTS = FONT;

const StyleContext = createContext<Preset>(PRESETS.face);

/** Wrap each cut in this with its layout (`face` or `split`). The layout is the only style choice a video makes. */
export const Style: React.FC<{ preset: PresetName; children: React.ReactNode }> = ({ preset, children }) => (
  <StyleContext.Provider value={PRESETS[preset]}>{children}</StyleContext.Provider>
);

export const useStyle = () => useContext(StyleContext);

/** Seconds -> frames. */
export const sec = (s: number) => Math.round(s * CANVAS.fps);

/**
 * 0 -> 1 as something arrives at `start`, 1 -> 0 as it leaves at `end`
 * (frames, relative to the current sequence). Shared by every component, so
 * every move in every video has the same rhythm.
 */
export const presence = (frame: number, start: number, end?: number) => {
  const inP = interpolate(frame, [start, start + DUR.enter], [0, 1], {
    easing: EASE.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (end === undefined) return inP;
  const outP = interpolate(frame, [end - DUR.exit, end], [1, 0], {
    easing: EASE.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(inP, outP);
};
