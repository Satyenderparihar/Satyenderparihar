#!/usr/bin/env python3
"""GTW Portable PC Toolkit (scripts/pc_toolkit.py) — dry-run & zero-deletion safe CLI.

Subcommands:
  check-path <path>                Block protected system/repo paths & traversal
  scan-dupes <dir> [--apply]       3-stage Size -> Partial SHA-256 -> Full SHA-256 duplicate finder
  disk-usage <dir> [--top 20]      Read-only largest files/folders report
  self-test                        Automated offline self-test using temp directory
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import os
import re
import shutil
import sys
import tempfile
from collections import defaultdict
from pathlib import Path

BLOCKED_PATTERNS = [
    re.compile(r"^[a-z]:\\?$", re.I),
    re.compile(r"^/$"),
    re.compile(r"^c:\\windows(\\|$)", re.I),
    re.compile(r"^c:\\program files", re.I),
    re.compile(r"^/(?:bin|sbin|usr|etc|boot|proc|sys|dev|system|library)(/|$)", re.I),
    re.compile(r"(?:^|[\\/])\.git(?:[\\/]|$)", re.I),
]


def fmt_bytes(b: int) -> str:
    if b >= 1 << 30:
        return f"{b / (1 << 30):.2f} GB"
    if b >= 1 << 20:
        return f"{b / (1 << 20):.2f} MB"
    if b >= 1 << 10:
        return f"{b / (1 << 10):.1f} KB"
    return f"{b} B"


def is_safe_path(raw: str) -> tuple[bool, str]:
    s = str(raw).strip()
    if not s:
        return False, "Empty path."
    if ".." in Path(s).parts:
        return False, "Path traversal (..) blocked."
    for pat in BLOCKED_PATTERNS:
        if pat.search(s):
            return False, f"Protected path blocked: {pat.pattern}"
    return True, "Safe user-level path."


def sha256_file(path: Path, partial: bool = False) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        if partial:
            h.update(f.read(65536))
            if path.stat().st_size > 131072:
                f.seek(-65536, os.SEEK_END)
                h.update(f.read(65536))
        else:
            for chunk in iter(lambda: f.read(1 << 20), b""):
                h.update(chunk)
    return h.hexdigest()


def find_duplicates(target: Path) -> tuple[list[dict], int]:
    by_size: dict[int, list[Path]] = defaultdict(list)
    for f in sorted(target.rglob("*")):
        if f.is_file() and not f.is_symlink() and ".git" not in f.parts:
            by_size[f.stat().st_size].append(f)

    groups: list[dict] = []
    reclaimable = 0
    for size, files in by_size.items():
        if len(files) < 2:
            continue
        by_part: dict[str, list[Path]] = defaultdict(list)
        for f in files:
            by_part[sha256_file(f, partial=True)].append(f)
        for pfiles in by_part.values():
            if len(pfiles) < 2:
                continue
            by_full: dict[str, list[Path]] = defaultdict(list)
            for f in pfiles:
                by_full[sha256_file(f, partial=False)].append(f)
            for digest, dfiles in by_full.items():
                if len(dfiles) < 2:
                    continue
                keep = dfiles[0]
                dupes = dfiles[1:]
                reclaimable += size * len(dupes)
                groups.append({
                    "hash": digest,
                    "size": size,
                    "keep": str(keep),
                    "duplicates": [str(d) for d in dupes],
                })
    return groups, reclaimable


def cmd_check_path(args: argparse.Namespace) -> int:
    ok, reason = is_safe_path(args.path)
    print(json.dumps({"path": args.path, "safe": ok, "reason": reason}, indent=2))
    return 0 if ok else 1


def cmd_scan_dupes(args: argparse.Namespace) -> int:
    ok, reason = is_safe_path(args.directory)
    if not ok:
        raise SystemExit(reason)
    target = Path(args.directory).resolve()
    groups, reclaimable = find_duplicates(target)
    moved = 0
    if args.apply and groups:
        qdir = Path(args.quarantine_dir) if args.quarantine_dir else target / "_Duplicates_Review"
        qdir.mkdir(parents=True, exist_ok=True)
        log_path = qdir / "duplicates_move_log.csv"
        with log_path.open("w", newline="", encoding="utf-8") as cf:
            writer = csv.writer(cf)
            writer.writerow(["original_path", "quarantine_path", "sha256", "size_bytes"])
            for g in groups:
                for dup in g["duplicates"]:
                    src = Path(dup)
                    dst = qdir / src.name
                    idx = 1
                    while dst.exists():
                        dst = qdir / f"{src.stem} ({idx}){src.suffix}"
                        idx += 1
                    shutil.move(str(src), str(dst))
                    writer.writerow([str(src), str(dst), g["hash"], g["size"]])
                    moved += 1
    print(json.dumps({
        "directory": str(target),
        "mode": "applied_quarantine" if args.apply else "dry_run",
        "duplicate_groups": len(groups),
        "reclaimable_bytes": reclaimable,
        "reclaimable_human": fmt_bytes(reclaimable),
        "moved_to_quarantine": moved,
        "groups": groups,
    }, indent=2))
    return 0


def cmd_disk_usage(args: argparse.Namespace) -> int:
    target = Path(args.directory).resolve()
    files = [(f.stat().st_size, str(f)) for f in target.rglob("*") if f.is_file() and not f.is_symlink()]
    files.sort(reverse=True)
    total = sum(sz for sz, _ in files)
    print(json.dumps({
        "directory": str(target),
        "total_files": len(files),
        "total_bytes": total,
        "total_human": fmt_bytes(total),
        "top": [{"path": p, "bytes": sz, "human": fmt_bytes(sz)} for sz, p in files[: args.top]],
    }, indent=2))
    return 0


def cmd_self_test(_args: argparse.Namespace) -> int:
    assert not is_safe_path(r"C:\Windows\System32")[0]
    assert not is_safe_path("/etc/passwd")[0]
    assert not is_safe_path("/repo/.git/config")[0]
    assert is_safe_path(r"D:\Antigravity\Downloads")[0]

    with tempfile.TemporaryDirectory() as td:
        d = Path(td)
        (d / "a.txt").write_bytes(b"GTW_DUPE_CONTENT" * 100)
        (d / "b.txt").write_bytes(b"GTW_DUPE_CONTENT" * 100)
        (d / "c.txt").write_bytes(b"UNIQUE_FILE_DATA" * 100)
        groups, reclaimable = find_duplicates(d)
        assert len(groups) == 1
        assert reclaimable == len(b"GTW_DUPE_CONTENT" * 100)
    print("PASS: pc_toolkit.py self-test OK")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="GTW Portable PC Toolkit")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p1 = sub.add_parser("check-path")
    p1.add_argument("path")
    p1.set_defaults(func=cmd_check_path)

    p2 = sub.add_parser("scan-dupes")
    p2.add_argument("directory")
    p2.add_argument("--quarantine-dir", default=None)
    p2.add_argument("--apply", action="store_true")
    p2.set_defaults(func=cmd_scan_dupes)

    p3 = sub.add_parser("disk-usage")
    p3.add_argument("directory")
    p3.add_argument("--top", type=int, default=20)
    p3.set_defaults(func=cmd_disk_usage)

    sub.add_parser("self-test").set_defaults(func=cmd_self_test)
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
