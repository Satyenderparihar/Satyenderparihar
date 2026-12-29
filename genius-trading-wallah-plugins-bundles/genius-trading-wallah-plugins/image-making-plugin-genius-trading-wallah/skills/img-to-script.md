---
name: "img-to-script"
description: "Analyze any image or screenshot (with optional demo/reference) to generate a high-retention Hindi/Hinglish video narration script, ready for modification and voiceover video production."
---

# Image to Script Generator (`img-to-script`)

When the user provides one or more images/screenshots (and an optional demo or style note), analyze the visual content and generate a structured, high-retention Hindi/Hinglish script ready for Cartesia voiceover and motion-graphics video production.

## Workflow
1. **Visual & Context Extraction**:
   - Inspect all uploaded images/screenshots carefully (text, numbers, charts, UI, people, emotions, or story).
   - If a demo/reference is also provided, match its tone, pacing, and hook style.
2. **Script Structure (3-Act High-Retention)**:
   - **Hook (0–3s)**: Bold, curiosity-driven opening line in natural Hinglish/Hindi.
   - **Body (Core Explanation / Story)**: Clear, punchy, conversational lines broken into short 2–4 second beats (ideal for motion-graphics B-Roll).
   - **CTA / Climax (Ending)**: Memorable takeaway or call-to-action.
3. **Output Format**:
   - Present the clean **Spoken Script** (with expressive punctuation `!`, `?`, `—`, `...` for Cartesia `sonic-3` `excited` delivery).
   - Include suggested **Visual / Motion-Graphics Beats** per line.
   - Ask the user if they want any **modifications** before generating the Cartesia voiceover and final video.

## Autopilot, Self-Healing & Fast Execution Protocol
- **Zero-Friction Smart Defaults**: If the user shares an image/screenshot without specifying duration or language, default automatically to a punchy **30–45s Hinglish** script with `9:16` motion-graphics beats so the user gets an instant, ready-to-use result.
- **Self-Error-Fix & Fallback**: If image reading, OCR, or voiceover generation hits any error (e.g. missing dependency, API timeout, or Cartesia quota), automatically fall back to `edge-tts` or repair the environment silently without stopping or asking the user to fix it manually.
- **Clean Storage**: Save any generated scripts or assets inside `D:\Antigravity\img-to-script\` (Windows) and provide clickable `file:///` links.

## Usage Examples (English & Hindi)
- **English:** "Run img to script for me"
- **Hindi / Hinglish:** "Mere liye img to script chalao"
