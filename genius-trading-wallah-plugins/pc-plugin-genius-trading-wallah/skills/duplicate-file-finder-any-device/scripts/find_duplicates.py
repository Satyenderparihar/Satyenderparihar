#!/usr/bin/env python3
"""
Safe File Duplicate Finder (Zero-Deletion Policy)
Scans a target directory for duplicate files using size + SHA-256 hashing.
Never deletes files; optionally moves duplicates to a safe backup folder.
"""

import argparse
import hashlib
import json
import os
import shutil
import sys
from collections import defaultdict
from pathlib import Path


def get_partial_hash(filepath: Path, chunk_size: int = 8192) -> str:
    """Read first chunk_size bytes for fast pre-filtering."""
    hasher = hashlib.sha256()
    with open(filepath, "rb") as f:
        chunk = f.read(chunk_size)
        hasher.update(chunk)
    return hasher.hexdigest()


def get_full_hash(filepath: Path, chunk_size: int = 65536) -> str:
    """Compute full SHA-256 hash of a file."""
    hasher = hashlib.sha256()
    with open(filepath, "rb") as f:
        while True:
            chunk = f.read(chunk_size)
            if not chunk:
                break
            hasher.update(chunk)
    return hasher.hexdigest()


def scan_duplicates(
    target_dir: Path,
    extensions: set[str] | None = None,
    min_size_bytes: int = 1,
    exclude_dirs: set[str] | None = None,
) -> dict[str, list[Path]]:
    """Find duplicate files grouped by full SHA-256 hash."""
    if exclude_dirs is None:
        exclude_dirs = {"_Duplicates_Backup", ".git", "node_modules", "__pycache__"}

    size_map: dict[int, list[Path]] = defaultdict(list)

    for root, dirs, files in os.walk(target_dir):
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for filename in files:
            filepath = Path(root) / filename
            if extensions and filepath.suffix.lower() not in extensions:
                continue
            try:
                size = filepath.stat().st_size
                if size >= min_size_bytes:
                    size_map[size].append(filepath)
            except OSError:
                continue

    partial_map: dict[tuple[int, str], list[Path]] = defaultdict(list)
    for size, paths in size_map.items():
        if len(paths) < 2:
            continue
        for p in paths:
            try:
                phash = get_partial_hash(p)
                partial_map[(size, phash)].append(p)
            except OSError:
                continue

    full_map: dict[str, list[Path]] = defaultdict(list)
    for (_, _), paths in partial_map.items():
        if len(paths) < 2:
            continue
        for p in paths:
            try:
                fhash = get_full_hash(p)
                full_map[fhash].append(p)
            except OSError:
                continue

    return {h: sorted(paths) for h, paths in full_map.items() if len(paths) > 1}


def move_duplicates_to_backup(
    duplicates: dict[str, list[Path]],
    target_dir: Path,
    backup_dir: Path,
) -> list[dict[str, str]]:
    """Safely move duplicate copies (keeping the first/oldest) to backup_dir."""
    backup_dir.mkdir(parents=True, exist_ok=True)
    moved_records: list[dict[str, str]] = []

    for file_hash, paths in duplicates.items():
        original = paths[0]
        for dup in paths[1:]:
            try:
                rel_path = dup.relative_to(target_dir)
            except ValueError:
                rel_path = Path(dup.name)

            dest = backup_dir / rel_path
            dest.parent.mkdir(parents=True, exist_ok=True)

            # Avoid overwriting if same relative name already exists in backup
            counter = 1
            while dest.exists():
                dest = dest.with_name(f"{dest.stem}_{counter}{dest.suffix}")
                counter += 1

            shutil.move(str(dup), str(dest))
            moved_records.append(
                {
                    "hash": file_hash[:12],
                    "kept": str(original),
                    "moved_from": str(dup),
                    "moved_to": str(dest),
                }
            )

    return moved_records


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Safe File Duplicate Finder (Zero-Deletion Policy)"
    )
    parser.add_argument("target_dir", type=Path, help="Directory to scan")
    parser.add_argument(
        "--ext",
        nargs="*",
        default=None,
        help="Optional file extensions to filter (e.g. .mp4 .png .jpg)",
    )
    parser.add_argument(
        "--min-size",
        type=int,
        default=1,
        help="Minimum file size in bytes (default: 1)",
    )
    parser.add_argument(
        "--move-to-backup",
        action="store_true",
        help="Move duplicates to backup folder instead of dry-run report",
    )
    parser.add_argument(
        "--backup-dir",
        type=Path,
        default=None,
        help="Custom backup directory (default: <target_dir>/_Duplicates_Backup)",
    )
    parser.add_argument(
        "--json",
        action="store_true",
        help="Output results as JSON",
    )

    args = parser.parse_args()
    target_dir: Path = args.target_dir.resolve()

    if not target_dir.exists() or not target_dir.is_dir():
        print(f"Error: Directory not found: {target_dir}", file=sys.stderr)
        return 1

    extensions = None
    if args.ext:
        extensions = {e.lower() if e.startswith(".") else f".{e.lower()}" for e in args.ext}

    duplicates = scan_duplicates(target_dir, extensions=extensions, min_size_bytes=args.min_size)

    total_groups = len(duplicates)
    total_extra_files = sum(len(paths) - 1 for paths in duplicates.values())
    reclaimable_bytes = sum(
        paths[0].stat().st_size * (len(paths) - 1) for paths in duplicates.values() if paths[0].exists()
    )

    if args.move_to_backup and total_extra_files > 0:
        backup_dir = args.backup_dir.resolve() if args.backup_dir else (target_dir / "_Duplicates_Backup")
        moved = move_duplicates_to_backup(duplicates, target_dir, backup_dir)
        result = {
            "mode": "moved_to_backup",
            "target_dir": str(target_dir),
            "backup_dir": str(backup_dir),
            "duplicate_groups": total_groups,
            "moved_files_count": len(moved),
            "reclaimable_mb": round(reclaimable_bytes / (1024 * 1024), 2),
            "moved": moved,
        }
    else:
        result = {
            "mode": "dry_run_report",
            "target_dir": str(target_dir),
            "duplicate_groups": total_groups,
            "duplicate_files_count": total_extra_files,
            "reclaimable_mb": round(reclaimable_bytes / (1024 * 1024), 2),
            "groups": {
                h[:12]: [str(p) for p in paths] for h, paths in duplicates.items()
            },
        }

    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    else:
        print(f"Mode: {result['mode']}")
        print(f"Target: {target_dir}")
        print(f"Duplicate Groups: {total_groups}")
        print(f"Extra Duplicate Files: {total_extra_files}")
        print(f"Space Occupied by Duplicates: {result['reclaimable_mb']} MB")
        if total_groups > 0 and not args.move_to_backup:
            print("\nSample Groups (Dry-Run):")
            for h, paths in list(duplicates.items())[:10]:
                print(f"  [{h[:12]}] Keep: {paths[0]}")
                for dup in paths[1:]:
                    print(f"             Dup : {dup}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
