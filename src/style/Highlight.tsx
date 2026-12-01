import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLOR, EASE, OPUSCAR } from "./tokens";

/** Highlighter sweep behind the named thing, left to right, from frame `at` (the word it's named on). */
export const Highlight: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + OPUSCAR.sweep], [0, 1], { easing: EASE.zoom, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span
        style={{
          position: "absolute",
          left: -8,
          top: "8%",
          height: "84%",
          width: `calc(${p * 100}% + ${p * 16}px)`,
          background: COLOR.highlight,
          borderRadius: 6,
        }}
      />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};
