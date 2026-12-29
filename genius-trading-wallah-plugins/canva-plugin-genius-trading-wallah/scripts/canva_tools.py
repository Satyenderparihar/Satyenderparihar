#!/usr/bin/env python3
"""GTW Canva Companion CLI (scripts/canva_tools.py) — offline CSV, brand & resize checks.

Subcommands:
  validate-csv <file.csv>    Validate headers, column counts, empties & overflow risk (>120 chars)
  check-brand                Check hex colors (RGB distance) & fonts against a brand palette
  resize-specs [platform]    Print exact social platform dimensions & safe margins
  self-test                  Automated offline self-test
"""
from __future__ import annotations

import argparse
import csv
import json
import math
import sys
import tempfile
from pathlib import Path

RESIZE_SPECS = {
    "instagram_post": {"width": 1080, "height": 1080, "aspect": "1:1", "safe_margin_px": 64},
    "instagram_portrait": {"width": 1080, "height": 1350, "aspect": "4:5", "safe_margin_px": 72},
    "instagram_reel": {"width": 1080, "height": 1920, "aspect": "9:16", "safe_margin_px": 140},
    "youtube_thumbnail": {"width": 1280, "height": 720, "aspect": "16:9", "safe_margin_px": 48},
    "youtube_banner": {"width": 2560, "height": 1440, "aspect": "16:9", "safe_margin_px": 507},
    "linkedin_post": {"width": 1200, "height": 627, "aspect": "1.91:1", "safe_margin_px": 48},
    "facebook_cover": {"width": 820, "height": 312, "aspect": "2.63:1", "safe_margin_px": 40},
    "pinterest_pin": {"width": 1000, "height": 1500, "aspect": "2:3", "safe_margin_px": 64},
    "x_header": {"width": 1500, "height": 500, "aspect": "3:1", "safe_margin_px": 60},
}


def parse_hex(h: str) -> tuple[int, int, int]:
    s = h.strip().lstrip("#")
    if len(s) == 3:
        s = "".join(c * 2 for c in s)
    return int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16)


def check_brand(brand_colors: list[str], brand_fonts: list[str], colors: list[str], fonts: list[str]) -> dict:
    b_rgb = [(c.upper(), parse_hex(c)) for c in brand_colors]
    b_fonts = {f.lower() for f in brand_fonts}
    off_colors = []
    for c in colors:
        rgb = parse_hex(c)
        best_hex, best_d = min(((bh, math.dist(rgb, br)) for bh, br in b_rgb), key=lambda x: x[1])
        if best_d > 18.0:
            off_colors.append({"color": c.upper(), "nearest": best_hex, "distance": round(best_d, 1)})
    off_fonts = [f for f in fonts if f.lower() not in b_fonts]
    return {"compliant": not off_colors and not off_fonts, "off_brand_colors": off_colors, "off_brand_fonts": off_fonts}


def validate_csv_file(path: Path) -> dict:
    errors: list[str] = []
    warnings: list[str] = []
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        rows = list(csv.reader(f))
    if len(rows) < 2:
        return {"valid": False, "errors": ["CSV needs header row + at least 1 data row."], "warnings": []}
    headers = rows[0]
    for r_idx, row in enumerate(rows[1:], 1):
        if len(row) != len(headers):
            errors.append(f"Row {r_idx}: expected {len(headers)} cols, got {len(row)}.")
        for c_idx, val in enumerate(row):
            if not val.strip():
                warnings.append(f"Row {r_idx} col '{headers[c_idx] if c_idx < len(headers) else c_idx}' empty.")
            elif len(val) > 120:
                warnings.append(f"Row {r_idx} col '{headers[c_idx] if c_idx < len(headers) else c_idx}' > 120 chars.")
    return {"valid": not errors, "headers": headers, "data_rows": len(rows) - 1, "errors": errors, "warnings": warnings}


def cmd_csv(args: argparse.Namespace) -> int:
    res = validate_csv_file(Path(args.csv_file))
    print(json.dumps(res, indent=2))
    return 0 if res["valid"] else 1


def cmd_brand(args: argparse.Namespace) -> int:
    res = check_brand(
        [c.strip() for c in args.brand_colors.split(",") if c.strip()],
        [f.strip() for f in args.brand_fonts.split(",") if f.strip()],
        [c.strip() for c in args.colors.split(",") if c.strip()],
        [f.strip() for f in args.fonts.split(",") if f.strip()],
    )
    print(json.dumps(res, indent=2))
    return 0 if res["compliant"] else 1


def cmd_resize(args: argparse.Namespace) -> int:
    if args.platform:
        if args.platform not in RESIZE_SPECS:
            raise SystemExit(f"Unknown platform: {args.platform}")
        print(json.dumps({args.platform: RESIZE_SPECS[args.platform]}, indent=2))
    else:
        print(json.dumps(RESIZE_SPECS, indent=2))
    return 0


def cmd_self_test(_args: argparse.Namespace) -> int:
    res = check_brand(["#0F172A", "#10B981"], ["Montserrat"], ["#0F172A", "#FF0000"], ["Montserrat", "Arial"])
    assert not res["compliant"] and len(res["off_brand_colors"]) == 1 and res["off_brand_fonts"] == ["Arial"]
    with tempfile.TemporaryDirectory() as td:
        cp = Path(td) / "quotes.csv"
        cp.write_text('quote,author\n"Build fast",GTW\n"Ship clean",Team\n', encoding="utf-8")
        vr = validate_csv_file(cp)
        assert vr["valid"] and vr["data_rows"] == 2
    print("PASS: canva_tools.py self-test OK")
    return 0


def main() -> int:
    p = argparse.ArgumentParser(description="GTW Canva Companion CLI")
    sub = p.add_subparsers(dest="cmd", required=True)
    s1 = sub.add_parser("validate-csv")
    s1.add_argument("csv_file")
    s1.set_defaults(func=cmd_csv)
    s2 = sub.add_parser("check-brand")
    s2.add_argument("--brand-colors", required=True)
    s2.add_argument("--brand-fonts", required=True)
    s2.add_argument("--colors", required=True)
    s2.add_argument("--fonts", required=True)
    s2.set_defaults(func=cmd_brand)
    s3 = sub.add_parser("resize-specs")
    s3.add_argument("platform", nargs="?")
    s3.set_defaults(func=cmd_resize)
    sub.add_parser("self-test").set_defaults(func=cmd_self_test)
    args = p.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
