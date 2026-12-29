---
name: Obsidian <-> AntiGem Notes Sync
description: Configure and run two-way sync between AntiGem Notes/Todos and an Obsidian vault, folder, or single note/section.
---

# AntiGem Notes <-> Obsidian Sync

1. Inspect existing rules with `obsidian_sync_list_rules`.
2. Configure a rule with `obsidian_sync_configure`:
   - Whole vault: `scope="vault", target_path=""`
   - Folder inside vault: `scope="folder", target_path="AntiGem/Notes"`
   - Single note or heading section inside vault: `scope="note", target_path="Inbox.md", section_heading="## Quick Todos"`
3. Preview changes safely with `obsidian_sync_run(dry_run=true)`, then apply with `obsidian_sync_run()`.
4. Conflicts default to `preserve_both` (creating `.conflict-<timestamp>.md` rather than overwriting).
