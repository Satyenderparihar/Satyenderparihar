---
name: video-downloader-all-type-video
description: Downloads videos from any link (YouTube, Instagram, Facebook, X/Twitter, TikTok, or 1,000+ sites) and automatically organizes them into clean emoji-named platform folders inside D:\Antigravity\🎬 Downloaded Videos\. Use whenever the user sends a video link and asks to download, save, or organize it in File Manager.
---

# Smart Video Downloader

Automatically downloads any video URL in best quality (`.mp4`) and saves it into an organized folder structure in File Manager (`D:\Antigravity\🎬 Downloaded Videos\`).

## Folder Organization
- `D:\Antigravity\🎬 Downloaded Videos\📺 YouTube\`
- `D:\Antigravity\🎬 Downloaded Videos\📸 Instagram\`
- `D:\Antigravity\🎬 Downloaded Videos\📘 Facebook\`
- `D:\Antigravity\🎬 Downloaded Videos\🐦 X-Twitter\`
- `D:\Antigravity\🎬 Downloaded Videos\🎵 TikTok\`
- `D:\Antigravity\🎬 Downloaded Videos\🌐 Other Videos\`

## Prerequisites
- `yt-dlp` (`pip install yt-dlp` or `winget install yt-dlp`)
- `ffmpeg` (for merging best video + audio into `.mp4`)

## Execution Workflow
1. Run the helper script with the user's video URL (and optional `--folder "Custom Name"` if the user specified a topic/folder):
   ```powershell
   python "C:\Users\satyanarayan verma\.gemini\config\skills\smart-video-downloader\scripts\download_video.py" "<VIDEO_URL>"
   ```
2. Report the exact saved folder path and filename as a clickable link.

## Usage Examples (English & Hindi)
- **English:** "Run video downloader all type video for me"
- **Hindi / Hinglish:** "Mere liye video downloader all type video chalao"


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
