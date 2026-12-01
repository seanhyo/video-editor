import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { SFX_VOLUME } from "./tokens";

/** Plays a sound effect (a path under videos/, e.g. "<slug>/audio/sfx/whoosh.wav") at frame `at`. */
export const Sfx: React.FC<{ at: number; src: string; level?: keyof typeof SFX_VOLUME }> = ({ at, src, level = "normal" }) => (
  <Sequence from={at} layout="none" name={`sfx ${src.split("/").pop()}`}>
    <Audio src={staticFile(src)} volume={SFX_VOLUME[level]} />
  </Sequence>
);
