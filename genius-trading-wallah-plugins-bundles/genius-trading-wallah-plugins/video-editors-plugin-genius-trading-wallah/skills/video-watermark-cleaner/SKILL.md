---
name: video-watermark-cleaner
description: Cleanly removes corner logos or watermarks from your own videos using FFmpeg delogo blur or smart edge-crop without re-recording. Use whenever the user asks to "remove watermark from video", "blur corner logo", or "clean video watermark".
---

# Video Watermark Cleaner (FFmpeg)

Removes unwanted corner logos or watermarks from local video files using FFmpeg `delogo` filter or smart `crop`.

## Prerequisites
- **FFmpeg** installed and available in PATH.

## Execution Workflow
1. Inspect video resolution (`ffprobe`) and identify watermark coordinates `(x, y, w, h)`.
2. Apply FFmpeg `delogo` filter (soft blur) or `crop` (if watermark is near the edge), saving output as `<filename>_clean.mp4` (never overwriting the original).
3. Verify output plays cleanly.

## Example Prompts
- `"Remove the top-right watermark from D:\Videos\clip.mp4"`
- `"इस video के corner logo को cleanly blur कर दो"`

## Usage Examples (English & Hindi)
- **English:** "Run video watermark cleaner for me"
- **Hindi / Hinglish:** "Mere liye video watermark cleaner chalao"


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
