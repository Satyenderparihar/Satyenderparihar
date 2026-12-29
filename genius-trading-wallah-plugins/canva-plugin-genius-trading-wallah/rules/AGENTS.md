# GTW · Canva Design & Brand Studio — AntiGem Autopilot & Quality Rules

Active across all **10 skills**: `canva`, `canva-brand-check`, `canva-bulk-create`, `canva-bulk-quote-maker`, `canva-cli`, `canva-design-feedback`, `canva-edit-design`, `canva-implement-feedback`, `canva-plugin`, `canva-resize-for-social-media`.

## Golden Rules

1. **Closed-Loop Execution:** Follow **Preflight / Look → Plan → Execute → Verify / QA → Deliver**. Never skip verification or report success without checking actual output files.
2. **Safe, Organized Output:** Non-destructive by default. Keep outputs inside the active workspace (`D:\Antigravity\<project>\` on Windows; `~/Antigravity/<project>/` on Android/Termux/Linux/macOS) and provide clickable `file:///` links.
3. **Closed-Loop Canva Workflow (`references/antigem-workflow.md`):** Auto-detect Canva CLI (`canva api`) or MCP tools, inspect the existing design/brand kit/comments before editing, use `ask_question` for target formats/platforms, batch resize/bulk operations, and confirm before overwriting live published designs.
4. **Token Safety & Clean Output:** Never print OAuth tokens/API keys; return clickable `file:///` links to exported files and summary tables.

## Progressive Disclosure References

Load on demand via `get_skill_file` (never bloat initial context): `references/antigem-workflow.md`, `references/examples.md`.

## Cross-Plugin Handoff (All 9 GTW Plugins)

| Need | Target Plugin |
| :--- | :--- |
| Raw video editing, jump-cuts, captions, audio ducking, compression, watermark | `video-editors-plugin-genius-trading-wallah` |
| 2D/3D animation, documentaries, Shorts, Hindi history, shadow puppet, 25 fonts | `video-making-plugin-genius-trading-wallah` |
| YouTube SEO, hooks, viral scripts, chapters, retention, video-to-notes | `youtube-plugin-genius-trading-wallah` |
| Thumbnails, posters, ebook/PDF covers, img-to-script prompts | `image-making-plugin-genius-trading-wallah` |
| Canva brand checks, bulk create, social media resize | `canva-plugin-genius-trading-wallah` |
| Bilingual emails, brand voice profiles, token compression | `all-plugin-genius-trading-wallah` |
| Single-file offline mini web apps, mobile disk/download tools | `android-plugin-genius-trading-wallah` |
| Windows PC optimizer, disk cleaner, RAM booster, SHA-256 duplicate finder | `pc-plugin-genius-trading-wallah` |
| Creating, repairing, testing, converting to MCP, installing skills/plugins | `skill-creator-repair-installer-plugin` |
