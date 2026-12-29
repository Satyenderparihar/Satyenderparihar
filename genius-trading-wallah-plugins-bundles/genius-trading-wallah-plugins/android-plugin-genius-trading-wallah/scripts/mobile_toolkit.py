#!/usr/bin/env python3
"""GTW Android/Mobile Toolkit CLI (scripts/mobile_toolkit.py) — zero-deletion & offline-first.

Subcommands:
  sort-downloads <dir> [--apply]  Organize Downloads into emoji folders without overwriting
  disk-report <dir> [--top 20]    Read-only largest files breakdown
  audit-html <file.html>          Verify offline-first, viewport, popup, XSS & localStorage rules
  self-test                       Automated offline self-test
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import tempfile
from pathlib import Path

FOLDER_RULES = [
    ("🎬 Videos", {".mp4", ".mkv", ".mov", ".avi", ".webm", ".m4v", ".3gp"}),
    ("📸 Photos", {".jpg", ".jpeg", ".png", ".webp", ".gif", ".heic", ".svg"}),
    ("🎵 Audio", {".mp3", ".wav", ".m4a", ".ogg", ".flac", ".aac", ".opus"}),
    ("📄 Documents", {".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".md", ".csv"}),
    ("📦 Archives", {".zip", ".rar", ".7z", ".tar", ".gz", ".bz2"}),
    ("📱 APKs", {".apk", ".xapk", ".aab"}),
    ("💻 Code & Scripts", {".py", ".js", ".mjs", ".ts", ".html", ".css", ".json", ".sh", ".bat"}),
]


def classify(path: Path) -> str:
    ext = path.suffix.lower()
    for folder, exts in FOLDER_RULES:
        if ext in exts:
            return folder
    return "📁 Others"


def audit_html(html: str) -> dict:
    issues: list[str] = []
    score = 100
    if not re.search(r'name=["\']viewport["\']', html, re.I):
        issues.append("Missing <meta name='viewport'>.")
        score -= 20
    if re.search(r'<(?:script|link|img)[^>]+(?:src|href)=["\']https?://', html, re.I):
        issues.append("External HTTP/CDN dependency violates offline-first rule.")
        score -= 30
    if re.search(r"\b(?:alert|confirm|prompt)\s*\(", html):
        issues.append("Blocking popup (alert/confirm/prompt) detected.")
        score -= 20
    if "localStorage." in html and not re.search(r"try\s*\{", html):
        issues.append("localStorage used without try/catch.")
        score -= 10
    if "innerHTML" in html:
        issues.append("innerHTML detected — prefer textContent or escaping.")
        score -= 10
    return {"valid": not issues, "score": max(0, score), "issues": issues}


def sort_directory(target: Path, apply: bool = False) -> list[dict]:
    moves: list[dict] = []
    reserved: set[Path] = set()
    for f in sorted(target.iterdir()):
        if not f.is_file() or f.name.startswith("."):
            continue
        folder = target / classify(f)
        dst = folder / f.name
        i = 1
        while dst.exists() or dst in reserved:
            dst = folder / f"{f.stem} ({i}){f.suffix}"
            i += 1
        reserved.add(dst)
        if apply:
            folder.mkdir(parents=True, exist_ok=True)
            shutil.move(str(f), str(dst))
        moves.append({"from": f.name, "to": str(dst.relative_to(target))})
    return moves


def cmd_sort(args: argparse.Namespace) -> int:
    target = Path(args.directory).resolve()
    moves = sort_directory(target, apply=args.apply)
    print(json.dumps({"directory": str(target), "applied": args.apply, "count": len(moves), "moves": moves}, indent=2, ensure_ascii=False))
    return 0


def cmd_disk(args: argparse.Namespace) -> int:
    target = Path(args.directory).resolve()
    files = sorted(((f.stat().st_size, f.relative_to(target).as_posix()) for f in target.rglob("*") if f.is_file()), reverse=True)
    total = sum(s for s, _ in files)
    print(json.dumps({
        "total_bytes": total,
        "top": [{"path": p, "bytes": s, "pct": round(100 * s / total, 1) if total else 0} for s, p in files[: args.top]],
    }, indent=2))
    return 0


def cmd_audit(args: argparse.Namespace) -> int:
    res = audit_html(Path(args.html_file).read_text(encoding="utf-8"))
    print(json.dumps(res, indent=2))
    return 0 if res["valid"] else 1


def cmd_self_test(_args: argparse.Namespace) -> int:
    assert audit_html('<meta name="viewport" content="width=device-width"><div>ok</div>')["valid"]
    assert not audit_html('<script src="https://cdn.example.com/x.js"></script><script>alert(1)</script>')["valid"]
    with tempfile.TemporaryDirectory() as td:
        d = Path(td)
        (d / "clip.mp4").write_bytes(b"v")
        (d / "app.apk").write_bytes(b"a")
        (d / "doc.pdf").write_bytes(b"d")
        moves = sort_directory(d, apply=True)
        assert len(moves) == 3
        assert (d / "🎬 Videos" / "clip.mp4").is_file()
        assert (d / "📱 APKs" / "app.apk").is_file()
        assert (d / "📄 Documents" / "doc.pdf").is_file()
    print("PASS: mobile_toolkit.py self-test OK")
    return 0


def main() -> int:
    p = argparse.ArgumentParser(description="GTW Android/Mobile Toolkit")
    sub = p.add_subparsers(dest="cmd", required=True)
    s1 = sub.add_parser("sort-downloads")
    s1.add_argument("directory")
    s1.add_argument("--apply", action="store_true")
    s1.set_defaults(func=cmd_sort)
    s2 = sub.add_parser("disk-report")
    s2.add_argument("directory")
    s2.add_argument("--top", type=int, default=20)
    s2.set_defaults(func=cmd_disk)
    s3 = sub.add_parser("audit-html")
    s3.add_argument("html_file")
    s3.set_defaults(func=cmd_audit)
    sub.add_parser("self-test").set_defaults(func=cmd_self_test)
    args = p.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
