---
name: "shadow-puppet-theatre"
description: "Shadow Puppet Theatre kit — Black lace-cut puppets on rods behind a lamp-lit cloth screen, drawn in code in the browser with synthesized sound, storyboard runner, 16:9 player, and 9:16 vertical reel builder."
---

# Shadow Puppet Theatre Kit

> **🔧 Auto-Install Tools & Display Fonts (`font-installer`)**: Before running this skill on a new machine, check if `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, `faster-whisper` (non-Android), `remotion`, and `~/.local/share/fonts/display-fonts` (`25` Hindi/English/Nepali fonts) are installed. If anything is missing, automatically run `bash ../font-installer/scripts/install.sh` (Linux/macOS/Termux) or `powershell -ExecutionPolicy Bypass -File ..\font-installer\scripts\install.ps1` (Windows) — no manual setup needed.

Black lace-cut puppets on rods behind a lamp-lit cloth screen, drawn in code in the browser. Voice-over only, every sound synthesized (no audio files in this kit).

See `README.md`, `build.py`, `render.mjs`, and `src/` in this skill folder for full usage.

## Pro-Grade Execution & Quality Standards
- **Voiceover & Silence Removal**: Use the `voiceover-master` skill (Cartesia `sonic-3` or `edge-tts` fallback) with automatic silence removal (`silenceremove`) and broadcast loudness (`loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Audio-Visual Sync**: Always match scene timings and visual cuts to the exact voiceover duration (`silenceremove` + `loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Devanagari Typography**: On Android/Termux, use `NotoSansDevanagari` with FFmpeg `ass`/`libass` (HarfBuzz-ng) so conjuncts render accurately without boxes.
- **Visual Polish**: Use soft, unclipped shadows, clean die-cut outlines, and smooth organic camera motion (no harsh jitter).
- **Security**: Never hardcode or commit API keys; always load from environment variables.

---

## Bundled Detail Files (`shadow-puppet-theatre/`)

Use `get_skill_file` (or read relative to this skill folder) when a task needs these resources:

- `README.md`
- `build.py`
- `debug/frame_runner.js`
- `debug/frame_shell.html`
- `debug/shot.sh`
- `lib/harness.js`
- `lib/sound.js`
- `player_shell.html`
- `render.mjs`
- `src/player.js`
- `src/ref.js`
- `src/sound_score.js`
- `src/story.js`
- `src/storyboard_runner.js`
- `src/vertical.js`
- `src/vertical_runner.js`
- `storyboard_shell.html`
- `vertical_shell.html`
