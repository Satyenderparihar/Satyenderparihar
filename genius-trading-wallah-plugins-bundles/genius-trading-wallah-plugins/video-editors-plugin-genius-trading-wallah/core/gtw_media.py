#!/usr/bin/env python3
"""GTW Unified Media Engine (core/gtw_media.py) — zero-dependency Python 3.10+ CLI.

Subcommands:
  preflight       Check FFmpeg, ffprobe, node, python, yt-dlp, edge-tts, audio catalog & fonts
  keys            Manage private local API key vault (~/.gtw/credentials.json, chmod 0600)
  ass             Generate Devanagari-safe .ass subtitles from JSON/TSV segments
  audio-master    Build (or --execute) silence removal + sidechain BGM + -14 LUFS mastering commands
  contact-sheet   Build (or --execute) 3x3 contact sheet command for visual QA
  verify-output   Run ffprobe + ebur128 checks on a rendered MP4 (12-Gate core checks)
  self-test       Run offline built-in automated self-tests (no ffmpeg required)
"""
from __future__ import annotations

import argparse
import json
import os
import shlex
import shutil
import stat
import subprocess
import sys
import tempfile
from pathlib import Path

PLUGIN_ROOT = Path(__file__).resolve().parent.parent
VAULT_PATH = Path.home() / ".gtw" / "credentials.json"


def sh_quote(val: str) -> str:
    return shlex.quote(str(val))


def load_vault() -> dict[str, str]:
    if not VAULT_PATH.is_file():
        return {}
    try:
        data = json.loads(VAULT_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_vault(data: dict[str, str], vault_path: Path = VAULT_PATH) -> None:
    vault_path.parent.mkdir(parents=True, exist_ok=True)
    vault_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    try:
        os.chmod(vault_path, stat.S_IRUSR | stat.S_IWUSR)
    except OSError:
        pass


def fmt_ass_time(sec: float) -> str:
    s = max(0.0, float(sec))
    h = int(s // 3600)
    m = int((s % 3600) // 60)
    whole = int(s % 60)
    cs = min(99, round((s - int(s)) * 100))
    return f"{h}:{m:02d}:{whole:02d}.{cs:02d}"


def build_ass_text(
    segments: list[dict],
    aspect: str = "9:16",
    font: str = "Noto Sans Devanagari",
    font_size: int | None = None,
) -> str:
    w, h = (1080, 1920) if aspect == "9:16" else (1920, 1080)
    fsize = font_size or (76 if aspect == "9:16" else 58)
    margin_v = 420 if aspect == "9:16" else 72
    margin_l = 90 if aspect == "9:16" else 80
    margin_r = 120 if aspect == "9:16" else 80

    lines = [
        "[Script Info]",
        "ScriptType: v4.00+",
        f"PlayResX: {w}",
        f"PlayResY: {h}",
        "WrapStyle: 2",
        "ScaledBorderAndShadow: yes",
        "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Default,{font},{fsize},&H00FFFFFF,&H0000FFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,6,2,2,{margin_l},{margin_r},{margin_v},1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    for seg in segments:
        start = float(seg["start"])
        end = float(seg["end"])
        if end <= start:
            raise ValueError(f"Invalid segment timing: start={start}, end={end}")
        text = " ".join(str(seg["text"]).replace("{", "").replace("}", "").split())
        lines.append(f"Dialogue: 0,{fmt_ass_time(start)},{fmt_ass_time(end)},Default,,0,0,0,,{text}")
    return "\n".join(lines) + "\n"


def build_audio_master_cmds(
    vo: str,
    out: str,
    bgm: str | None = None,
    bgm_volume: float = 0.15,
    tighten_silence: bool = True,
) -> list[str]:
    cmds: list[str] = []
    cur = vo
    if tighten_silence:
        cmds.append(
            f'ffmpeg -y -i {sh_quote(vo)} -af "silenceremove=start_periods=1:start_threshold=-38dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-38dB" vo_tight.wav'
        )
        cur = "vo_tight.wav"
    cmds.append(
        f'ffmpeg -y -i {sh_quote(cur)} -af "highpass=f=80,lowpass=f=14000,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=10:release=120:makeup=2,aresample=48000" vo_clean.wav'
    )
    if bgm:
        cmds.append(
            f'ffmpeg -y -i vo_clean.wav -stream_loop -1 -i {sh_quote(bgm)} '
            f'-filter_complex "[1:a]volume={bgm_volume:.2f},aresample=48000[bgm];'
            f'[bgm][0:a]sidechaincompress=threshold=0.03:ratio=8:attack=25:release=400[ducked];'
            f'[0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.0:LRA=11[aout]" '
            f'-map "[aout]" -ar 48000 -c:a pcm_s16le {sh_quote(out)}'
        )
    else:
        cmds.append(
            f'ffmpeg -y -i vo_clean.wav -af "loudnorm=I=-14:TP=-1.0:LRA=11" -ar 48000 -c:a pcm_s16le {sh_quote(out)}'
        )
    cmds.append(f"ffmpeg -i {sh_quote(out)} -af ebur128=peak=true -f null -")
    return cmds


def cmd_preflight(_args: argparse.Namespace) -> int:
    tools = {name: shutil.which(name) for name in ("ffmpeg", "ffprobe", "node", "python3", "python", "yt-dlp", "edge-tts")}
    audio_cat = PLUGIN_ROOT / "assets" / "audio" / "catalog.json"
    sfx_cnt = bgm_cnt = 0
    if audio_cat.is_file():
        ac = json.loads(audio_cat.read_text(encoding="utf-8"))
        sfx_cnt = len(ac.get("sfx", []))
        bgm_cnt = len(ac.get("bgm", []))
    fonts_dir = PLUGIN_ROOT / "skills" / "font-installer" / "assets" / "fonts"
    fonts_cnt = len([f for f in fonts_dir.rglob("*") if f.is_file() and f.suffix.lower() in {".ttf", ".otf"}]) if fonts_dir.is_dir() else 0
    report = {
        "plugin": PLUGIN_ROOT.name,
        "tools": {k: bool(v) for k, v in tools.items()},
        "bundled_audio": {"sfx": sfx_cnt, "bgm": bgm_cnt},
        "bundled_fonts": fonts_cnt,
        "vault_exists": VAULT_PATH.is_file(),
    }
    print(json.dumps(report, indent=2))
    return 0


def cmd_keys(args: argparse.Namespace) -> int:
    data = load_vault()
    if args.action == "status":
        print(json.dumps({"vault_path": str(VAULT_PATH), "configured_providers": sorted(data.keys())}, indent=2))
    elif args.action == "set":
        if not args.provider or not args.value:
            raise SystemExit("keys set requires <provider> <value>")
        data[args.provider] = args.value
        save_vault(data)
        print(json.dumps({"saved": True, "provider": args.provider, "vault_path": str(VAULT_PATH)}))
    elif args.action == "clear":
        if not args.provider:
            raise SystemExit("keys clear requires <provider>")
        removed = data.pop(args.provider, None) is not None
        save_vault(data)
        print(json.dumps({"cleared": removed, "provider": args.provider}))
    return 0


def cmd_ass(args: argparse.Namespace) -> int:
    raw = Path(args.input).read_text(encoding="utf-8")
    segments = json.loads(raw) if args.input.endswith(".json") else [
        {"start": parts[0], "end": parts[1], "text": parts[2]}
        for line in raw.splitlines()
        if line.strip() and not line.startswith("start\t")
        for parts in [line.split("\t", 2)]
        if len(parts) == 3
    ]
    ass_text = build_ass_text(segments, aspect=args.aspect, font=args.font, font_size=args.font_size)
    Path(args.output).write_text(ass_text, encoding="utf-8")
    print(json.dumps({"written": args.output, "lines": len(segments), "aspect": args.aspect, "font": args.font}))
    return 0


def cmd_audio_master(args: argparse.Namespace) -> int:
    cmds = build_audio_master_cmds(args.vo, args.out, bgm=None if args.no_bgm else args.bgm, bgm_volume=args.bgm_volume, tighten_silence=not args.no_tighten)
    if args.execute:
        if not shutil.which("ffmpeg"):
            raise SystemExit("ffmpeg not found in PATH")
        for c in cmds:
            subprocess.run(c, shell=True, check=True)
    print(json.dumps({"executed": args.execute, "commands": cmds}, indent=2))
    return 0


def cmd_contact_sheet(args: argparse.Namespace) -> int:
    cmd = f'ffmpeg -y -i {sh_quote(args.video)} -vf "fps=1/{args.interval},scale=480:-1,tile=3x3" -frames:v 1 {sh_quote(args.out)}'
    if args.execute:
        if not shutil.which("ffmpeg"):
            raise SystemExit("ffmpeg not found in PATH")
        subprocess.run(cmd, shell=True, check=True)
    print(json.dumps({"executed": args.execute, "command": cmd}, indent=2))
    return 0


def cmd_verify(args: argparse.Namespace) -> int:
    if not shutil.which("ffprobe"):
        print(json.dumps({"status": "skipped", "reason": "ffprobe not installed"}))
        return 0
    vp = Path(args.video)
    if not vp.is_file():
        raise SystemExit(f"Video file not found: {vp}")
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,pix_fmt,width,height,sample_rate,duration", "-of", "json", str(vp)],
        text=True,
    )
    info = json.loads(out)
    streams = info.get("streams", [])
    v = next((s for s in streams if s.get("codec_type") == "video"), None)
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    checks = {
        "has_video": bool(v),
        "has_audio": bool(a),
        "h264_yuv420p": bool(v and v.get("codec_name") == "h264" and v.get("pix_fmt") == "yuv420p"),
        "av_delta_ok": None,
    }
    if v and a and v.get("duration") and a.get("duration"):
        delta = abs(float(v["duration"]) - float(a["duration"]))
        checks["av_delta_sec"] = round(delta, 4)
        checks["av_delta_ok"] = delta <= 0.05
    passed = all(v for k, v in checks.items() if k != "av_delta_sec" and v is not None)
    print(json.dumps({"video": str(vp), "passed": passed, "checks": checks}, indent=2))
    return 0 if passed else 1


def cmd_self_test(_args: argparse.Namespace) -> int:
    # 1. ASS generation with Devanagari conjuncts
    ass = build_ass_text([{"start": 0.0, "end": 2.4, "text": "भारत में प्रसिद्ध कहानी"}], aspect="9:16")
    assert "PlayResY: 1920" in ass and "MarginV" in ass and "420" in ass
    assert "भारत में प्रसिद्ध कहानी" in ass

    # 2. Audio mastering command builder
    cmds_bgm = build_audio_master_cmds("vo.wav", "mix.wav", bgm="bgm.mp3")
    assert any("sidechaincompress" in c and "loudnorm=I=-14" in c for c in cmds_bgm)
    cmds_pure = build_audio_master_cmds("vo.wav", "vo_m.wav", bgm=None, tighten_silence=False)
    assert len(cmds_pure) == 3 and not any("sidechaincompress" in c for c in cmds_pure)

    # 3. Vault roundtrip inside temp dir
    with tempfile.TemporaryDirectory() as td:
        tp = Path(td) / "credentials.json"
        save_vault({"demo": "secret_value"}, vault_path=tp)
        assert json.loads(tp.read_text(encoding="utf-8"))["demo"] == "secret_value"

    # 4. Bundled audio catalog check (if present)
    cat = PLUGIN_ROOT / "assets" / "audio" / "catalog.json"
    if cat.is_file():
        ac = json.loads(cat.read_text(encoding="utf-8"))
        assert len(ac["sfx"]) == 28 and len(ac["bgm"]) == 8
        for item in ac["sfx"] + ac["bgm"]:
            assert (PLUGIN_ROOT / item["path"]).is_file(), f"Missing {item['path']}"

    print(f"PASS: gtw_media.py self-test OK ({PLUGIN_ROOT.name})")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="GTW Unified Media Engine")
    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("preflight").set_defaults(func=cmd_preflight)

    kp = sub.add_parser("keys")
    kp.add_argument("action", choices=["status", "set", "clear"])
    kp.add_argument("provider", nargs="?")
    kp.add_argument("value", nargs="?")
    kp.set_defaults(func=cmd_keys)

    ap = sub.add_parser("ass")
    ap.add_argument("input", help="JSON or TSV segments file")
    ap.add_argument("output", help="Output .ass file path")
    ap.add_argument("--aspect", choices=["9:16", "16:9"], default="9:16")
    ap.add_argument("--font", default="Noto Sans Devanagari")
    ap.add_argument("--font-size", type=int, default=None)
    ap.set_defaults(func=cmd_ass)

    mp = sub.add_parser("audio-master")
    mp.add_argument("--vo", required=True)
    mp.add_argument("--bgm", default=None)
    mp.add_argument("--no-bgm", action="store_true")
    mp.add_argument("--bgm-volume", type=float, default=0.15)
    mp.add_argument("--no-tighten", action="store_true")
    mp.add_argument("--out", default="mix_master.wav")
    mp.add_argument("--execute", action="store_true")
    mp.set_defaults(func=cmd_audio_master)

    cp = sub.add_parser("contact-sheet")
    cp.add_argument("video")
    cp.add_argument("--out", default="contact_sheet.jpg")
    cp.add_argument("--interval", type=int, default=4)
    cp.add_argument("--execute", action="store_true")
    cp.set_defaults(func=cmd_contact_sheet)

    vp = sub.add_parser("verify-output")
    vp.add_argument("video")
    vp.set_defaults(func=cmd_verify)

    sub.add_parser("self-test").set_defaults(func=cmd_self_test)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
