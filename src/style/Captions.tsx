import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CAPTION, SAFE } from "./tokens";

/** One word from videos/<slug>/audio/transcript.json, in the footage's own time (s). */
export type Word = { word: string; start: number; end: number };

/**
 * Plain captions for one cut. Put it inside the cut's <Sequence>, next to its footage.
 * `from` is the footage time (s) the sequence starts at (the cut's trim point).
 */
export const Captions: React.FC<{ words: Word[]; from: number }> = ({ words, from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = from + frame / fps;

  const phrases = useMemo(() => {
    const out: { text: string; start: number; end: number }[] = [];
    let cur: Word[] = [];
    const flush = () => {
      if (cur.length) out.push({ text: cur.map((w) => w.word).join(" "), start: cur[0].start, end: cur[cur.length - 1].end });
      cur = [];
    };
    for (const w of words) {
      const prev = cur[cur.length - 1];
      const chars = cur.map((x) => x.word).join(" ").length + w.word.length + 1;
      if (prev && (w.start - prev.end > CAPTION.breakGap || cur.length >= CAPTION.maxWords || chars > CAPTION.maxChars || /[.!?,;:]$/.test(prev.word))) flush();
      cur.push(w);
    }
    flush();
    return out.map((p, i) => ({ ...p, end: Math.min(out[i + 1]?.start ?? Infinity, p.end + 0.4) }));
  }, [words]);

  const phrase = phrases.find((p) => t >= p.start && t < p.end);
  if (!phrase) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: SAFE.side,
          right: SAFE.side,
          top: CAPTION.y,
          translate: "0 -50%",
          textAlign: "center",
          fontFamily: CAPTION.font,
          fontWeight: CAPTION.weight,
          fontSize: CAPTION.size,
          lineHeight: 1.1,
          color: CAPTION.color,
          textShadow: CAPTION.shadow,
        }}
      >
        {phrase.text}
      </div>
    </AbsoluteFill>
  );
};
