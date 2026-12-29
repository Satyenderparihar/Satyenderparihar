# GTW · Skill & Plugin Creator Toolkit — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/antigem-spec-checklist.md`
   - `references/examples.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (11)

- `plu` (`skills/plu.md`)
- `plugin-creator` (`skills/plugin-creator.md`)
- `plugin-cross-platform-tester` (`skills/plugin-cross-platform-tester.md`)
- `plugin-version-releaser` (`skills/plugin-version-releaser.md`)
- `skill-creator-autometically` (`skills/skill-creator-autometically.md`)
- `skill-creator-plugin` (`skills/skill-creator-plugin.md`)
- `skill-duplicate-merger` (`skills/skill-duplicate-merger.md`)
- `skill-installer` (`skills/skill-installer.md`)
- `skill-plugin-creator-repair-installer` (`skills/skill-plugin-creator-repair-installer.md`)
- `skill-repair` (`skills/skill-repair.md`)
- `skill-to-mcp-converter` (`skills/skill-to-mcp-converter.md`)
