---
name: "anil-digital-services"
description: "Complete Zero-Skip Master Setup & Editing Skill (hybrid-tech-video-edit) for an Automated Hybrid Tech Video Editing Pipeline (Remotion + Faster-Whisper + FFmpeg) optimized for 8GB RAM Windows/Mac laptops. Use whenever setting up the pipeline, transcribing voiceovers, cloning a Reference Video's editing style onto a Raw Video (AI Video Editing Automation Pro), or rendering Dual-Mode tech videos and Shorts."
---

# Anil Digital Services — Hybrid Tech Video Editing Pipeline (`Remotion + Faster-Whisper + FFmpeg`)

> **🔧 Auto-Install Tools & Display Fonts (`font-installer`)**: Before running this skill on a new machine, check if `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, `faster-whisper` (non-Android), `remotion`, and `~/.local/share/fonts/display-fonts` (`25` Hindi/English/Nepali fonts) are installed. If anything is missing, automatically run `bash ../font-installer/scripts/install.sh` (Linux/macOS/Termux) or `powershell -ExecutionPolicy Bypass -File ..\font-installer\scripts\install.ps1` (Windows) — no manual setup needed.

Production-ready, zero-manual-editing hybrid tech video pipeline optimized to run smoothly even on an **8GB RAM Windows/Mac laptop**.

Execute all steps sequentially when setting up a workspace or editing a video — zero skipped steps.

---

## STEP 1: Verify & Install Core Tools
Run `python3 scripts/setup_workspace.py --install-tools` (or verify manually) to ensure all 6 tools exist in PATH and print their versions (`winget` on Windows, `brew` on macOS, `pkg` on Android/Termux, `pip` for Python packages):
1. **Node.js (LTS)** & **npm**
2. **Python 3.10+** & **pip**
3. **Git**
4. **FFmpeg** (`ffmpeg` and `ffprobe`)
5. **yt-dlp** (`pip install -U yt-dlp`)
6. **Faster-Whisper** (`pip install faster-whisper`)

*(Note: On Android/Termux ARM where `ctranslate2`/`faster-whisper` wheels fail to compile, fall back to `SpeechRecognition` / `openai-whisper` for local testing and run `faster-whisper` on Windows/Mac.)*

---

## STEP 2: Standardized Workspace Folder Structure
Created automatically in the target workspace root by `scripts/setup_workspace.py`:
- `assets/voiceover/` — `.mp3` or `.wav` voiceover files
- `assets/screen-recordings/` — `.mp4` screen recordings
- `assets/cutouts/` — 6–8 transparent PNG presenter poses (`pointing.png`, `thinking.png`, `surprised.png`, `smiling.png`, `thumbs_up.png`, `warning.png`)
- `assets/sfx/` — `whoosh.mp3`, `pop.mp3`, `click.mp3`, `stamp_thud.mp3`, `scoreboard_flip.mp3`, `bass_riser.mp3`
- `assets/broll/` — Optional B-roll clips
- `skills/hybrid-tech-video-edit/` — Workspace copy of the editing rulebook `SKILL.md`
- `scripts/` — Python automation & transcription scripts (`transcribe.py`)
- `remotion-studio/` — Main Remotion TypeScript video engine
- `out/` — Final rendered `.mp4` videos

---

## STEP 3: Hybrid Dual-Mode Editing Rulebook (Mode A & Mode B)

- **Core Rule:** Never mix light (`Mode A`) and dark (`Mode B`) themes inside the same frame. Always use clean slide or masked transitions between modes.

### Mode A — Monochrome Editorial Motion Graphics
Use for hooks, intros, concept explanations, workflow diagrams, and outros:
- **Palette:** Studio off-white background (`#F4F4F6` to `#FFFFFF`) with soft horizon gradient, deep charcoal text (`#111111`), muted grey giant background keywords (`#D8D8DC`), selective brand icon colors.
- **3-Layer Typography:** Giant low-opacity uppercase sans-serif background word + bold condensed foreground (`Inter Black` / `Montserrat ExtraBold`) + italic serif connectors (`Playfair Display Italic`).
- **Components:** 3D rounded glossy app icon tiles (`border-radius: 24px`, spring `damping: 12, stiffness: 180`), schematic timeline tracks (`MG`, `V1`, `A1`), workflow node diagrams (`Input -> AI -> Output`), bottom-center word-level pill captions.

### Mode B — Gamified Tech-Documentary
Use for live tests, screen recordings, comparisons, data stats, and verdicts:
- **Palette:** Deep Navy Blue (`#0F172A` and `#13203E`), Warm Gold (`#F5C542`), Crisp White (`#FFFFFF`), Alert Red (`#DC2626`).
- **Typography:** Bold uppercase `Montserrat ExtraBold` headers + `JetBrains Mono` for timers, source pills, and ticket metadata.
- **Components:**
  1. `CutoutPresenter`: Transparent PNG presenter sliding into lower corner with drop shadow and spring physics synced to voiceover tone.
  2. `MiniScoreboardHUD`: Persistent top-right compact HUD (`SIDE A | 0 - 0 | SIDE B`).
  3. `FullScoreboardFlip`: Full-screen 3D flip-card scoreboard between rounds.
  4. `BriefTicketCard`: Round-opening ticket (`ROUND X / N`) with barcode accent and typewriter text.
  5. `SurgicalScreenZoom`: Smooth 2D/3D camera zoom on screen recordings with `#F5C542` bounding boxes, underline highlights, corner source pills (`OUR TEST`), and timer badges (`~37 SEC`).
  6. `ComparisonProof`: Glowing gold vertical before/after wipe slider + macro zoom loupe box.
  7. `VerdictStamp`: Angled rubber-stamp slam (`PASS / SEND TO CLIENT` in gold/navy or `FAIL / HUMAN NEEDED` in `#DC2626`).
  8. `ProgressChecklist`: Top numbered progress bar (`01` to `05`) and animated takeaway checklist.

### Pacing, Readability & SFX Rules
- Trigger a visual change every **`1.5` to `3.5` seconds**. Never leave a screen recording static for more than **`4` seconds**.
- Apply **`55–70%` dark vignette** + subtle Gaussian blur behind text/cards over video.
- **Max `2` UI overlays** on screen at once.
- Mandatory SFX sync: `whoosh` (transitions/cards), `pop`/`click` (icons/highlights/ticks), `stamp_thud` (verdicts), `scoreboard_flip` (score updates), `bass_riser` (big reveals).

---

## STEP 4: Auto-Transcription & Timeline (`scripts/transcribe.py`)
1. Run `python3 scripts/transcribe.py` inside the workspace.
2. Uses `faster-whisper` (`small` or `base`, `compute_type="int8"` for low RAM CPU usage) on the latest `.mp3`/`.wav` inside `assets/voiceover/`.
3. Exports `remotion-studio/src/data/timeline.json` with `fps: 30`, `totalDurationInFrames`, word-level `{ word, startFrame, endFrame }`, and 2.5–4s `scenes[]` (`mode`, `component`, `cutoutPose`, `sfx`, `text`).

---

## STEP 5: Remotion Studio & Modular Components
Configured in `remotion-studio/remotion.config.ts` (`concurrency: 2`, `jpegQuality: 80`) with two ready compositions in `src/Root.tsx`:
- `YouTubeLong` (`1920x1080`, `30fps`)
- `YouTubeShorts` (`1080x1920`, `30fps`)

All 14 components in `src/components/`:
- **Mode A:** `ModeABackground.tsx`, `ThreeLayerTypography.tsx`, `GlossyIconTile.tsx`, `WorkflowNodes.tsx`, `PillCaptions.tsx`
- **Mode B:** `ModeBBackground.tsx`, `CutoutPresenter.tsx`, `MiniScoreboardHUD.tsx`, `FullScoreboardFlip.tsx`, `BriefTicketCard.tsx`, `SurgicalScreenZoom.tsx`, `ComparisonProof.tsx`, `VerdictStamp.tsx`, `ProgressChecklist.tsx`

`src/MainVideo.tsx` reads `src/data/timeline.json`, plays voiceover audio + SFX cues from `public/` (symlinked/mirrored from `assets/`), transitions cleanly between Mode A and Mode B, and renders word-level captions.

---

## STEP 6: Verify & Daily 3-Step Workflow
```bash
# 1. Scaffold full workspace in current folder
python3 scripts/setup_workspace.py --with-npm

# 2. Drop voiceover into assets/voiceover/ and transcribe
python3 scripts/transcribe.py

# 3. Typecheck & render (8GB-RAM safe)
cd remotion-studio && npx tsc --noEmit
npx remotion render YouTubeLong ../out/final.mp4 --concurrency=2 --jpeg-quality=80
```

---

## 🎬 Reference-Style Video Editing (`AI Video Editing Automation Pro`)

When the user provides a **Reference Video** (`{{REFERENCE_VIDEO}}`) and a **Raw Video** (`{{RAW_VIDEO}}`) (or asks to edit a raw video to match a reference video's style), follow the full JSON specification in [`references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.json`](references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.json):

1. **Analyze Reference Video (`{{REFERENCE_VIDEO}}`):**
   - Detect cuts & shot lengths via `ffmpeg` (`select='gt(scene,0.3)'` / `silencedetect`), inspect key frames with `read_file`, and log transitions, text animations, motion graphics, zoom cadence, B-roll density, color tone, and SFX beats into a structured style profile.
2. **Process Raw Video (`{{RAW_VIDEO}}`):**
   - Remove dead silence & awkward pauses (`auto-editor` or `ffmpeg silencedetect`), enhance audio (`loudnorm` / highpass + dynaudnorm), and transcribe with `scripts/transcribe.py` (`faster-whisper` `int8` word timestamps → `timeline.json`).
3. **Edit & Render Matching Output (`out/Professional_Final_Edit.mp4`):**
   - Apply the reference video's pacing, dynamic cuts, smooth transitions, cinematic zooms, animated pill/karaoke subtitles, Mode A/Mode B motion graphics, B-roll overlays, SFX + BGM ducking, and color grading (`1920x1080` `16:9` or `1080x1920` `9:16` at `30fps`, `H.264` High quality).
   - Run full QC (`check_audio_sync`, subtitle spelling, zero clipping/artifacts) before delivering `out/Professional_Final_Edit.mp4`.

---

## 📚 Prompt References
- **Master Setup Prompt (`STEP 1–6`):** [references/MASTER_SETUP_PROMPT.md](references/MASTER_SETUP_PROMPT.md)
- **Reference Video Style-Clone Prompt (`JSON` / `MD`):** [references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.json](references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.json) · [references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.md](references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.md)

---

## Bundled Detail Files (`anil-digital-services/`)

Use `get_skill_file` (or read relative to this skill folder) when a task needs these resources:

- `references/MASTER_SETUP_PROMPT.md`
- `references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.json`
- `references/REFERENCE_VIDEO_STYLE_CLONE_PROMPT.md`
- `scripts/setup_workspace.py`
- `scripts/transcribe.py`
