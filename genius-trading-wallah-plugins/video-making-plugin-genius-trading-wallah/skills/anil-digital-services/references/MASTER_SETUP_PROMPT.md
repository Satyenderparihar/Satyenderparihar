# MASTER SETUP PROMPT: Automated Hybrid Tech Video Editing Pipeline (Remotion + Faster-Whisper + FFmpeg)

You are an expert AI Video Automation Engineer. Set up a complete, production-ready, zero-manual-editing video pipeline inside the current workspace folder. Execute all steps sequentially without asking unnecessary questions. Optimize everything so it runs smoothly even on an 8GB RAM Windows/Mac laptop.

---

## STEP 1: Verify & Install Core Tools
Check if the following tools are installed. If any are missing, install them automatically (use `winget` on Windows or `brew` on macOS, and `pip` for Python packages):
1. **Node.js (LTS)** & **npm**
2. **Python 3.10+** & **pip**
3. **Git**
4. **FFmpeg** (ensure `ffmpeg` and `ffprobe` are in system PATH)
5. **yt-dlp** (`pip install -U yt-dlp`)
6. **Faster-Whisper** (`pip install faster-whisper`)

Verify each tool by printing its version before moving to Step 2.

---

## STEP 2: Create Standardized Workspace Folder Structure
Create the following folders in the current workspace root:
- `assets/voiceover/` (Put `.mp3` or `.wav` voiceover files here)
- `assets/screen-recordings/` (Put `.mp4` screen recordings here)
- `assets/cutouts/` (Put 6–8 transparent PNG presenter poses here: `pointing.png`, `thinking.png`, `surprised.png`, `smiling.png`, `thumbs_up.png`, `warning.png`)
- `assets/sfx/` (Put `whoosh.mp3`, `pop.mp3`, `click.mp3`, `stamp_thud.mp3`, `scoreboard_flip.mp3`, `bass_riser.mp3`)
- `assets/broll/` (Optional B-roll clips)
- `skills/hybrid-tech-video-edit/` (Stores the editing rulebook `SKILL.md`)
- `scripts/` (Python automation & transcription scripts)
- `remotion-studio/` (Main Remotion video engine)
- `out/` (Final rendered `.mp4` videos)

---

## STEP 3: Create the Editing Skill Rulebook (`skills/hybrid-tech-video-edit/SKILL.md`)
Create `skills/hybrid-tech-video-edit/SKILL.md` with the following exact rules so future editing prompts automatically follow this dual-mode style:

- **Core Rule:** Never mix light (Mode A) and dark (Mode B) themes inside the same frame. Always use clean slide or masked transitions between modes.
- **Mode A (Monochrome Editorial Motion Graphics)** — Use for hooks, intros, concept explanations, workflow diagrams, and outros:
  - **Palette:** Studio off-white background (`#F4F4F6` to `#FFFFFF`) with soft horizon gradient, deep charcoal text (`#111111`), muted grey giant background keywords (`#D8D8DC`), selective brand icon colors.
  - **3-Layer Typography:** Giant low-opacity uppercase sans-serif background word + bold condensed foreground (`Inter Black` / `Montserrat ExtraBold`) + italic serif connectors (`Playfair Display Italic`).
  - **Components:** 3D rounded glossy app icon tiles (`border-radius: 24px`, spring `damping: 12, stiffness: 180`), schematic timeline tracks (`MG`, `V1`, `A1`), workflow node diagrams (`Input -> AI -> Output`), bottom-center word-level pill captions.
- **Mode B (Gamified Tech-Documentary)** — Use for live tests, screen recordings, comparisons, data stats, and verdicts:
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
- **Pacing, Readability & SFX Rules:**
  - Trigger a visual change every 1.5 to 3.5 seconds. Never leave a screen recording static for more than 4 seconds.
  - Apply 55–70% dark vignette + subtle Gaussian blur behind text/cards over video.
  - Max 2 UI overlays on screen at once.
  - Mandatory SFX sync: `whoosh` (transitions/cards), `pop`/`click` (icons/highlights/ticks), `stamp_thud` (verdicts), `scoreboard_flip` (score updates), `bass_riser` (big reveals).

---

## STEP 4: Create the Auto-Transcription & Timeline Script (`scripts/transcribe.py`)
Write a Python script `scripts/transcribe.py` using `faster-whisper` (`small` or `base` model with `compute_type="int8"` for low RAM usage on CPU) that:
1. Automatically finds the latest `.mp3` or `.wav` file inside `assets/voiceover/`.
2. Transcribes it with `word_timestamps=True`.
3. Exports a clean, Remotion-ready JSON file to `remotion-studio/src/data/timeline.json` containing:
   - `fps: 30`
   - `totalDurationInFrames`
   - `words`: array of `{ word, startFrame, endFrame }`
   - `scenes`: auto-chunked 2.5 to 4 second beats with default fields (`mode`, `component`, `cutoutPose`, `sfx`, `text`) ready for the AI agent to customize per video.

---

## STEP 5: Initialize Remotion Studio & Build Modular Components
Inside `remotion-studio/`:
1. Initialize a clean TypeScript Remotion project (`npx create-video@latest` or manual `package.json` with `remotion`, `@remotion/cli`, `@remotion/google-fonts`, `@remotion/transitions`, `react`, `react-dom`, `typescript`).
2. Configure `remotion.config.ts` with 8GB-RAM-safe defaults (`concurrency: 2`, `jpegQuality: 80`).
3. Create two ready-to-render compositions in `src/Root.tsx`:
   - `YouTubeLong` (`1920x1080`, `30fps`)
   - `YouTubeShorts` (`1080x1920`, `30fps`)
4. Build clean, reusable, zero-overlap React components in `src/components/`:
   - **Mode A:** `ModeABackground.tsx`, `ThreeLayerTypography.tsx`, `GlossyIconTile.tsx`, `WorkflowNodes.tsx`, `PillCaptions.tsx`
   - **Mode B:** `ModeBBackground.tsx`, `CutoutPresenter.tsx`, `MiniScoreboardHUD.tsx`, `FullScoreboardFlip.tsx`, `BriefTicketCard.tsx`, `SurgicalScreenZoom.tsx`, `ComparisonProof.tsx`, `VerdictStamp.tsx`, `ProgressChecklist.tsx`
5. Build `src/MainVideo.tsx` that dynamically reads `src/data/timeline.json`, plays the voiceover from `public/` (or symlinked `assets/`), syncs SFX cues, switches cleanly between Mode A and Mode B, and renders word-level captions.

---

## STEP 6: Verify & Create Quick-Start Guide (`README.md`)
1. Run a quick TypeScript check (`npx tsc --noEmit`) inside `remotion-studio/` to guarantee zero syntax or import errors.
2. Create a `README.md` in the workspace root explaining the 3-step daily workflow:
   - Drop voiceover into `assets/voiceover/` (and screen recordings/cutouts if any).
   - Run `python scripts/transcribe.py` to generate `timeline.json`.
   - Ask Antigravity: *"Read `skills/hybrid-tech-video-edit/SKILL.md` and `timeline.json`, map every scene to Mode A or Mode B, and render the final video to `out/final.mp4`."*
3. Print a clear summary of all created folders, files, and installed tool versions.
