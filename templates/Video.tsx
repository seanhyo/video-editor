// Starter edit: cuts and captions, the face full screen. Switch cuts to `split` (proof on top, face below) in LAYOUTS.
// Copy to videos/<slug>/edit/Video.tsx, set SLUG, paste the keep ranges from audio/cuts.json into CUTS,
// set LAYOUTS, put this video's proof in Top, then register it in src/Root.tsx.
import React from "react";
import { Video as Footage } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { CANVAS, Captions, FaceFrame, TIMING, PresetName, SPLIT_LAYOUT, Style, Word } from "../../../src/style";
import transcript from "../audio/transcript.json";

const SLUG = "REPLACE-WITH-SLUG";
const SRC = staticFile(`${SLUG}/footage/source.mp4`);
const words = transcript.words as Word[];
const fps = CANVAS.fps;

// [start, end] in footage seconds: the parts to keep.
const CUTS: [number, number][] = [[0, transcript.duration]];

// From which footage second each layout starts. Put each switch inside a removed pause,
// so it lands on a word.
const LAYOUTS: { from: number; layout: PresetName }[] = [{ from: 0, layout: "face" }];
const layoutAt = (t: number) => [...LAYOUTS].reverse().find((l) => t >= l.from)?.layout ?? "face";

// Punch words, set in the accent colour.
const PUNCH: string[] = [];

const SEGS = (() => {
  let out = 0;
  let prev: PresetName | null = null;
  return CUTS.map(([a, b]) => {
    const dur = Math.round(b * fps) - Math.round(a * fps);
    const layout = layoutAt(a);
    const seg = { trim: a, trimFrame: Math.round(a * fps), at: out, dur, layout, prev };
    prev = layout;
    out += dur;
    return seg;
  });
})();

export const DURATION = SEGS.reduce((n, s) => n + s.dur, 0);

/** Frame (in this cut's Sequence) of footage second `t`. */
const f = (t: number, trim: number) => Math.round((t - trim) * fps);

/**
 * The proof in the top half while the layout is split: PopCard, Highlight, numbers (Slots,
 * SegmentBar, DrawnLine, PinnedNote). One idea at a time, landing on the word it's named on, e.g.
 *   t >= 12.4 ? <PopCard at={f(12.4, trim)} title="notion.so" image={`${SLUG}/assets/notion.png`} light /> : null
 */
const Top: React.FC<{ trim: number }> = ({ trim }) => {
  void f;
  void trim;
  return null;
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: SPLIT_LAYOUT.background }}>
    {SEGS.map((s, i) => {
      const sliding = s.prev !== null && s.prev !== s.layout;
      return (
        <Sequence key={i} from={s.at} durationInFrames={s.dur}>
          <Style preset={s.layout}>
            <FaceFrame layout={s.layout} prev={s.prev}>
              <Footage src={SRC} trimBefore={s.trimFrame} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </FaceFrame>
            {s.layout === "split" ? <Top trim={s.trim} /> : null}
            <Captions words={words} from={s.trim} emphasize={PUNCH} delay={sliding ? TIMING.slide : 0} />
          </Style>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
