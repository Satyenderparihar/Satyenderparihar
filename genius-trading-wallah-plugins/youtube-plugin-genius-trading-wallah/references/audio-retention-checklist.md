# Audio, Retention, SEO & QA Checklist (YouTube / Shorts / Reels)

Use this checklist before delivering scripts, SEO packages, chapters, retention audits, or video-to-notes guides.

## 1. Hook & Audio Pacing Gate
- **First 3 Seconds:** Open with a clear curiosity gap, pattern interrupt, or tangible promise — zero throat-clearing ("Hello guys, welcome back...").
- **Spoken Cadence:** 6–12 word punchy sentences formatted for natural Hindi/Hinglish/English delivery (`...` short beat, `—` emphasis).
- **Audio Target (when handing off to editing):** `-14 LUFS`, `-1.0 dBTP`, dead-air `<= 0.32 s` (Shorts) / `<= 0.45 s` (long-form), BGM ducked `-18 dB` under voice.

## 2. Title + Thumbnail Pairing Gate
- Title and thumbnail must **complement, never duplicate** each other (combined curiosity + clarity).
- Keep mobile titles readable under **55–60 characters** (hook words front-loaded).
- Thumbnail text max **2–4 bold words**, high contrast, legible at 160 px width.

## 3. YouTube Chapters Validation Gate
- Always start at `00:00`.
- Minimum **3 chapters**, each at least **10 seconds** long, in strictly ascending timestamp order.
- Derive timestamps from actual transcripts/subtitles — never invent timings.

## 4. `yt-dlp` & Research Hygiene
- Update if HTTP 403/extractor errors occur: `python3 -m pip install -U yt-dlp`.
- Never commit cookies, browser tokens, or private URLs; keep optional keys in `~/.gtw/credentials.json` (`0600`).
- Lock browser tab via `browser_*` MCP when pulling live YouTube Studio data; unlock when done.
- Deliver clickable `file:///` links to every generated `.md` guide, transcript, CSV, or screenshot folder.
