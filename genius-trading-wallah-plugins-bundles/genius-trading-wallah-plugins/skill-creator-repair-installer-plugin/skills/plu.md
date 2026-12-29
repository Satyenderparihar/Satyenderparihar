---
name: "plu"
description: "Universal Genius Trading Wallah Plugin Launcher — displays all installed Genius Trading Wallah plugins and opens a 1-click selection popup whenever the user types /plu or /plu:."
---

# 🧩 Universal Plugin Launcher (`/plu` / `/plu:`)

जब भी user `/plu` या `/plu:` type करे, तो नीचे दी गई सभी **Genius Trading Wallah Plugins** की list दिखाएं और `ask_question` से 1-click में plugin चुनने का option दें:

| # | Plugin / Command | काम (Purpose) |
| :--- | :--- | :--- |
| 1 | `/canva` (`canva-plugin-genius-trading-wallah`) | Canva design, edit, feedback, brand check, resize, bulk create |
| 2 | `/image-making` (`image-making-plugin-genius-trading-wallah`) | AI posters, thumbnails, और image-to-script generation |
| 3 | `/video-editors` (`video-editors-plugin-genius-trading-wallah`) | Auto video editing, motion graphics, thumbnails, और voiceover |
| 4 | `/video-making` (`video-making-plugin-genius-trading-wallah`) | 2D/3D animation, documentaries, money explainers, और shorts |
| 5 | `/youtube` (`youtube-plugin-genius-trading-wallah`) | YouTube / social videos से zero-skip Markdown guide बनाना |
| 6 | `/skill-creator` (`skill-creator-repair-installer-plugin`) | नई skills/plugins बनाना, install करना, और auto-repair करना |

## Action
1. ऊपर दी गई table दिखाएं।
2. `ask_question` call करके user से पूछें कि वे कौन-सा plugin खोलना चाहते हैं।
3. User के select करते ही उस plugin की exact skills को `ask_question` popup में दिखाएं:
   - `video-making-plugin-genius-trading-wallah`: `3d-shorts-skill`, `documentary-2d-animation`, `evidence-board-doc`, `growkaz-cutout-tales`, `hindi-historical-documentary-neon4`, `horror-2d-animation`, `kids-motivation-2d`, `money-explainer-reels`, `mystery-documentary-skill`, `shadow-puppet-theatre`, `story-shorts-3d`, `video-tools-installer`
   - `skill-creator-repair-installer-plugin`: `skill-creator`, `skill-installer`, `skill-repair`, `plugin-creator`
   - `canva-plugin-genius-trading-wallah`: `canva-brand-check`, `canva-bulk-create`, `canva-cli`, `canva-design-feedback`, `canva-edit-design`, `canva-implement-feedback`, `canva-resize-for-social-media`
   - `video-editors-plugin-genius-trading-wallah`: `thumbnail-director`, `video-editor-motion-graphics`, `video-editor-with-genius-trading-wallah`, `voiceover-master`
   - `youtube-plugin-genius-trading-wallah`: `youtube-to-md-guide`
   - `image-making-plugin-genius-trading-wallah`: `image-making`

## Usage Examples (English & Hindi)
- **English:** "Run plu for me"
- **Hindi / Hinglish:** "Mere liye plu chalao"
