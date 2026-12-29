#!/usr/bin/env python3
"""Skill Intelligence Dashboard & Registry Scanner (UMX 3.0)."""
import json
import sys
from pathlib import Path

DEFAULT_SKILLS_DIR = Path("/data/user/0/ai.antigem/files/home/.gemini/config/skills")


def scan_skills(skills_dir: Path) -> dict:
    if not skills_dir.is_dir():
        return {"error": f"Skills directory not found: {skills_dir}"}

    total = 0
    active = 0
    pending_validation = 0
    skills = []

    for entry in sorted(skills_dir.iterdir()):
        if not entry.is_dir() or entry.name.startswith("."):
            continue
        total += 1
        skill_md = entry / "SKILL.md"
        has_skill_md = skill_md.is_file()
        has_scripts = (entry / "scripts").is_dir()
        if has_skill_md:
            active += 1
        else:
            pending_validation += 1
        skills.append({
            "name": entry.name,
            "has_skill_md": has_skill_md,
            "has_scripts": has_scripts,
        })

    return {
        "skills_dir": str(skills_dir),
        "total_skills": total,
        "active_skills": active,
        "pending_validation": pending_validation,
        "skills": skills,
    }


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SKILLS_DIR
    report = scan_skills(target)
    print(json.dumps(report, indent=2))
