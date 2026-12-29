---
name: Obsidian Vault Operations
description: Read, search, create, edit, link ([[wikilinks]]), manage frontmatter, and open notes in the Obsidian app.
---

# Obsidian Vault Operations

Use `obsidian_mcp` tools:
1. Call `obsidian_list_vaults` to see configured vaults (default: `/sdcard/Documents/Projects`).
2. Search with `obsidian_search(query, tag, folder)` or list with `obsidian_list_files(folder)`.
3. Read notes with `obsidian_read_note(path)` (returns content, frontmatter, tags, and outgoing wikilinks) and `obsidian_get_backlinks(target)`.
4. Write or update with `obsidian_write_note(path, content)`, `obsidian_patch_note(path, text, position)`, or `obsidian_manage_frontmatter(path, updates)`.
5. Open a note in the Obsidian Android app with `obsidian_open_uri(action="open", file=path)`.
