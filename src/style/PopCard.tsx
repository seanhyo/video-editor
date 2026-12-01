import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Sfx, SoundCue } from "./Sfx";
import { FONTS, presence, useStyle } from "./Style";
import { COLOR, DUR, EASE, MOVE, OPUSCAR, SAFE } from "./tokens";

/**
 * A window card that drops into the top half on a word: a screenshot, a logo,
 * a number, a few lines of text. `at` is the frame of the word it lands on.
 * Dark by default; `light` for a white card on paper. `top` defaults to just
 * under the safe top edge; never put it over the face.
 */
export const PopCard: React.FC<{
  at: number;
  until?: number;
  title?: string;
  /** image under videos/, e.g. "<slug>/assets/n8n.png" */
  image?: string;
  /** big number or short line, e.g. "97.8%" */
  big?: string;
  lines?: string[];
  top?: number;
  light?: boolean;
  sound?: SoundCue;
}> = ({ at, until, title, image, big, lines, top = SAFE.top + 20, light, sound }) => {
  const frame = useCurrentFrame();
  const s = useStyle();
  const drop = interpolate(frame, [at, at + OPUSCAR.drop], [0, 1], { easing: EASE.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = Math.min(drop, presence(frame, at - DUR.enter, until));
  const line = light ? COLOR.cardLineLight : COLOR.cardLine;
  if (frame < at) return <Sfx at={at} cue={sound} />;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: (1080 - s.card.width) / 2,
          width: s.card.width,
          top,
          opacity: p,
          translate: `0px ${(1 - drop) * -MOVE.drop}px`,
          background: light ? COLOR.white : COLOR.card,
          border: `2px solid ${line}`,
          borderRadius: s.card.radius,
          boxShadow: light ? "0 18px 50px rgba(20,20,20,0.10)" : "0 24px 60px rgba(0,0,0,0.35)",
          overflow: "hidden",
          color: light ? COLOR.ink : COLOR.cardText,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "20px 26px",
            borderBottom: `2px solid ${line}`,
          }}
        >
          {COLOR.dots.map((d) => (
            <div key={d} style={{ width: 16, height: 16, borderRadius: 8, background: d }} />
          ))}
          {title ? (
            <div
              style={{
                marginLeft: 14,
                fontFamily: FONTS.mono,
                fontWeight: 500,
                fontSize: s.card.titleSize,
                color: COLOR.muted,
              }}
            >
              {title}
            </div>
          ) : null}
        </div>
        {image ? <Img src={staticFile(image)} style={{ display: "block", width: "100%" }} /> : null}
        {big ? (
          <div
            style={{
              padding: "36px 40px 8px",
              fontFamily: FONTS.sans,
              fontWeight: 800,
              fontSize: 150,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: light ? COLOR.ink : COLOR.white,
            }}
          >
            {big}
          </div>
        ) : null}
        {lines?.length ? (
          <div style={{ padding: "22px 40px 34px", fontFamily: FONTS.mono, fontSize: s.card.bodySize, lineHeight: 1.5 }}>
            {lines.map((l, i) => (
              <div key={i}>
                <span style={{ color: COLOR.accent }}>›</span> {l}
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <Sfx at={at} cue={sound} />
    </>
  );
};
