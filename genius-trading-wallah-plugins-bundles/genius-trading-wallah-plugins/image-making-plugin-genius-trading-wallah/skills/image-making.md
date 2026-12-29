---
name: "image-making"
description: "Master launcher and menu for all Genius Trading Wallah image-making skills. Use whenever the user types /image-making or asks to list, choose, or start any image-making skill without remembering exact skill names."
---

# 🎨 Image Making Launcher (`/image-making`)

When the user types `/image-making` or asks to see all image-making skills, immediately show the concise reference table below and open an `ask_question` popup so they can pick a skill in 1 click:

| Skill | Use Case |
| :--- | :--- |
| `poster-maker` | High-Tech Universal AI Poster & Thumbnail Studio (Political, Festival, Business, Birthday, Tribute, YouTube Thumbnail) |
| `img-to-script` | Analyze any image/screenshot to generate a high-retention Hindi/Hinglish narration script + motion-graphics beats |

## Autopilot Execution
1. Call `ask_question` with options:
   - `poster-maker — पोस्टर या थंबनेल बनाएँ (Create Poster / Thumbnail)`
   - `img-to-script — इमेज से वीडियो स्क्रिप्ट बनाएँ (Image to Script)`
2. As soon as the user selects an option, immediately read that skill's `SKILL.md` and execute it on full autopilot.

## Usage Examples (English & Hindi)
- **English:** "Run image making for me"
- **Hindi / Hinglish:** "Mere liye image making chalao"
