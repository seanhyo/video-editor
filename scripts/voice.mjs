#!/usr/bin/env node
// npm run voice -- <slug> [<footage name>]
// Phone voice -> clean voice: videos/<slug>/audio/voice.wav (48 kHz, same length and timing as the footage).
// Chain: rumble cut (80 Hz) -> gentle broadband denoise ->
// mud cut (300 Hz) -> presence (3.5 kHz) and air (10 kHz) -> de-esser -> gentle compressor (2.5:1). No gate.
// Loudness and the true-peak ceiling are set later, once, by `npm run finish` (opuscar mux.sh), so this
// step never touches the final level. Prints room noise and loudness before and after.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const [slug, name = "source"] = process.argv.slice(2);
const dir = path.join("videos", slug ?? "");
const src = path.join(dir, "footage", `${name}.mp4`);
if (!slug || !existsSync(src)) {
  console.error("usage: npm run voice -- <slug> [<footage name>]");
  process.exit(1);
}
const out = path.join(dir, "audio", "voice.wav");

// Tested 2026-11-29 with earshot's listener: a noise gate made the voice read as "speech synthesizer" (0.08 -> 0.36),
// and strong denoise (nr 20+) did too. Keep the denoise gentle and never gate: the cuts already remove the pauses.
const CHAIN = [
  "highpass=f=80:poles=2",
  "afftdn=nr=10:nf=-50:tn=1", // gentle; tn=1 tracks the room noise as it changes
  "equalizer=f=300:t=q:w=1.2:g=-2.5",
  "equalizer=f=3500:t=q:w=1.0:g=2.5",
  "highshelf=f=10000:g=1.5",
  "deesser=i=0.35:m=0.5:f=0.5",
  "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=150:makeup=1",
].join(",");

const run = (args) => spawnSync("ffmpeg", ["-hide_banner", "-nostdin", ...args], { encoding: "utf8" });
const r = run(["-loglevel", "error", "-y", "-i", src, "-vn", "-map", "0:a:0", "-af", CHAIN, "-ar", "48000", "-ac", "1", "-c:a", "pcm_s24le", out]);
if (r.status !== 0) {
  console.error(r.stderr);
  process.exit(1);
}

// room noise = RMS of the quietest 10% of 50 ms windows; loudness = integrated LUFS
const measure = (file) => {
  const s = run(["-nostats", "-i", file, "-vn", "-af", "astats=metadata=1:reset=0.05:measure_perchannel=none:measure_overall=RMS_level,ametadata=print:key=lavfi.astats.Overall.RMS_level,ebur128", "-f", "null", "-"]).stderr;
  const rms = [...s.matchAll(/RMS_level=(-?[\d.]+|-inf)/g)].map((m) => (m[1] === "-inf" ? -120 : Number(m[1]))).sort((a, b) => a - b);
  const floor = rms.slice(0, Math.max(1, Math.round(rms.length * 0.1)));
  const lufs = [...s.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()?.[1];
  return { noise: (floor.reduce((a, b) => a + b, 0) / floor.length).toFixed(1), lufs };
};
const a = measure(src), b = measure(out);
console.log(`voice: ${out}`);
console.log(`  quiet windows ${a.noise} dB -> ${b.noise} dB, loudness ${a.lufs} -> ${b.lufs} LUFS (finish sets the final level; for a true read run earshot describe on voice.wav)`);
