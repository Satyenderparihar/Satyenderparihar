---
name: auto-silence-jumpcut
description: Automatically detect and remove dead silences and long pauses from talking-head videos or voiceovers using FFmpeg with mode-specific breathing padding and zero A/V drift.
---

# Auto Silence Removal & Drift-Free Jump-Cuts

Tighten pacing for YouTube tutorials, documentaries, and vertical Shorts/Reels without cutting off words or drifting audio. See `references/audio-mastering.md` for full specs.

## 1. Mode Presets

| Mode | Noise Threshold | Min Silence | Breathing Padding | Max Pause Target |
| :--- | :---: | :---: | :---: | :---: |
| **Shorts / Reels (`9:16`)** | `-33 dB` | `0.30 s` | `140 ms` | `<= 0.32 s` |
| **Tutorial (`16:9`)** | `-35 dB` | `0.45 s` | `220 ms` | `<= 0.45 s` |
| **Documentary (`16:9`)** | `-38 dB` | `0.90 s` | `400 ms` | Keep intentional pauses |

## 2. Step-by-Step Pipeline

### Step 1: Probe Noise Floor & Detect Silences
```bash
ffmpeg -i raw.mp4 -af volumedetect -f null -
ffmpeg -i raw.mp4 -af "silencedetect=noise=-35dB:d=0.45" -f null - 2>&1 | grep "silence_"
```
*(If room noise is loud, raise threshold toward `-28 dB`; if studio quiet, lower toward `-42 dB`.)*

### Step 2: Build Keep Segments (with Padding + Merge)
- Invert silence ranges into speech segments, expand each side by `padding`, clamp to `[0, duration]`, and merge adjacent segments within `50 ms`.

### Step 3: Cut Video & Audio Together (Zero A/V Drift)
- **CRITICAL:** Always trim video and audio inside a **single** `filter_complex` (`trim`/`atrim` + `setpts=PTS-STARTPTS`/`asetpts=PTS-STARTPTS` + `setsar=1` + `concat=n=K:v=1:a=1`). Never cut video and audio separately!
- For `> 20` segments, process in batches of 20 and concat chunks cleanly.
- Optional retention boost: alternate `1.0x` normal framing and `1.07x` punch-in zoom on odd segments.

### Step 4: Fast Voiceover-Only Tightening
```bash
ffmpeg -y -i raw_vo.wav \
  -af "silenceremove=start_periods=1:start_threshold=-38dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-38dB" \
  vo_tight.wav
```

## 3. Mandatory Verification Gate
- Confirm no clipped syllables at cut boundaries.
- Verify `|video_dur - audio_dur| <= 0.05 s` via `ffprobe`.
- Pass final file through `audio-loudness-ducking` (`-14 LUFS`, `-1.0 dBTP`) if needed.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
