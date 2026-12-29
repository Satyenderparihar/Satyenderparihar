#!/usr/bin/env python3
"""
scaffold_skill.py — One-Command UQGS-Compliant Skill Scaffolder
Creates a complete, modular Antigravity skill directory with SKILL.md,
scripts/, references/, assets/, and tests/eval_triggers.json.
"""

import argparse
import json
import os
import re
import sys
from pathlib import Path


VALID_DOMAINS = (
    "general",
    "ai-agents",
    "video",
    "trading",
    "coding",
    "design",
    "research",
    "automation",
)


def normalize_name(raw: str) -> str:
    slug = re.sub(r"[^a-z0-9-]+", "-", raw.strip().lower()).strip("-")
    slug = re.sub(r"-{2,}", "-", slug)
    if not slug:
        raise ValueError("Skill name must contain at least one alphanumeric character.")
    return slug


def build_skill_md(name: str, domain: str, description: str) -> str:
    title = " ".join(w.capitalize() for w in name.split("-"))
    return f"""---
name: {name}
description: {description}
---

# {title}

**Domain:** `{domain}`  
**Mode:** Autonomous & Modular (UQGS-Compliant)

## 1. Trigger & Scope
- Activate when the user requests tasks matching: `{description}`.
- Do NOT activate for unrelated domains or tasks outside `{domain}`.

## 2. Execution Workflow
1. **Understand**: Parse user goal, constraints, and target environment (Windows / Android Termux).
2. **Discover**: Check existing files, dependencies, and available tools.
3. **Execute**: Run deterministic automation via `scripts/` where applicable.
4. **Verify**: Validate outputs against domain quality checks and `tests/eval_triggers.json`.
5. **Deliver**: Return verified file paths, command results, and next steps.

## 3. Safety & Quality Rules
- Never fabricate test results, file paths, or tool outputs.
- Never hardcode secrets, API keys, or tokens.
- Ask for explicit user confirmation before destructive or irreversible actions.
"""


def build_eval_triggers(name: str, domain: str) -> dict:
    readable = name.replace("-", " ")
    return {
        "skill": name,
        "domain": domain,
        "positive_triggers": [
            f"Run {readable} on my current project",
            f"Use {name} to automate this {domain} task",
            f"Help me with {readable}",
        ],
        "negative_triggers": [
            "What is the weather today?",
            "Write a random poem about the ocean",
        ],
    }


def scaffold(name: str, target_root: Path, domain: str, description: str) -> Path:
    skill_dir = target_root / name
    for sub in ("scripts", "references", "assets", "tests"):
        (skill_dir / sub).mkdir(parents=True, exist_ok=True)

    skill_md = skill_dir / "SKILL.md"
    if not skill_md.exists():
        skill_md.write_text(build_skill_md(name, domain, description), encoding="utf-8")

    eval_file = skill_dir / "tests" / "eval_triggers.json"
    if not eval_file.exists():
        eval_file.write_text(
            json.dumps(build_eval_triggers(name, domain), indent=2) + "\n",
            encoding="utf-8",
        )

    return skill_dir


def main() -> int:
    parser = argparse.ArgumentParser(description="Scaffold a UQGS-compliant Antigravity skill.")
    parser.add_argument("name", help="Skill name (work-first lowercase hyphenated)")
    parser.add_argument("--target", default=".", help="Parent directory for the new skill")
    parser.add_argument("--domain", default="general", choices=VALID_DOMAINS, help="Skill domain")
    parser.add_argument(
        "--description",
        default="Automates the requested workflow end-to-end with verified outputs.",
        help="Trigger-rich YAML description",
    )
    args = parser.parse_args()

    try:
        name = normalize_name(args.name)
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    skill_dir = scaffold(name, Path(args.target).resolve(), args.domain, args.description)
    print(f"OK: Scaffolded skill '{name}' at {skill_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
