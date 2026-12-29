import json
from pathlib import Path


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    idx = json.loads((root / "antigem-plugins.json").read_text(encoding="utf-8"))

    total_skills = 0
    total_tools = 0
    rows = []
    for p in idx["plugins"]:
        pdir = root / p["path"]
        m = json.loads((pdir / "manifest.json").read_text(encoding="utf-8"))
        name = p.get("name", p["path"])
        ver = p.get("version", "1.0.0")
        desc = p.get("description", "")
        icon = p.get("icon", "icon.svg")
        skills = sorted(f.stem for f in (pdir / "skills").glob("*.md"))
        tools_cnt = len(m.get("mcp_tools") or [])
        total_skills += len(skills)
        total_tools += tools_cnt
        assets_note = []
        audio_cat = pdir / "assets" / "audio" / "catalog.json"
        if audio_cat.exists():
            ac = json.loads(audio_cat.read_text(encoding="utf-8"))
            assets_note.append(f"{len(ac['sfx'])} SFX + {len(ac['bgm'])} BGM")
        fonts_dir = pdir / "skills" / "font-installer" / "assets" / "fonts"
        if fonts_dir.is_dir():
            fcnt = len([f for f in fonts_dir.rglob("*") if f.is_file() and f.suffix.lower() in {".ttf", ".otf"}])
            assets_note.append(f"{fcnt} Fonts")
        asset_str = ", ".join(assets_note) if assets_note else "—"
        mcp_str = f"`{tools_cnt}`" if tools_cnt else "—"
        rows.append(
            f"| <img src=\"{p['path']}/{icon}\" width=\"28\" height=\"28\" alt=\"{p['id']}\" /> "
            f"| [**{name}**]({p['path']}/) (`{p['id']}`) | `v{ver}` | {len(skills)} | {mcp_str} | {asset_str} | {desc} |"
        )

    readme = f"""# Genius Trading Wallah — AntiGem Plugin Repository

[![Validate AntiGem Plugins](https://github.com/Satyenderparihar/genius-trading-wallah-plugins/actions/workflows/validate.yml/badge.svg)](https://github.com/Satyenderparihar/genius-trading-wallah-plugins/actions/workflows/validate.yml)

Add this repository in **AntiGem → Settings → Custom AntiGem Plugins → Repositories**:

```text
Satyenderparihar/genius-trading-wallah-plugins
```

All **{len(idx['plugins'])} plugins**, **{total_skills} skills**, and **{total_tools} live MCP tools** follow the official AntiGem v3 specification (`manifest_version: 3`, `skills/<name>.md` native entry points, sandbox-safe `worker.js`, bespoke SVG + 256×256 PNG icons) **while keeping full `skills/<name>/SKILL.md` compatibility** for Claude Code and Antigravity.

## Included Plugins ({len(idx['plugins'])} Plugins · {total_skills} Skills · {total_tools} Live MCP Tools)

| Icon | Plugin | Version | Skills | MCP Tools | Bundled Media | Description |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
""" + "\n".join(rows) + """

## Dual Compatibility & Verification

- **AntiGem Mobile / PC:** Loads `manifest.json` (`manifest_version: 3`), `skills/<skill>.md`, and `worker.js` MCP servers directly.
- **Antigravity / Claude Code:** Uses `skills/<skill>/SKILL.md` + `plugin.json` seamlessly.
- **Full skill index:** See [`skills-index.json`](skills-index.json).

## Maintenance & Verification

```bash
python3 scripts/sync_versions.py        # Sync manifest.json, plugin.json & antigem-plugins.json
python3 scripts/build_skills_index.py   # Rebuild skills-index.json
python3 scripts/update_readme.py        # Regenerate this README.md
python3 scripts/validate_plugins.py     # Strict AntiGem v3 + worker.js validation
node scripts/test_mcp_workers.mjs       # Execute & verify all 54 live MCP tools + audio assets
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the release checklist. Licensed under the [MIT License](LICENSE).
"""
    (root / "README.md").write_text(readme, encoding="utf-8")
    print(f"Updated README.md for {len(idx['plugins'])} plugins, {total_skills} skills, and {total_tools} MCP tools!")


if __name__ == "__main__":
    main()
