---
name: "youtube-comment-sentiment-bot"
description: "Analyzes YouTube video comments (via yt_comments MCP or pasted text) to extract audience sentiment, top repeated questions, complaints, and next viral video ideas. Use whenever the user asks to \"analyze YouTube comments\", \"find video ideas from comments\", or \"comment sentiment check\"."
---

# YouTube Comment Sentiment & Idea Bot

Turns raw YouTube comment sections into actionable content strategy.

## Execution Workflow
1. Fetch comments using `extension_youtube-automation` (`yt_comments`) or read pasted comments.
2. Categorize into:
   - **Overall Sentiment** (% Positive / Neutral / Negative)
   - **Top 5 Audience Questions** (for pinned replies or Q&A)
   - **Top 5 Next Video Ideas** requested by viewers
3. Present a concise, actionable summary.

## Example Prompts
- `"Analyze comments on my latest YouTube video and give 5 next video ideas"`
- `"इन YouTube comments से audience के top questions निकालो"`

## Usage Examples (English & Hindi)
- **English:** "Run youtube comment sentiment bot for me"
- **Hindi / Hinglish:** "Mere liye youtube comment sentiment bot chalao"
