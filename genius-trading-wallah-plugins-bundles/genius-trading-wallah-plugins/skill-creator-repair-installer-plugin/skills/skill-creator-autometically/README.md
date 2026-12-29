# skill-creator-autometically

Universal Autonomous AI Skill Engineering Platform (**UMX 2.0 + UASE 6.0 + UQGS 1.0**).

## Structure
- `SKILL.md` — Core skill instructions (UMX-1.0 Phases 1–12, UMX 2.0 Phases 13–18, UASE 5.0/6.0 Sections 1–28, UQGS 1.0).
- `agents/skill-tester.md` — Independent QA verifier checklist.
- `assets/SKILL_TEMPLATE.md` — Standard starter template for new skills.
- `references/skill-standards.md` — Cross-platform paths and naming standards.
- `scripts/validate_skill.py` — Automated UQGS 1.0 validator (frontmatter, secrets, script syntax).
- `CHANGELOG.md` — Version history and upgrade notes.

## Usage
Run the validator on any skill directory:
```bash
python3 scripts/validate_skill.py /path/to/skill-dir
```
