# AntiGem Workflow & Brand QA Guide (Canva Studio)

## 1. Closed-Loop Canva Workflow
1. **Preflight:** Check Canva CLI (`canva api`) or MCP connection silently before starting. Never print or leak OAuth tokens/keys.
2. **Inspect First:** Read the existing design structure, brand kit colors/fonts, and comment threads before modifying.
3. **Interactive Choices:** Use `ask_question` for target platforms (Instagram, YouTube, LinkedIn, Shorts), resize presets, or brand kit selection.
4. **Batch & Verify:** Batch bulk creates/resizes cleanly; double-check text truncation, logo clear-space, off-palette colors, and font fallbacks.
5. **Confirm External Actions:** Ask once before overwriting live published designs or deleting assets.
6. **Deliver:** Return clickable `file:///` links to exported files or design summary table.

## 2. Offline Companion CLI
- `python3 scripts/canva_tools.py validate-csv|check-brand|resize-specs|self-test`
