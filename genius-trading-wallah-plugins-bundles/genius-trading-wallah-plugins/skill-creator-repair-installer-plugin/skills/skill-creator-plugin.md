---
name: "skill-creator-plugin"
description: "Alias launcher for Skill & Plugin Creator, Repair & Installer — displays all 11 Genius Trading Wallah skills and opens the interactive selection popup whenever the user types /skill-creator-plugin, /skill-creator-repair-installer-plugin, or /skill-plugin-creator-repair-installer-plugin."
---

# 🧩 Skill & Plugin Creator, Repair & Installer — Plugin Launcher

जब भी user `/skill-creator-plugin` या `/skill-plugin-creator-repair-installer-plugin` type करे, तो नीचे दी गई table दिखाएं और `ask_question` से 1-click में skill चुनने का option दें:

| # | Skill | काम (Purpose) |
| :--- | :--- | :--- |
| 1 | `skill-creator` | किसी भी workflow या API के लिए नई `SKILL.md` + scripts बनाना |
| 2 | `skill-installer` | GitHub या local folder से skill/plugin 1-click में install करना |
| 3 | `skill-repair` | टूटी हुई skill या plugin (YAML/JSON/path) को auto-repair करना |
| 4 | `plugin-creator` | Skills को Genius Trading Wallah plugin में package करके GitHub पर push करना |

## Action
1. ऊपर दी गई table दिखाएं।
2. `ask_question` call करके user से पूछें कि वे कौन-सी skill चलाना चाहते हैं।
3. User के select करते ही उस skill को तुरंत autopilot में execute करें।

## Usage Examples (English & Hindi)
- **English:** "Run skill creator plugin for me"
- **Hindi / Hinglish:** "Mere liye skill creator plugin chalao"
