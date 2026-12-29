#!/usr/bin/env python3
"""GTW Productivity & Writing Utilities CLI (scripts/gtw_utils.py).

Subcommands:
  compress-log <file> [--compact-json]   Headroom-style ANSI strip & repeat-line compressor
  analyze-voice <file...>                Cadence, Devanagari% & top-keyword voice analyzer
  self-test                              Automated offline self-test
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

ANSI_RE = re.compile(r"\x1B\[[0-9;]*[A-Za-z]")
KEEP_RE = re.compile(r"(error|exception|traceback|failed|fatal|warning|warn|assert|line \d+|:\d+:\d+|/[\w./-]+|[A-Za-z]:\\[\w.\\/-]+)", re.I)


def compress_text(text: str, compact_json: bool = False) -> dict:
    lines = ANSI_RE.sub("", text).replace("\r\n", "\n").split("\n")
    out: list[str] = []
    prev: str | None = None
    repeat = 0
    blanks = 0

    def flush() -> None:
        nonlocal prev, repeat
        if prev is not None:
            out.append(f"{prev}  [×{repeat}]" if repeat > 1 else prev)
            prev = None
            repeat = 0

    for line in lines:
        trimmed = line.rstrip()
        if not trimmed:
            flush()
            blanks += 1
            if blanks <= 1:
                out.append("")
            continue
        blanks = 0
        if trimmed == prev and not KEEP_RE.search(trimmed):
            repeat += 1
        else:
            flush()
            prev = trimmed
            repeat = 1
    flush()
    comp = "\n".join(out).strip()
    if compact_json:
        try:
            comp = json.dumps(json.loads(comp), ensure_ascii=False, separators=(",", ":"))
        except Exception:
            pass
    before, after = len(text), len(comp)
    return {
        "before_chars": before,
        "after_chars": after,
        "saved_pct": round(((before - after) / before) * 100, 1) if before else 0.0,
        "compressed": comp,
    }


def analyze_voice(texts: list[str]) -> dict:
    joined = "\n".join(t.strip() for t in texts if t.strip())
    sentences = [s.strip() for s in re.split(r"[.!?।]+", joined) if s.strip()]
    words = joined.split()
    deva = len(re.findall(r"[\u0900-\u097F]", joined))
    latin = len(re.findall(r"[A-Za-z]", joined))
    total = deva + latin
    cnt = Counter(
        w_clean
        for w in words
        if len(w_clean := re.sub(r"[^a-z0-9\u0900-\u097f]", "", w.lower())) >= 4
    )
    avg = round(len(words) / len(sentences), 1) if sentences else 0.0
    return {
        "word_count": len(words),
        "sentence_count": len(sentences),
        "avg_sentence_words": avg,
        "cadence": "punchy_short" if avg <= 10 else ("balanced" if avg <= 18 else "long_analytical"),
        "hindi_script_pct": round((deva / total) * 100, 1) if total else 0.0,
        "top_words": cnt.most_common(10),
    }


def cmd_compress(args: argparse.Namespace) -> int:
    text = sys.stdin.read() if args.file == "-" else Path(args.file).read_text(encoding="utf-8")
    print(json.dumps(compress_text(text, compact_json=args.compact_json), indent=2, ensure_ascii=False))
    return 0


def cmd_voice(args: argparse.Namespace) -> int:
    texts = [Path(p).read_text(encoding="utf-8") for p in args.files]
    print(json.dumps(analyze_voice(texts), indent=2, ensure_ascii=False))
    return 0


def cmd_self_test(_args: argparse.Namespace) -> int:
    res = compress_text("INFO ok\nINFO ok\nINFO ok\nERROR: boom at /app/x.py:9\n")
    assert "[×3]" in res["compressed"] and "ERROR: boom" in res["compressed"]
    vp = analyze_voice(["क्या आप जानते हैं? यह बहुत सरल है!"])
    assert vp["hindi_script_pct"] > 90 and vp["cadence"] == "punchy_short"
    print("PASS: gtw_utils.py self-test OK")
    return 0


def main() -> int:
    p = argparse.ArgumentParser(description="GTW Productivity & Writing CLI")
    sub = p.add_subparsers(dest="cmd", required=True)
    c1 = sub.add_parser("compress-log")
    c1.add_argument("file")
    c1.add_argument("--compact-json", action="store_true")
    c1.set_defaults(func=cmd_compress)
    c2 = sub.add_parser("analyze-voice")
    c2.add_argument("files", nargs="+")
    c2.set_defaults(func=cmd_voice)
    sub.add_parser("self-test").set_defaults(func=cmd_self_test)
    args = p.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
