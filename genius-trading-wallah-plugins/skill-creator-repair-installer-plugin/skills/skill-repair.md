---
name: "skill-repair"
description: "Automatically diagnose, back up, and self-heal broken Antigravity skills or plugins (invalid YAML frontmatter, broken JSON, encoding issues, missing fields, or OS path mismatches). Use whenever the user says \"repair skill\", \"fix plugin\", or \"skill not loading\"."
---

# ⚡ Skill & Plugin Repair — Self-Healing Autopilot (Genius Trading Wallah)

## Core Autopilot Rules
- **Zero-Deletion Safety**: Always create a `.bak` backup before patching any broken file.
- **Auto-Fix Everything**: Fix YAML/JSON syntax, UTF-8 BOM/encoding, CRLF/LF issues, and missing `plugin.json` fields automatically without asking the user to edit files.

## Automated Workflow
1. **Fast Scan & Diagnose**:
   - Validate `plugin.json` (must be valid JSON with `name`, `displayName`, `description`, `version`).
   - Validate every `skills/*/SKILL.md` (must start with `---`, have `name:` and `description:`, and close with `---`).
   - Check for broken symlinks, `/tmp/` hardcoded paths on Windows, or `python3` vs `python` mismatches.
2. **Backup & Patch**:
   - Back up affected files, then apply clean fixes in place.
3. **Re-Verify**:
   - Re-parse `plugin.json` and all `SKILL.md` files to confirm 0 errors.
   - Report exact fixes made with clickable `file:///` links.

## Usage Examples (English & Hindi)
- **English:** "Run skill repair for me"
- **Hindi / Hinglish:** "Mere liye skill repair chalao"
