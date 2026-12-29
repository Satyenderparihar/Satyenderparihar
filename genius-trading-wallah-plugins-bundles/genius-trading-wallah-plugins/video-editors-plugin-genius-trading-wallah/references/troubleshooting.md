# Troubleshooting Playbook (Errors → Exact Fixes)

Quick lookup for common video, audio, font, and cross-platform errors.

| Error / Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| **Hindi / Devanagari matras broken (`क + ा` separated) or tofu boxes** | Used FFmpeg `drawtext` or variable/missing font | Never use `drawtext` for Devanagari! Write an `.ass` file and burn with `-vf "ass=captions.ass"` (`libass` + HarfBuzz) using static `Noto Sans Devanagari`, `Baloo 2 Bold`, `Khand Bold`, or `Kalam Bold` from `font-installer`. |
| **`fontconfig` doesn't see new fonts** | Font cache stale after copy | Run `fc-cache -fv ~/.local/share/fonts/display-fonts` and confirm via `fc-list :lang=hi`. |
| **A/V drift grows across jump-cuts** | Separate video/audio cuts or mismatched timebases | Cut video & audio **together** in one `filter_complex` with `setpts=PTS-STARTPTS`, `asetpts=PTS-STARTPTS`, `setsar=1`, and `concat=n=K:v=1:a=1`. |
| **`loudnorm` output too quiet or clips** | Missing peak ceiling or wrong sample rate | Use `aresample=48000,loudnorm=I=-14:TP=-1.0:LRA=11` and verify with `ebur128=peak=true`. |
| **`ffprobe` shows video won't play on WhatsApp / iOS / Android** | `yuv444p` pixel format or missing `faststart` | Add `-c:v libx264 -pix_fmt yuv420p -profile:v high -movflags +faststart -c:a aac -b:a 192k -ar 48000`. |
| **`faster-whisper` fails to compile on Android / Termux** | No ARM `ctranslate2` wheel | Use `edge-tts --write-subtitles` WebVTT cues or `SpeechRecognition` / acoustic pause DP fallback instead. |
| **`edge-tts` returns 403 / empty MP3** | Outdated package or transient rate limit | Upgrade (`pip install -U edge-tts`) and retry up to 3× with 2s backoff; fall back to `piper-tts` if offline. |
| **`yt-dlp` fails with HTTP 403 / extractor error** | Outdated `yt-dlp` | Run `python3 -m pip install -U yt-dlp` (or `yt-dlp -U`) and retry once. |
| **FFmpeg `No such filter: 'ass'` / `'subtitles'`** | FFmpeg built without `libass` | Install full FFmpeg build (`pkg install ffmpeg` on Termux, `winget install Gyan.FFmpeg` on Windows, `brew install ffmpeg` on macOS). |
| **Windows `UnicodeDecodeError: 'charmap'`** | Default cp1252 console encoding | Pass `encoding="utf-8"` to `Path.read_text()` / `open()` and set `PYTHONUTF8=1`. |
| **Remotion / Chrome crashes (OOM) on 8 GB RAM** | Too many parallel workers | Render with `--concurrency=1`, close extra browser tabs, and use `yuv420p` draft preset first. |
| **Non-root Linux `apt-get` skipped** | Script lacked root privileges | Run the exact `sudo apt-get update && sudo apt-get install -y ...` line printed by `font-installer/scripts/install.sh`. |
