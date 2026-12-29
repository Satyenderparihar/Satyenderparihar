---
name: "font-installer"
description: "Universal One-Click Installer for ALL video-making skills — installs 32 curated Display Fonts (static bold + variable) (English, Hindi/Devanagari, Nepali) AND all core video/AI tools (Node.js LTS, npm/pnpm, Python, Git, FFmpeg/ffprobe, yt-dlp, Faster-Whisper, edge-tts, auto-editor, HyperFrames, Remotion, GSAP) on Windows, macOS, Linux, and Android/Termux. Use whenever any tool or font is missing before running any video skill."
---

# Universal Video Tools & Display Fonts Installer (`font-installer`)

Single shared installer used by **all skills** in `video-making-plugin-genius-trading-wallah` so you never have to install tools or fonts repeatedly:

- **Core CLI Tools:** `Node.js (LTS)` + `npm`/`pnpm`, `Python 3.10+` + `pip`, `Git`, `FFmpeg` & `ffprobe`
- **Video Download & Transcription:** `yt-dlp`, `faster-whisper` (`int8` CPU-safe on Windows/macOS/Linux; `SpeechRecognition` fallback on Android/Termux)
- **Programmatic Motion & TTS:** `hyperframes`, `remotion`, `gsap`, `auto-editor`, `edge-tts`, `piper-tts`
- **32 Curated Display Fonts (`assets/fonts/`):**
  - **Hindi / Devanagari (`hindi/` + root):** `Kalam-Bold.ttf`, `Baloo2-Bold.ttf`, `Baloo2-ExtraBold.ttf`, `Khand-Bold.ttf`, `Kruti Dev 501 Bold.ttf`, `NotoSansDevanagari-VF.ttf`, `NotoSansDevanagari-Bold.ttf` (static bold!), `NotoSerifDevanagari-VF.ttf`, `YatraOne-Regular.ttf`
  - **English Display (`english/`):** `Anton-Regular.ttf`, `Aquawax-Black.ttf`, `Classic tomato.ttf`, `LiberationSans-Bold.ttf`, `Lora-Bold.ttf`, `Manrope-Bold.ttf`, `Merriweather-Bold.ttf`, `Metropolis-Bold.otf`, `Montserrat-Bold.ttf`, `NotoSerif-Regular.ttf`, `PlayfairDisplay-Bold.ttf`, `Inter-SemiBold.ttf`, `InterDisplay-Black.otf`, `InterDisplay-ExtraBold.otf`, `Manrope-SemiBold.ttf`, `Montserrat-ExtraBold.ttf`, `PatrickHand-Regular.ttf`, `SpaceMono-Bold.ttf`, `TheGodfather.TTF`
  - **Nepali (`nepali font/`):** `0001 ARAP  BK.ttf`, `Aakriti Bold.ttf`, `Aakriti.ttf`, `ams.aaditya.ttf`

## Quick Install

- **macOS / Linux / Android-Termux:**
  ```bash
  bash scripts/install.sh
  ```
- **Windows PowerShell:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File scripts\install.ps1
  ```

## Related AntiGem Playbooks
- `references/cross-platform.md` — Android/Termux, Windows, macOS, Linux tool paths & 8 GB RAM rules
- `references/troubleshooting.md` — `fc-cache`, non-root `apt`, `libass`, and `ctranslate2` fallback fixes

---

## Bundled Detail Files (`font-installer/`)

Use `get_skill_file` (or read relative to this skill folder) when a task needs these resources:

- `assets/fonts/Kalam-Bold.ttf`
- `assets/fonts/README.md`
- `assets/fonts/english/Anton-Regular.ttf`
- `assets/fonts/english/Aquawax-Black.ttf`
- `assets/fonts/english/Classic tomato.ttf`
- `assets/fonts/english/Inter-SemiBold.ttf`
- `assets/fonts/english/InterDisplay-Black.otf`
- `assets/fonts/english/InterDisplay-ExtraBold.otf`
- `assets/fonts/english/LiberationSans-Bold.ttf`
- `assets/fonts/english/Lora-Bold.ttf`
- `assets/fonts/english/Manrope-Bold.ttf`
- `assets/fonts/english/Manrope-SemiBold.ttf`
- `assets/fonts/english/Merriweather-Bold.ttf`
- `assets/fonts/english/Metropolis-Bold.otf`
- `assets/fonts/english/Montserrat-Bold.ttf`
- `assets/fonts/english/Montserrat-ExtraBold.ttf`
- `assets/fonts/english/NotoSerif-Regular.ttf`
- `assets/fonts/english/PatrickHand-Regular.ttf`
- `assets/fonts/english/PlayfairDisplay-Bold.ttf`
- `assets/fonts/english/SpaceMono-Bold.ttf`
- `assets/fonts/english/TheGodfather.TTF`
- `assets/fonts/hindi/Baloo2-Bold.ttf`
- `assets/fonts/hindi/Baloo2-ExtraBold.ttf`
- `assets/fonts/hindi/Khand-Bold.ttf`
- `assets/fonts/hindi/Kruti Dev 501 Bold.ttf`
- `assets/fonts/hindi/NotoSansDevanagari-Bold.ttf`
- `assets/fonts/hindi/NotoSansDevanagari-VF.ttf`
- `assets/fonts/hindi/NotoSerifDevanagari-VF.ttf`
- `assets/fonts/hindi/YatraOne-Regular.ttf`
- `assets/fonts/nepali font/0001 ARAP  BK.ttf`
- `assets/fonts/nepali font/Aakriti Bold.ttf`
- `assets/fonts/nepali font/Aakriti.ttf`
- `assets/fonts/nepali font/ams.aaditya.ttf`
- `scripts/install.ps1`
- `scripts/install.sh`
