# GTW · Android Mini-Apps & Storage Toolkit — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/examples.md`
   - `references/mobile-qa-gates.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (3)

- `disk-space-analyzer` (`skills/disk-space-analyzer.md`)
- `download-folder-auto-sorter` (`skills/download-folder-auto-sorter.md`)
- `prompt-to-mini-app-builder` (`skills/prompt-to-mini-app-builder.md`)
