# Official AntiGem v3 Plugin Spec Checklist

Every created, repaired, or released plugin MUST pass all checks from AntiGem's official `extension_docs/plugin-repository.md`, `extension_docs/skills.md`, and `tools/community.py`:

## 1. Required Layout (Dual-Compatible)
- `manifest.json` (`manifest_version: 3`, `id`, `name`, `version` semver, `description`, `author`, `icon`, `icons`, `skills: "skills"`)
- `icon.svg` + `icon.png` (`128×128` or `256×256` square PNG fallback)
- `skills/<skill-name>.md` directly inside `skills/` (**mandatory** for AntiGem native `get_skills` / `get_skill` / `/plu:`)
- `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity compatibility
- `rules/AGENTS.md`, `references/*.md`, `agents/README.md`, `CHANGELOG.md`, `install.sh` (`chmod +x`), `install.bat`

## 2. Hard Bridge Limits
- Max **5,000 files** per plugin
- Max **32 MiB** per individual file
- Max **128 MiB** total per plugin
- Valid UTF-8 (no BOM `\ufeff`, no mojibake, no duplicate YAML frontmatter, no triple-escaped `\\\"` quotes)
- Zero committed `__pycache__/`, `*.pyc`, `.env`, or hardcoded API keys/tokens

## 3. Release Parity
Keep `version` strictly identical across: `manifest.json` ↔ `plugin.json` ↔ `.claude-plugin/plugin.json` (if present) ↔ root `antigem-plugins.json`. Always run:
```bash
python3 scripts/sync_versions.py
python3 scripts/build_skills_index.py
python3 scripts/update_readme.py
python3 scripts/validate_plugins.py
```
