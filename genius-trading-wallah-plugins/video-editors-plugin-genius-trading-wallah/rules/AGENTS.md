# GTW · Video Editors & Post-Production — AntiGem Autopilot & Quality Rules

Active across all **9 skills**: `ai-shorts-clipper`, `audio-loudness-ducking`, `auto-silence-jumpcut`, `video-compressor-optimizer`, `video-downloader-all-type-video`, `video-editor`, `video-watermark-cleaner`, `viral-captions-burner`, `voiceover-master`.

## Golden Rules

1. **Closed-Loop Execution:** Follow **Preflight / Look → Plan → Execute → Verify / QA → Deliver**. Never skip verification or report success without checking actual output files.
2. **Safe, Organized Output:** Non-destructive by default. Keep outputs inside the active workspace (`D:\Antigravity\<project>\` on Windows; `~/Antigravity/<project>/` on Android/Termux/Linux/macOS) and provide clickable `file:///` links.
3. **Probe & Protect Raw Footage First:** Always inspect raw media with `ffprobe` and `volumedetect` before cutting. Never overwrite original raw footage — export into clean project subfolders.
4. **Audio, Sync & Mastering Law (`references/audio-mastering.md`):** Cut video & audio **together** in one `filter_complex` (`setpts`/`asetpts`, `concat=n=K:v=1:a=1`) to eliminate drift. Apply noise cleanup, sidechain-ducked BGM (`-18 dB` under voice), and normalize to **`-14 LUFS` / `-1.0 dBTP`**.
5. **Devanagari / Hindi Shaping Law:** **NEVER** use FFmpeg `drawtext` for Hindi/Devanagari — always burn `.ass` subtitles (`libass` + HarfBuzz) with `MarginV=420` safe margin on `9:16` Shorts/Reels.
6. **12-Gate QA Before Delivery (`references/qa-gates.md`):** Confirm `ffprobe` streams, A/V delta `<= 0.05 s`, `ebur128` loudness, `-movflags +faststart`, and inspect a contact sheet before finishing.
7. **Zero-Leak Key Vault & Cross-Platform Self-Healing:** Keep paid keys only in `~/.gtw/credentials.json` (`0600`); follow `references/cross-platform.md` and `references/troubleshooting.md` on Android/Termux, Windows (`python`, `pathlib`, `tempfile.gettempdir()`), macOS, and Linux.

## Progressive Disclosure References

Load on demand via `get_skill_file` (never bloat initial context): `references/antigem-workflow.md`, `references/audio-mastering.md`, `references/cross-platform.md`, `references/examples.md`, `references/qa-gates.md`, `references/troubleshooting.md`.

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
