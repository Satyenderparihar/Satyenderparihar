# Contributing & Release Checklist

This repository follows the official [AntiGem Plugin Repository Specification](https://github.com/antigem/antigem/blob/main/extension_docs/plugin-repository.md) and [AntiGem Skills Specification](https://github.com/antigem/antigem/blob/main/extension_docs/skills.md).

## Plugin Layout (Dual-Compatible)

Each plugin folder supports **both** AntiGem native discovery (`skills/<name>.md`) and Claude Code / Antigravity discovery (`skills/<name>/SKILL.md`):

```text
<plugin-id>/
  manifest.json        # manifest_version: 3, id, name, version, description, author, icon, icons, skills
  plugin.json          # synced metadata + suggestedPrompts
  icon.svg             # primary square vector icon
  icon.png             # 256×256 PNG fallback icon
  CHANGELOG.md         # version release history
  install.sh           # Unix/Termux installer (executable)
  install.bat          # Windows installer
  rules/AGENTS.md      # plugin safety & handoff rules
  references/examples.md
  agents/README.md
  skills/
    <skill-name>.md          # AntiGem native skill entry (required for get_skills / /plu:)
    <skill-name>/
      SKILL.md               # Claude Code / Antigravity compatible guide
      references/            # optional detail docs
      scripts/               # optional helper scripts
      assets/                # optional bundled assets
```

## Release Checklist

1. Edit or add skill files inside `<plugin-id>/skills/<skill-name>/`.
2. Regenerate/update the matching AntiGem entry `<plugin-id>/skills/<skill-name>.md`.
3. Bump `version` in `<plugin-id>/manifest.json` (semver `X.Y.Z`) and run:
   ```bash
   python3 scripts/sync_versions.py
   python3 scripts/build_skills_index.py
   python3 scripts/update_readme.py
   python3 scripts/validate_plugins.py
   ```
4. Add a `## vX.Y.Z` entry in `<plugin-id>/CHANGELOG.md`.
5. Commit and push to `master`. AntiGem will automatically detect the update.
