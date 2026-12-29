# GTW · PC Optimizer & Duplicate Finder — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/examples.md`
   - `references/safety-and-qa.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (5)

- `duplicate-file-finder-any-device` (`skills/duplicate-file-finder-any-device.md`)
- `pc-disk-cleaner` (`skills/pc-disk-cleaner.md`)
- `pc-optimizer-master` (`skills/pc-optimizer-master.md`)
- `pc-ram-booster` (`skills/pc-ram-booster.md`)
- `pc-system-updater` (`skills/pc-system-updater.md`)
