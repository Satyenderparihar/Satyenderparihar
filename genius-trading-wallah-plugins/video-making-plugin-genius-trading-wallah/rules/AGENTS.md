# GTW · Video Making & Animation Studio — AntiGem Autopilot & Quality Rules

Active across all **16 skills**: `3d-shorts-skill`, `anil-digital-services`, `documentary-2d-animation`, `evidence-board-doc`, `font-installer`, `growkaz-cutout-tales`, `hindi-historical-documentary-neon4`, `horror-2d-animation`, `kids-motivation-2d`, `money-explainer-reels`, `moneyprinter-turbo-shorts`, `mystery-documentary-skill`, `shadow-puppet-theatre`, `story-shorts-3d`, `video-making`, `video-making-plugin`.

## Golden Rules

1. **Closed-Loop Execution:** Follow **Preflight / Look → Plan → Execute → Verify / QA → Deliver**. Never skip verification or report success without checking actual output files.
2. **Safe, Organized Output:** Non-destructive by default. Keep outputs inside the active workspace (`D:\Antigravity\<project>\` on Windows; `~/Antigravity/<project>/` on Android/Termux/Linux/macOS) and provide clickable `file:///` links.
3. **Mandatory Zero-Friction Preflight (`font-installer`):** Before rendering, silently check `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, and the 25 bundled Display Fonts (`~/.local/share/fonts/display-fonts`). If missing, run `bash skills/font-installer/scripts/install.sh` (or `skills\font-installer\scripts\install.ps1` on Windows).
4. **Audio, Sync & Mastering Law (`references/audio-mastering.md`):** Use humanized voiceover (`Cartesia sonic-3` → `Google AI Studio` → `edge-tts` → `piper-tts`), tighten dead air, align captions via real timestamps, confirm BGM choice (bundled / custom / pure VO), sidechain-duck BGM under speech, normalize to **`-14 LUFS` / `-1.0 dBTP`**, and lock A/V within `<= 0.05 s`.
5. **Devanagari / Hindi Shaping Law:** **NEVER** use FFmpeg `drawtext` for Hindi/Devanagari — always burn `.ass` captions (`libass` + HarfBuzz) using static bundled fonts (`Noto Sans Devanagari`, `Baloo 2 Bold`, `Khand Bold`, `Kalam Bold`).
6. **12-Gate QA Before Delivery (`references/qa-gates.md`):** Verify `ffprobe`, `ebur128`, and inspect `contact_sheet.jpg` before returning the final MP4. Fix any failed gate first.
7. **Zero-Leak Key Vault:** Optional paid API keys live only in `~/.gtw/credentials.json` (`chmod 0600`) — never hardcode, print, or commit them.
8. **1-Click Choices & Self-Healing:** Use `ask_question` for style/language/aspect/BGM picks and follow `references/cross-platform.md` + `references/troubleshooting.md` to auto-fix OS/font/FFmpeg issues.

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
