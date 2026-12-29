---
name: "last30days-trend-scanner"
description: "Scan Reddit, YouTube, X, and Hacker News over the last 30 days for breakout viral topics, audience pain points, and sentiment shifts to generate timely video ideas."
---

# Last-30-Days Trend Scanner

Discover high-demand, low-competition topics based on real discussions from the past 30 days.

## Workflow
1. **Clarify Niche & Region:** Confirm topic, language (Hindi / Hinglish / English), and target audience (`ask_question` if ambiguous).
2. **Multi-Source Signal Scan (last 30 days):** Search YouTube breakout uploads (views significantly above channel median), Reddit top threads, X trends, and news/HN spikes.
3. **Score & Cluster:** Rank each trend by **Demand Signal** (search/comments), **Recency** (`<= 30 days`), **Controversy / Curiosity**, and **Creator Fit**.
4. **Output Deliverable:** Structured Markdown table covering: Topic, Source Signal Link, Why Now, Suggested Hook, Title Angle, and Recommended Format (`16:9` vs `9:16` Short).

## Quality Gate
- Never invent fake stats or views — cite real source URLs or clearly mark hypotheses.
- Hand off chosen topic to `yt-script`, `youtube-viral-topic-title-seo-growth-engine`, or `video-making`.
