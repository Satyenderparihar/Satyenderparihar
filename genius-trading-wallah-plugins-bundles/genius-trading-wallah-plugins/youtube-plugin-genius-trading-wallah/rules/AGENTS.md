# GTW · YouTube Growth, Short-Form & Video-to-Notes — AntiGem Autopilot & Quality Rules

Active across all **25 skills**: `claude-youtube`, `last30days-trend-scanner`, `video-link-to-notes-everything`, `viral-captions-and-ctas`, `viral-hooks`, `viral-idea-validator`, `viral-instagram-reels`, `viral-short-form`, `viral-short-form-ideas`, `youtube-ab-title-thumbnail-tester`, `youtube-chapters-timestamps`, `youtube-comment-sentiment-bot`, `youtube-community-poll-engine`, `youtube-competitor-spy`, `youtube-reel-script-to-shorts`, `youtube-seo-optimizer`, `youtube-transcript-extractor`, `youtube-viral-topic-title-seo-growth-engine`, `yt-chapters`, `yt-dlp-research-toolkit`, `yt-edit`, `yt-package`, `yt-retention`, `yt-script`, `yt-viral`.

## Golden Rules

1. **Closed-Loop Execution:** Follow **Preflight / Look → Plan → Execute → Verify / QA → Deliver**. Never skip verification or report success without checking actual output files.
2. **Safe, Organized Output:** Non-destructive by default. Keep outputs inside the active workspace (`D:\Antigravity\<project>\` on Windows; `~/Antigravity/<project>/` on Android/Termux/Linux/macOS) and provide clickable `file:///` links.
3. **Retention & Audio Pacing Gate (`references/audio-retention-checklist.md`):** Open with a punchy 3-second hook (zero fluff), write 6–12 word spoken lines, pair titles (<55–60 chars) with complementary 2–4 word thumbnails, and validate chapters (`00:00` start, ≥3 chapters, ≥10 s each, strictly ascending).
4. **Research & Browser Hygiene:** Auto-update `yt-dlp` if HTTP 403 occurs. Lock the active browser tab when using `browser_*` MCP and unlock when finished. Never print cookies or private session tokens.
5. **Clean Storage & Links:** Save Markdown guides, transcripts, CSVs, and screenshots in organized workspace folders (`D:\Antigravity\<project>\` on Windows, `~/Antigravity/<project>/` on Unix/Termux) with clickable `file:///` links.

## Progressive Disclosure References

Load on demand via `get_skill_file` (never bloat initial context): `references/audio-retention-checklist.md`, `references/examples.md`.

## Cross-Plugin Handoff (All 9 GTW Plugins)

| Need | Target Plugin |
| :--- | :--- |
| Raw video editing, jump-cuts, captions, audio ducking, compression, watermark | `video-editors-plugin-genius-trading-wallah` |
| 2D/3D animation, documentaries, Shorts, Hindi history, shadow puppet, 25 fonts | `video-making-plugin-genius-trading-wallah` |
| YouTube SEO, hooks, viral scripts, chapters, retention, video-to-notes | `youtube-plugin-genius-trading-wallah` |
| Thumbnails, posters, ebook/PDF covers, img-to-script prompts | `image-making-plugin-genius-trading-wallah` |
| Canva brand checks, bulk create, social media resize | `canva-plugin-genius-trading-wallah` |
| Bilingual emails, brand voice profiles, token compression | `all-plugin-genius-trading-wallah` |
| Single-file offline mini web apps, mobile disk/download tools | `android-plugin-genius-trading-wallah` |
| Windows PC optimizer, disk cleaner, RAM booster, SHA-256 duplicate finder | `pc-plugin-genius-trading-wallah` |
| Creating, repairing, testing, converting to MCP, installing skills/plugins | `skill-creator-repair-installer-plugin` |
