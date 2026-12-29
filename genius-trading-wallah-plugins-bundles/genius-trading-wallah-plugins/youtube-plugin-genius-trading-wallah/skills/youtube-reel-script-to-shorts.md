---
name: "youtube-reel-script-to-shorts"
description: "Generates 60-second viral YouTube Shorts and Instagram Reel scripts with hooks, scene-by-scene visual prompts, and SEO metadata from any topic or video link. Use when creating Shorts, Reels, or short-form video scripts."
---

# YouTube & Instagram Shorts/Reel Script Engine

**Domain:** `video`  
**Target Duration:** 45–60 seconds (130–155 spoken words)  
**Aspect Ratio:** 9:16 Vertical (`1080x1920`)

---

## 1. Trigger & Scope
- Activate when the user asks to write a YouTube Short, Instagram Reel script, 60-second video script, hook, or convert a topic/link into short-form video scenes.
- Do NOT activate for long-form blog posts or unrelated text tasks.

---

## 2. 5-Part Viral Script Architecture

Every script MUST follow this exact pacing structure:

1. **00:00–00:03 | The Scroll-Stopper Hook (10–12 words)**
   - Use a pattern interrupt: bold claim, curiosity gap, or contrarian truth.
   - Example formulas:
     - *"90% people make this mistake with [Topic]..."*
     - *"If you're still doing [X], stop immediately—here's why."*
2. **00:03–00:12 | Context & Stakes (20–25 words)**
   - Explain why this matters right now and what the viewer loses by ignoring it.
3. **00:12–00:42 | Core Value / 3 Rapid Beats (65–80 words)**
   - Deliver 3 crisp, actionable points or a tight mini-story.
   - Change visual scene every **1.5–2.5 seconds** (zero static screen).
4. **00:42–00:52 | Payoff / Twist (20–25 words)**
   - Deliver the "aha!" moment or unexpected result.
5. **00:52–00:60 | Loopable CTA (10–15 words)**
   - Tie the ending back to the opening hook or prompt a specific comment/save action.

---

## 3. Scene-by-Scene Production Table

Output every script as a structured table with:
- **Timecode** (`00:00-00:03`, etc.)
- **Spoken Voiceover** (natural, conversational, zero filler)
- **On-Screen Text** (max 4–6 words, high-contrast)
- **Visual / AI Image Prompt** (9:16 vertical, lighting, camera angle, subject)
- **SFX / Motion** (whoosh, riser, zoom-in, cut)

---

## 4. SEO & Publishing Metadata

Always include at the end:
- **3 Catchy Titles** (under 60 characters, curiosity-driven)
- **Caption** (2–3 punchy lines + CTA)
- **5–8 Targeted Hashtags** (mix of broad + niche)
- **Pinned Comment** (to boost engagement)

---

## 5. Quality & Safety Rules
- Keep spoken lines punchy and easy to read aloud.
- Never copy copyrighted scripts verbatim; always generate original angles.
- Verify output against `tests/eval_triggers.json`.

---

## Bundled Detail Files (`youtube-reel-script-to-shorts/`)

Use `get_skill_file` (or read relative to this skill folder) when a task needs these resources:

- `references/viral-hooks-and-visual-prompts.md`
- `tests/eval_triggers.json`
