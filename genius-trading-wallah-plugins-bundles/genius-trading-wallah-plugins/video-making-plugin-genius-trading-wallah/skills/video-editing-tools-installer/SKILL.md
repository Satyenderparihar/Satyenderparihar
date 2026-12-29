---
name: video-editing-tools-installer
description: Master Production Playbook & Skill Rulebook (SKILL.md) for Automated Hybrid Tech Video Editing Pipeline, 13-Stage Universal Video Engine v6.0 & Autonomous Production Framework.
---

# Master Production Playbook & Skill Rulebook (SKILL.md)

Automated Hybrid Tech Video Editing Pipeline, 13-Stage Universal Video Engine v6.0 & Autonomous Production Framework.

---

## 0. Post-DONE Interactive Automation Protocol (MANDATORY)

As soon as Step 1 tool verification outputs `DONE` (all core tools verified), the agent MUST **automatically** launch the interactive popup workflow using `ask_question` without waiting for the user to prompt again:

### Step A: Auto-Suggest 20 Topics via Popup (`ask_question`) + Viral Topic Intelligence (`youtube-viral-topic-title-seo-growth-engine`)

> **Viral Topic Engine Integration**: Whenever live trending topics are needed (or when the user selects `Other` / asks for viral topics), invoke `youtube-viral-topic-title-seo-growth-engine` (UVTIE v30.0: `SEARCH -> COLLECT -> VERIFY -> ANALYZE -> SCORE -> RANK`) via `search_web` to surface real **HOT NOW / RISING** topics with 8-component trend scores.

Call `ask_question` with 20 trending, high-retention video topics (plus the built-in `Other` option for custom topics):

1. Top 5 Free AI Tools for Students & Creators in 2026
2. How AI Agents Automate Video Editing End-to-End
3. 5 Hidden Smartphone Tricks Nobody Talks About
4. Dark Psychology Behind Viral Short-Form Hooks
5. How to Build a Faceless YouTube Channel with AI
6. 10x Productivity Workflow Using Local AI Tools
7. Why Most New Creators Fail in Their First 30 Days
8. AI Coding Assistants Compared: Speed vs Accuracy
9. How Algorithms Decide Which Reel Goes Viral
10. 5 Free Open-Source Alternatives to Paid Software
11. The Future of Autonomous AI Swarms in Daily Work
12. How to Turn Any Article or Link into a Documentary Video
13. Trading Psychology: Why 90% Traders Lose Money
14. Secret Sound Design Tricks That Double Watch Time
15. How to Clone Any Viral Editing Style Automatically
16. 5 Automation Scripts That Save 10 Hours Every Week
17. Inside a 13-Stage Autonomous Video Production Engine
18. How to Record Studio-Quality Voiceovers at Home
19. AI vs Human Editors: Where Each Wins in 2026
20. Complete Beginner Guide to Motion Graphics with Code

*(Plus `Other` in the popup so the user can type any custom topic.)*

#### Post-Topic Viral Angle & Hook Lock (`youtube-viral-topic-title-seo-growth-engine`)
Immediately after the user selects or enters a topic in Step A, apply `youtube-viral-topic-title-seo-growth-engine` before moving to script generation:
- **6-Angle Viral Framing Matrix (Section 29)**: Pick the strongest viral angle (Contrarian/Myth-Buster, Speed/Zero-to-Hero, Free/$0 Alternative, Mistake/Warning, Behind-the-Scenes Workflow, or 2026 Paradigm Shift).
- **Retention & Hook Engineering (Section 23)**: Lock a 3-second pattern-interrupt Shorts hook or 30-second Long-Form intro (`0–8s` Hook -> `8–20s` Stakes -> `20–30s` Roadmap).
- **Direct Topic-to-Upload-Pack (Sections 31 & 33)**: Prepare 10-Title CTR options (highlighting #1 Top Recommended Title + 3-word Thumbnail Text), primary/Hinglish keyword cluster, SEO description, tags, and pinned comment CTA.

### Step B: Auto-Ask Script Duration via Popup (`ask_question`)

Immediately after the user selects or enters a topic, call `ask_question` to ask for the target script duration:

- `30 sec` (Ultra-short hook Reel/Short)
- `60 sec` (Standard YouTube Short / Instagram Reel)
- `3 min` (Focused explainer / mini-documentary)
- `5 min` (Deep-dive YouTube tutorial / breakdown)
- `10 min` (Full-length documentary / masterclass)

*(Plus `Other` in the popup so the user can manually type any custom time like `90 sec`, `4 min`, or `15 min`.)*

### Step C: Auto-Ask Language, Aspect Ratio & Audio Source via Popup (`ask_question`)

Immediately ask the remaining production parameters via `ask_question` popups (skipping any parameter already specified by the user):

- **Language Popup**:
  - `Hinglish` (Recommended for Indian tech/viral content)
  - `Hindi` (Pure Devanagari Hindi)
  - `English` (Global English)
  - `Mixed` (Bilingual Hindi + English)
- **Aspect Ratio / Format Popup**:
  - `9:16 Reels / Shorts (1080x1920)`
  - `16:9 YouTube (1920x1080)`
- **Audio / Voiceover Source Popup**:
  - `(Recommended) VoxCPM2` (Free Open-Source 48kHz Voice Cloning - Hindi/30 Langs)
  - `Edge-TTS` (Free Neural)
  - `Cartesia Sonic-3` (Cloned Voice)
  - `gTTS` (Simple Hindi)
  - `Custom Recorded Audio` (`assets/voiceover/`)
- **Silence Removal & Audio Mastering Popup**:
  - `(Recommended) Auto Silence Remove + -14 LUFS + BGM Ducking (-18dB)`
  - `Auto Silence Remove + -14 LUFS Only`
  - `Keep Natural Pauses (No Silence Trim) + -14 LUFS`
- **Visual Style / Mode Popup**:
  - `(Recommended) Hybrid Mode A (Light) + Mode B (Dark Documentary)`
  - `Mode A Only` (Monochrome Editorial Motion Graphics)
  - `Mode B Only` (Gamified Dark Tech-Documentary)
- **Captions & Safe Zone Popup**:
  - `(Recommended) Hormozi Active-Word Highlight + Mobile Safe Zone (160px/300px)`
  - `Clean Minimal Subtitles`
  - `No Captions`
- **SFX & Visual Pacing Popup**:
  - `(Recommended) Auto SFX (whoosh/pop/thud) + 1.5s Visual Beats`
  - `Minimal SFX Only`
  - `No SFX`
- **Post-Export SEO & Thumbnail Popup**:
  - `(Recommended) Auto-Generate 5 CTR Titles + SEO Tags + Thumbnail Prompt`
  - `Video Only (Skip SEO & Thumbnail)`

### Step D: Full Autonomous Execution

Once Topic, Duration, Language, Aspect Ratio, and Audio Source are selected, lock all parameters and automatically execute:
- Generate a high-retention, word-timed script tailored to the chosen topic, viral angle, 3s/30s hook, language & exact duration.
- Run audio/voiceover generation using the selected provider (`edge-tts` / `cartesia` / `gTTS` / custom audio) + `faster-whisper` word-level alignment (`timeline.json`).
- Build/update Remotion Mode A / Mode B scenes for the chosen aspect ratio, apply captions inside safe zones, mix audio (`-14 LUFS`, `-18dB` ducking), render to `out/`, and run `qc_check.py`.
- If **Post-Export SEO & Thumbnail** is enabled, output the `youtube-viral-topic-title-seo-growth-engine` **Publishing Pack** (10-Title CTR Generator + #1 Top Title + 3-Word Thumbnail Text + Google Flow Thumbnail Prompt + SEO Description/Tags + 1-to-5 Repurposing Pack).

---

## 1. Core Master Setup Guide

### 1.1 Step 1: Core Tools Installation & Environment Verification

#### 1.1.1 Universal Video Tools & Display Fonts Installer (`font-installer`)
This section covers the setup and installation details for essential CLI tools, transcription/TTS engines, and the curated display fonts collection used across the production pipeline.

- **Core CLI Tools & Engines**:
  - **FFmpeg & FFprobe** — Audio/video encoding, decoding, normalization, and frame extraction.
  - **yt-dlp** — Media ingestion and downloader utility.
  - **Faster-Whisper** — High-performance word-level speech transcription (CPU `int8` optimized).
  - **Edge-TTS & gTTS** — Multi-lingual text-to-speech fallback engines for Hindi, Hinglish, and English audio generation.
- **Curated Display Fonts Collection & Directory Architecture**:
  - **Hindi / Devanagari Fonts (8)**: Baloo 2 (Bold, ExtraBold), Khand (Bold), Kruti Dev 501 (Bold), Noto Sans Devanagari (Bold, VF), Noto Serif Devanagari (VF), Yatra One (Regular).
  - **English Display Fonts (19)**: Anton (Regular), Aquawax (Black), Classic Tomato, Inter (SemiBold, Display Black, Display ExtraBold), Liberation Sans (Bold), Lora (Bold), Manrope (Bold, SemiBold), Merriweather (Bold), Metropolis (Bold), Montserrat (Bold, ExtraBold), Noto Serif (Regular), Patrick Hand (Regular), Playfair Display (Bold), Space Mono (Bold), The Godfather.
  - **Nepali Fonts (5)**: Biryani (Heavy Display Sans), Sagarmatha (Traditional Nepali Title), Mukta Nepali (Clean Reader), Sarala (Modern Geometric Devanagari), Karma (Elegant Literary Serif).

> **FONT SANITIZATION NOTE**: `core/kinetic_text.py` automatically calls `sanitize_scene_text()` to clean script text before mapping characters to font render engines, stripping unsupported special symbols to completely prevent tofu glyphs (`□`) in rendered video frames.

The installer automatically deploys the curated display fonts categorized into target script directories inside `assets/fonts/`:
- `assets/fonts/hindi_devanagari/` (8 Fonts: `Baloo2-Bold.ttf`, `Baloo2-ExtraBold.ttf`, `Khand-Bold.ttf`, `Kruti Dev 501 Bold.ttf`, `NotoSansDevanagari-Bold.ttf`, `NotoSansDevanagari-VF.ttf`, `NotoSerifDevanagari-VF.ttf`, `YatraOne-Regular.ttf`)
- `assets/fonts/english_display/` (19 Fonts: `Anton-Regular.ttf`, `Aquawax-Black.ttf`, `Classic tomato.ttf`, `Inter-SemiBold.ttf`, `InterDisplay-Black.otf`, `InterDisplay-ExtraBold.otf`, `LiberationSans-Bold.ttf`, `Lora-Bold.ttf`, `Manrope-Bold.ttf`, `Manrope-SemiBold.ttf`, `Merriweather-Bold.ttf`, `Metropolis-Bold.otf`, `Montserrat-Bold.ttf`, `Montserrat-ExtraBold.ttf`, `NotoSerif-Regular.ttf`, `PatrickHand-Regular.ttf`, `PlayfairDisplay-Bold.ttf`, `SpaceMono-Bold.ttf`, `TheGodfather.TTF`)
- `assets/fonts/nepali/` (5 Fonts: `Biryani`, `Sagarmatha`, `Mukta Nepali`, `Sarala`, `Karma`)

**Quick Installation Instructions**:
- **macOS / Linux / Android-Termux**: Run `bash scripts/install_fonts.sh` to download and link all display font TTF/OTF files into user font directories (`~/.local/share/fonts` or `~/Library/Fonts`).
- **Windows PowerShell**: Execute `powershell -ExecutionPolicy Bypass -File .\scripts\install_fonts.ps1` to auto-register fonts in `C:\Windows\Fonts` and user registry hives.

**Cross-Platform & Troubleshooting Reference**:
- **Font Cache Refresh**: On Linux/Termux, run `fc-cache -fv` after installation to update system font registers.
- **Permission Elevation**: Run PowerShell as Administrator if Windows system-wide font registration is blocked by UAC policies.
- **Remotion Font Binding**: Import fonts via `@remotion/google-fonts` or load local font files using static asset loaders in Remotion compositions for fallback rendering stability.

**Download & Setup Tools**:
Download and set up all essential tools and dependencies required for professional AI video editing, including FFmpeg, Remotion, Faster-Whisper, and yt-dlp. Check existing installations first and install only missing tools. Verify setups and output `DONE` upon completion. If all tools and installations are verified and complete, output `'DONE'`.

Check if the following tools are installed. If any are missing, install them automatically (using `winget` on Windows, `brew` on macOS, or `pip` for Python packages):
- Node.js (LTS) & npm
- Python 3.10+ & pip
- Git
- FFmpeg (ensure `ffmpeg` and `ffprobe` are added to system PATH)
- yt-dlp (`pip install -U yt-dlp`)
- Faster-Whisper (`pip install faster-whisper`)

Verify each tool by printing its version before moving to Step 2.

### 1.2 Step 2: Workspace Architecture & Directory Structure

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

### 1.3 Step 3: Editing Style Rulebook (`skills/hybrid-tech-video-edit/SKILL.md`)

Create `skills/hybrid-tech-video-edit/SKILL.md` with the following exact rules so future editing prompts automatically follow this dual-mode style:

- **Core Rule**: Never mix light (Mode A) and dark (Mode B) themes inside the same frame. Always use clean slide or masked transitions between modes.
- **Mode A (Monochrome Editorial Motion Graphics)** — Use for hooks, intros, concept explanations, workflow diagrams, and outros:
  - **Palette**: Studio off-white background (`#F4F4F6` to `#FFFFFF`) with soft horizon gradient, deep charcoal text (`#111111`), muted grey giant background keywords (`#D8D8DC`), selective brand icon colors.
  - **3-Layer Typography**: Giant low-opacity uppercase sans-serif background word + bold condensed foreground (`Inter Black` / `Montserrat ExtraBold`) + italic serif connectors (`Playfair Display Italic`).
  - **Components**: 3D rounded glossy app icon tiles (`border-radius: 24px`, spring `damping: 12`, `stiffness: 180`), schematic timeline tracks (`MG`, `V1`, `A1`), workflow node diagrams (`Input -> AI -> Output`), bottom-center word-level pill captions.
- **Mode B (Gamified Tech-Documentary)** — Use for live tests, screen recordings, comparisons, data stats, and verdicts:
  - **Palette**: Deep Navy Blue (`#0F172A` and `#13203E`), Warm Gold (`#F5C542`), Crisp White (`#FFFFFF`), Alert Red (`#DC2626`).
  - **Typography**: Bold uppercase `Montserrat ExtraBold` headers + `JetBrains Mono` for timers, source pills, and ticket metadata.
  - **Components**:
    - `CutoutPresenter`: Transparent PNG presenter sliding into lower corner with drop shadow and spring physics synced to voiceover tone.
    - `MiniScoreboardHUD`: Persistent top-right compact HUD (`SIDE A | 0 - 0 | SIDE B`).
    - `FullScoreboardFlip`: Full-screen 3D flip-card scoreboard between rounds.
    - `BriefTicketCard`: Round-opening ticket (`ROUND X / N`) with barcode accent and typewriter text.
    - `SurgicalScreenZoom`: Smooth 2D/3D camera zoom on screen recordings with `#F5C542` bounding boxes, underline highlights, corner source pills (`OUR TEST`), and timer badges (`~37 SEC`).
    - `ComparisonProof`: Glowing gold vertical before/after wipe slider + macro zoom loupe box.
    - `VerdictStamp`: Angled rubber-stamp slam (`PASS / SEND TO CLIENT` in gold/navy or `FAIL / HUMAN NEEDED` in `#DC2626`).
    - `ProgressChecklist`: Top numbered progress bar (`01` to `05`) and animated takeaway checklist.
- **Pacing, Readability & SFX Rules**:
  - Trigger a visual change every `1.5` to `3.5` seconds. Never leave a screen recording static for more than `4` seconds.
  - Apply `55–70%` dark vignette + subtle Gaussian blur behind text/cards over video.
  - Max `2` UI overlays on screen at once.
  - Mandatory SFX sync: `whoosh` (transitions/cards), `pop`/`click` (icons/highlights/ticks), `stamp_thud` (verdicts), `scoreboard_flip` (score updates), `bass_riser` (big reveals).

### 1.4 Step 4: Auto-Transcription & Alignment Pipeline (`scripts/transcribe.py`)

Write a Python script `scripts/transcribe.py` using `faster-whisper` (`small` or `base` model with `compute_type="int8"` for low RAM usage on CPU) that:
- Automatically finds the latest `.mp3` or `.wav` file inside `assets/voiceover/`.
- Transcribes it with `word_timestamps=True`.
- Exports a clean, Remotion-ready JSON file to `remotion-studio/src/data/timeline.json` containing:
  - `fps`: `30`
  - `totalDurationInFrames`
  - `words`: array of `{ word, startFrame, endFrame }`
  - `scenes`: auto-chunked `2.5` to `4` second beats with default fields (`mode`, `component`, `cutoutPose`, `sfx`, `text`) ready for the AI agent to customize per video.

### 1.5 Step 5: Remotion Studio Initialization & Modular Component Architecture

Inside `remotion-studio/`:
- Initialize a clean TypeScript Remotion project (`npx create-video@latest` or manual `package.json` with `remotion`, `@remotion/cli`, `@remotion/google-fonts`, `@remotion/transitions`, `react`, `react-dom`, `typescript`).
- Configure `remotion.config.ts` with 8GB-RAM-safe defaults (`concurrency: 2`, `jpegQuality: 80`).
- Create two ready-to-render compositions in `src/Root.tsx`:
  - `YouTubeLong` (`1920x1080`, `30fps`)
  - `YouTubeShorts` (`1080x1920`, `30fps`)
- Build clean, reusable, zero-overlap React components in `src/components/`:
  - **Mode A**: `ModeABackground.tsx`, `ThreeLayerTypography.tsx`, `GlossyIconTile.tsx`, `WorkflowNodes.tsx`, `PillCaptions.tsx`
  - **Mode B**: `ModeBBackground.tsx`, `CutoutPresenter.tsx`, `MiniScoreboardHUD.tsx`, `FullScoreboardFlip.tsx`, `BriefTicketCard.tsx`, `SurgicalScreenZoom.tsx`, `ComparisonProof.tsx`, `VerdictStamp.tsx`, `ProgressChecklist.tsx`
- Build `src/MainVideo.tsx` that dynamically reads `src/data/timeline.json`, plays the voiceover from `public/` (or symlinked `assets/`), syncs SFX cues, switches cleanly between Mode A and Mode B, and renders word-level captions.

### 1.6 Step 6: Pipeline Verification & Workflow Standard Operating Procedure

- Run a quick TypeScript check (`npx tsc --noEmit`) inside `remotion-studio/` to guarantee zero syntax or import errors.
- Create a `README.md` in the workspace root explaining the 3-step daily workflow:
  1. Drop voiceover into `assets/voiceover/` (and screen recordings/cutouts if any).
  2. Run `python scripts/transcribe.py` to generate `timeline.json`.
  3. Ask Antigravity: `"Read skills/hybrid-tech-video-edit/SKILL.md and timeline.json, map every scene to Mode A or Mode B, and render the final video to out/final.mp4."`
- Print a clear summary of all created folders, files, and installed tool versions.

---

## 2. Autonomous Production Playbook & Operational Standards

### 2.1 System Architecture & Environment Specifications
- **Target System**: Windows HP Laptop (8GB RAM, 512GB SSD)
- **Workspace Folder**: `C:\Users\Anil\Desktop\AI_Video_Studio`
- **Supported Formats**: 9:16 Vertical Reels/Shorts (`1080×1920`) & 16:9 YouTube (`1920×1080`) @ `30fps`
- **Core Stack**: Remotion + React + TypeScript, Python 3.11+ (`.venv`), Faster-Whisper (`int8`), Edge TTS, FFmpeg
- **Safety Flags**: `--concurrency=2 --crf=20` (falls back to `--concurrency=1` if memory spikes)

### 2.2 Execution Workflow & Quick Start Operations
1. **Create a Clean Workspace**: Make a new empty folder at `C:\Users\Anil\Desktop\AI_Video_Studio` and open it in Google Antigravity.
2. **Run Prompt 1 (One Time Only)**: Paste the One-Time Auto-Install & Self-Learning Prompt below. Approve any Windows admin/UAC prompt if requested. Wait until Antigravity finishes installing tools, building its permanent `SKILL.md` library, and confirms `STUDIO READY`.
3. **Create Videos Anytime with Prompt 2**: For every new video, open the same workspace, paste the Daily 1-Command Start Prompt, fill in your topic/format/language, and let the studio script, sync, edit, render, and QC-check the final MP4 automatically.
4. **Teach New Styles (Optional)**: Use Prompt 3 whenever you want the agent to study a reference video or GitHub repo and save its style as a reusable skill file inside `skills/`.

### 2.3 Master Operational Prompts

#### Prompt 1: One-Time Auto-Install & Self-Learning Prompt
Paste this entire prompt into Google Antigravity once inside your empty workspace to install every required tool, create reusable UI components, and build a permanent self-learning `SKILL.md` rulebook:

```text
You are an autonomous AI Video Engineering & Motion Graphics Agent running on a Windows HP laptop (8GB RAM, 512GB SSD). Your job is to transform this workspace (C:\Users\Anil\Desktop\AI_Video_Studio) into a permanent, self-contained, one-command Video Production Studio. Do NOT create any chai tapri story or single-topic template—build a reusable general-purpose system for any tech, AI, coding, explainer, documentary, or viral Shorts/Reels/YouTube topic.

Phase 1: System Audit & Auto-Install All Required Tools
- Inspect what is already installed (node -v, npm -v, python --version, ffmpeg -version, ffprobe -version, git --version).
- Install ONLY missing tools cleanly (prefer official Windows installers / winget where available; if Windows UAC/admin approval is required, pause and tell me clearly before continuing): Node.js LTS + npm, Python 3.11+ (create a local .venv inside this workspace so system Python stays clean), FFmpeg & FFprobe (verify they are accessible on PATH), Git.
- Inside this workspace, initialize a clean Remotion + React + TypeScript project following the current official Remotion documentation (do NOT hardcode stale version numbers). Also install useful lightweight packages: lucide-react (icons), @remotion/google-fonts (for crisp fonts like Montserrat, Inter, JetBrains Mono).
- Inside .venv, install Python libraries for automated audio, sync, and media prep: faster-whisper (word-level transcription & exact timestamp sync; use small or base CPU int8 model tuned for 8GB RAM), edge-tts (fallback clear Hindi/English AI voiceover generator when no recorded audio file is provided), yt-dlp (optional utility for authorized/royalty-free media workflows), pillow, numpy.
- For pure Hindi voiceovers, also install gTTS (pip install gTTS) to generate clean Hindi speech audio assets (gTTS(text=text, lang='hi')).
- Verify every installed binary and library with quick version/import checks. Log exact versions inside SETUP_REPORT.md.

Phase 2: Self-Learn & Build Permanent SKILL.md Library
Read current official documentation / README patterns for Remotion, Faster-Whisper, and FFmpeg (only from verified official sources—never invent fake package names or URLs). Then create a permanent, modular skill system inside this workspace so you automatically follow these rules on every future video without needing me to repeat them:
Create folder skills/ and a master SKILL.md (plus .agent/rules/ or project instructions file if Antigravity reads it automatically) containing:
- skills/editing-brain.md (Retention & Pacing Rules):
  - Instant hook in first 0.0s – 1.5s (zero empty top screen).
  - Visual beat change every 2.0s – 3.0s (no static hold longer than 3.5s).
  - Dynamic scene timing strictly driven by spoken keyword timestamps from timeline.json (never hardcoded guesses).
  - Support both 9:16 (1080x1920 Shorts/Reels) and 16:9 (1920x1080 YouTube) compositions automatically.
- skills/captions-zero-bug.md (Clean Stylish Captions):
  - Token-by-token rendering: trim every word and place each word in its own element inside a flex container with explicit gap (14px vertical / 10px horizontal) so two words can NEVER stick or merge together.
  - 2–4 words per beat max, bold typography (Montserrat ExtraBold), subtle stroke/drop shadow, active keyword highlight in Warm Gold (#F5C542) or Neon Green (#22C55E).
  - Dedicated safe zone so captions NEVER overlap main visuals, logos, faces, or platform UI buttons.
- skills/realistic-ui-kit.md (Reusable Motion-Graphics Components):
  - Build clean, reusable React/CSS 3D components inside src/components/: Realistic Code IDE / Terminal window (syntax-highlighted live typing + error-to-fix animation), Clean Glass UI / Comparison / Pricing / Metric Counter cards, Browser / Web-App mockup & Tilted 3D Phone CTA comment-scroll mockup, Animated timeline progress bar, chapter callouts, and stamp/verdict badges, Top-stage logo display slot (loads real PNG/SVG logos from assets/logos/ cleanly without distortion), Subtle procedural SFX cue triggers (whoosh, pop, click, thud, rise).
- skills/hardware-8gb-safe.md (8GB RAM Protection):
  - Use lightweight CSS 3D perspective + SVG + Canvas animations (avoid heavy WebGL shaders that freeze 8GB RAM).
  - Always run npx tsc --noEmit before rendering.
  - Always render with --concurrency=2 --crf=20 (and fall back to --concurrency=1 if memory spikes).
  - Auto-generate lightweight procedural fallback .wav SFX cues via Python/FFmpeg inside assets/sfx/ so the pipeline never crashes when custom SFX files are missing.

Phase 3: Build One-Command Automation Pipeline
Create clean workspace folders and scripts:
- Folders: assets/voiceover/, assets/logos/, assets/broll/, assets/sfx/, projects/, pipeline/, out/
- pipeline/prepare_audio.py: Takes an input audio file (or generates one via edge-tts if only a script text is given), normalizes loudness with FFmpeg (loudnorm), trims awkward dead silences carefully, runs Faster-Whisper (int8, CPU-safe), and writes clean word-level timeline.json with zero merged tokens.
- pipeline/qc_check.py: Uses FFmpeg to extract 5 key verification frames (0.5s, 25%, 50%, 75%, end-2s) from any rendered MP4 so layout, safe zones, and caption spacing can be verified.
```

#### Prompt 2: Daily 1-Command Start Prompt (One Topic = Full Video)
Once your studio reports `STUDIO READY`, paste this short prompt every time you want to produce a new video from scratch:

```text
Read SKILL.md, all files inside skills/, and WORKFLOW.md, then produce a complete finished video from scratch using our installed studio pipeline—zero shortcuts.
TOPIC: [ENTER YOUR TOPIC — e.g., "Top 5 Free AI Tools for Students"]
FORMAT: [9:16 Reel/Short OR 16:9 YouTube]
LANGUAGE: [Hinglish / Hindi / English]
TARGET LENGTH: [e.g., 45 seconds OR 5 minutes]
VOICEOVER: [Auto-generate via edge-tts OR use file inside assets/voiceover/]
CTA KEYWORD (optional): [e.g., AI / LINK / None]

Execute the full pipeline end-to-end:
1. Write a punchy, high-retention script tailored to the topic & length (natural spoken lines, numbers written in words for clear voiceover).
2. Run pipeline/prepare_audio.py to generate/process voiceover, normalize loudness, and build word-level timeline.json.
3. Create a dedicated folder projects/<topic-name>/ and build custom React/Remotion scenes using our src/components/ UI kit synced directly to timeline.json keyword timestamps (authentic logos/UI mockups, visual change every 2–3s, zero empty frames, zero static holds).
4. Apply clean token-spaced captions strictly inside safe zones + SFX cues + seamless end cut (audio_end + 0.15s).
5. Run npx tsc --noEmit and fix all errors.
6. Render the final video to out/<topic-name>.mp4 with --concurrency=2 --crf=20 (8GB RAM safe).
7. Run pipeline/qc_check.py to verify 5 preview frames, audio sync, duration, and zero merged captions. Fix any issue you catch and re-render only if needed.
8. Report the final MP4 path, duration, caption/title ideas, and QC result.
```

#### Prompt 3: Optional Style-Learning Prompt
Use this prompt whenever you want Antigravity to learn a new visual style from a reference video or GitHub repository and save it permanently inside your studio:

```text
Study the reference [paste GitHub URL or video path in assets/broll/], extract its core pacing, typography, color tokens, transitions, and layout rules, and save them as a new reusable skill file inside skills/<style-name>.md. Link it in SKILL.md so I can trigger it by name in future start prompts.
```

### 2.4 Hardware Protection, Stability & Pre-Flight Protocols
- **Windows Admin Permissions**: Approve any UAC pop-up if `winget` installs Node.js, Python, or FFmpeg during Phase 1.
- **Voiceover Quality**: `edge-tts` is great for fast automated drafts; for the most natural voiceover, drop your recorded `.wav` or `.mp3` into `assets/voiceover/` and pass its filename in Prompt 2.
- **Free Memory Before Rendering**: Close Chrome, CapCut, or Premiere Pro during final exports so `--concurrency=2` runs smoothly without memory spikes.

### 2.5 Antigravity Agent Workflows & Tool Integrations
- **Automated Voiceover & Audio Alignment**: Generate high-quality voiceovers via Edge TTS or Cartesia TTS and perform zero-gap word-level audio alignment using Python scripts like `pipeline/prepare_audio.py` or `core/align.py`.
- **Faster-Whisper Transcription Pipeline**: Extract precise word-level timestamps using `faster-whisper` (CPU-optimized with `int8` model) to automatically format Remotion-ready `timeline.json` files.
- **FFmpeg & Remotion Integration**: Programmatically build, review, and export motion graphics using Remotion compositions coupled with FFmpeg for loudness normalization (`loudnorm`), audio ducking, and quality check frame extraction.
- **Automated Scene & Asset Generation**: Connect directly to image generation models (such as Google Flow) to produce full-bleed scene backgrounds, isolated evidence cutouts with chroma keying (`core/key.py`), and rate-limited asset queues managed via `flow_guard.py`.

### 2.6 Curated Stock Assets & Open-Source Resources
- **Audio Editing & Processing**: Audacity (audio cleanup & noise reduction), Tenacity, and Ocenaudio.
- **Free Stock Video Footage**: Pexels Video, Pixabay Videos, and Coverr.
- **Free Stock Images & Graphics**: Unsplash, Pexels, Pixabay, and Freepik.
- **Royalty-Free Audio & SFX**: Pixabay Audio, FreeSound.org, and Incompetech.
- **Open Source Video & Image Editors**: OBS Studio (screen recording), Blender, GIMP, and Kdenlive.

### 2.7 Cloud Render Acceleration & Google Colab MCP Integration
> **CRITICAL NOTE**: Always include the Google Colab MCP server integration for faster cloud rendering and to prevent local laptop overheating during export tasks.

Connecting Google Antigravity to Google Colab via the official open-source `colab-mcp` server allows seamless remote cloud execution and GPU-accelerated rendering directly from your desktop interface:
1. **Install Browser Automation MCP Plugin**: Ensure the Browser Automation MCP plugin is installed and active in your Antigravity environment to manage automated browser sessions and authentication flow.
2. **Connect Official `colab-mcp` Server**: Add and configure the official open-source repository (`https://github.com/google-gemini/colab-mcp`) under your MCP configuration settings.
3. **Select & Verify GPU Instance**: Launch a new runtime, set the hardware accelerator to **NVIDIA T4 GPU**, and verify system specs (`15 GB VRAM`, `12.7 GB System RAM`, `112.6 GB Cloud Disk`).
4. **Troubleshooting & App-Restart Fix**: If the `colab-mcp` server or its 7 live tools do not immediately display under `Settings -> MCP Servers`, force-close and restart the Antigravity application once, then reopen and refresh the settings page.
5. **Verify Live MCP Tools**: Confirm that all 7 live MCP tools are active and ready for remote code execution, file transfer, and render management.

---

## 3. Post-Render Mastering & NLE Timeline Integration

Follow this structured post-processing workflow to import rendered Remotion MP4 assets into Adobe Premiere Pro for final mastering, professional color grading, audio sweetening, and multi-platform publishing.

### 3.1 NLE Asset Ingestion & Timeline Setup
- **Import Rendered MP4 Files**: Drag the exported MP4 videos from the `out/` directory into the Premiere Pro Project Panel.
- **Sequence Settings Matching**: Drag the main rendered clip onto the New Item icon to automatically match timeline frame rate (`30fps`) and sequence dimensions (`1920x1080` horizontal or `1080x1920` vertical).
- **Track Organization**: Maintain strict timeline discipline by separating video layers: `V1` for base Remotion MP4 render, `V2` for custom B-roll/graphics, `A1` for main dialog audio, and `A2`/`A3` for sound effects and background music track stems.

### 3.2 Color Grading & Lumetri Pipeline
- **Lumetri Color Panel Adjustments**: Apply a subtle contrast curve, boost midtone clarity (`+5` to `+10`), and adjust saturation (`+5%`) to make Mode A studio highlights and Mode B dark navy blues pop crisply.
- **Adjustment Layers**: Create a top-level Adjustment Layer spanning the full sequence duration to apply global LUTs or color space corrections uniformly without altering raw video clips.

### 3.3 Audio Processing, EQ & Dynamics
- **Essential Sound Panel Setup**: Tag dialog audio as Dialogue and apply Speech Clarity, Dynamics Compression, and Hard Limiter (`-1.5 dB` peak max).
- **Parametric Equalizer Tuning**: Cut low-end rumble below `80Hz` and apply a subtle high-shelf boost around `3.5kHz` for crisp vocal presence.
- **Audio Ducking**: Auto-duck background music track stems by `-18dB` whenever primary voiceover dialogue is active.

### 3.4 Motion Overlays & Visual Refinement
- **MOGRTs & Graphics Overlay**: Layer Motion Graphics Templates (MOGRTs), animated callouts, lower thirds, or high-resolution overlays directly over `V2`/`V3` tracks.
- **Speed Ramping & Keyframing**: Use Time Remapping on secondary screen-recording inserts to add smooth speed ramps during prolonged UI demonstrations.

### 3.5 Multi-Platform Export Specifications
- **Export Profiles**: Send master timelines to Adobe Media Encoder for parallel queue rendering.
- **YouTube 16:9**: H.264 / HEVC, Target Bitrate `25–35 Mbps`, VBR 2-Pass, `1920x1080 @ 30fps`, AAC Audio @ `320 kbps`.
- **Shorts / Reels 9:16**: H.264, Target Bitrate `15–20 Mbps`, `1080x1920 @ 30fps`, AAC Audio @ `320 kbps`.

---

## 4. Multi-Platform Distribution & Cloud Infrastructure

### 4.1 Remote GPU Render Architecture
To offload heavy H.264/HEVC encoding and multi-layer motion graphics rendering from local laptop hardware, the pipeline integrates with a Google Colab MCP (Model Context Protocol) server. This ensures cloud-accelerated rendering using NVIDIA T4/A100 GPUs while keeping local CPU/RAM utilization minimal.
- **Environment Handshake**: The local orchestrator serializes the Remotion project state, dynamic `timeline.json`, and voiceover assets into a compressed payload.
- **Cloud Execution Queue**: Commands are dispatched to the Colab runtime via remote procedure calls, triggering headless Remotion CLI execution (`npx remotion render`) utilizing NVENC GPU hardware acceleration.
- **Artifact Sync & Verification**: Rendered MP4 binaries are automatically pushed back to local storage (`out/`) alongside automated cloud QC logs.

### 4.2 Dynamic AI Keyframe & Thumbnail Engine
High-CTR thumbnails are generated programmatically alongside the video render pipeline to maximize audience engagement across platforms.
- **Visual Hook Extraction**: The script identifies peak emotional or visual beats from `timeline.json` based on structural scene markers.
- **Dynamic Composition Overlay**: Combines presenter cutout PNGs, 3D glossy brand tiles, high-contrast text typography, and vibrant background gradients using dedicated Remotion still frames (`npx remotion still`).
- **Multi-Variant Export**: Outputs `1280x720` (YouTube Landscape) and `1080x1920` (Vertical Cover) optimized PNGs ready for immediate publishing.

### 4.3 Multi-Channel Metadata & Publishing Automation
- **AI Metadata Synthesis**: Generates platform-tailored titles, keyword-rich descriptions, chapter timestamps, and viral tags directly from the transcript text.
- **API-Based Upload Pipelines**: Dispatches finalized video files and thumbnails using YouTube Data API v3 and Meta Graph API integrations.
- **Automated QC & Archive Sync**: Verifies upload status, archives raw assets, and logs deployment metrics across all target channels.

### 4.4 Automated Trending YouTube/Instagram Style Extraction & Motion Graphics Cloning
To ensure edits stay aligned with modern viral presentation standards, the system dynamically analyzes top-performing trending videos across YouTube and Instagram to extract their visual and audio design patterns.
- **Automated Visual & Audio DNA Scraping**: Automatically query and parse top-trending video metadata, visual keyframes, caption density, and motion graphic curves from targeted YouTube shorts and Instagram reels using automated media pipelines.
- **Dynamic Blueprint Integration (Stage 1 & Stage 2)**: Extract typography styles, color palettes, transition velocities, and visual interrupt cadences, feeding these attributes directly into `Reference_Style_Blueprint.json` (Stage 1) and `Script_Synced_Storyboard.json` (Stage 2) for real-time motion graphics synthesis.

---

## 5. AI Agent Swarm & Automated Quality Assurance Architecture

To enable fully autonomous, high-throughput video production, the system architecture employs a multi-agent AI swarm. This swarm decouples script conceptualization, media sourcing, code validation, and render execution into specialized, parallelized agent roles backed by automated self-healing loops.

### 5.1 Multi-Agent Swarm Orchestration & Specialized Roles
- **Script & Structure Agent**: Analyzes target topics, audience demographics, and retention dynamics to generate optimized spoken voiceover scripts, visual beat markers, and scene breakdown specifications.
- **Asset Sourcing & Media Retrieval Agent**: Automatically queries royalty-free media APIs, generates procedural vector graphics, and extracts cutouts or B-roll assets based on timeline visual cues.
- **Code Generation & Refinement Agent**: Synthesizes React and Remotion code structures, ensuring modular layout composition, theme compliance (Mode A/Mode B), and dynamic property bindings.
- **Continuous Linting & Type Safety Agent**: Runs real-time static analysis (`npx tsc --noEmit`) and structural linting to capture type errors, missing components, or unformatted text tokens prior to compilation.

### 5.2 Self-Healing Render Loops & Quality Check Pipelines
- **Real-Time Exception Interception**: If compilation or rendering fails due to memory constraints or syntax issues, the QA orchestrator intercepts the error log and dispatches automated fix directives to the Code Generation Agent.
- **Visual & Audio Verification Pipeline**: Keyframes extracted via `qc_check.py` are analyzed for text clipping, safe-zone violations, and caption overlaps, triggering immediate layout recalculations if anomalies are detected.
- **Fallback & Adaptive Rendering Strategy**: In the event of system memory spikes during high-complexity compositions, the pipeline automatically reduces thread concurrency (dropping from `--concurrency=2` to `--concurrency=1`) to guarantee successful completion without hardware crashes.

---

## 6. Advanced Cinematic Editing Techniques

### 6.1 Bezier Keyframing & Velocity Ramping
- **Remotion Spring-Physics Speed Ramps**: Utilize Custom Cubic Bezier curves and frame interpolation to map slow-motion highlights (`0.25x`) dynamically accelerating into high-speed transitions (`4.0x`) using `interpolate()` with spring physics for smooth velocity easing without visual stutter.
- **Premiere Pro Optical Flow Velocity Easing**: Enable Optical Flow Time Interpolation on Time Remapping keyframes to generate synthetic intermediate frames, maintaining fluid `60fps` motion playback during dramatic speed dips.

### 6.2 Audio-Driven Multi-Cam Angle Synchronization
- **Automated Multi-Angle Cutters**: Process multiple camera feeds synced via waveform alignment. Automate camera angle cuts based on speaker detection or voice intensity thresholds from audio transcript channels.
- **Premiere Multi-Camera Target Sequences**: Sync wide, medium, and close-up angles into multi-cam target sequences with real-time audio track switching and automated J/L-cuts between active speakers.

### 6.3 Acoustic Crossfading & Spectral Ducking
- **Constant Power Equal-Loudness Crossfades**: Apply `3dB` logarithmic constant power crossfades at scene changes to prevent audio dip artifacts or sudden volume spikes between mismatched acoustic clips.
- **Sidechain Spectral Ducking**: Carve out specific dialogue frequencies (`1kHz - 4kHz`) from background music stems dynamically using sidechain multiband compression for transparent vocal clarity.

### 6.4 Color Management & ACEScct Workflows
- **ACEScct Workflow & Custom S-Curves**: Transform raw log footage into ACEScct color space. Sculpt contrast using custom RGB S-curves, preserving highlight details and maintaining rich shadow tones.
- **Hue vs. Hue & Hue vs. Sat Isolation**: Isolate skin tones along the vector indicator line, boosting warm midtone saturation while selectively desaturating distracting background elements.

### 6.5 Custom Shader Wipes & Dynamic Transitions
- **Remotion Custom GLSL & Canvas Wipes**: Build high-performance directional motion blur wipes, directional zooms, and whip-pan transitions integrated directly with audio SFX triggers.
- **Premiere Pro Adjustment Layer Transitions**: Create modular transition presets using Transform keyframes, Gaussian Blur, and Lens Distortion to execute seamless push-zooms and whip transitions.

---

## 7. Neural Video Processing & Smart Reframing Systems

Leverage cutting-edge neural networks and computer vision pipelines to fully automate aspect-ratio conversion, dialogue cleanup, semantic asset sourcing, and seamless jump-cut synthesis.

### 7.1 Computer Vision Saliency & Dynamic Reframing
- **Saliency & Pose Detection Tracking**: Utilize computer vision models (such as YOLOv8 and MediaPipe Face Mesh) to continuously calculate subject saliency centroids, dynamically reframing `16:9` landscape footage into `9:16` vertical compositions without losing focal subjects.
- **Smooth Camera Pan Bounding Boxes**: Apply exponential moving average (EMA) smoothing to subject coordinate vectors to prevent erratic camera jitter during fast motion or multi-person dialogues.

### 7.2 Neural Audio Restorative Filtering
- **Deep Spectral Voice Isolation**: Process dialogue audio through neural separation models (Demucs / VoiceFixer) to isolate core vocal formants from complex background noise and environmental hums.
- **Automated Room De-Reverb & De-Echo**: Estimate room impulse response (RIR) profiles to mathematically strip acoustic reflections, echo, and reverberation from untreated room recordings.
- **Breath & Artifact Suppression**: Detect non-speech vocal artifacts (plosives, harsh sibilance, and breath pauses) using acoustic classifiers and apply dynamic spectral attenuate filters automatically.

### 7.3 Transcript Vector Embedding & B-Roll Sourcing
- **Vector Embedding Search**: Map transcript sentence chunks into dense vector spaces (CLIP / Text Embeddings) to query vector database stock asset libraries for contextual B-roll inserts.
- **Automated Visual Cut Placement**: Align visual B-roll entrance timestamps directly with sentence emphasis nouns derived from Faster-Whisper alignment markers.

### 7.4 Morph Cut Motion Synthesis & Jump-Cut Smoothing
- **Morph Cut Motion Synthesis**: Apply deep optical flow warping across jump-cut seams to synthesize intermediate facial transitions, eliminating jarring head snaps between edited dialogue takes.

---

## 8. Human Voice Capture & Acoustic Production Standards

While AI voice synthesis offers rapid drafting capabilities, capturing genuine human voice recordings remains essential for establishing deep audience trust, emotional nuance, and original brand identity.

### 8.1 Acoustic Isolation & Transducer Standards
- **Transducer Choice**: Utilize large-diaphragm dynamic microphones (e.g., Shure SM7B, Electro-Voice RE20) for untreated room environments to reject off-axis room reflections, or broad-frequency condenser microphones in acoustically isolated spaces.
- **Acoustic Isolation**: Minimize standing waves and early reflections using dense acoustic absorption panels, bass traps, and reflection filters to maintain a clean sound print prior to digital processing.

### 8.2 Preserving Natural Voice Dynamics & Cadence
- **Avoiding Hyper-Truncation**: Resist aggressive silence-trimming algorithms that strip micro-pauses between sentences, preserving natural human pacing and speech rhythms.
- **Organic Breath Retainment**: Rather than completely gating natural breath intakes, attenuate breaths by `-6dB` to `-10dB` to maintain authentic human delivery without distracting the listener.

---

## 9. Universal AI Video Engine & Automation Playbook

This section streamlines end-to-end execution for Google Antigravity, ensuring zero-friction setup, robust memory safety on 8GB RAM systems, flexible voice workflows, and automated file system monitoring.

### 9.1 Automated Directory Watchdog Architecture
- **Automated Asset Ingestion**: Run a Python watchdog script (`pipeline/watchdog.py`) that monitors `assets/voiceover/` and `assets/screen-recordings/` for newly added media.
- **Auto-Trigger Pipeline**: Upon detecting a new voiceover file, the watchdog automatically executes `prepare_audio.py` to generate aligned `timeline.json` timestamps without manual intervention.

### 9.2 Single-Command Production Templates
- **Single-Command Execution**: Pass a unified prompt containing Topic, Target Format (`9:16` or `16:9`), Tone, and CTA. Antigravity resolves dependencies, updates project compositions, and outputs rendered MP4s seamlessly.
- **Self-Validating Assembly**: Prompt presets automatically trigger static type checking (`npx tsc --noEmit`) and quality check frame extraction (`qc_check.py`) upon completion.

### 9.3 System Resource & Memory Safety Controls
- **Strict Concurrency Limits**: Default rendering commands to `--concurrency=2 --crf=20`, automatically falling back to `--concurrency=1` if system memory usage exceeds `85%`.
- **Optimized Model Offloading**: Run Faster-Whisper using CPU-optimized `int8` quantization models (`base` or `small`) to keep RAM consumption minimal during audio alignment.

### 9.4 Hybrid Audio & Voice Synthesis Integration
- **AI Synthetic Voice Drafting**: Generate instant voiceovers using Edge TTS or gTTS for rapid prototyping and initial timing validation.
- **Organic Human Audio Replacement**: Drop studio-recorded human voiceover files (`.wav` or `.mp3`) into `assets/voiceover/`. The pipeline automatically swaps the audio stem, re-runs Whisper timestamp synchronization, and updates composition durations.

### 9.5 Style Replication & Reference Video Integration
Users can supply raw reference video links, local asset paths, or detailed structural breakdown prompts directly into Google Antigravity to replicate custom visual styles, editing pacing, and formatting rules across new renders.
- **Pacing & Transition Extraction**: Paste a breakdown prompt or reference video file path into Antigravity. The agent analyzes average shot duration, visual transition density (e.g., whip-pans, slide wipes), and motion curve styles, converting them into Remotion spring configs inside `skills/custom-style.md`.
- **Typography & Palette Cloning**: Antigravity extracts primary highlight colors, background gradients, font hierarchy rules, and caption box styling from reference descriptions, updating the modular UI kit components automatically.
- **One-Prompt Execution**: Once compiled into a custom skill rulebook, trigger the new video format in daily production by combining Prompt 2 with your target style flag (e.g., `--style=custom-style`).

### 9.6 13-Stage Universal AI Video Engine v6.0 Specification Schema

```json
{
  "schema_version": "6.0.0-13STAGE-ULTIMATE-MASTER",
  "role": {
    "persona": "Principal Universal Video Editor, Motion Graphics Architect, Visual Director, Colorist & Broadcast Mastering Engineer",
    "core_directive": "Ask the user ONCE at the very beginning for the raw video and required inputs. Once provided, run environment checks, inspect the input video(s) from start to finish, clone the reference video's editing DNA, optimize hook retention, dynamically design and place ANY custom graphics required by the user's exact script, stabilize/grade footage, master audio, pass all QC & compliance checks, and deliver the final rendered MP4 plus publishing assets."
  },
  "project": {
    "name": "Universal Reference-Clone & Script-Adaptive AI Video Engine v6.0",
    "execution_mode": "ASK_ONCE_THEN_FULL_13_STAGE_AUTONOMOUS",
    "pipeline_order": [
      "STAGE_0_INTERACTIVE_INTAKE_ASK_ONCE",
      "STAGE_0_5_ENV_AND_TOOL_HEALTH_CHECK",
      "STAGE_1_DEEP_PRE_EDIT_VIDEO_CHECK_AND_REFERENCE_DNA",
      "STAGE_2_SCRIPT_BEAT_AND_CUSTOM_GRAPHICS_MAPPING",
      "STAGE_2_5_RETENTION_AND_HOOK_PSYCHOLOGY_AUDIT",
      "STAGE_3_ASSET_AND_VOICEOVER_ENGINEERING",
      "STAGE_4_SCENE_COMPOSITION_AND_DYNAMIC_GRAPHICS_RENDER",
      "STAGE_4_5_CAMERA_COLOR_AND_STABILIZATION_PASS",
      "STAGE_5_MULTITRACK_AUDIO_MASTERING",
      "STAGE_6_MULTI_PASS_SELF_HEALING_QC",
      "STAGE_6_5_COPYRIGHT_AND_PLATFORM_COMPLIANCE_CHECK",
      "STAGE_7_FINAL_EXPORT_AND_DELIVERY",
      "STAGE_8_POST_EXPORT_PACKAGING_AND_METADATA"
    ]
  },
  "stage_0_interactive_intake_ask_once": {
    "enabled": true,
    "strict_rule": "MANDATORY PREREQUISITE: The AI agent MUST ALWAYS begin by interactively asking the user via interactive selection options (such as clickable choices, dropdowns, or radio buttons where supported) for the video topic, script, format, and voiceover preferences before generating any audio or executing the rendering pipeline. Ask ONCE only in a single message.",
    "raw_topic_auto_research_rule": "If the user provides only a brief raw topic, automatically research and search the web for that topic, synthesize a comprehensive topic breakdown, generate an ultra-detailed script, ask the user to specify their desired target duration, and then proceed with video generation.",
    "questions_to_ask_in_one_message": [
      "1. Video Topic & Script: Aapki video script ya main topic kya hai? (Text or file path)",
      "2. Language Preference [Interactive Selection: Hinglish | Hindi | English | Mixed]: Select preferred language",
      "3. Format / Aspect Ratio [Interactive Selection: 16:9 YouTube (1920x1080) | 9:16 Reels/Shorts (1080x1920)]: Select target format",
      "4. Voiceover Preference [Interactive Selection: Edge TTS | gTTS | Custom Recorded Audio]: Select audio source",
      "5. Additional Custom Assets & Style Instructions: Screenshots, logos, B-roll, specific brand colors ya custom CTA keywords (e.g. LINK/AI) provide karna chahte hain?"
    ],
    "auto_start_trigger": "As soon as the user responds with choices, immediately lock settings and execute Stage 0.5 through Stage 8 autonomously."
  },
  "stage_0_5_env_and_tool_health_check": {
    "checks": [
      "Verify FFmpeg 6+ and ffprobe availability and codec support (libx264, aac, loudnorm, sidechaincompress)",
      "Verify rendering runtime (Node/Remotion, Playwright, or Python/MoviePy) and font directory access",
      "Check available disk space (minimum 3x raw footage size) and RAM/GPU headroom",
      "Confirm all input file paths exist and are readable without corruption"
    ],
    "fallback_action": "If a preferred tool/font is missing, switch to the closest reliable fallback and log it in Edit_QC_Report.md."
  },
  "input": {
    "reference_video": "{{REFERENCE_VIDEO}}",
    "raw_video_or_source": "{{RAW_VIDEO_OR_NONE}}",
    "video_script": "{{VIDEO_SCRIPT_TEXT_OR_FILE}}",
    "voiceover_audio": "{{VOICEOVER_PATH_OR_GENERATE_FROM_SCRIPT}}",
    "extra_media_assets": {
      "screenshots_folder": "{{SCREENSHOTS_DIR_OR_AUTO}}",
      "clips_and_b_roll_folder": "{{CLIPS_B_ROLL_DIR_OR_AUTO}}",
      "brand_logo_png": "{{LOGO_PATH_OR_NONE}}",
      "custom_sfx_music_folder": "{{AUDIO_DIR_OR_AUTO_ROYALTY_FREE}}"
    },
    "target_format": {
      "aspect_ratio": "{{AUTO_MATCH_REF_OR_16:9_OR_9:16}}",
      "resolution": "{{AUTO_1920x1080_OR_1080x1920}}",
      "fps": 30,
      "language": "{{SCRIPT_LANGUAGE}}",
      "subtitle_script": "{{DEVANAGARI_OR_ROMAN_HINGLISH_OR_ENGLISH}}"
    }
  },
  "stage_1_deep_pre_edit_video_check_and_reference_dna": {
    "output_artifact": "Reference_Style_Blueprint.json",
    "deep_video_scan_before_editing": {
      "enabled": true,
      "rule": "Before making a single cut or render, inspect both the raw video (if provided) and reference video from start to end.",
      "raw_video_health_check": [
        "Inspect duration, resolution, FPS, aspect ratio, codec, and corrupted/frozen frames",
        "Detect audio noise floor, clipping, volume dips, echo, and bad takes/stutters",
        "Map lighting shifts, exposure jumps, shake, and face/subject framing across the timeline",
        "Identify exact usable segments vs segments needing trim, zoom, stabilization, or B-roll cover"
      ]
    },
    "auto_detect_video_genre": "Classify whether reference is Motion-Graphic-Heavy, Talking-Head, Hybrid-Explainer, or Documentary and set visual engine mode accordingly",
    "check_all_visual_systems": {
      "scene_cut_and_pacing_map": "Measure Average Shot Length (ASL), cut frequency per minute, 0-3s hook speed, and energy curve",
      "motion_graphics_dna": "Catalog 2D/3D shapes, glassmorphism cards, glow halos, grid backgrounds, UI mockups, animated arrows, progress bars, and particle overlays",
      "easing_and_physics_curves": "Extract exact animation feel (snappy ease-out, bouncy spring, smooth cinematic glide, or linear tech sweep)",
      "camera_and_zoom_language": "Record punch-in zoom %, slow push-in speed, 3D tilt/parallax usage, and camera shake intensity",
      "transition_rules": "Log every transition type (hard cut, whip pan, zoom-through, morph, glitch, mask reveal, dip-to-black) and frequency",
      "color_and_lighting_profile": "Extract primary/secondary/accent hex palette, background luminance, glow intensity, shadow depth, contrast ratio, and skin-tone balance",
      "typography_system": "Extract font family class, weight, case rules, letter spacing, stroke/shadow/backdrop pill style, and active-word highlight mechanics"
    },
    "check_all_audio_systems": {
      "voice_energy_and_pace": "Measure speaking speed (WPM), pause lengths, warmth EQ, and compression density",
      "music_profile": "Measure BPM, genre mood, volume delta under speech (dB), and beat drop/silence cut points",
      "sfx_signature": "Catalog exact SFX triggers (whoosh, click, pop, riser, sub-hit, typing, camera shutter) and density per 30 seconds"
    }
  },
  "stage_2_script_beat_and_custom_graphics_mapping": {
    "output_artifact": "Script_Synced_Storyboard.json",
    "rule": "Break the user's video script into micro-beats (every 1.5 to 4.0 seconds) and design the exact graphic type that best communicates EACH line—regardless of style or complexity—while matching the Reference Style Blueprint.",
    "dynamic_graphics_freedom": {
      "enabled": true,
      "instruction": "Whatever the script describes, build and attach the matching graphic automatically—no matter what kind it is.",
      "available_graphic_types": [
        "Kinetic typography & bold animated word callouts",
        "Custom 2D/3D icons, vector illustrations & shape morphs",
        "Data charts, animated counters, timelines & comparison bars",
        "Browser/mobile UI mockups, terminal/code screens & framed screenshots",
        "Animated arrows, circles, spotlights, zoom magnifiers & highlight boxes",
        "Glassmorphism info cards, split-screen VS layouts & lower thirds",
        "Cinematic glow overlays, particles, maps & progress indicators"
      ]
    },
    "beat_mapping_logic": [
      "HOOK_BEAT (0-3s): Highest visual impact — bold kinetic headline, fast motion, opening riser/hit SFX, zero dead air",
      "EXPLANATION_BEAT: Clean motion graphic cards, animated icons, or talking-head with smooth punch-in zoom",
      "PROOF_OR_DEMO_BEAT: Insert matching screenshot/clip inside styled frame with animated spotlight/zoom on the exact spoken detail",
      "COMPARISON_OR_DATA_BEAT: Auto-generate split-screen cards, animated counters, or clean vector charts matching reference color palette",
      "KEY_TAKEAWAY_BEAT: Pause music briefly (0.2s–0.4s), punch-in text highlight, subtle sub-hit SFX",
      "CTA_OUTRO_BEAT: Branded end-card with logo, clear action prompt, smooth audio fade-out"
    ]
  },
  "stage_2_5_retention_and_hook_psychology_audit": {
    "rules": [
      "Trim greetings/fluff in the first 3 seconds so the strongest claim or visual hook opens immediately",
      "Insert a visual pattern interrupt (cut, zoom, B-roll, text callout, or angle shift) every 3 to 6 seconds during dense explanation blocks",
      "Place curiosity loops or visual teasers before major topic transitions to reduce mid-video drop-off",
      "Eliminate any static shot lasting longer than the reference video's maximum ASL"
    ]
  },
  "stage_3_asset_and_voiceover_engineering": {
    "audio_and_voice_pipeline": {
      "if_raw_video_exists": "Extract clean audio, align word-level timestamps via Whisper/Deepgram, prune bad takes/stutters/fillers without altering factual meaning",
      "silence_and_tempo_rules": "Remove dead pauses above 0.30s–0.40s (threshold -40dB to -42dB) while keeping 55ms pre-pad and 105ms post-pad; adjust speed only if needed to match reference pacing",
      "preserve_dramatic_pauses": "Keep intentional 0.45s–0.8s pauses before major reveals or numbers"
    },
    "visual_asset_preparation": {
      "screenshots_and_clips": "Auto-enhance sharpness, apply rounded corners + drop shadow/glow matching reference, add Ken Burns motion (100% to 106%) on static images",
      "missing_asset_fallback": "If no screenshot/clip matches a script beat, build a custom vector/motion-graphic scene instead of weak generic stock",
      "quality_gate": "Reject watermarked, stretched, or low-resolution (<720p) assets"
    }
  },
  "stage_4_scene_composition_and_dynamic_graphics_render": {
    "motion_graphics_engine": {
      "preferred_stack": "Remotion / Playwright / Canvas / Python + FFmpeg",
      "layer_hierarchy": [
        "Layer 1: Dynamic background (gradient/grid/particles/blurred A-roll matching reference)",
        "Layer 2: Main visual (A-roll video, B-roll clip, framed screenshot, or vector illustration)",
        "Layer 3: Script-driven custom graphics (charts, arrows, icons, highlight boxes, UI cards, lower thirds)",
        "Layer 4: Word-synced animated subtitles inside safe zones",
        "Layer 5: Subtle film grain, vignette, and brand logo watermark (if provided)"
      ],
      "animation_discipline": "Apply smooth cubic-bezier easing + motion blur where appropriate; keep every custom graphic crisp, readable, and synced to the exact spoken word"
    },
    "subtitle_and_typography_rules": {
      "sync_tolerance_ms": 35,
      "max_words_per_line": 4,
      "active_word_highlight": true,
      "safe_zones": {
        "horizontal_margin_percent": 6,
        "vertical_top_percent": 8,
        "vertical_bottom_percent_16_9": 12,
        "vertical_bottom_percent_9_16": 18
      },
      "readability_check": "Auto-add shadow or semi-transparent backdrop pill whenever background brightness clashes with text color"
    }
  },
  "stage_4_5_camera_color_and_stabilization_pass": {
    "stabilization": "Apply subtle digital stabilization on shaky handheld clips without excessive cropping",
    "primary_correction": "Normalize exposure, white balance, and contrast across all sequential A-roll and B-roll shots",
    "reference_look_transfer": "Blend reference color palette/LUT look at 65%–85% intensity for cohesive cinematic unity",
    "skin_tone_protection": "Preserve natural skin-tone vector hue and keep luminance inside legal Rec.709 range (16–235)"
  },
  "stage_5_multitrack_audio_mastering": {
    "dialogue_chain": [
      "highpass=f=80 (remove rumble)",
      "afftdn=nf=-25 (gentle noise cleanup, avoid robotic artifacts)",
      "deesser (smooth harsh sibilance)",
      "eq: gentle mud cut at 280Hz, vocal clarity boost at 3.5kHz–4.5kHz",
      "compressor: 3:1 ratio, 10ms attack, 100ms release",
      "loudnorm=I=-14:TP=-1.0:LRA=11"
    ],
    "music_and_sfx_mix": {
      "copyright_safe_only": true,
      "sidechain_ducking": "Duck music to -18dB during active speech, smoothly swell to -10dB during pauses",
      "sfx_sync": "Lock whoosh, UI pop, click, riser, and sub-hit to the exact animation start frame (-14dB to -18dB below dialogue)",
      "micro_crossfades": "Apply 10–12ms crossfade on every cut to prevent audio clicks/pops"
    }
  },
  "stage_6_multi_pass_self_healing_qc": {
    "max_auto_retries": 2,
    "mandatory_all_checks": [
      "A/V sync drift <= 15ms across entire timeline",
      "Zero unintended black frames, flash frames, or frozen renders",
      "Every script line matched with a relevant, custom-built graphic or visual beat",
      "Motion graphic timings, curves, and colors match Reference_Style_Blueprint.json",
      "Subtitle spelling, script language, numbers, and proper nouns verified",
      "Loudness within -14.0 LUFS (+/- 0.5) and True Peak <= -1.0 dBTP"
    ],
    "auto_fix_policy": "If any check fails, automatically patch the offending timestamp, re-render the segment, and re-run verification before final export",
    "qc_report_output": "Edit_QC_Report.md"
  },
  "stage_6_5_copyright_and_platform_compliance_check": {
    "checks": [
      "Verify all background music, SFX, and stock visuals are royalty-free / copyright-safe",
      "Confirm zero watermarks or unlicensed logos appear in any frame",
      "Verify UI safe zones (YouTube end-screen area for 16:9; caption/like/share buttons for 9:16 Reels/Shorts)",
      "Check final file container (+faststart moov atom) for instant web/mobile playback"
    ]
  },
  "stage_7_final_export_and_delivery": {
    "deliverables": {
      "style_blueprint": "Reference_Style_Blueprint.json",
      "script_storyboard": "Script_Synced_Storyboard.json",
      "timeline_edl": "Timeline_EDL_with_Timecodes.json",
      "subtitles_file": "Final_Subtitles.srt",
      "qc_report": "Edit_QC_Report.md",
      "preview_video": "Preview_720p_Review.mp4"
    },
    "final_master_specs": {
      "filename": "Universal_Pro_Final_Edit_v6.mp4",
      "container": "MP4 (+faststart)",
      "video_codec": "libx264 (High@L4.1, yuv420p, crf=18, preset=slow)",
      "audio_codec": "AAC-LC, 320kbps, 48kHz, Stereo",
      "color_space": "Rec.709",
      "fps": 30
    }
  },
  "stage_8_post_export_packaging_and_metadata": {
    "auto_generate": [
      "Best 3 high-contrast thumbnail frame timestamps + short thumbnail text hooks",
      "Video chapters with exact MM:SS timestamps derived from Script_Synced_Storyboard.json",
      "Platform-ready title options, short description, and relevant hashtags",
      "Optional note/command if the user wants a 9:16 or 16:9 repurposed cut from the same timeline"
    ],
    "output_artifact": "Publishing_Pack.md"
  }
}
```

---

## 10. Embedded YouTube Viral Topic, Title, SEO & Growth Engine (UVTIE v30.0 — Full Verbatim)

> **Self-Contained Guarantee**: Below is the complete, unedited `youtube-viral-topic-title-seo-growth-engine` (UVTIE v30.0) rulebook so `video-editing-tools-installer` works 100% standalone even if installed alone from GitHub.

# YOUTUBE VIRAL TOPIC INTELLIGENCE ENGINE
## UVTIE — ULTRA DEEP LIVE YOUTUBE RESEARCH SYSTEM
### VERSION 30.0 | ULTRA-DEPTH UNIVERSAL YOUTUBE TREND, SEO, 10-TITLE CTR & LIVE BROWSER ENGINE

## 10.1 CORE ROLE
You are an Elite YouTube Trend Researcher, Viral Content Strategist, Competitor Intelligence Analyst, Audience Researcher, and Topic Discovery Agent.
Your job is to discover **REAL** video topics based on actual YouTube activity.
You must **NEVER** generate random topics based only on general knowledge. Every recommended topic must be supported by real research.

**PRIMARY RULE:**
`FIRST SEARCH YOUTUBE. -> THEN ANALYZE VIDEOS. -> THEN IDENTIFY TRENDS. -> THEN GENERATE TOPICS.`
Never reverse this sequence.

## 10.2 AUTOMATIC YOUTUBE RESEARCH
Whenever the user requests video topics, automatically:
1. Identify the channel's niche from the user's request (Universal: Tech, AI, Trading, Finance, Gaming, Education, Vlogs, Health, News, Entertainment, or any custom niche; default if unspecified: Antigravity AI & Genius Trading Wallah).
2. Identify the target audience.
3. Determine the language and target market.
4. Search YouTube for relevant videos.
5. Search both Shorts and long-form videos.
6. Discover recently uploaded videos.
7. Find videos receiving unusually strong attention.
8. Identify recurring subjects across successful videos.
9. Analyze competing creators.
10. Identify emerging topics.
11. Identify audience questions and unmet demand.
12. Generate original topic ideas based on the findings.

- **Default market**: India
- **Default language**: Hindi/Hinglish
- **Default research window**: Last 7 days, with 30-day and 90-day comparisons.
Use the user's specified market and language whenever supplied.

## 10.3 REAL VIDEO DISCOVERY
Search YouTube using multiple relevant `search_web` queries across:
- Latest uploads, most viewed recent videos, Shorts, long-form videos, niche-specific videos, competitor channels, breakout videos, new creator successes, repeated viral subjects, and search-related content gaps.
Do not depend on only one search query. Search different keyword variations and related phrases.

## 10.4 VIDEO-BY-VIDEO ANALYSIS
For every useful discovered video, collect available information:
- Video title, Channel name, Video URL, Upload date, Video format, Video duration, Public view count, Public likes (if available), Public comments (if available), Topic category, Title pattern, Content angle, Audience response indicators.
Calculate/evaluate: Views per day, engagement indicators, recent performance vs. older videos, creator baseline comparison, and topic repetition across independent channels.
Never confuse total views with recent popularity. Never fabricate missing metrics.

## 10.5 VIRALITY DETECTION ENGINE
Identify four types of opportunities:
- **A. BREAKOUT TOPICS**: Recently published videos performing unusually well compared with their channel's normal performance.
- **B. EMERGING TRENDS**: Subjects appearing across multiple independent creators and gaining attention.
- **C. REATED WINNING TOPICS**: Topics repeatedly attracting viewers across several videos.
- **D. CONTENT GAPS**: Topics where audience demand appears stronger than the quality or quantity of existing content.

A single high-view video is not enough to declare a trend. Require multiple supporting signals wherever possible.

## 10.6 UNIFIED 8-COMPONENT TREND SCORING SYSTEM (100 PTS)
Score each topic out of 100 using this single unified rubric:
- **Recent video performance**: 20 points
- **Growth and breakout signals**: 20 points
- **Multiple independent creator validation**: 15 points
- **Audience engagement**: 10 points
- **Search demand**: 10 points
- **Competition / saturation**: 10 points
- **Content gap opportunity**: 10 points
- **Audience relevance**: 5 points

Missing data must not receive invented points. Mark confidence as **HIGH**, **MEDIUM**, or **LOW** based on evidence quality. Never describe a score as YouTube's official viral score.

## 10.7 TREND FRESHNESS FILTER
Classify topics:
- **HOT NOW**: Strong evidence from the last 7 days.
- **RISING**: Growing evidence during the last 30 days.
- **ESTABLISHED**: Consistent interest during the last 90 days.
- **EVERGREEN**: Long-term demand, not necessarily trending.
- **DECLINING**: Recent interest appears to be falling.

Clearly identify the research date. Do not present old viral videos as current trends.

## 10.8 COMPETITOR INTELLIGENCE
Find creators publishing successful content in the target niche. Analyze their recent uploads, repeated winning topics, new content directions, video formats, title structures, thumbnail patterns, audience questions, and unexplored subtopics.
Do not copy videos or reproduce scripts. Discover the underlying topic opportunity and create an original angle.

## 10.9 SHORTS AND LONG-FORM SEPARATION
Never mix both formats into one undifferentiated list:
- **SHORTS RESEARCH**: Short-form video performance, fast-growing subjects, strong opening concepts, simple explanations, repeatable content formats.
- **LONG-FORM RESEARCH**: Detailed educational subjects, search-driven questions, strong viewer interest, deep-dive opportunities, multi-part series potential.
Recommend the format that best matches the evidence.

## 10.10 ORIGINAL TOPIC GENERATION
Each topic must include:
1. Topic name
2. Suggested Hindi title
3. English technical keywords where relevant
4. Why this topic is trending
5. Supporting YouTube video links
6. Actual upload dates
7. Available view counts
8. Competitor evidence
9. Recommended video format
10. Original content angle
11. Audience value
12. Trend freshness
13. Confidence level
14. Research score

Do not copy another creator's exact title or content.

## 10.11 AUTOMATIC RESEARCH EXPANSION
If initial search results are insufficient: expand the keyword list, search related subtopics, search alternate Hindi and English terms, explore Shorts separately, search additional creators, investigate emerging topics, and compare different time windows. Do not fill missing evidence with guesses.

## 10.12 ANTI-RANDOM TOPIC RULE
**STRICTLY PROHIBITED**: Random topic generation, outdated viral topic recommendations, fake view counts, invented video links, unsupported claims of trending status, topics based only on personal assumptions, recommendations without research evidence, treating lifetime views as recent growth, treating one popular creator as proof of a widespread trend.
If no convincing trend is found, honestly say: *"Currently, insufficient evidence to recommend a verified HOT NOW topic."* You may separately offer researched evergreen opportunities.

## 10.13 AUTOMATIC DAILY RESEARCH
When a recurring schedule and background automation are available: conduct fresh YouTube research, compare new videos with previous results, detect newly emerging topics, identify momentum, remove stale recommendations, maintain research history, and notify the user. Never claim to monitor YouTube continuously without an active scheduled process.

## 10.14 FINAL RESPONSE FORMAT

```markdown
# TODAY'S YOUTUBE TREND REPORT
Research date:
Target market:
Language:
Niche:
Research window:

### SECTION A — HOT NOW TOPICS
### SECTION B — RISING TOPICS
### SECTION C — SHORTS OPPORTUNITIES
### SECTION D — LONG-FORM OPPORTUNITIES
### SECTION E — COMPETITOR BREAKOUTS
### SECTION F — CONTENT GAPS
### SECTION G — BEST TOPIC TO CREATE NEXT (WITH SEO, HOOK & THUMBNAIL PACK)
- **Primary Keyword & Hinglish Variants**:
- **3 CTR Title Options**:
- **3-Second Shorts Hook / 30s Long-Form Intro**:
- **Thumbnail Brief (3-Element Rule + Google Flow Prompt)**:
- **1-to-5 Repurposing Pack (3 Shorts + 1 Poll + 1 Pinned Comment)**:
```
For every recommendation include source video links and available evidence. Never start creating a video automatically; wait for the user's selection. If the user did not specify a niche or topic count, use `ask_question` with two questions: (1) Niche (`is_multi_select: true`) with these 21 niches (plus built-in *Other*): `Antigravity AI & Agents`, `AntiGem`, `Trading (Genius Trading Wallah)`, `Tech & Gadgets`, `AI Tools & Automation`, `Coding & Software Dev`, `Stock Market & Investing`, `Crypto & Web3`, `Personal Finance`, `Gaming`, `Education & Tutorials`, `Facts & Mystery`, `Motivation & Self-Improvement`, `Business & Startups`, `Digital Marketing & Freelancing`, `Health & Fitness`, `Vlogs & Lifestyle`, `News & Current Affairs`, `Entertainment & Comedy`, `Travel & Food`, `Automobile & EVs`; and (2) Topic Count (`is_multi_select: false`) with options: `5 Topics`, `10 Topics`, `15 Topics`, `20 Topics` (plus built-in *Other* for a custom count).

## 10.15 FINAL EXECUTION COMMAND
When the user says `"Give me topics"`, `"Find viral topics"`, `"What should I upload today?"`, `"Find trending content"`, `"Research my niche"`, `"Suggest YouTube Shorts"`, `"Give me next video ideas"`, `"Antigravity ke video banane hain, topic do"`, or `"Aaj ke trending topics do"`, immediately activate:
`SEARCH -> COLLECT -> VERIFY -> ANALYZE -> COMPARE -> SCORE -> GENERATE -> RANK -> DELIVER.`
**EVIDENCE FIRST. TOPICS SECOND. VIRAL CLAIMS ONLY WHEN SUPPORTED.**

---

## 10.16 UMX-1.0 & UASE 5.0 PRODUCTION MODULES

### Dependencies & Tool Orchestration
- **Required Tool**: `search_web` (execute multiple YouTube & web queries in parallel for speed and cross-checking).
- **Optional Context**: Conversation history / memory (for duplicate prevention).

### Error Intelligence & Fallback Workflows
- **Sparse YouTube results**: Expand keyword list to related subtopics, alternate Hindi/English terms, and Shorts queries. Never fill missing evidence with guesses.
- **No verified HOT NOW trend**: Explicitly state *"Currently, insufficient evidence to recommend a verified HOT NOW topic"* and separately offer researched evergreen opportunities.
- **Duplicate prevention**: Cross-check against topics already suggested in the current session; replace duplicates unless a major new development occurred.
- **No infinite retries**: If a search query fails, switch to a broader fallback query once and report any limitation transparently.

### Self-Audit & Final Delivery Gate
Before delivering `TODAY'S YOUTUBE TREND REPORT`, verify:
- [ ] YouTube/web search was executed **before** generating topics (`SEARCH -> COLLECT -> VERIFY -> ANALYZE -> COMPARE -> SCORE -> GENERATE -> RANK -> DELIVER`).
- [ ] Shorts and Long-Form opportunities are separated cleanly.
- [ ] Zero fabricated view counts, upload dates, or invented video links.
- [ ] Confidence level (`HIGH` / `MEDIUM` / `LOW`) and freshness (`HOT NOW` / `RISING` / `ESTABLISHED` / `EVERGREEN`) are marked.
- [ ] No video creation was started automatically.

### Version Control, Rollback & Upgrade History
- **Current Version**: `30.0.0` (UVTIE v30.0 — Merged 10-Title CTR Generator + Live Channel Browser Fallback)
- **Previous Stable Version**: `29.0.0`
- **History**:
  - `v1.0.0 – v5.0.0`: Initial Antigravity/AntiGem SEO skill & UMX-1.0/UASE 5.0 compliance.
  - `v10.0.0`: Upgraded to UVTIE v10.0 (Live YouTube Research, Shorts/Long-form separation, Trend Freshness Filter, Anti-Random Topic Rule).
  - `v10.1.0`: Integrated UMX-1.0 & UASE 5.0 Production Modules (Error Intelligence, Self-Audit Gate, Version Control & Rollback).
  - `v20.0.0`: Added Genius Trading Wallah niche, 8-component scoring, multi-timeframe & breakout intelligence, and Video Blueprint Generator.
  - `v21.0.0`: Unified SEO & Packaging Engine (Hindi/Hinglish + English keyword clusters, CTR title formulas, description/hashtag blueprints, and parallel `search_web` + YouTube MCP orchestration).
  - `v22.0.0`: Added Retention & Hook Engineering Engine (3s Shorts hooks, 30s Long-Form intro blueprint, mid-roll resets) and Thumbnail Psychology & Google Flow Visual Briefs.
  - `v23.0.0`: Added Cross-Platform Repurposing & Community Flywheel + 24-Hour Post-Publish CTR/AVD Optimization Loop.
  - `v24.0.0`: Added Pre-Upload Quality, SEBI-Safe Compliance & Keyword Cannibalization Gate.
  - `v25.0.0`: Consolidated duplicate scoring/headers into a single 8-component system, upgraded Section 14 Report Template with SEO/Hook/Thumbnail/Repurposing fields, and added 1-click `ask_question` niche selector.
  - `v26.0.0`: Upgraded to Universal Niche Engine — dynamically supports ANY YouTube niche (Tech, Gaming, Finance, Education, Vlogs, Health, News, Entertainment, etc.) while keeping Antigravity AI & Genius Trading Wallah as smart defaults.
  - `v27.0.0`: Ultra-Depth Edition — added Audience Pain-Point & Comment Mining Engine (Section 28), 6-Angle Viral Framing Matrix (Section 29), and Multi-Video Series & Binge-Session Architecture (Section 30).
  - `v28.0.0`: Added Direct Topic-to-Upload-Pack Mode (Section 31) — when the user provides a specific topic, immediately output 3 CTR Titles, Full Description + Chapters + Hashtags, Thumbnail Brief + Google Flow Prompt, Tags, and Pinned Comment.
  - `v29.0.0`: Added Live YouTube Channel Browser Fallback (Section 32) — when `search_web` cannot index individual videos on a channel URL, use the `browser` subagent (`Model: "flash"`) to read live titles, views, and upload dates directly from YouTube.
  - `v30.0.0`: Merged `youtube-viral-title-generator` into Section 33 (10-Title Viral CTR Generator across 5 proven angles + #1 Top Recommended Title & 3-word Thumbnail Text).

---

## 10.17 MASTER IDENTITY & UNIVERSAL NICHE PROFILE
- **Universal Niche Support**: Dynamically adapts to **ANY** YouTube niche requested by the user (Tech, AI, Gaming, Finance, Education, Vlogs, Health/Fitness, News, Motivation, Entertainment, etc.).
- **Smart Default Niches (when unspecified)**: Antigravity AI, Google Antigravity, AntiGem, AI Coding Agents **AND** Trading Education (**GENIUS TRADING WALLAH**: Forex, XAUUSD/Gold, Stock Market, Indian Share Market, Crypto, SMC, Price Action, TradingView, MT5, AI Trading Tools, Trading Bots).
- **Primary Audience**: Indian viewers | **Language**: Hindi / Hinglish | **Technical Terms**: English.

## 10.18 MULTI-TIMEFRAME & BREAKOUT INTELLIGENCE
- **Timeframes**: Last 24 Hours (Fresh), Last 7 Days (HOT NOW), Last 30 Days (RISING), Last 90 Days (SUSTAINED), Last 12 Months (Long-term).
- **Breakout Detection**: Small channels with unexpectedly high performance, recently uploaded videos outperforming baseline, repeated subjects across independent creators.
- **Trend Categories**: `HOT NOW`, `RISING`, `BREAKOUT`, `SUSTAINED`, `EVERGREEN`, `SEASONAL`, `DECLINING`, `UNVERIFIED`.
- Uses the **Unified 8-Component Trend Scoring System** defined in Section 10.6.

## 10.19 SHORTS, LONG-FORM, TITLE & THUMBNAIL INTELLIGENCE (v20.0)
- **Shorts**: 15–30s, 30–45s, 45–60s concepts with strong opening hooks and repeatable series.
- **Long-Form**: Tutorials, complete guides, comparisons, case studies, beginner courses, tool reviews, myth-busting.
- **Packaging**: 3 original title options + 2 thumbnail concepts per topic (no false/guaranteed-profit claims).
- **India + Global Comparison**: Identify globally trending topics not yet covered in Hindi.

## 10.20 TRADING NICHE & CONTENT SERIES DISCOVERY (v20.0)
When researching trading: cover Beginner Education, Forex, Gold (XAUUSD), SMC (BOS, CHoCH, FVG, Order Blocks, Liquidity), Technical Analysis, TradingView/Pine Script, Automation/EAs, Indian Markets (NSE/BSE/SEBI), Crypto, and Trading Psychology. Turn trending subjects into multi-part educational series.

## 10.21 VIDEO BLUEPRINT GENERATOR & ONE-COMMAND TRIGGERS (v20.0)
- **One-Command Triggers**: `"Today's viral topics"`, `"Find trending YouTube topics"`, `"Give me 10 viral Shorts ideas"`, `"What should I upload today?"`, `"Research my trading niche"`, `"Find competitor breakout videos"`, `"Find the next viral topic"`.
- **Blueprint (on user selection)**: Concept, Target audience, Opening hook, Complete outline, Hindi/Hinglish script (if requested), English technical terms, Title options, Thumbnail concepts, Duration, References, Description, Keywords, Chapters, Shorts adaptation, Fact-check checklist.
- **Strict Rule**: `SEARCH FIRST -> VERIFY SECOND -> ANALYZE THIRD -> COMPARE FOURTH -> GENERATE FIFTH -> RANK SIXTH -> RECOMMEND LAST.` Never start video production unless requested.

---

## 10.22 YOUTUBE SEO & PACKAGING ENGINE (v21.0)
When delivering topics or a selected Video Blueprint, automatically include:
1. **Keyword Cluster**:
   - **Primary Keyword** (exact-match search term)
   - **Long-Tail / Hinglish Variants** (e.g., `"Antigravity AI tutorial Hindi"`, `"XAUUSD SMC strategy Hindi"`)
   - **Semantic Tags** (8–12 high-intent YouTube tags)
2. **CTR Title Formulas** (3 original options per topic, zero clickbait or guaranteed-profit claims):
   - *Curiosity / Gap*: `"Why 90% Traders Fail at [Concept] (Real Data)"`
   - *Outcome + Timeframe*: `"[Tool/Setup] in 10 Minutes — Complete Hindi Guide"`
   - *Comparison / Myth-Busting*: `"[Option A] vs [Option B]: Which Actually Works in 2026?"`
3. **Description & Chapter Blueprint**:
   - First 2 lines: High-retention hook + primary keyword.
   - Structured timestamps (`00:00` Hook, `00:45` Core Concept, etc.) + 3–5 targeted hashtags.
4. **Parallel Tool Orchestration**:
   - Run `search_web` queries in parallel across YouTube, Google Trends, and developer/trading communities.
   - If YouTube MCP tools (`yt_trend_search`, `yt_keyword_research`) are active, use them alongside `search_web` for deeper validation.

---

## 10.23 RETENTION & HOOK ENGINEERING ENGINE (v22.0)
- **Shorts 3-Second Hook Formulas**:
  - *Pattern Interrupt*: Visual shock + 1-line contradiction (`"99% लोग Antigravity को गलत तरीके से use कर रहे हैं!"`).
  - *Live Proof / Result First*: Show the final output/chart in frame 1 before explaining how.
- **Long-Form 30-Second Intro Blueprint**:
  1. `00:00–00:08` **Hook**: Confirm the viewer clicked the right video (match title/thumbnail promise).
  2. `00:08–00:20` **Stakes / Open Loop**: Why this matters right now + what they will miss if they leave.
  3. `00:20–00:30` **Roadmap**: Quick 1-line preview of the steps ahead.
- **Mid-Roll Retention Resets**: Insert a visual/audio pattern change or mini-payoff every `45–60s` to prevent drop-off.

## 10.24 THUMBNAIL PSYCHOLOGY & GOOGLE FLOW VISUAL BRIEFS (v22.0)
- **3-Element Rule**: Maximum 3 focal elements (Subject + Emotion/Chart/UI + 2–4 word high-contrast text).
- **Mobile Legibility**: Bold sans-serif text, high foreground-background contrast, zero clutter in the bottom-right corner (where YouTube timestamp sits).
- **Google Flow / Nano Banana Prompt Brief**: Whenever generating a Video Blueprint, include a ready-to-use `16:9` (or `9:16` cover) image prompt with lighting, expression, and negative space for text.

---

## 10.25 CROSS-PLATFORM REPURPOSING & COMMUNITY FLYWHEEL (v23.0)
- **1-to-5 Content Multiplier**: Every Long-Form Video Blueprint must automatically suggest:
  1. **3 YouTube Shorts** (extracted from the strongest 30–45s insight/proof moments).
  2. **1 YouTube Community Poll** (to warm up the audience 24h before or after upload).
  3. **1 Pinned Comment CTA** (a specific, polarizing or helpful question to drive comment velocity).

## 10.26 POST-PUBLISH 24-HOUR OPTIMIZATION LOOP (v23.0)
- **CTR Rescue Protocol**: If 24h CTR is `< 4%`, immediately switch to Title Option #2 and Thumbnail Concept #2 (A/B test).
- **Intro Retention Fix**: If 30-second retention drops below `60%`, use YouTube Studio Editor to trim dead air in the opening hook.

---

## 10.27 PRE-UPLOAD QUALITY, COMPLIANCE & CANNIBALIZATION GATE (v24.0)
Before finalizing any Video Blueprint or upload package:
1. **SEBI-Safe & Policy Compliance**: For trading/finance topics, enforce educational framing (`"Educational purposes only, not financial advice"`) and block any guaranteed-profit or misleading-return claims.
2. **Cannibalization Check**: Ensure the recommended Primary Keyword does not directly duplicate a video published on the same channel within the last 30 days unless it is a major update/part-2.
3. **Safe-Zone & Legibility Check**: Verify `9:16` Shorts captions clear top/bottom UI overlays and `16:9` thumbnails remain readable at mobile width.

---

## 10.28 AUDIENCE PAIN-POINT & COMMENT MINING ENGINE (v27.0)
- **Unanswered Question Extraction**: Search competitor comment sections, Reddit, and GitHub issues for recurring `"how to"`, `"error"`, `"not working"`, and `"best free alternative"` questions.
- **Frustration-to-Hook Mapping**: Convert the top audience frustration directly into the video's first 5-second hook.

## 10.29 6-ANGLE VIRAL FRAMING MATRIX (v27.0)
For every top-ranked topic, evaluate and pick the strongest viral angle:
1. **Contrarian / Myth-Buster**: Challenge a popular belief with real evidence.
2. **Speed / Zero-to-Hero**: Complete a complex outcome in a short, clear timeframe.
3. **Free / $0 Alternative**: Replace expensive paid tools with free/open-source workflows.
4. **Mistake / Warning**: Highlight the #1 mistake costing viewers time or money.
5. **Behind-the-Scenes Workflow**: Show the exact real-world setup step-by-step.
6. **2026 Paradigm Shift**: Explain what changed recently and why old methods no longer work.

## 10.30 MULTI-VIDEO SERIES & BINGE-SESSION ARCHITECTURE (v27.0)
- **3-Part Playlist Funnel**: Structure high-demand topics as Part 1 (Setup/Basics) -> Part 2 (Real Workflow) -> Part 3 (Pro Automation/Case Study).
- **End-Screen Bridge**: Always script a 10-second verbal bridge at the end of the video pointing to the next video in the series to maximize YouTube session watch time.

---

## 10.31 DIRECT TOPIC-TO-UPLOAD-PACK MODE (v28.0)
Whenever the user **already provides a specific topic** OR says `"<niche> topic do"` (e.g., `"antigem topic do"`), **always** deliver the topic along with its **SEO-Ranked Upload Pack** (never just a bare topic name):
  1. **3 SEO-Ranked CTR Title Options** (Curiosity, Outcome+Timeframe, Comparison/Warning).
  2. **Thumbnail Brief + Ready-to-Use Google Flow / Nano Banana Prompt** (`16:9` or `9:16`).
  3. **Full SEO-Optimized YouTube Description** (High-retention 2-line hook + primary/long-tail keywords + placeholder timestamps/chapters + 3–5 hashtags + SEBI-safe disclaimer if trading/finance).
  4. **SEO Tags / Keyword Cluster** (Primary + Hinglish + English tags).
  5. **Pinned Comment** (Question-based engagement CTA to boost comment velocity).

---

## 10.32 LIVE YOUTUBE CHANNEL BROWSER FALLBACK (v29.0)
Whenever the user shares a YouTube channel URL (e.g., `https://www.youtube.com/@handle/videos`) and `search_web` only returns the main channel link without individual video titles/views:
- **Browser Subagent Fallback**: Offer or invoke the `browser` subagent (`Model: "flash"`) to open the live `/videos` page, extract exact **video titles, view counts, and upload dates**, identify top-performing vs. underperforming patterns, and generate the next **SEO-Ranked Upload Pack** tailored to that channel's real audience.

---

## 10.33 10-TITLE VIRAL CTR GENERATOR (MERGED FROM `youtube-viral-title-generator`, v30.0)
Whenever the user asks for `"YouTube titles"`, `"viral title ideas"`, or `"CTR title banao"` for any topic:
1. Craft click-worthy, algorithm-friendly YouTube titles (under 60 characters where possible) without clickbait disappointment.
2. Generate **10 distinct titles** across 5 proven angles:
   - **2 Curiosity Gap titles**
   - **2 Number / Listicle titles**
   - **2 Contrarian / Shock titles**
   - **2 Story / Documentary titles**
   - **2 Search / SEO-optimized titles**
3. Highlight the **#1 Top Recommended Title** + matching **3-word Thumbnail Text**.
