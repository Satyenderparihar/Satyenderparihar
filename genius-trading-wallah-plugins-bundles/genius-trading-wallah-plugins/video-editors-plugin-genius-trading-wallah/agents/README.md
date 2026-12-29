# GTW · Video Editors & Post-Production — Agent Routing & Progressive Disclosure Guide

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

## Included Skills (9)

- `ai-shorts-clipper` (`skills/ai-shorts-clipper.md`)
- `audio-loudness-ducking` (`skills/audio-loudness-ducking.md`)
- `auto-silence-jumpcut` (`skills/auto-silence-jumpcut.md`)
- `video-compressor-optimizer` (`skills/video-compressor-optimizer.md`)
- `video-downloader-all-type-video` (`skills/video-downloader-all-type-video.md`)
- `video-editor` (`skills/video-editor.md`)
- `video-watermark-cleaner` (`skills/video-watermark-cleaner.md`)
- `viral-captions-burner` (`skills/viral-captions-burner.md`)
- `voiceover-master` (`skills/voiceover-master.md`)
