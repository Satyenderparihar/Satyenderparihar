# Changelog — youtube-plugin-genius-trading-wallah

## v1.9.0
- Synced exact upstream AntiGem `youtube-automation` suite (`8` scripts incl. `analyze_video.py`, `fetch_channel.py`, `fetch_video.py`, `render_thumbnail.py`, `analyze_thumbnail.py`, `audio_loudness.py`, `generate_meigen_prompts.py`, `url_parser.py`), `2` prompt/taxonomy JSON datasets (`data/meigen-*.json`), and `cutaway-3d-studio/references/yt-dlp-reference.md`.

## v1.8.0
- Added `data/hook_formulas.json` (21 Hindi/Hinglish/English viral formulas), `data/title_patterns.json`, and `templates/seo_package_template.json`.

## v1.7.0
- Added **7 real working AntiGem MCP tools** (`worker.js`): chapter validator, title/thumbnail linter, 5-point idea scorer, competitor outlier calculator, hook scorer, SEO package builder (with `chrome.storage.local` persistence), and plugin status.

## v1.6.0
- Added `references/audio-retention-checklist.md`, upgraded `rules/AGENTS.md` (fixed stale `youtube-to-md-guide` reference) & `agents/README.md`, and expanded 6 stub skills (`last30days-trend-scanner`, `viral-idea-validator`, `youtube-ab-title-thumbnail-tester`, `youtube-chapters-timestamps`, `youtube-community-poll-engine`, `youtube-competitor-spy`).

## v1.5.0
- Moved general writing skill `voice-builder` → `all-plugin-genius-trading-wallah`, fixed triple-escaped YAML quotes in 7 `skills/*.md` frontmatters, and removed redundant `.gitkeep` files.

## v1.4.0
- Upgraded to AntiGem v3 standard (`manifest_version: 3`, `skills/*.md` native entries for all 26 skills with detail-file maps, synced `plugin.json` & `antigem-plugins.json`, and added bespoke SVG + 256×256 PNG icons).

## v1.3.0 (2026-12-22)
- Added 6 data-driven YouTube CLI Python tools (26 total skills in plugin):
  - `yt-edit` (`deadair.py` — transcript dead-air, filler & retake EDL finder)
  - `yt-retention` (`retention.py` — YouTube Studio retention CSV leak/cliff/slide analyzer)
  - `yt-viral` (`swipe.py` — outlier multiple ranker & formula detector; uses `yt-script/hooks.json`)
  - `yt-script` (`hookscore.py` + `hooks.json` — 21 hook formulas & 0-100 hook scorer)
  - `yt-package` (`title.py` — title + thumbnail pairing & 40/60-char truncation linter)
  - `yt-chapters` (`chapters.py` — YouTube-rule-validated transcript chapters generator)

## v1.2.0 (2026-12-22)
- Added 3 YouTube research, audit & transcript skills from `@luckydecode` reel (20 total skills):
  - `claude-youtube` (MIT, `AgriciDaniel/claude-youtube` — 14 sub-skills, 9 refs, 9 templates, 6 scripts)
  - `youtube-transcript-extractor` (MIT, `jdepoix/youtube-transcript-api`)
  - `yt-dlp-research-toolkit` (Unlicense, `yt-dlp/yt-dlp`)

## v1.1.0 (2026-12-22)
- Added 7 creator & SEO skills (17 total skills in plugin):
  - `viral-hooks` (MIT, `vyralcontent/content-skills`)
  - `viral-short-form` (MIT, `vyralcontent/content-skills`)
  - `viral-instagram-reels` (MIT, `vyralcontent/content-skills`)
  - `viral-captions-and-ctas` (MIT, `vyralcontent/content-skills`)
  - `viral-short-form-ideas` (MIT, `vyralcontent/content-skills`)
  - `youtube-seo-optimizer` (CC-BY-4.0, `sickn33/agentic-awesome-skills`)
  - `voice-builder` (MIT, `charlie947/social-media-skills`)

## v1.0.0
- Initial AntiGem repository structure with 3 skills.
