#!/usr/bin/env python3
"""Strict validator for Genius Trading Wallah AntiGem plugins.

Checks rules from AntiGem's official extension_docs/plugin-repository.md,
extension_docs/skills.md, and antigem/antigem_plugins/tools/community.py:
- Size & file-count limits (<=5000 files, <=32 MiB/file, <=128 MiB/plugin)
- Valid JSON, UTF-8 (no BOM, no mojibake), semver versions, valid IDs & skill names
- manifest_version == 3, version parity across manifest.json / plugin.json / index
- Required icon.svg & icon.png present
- AntiGem-native skills/<name>.md present for every skill folder with valid YAML frontmatter
- No duplicate YAML frontmatter, no generic "Skill for ..." stub descriptions
- No __pycache__, *.pyc, or obvious hardcoded API secret leaks
- Valid Python and Bash syntax
"""
import ast
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$")
SKILL_RE = re.compile(r"^[A-Za-z0-9._-]+$")
SEMVER_RE = re.compile(r"^v?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.+-]+)?$")
LEAK_RE = re.compile(r"(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|xox[baprs]-[A-Za-z0-9-]{10,})")
MOJIBAKE = ("â€”", "â€“", "â€™", "â€œ", "â€\x9d", "Ã¢â‚¬", "ï»¿", "\ufffd")

MAX_FILES = 5000
MAX_FILE = 32 << 20
MAX_TOTAL = 128 << 20


def check_frontmatter(path: Path, errors: list[str]) -> None:
    raw = path.read_bytes()
    if raw.startswith(b"\xef\xbb\xbf"):
        errors.append(f"UTF-8 BOM found in {path.relative_to(ROOT)}")
    text = raw.decode("utf-8")
    if not text.startswith("---\n"):
        errors.append(f"Missing YAML frontmatter in {path.relative_to(ROOT)}")
        return
    m = re.match(r"^---\n(.*?)\n---\s*\n", text, re.S)
    if not m:
        errors.append(f"Unclosed YAML frontmatter in {path.relative_to(ROOT)}")
        return
    fm = m.group(1)
    if not re.search(r"^name\s*:\s*\S+", fm, re.M):
        errors.append(f"Missing frontmatter 'name' in {path.relative_to(ROOT)}")
    if not re.search(r"^description\s*:\s*\S+", fm, re.M):
        errors.append(f"Missing frontmatter 'description' in {path.relative_to(ROOT)}")
    if re.search(r"^description\s*:\s*[\"']?Skill for ", fm, re.M):
        errors.append(f"Generic stub description in {path.relative_to(ROOT)}")
    if re.match(r"^---\n.*?\n---\s*\n\ufeff?---\n", text, re.S):
        errors.append(f"Duplicate YAML frontmatter in {path.relative_to(ROOT)}")
    if r'\\\"' in fm:
        errors.append(f"Double-escaped quotes in frontmatter of {path.relative_to(ROOT)}")


def main() -> int:
    errors: list[str] = []
    idx_path = ROOT / "antigem-plugins.json"
    idx = json.loads(idx_path.read_text(encoding="utf-8"))

    if not idx.get("plugins"):
        errors.append("antigem-plugins.json has no plugins")

    seen_ids: set[str] = set()
    total_skills = 0

    for entry in idx["plugins"]:
        pid = entry.get("id", "")
        rel = entry.get("path", "")
        if not ID_RE.match(pid):
            errors.append(f"Invalid plugin id: {pid!r}")
        if pid in seen_ids:
            errors.append(f"Duplicate plugin id: {pid}")
        seen_ids.add(pid)

        pdir = ROOT / rel
        if not pdir.is_dir():
            errors.append(f"Missing plugin directory: {rel}")
            continue

        # Size & count limits (official bridge limits)
        files = [f for f in pdir.rglob("*") if f.is_file()]
        if len(files) > MAX_FILES:
            errors.append(f"{rel}: {len(files)} files exceeds MAX_FILES ({MAX_FILES})")
        total_bytes = 0
        for f in files:
            sz = f.stat().st_size
            total_bytes += sz
            if sz > MAX_FILE:
                errors.append(f"{f.relative_to(ROOT)}: {sz} bytes exceeds MAX_FILE ({MAX_FILE})")
            if "__pycache__" in f.parts or f.suffix in {".pyc", ".pyo"}:
                errors.append(f"Bytecode junk file committed: {f.relative_to(ROOT)}")
            if f.suffix in {".md", ".json", ".py", ".sh", ".svg", ".yml", ".yaml"} and sz < 2_000_000:
                try:
                    txt = f.read_text(encoding="utf-8")
                except UnicodeDecodeError as e:
                    errors.append(f"Invalid UTF-8 in {f.relative_to(ROOT)}: {e}")
                    continue
                for bad in MOJIBAKE:
                    if bad in txt:
                        errors.append(f"Mojibake {bad!r} in {f.relative_to(ROOT)}")
                        break
                if LEAK_RE.search(txt):
                    errors.append(f"Possible hardcoded secret in {f.relative_to(ROOT)}")
        if total_bytes > MAX_TOTAL:
            errors.append(f"{rel}: {total_bytes} bytes exceeds MAX_TOTAL ({MAX_TOTAL})")

        # Manifest validation
        m_path = pdir / "manifest.json"
        if not m_path.exists():
            errors.append(f"Missing manifest.json in {rel}")
            continue
        m = json.loads(m_path.read_text(encoding="utf-8"))
        if m.get("manifest_version") != 3:
            errors.append(f"{rel}/manifest.json: manifest_version must be 3")
        if m.get("id") != pid:
            errors.append(f"{rel}/manifest.json: id {m.get('id')!r} != index id {pid!r}")
        ver = m.get("version", "")
        if not SEMVER_RE.match(ver):
            errors.append(f"{rel}/manifest.json: invalid semver {ver!r}")
        if ver != entry.get("version"):
            errors.append(f"{rel}: version mismatch manifest ({ver}) != index ({entry.get('version')})")
        for req in ("name", "description", "author", "icon", "skills"):
            if not m.get(req):
                errors.append(f"{rel}/manifest.json: missing required field {req!r}")
        icon_file = pdir / m.get("icon", "")
        if not icon_file.is_file():
            errors.append(f"{rel}: missing icon file {m.get('icon')!r}")
        if not (pdir / "icon.png").is_file():
            errors.append(f"{rel}: missing icon.png fallback")

        # plugin.json parity
        pj_path = pdir / "plugin.json"
        if pj_path.exists():
            pj = json.loads(pj_path.read_text(encoding="utf-8"))
            if pj.get("version") != ver:
                errors.append(f"{rel}/plugin.json: version {pj.get('version')} != manifest {ver}")
        cpj_path = pdir / ".claude-plugin" / "plugin.json"
        if cpj_path.exists():
            cpj = json.loads(cpj_path.read_text(encoding="utf-8"))
            if cpj.get("version") != ver:
                errors.append(f"{rel}/.claude-plugin/plugin.json: version {cpj.get('version')} != manifest {ver}")

        # Disallow stray SKILL.md at plugin root
        if (pdir / "SKILL.md").exists():
            errors.append(f"{rel}: stray root SKILL.md outside skills/")

        # Validate worker.js & mcp_tools if declared
        tools = m.get("mcp_tools") or []
        worker_file = pdir / (m.get("worker") or (m.get("background") or {}).get("service_worker", ""))
        if tools:
            if not worker_file.is_file():
                errors.append(f"{rel}: mcp_tools declared but worker.js missing")
            else:
                wtxt = worker_file.read_text(encoding="utf-8")
                if "chrome.runtime.onMessage.addListener" not in wtxt:
                    errors.append(f"{rel}/worker.js: missing chrome.runtime.onMessage.addListener")
                for forbidden in ("require(", "child_process", "getBuiltinModule", "eval("):
                    if forbidden in wtxt:
                        errors.append(f"{rel}/worker.js: unsafe/forbidden token {forbidden!r}")
                rj = subprocess.run(["node", "--check", str(worker_file)], capture_output=True, text=True)
                if rj.returncode != 0:
                    errors.append(f"{rel}/worker.js: JS syntax error: {rj.stderr.strip()}")
            seen_tools: set[str] = set()
            for ti, t in enumerate(tools):
                tn = t.get("name", "")
                if not re.match(r"^[a-z][a-z0-9_]{1,63}$", tn):
                    errors.append(f"{rel}: invalid mcp_tools[{ti}].name {tn!r}")
                if tn in seen_tools:
                    errors.append(f"{rel}: duplicate mcp_tools name {tn!r}")
                seen_tools.add(tn)
                if not isinstance(t.get("inputSchema"), dict) or t["inputSchema"].get("type") != "object":
                    errors.append(f"{rel}: mcp_tools[{ti}] ({tn}) missing object inputSchema")

        # Skills validation (AntiGem requires skills/<name>.md directly inside skills/)
        sdir = pdir / "skills"
        if not sdir.is_dir():
            errors.append(f"{rel}: missing skills/ directory")
            continue
        direct_mds = sorted(sdir.glob("*.md"))
        skill_subdirs = sorted([d for d in sdir.iterdir() if d.is_dir() and (d / "SKILL.md").exists()])
        if not direct_mds:
            errors.append(f"{rel}: no AntiGem-native skills/*.md files found!")
        direct_names = {f.stem for f in direct_mds}
        sub_names = {d.name for d in skill_subdirs}
        if direct_names != sub_names:
            errors.append(f"{rel}: mismatch between skills/*.md ({sorted(direct_names - sub_names)}) and skills/*/SKILL.md ({sorted(sub_names - direct_names)})")

        for md in direct_mds:
            if not SKILL_RE.match(md.stem):
                errors.append(f"{rel}: invalid skill filename {md.name!r}")
            check_frontmatter(md, errors)
            total_skills += 1
        for sd in skill_subdirs:
            check_frontmatter(sd / "SKILL.md", errors)

    # Syntax checks for all .py and .sh files
    for py in sorted(ROOT.rglob("*.py")):
        if ".git" in py.parts:
            continue
        try:
            src_txt = py.read_text(encoding="utf-8")
            if py.name == "antigravity-bulk-loop.py":
                compile(src_txt, str(py), "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
            else:
                ast.parse(src_txt)
        except Exception as e:
            errors.append(f"Python syntax error in {py.relative_to(ROOT)}: {e}")

    for sh in sorted(ROOT.rglob("*.sh")):
        if ".git" in sh.parts:
            continue
        r = subprocess.run(["bash", "-n", str(sh)], capture_output=True, text=True)
        if r.returncode != 0:
            errors.append(f"Bash syntax error in {sh.relative_to(ROOT)}: {r.stderr.strip()}")

    if errors:
        print(f"VALIDATION FAILED ({len(errors)} error(s)):")
        for err in errors:
            print(f"  - {err}")
        return 1

    print(f"PASS: All {len(idx['plugins'])} plugins and {total_skills} AntiGem-native skills passed strict validation!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
