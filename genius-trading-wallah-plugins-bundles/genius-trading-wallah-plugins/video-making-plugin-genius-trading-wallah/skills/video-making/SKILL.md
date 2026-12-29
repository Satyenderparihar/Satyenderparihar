---
name: video-making
description: Master launcher and menu for all 14 Genius Trading Wallah video-making & editing skills. Use whenever the user types /video-making or asks to list, choose, or start any video making skill without remembering exact skill names.
---

# Genius Trading Wallah — Video Making Launcher (`/video-making`)

When this skill is triggered, show all **14 video-making skills** immediately in a numbered menu so the user never has to memorize skill names.

## Steps

1. **Show the Complete 14-Skill Menu:**

   | # | Skill Name | Best For | Format |
   | :-: | :--- | :--- | :--- |
   | 1 | `horror-2d-animation` | डरावनी / Supernatural 2D animated कहानी (Hindi/Hinglish/English) | 2D Animation MP4 |
   | 2 | `3d-shorts-skill` | Bean-head toon characters के साथ 3D animated story shorts | 9:16 (1080×1920) |
   | 3 | `story-shorts-3d` | Moving 3D camera, captions व SFX के साथ story shorts | 9:16 Vertical |
   | 4 | `money-explainer-reels` | आसान Hinglish में Money, Finance, EMI, SIP explainer videos | 9:16 / 16:9 |
   | 5 | `kids-motivation-2d` | बच्चों की motivational 2D cartoon कहानियाँ | 9:16 Vertical |
   | 6 | `documentary-2d-animation` | Depth Theory style 2D flat-vector documentary (Hinglish/Hindi) | 16:9 (1080p) |
   | 7 | `hindi-historical-documentary-neon4` | भारतीय इतिहास की 16:9 cinematic documentary (Hindi VO) | 16:9 Cinematic |
   | 8 | `evidence-board-doc` | Evidence-board, maps, red lines, व stamps वाली documentary | 16:9 (1080p) |
   | 9 | `mystery-documentary-skill` | Roman Hinglish investigative mystery YouTube documentary | YouTube Documentary |
   | 10 | `growkaz-cutout-tales` | 2D cutout / puppet-style narrated story scenes | MP4 Scenes |
   | 11 | `shadow-puppet-theatre` | Lamp-lit cloth screen पर black lace-cut shadow puppet story | 16:9 / 9:16 |
   | 12 | `moneyprinter-turbo-shorts` | Topic → script, stock footage, voiceover, subtitles & BGM auto Shorts (`MoneyPrinterTurbo`) | 9:16 / 16:9 Auto MP4 |
   | 13 | `anil-digital-services` | Remotion + Faster-Whisper + FFmpeg Dual-Mode Tech Video Editing Pipeline | 16:9 / 9:16 Hybrid |
   | 14 | `font-installer` | 32 Curated Display Fonts (Hindi/English/Nepali) + 28 SFX & 8 BGM + FFmpeg, Remotion, HyperFrames, GSAP, edge-tts install करना | System Setup |

2. **Ask Using Interactive Selection Popup (`ask_question` when available):**
   Show the concise table and immediately use `ask_question` (interactive selection popup) with the **14 skill options** so the user can select one with a single click instead of typing. If `ask_question` is not available in the host, ask them to reply with a number (`1–14`).

3. **Auto-Launch & Self-Healing Autopilot:**
   As soon as the user picks a number (`1–14`), call `get_skill` on that chosen skill name and start Stage 1 of its workflow immediately.
   - Always prefer interactive selection popups (`ask_question` when available) for Stage 1–3 choices so the user never has to type.
   - Self-heal any OS/font/FFmpeg/multiprocessing differences automatically without blocking the user.
   - For free Hindi/English voiceovers via Google AI Studio, prefer Chrome `browser_mcp` if available (user's signed-in Chrome session) and pick up `.wav` downloads automatically from Chrome's download folder (`D:\Local Drive*\Downloads` or `~/Downloads`), or use `edge-tts`/Cartesia seamlessly.
   - Run pre-render contact-sheet / stills QC (`read_file`) before final MP4 render so there are zero clipped faces or broken layouts.

## AntiGem Quality, Audio & Reference Playbooks

Load on demand via `get_skill_file` (never skip audio mastering or QA gates):

| Reference File | Purpose |
| :--- | :--- |
| `references/audio-mastering.md` | Voiceover chain (`Cartesia`/`Google AI Studio`/`edge-tts`/`piper`), key vault, silence removal, word alignment, BGM ducking, SFX, `-14 LUFS` & A/V lock |
| `references/qa-gates.md` | Mandatory **12-Gate** pre-export & post-export checklist (`ffprobe`, `ebur128`, Devanagari shaping, `contact_sheet.jpg`) |
| `references/cross-platform.md` | Android/Termux, Windows, macOS, Linux, low-RAM (`8 GB`) rules & `browser_*` MCP tab hygiene |
| `references/troubleshooting.md` | Fast error → exact fix lookup (FFmpeg, Hindi fonts, Whisper, `edge-tts`, `yt-dlp`, Remotion) |
| `references/antigem-workflow.md` | AntiGem closed-loop execution law & 9-plugin handoff matrix |


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
