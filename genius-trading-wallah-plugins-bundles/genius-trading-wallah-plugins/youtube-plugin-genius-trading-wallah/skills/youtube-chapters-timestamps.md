---
name: "youtube-chapters-timestamps"
description: "Generate validated 00:00 YouTube chapters, concise section titles, and SEO-friendly video descriptions strictly from real transcript/subtitle timestamps."
---

# YouTube Chapters & Timestamps Generator

Create clean chapter markers that **actually render** inside YouTube's scrubber bar.

## YouTube Hard Rules (Zero-Fail Validation)
1. First chapter **must** start at `00:00`.
2. Minimum **3 chapters** in strictly ascending chronological order.
3. Every chapter must last at least **10 seconds**.
4. Derive timings **only** from the actual transcript/SRT/VTT/audio duration — never fabricate timestamps.

## Output Format
1. Copy-paste **Chapters Block** (`00:00 Hook`, `00:24 ...`, etc.) with crisp 2–5 word SEO labels.
2. **2-line SEO Opening Description** (front-loading primary keyword) + relevant hashtags (3–5 max).
3. Validation check confirming start time `00:00`, total count `>= 3`, and minimum gap `>= 10 s`.
