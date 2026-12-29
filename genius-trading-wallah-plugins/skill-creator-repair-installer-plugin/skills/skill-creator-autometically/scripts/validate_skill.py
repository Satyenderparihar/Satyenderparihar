#!/usr/bin/env python3
"""UQGS 1.0 Skill Validator: validates structure, YAML frontmatter, secrets, and scripts."""
import py_compile
import re
import subprocess
import sys
from pathlib import Path

SECRET_PATTERNS = [
    re.compile(r"(?:api_key|apikey|secret|token|password)\s*[:=]\s*['\"][A-Za-z0-9_\-]{16,}['\"]", re.I),
    re.compile(r"sk-[A-Za-z0-9]{20,}"),
    re.compile(r"ghp_[A-Za-z0-9]{20,}"),
]


def validate_skill(skill_dir: str) -> int:
    root = Path(skill_dir)
    path = root / "SKILL.md"
    if not path.exists():
        print(f"ERROR: Missing {path}")
        return 1

    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        print("ERROR: SKILL.md must start with YAML frontmatter (---)")
        return 1

    parts = text.split("---", 2)
    if len(parts) < 3:
        print("ERROR: Unclosed YAML frontmatter")
        return 1

    frontmatter = parts[1]
    if "name:" not in frontmatter or "description:" not in frontmatter:
        print("ERROR: Frontmatter must include 'name:' and 'description:'")
        return 1

    # UQGS 1.0: Secret scan across SKILL.md and scripts/
    files_to_scan = [path]
    scripts_dir = root / "scripts"
    if scripts_dir.is_dir():
        files_to_scan.extend(p for p in scripts_dir.rglob("*") if p.is_file())

    for f in files_to_scan:
        try:
            content = f.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for pat in SECRET_PATTERNS:
            if pat.search(content):
                print(f"ERROR: Potential hardcoded secret detected in {f}")
                return 1

    # UQGS 1.0: Script syntax validation
    if scripts_dir.is_dir():
        for py_file in scripts_dir.rglob("*.py"):
            try:
                py_compile.compile(str(py_file), doraise=True)
            except py_compile.PyCompileError as exc:
                print(f"ERROR: Python syntax error in {py_file}: {exc}")
                return 1
        for sh_file in scripts_dir.rglob("*.sh"):
            res = subprocess.run(["bash", "-n", str(sh_file)], capture_output=True, text=True)
            if res.returncode != 0:
                print(f"ERROR: Shell syntax error in {sh_file}: {res.stderr}")
                return 1

    print(f"OK: {path} passed UQGS 1.0 validation.")
    return 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: validate_skill.py <skill-directory>")
        sys.exit(1)
    sys.exit(validate_skill(sys.argv[1]))
