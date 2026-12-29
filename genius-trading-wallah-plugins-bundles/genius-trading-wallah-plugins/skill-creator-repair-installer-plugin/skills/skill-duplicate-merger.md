---
name: "skill-duplicate-merger"
description: "Detect overlapping, duplicate, or misplaced skills across plugins and cleanly merge or re-categorize them into one canonical skill without losing any instructions or scripts."
---

# Skill Duplicate Detector & Safe Merger

Eliminate scattered, duplicate, or stale skills cleanly while preserving 100% of unique content.

## Safe Merge Workflow
1. **Scan All Plugins:** Compare skill IDs, frontmatter descriptions, bundled scripts, and launcher menus across all plugins.
2. **Classify Matches:**
   - **Exact Duplicate:** Identical files → keep canonical copy in the best-fit plugin.
   - **Partial Overlap:** Merge unique rules/scripts/references from both into the stronger canonical skill.
   - **Misplaced Skill:** Move **both** `skills/<name>.md` and `skills/<name>/` into the right domain plugin.
3. **Backup First:** Never delete original content until the merged file is written and verified.
4. **Update References:** Sync launcher menus, `rules/AGENTS.md`, `plugin.json`, `manifest.json`, `antigem-plugins.json`, `skills-index.json`, and `README.md`.
5. **Validate:** Run `python3 scripts/validate_plugins.py` and confirm exact total skill count.
