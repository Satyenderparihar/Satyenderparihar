---
name: viral-captions-burner
description: Burn punchy, word-by-word animated Hindi (Devanagari), Hinglish, or English captions into videos using ASS/SRT (libass + HarfBuzz) and FFmpeg with mobile safe zones.
---

# Viral Captions Burner (Hindi / Hinglish / English)

Generate high-retention, readable subtitles timed to real speech timestamps without breaking Devanagari matras.

## 1. Critical Hindi / Devanagari Rule
- **NEVER** use FFmpeg `drawtext` for Hindi/Devanagari — it breaks matras and conjuncts.
- **ALWAYS** generate an **`.ass`** file and burn via FFmpeg's `ass` filter (`libass` + HarfBuzz) with a static bundled font (`Noto Sans Devanagari`, `Baloo 2 Bold`, `Khand Bold`, or `Kalam Bold` from `video-making-plugin-genius-trading-wallah/skills/font-installer`).

## 2. Step-by-Step Pipeline

### Step 1: Word-Level Timestamps
- **Desktop / Server:** `faster-whisper` (`model="small"`, `compute_type="int8"`, `word_timestamps=True`).
- **Free Fast Option:** `edge-tts --write-subtitles cues.vtt` WebVTT cues.
- **Android / Termux:** `SpeechRecognition` or acoustic pause-energy DP splitting across phrases.

### Step 2: Build High-Contrast `.ass` Subtitles
- Keep **2–4 punchy words** per Shorts/Reels pop line (max 1–2 lines).
- Use bold white/yellow text, thick dark outline (`Outline=5–7`), subtle shadow (`Shadow=2`), and pop-in highlight color (`{\c&H00FFFF&}`) on the active keyword.
- **Safe Margins:**
  - `9:16` (`1080×1920`): `Alignment=2`, `MarginV=420`, `MarginL=90`, `MarginR=120` (clears YouTube/Instagram icons & caption bar!).
  - `16:9` (`1920×1080`): `Alignment=2`, `MarginV=72`.

### Step 3: Burn Into Video (Universal Playback)
```bash
ffmpeg -y -i input.mp4 \
  -vf "ass=captions.ass:fontsdir=$HOME/.local/share/fonts/display-fonts" \
  -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p \
  -c:a copy -movflags +faststart output_captioned.mp4
```

## 3. Mandatory Verification Gate
Extract a frame showing a Hindi conjunct word (e.g., `प्रसिद्ध`, `ज़िन्दगी`, `वक्त`) and inspect visually: confirm zero broken matras, zero overflow past right-side UI icons, and high readability on mobile.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
