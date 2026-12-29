# AntiGem Workflow & Progressive Disclosure Guide

This plugin follows the official **AntiGem v3** closed-loop execution protocol.

## 1. Progressive Disclosure Loading Order

Keep context sharp and fast — never load every reference file upfront:
1. **`skills/<name>.md`** — loaded first via `get_skill` (or `/plu:`).
2. **`references/*.md`** — load on demand via `get_skill_file` only for the stage you need:
   - `references/audio-mastering.md` — VO chain, API key vault, silence removal, BGM ducking, SFX, `-14 LUFS` & A/V lock.
   - `references/qa-gates.md` — mandatory 12-Gate pre-export & post-export verification checklist.
   - `references/cross-platform.md` — Android/Termux, Windows, macOS, Linux, and low-RAM rules.
   - `references/troubleshooting.md` — instant error → exact fix lookup table.
   - `references/examples.md` — full skill list & copy-paste prompts.
3. **`skills/<name>/...`** — bundled scripts, templates, fonts, and deep sub-guides.

## 2. Closed-Loop Execution Law

Every task follows 6 disciplined steps:
1. **Preflight:** Check tools & 25 fonts (`font-installer`); check `~/.gtw/credentials.json` silently if a paid voice key is needed.
2. **Plan / Intake:** Use `ask_question` for 1-click choices (style, language, aspect ratio `9:16` / `16:9`, BGM preference: bundled / custom / pure VO).
3. **Build:** Generate script → aligned voiceover → visuals/scenes → captions (`.ass` for Hindi/Devanagari!).
4. **Master Audio:** Run silence tightening, sidechain BGM ducking, SFX cues, `-14 LUFS` / `-1.0 dBTP` normalization, and A/V frame lock (`references/audio-mastering.md`).
5. **Verify (QA Gates):** Run `ffprobe`, `ebur128`, and inspect `contact_sheet.jpg` (`references/qa-gates.md`). Fix failures before finishing!
6. **Deliver:** Return concise summary + clickable `file:///` links to final MP4, contact sheet, and key artifacts.

## 3. GTW 9-Plugin Cross-Handoff Map

| Need | Route to Plugin |
| :--- | :--- |
| Raw video editing, jump-cuts, captions, audio ducking, compression, watermark | `video-editors-plugin-genius-trading-wallah` |
| 2D/3D animation, documentaries, Shorts, Hindi history, shadow puppet, fonts | `video-making-plugin-genius-trading-wallah` |
| YouTube SEO, hooks, viral scripts, chapters, retention, video-to-notes | `youtube-plugin-genius-trading-wallah` |
| Thumbnails, posters, ebook/PDF covers, img-to-script prompts | `image-making-plugin-genius-trading-wallah` |
| Canva brand checks, bulk create, social media resize | `canva-plugin-genius-trading-wallah` |
| Bilingual emails, brand voice profiles, token compression | `all-plugin-genius-trading-wallah` |
| Single-file offline mini web apps, mobile disk/download tools | `android-plugin-genius-trading-wallah` |
| Windows PC optimizer, disk cleaner, RAM booster, SHA-256 duplicate finder | `pc-plugin-genius-trading-wallah` |
| Creating, repairing, testing, converting to MCP, installing skills/plugins | `skill-creator-repair-installer-plugin` |

## 4. Shared Engine & Starter Kits
- Unified CLI: `python3 core/gtw_media.py preflight|keys|ass|audio-master|contact-sheet|verify-output|self-test`
- Templates & Presets: `templates/story_short_9x16.json`, `templates/documentary_16x9.json`, `templates/LINES_TEMPLATE.tsv`, `presets/modes.json`

## 5. Real AntiGem Loop & QA Scripts (Upstream `Dipeshkrydv/antigem_plugins`)
- `core/antigravity_loop.py` (+ `core/engine/styles.py`) — compiles `SHOTS.json` / `ELEMENTS.tsv` → `antigravity-loop-manifest.json`
- `scripts/antigravity-bulk-loop.py` — async `run_workflow` continuous resumable asset loop (Master Style Anchor + Character Ref lock + retries + checkpointing)
- `core/critique.py` (+ `styles/`) — 12-Gate Critique QA Agent (`--fix`, `--strict`)
- `scripts/qa_validator.py` — 10-Gate Pre-Render & Post-Render QA Validator
