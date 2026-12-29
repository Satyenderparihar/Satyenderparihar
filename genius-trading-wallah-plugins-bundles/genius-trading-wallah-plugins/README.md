# Genius Trading Wallah — AntiGem Plugin Repository

[![Validate AntiGem Plugins](https://github.com/Satyenderparihar/genius-trading-wallah-plugins/actions/workflows/validate.yml/badge.svg)](https://github.com/Satyenderparihar/genius-trading-wallah-plugins/actions/workflows/validate.yml)

Add this repository in **AntiGem → Settings → Custom AntiGem Plugins → Repositories**:

```text
Satyenderparihar/genius-trading-wallah-plugins
```

All **11 plugins**, **99 skills**, and **56 live MCP tools** follow the official AntiGem v3 specification (`manifest_version: 3`, `skills/<name>.md` native entry points, sandbox-safe `worker.js`, bespoke SVG + 256×256 PNG icons) **while keeping full `skills/<name>/SKILL.md` compatibility** for Claude Code and Antigravity.

## Included Plugins (11 Plugins · 99 Skills · 56 Live MCP Tools)

| Icon | Plugin | Version | Skills | MCP Tools | Bundled Media | Description |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| <img src="all-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="all-plugin-genius-trading-wallah" /> | [**GTW · AI Productivity & Writing Utilities**](all-plugin-genius-trading-wallah/) (`all-plugin-genius-trading-wallah`) | `v1.7.0` | 3 | `6` | — | 3 general AI productivity & writing skills + 6 live MCP tools: Headroom token compression (preserving errors/paths/numbers), bilingual EN+HI email & application drafter, and brand voice-profile analyzer & storage. |
| <img src="android-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="android-plugin-genius-trading-wallah" /> | [**GTW · Android Mini-Apps & Storage Toolkit**](android-plugin-genius-trading-wallah/) (`android-plugin-genius-trading-wallah`) | `v1.5.0` | 3 | `5` | — | 3 Android & mobile utility skills + 5 live MCP tools: single-file offline-first HTML5/CSS/JS mini web app scaffolder & QA validator, collision-safe Downloads folder auto-classifier, and read-only disk space report formatter. |
| <img src="pc-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="pc-plugin-genius-trading-wallah" /> | [**GTW · PC Optimizer & Duplicate Finder**](pc-plugin-genius-trading-wallah/) (`pc-plugin-genius-trading-wallah`) | `v1.5.0` | 5 | `5` | — | 5 PC & cross-device maintenance skills + 5 live MCP tools: 3-stage SHA-256 duplicate planner (quarantine-safe), protected system path guard, dry-run Windows/macOS/Linux cleanup & updater command builder, and storage stats calculator. |
| <img src="canva-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="canva-plugin-genius-trading-wallah" /> | [**GTW · Canva Design & Brand Studio**](canva-plugin-genius-trading-wallah/) (`canva-plugin-genius-trading-wallah`) | `v1.4.0` | 10 | `6` | — | 10 Canva skills + 6 live MCP tools: brand kit storage & RGB compliance checker, multi-platform social resize specs, CSV bulk-create validator, CLI workflows, design editing, and feedback implementation. |
| <img src="youtube-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="youtube-plugin-genius-trading-wallah" /> | [**GTW · YouTube Growth, Short-Form & Video-to-Notes**](youtube-plugin-genius-trading-wallah/) (`youtube-plugin-genius-trading-wallah`) | `v1.9.0` | 24 | `7` | — | 25 YouTube & short-form creator skills + 7 live MCP tools: universal video-to-notes guide, SEO optimizer, viral hooks & scripts, competitor outlier analyzer, A/B title/thumbnail linter, YouTube chapter validator, retention/edit CLI tools, yt-dlp research, and Reels/Shorts engines. |
| <img src="video-editors-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="video-editors-plugin-genius-trading-wallah" /> | [**GTW · Video Editors & Post-Production**](video-editors-plugin-genius-trading-wallah/) (`video-editors-plugin-genius-trading-wallah`) | `v1.8.0` | 9 | `6` | 28 SFX + 8 BGM | 9 autonomous video & audio editing skills + 6 live MCP tools + 28 bundled SFX + 8 mood BGM beds: end-to-end raw editor, AI Shorts clipper, drift-free jump-cuts, Devanagari-safe captions, -14 LUFS loudness & ducking, voiceover master, compressor, universal downloader, and watermark cleaner. |
| <img src="video-making-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="video-making-plugin-genius-trading-wallah" /> | [**GTW · Video Making & Animation Studio**](video-making-plugin-genius-trading-wallah/) (`video-making-plugin-genius-trading-wallah`) | `v1.11.0` | 16 | `8` | 28 SFX + 8 BGM, 32 Fonts | 16 video making & animation skills + 8 live MCP tools + 32 fonts + 28 SFX + 8 BGM + AntiGem's real loop & QA engines (`antigravity_loop.py`, `antigravity-bulk-loop.py`, `critique.py`, `qa_validator.py`). |
| <img src="image-making-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="image-making-plugin-genius-trading-wallah" /> | [**GTW · Image, Poster, Cover & Thumbnail Studio**](image-making-plugin-genius-trading-wallah/) (`image-making-plugin-genius-trading-wallah`) | `v1.6.0` | 5 | `5` | — | 5 AI image & visual design skills + 5 live MCP tools: canvas specs, WCAG contrast ratio checker, structured poster/thumbnail/cover prompt builder, mobile thumbnail copy & Devanagari linter, and img-to-script workflows. |
| <img src="skill-creator-repair-installer-plugin/icon.svg" width="28" height="28" alt="skill-creator-repair-installer-plugin" /> | [**GTW · Skill & Plugin Creator Toolkit**](skill-creator-repair-installer-plugin/) (`skill-creator-repair-installer-plugin`) | `v1.3.0` | 11 | `6` | — | 11 developer toolkit skills + 6 live MCP tools: create, validate manifests/frontmatter, scaffold plugins, repair, deduplicate, convert skills to MCP schemas, bump semver, cross-platform test, release, and 1-click install AntiGem & Antigravity skills and plugins. |
| <img src="instagram-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="instagram-plugin-genius-trading-wallah" /> | [**GTW · Instagram Automation & OpenReply Studio**](instagram-plugin-genius-trading-wallah/) (`instagram-plugin-genius-trading-wallah`) | `v1.0.0` | 1 | `1` | — | Instagram comment-to-DM automation plugin powered by OpenReply (self-hosted Next.js + Prisma + worker app) and AntiGem skill/MCP helper. |
| <img src="token-saved-plugin-genius-trading-wallah/icon.svg" width="28" height="28" alt="token-saved-plugin-genius-trading-wallah" /> | [**GTW · Token Saver, GSD Workflow & Security Reliability**](token-saved-plugin-genius-trading-wallah/) (`token-saved-plugin-genius-trading-wallah`) | `v1.2.0` | 12 | `1` | — | 12 AI coding optimization, reliability & security skills in separate folders: Headroom local token compression (headroom/), Get Shit Done spec-driven workflow (get-shit-done/), and 10 Gravitas & Security skills (gravitas-security-skills/). |

## Dual Compatibility & Verification

- **AntiGem Mobile / PC:** Loads `manifest.json` (`manifest_version: 3`), `skills/<skill>.md`, and `worker.js` MCP servers directly.
- **Antigravity / Claude Code:** Uses `skills/<skill>/SKILL.md` + `plugin.json` seamlessly.
- **Full skill index:** See [`skills-index.json`](skills-index.json).

## Maintenance & Verification

```bash
python3 scripts/sync_versions.py        # Sync manifest.json, plugin.json & antigem-plugins.json
python3 scripts/build_skills_index.py   # Rebuild skills-index.json
python3 scripts/update_readme.py        # Regenerate this README.md
python3 scripts/validate_plugins.py     # Strict AntiGem v3 + worker.js validation
node scripts/test_mcp_workers.mjs       # Execute & verify all 54 live MCP tools + audio assets
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the release checklist. Licensed under the [MIT License](LICENSE).
