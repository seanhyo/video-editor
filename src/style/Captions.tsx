import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, presence, useStyle } from "./Style";
import { DUR, EASE, SAFE } from "./tokens";

/** One word from videos/<slug>/audio/transcript.json, in the footage's own time (s). */
export type Word = { word: string; start: number; end: number };

type Phrase = { words: Word[]; start: number; end: number };

const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");

/**
 * Captions for one cut. Put it inside the cut's <Sequence>, next to its footage.
 * `from` is the footage time (s) the sequence starts at (the cut's trim point),
 * so the words land on the frames they were said on.
 * `emphasize`: punch words, set in the accent colour.
 * `delay`: frames to wait before showing (after the face frame slides, so it never sits on the face).
 */
export const Captions: React.FC<{ words: Word[]; from: number; emphasize?: string[]; delay?: number }> = ({
  words,
  from,
  emphasize = [],
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = useStyle();
  const c = s.caption;
  const t = from + frame / fps;
  const emph = useMemo(() => new Set(emphasize.map(clean)), [emphasize]);

  const phrases = useMemo(() => {
    const out: Phrase[] = [];
    let cur: Word[] = [];
    const flush = () => {
      if (cur.length) out.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
      cur = [];
    };
    for (const w of words) {
      const prev = cur[cur.length - 1];
      const chars = cur.map((x) => x.word).join(" ").length + w.word.length + 1;
      if (
        prev &&
        (w.start - prev.end > c.breakGap ||
          cur.length >= c.maxWords ||
          chars > c.maxChars ||
          /[.!?,;:]$/.test(prev.word))
      ) {
        flush();
      }
      cur.push(w);
    }
    flush();
    // Hold each phrase until the next one starts, at most 0.4 s past its last word.
    return out.map((p, i) => ({
      ...p,
      end: Math.min(out[i + 1]?.start ?? Infinity, p.end + 0.4),
    }));
  }, [words, c.breakGap, c.maxWords, c.maxChars]);

  const phrase = phrases.find((p) => t >= p.start && t < p.end);
  if (!phrase || frame < delay) return null;

  const startF = Math.round((phrase.start - from) * fps);
  const endF = Math.round((phrase.end - from) * fps);
  const p = presence(frame, startF, endF);
  const isSplit = s.name === "split";

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: SAFE.side,
          right: SAFE.side,
          top: c.y,
          translate: `0px calc(-50% + ${(1 - p) * (isSplit ? 0 : 12)}px)`,
          scale: isSplit ? interpolate(p, [0, 1], [0.92, 1]) : 1,
          opacity: p,
          textAlign: "center",
          fontFamily: FONTS.sans,
          fontWeight: c.weight,
          fontSize: c.size,
          lineHeight: c.lineHeight,
          letterSpacing: c.letterSpacing,
          color: c.color,
          textShadow: c.shadow,
          textTransform: c.lowercase ? "lowercase" : "none",
        }}
      >
        {phrase.words.map((w, i) => {
          const said = t >= w.start;
          const fill = interpolate((t - w.start) * fps, [0, DUR.wordFill], [0, 1], {
            easing: EASE.in,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const isEmph = emph.has(clean(w.word));
          const style: React.CSSProperties = { color: said ? (isEmph ? c.emphasis.color : c.color) : c.upcoming };
          return (
            <span
              key={`${w.start}-${i}`}
              style={{
                ...style,
                display: "inline-block",
                opacity: said ? c.fadeFrom + (1 - c.fadeFrom) * fill : 1,
                marginRight: "0.24em",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
