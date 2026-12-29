---
name: Export AntiGem Chats, Artifacts & Memory
description: Export AntiGem chats, brain artifacts, and agent memories into Obsidian Markdown notes.
---

# Export AntiGem Knowledge to Obsidian

- Export a chat: `obsidian_export_chat(chat_id, folder="AntiGem/Chats")`.
- List or export brain artifacts: `obsidian_export_artifact()` then `obsidian_export_artifact(conversation_id, file_name)`.
- Sync agent memories (`~/.antigem/memory`): `obsidian_sync_memory(folder="AntiGem/Memory")`.
