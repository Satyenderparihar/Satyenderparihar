---
name: "plugin-creator"
description: "Automatically package skills, rules, and 1-click installers (install.sh, install.bat) into a complete Genius Trading Wallah Antigravity plugin, install it locally, and push to GitHub in one shot. Use whenever the user asks to \"create a plugin\", \"package skills into plugin\", or \"plugin banao\"."
---

# ⚡ Plugin Creator — End-to-End Autopilot (Genius Trading Wallah)

## Core Autopilot Rules
- **100% End-to-End**: Create the project, generate all files, install locally, and push to GitHub automatically.
- **Cross-Platform Ready**: Always include both `install.sh` (Linux/macOS/Termux) and `install.bat` (Windows).

## Automated Workflow
1. **Initialize**: Create `D:\Antigravity\🧩 <plugin-name>\` on Windows (or `~/Antigravity/<plugin-name>/` on macOS/Linux).
2. **Generate Core Files**:
   - `plugin.json` (`name`, `displayName`, `description`, `version`, `repository`, `suggestedPrompts`).
   - `rules/AGENTS.md` (autopilot & storage rules).
   - `skills/<skill-name>/SKILL.md` for each skill.
   - `README.md`, `install.sh`, and `install.bat`.
3. **Local Install & Verify**:
   - Copy to `~/.gemini/config/plugins/<plugin-name>/` and validate `plugin.json` + all `SKILL.md` files.
4. **Auto-Push to GitHub**:
   - `git init -b main`, `git add .`, `git commit`, and `git push -u origin main`.
   - Return clickable `file:///` links and the GitHub repo URL.

## Usage Examples (English & Hindi)
- **English:** "Run plugin creator for me"
- **Hindi / Hinglish:** "Mere liye plugin creator chalao"
