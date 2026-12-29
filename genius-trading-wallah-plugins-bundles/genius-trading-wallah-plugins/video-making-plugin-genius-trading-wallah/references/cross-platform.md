# Cross-Platform Playbook (Android/Termux · Windows · macOS · Linux)

All **Genius Trading Wallah** video plugins run across phone and desktop without manual headaches.

## 1. Zero-Friction Preflight (`font-installer`)

Before rendering, silently verify: `ffmpeg`, `ffprobe`, `node`, `python3`/`python`, `yt-dlp`, `edge-tts`, and the **25 bundled Display Fonts** (`~/.local/share/fonts/display-fonts` on Unix/Termux).

If anything is missing:
- **Linux / macOS / Android-Termux:** `bash skills/font-installer/scripts/install.sh` (from plugin root) or `bash ../font-installer/scripts/install.sh` (from `skills/<skill>/`).
- **Windows PowerShell:** `powershell -ExecutionPolicy Bypass -File skills\font-installer\scripts\install.ps1`.

## 2. Platform Matrix

| Area | Android / Termux | Windows | macOS / Linux |
| :--- | :--- | :--- | :--- |
| **Python** | `python3` | `python` (not `python3` alias) | `python3` |
| **Temp dir** | `tempfile.gettempdir()` (never assume `/tmp`) | `tempfile.gettempdir()` | `tempfile.gettempdir()` |
| **Workspace** | `~/Antigravity/<project>/` | `D:\Antigravity\<project>\` | `~/Antigravity/<project>/` |
| **Package manager** | `pkg install -y ffmpeg nodejs python git` | `winget` / `pip` | `brew` / `apt-get` |
| **Transcription** | `SpeechRecognition` or `edge-tts` VTT / pause DP (skip `ctranslate2` wheel build!) | `faster-whisper` (`int8`, CPU-safe) | `faster-whisper` (`int8`, CPU-safe) |
| **Fonts path** | `~/.local/share/fonts/display-fonts` | `%LOCALAPPDATA%\Microsoft\Windows\Fonts` | `~/.local/share/fonts/display-fonts` |
| **FFmpeg path** | `shutil.which("ffmpeg")` | `shutil.which("ffmpeg")` or `%USERPROFILE%\.local\bin\ffmpeg.EXE` | `shutil.which("ffmpeg")` |

## 3. 8 GB RAM Laptop & Phone Performance Rules

- Use `faster-whisper` with `model="small"` (or `"base"`) and `compute_type="int8"`.
- For FFmpeg `concat` with >20 segments, process in batches of 20 and merge chunks to avoid hitting RAM/FD limits.
- Use `-preset veryfast -crf 20` during draft/preview renders and `-preset medium -crf 18` only for final export.
- For Remotion / HTML-canvas renders on low-RAM devices, pass `--concurrency=1` or `2`.

## 4. Built-in Browser / `browser_*` MCP Hygiene

When fetching assets or generating free voiceovers in Google AI Studio:
- Lock the active tab before interacting, find elements by ref/snapshot, and unlock when done.
- Watch the user's download directory (`~/Downloads` or `D:\Downloads`) for completed `.wav`/`.mp3`/`.mp4` files before continuing.
- Never print cookies, bearer tokens, or signed-in URLs.
