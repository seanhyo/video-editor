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

It takes 10–20 minutes and about 6 GB. Then read [USAGE.md](USAGE.md).

## How it works

```
phone file → prep (ingest + transcribe + find silences) → plan (you OK it) → Claude writes the edit
           → stills check → render + master → your notes → next draft
```

The look is a neutral placeholder. Set your own in `src/style/tokens.ts`, or have Claude copy a reference Reel's
style into a card in `styles/`.

## Credits

- [Remotion](https://www.remotion.dev): free for individuals and small companies; larger companies need a
  [company licence](https://www.remotion.dev/license).
- Installed at setup from their own repos: [earshot](https://github.com/Leonxlnx/earshot),
  [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), [remotion-dev/skills](https://github.com/remotion-dev/skills)
  and [anthropics/skills](https://github.com/anthropics/skills).
- Transcription: [faster-whisper](https://github.com/SYSTRAN/faster-whisper). Cutout: [MediaPipe](https://github.com/google-ai-edge/mediapipe).
