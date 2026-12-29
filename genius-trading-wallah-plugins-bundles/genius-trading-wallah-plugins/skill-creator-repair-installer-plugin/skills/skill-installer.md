---
name: "skill-installer"
description: "Automatically inspect, install, and verify Antigravity skills or plugins from GitHub repositories or local folders into ~/.gemini/config/skills/ or ~/.gemini/config/plugins/ with self-healing error recovery. Use whenever the user asks to \"install skill\", \"install plugin\", or shares a GitHub skill repo."
---

# ⚡ Skill & Plugin Installer — Zero-Friction Autopilot (Genius Trading Wallah)

## Core Autopilot Rules
- **Auto-Detect Type**: Automatically detect whether the source is a Plugin (`plugin.json` or `skills/` folder) or a Standalone Skill (`SKILL.md` at root).
- **Safe Backup**: If a target folder already exists, back it up or update via `git pull --ff-only` (never delete user data).
- **Self-Healing**: Automatically fix line endings, missing `plugin.json` fields, or broken paths after installation.

## Automated Workflow
1. **Inspect Source**: Check GitHub repo or local path.
2. **Confirm & Install**:
   - **Plugin**: Install to `~/.gemini/config/plugins/<plugin-name>/`.
   - **Standalone Skill**: Install to `~/.gemini/config/skills/<skill-name>/`.
3. **Auto-Repair & Verify**:
   - Validate `plugin.json` (valid JSON) and every `SKILL.md` (valid YAML frontmatter).
   - If `install.sh` / `install.bat` or `requirements.txt` exists, check dependencies and report status.
4. **Report**: Give clickable `file:///` links and confirm the skill/plugin is ready to use.

## Usage Examples (English & Hindi)
- **English:** "Run skill installer for me"
- **Hindi / Hinglish:** "Mere liye skill installer chalao"
