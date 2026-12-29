---
name: Obsidian Connector Guided Setup
description: Step-by-step interactive setup guide for walking the user through configuring the AntiGem <-> Obsidian connector based on their choices.
---

# Guided Setup: AntiGem ↔ Obsidian Connector

When a user asks to set up or troubleshoot the AntiGem ↔ Obsidian connector, walk them through it step by step based on their choices — do not leave them guessing about tokens, ports, or Obsidian settings.

## 1. Clarify User Choices First
Ask the user (with `ask_question` if available, or concise options):
1. **Vault location**: Confirm or auto-detect `.obsidian` vaults under `/sdcard/Documents` (e.g. `/sdcard/Documents/Projects`).
2. **Initial AntiGem Notes sync scope**:
   - A dedicated subfolder (e.g. `AntiGem/Notes/`),
   - Whole vault root,
   - A specific note/heading inside the vault, or
   - Manual / bind later from inside Obsidian.
3. **Obsidian plugin connection mode**:
   - **Direct Mode (`127.0.0.1:8767`, recommended for simplicity)**: Zero extra daemon; talks directly to AntiGem's `/notes` and `/jarvis` endpoints. Requires **Settings → Jarvis → Turn on Jarvis** in AntiGem for **Send to AntiGem**.
   - **Companion Bridge Mode (`127.0.0.1:8791`, recommended for stricter isolation)**: Uses a scoped bearer token (`companionBridgeToken`) so AntiGem's master `X-Device-Id` never leaves `$HOME`.

## 2. Install & Configure Automatically
1. Run `pnpm install && pnpm build && pnpm install-connector` in `~/projects/antigem-obsidian-connector` (or clone `Saleem7x3/antigem-plugins` first if missing).
2. Configure the chosen vault and initial sync rule via `obsidian_set_vault` / `obsidian_sync_configure`.

## 3. Walk the User Through Obsidian Mobile Setup Clearly
Give the user these exact, plain-language steps matching their chosen mode:
1. Open **Obsidian** → open your vault (e.g. **Projects**).
2. Go to **Settings → Community plugins → Turn off Restricted mode**, then enable **AntiGem Connector**.
3. Open **Settings → AntiGem Connector**:
   - Explain clearly that for security, the secret token is **not** written to `/sdcard/` (`data.json`) because other Android apps with storage access can read `/sdcard/`. Pasting it in Obsidian settings stores it safely in Obsidian's private app `localStorage`.
   - **If Direct Mode (`127.0.0.1:8767`)**:
     - Tell them: *"Open `~/.gemini/config/mcp_config.json` (or AntiGem **Settings → Servers**). Every entry (`notes_mcp`, `jarvis_mcp`, `browser_mcp`, etc.) uses the **exact same** `X-Device-Id` value — copy any one of them and paste it into **Secret token**."*
     - Remind them to turn on **Settings → Jarvis → Turn on Jarvis** in AntiGem so **Send to AntiGem** works.
   - **If Companion Bridge Mode (`127.0.0.1:8791`)**:
     - Switch **Connection mode** to **Companion Bridge (8791)**.
     - Tell them to copy `companionBridgeToken` from `~/.config/antigem-obsidian/config.json` into **Secret token**, and start the bridge with `node ~/projects/antigem-obsidian-connector/packages/mcp-server/dist/cli.js --bridge`.

## 4. Verify Together
Confirm **Sync Notes Now** and **Send to AntiGem** work from Obsidian's AntiGem sidebar, and test `obsidian_search` / `obsidian_open_uri` from AntiGem.
