---
name: "duplicate-file-finder-any-device"
description: "Safely scans any folder or drive for duplicate files (videos, images, documents, audio) using size + SHA-256 hashing and automatically moves duplicates to a safe backup folder without ever deleting any user files. Use whenever the user asks to \"find duplicate files\", \"duplicate videos/photos dhundho\", \"clean duplicate files\", or \"remove duplicates safely\"."
---

# Duplicate File Finder (Zero-Deletion Safe Backup)

Safely detects exact duplicate files using a 3-stage pipeline (**File Size -> Partial SHA-256 -> Full SHA-256**) and automatically moves duplicate copies to a safe `_Duplicates_Backup` folder. **Strictly follows the Zero-Deletion Policy** — never deletes any file.

## Prerequisites & Supported Devices
- **Python 3.8+** (uses standard library only: `hashlib`, `pathlib`, `shutil`, `argparse`, `json`).
- No external packages required.
- **Supported Locations**:
  - **PC (Windows / macOS / Linux)**: Any local drive (`C:\`, `D:\`, `E:\`), USB pen drive, or external hard disk.
  - **Android Mobile (Termux)**: Internal storage (`/storage/emulated/0/...`) or SD card.
  - **Cloud Drives (Google Drive / OneDrive)**: Any cloud drive synced/mounted locally on PC (e.g., `G:\` or local sync folder).
  - **Google Photos**: Supported via **Google Takeout** (`takeout.google.com`) — download/extract the Takeout archive locally and scan that folder (direct cloud-only Google Photos scanning is not supported by Google's API).

## Step-by-Step Execution Workflow

1. **Auto-Scan & Move to Safe Backup (Default — No Confirmation Needed)**:
   Whenever the user provides a folder path or asks to find/clean duplicates, immediately run with `--move-to-backup` (unless the user explicitly asks for a "dry run" or "report only"):
   ```powershell
   python "C:\Users\satyanarayan verma\.gemini\config\plugins\duplicate-file-finder-plugin\skills\duplicate-file-finder-any-device\scripts\find_duplicates.py" "<TARGET_DIR>" --move-to-backup
   ```
   - Keeps the first file in each group untouched.
   - Moves extra copies to `<TARGET_DIR>\_Duplicates_Backup` (or custom `--backup-dir`), preserving relative folder structure.
   - Optional filters:
     - `--ext .mp4 .mov .png .jpg` (scan only specific media types)
     - `--min-size 10240` (ignore tiny files under 10 KB)
     - `--json` (structured JSON output)

2. **Dry-Run Mode (Only When Requested)**:
   If the user explicitly asks for a dry-run or report only, omit `--move-to-backup`.

3. **Report to User**:
   - Summarize total duplicate groups, moved files count, and total MBs.
   - Provide the clickable path to the `_Duplicates_Backup` folder.

## Example Prompts
- `"D:\Antigravity\🎬 Downloaded Videos में duplicate videos ढूँढो"`
- `"Find duplicate images in D:\Antigravity\🖼️ Photos"`
- `"Scan my Downloads folder for duplicate files (dry run)"`

## Output Format
- Clear summary of `Duplicate Groups`, `Moved Files`, and `Space Reclaimed (MB)`.
- Clickable `file://` link to the `_Duplicates_Backup` folder.

## Usage Examples (English & Hindi)
- **English:** "Run duplicate file finder any device for me"
- **Hindi / Hinglish:** "Mere liye duplicate file finder any device chalao"

---

## Bundled Detail Files (`duplicate-file-finder-any-device/`)

Use `get_skill_file` (or read relative to this skill folder) when a task needs these resources:

- `scripts/find_duplicates.py`
