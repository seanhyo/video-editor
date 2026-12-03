# Video editor: Claude Code + Remotion

Turn phone footage into edited, upload-ready Reels by talking to Claude. You film yourself; Claude cuts the takes,
adds word-timed captions, zooms, cards and sound in code (Remotion), then masters a 1080×1920 MP4.
You give notes in plain English, and Claude renders the next draft.

## Install

You need a Mac and [Claude Code](https://claude.com/claude-code) (a paid Claude plan or API credits).
Open Terminal, type `claude`, and paste:

```
Clone https://github.com/seanhyo/video-editor into ~/Desktop/editor, then follow SETUP.md inside it to install the video editor.
```

It takes 10–20 minutes and about 6 GB.

## Use it

0. **Give it your style (once).** Find a Reel whose editing you want to copy and paste the link:
   > Study this style: https://www.instagram.com/reel/…

   Claude downloads it, measures its captions, colours, fonts, cards, zooms, pace and sound, and shows you a style card.
   Once you OK it, every video is edited in that look. Skip this and videos come out in a plain placeholder look.
1. **Film** vertical, face at eye level, light in front of you. Leave a second of silence before you start and
   between takes; that's where Claude finds the cuts. If you flub a line, just say it again.
2. **Hand it over.** In the `editor` folder, run `claude` and say what it is:
   > New video: ~/Downloads/IMG_1234.MOV. A 40-second tip on automating email. Hook: "I haven't opened my inbox in a week."
3. **OK the plan.** Claude preps the clip (convert, transcribe, find silences), shows a short plan and waits for you.
   Then it builds the edit, checks stills, and renders `videos/<slug>/drafts/final.mp4` (1080×1920, −14 LUFS).
4. **Give notes** with timestamps and the word things should land on, all in one message:
   > 0:03 land the hook on "week". 0:11 cut the "um". 0:18 Gmail logo on "Gmail". 0:25–0:30 add a zoom.

   Each round of notes makes the next draft. Drop screenshots and logos in `videos/<slug>/assets/`.

Prefer clicking? `npm run ui` opens Edit Studio at http://localhost:4321, the same flow as desks you click through.

**Make it yours**
- **Tweak the style** any time: "captions bigger", "accent green". Or study another Reel for a second style, then
  "edit this in <name> style".
- **Names:** put your name, brand and tools in `names.txt` (one per line) so captions spell them right.
- **Rules:** anything you say twice ("never cover my face"): ask Claude to add it to `CLAUDE.md`.

## How it works

```
phone file → prep (ingest + transcribe + find silences) → plan (you OK it) → Claude writes the edit
           → stills check → render + master → your notes → next draft
```

Captions, zooms, cards, tags, highlights, number graphics and sound all work from day one, in a plain placeholder look.
Give Claude a reference reel and it restyles them to match (`STYLE.md`, `src/style/tokens.ts`), so every video after follows it.

## What it installs

| Dependency | What it does here |
|---|---|
| [Claude Code](https://claude.com/claude-code) | the editor you talk to: plans the cut, writes the edit, checks frames, renders |
| [Remotion](https://www.remotion.dev) + React | builds the video in code: captions, zooms, cards, layouts, then renders the MP4 frame by frame |
| [ffmpeg](https://ffmpeg.org) | converts phone footage (HDR, variable frame rate) to clean 30 fps, finds silences, makes contact sheets |
| Google Chrome | Remotion draws each frame in it |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | transcribes your voice with a time for every word, so captions and graphics land on the word |
| [MediaPipe](https://github.com/google-ai-edge/mediapipe) + OpenCV | cuts you out of the background, for styles that put graphics behind you |
| [yt-dlp](https://github.com/yt-dlp/yt-dlp) | downloads the reference Reel you want to copy |
| [earshot](https://github.com/Leonxlnx/earshot) | makes the sound effects, and lets Claude listen to a draft |
| [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | final mastering: voice to −14 LUFS (Instagram's loudness) with a peak limiter |
| [remotion-dev/skills](https://github.com/remotion-dev/skills), [anthropics/skills](https://github.com/anthropics/skills) (frontend-design) | Remotion and design know-how for Claude |
| Node.js 22, Python 3.12, uv, Homebrew | run all of the above |

Each comes from its own project and keeps its own licence. Remotion is free for individuals and small companies;
larger companies need a [company licence](https://www.remotion.dev/license).

MIT licence for this repo's own code.
