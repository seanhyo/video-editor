# Setup

Instructions for Claude Code. The user pastes this prompt into Claude Code:

> Clone https://github.com/seanhyo/video-editor into ~/Desktop/editor, then follow SETUP.md inside it to install the video editor.

Keep messages short. Explain each step in one line before running it.

## 1. Check the machine

- macOS only. Apple Silicon recommended. About 6 GB free disk.
- If `brew` is missing, ask the user to run this themselves (it asks for their Mac password):
  `! /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
  Then add it to the PATH for this session: `eval "$(/opt/homebrew/bin/brew shellenv)"`.

## 2. Install

Run `bash scripts/setup.sh` from the editor folder. It takes 10–20 minutes and is safe to re-run. It installs:

| What | Why |
|---|---|
| Node.js 22, Python 3.12, uv | run Remotion, the scripts and Edit Studio |
| ffmpeg, yt-dlp | convert phone video, measure loudness, download reference Reels |
| Google Chrome (if missing) | renders the frames |
| faster-whisper | word-timed transcripts for captions |
| MediaPipe + OpenCV | cuts the person out of the footage |
| [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | final mastering to −14 LUFS |
| [earshot](https://github.com/Leonxlnx/earshot) | sound effects, and listening to drafts |
| Claude skills | Remotion and design know-how, into `.claude/skills/` |

If a step fails, read the error, fix it, and re-run the script.

## 3. Finish

1. Tell the user to restart Claude Code in the editor folder (`cd ~/Desktop/editor && claude`) so the new
   skills and the earshot sound server load.
2. Start Edit Studio with `npm run ui` and give them http://localhost:4321.
3. Ask for their reference Reel: a link (or file) to a Reel whose editing style they want to copy. If they give one,
   follow "When I give you a reference video" in `CLAUDE.md` now. If they don't have one yet, tell them videos will
   come out in a plain placeholder look until they say "study this style: <link>".
4. Point them to the "Use it" section of `README.md`: film a vertical talking-head clip, then say
   "edit this: <path to the file>".

## Troubleshooting

- **Renders fail with "browser has disconnected":** check Google Chrome is at `/Applications/Google Chrome.app`.
- **"No such filter: zscale":** setup installs `ffmpeg-full` for this. Open a new terminal so the PATH updates.
- **earshot tools missing in Claude:** restart Claude Code in the editor folder, and approve the `earshot` server if asked.
