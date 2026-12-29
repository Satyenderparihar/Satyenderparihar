# GTW · Canva Design & Brand Studio — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/antigem-workflow.md`
   - `references/examples.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (10)

- `canva` (`skills/canva.md`)
- `canva-brand-check` (`skills/canva-brand-check.md`)
- `canva-bulk-create` (`skills/canva-bulk-create.md`)
- `canva-bulk-quote-maker` (`skills/canva-bulk-quote-maker.md`)
- `canva-cli` (`skills/canva-cli.md`)
- `canva-design-feedback` (`skills/canva-design-feedback.md`)
- `canva-edit-design` (`skills/canva-edit-design.md`)
- `canva-implement-feedback` (`skills/canva-implement-feedback.md`)
- `canva-plugin` (`skills/canva-plugin.md`)
- `canva-resize-for-social-media` (`skills/canva-resize-for-social-media.md`)
