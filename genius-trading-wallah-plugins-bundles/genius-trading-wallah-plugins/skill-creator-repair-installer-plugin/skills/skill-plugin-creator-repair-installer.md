---
name: "skill-plugin-creator-repair-installer"
description: "Master launcher and menu for all Genius Trading Wallah Skill & Plugin Creator, Repair, and Installer skills. Use whenever the user types /skill-creator or /skill-plugin-creator-repair-installer or asks to list, choose, or start any skill/plugin management tool."
---

# 🧩 Skill & Plugin Creator, Repair & Installer — Master Menu

जब भी user `/skill-creator` या `/skill-plugin-creator-repair-installer` type करे, तो नीचे दी गई table दिखाएं और `ask_question` से 1-click में skill चुनने का option दें:

| # | Skill | काम (Purpose) |
| :--- | :--- | :--- |
| 1 | `skill-creator` | किसी भी workflow या API के लिए नई `SKILL.md` + scripts बनाना |
| 2 | `skill-installer` | GitHub या local folder से skill/plugin 1-click में install करना |
| 3 | `skill-repair` | टूटी हुई skill या plugin (YAML/JSON/path) को auto-repair करना |
| 4 | `plugin-creator` | Skills को Genius Trading Wallah plugin में package करके GitHub पर push करना |

## Action
1. ऊपर दी गई table दिखाएं।
2. `ask_question` call करके user से पूछें कि वे कौन-सी skill चलाना चाहते हैं (`skill-creator`, `skill-installer`, `skill-repair`, `plugin-creator`)।
3. User के select करते ही उस skill के `SKILL.md` के अनुसार तुरंत autopilot में काम शुरू करें।

## Usage Examples (English & Hindi)
- **English:** "Run skill plugin creator repair installer for me"
- **Hindi / Hinglish:** "Mere liye skill plugin creator repair installer chalao"
