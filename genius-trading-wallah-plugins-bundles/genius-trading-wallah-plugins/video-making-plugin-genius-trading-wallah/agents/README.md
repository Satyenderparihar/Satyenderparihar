# GTW · Video Making & Animation Studio — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/antigem-workflow.md`
   - `references/audio-mastering.md`
   - `references/cross-platform.md`
   - `references/examples.md`
   - `references/qa-gates.md`
   - `references/troubleshooting.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (16)

- `3d-shorts-skill` (`skills/3d-shorts-skill.md`)
- `anil-digital-services` (`skills/anil-digital-services.md`)
- `documentary-2d-animation` (`skills/documentary-2d-animation.md`)
- `evidence-board-doc` (`skills/evidence-board-doc.md`)
- `font-installer` (`skills/font-installer.md`)
- `growkaz-cutout-tales` (`skills/growkaz-cutout-tales.md`)
- `hindi-historical-documentary-neon4` (`skills/hindi-historical-documentary-neon4.md`)
- `horror-2d-animation` (`skills/horror-2d-animation.md`)
- `kids-motivation-2d` (`skills/kids-motivation-2d.md`)
- `money-explainer-reels` (`skills/money-explainer-reels.md`)
- `moneyprinter-turbo-shorts` (`skills/moneyprinter-turbo-shorts.md`)
- `mystery-documentary-skill` (`skills/mystery-documentary-skill.md`)
- `shadow-puppet-theatre` (`skills/shadow-puppet-theatre.md`)
- `story-shorts-3d` (`skills/story-shorts-3d.md`)
- `video-making` (`skills/video-making.md`)
- `video-making-plugin` (`skills/video-making-plugin.md`)
