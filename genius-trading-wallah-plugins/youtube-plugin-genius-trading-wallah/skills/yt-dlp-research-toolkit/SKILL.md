---
name: yt-dlp-research-toolkit
description: "Extract YouTube and competitor video metadata, views, tags, descriptions, auto-subtitles, and top comments using yt-dlp without downloading full video files. Use for competitor research, channel audits, title/tag reverse-engineering, and subtitle extraction across YouTube and 1,000+ supported platforms. For full media downloads, hand off to video-downloader-all-type-video."
license: Unlicense
metadata:
  source: "https://github.com/yt-dlp/yt-dlp"
  category: youtube-research
---

# yt-dlp Competitor Research & Metadata Toolkit

Use [`yt-dlp/yt-dlp`](https://github.com/yt-dlp/yt-dlp) in **no-download research mode** to gather real video data for competitor analysis, SEO reverse-engineering, and script research.

> For saving/downloading videos to disk, hand off to `video-downloader-all-type-video` (in `video-editors-plugin-genius-trading-wallah`).

## Prerequisites
Check availability first:
```bash
which yt-dlp && yt-dlp --version
```

## Core Research Commands (Zero Video Download)

### 1. Full Video Metadata JSON (Title, Views, Tags, Description, Chapters)
```bash
yt-dlp --dump-json --no-download "VIDEO_URL" > metadata.json
```

### 2. Auto-Subtitles / Captions (VTT) + Metadata
```bash
yt-dlp --write-auto-sub --write-sub --sub-lang "en,hi" --skip-download -o "%(id)s" "VIDEO_URL"
```

### 3. Top Comments Extraction (for Audience Mining)
```bash
yt-dlp --skip-download --write-comments --extractor-args "youtube:max_comments=100,all,100" --dump-json "VIDEO_URL" > with_comments.json
```

### 4. Flat Playlist / Channel Video List (Fast Competitor Scan)
```bash
yt-dlp --flat-playlist --dump-single-json --playlist-end 30 "https://www.youtube.com/@CHANNEL_HANDLE/videos" > channel_videos.json
```

### 5. Extract Clean Research Summary with Python
```python
import json
from pathlib import Path

data = json.loads(Path("metadata.json").read_text(encoding="utf-8"))
summary = {
    "title": data.get("title"),
    "channel": data.get("uploader"),
    "views": data.get("view_count"),
    "likes": data.get("like_count"),
    "comments": data.get("comment_count"),
    "duration_sec": data.get("duration"),
    "tags": data.get("tags", []),
    "chapters": data.get("chapters", []),
}
print(json.dumps(summary, indent=2, ensure_ascii=False))
```

## Analysis Workflow
1. Pull metadata + subtitles + (optional) top comments without downloading large video files.
2. Identify **outlier videos** (views far above channel median).
3. Extract recurring title patterns, tags, pacing hooks, and unanswered viewer questions.
4. Hand off insights to `claude-youtube`, `viral-hooks`, or `youtube-seo-optimizer` for action.

## Safety & Termux Rules
- Store temporary JSON/VTT outputs in `$TMPDIR` (never `/tmp`).
- Never ask to bypass logins, paywalls, or anti-bot protections.
- Respect platform terms and only collect public metadata needed for research.
