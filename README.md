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
- **Look:** "Change the house style: accent #22C55E, captions bigger." Claude edits `src/style/tokens.ts` and `STYLE.md`.
- **Copy a style:** "Study this style: <Reel link>". Claude writes a style card in `styles/`, then "edit this in <name> style".
- **Names:** put your name, brand and tools in `names.txt` (one per line) so captions spell them right.
- **Rules:** anything you say twice ("never cover my face"): ask Claude to add it to `CLAUDE.md`.

## How it works

```
phone file → prep (ingest + transcribe + find silences) → plan (you OK it) → Claude writes the edit
           → stills check → render + master → your notes → next draft
```

The default look is **opuscar**: proof on top, face below, warm paper and one orange accent (see `STYLE.md`).
It's all in `src/style/tokens.ts`, so ask Claude to change it and every video follows.

## Credits

- [Remotion](https://www.remotion.dev): free for individuals and small companies; larger companies need a
  [company licence](https://www.remotion.dev/license).
- Installed at setup from their own repos: [earshot](https://github.com/Leonxlnx/earshot),
  [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), [remotion-dev/skills](https://github.com/remotion-dev/skills)
  and [anthropics/skills](https://github.com/anthropics/skills).
- Transcription: [faster-whisper](https://github.com/SYSTRAN/faster-whisper). Cutout: [MediaPipe](https://github.com/google-ai-edge/mediapipe).
