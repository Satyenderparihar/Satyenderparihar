# Changelog — video-making-plugin-genius-trading-wallah

## v1.11.0
- Synced exact upstream AntiGem modules from `Dipeshkrydv/antigem_plugins`: `deepdoc/scripts/` (`autopilot_editor.py`, `build_timeline_plan.py`, `sync_narration_ledger.py`), `3d-video-editing-studio/core/` (9 core engines incl. `align.py`, `cartesia_tts.py`, `mix.py`, `mobile_config.py`, `planner.py`, `router.py`, `trends.py`, `voice.py`, `watch_ref.py`), and 4 `trendy-3d-animation` reference guides.

## v1.10.0
- Added **exact upstream AntiGem Loop & QA scripts** (from `Dipeshkrydv/antigem_plugins`, copied cleanly with minimal required style deps):
  - `core/antigravity_loop.py` + `core/engine/styles.py` (`2d-video-editing-studio`)
  - `scripts/antigravity-bulk-loop.py` (`2d-video-editing-studio` — async `run_workflow` continuous asset loop)
  - `core/critique.py` + `styles/` (`3d-video-editing-studio` — 12-Gate Critique QA Agent with `--fix`)
  - `scripts/qa_validator.py` (`deepdoc` — 10-Gate Pre/Post-Render QA Validator)

## v1.9.0
- Added shared `core/gtw_media.py` CLI engine (`preflight`, `keys`, `ass`, `audio-master`, `contact-sheet`, `verify-output`, `self-test`), plus `templates/` (`story_short_9x16.json`, `documentary_16x9.json`, `LINES_TEMPLATE.tsv`) and `presets/modes.json`.

## v1.8.0
- Added **8 real working AntiGem MCP tools** (`worker.js`), **28 bundled SFX + 8 mood BGM beds** (`assets/audio/catalog.json`, 5.98 MB), and **7 extra static fonts** (25 → **32 fonts**, incl. static `NotoSansDevanagari-Bold.ttf`).

## v1.7.0
- Added full AntiGem reference pack (`audio-mastering.md`, `qa-gates.md`, `cross-platform.md`, `troubleshooting.md`, `antigem-workflow.md`), upgraded `rules/AGENTS.md` & `agents/README.md`, and wired direct reference tables into `video-making` launcher & `font-installer`.

## v1.6.2
- Fixed `video-making` launcher menu (was saying 12 skills / 1–13 and missing `moneyprinter-turbo-shorts`; now accurate 1–14).
- Added missing `moneyprinter-turbo-shorts` to `video-making-plugin` overview.
- Aligned `3d-shorts-skill` frontmatter `name` with folder & AntiGem skill ID (`3d-shorts` → `3d-shorts-skill`).
- Clarified `skills/font-installer/scripts/install.sh` path in `rules/AGENTS.md` and added non-root `sudo apt-get` hint to `font-installer/scripts/install.sh`.

## v1.6.1
- Cleanup pass: verified all 16 skills belong to video making/animation and removed redundant `.gitkeep` files.

## v1.6.0
- Upgraded to AntiGem v3 standard (`skills/*.md` native entries for all 16 skills with detail-file maps, removed stray `__pycache__/*.pyc`, updated accurate skill count & description, synced `plugin.json` & `antigem-plugins.json`, and refreshed 256×256 PNG icon).

## v1.5.6 (2026-12-22)
- Added **Reference Video Style-Clone Editing Prompt** (`AI Video Editing Automation Pro` — `REFERENCE_VIDEO_STYLE_CLONE_PROMPT.json` & `.md`) inside `skills/anil-digital-services/` and wired its analysis → silence removal → timeline → render workflow into `anil-digital-services/SKILL.md`.

## v1.5.5 (2026-12-22)
- Upgraded `font-installer` (`install.sh` + Windows `install.ps1`) to auto-install all tools (`FFmpeg`, `ffprobe`, `Node.js`, `Python`, `Git`, `yt-dlp`, `Faster-Whisper`, `edge-tts`, `auto-editor`, `HyperFrames`, `Remotion`, `GSAP`) and all 25 Display Fonts.
- Added unified preflight auto-installer rule to `rules/AGENTS.md` and ALL 13 video-making skills (including `moneyprinter-turbo-shorts`, `growkaz-cutout-tales`, and `anil-digital-services`).

## v1.5.4 (2026-12-22)
- Consolidated `anil-digital-services` into ONE complete zero-skip skill folder (full Step 1–6 Master Setup Prompt, all 14 Mode A & Mode B Remotion components + Audio/SFX wiring, `setup_workspace.py`, and `transcribe.py`).

## v1.5.3 (2026-12-22)
- Organized `hybrid-tech-video-edit` inside dedicated `skills/anil-digital-services/` folder (with `anil-digital-services/SKILL.md` entry point + nested `hybrid-tech-video-edit/` skill & scripts).

## v1.5.2 (2026-12-22)
- Added `hybrid-tech-video-edit` skill (Dual-Mode Editorial + Gamified Tech-Documentary Remotion + Faster-Whisper + FFmpeg automated pipeline, modular TSX components, `transcribe.py`, and `setup_workspace.py`).

## v1.5.1 (2026-12-22)
- Renamed `font-installer` -> `font-installer` with 25 bundled Display Fonts (Hindi/Devanagari, English, Nepali) + video production tools setup, and updated `/video-making` menu references.

## v1.4.0 (2026-12-22)
- Added 1 automated Shorts generation pipeline skill from `@luckydecode` reel (15 total skills):
  - `moneyprinter-turbo-shorts` (MIT, `harry0703/MoneyPrinterTurbo`)

## v1.3.2
- Initial AntiGem repository structure with 7 skills.
