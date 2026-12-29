# GTW · AI Productivity & Writing Utilities — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/antigem-workflow.md`
   - `references/examples.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (3)

- `ai-token-saved-with-headroom` (`skills/ai-token-saved-with-headroom.md`)
- `email-and-application-creator-any-topic` (`skills/email-and-application-creator-any-topic.md`)
- `voice-builder` (`skills/voice-builder.md`)
