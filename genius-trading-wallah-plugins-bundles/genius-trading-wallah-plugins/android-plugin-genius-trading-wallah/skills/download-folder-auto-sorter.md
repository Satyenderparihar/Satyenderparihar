---
name: "download-folder-auto-sorter"
description: "Automatically sorts messy Downloads folders into clean, contextual emoji-named subfolders (Videos, Photos, PDFs, Archives, Scripts, Audio) without deleting any files. Use whenever the user asks to \"sort downloads\", \"organize downloads folder\", or \"clean up downloads\"."
---

# Download Folder Auto-Sorter (Zero-Deletion)

Organizes any messy `Downloads` folder into clean, emoji-named category folders using Python `shutil.move` — **never deletes any file**.

## Category Mapping
- `🎬 Videos`: `.mp4`, `.mkv`, `.mov`, `.avi`, `.webm`
- `🖼️ Photos`: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.svg`
- `📄 Documents & PDFs`: `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.txt`, `.md`
- `📦 Archives`: `.zip`, `.rar`, `.7z`, `.tar`, `.gz`
- `🎵 Audio`: `.mp3`, `.wav`, `.m4a`, `.aac`, `.ogg`
- `⚡ Installers & Scripts`: `.exe`, `.msi`, `.bat`, `.ps1`, `.py`, `.sh`

## Execution Workflow
1. Scan `<TARGET_DIR>` (default: `$env:USERPROFILE\Downloads`).
2. Move each file into its matching emoji subfolder, avoiding overwrites by appending `_1`, `_2` if needed.
3. Report the count of moved files per category.

## Example Prompts
- `"Sort my Downloads folder"`
- `"D:\Downloads को emoji folders में organize कर दो"`

## Usage Examples (English & Hindi)
- **English:** "Run download folder auto sorter for me"
- **Hindi / Hinglish:** "Mere liye download folder auto sorter chalao"
