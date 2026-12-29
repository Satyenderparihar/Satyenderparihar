---
name: video-compressor-optimizer
description: Compress MP4 videos for WhatsApp, Telegram, Instagram Reels, or YouTube using FFmpeg H.264 CRF, yuv420p, and faststart without losing visual clarity.
---

# Video Compressor & Platform Optimizer

Shrink oversized MP4 files cleanly while keeping crisp quality and universal mobile/iOS/Android/browser playback.

## 1. Platform Presets

| Target | Max Size / Goal | Resolution | CRF / Bitrate | Audio |
| :--- | :--- | :--- | :---: | :---: |
| **WhatsApp Status / Chat** | `< 16 MB` (or `< 64 MB` doc) | `720p` (`-2:720` or `720:-2`) | `CRF 26–28` | `AAC 96k, 48 kHz` |
| **Telegram / Discord** | `< 25 MB` / `< 50 MB` | `1080p` or `720p` | `CRF 24–26` | `AAC 128k, 48 kHz` |
| **Instagram Reels / Shorts** | Crisp mobile upload | `1080×1920` | `CRF 20–21` | `AAC 192k, 48 kHz` |
| **YouTube 1080p Archive** | Master quality | `1920×1080` | `CRF 18–20` | `AAC 192k, 48 kHz` |

## 2. Universal Copy-Paste Command
```bash
ffmpeg -y -i input.mp4 \
  -c:v libx264 -preset medium -crf 23 -profile:v high -level 4.1 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ar 48000 -movflags +faststart \
  output_optimized.mp4
```

### Target Exact File Size (2-Pass Formula)
```text
total_kbps = (target_MB * 8192) / duration_sec
video_kbps = total_kbps - audio_kbps   # e.g., audio_kbps = 128
```
Use `-maxrate <video_kbps>k -bufsize <2*video_kbps>k` or 2-pass libx264 when an exact MB cap is required.

## 3. Mandatory Verification Gate
- Run `ffprobe` to verify `codec_name=h264`, `pix_fmt=yuv420p`, `codec_name=aac`, and duration matches original (`<= 0.05 s`).
- Report original size → compressed size + percentage saved + clickable `file:///` link.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
