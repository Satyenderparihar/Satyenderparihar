---
name: ai-shorts-clipper
description: "Convert long-form YouTube videos into multiple viral-ready 9:16 vertical Shorts/Reels clips using Anil-matcha/AI-Youtube-Shorts-Generator (open-source Opus Clip / Vidyo.ai / Klap alternative). Uses Whisper transcription, virality-aware LLM highlight scoring, deduplication, auto vertical cropping with face tracking, and JSON output. Use when repurposing long videos or podcasts into short vertical clips."
license: MIT
metadata:
  source: "https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator"
  category: video-editing
---

# AI YouTube Shorts Generator (Long → Viral 9:16 Clipper)

Open-source alternative to Opus Clip, Vidyo.ai, Klap, and SubMagic based on [`Anil-matcha/AI-Youtube-Shorts-Generator`](https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator) (MIT). Turns long-form YouTube videos (including 30+ min auto-chunked videos) into watermark-free 9:16 Shorts with viral highlight scoring, Whisper transcription, and auto vertical face-tracking crop.

## Two Operating Modes
1. **API mode (default):** Uses MuAPI (`MUAPI_API_KEY`) for download, transcription, highlight ranking, and clipping.
2. **Local mode (`--mode local`):** Runs locally with `yt-dlp`, `faster-whisper`, and `ffmpeg`/OpenCV face tracking; only the LLM highlight ranking call uses `OPENAI_API_KEY` or `GEMINI_API_KEY`.

## Prerequisites
- Python 3.10+
- For `--mode local`: `ffmpeg` on `PATH` and `OPENAI_API_KEY` or `GEMINI_API_KEY`
- For default API mode: `MUAPI_API_KEY`

> On Android/Termux: Do not install `faster-whisper` or OpenCV automatically without explaining disk/RAM impact and asking user permission first.

## Verified Setup
```bash
git clone https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator.git
cd AI-Youtube-Shorts-Generator
python3.10 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# Only for --mode local:
pip install -r requirements-local.txt
```

## Verified `.env` Variables
```bash
# API mode (default)
MUAPI_API_KEY=your_muapi_key_here

# Local mode (--mode local)
LLM_PROVIDER=openai            # openai or gemini
OPENAI_API_KEY=your_openai_key_here
OPENAI_MODEL=gpt-4o-mini       # optional
GEMINI_API_KEY=your_gemini_key_here
GEMINI_MODEL=gemini-2.5-flash  # optional
LOCAL_WHISPER_MODEL=base       # tiny / base / small / medium / large-v3
LOCAL_WHISPER_DEVICE=auto      # auto / cpu / cuda
LOCAL_OUTPUT_DIR=output
```

## Verified Usage
```bash
# Default API mode
python main.py "https://www.youtube.com/watch?v=VIDEO_ID"

# Local mode (offline except LLM highlight scoring)
python main.py "https://www.youtube.com/watch?v=VIDEO_ID" --mode local

# Save full transcript + highlight scores + clip paths as JSON
python main.py "https://www.youtube.com/watch?v=VIDEO_ID" --mode local --output-json
```

## Virality-Aware Ranking Signals
Each candidate clip is scored on hooks, emotional peaks, strong opinions, revelations, conflict, quotable lines, story peaks, and practical value, with overlapping highlights deduplicated.

## Recommended Post-Processing Pipeline
1. Generate candidate clips with `ai-shorts-clipper`.
2. Polish opening hooks & captions using `viral-captions-burner` and `audio-loudness-ducking`.
3. Pair with platform-native captions & hashtags from `viral-captions-and-ctas` / `viral-instagram-reels`.

## Security Notes
- Never hardcode or commit `.env` API keys.
- Run outputs and cloned repos in a clean workspace directory, not inside plugin folders.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
