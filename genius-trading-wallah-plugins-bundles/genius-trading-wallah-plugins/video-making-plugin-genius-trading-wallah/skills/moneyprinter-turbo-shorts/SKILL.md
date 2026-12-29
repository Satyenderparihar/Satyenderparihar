---
name: moneyprinter-turbo-shorts
description: "Guide and automate end-to-end AI short video generation (topic to script, stock footage, voiceover, subtitles, background music, and HD MP4) using harry0703/MoneyPrinterTurbo (official PyPI package `mpt`). Supports 9:16 portrait Shorts/Reels and 16:9 landscape videos via WebUI, API, or CLI. Use whenever the user asks to automate faceless Shorts with MoneyPrinterTurbo, set up `mpt`, or build a topic-to-video pipeline."
license: MIT
metadata:
  source: "https://github.com/harry0703/MoneyPrinterTurbo"
  category: video-making
---

# MoneyPrinterTurbo — Automated AI Short Video Pipeline

> **🔧 Auto-Install Tools & Display Fonts (`font-installer`)**: Before running this skill on a new machine, check if `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, `faster-whisper` (non-Android), `remotion`, and `~/.local/share/fonts/display-fonts` (`25` Hindi/English/Nepali fonts) are installed. If anything is missing, automatically run `bash ../font-installer/scripts/install.sh` (Linux/macOS/Termux) or `powershell -ExecutionPolicy Bypass -File ..\font-installer\scripts\install.ps1` (Windows) — no manual setup needed.

Build HD short videos (9:16 Shorts/Reels or 16:9 landscape) from a topic, keyword, or **your own custom script** using [`harry0703/MoneyPrinterTurbo`](https://github.com/harry0703/MoneyPrinterTurbo) (MIT, official PyPI package: `mpt`).

> **Quality Tip:** Always prefer writing or refining a **custom human-sounding script** (e.g., via `viral-short-form` + `viral-hooks`) instead of relying purely on generic auto-generated scripts, so your Shorts do not look like every other AI video.

## Requirements
- Python 3.11+ (recommended)
- Virtual environment (`venv`) + official package `mpt` (note: the PyPI package `MoneyPrinterTurbo` is third-party — only use `mpt`!)
- API keys in `config.toml` for your chosen LLM provider (OpenAI, Claude, Gemini, DeepSeek, Kimi/Moonshot, Qwen, etc.), stock footage, and TTS service.

> On Android/Termux: Never install heavy packages automatically without user approval — explain dependencies and size first.

## Verified Installation & Launch
```bash
# 1. Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\Activate.ps1

# 2. Install official PyPI package
python -m pip install mpt

# 3. Launch WebUI (default auto-opens browser)
mpt webui

# Headless / custom port
mpt webui --port 8503 --headless

# Inspect CLI options
mpt cli --help
```

## Configuration & Storage Paths
`config.toml` is created on first launch. Generated videos are stored under `storage/tasks` inside:
- **Linux:** `~/.local/share/MoneyPrinterTurbo` (or `$XDG_DATA_HOME/MoneyPrinterTurbo`)
- **macOS:** `~/Library/Application Support/MoneyPrinterTurbo`
- **Windows:** `%LOCALAPPDATA%\MoneyPrinterTurbo`
- **Custom location:** Set `MPT_HOME` before launching.

## Upgrade
```bash
source .venv/bin/activate
python -m pip install --upgrade mpt
```

## Recommended Hybrid Workflow
1. Research a proven topic (`last30days-trend-scanner` or `claude-youtube`).
2. Write a sharp, custom hook + script (`viral-hooks` + `viral-short-form`).
3. Paste the **custom script** into MoneyPrinterTurbo to automate footage matching, voiceover, subtitles, BGM, and HD rendering.
4. Polish audio loudness/captions if needed with `audio-loudness-ducking` or `viral-captions-burner`.

## Security Notes
- Never hardcode or commit `config.toml` or API keys to Git.
- Always double-check that you install `mpt` (maintained by `harry0703`), not third-party lookalike packages.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
