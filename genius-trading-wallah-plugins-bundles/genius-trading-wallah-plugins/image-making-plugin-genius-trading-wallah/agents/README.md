# GTW · Image, Poster, Cover & Thumbnail Studio — Agent Routing & Progressive Disclosure Guide

## Loading Order (Keep Context Sharp)

1. Read `skills/<skill-name>.md` first via `get_skill` (AntiGem native entry point; `skills/<skill-name>/SKILL.md` for Claude Code / Antigravity).
2. Load targeted playbooks from `references/` only when needed via `get_skill_file`:
   - `references/examples.md`
   - `references/visual-qa-gates.md`
3. Execute bundled scripts/templates inside `skills/<skill-name>/` only after preflight checks pass.

## Included Skills (5)

- `image-making` (`skills/image-making.md`)
- `img-to-script` (`skills/img-to-script.md`)
- `pdf-ebook-cover-generator` (`skills/pdf-ebook-cover-generator.md`)
- `poster-maker` (`skills/poster-maker.md`)
- `thumbnail-director` (`skills/thumbnail-director.md`)
