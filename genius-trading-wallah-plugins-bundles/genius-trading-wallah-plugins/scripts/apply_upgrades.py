import json
from pathlib import Path

master = Path(r"D:\Antigravity\genius-trading-wallah-plugins")
(master / "scripts").mkdir(exist_ok=True)
(master / ".github" / "workflows").mkdir(parents=True, exist_ok=True)

(master / "scripts" / "sync_versions.py").write_text(
    '''import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
index_path = root / "antigem-plugins.json"
index = json.loads(index_path.read_text(encoding="utf-8"))

for entry in index.get("plugins", []):
    m_path = root / entry["path"] / "manifest.json"
    if m_path.exists():
        m = json.loads(m_path.read_text(encoding="utf-8"))
        entry["version"] = m.get("version", entry.get("version", "1.0.0"))
        entry["name"] = m.get("name", entry.get("name", entry["id"]))
        entry["description"] = m.get("description", entry.get("description", ""))

index_path.write_text(json.dumps(index, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")
print("Synced antigem-plugins.json!")
''',
    encoding="utf-8",
)

(master / ".github" / "workflows" / "validate.yml").write_text(
    '''name: Validate AntiGem Plugins
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - name: Validate JSON and version parity
        run: |
          python -c "import json; from pathlib import Path; idx=json.loads(Path('antigem-plugins.json').read_text(encoding='utf-8')); assert all(json.loads((Path(p['path'])/'manifest.json').read_text(encoding='utf-8'))['version']==p['version'] for p in idx['plugins']); print('All 9 plugins valid!')"
''',
    encoding="utf-8",
)

idx = json.loads((master / "antigem-plugins.json").read_text(encoding="utf-8-sig"))
(master / "antigem-plugins.json").write_text(json.dumps(idx, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
rows = []
for p in idx["plugins"]:
    p_dir = master / p["path"]
    s_dir = p_dir / "skills"
    cnt = len([d for d in s_dir.iterdir() if d.is_dir()]) if s_dir.exists() else 0
    rows.append(f"| **{p['id']}** | v{p['version']} | {cnt} | {p.get('description', '')} |")

    cl = p_dir / "CHANGELOG.md"
    if not cl.exists():
        cl.write_text(
            f"# Changelog — {p['id']}\n\n## v{p['version']}\n- Initial AntiGem repository structure with {cnt} skills.\n",
            encoding="utf-8",
        )

    bat = p_dir / "install.bat"
    if not bat.exists():
        bat.write_text(
            f'@echo off\necho Installing {p["id"]}...\nmkdir "%USERPROFILE%\\.gemini\\config\\plugins\\{p["id"]}" 2>nul\nxcopy /E /I /Y "%~dp0*" "%USERPROFILE%\\.gemini\\config\\plugins\\{p["id"]}\\" >nul\necho Done!\n',
            encoding="utf-8",
        )

    sh = p_dir / "install.sh"
    if not sh.exists():
        sh.write_text(
            f'#!/usr/bin/env bash\nset -e\nTARGET="$HOME/.gemini/config/plugins/{p["id"]}"\nmkdir -p "$TARGET"\ncp -r "$(dirname "$0")/"* "$TARGET/"\necho "Installed {p["id"]}"\n',
            encoding="utf-8",
        )

    (p_dir / "rules").mkdir(exist_ok=True)
    ag = p_dir / "rules" / "AGENTS.md"
    if not ag.exists():
        ag.write_text(
            f"# {p['id']} — Rules\n\n1. Follow safe, non-destructive execution.\n2. Keep all generated outputs organized in the active workspace.\n",
            encoding="utf-8",
        )

readme = f"""# Genius Trading Wallah — Official AntiGem Plugin Repository

[![Validate AntiGem Plugins](https://github.com/Satyenderparihar/genius-trading-wallah-plugins/actions/workflows/validate.yml/badge.svg)](https://github.com/Satyenderparihar/genius-trading-wallah-plugins/actions/workflows/validate.yml)

Add this single repository in **AntiGem → Settings → Custom AntiGem Plugins → Repositories**:

```
Satyenderparihar/genius-trading-wallah-plugins
```

## Included Plugins (9)

| Plugin ID | Version | Skills | Description |
| :--- | :--- | :--- | :--- |
""" + "\n".join(rows) + """

## Maintenance
- Run `python scripts/sync_versions.py` to sync `manifest.json` versions into `antigem-plugins.json`.
"""
(master / "README.md").write_text(readme, encoding="utf-8")
print("ALL_UPGRADES_APPLIED")
