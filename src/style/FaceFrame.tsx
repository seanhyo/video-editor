import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CANVAS, COLOR, EASE, OPUSCAR, PresetName, SPLIT_LAYOUT } from "./tokens";

/**
 * The face, in one of opuscar's two layouts: full screen (`face`) or the rounded frame
 * below the proof (`split`). When `prev` differs from `layout`, the frame's top edge
 * slides between the two over OPUSCAR.slide frames, and the footage moves with it so
 * the face never jumps. Put it inside the cut's <Sequence>, with the footage as children.
 */
export const FaceFrame: React.FC<{ layout: PresetName; prev?: PresetName | null; children: React.ReactNode }> = ({
  layout,
  prev,
  children,
}) => {
  const frame = useCurrentFrame();
  const f = SPLIT_LAYOUT.face;
  const e =
    prev && prev !== layout
      ? interpolate(frame, [0, OPUSCAR.slide], [0, 1], { easing: EASE.zoom, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 1;
  const p = layout === "split" ? e : 1 - e; // 0 = full screen, 1 = split
  const top = interpolate(p, [0, 1], [0, f.top]);
  const footTop = interpolate(p, [0, 1], [0, f.top + f.shift]);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: f.side * p,
        right: f.side * p,
        bottom: -f.radius * p,
        borderRadius: f.radius * p,
        overflow: "hidden",
        background: COLOR.ink,
      }}
    >
      <div style={{ position: "absolute", left: 0, top: footTop - top, width: CANVAS.width, height: CANVAS.height }}>{children}</div>
    </div>
  );
};
