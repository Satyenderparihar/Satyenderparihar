---
name: "plugin-version-releaser"
description: "Safely bump semver versions across manifest.json, plugin.json, .claude-plugin/plugin.json, antigem-plugins.json, and CHANGELOG.md, rebuild indexes, validate, and prepare a release."
---

# Plugin Version Releaser

Keep every version field strictly synchronized so AntiGem update detection works cleanly without phantom updates.

## Release Checklist (See `references/antigem-spec-checklist.md`)
1. **Pick Semver Bump:** `PATCH` (bug/doc fix), `MINOR` (new skill/feature), `MAJOR` (breaking layout/API change).
2. **Update `manifest.json`:** Raise `"version": "X.Y.Z"` in the modified plugin(s).
3. **Update `CHANGELOG.md`:** Add a crisp `## vX.Y.Z` section describing exact user-facing changes.
4. **Sync All Indexes & Validate:**
   ```bash
   python3 scripts/sync_versions.py
   python3 scripts/build_skills_index.py
   python3 scripts/update_readme.py
   python3 scripts/validate_plugins.py
   ```
5. **Commit & Push:** Use Conventional Commits (`feat(...)`, `fix(...)`, `chore(...)`), then verify GitHub Actions CI is green.
