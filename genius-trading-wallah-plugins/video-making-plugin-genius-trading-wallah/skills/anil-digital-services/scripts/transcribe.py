#!/usr/bin/env python3
"""
Auto-transcribe the latest voiceover (.mp3/.wav) inside assets/voiceover/
using faster-whisper (small/base, compute_type="int8") and export timeline.json.
"""

from __future__ import annotations

import json
import os
import pathlib
import sys

FPS = 30
MIN_BEAT_SEC = 2.5
MAX_BEAT_SEC = 4.0


def find_latest_voiceover(voiceover_dir: pathlib.Path) -> pathlib.Path:
    candidates = [
        p for p in voiceover_dir.iterdir()
        if p.is_file() and p.suffix.lower() in {".mp3", ".wav"}
    ] if voiceover_dir.exists() else []
    if not candidates:
        raise FileNotFoundError(
            f"No .mp3 or .wav voiceover files found in {voiceover_dir}"
        )
    return max(candidates, key=lambda p: p.stat().st_mtime)


def build_scenes(words: list[dict], total_frames: int) -> list[dict]:
    """Chunk word timestamps into 2.5s - 4.0s alternating Mode A / Mode B starter beats."""
    if not words:
        return [
            {
                "id": "scene_01",
                "mode": "A",
                "component": "ThreeLayerTypography",
                "cutoutPose": "smiling",
                "sfx": "whoosh",
                "startFrame": 0,
                "endFrame": max(FPS * 3, total_frames),
                "text": "Intro Hook",
                "bgKeyword": "START",
            }
        ]

    scenes: list[dict] = []
    bucket: list[dict] = []
    bucket_start_f = words[0]["startFrame"]

    def _flush(idx: int, items: list[dict], start_f: int, end_f: int) -> dict:
        text = " ".join(w["word"] for w in items).strip()
        mode = "A" if idx % 2 == 0 else "B"
        comp = "ThreeLayerTypography" if mode == "A" else "SurgicalScreenZoom"
        pose = "pointing" if mode == "B" else "smiling"
        sfx = "whoosh" if idx == 0 else ("pop" if mode == "A" else "click")
        first_word = (items[0]["word"] if items else "TECH").strip(".,!?").upper() or "TECH"
        return {
            "id": f"scene_{idx + 1:02d}",
            "mode": mode,
            "component": comp,
            "cutoutPose": pose,
            "sfx": sfx,
            "startFrame": start_f,
            "endFrame": max(start_f + int(1.5 * FPS), end_f),
            "text": text,
            "bgKeyword": first_word[:12],
        }

    for w in words:
        bucket.append(w)
        dur_sec = (w["endFrame"] - bucket_start_f) / FPS
        ends_sentence = w["word"].rstrip().endswith((".", "!", "?"))
        if dur_sec >= MAX_BEAT_SEC or (dur_sec >= MIN_BEAT_SEC and ends_sentence):
            scenes.append(_flush(len(scenes), bucket, bucket_start_f, w["endFrame"]))
            bucket = []
            bucket_start_f = w["endFrame"]

    if bucket:
        scenes.append(_flush(len(scenes), bucket, bucket_start_f, bucket[-1]["endFrame"]))
    return scenes


def main() -> int:
    root = pathlib.Path(os.environ.get("PIPELINE_ROOT", pathlib.Path.cwd())).resolve()
    vo_dir = root / "assets" / "voiceover"
    out_json = root / "remotion-studio" / "src" / "data" / "timeline.json"
    out_json.parent.mkdir(parents=True, exist_ok=True)

    audio_path = find_latest_voiceover(vo_dir)
    model_size = os.environ.get("WHISPER_MODEL", "base")
    print(f"Transcribing {audio_path.name} with faster-whisper ({model_size}, int8)...")

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        print("ERROR: faster-whisper not installed. Run: pip install faster-whisper", file=sys.stderr)
        return 1

    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    segments, info = model.transcribe(str(audio_path), word_timestamps=True)

    words: list[dict] = []
    for seg in segments:
        for w in (seg.words or []):
            token = (w.word or "").strip()
            if not token:
                continue
            words.append({
                "word": token,
                "startFrame": max(0, round(w.start * FPS)),
                "endFrame": max(1, round(w.end * FPS)),
            })

    total_sec = max(getattr(info, "duration", 0.0) or 0.0, (words[-1]["endFrame"] / FPS) if words else 3.0)
    total_frames = max(FPS, round(total_sec * FPS))
    scenes = build_scenes(words, total_frames)

    payload = {
        "fps": FPS,
        "voiceoverFile": audio_path.name,
        "totalDurationInFrames": total_frames,
        "words": words,
        "scenes": scenes,
    }
    out_json.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Exported {len(words)} words across {len(scenes)} scenes ({total_frames} frames @ {FPS}fps) -> {out_json}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
