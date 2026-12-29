# PC Safety, Backup & Verification Gates

- **Dry-Run First:** Always scan and preview exact paths, counts, and reclaimable MB/GB before cleaning, moving, or updating anything.
- **3-Stage Duplicate Pipeline (`duplicate-file-finder-any-device`):**
  1. Group by exact byte size (skip unique sizes immediately).
  2. Compute partial SHA-256 hash (first/last 64 KB) to eliminate mismatches fast.
  3. Confirm with **full SHA-256 hash** before marking duplicates.
- **Zero-Deletion Safety:** Move duplicates/junk to a dated quarantine/review folder (`_Duplicates_Review/` or Recycle Bin) rather than irreversible hard-delete; write a CSV/JSON log so every move is reversible.
- **Windows Safety:** Use `python` (not `python3`), `pathlib.Path`, `encoding="utf-8"`, and quote all paths with spaces. Never touch `C:\Windows\System32`, active `.git`, or system restore files.

- **Portable CLI (no hardcoded `D:\` required):** `python3 scripts/pc_toolkit.py check-path|scan-dupes|disk-usage|self-test`
