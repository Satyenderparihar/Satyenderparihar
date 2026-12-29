---
name: "disk-space-analyzer"
description: "Scans any drive or folder (C:\\, D:\\, or Mobile storage) and reports the largest folders and files taking up disk space. Use whenever the user asks \"check disk space\", \"what is taking up space on D drive\", or \"disk space analyzer\"."
---

# Disk Space Analyzer

Quickly identifies the largest folders and files on any Windows drive (`C:\`, `D:\`), macOS/Linux path, or Android Termux storage without modifying or deleting anything.

## Execution Workflow
1. Run PowerShell or Python `os.walk` on `<TARGET_DIR>` to sum folder sizes and track top 15 largest folders and top 15 largest files.
2. Present a clean table showing size in `GB` / `MB` and clickable `file://` paths.

## Example Prompts
- `"D:\ drive में सबसे ज़्यादा space कौन-से folders ले रहे हैं?"`
- `"Analyze disk space on C:\Users\satyanarayan verma"`

## Usage Examples (English & Hindi)
- **English:** "Run disk space analyzer for me"
- **Hindi / Hinglish:** "Mere liye disk space analyzer chalao"
