---
name: "youtube-competitor-spy"
description: "Analyze competitor YouTube channels for outlier videos (views vs channel median), title formulas, thumbnail styles, upload cadence, and untapped content gaps."
---

# YouTube Competitor Intelligence & Gap Analysis

Find what actually outperforms in a niche so you replicate winning *patterns* (never copy scripts).

## Workflow
1. **Collect Public Metadata:** Use `yt-dlp --flat-playlist --dump-json` (or `yt-dlp-research-toolkit`) to pull recent uploads, titles, durations, view counts, and upload dates.
2. **Outlier Ratio:** Calculate `outlier_score = video_views / channel_median_views`. Flag videos with `>= 2.5x` as breakout winners.
3. **Pattern Extraction:** Break down winning title structures, thumbnail focal points/word counts, video lengths, and upload cadence.
4. **Gap Matrix:** Identify **5 original counter-angles** / underserved Hindi-Hinglish-English topics the competitor missed.

## Hygiene
- Never fabricate view counts or dates. Never leak cookies or private keys.
- Pair insights with `youtube-ab-title-thumbnail-tester` or `yt-script`.
