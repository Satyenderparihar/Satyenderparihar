---
name: "plugin-cross-platform-tester"
description: "Dry-run validate plugin installers (install.sh, install.bat), JSON manifests, AntiGem v3 rules, and syntax across Windows, macOS, Linux, and Android/Termux."
---

# Plugin Cross-Platform Tester

Catch OS, path, encoding, and shell errors before shipping any plugin release.

## Checklist
1. **Strict AntiGem v3 Validation:** Run `python3 scripts/validate_plugins.py` (checks `manifest_version: 3`, `skills/*.md`, icons, size limits, BOM, mojibake, secrets, Python/Bash syntax).
2. **Installer Dry-Run:**
   - Linux / macOS / Termux: `bash -n install-all.sh && bash install-all.sh --dry-run`
   - Per-plugin shell checks: `bash -n <plugin>/install.sh` (verify LF endings and `chmod +x`!).
   - Windows: verify `<plugin>/install.bat` quotes paths with spaces and uses `%USERPROFILE%`.
3. **Python Portability Audit:** Confirm UTF-8 explicit encoding (`encoding="utf-8"`), `pathlib.Path` (no hardcoded `/tmp/` or `D:\` only), and safe `shutil.which()` binary lookups.
4. **Report:** Print a crisp PASS/FAIL table per OS & check; fix failures cleanly before release.
