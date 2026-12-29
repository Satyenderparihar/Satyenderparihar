# Changelog — pc-plugin-genius-trading-wallah

## v1.5.0
- Added portable cross-platform `scripts/pc_toolkit.py` CLI (`check-path`, 3-stage SHA-256 `scan-dupes`, `disk-usage`, `self-test`) — zero hardcoded `D:\` dependency.

## v1.4.0
- Added **5 real working AntiGem MCP tools** (`worker.js`): 3-stage SHA-256 duplicate planner, protected path safety guard, dry-run cleanup/updater command builder, storage stats calculator, and plugin status.

## v1.3.0
- Upgraded `rules/AGENTS.md`, `agents/README.md`, and added `references/safety-and-qa.md` (dry-run, 3-stage SHA-256, reversible quarantine & Windows safety).

## v1.2.1
- Cleanup pass: removed redundant `.gitkeep` files and kept `.claude-plugin/plugin.json` synced.

## v1.2.0
- Upgraded to AntiGem v3 standard (`manifest_version: 3`, `skills/*.md` native entries for all 5 skills, fixed double YAML frontmatter + UTF-8 BOM + generic stub descriptions in 4 skills, synced `.claude-plugin/plugin.json`, and added bespoke SVG + 256×256 PNG icons).

## v1.1.0
- Initial AntiGem repository structure with 5 skills.
