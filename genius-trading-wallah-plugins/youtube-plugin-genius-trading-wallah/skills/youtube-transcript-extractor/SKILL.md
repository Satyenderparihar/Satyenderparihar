---
name: youtube-transcript-extractor
description: "Extract YouTube transcripts and auto-generated subtitles in seconds without an API key or headless browser using jdepoix/youtube-transcript-api (Python API and CLI). Supports multi-language selection, translation, JSON output, and competitor video breakdown workflows. Use whenever the user asks to fetch a YouTube transcript, grab subtitles, analyze why a video went viral from its transcript, or batch-extract captions."
license: MIT
metadata:
  source: "https://github.com/jdepoix/youtube-transcript-api"
  category: youtube-research
---

# YouTube Transcript Extractor (`youtube-transcript-api`)

Fast, zero-API-key transcript and subtitle extraction for YouTube videos using [`jdepoix/youtube-transcript-api`](https://github.com/jdepoix/youtube-transcript-api) (MIT).

## When to Use
- Grab clean transcripts/subtitles from any YouTube video ID without API keys or browser automation.
- Pull auto-generated or manual captions in Hindi (`hi`), English (`en`), or other available languages.
- Feed a competitor video's transcript into script/hook analysis ("why did this video go viral?").
- Export transcripts as JSON for downstream automation.

## Prerequisites
Check if installed first; on Termux/Android, ask before installing new packages if missing:
```bash
python3 -c "import youtube_transcript_api; print('OK')" || pip install youtube-transcript-api
```

## Verified Python API Usage
> Pass the **video ID** (e.g., `dQw4w9WgXcQ`), NOT the full URL.

```python
from youtube_transcript_api import YouTubeTranscriptApi

ytt_api = YouTubeTranscriptApi()
fetched = ytt_api.fetch("VIDEO_ID")

# Iterate snippets
for snippet in fetched:
    print(f"[{snippet.start:.1f}s] {snippet.text}")

# Or get raw list of dicts: [{'text': ..., 'start': ..., 'duration': ...}]
raw = fetched.to_raw_data()
```

## Verified CLI Usage
```bash
# Basic fetch (one or more video IDs)
youtube_transcript_api VIDEO_ID

# Preferred languages
youtube_transcript_api VIDEO_ID --languages hi en

# Exclude auto-generated or manual captions
youtube_transcript_api VIDEO_ID --languages en --exclude-generated
youtube_transcript_api VIDEO_ID --languages en --exclude-manually-created

# JSON output to file
youtube_transcript_api VIDEO_ID --languages en --format json > transcript.json

# Translate transcript
youtube_transcript_api VIDEO_ID --languages en --translate hi

# List all available transcripts
youtube_transcript_api --list-transcripts VIDEO_ID

# Video ID starting with a hyphen
youtube_transcript_api "\-abc123"
```

## Analysis Workflow (After Extracting)
Once the transcript is fetched, analyze:
1. **Opening Hook (first 30s):** What promise, curiosity gap, or pattern interrupt holds attention?
2. **Structure & Pacing:** List main beats, pattern interrupts, and retention pivots.
3. **Key Takeaways & CTAs:** Summarize core lessons and how the creator drives comments/saves/clicks.
4. **Actionable Angle:** Suggest 3 better hooks or remix angles for the user's own channel.

## Notes
- If YouTube returns `RequestBlocked` or `IpBlocked`, inform the user (do not bypass rate limits aggressively; suggest official proxies or retrying later / using `yt-dlp`).
- If a video has no captions at all, fall back to audio download + Whisper transcription only with user permission.
