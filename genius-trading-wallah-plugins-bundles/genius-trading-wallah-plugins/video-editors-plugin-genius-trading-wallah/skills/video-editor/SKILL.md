---
name: video-editor
description: End-to-end automated video editor for raw footage with adaptive presets for YouTube tutorials (16:9), historical documentaries (16:9), and YouTube Shorts / Instagram Reels (9:16).
---

# Pro Video Editor - Raw Video Editing Instructions

When this file is attached along with one or more raw video clips, edit the raw video(s) into a polished, publish-ready MP4 using FFmpeg and Python in the sandbox, following the adaptive preset below (with any explicit user prompt instructions taking top priority).

## 1. Editing Modes (Auto-Presets)

Select the mode from the user's message, or auto-detect from video aspect ratio (horizontal -> `tutorial`, vertical -> `shorts`). Any specific instruction from the user always overrides preset defaults.

| Parameter | tutorial (16:9) | documentary (16:9) | shorts (9:16) |
| --- | --- | --- | --- |
| Resolution | 1920x1080 (16:9) | 1920x1080 (16:9) | 1080x1920 (9:16) |
| Silence Detection | -35 dB, min 0.45s | -38 dB, min 0.90s | -33 dB, min 0.30s |
| Speech Padding | 220 ms | 400 ms | 140 ms |
| Dynamic Zoom | 1.07x alternating punch-in | 1.04x gentle / Ken Burns | 1.08x punch-in |
| Color Grade | Bright crisp contrast + light sharpen | Warm highlights, cool shadows, vignette | Vibrant high-retention contrast |
| Devanagari Font | Noto Sans Devanagari | Noto Serif Devanagari | Noto Sans Devanagari |
| Audio Loudness | -14 LUFS | -14 LUFS | -14 LUFS |
| BGM Ducking | 14% vol, ratio 8 | 18% vol, ratio 10 | 15% vol, ratio 8 |

## 2. Step-by-Step Editing Pipeline

### Step 1: Probe Raw Video
Run `ffprobe` to inspect resolution, fps, duration, orientation, and whether an audio stream exists. If raw audio has background noise, check `volumedetect` first and adjust the silence threshold accordingly.

### Step 2: Auto Jump-Cuts & Dynamic Punch-In Zoom
1. Detect pauses with `ffmpeg -i raw.mp4 -af silencedetect=noise=<db>dB:d=<min_s> -f null -`.
2. Keep speech segments with mode-specific breathing padding (`pad_sec`), merging adjacent segments within 50ms.
3. Cut video and audio together in a single `filter_complex` (`trim`/`atrim` + `setpts=PTS-STARTPTS`/`asetpts=PTS-STARTPTS` + `setsar=1` + `concat=n=K:v=1:a=1`) to prevent A/V drift.
4. For talking-head/tutorial/shorts jump-cuts, alternate normal framing (1.0x) and subtle punch-in zoom (`scale=zw:zh:flags=lanczos,crop=w:h,setsar=1`) on odd segments. For >20 segments, process in batches of 20 and concat chunks.

### Step 3: Aspect Ratio & Color Grading
- **9:16 Vertical Conversion (when cropping 16:9 to Shorts/Reels)**: `scale=-2:1920:flags=lanczos,crop=1080:1920`
- **Tutorial Grade**: `eq=contrast=1.06:brightness=0.02:saturation=1.10,unsharp=5:5:0.45:5:5:0.0`
- **Documentary Grade**: `eq=contrast=1.12:brightness=-0.02:saturation=0.92,colorbalance=rs=0.04:gs=0.01:bs=-0.04:rh=0.03:bh=-0.03,vignette=PI/5`
- **Shorts Grade**: `eq=contrast=1.09:brightness=0.02:saturation=1.16,unsharp=5:5:0.5:5:5:0.0`

### Step 4: Audio Cleanup, Mastering & BGM Sidechain Ducking
- **Voice Chain**: `highpass=f=80,lowpass=f=14000,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=10:release=120,loudnorm=I=-14:TP=-1.5:LRA=11`
- **With BGM**: Loop BGM with `-stream_loop -1 -i bgm.mp3`, lower BGM volume to preset level, apply `sidechaincompress=threshold=0.03:ratio=8:attack=30:release=400` driven by the cleaned voice track, and mix via `amix=inputs=2:duration=first:dropout_transition=2`.

### Step 5: Hindi / Hinglish / English Lower-Thirds, Pop-Ups & Captions
- **CRITICAL**: Never use FFmpeg `drawtext` for Hindi/Devanagari text (it breaks matras and conjuncts). Always generate an `.ass` subtitle file and burn it via FFmpeg's `ass` or `subtitles` filter (libass + HarfBuzz) using `Noto Sans Devanagari` (tutorial/shorts) or `Noto Serif Devanagari` (documentary).
- Keep vertical Shorts captions inside the safe middle/lower-middle zone (`MarginV=420` on 1080x1920) so YouTube/Instagram UI buttons do not cover text.

### Step 6: Multi-Clip Transitions & Optional B-Roll
- **Smooth Transitions**: Normalize clips to identical resolution, 30 fps, `yuv420p`, and 48 kHz audio, then join with `xfade` (`smoothleft`/`fadefast` 0.35s for tutorials, `fade`/`fadeblack` 0.7s for documentaries, `slideleft`/`zoomin` 0.25s for shorts) and `acrossfade`.
- **Optional AI B-Roll**: Only generate when requested. For YouTube tutorials, keep AI B-roll as clean, professional motion graphics and pure visuals without real people (and without PCs/laptops when specified). Overlay B-roll onto the video track while preserving original voice audio underneath.

### Step 7: Quality Verification & Delivery
1. Export final MP4 as H.264 (`libx264`, `-crf 18`, `-pix_fmt yuv420p`, `-movflags +faststart`) + AAC (`192k`, `48000 Hz`).
2. Verify duration and audio/video sync with `ffprobe`.
3. Extract 2-3 preview frames (start, middle, text overlay moment) and inspect them visually to confirm clean Devanagari rendering, framing, and color grade.
4. Deliver the finished MP4 file with a concise summary of the edits applied.

---

## ⚡ Autopilot & Self-Healing Protocol (v2.0)

1. **Zero-Friction & 1-Click Choices**: Use `ask_question` whenever the user needs to pick a preset, style, aspect ratio, or voice so they never have to type manually.
2. **Silent Self-Healing**: Never stop on environment, path, font, or missing-dependency errors. Automatically resolve `ffmpeg` (`shutil.which("ffmpeg")` or `%USERPROFILE%\.local\bin\ffmpeg.EXE`), use `python` on Windows with `pathlib` / `tempfile.gettempdir()`, fall back to `edge-tts` or system fonts if needed, patch any failing script in place, and re-run automatically.
3. **Fast End-to-End Execution**: Once inputs are clear, run the full pipeline automatically without unnecessary pauses or confirmations.
4. **Clean Storage & Links**: Save all outputs inside `D:\Antigravity\<project_name>\` on Windows and return clickable `file:///` links to every final file.

## Usage Examples (English & Hindi)
- **English:** "Run video editors plugin genius trading wallah for me"
- **Hindi / Hinglish:** "Mere liye video editors plugin genius trading wallah chalao"


---

## 🎬 Integrated `antigem_plugins` Video, Audio & VFX Rules
- **Silence Removal (`FFmpeg silenceremove`)**: `ffmpeg -y -i input_vo.wav -af "silenceremove=start_periods=1:start_duration=0.15:start_threshold=-40dB:stop_periods=-1:stop_duration=0.25:stop_threshold=-40dB" clean_vo.wav`
- **Broadcast Audio Mix (`-14 LUFS`)**: Sidechain music ducking (`-18dB` under speech) + `loudnorm=I=-14:TP=-1.5:LRA=11` + `faster-whisper` word-level alignment.
- **2D/3D Style Cards & Motion (`clippolish`, `2d/3d-video-editing-studio`)**: Zero jitter (`jitter: False`), 4% drift zoom (`punch_in`), 1.0s–1.6s visual pacing, aur `1080x1920` (`H.264`, `yuv420p`, `bt709`) Reels export preset.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
