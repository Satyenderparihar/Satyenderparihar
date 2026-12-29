import json
import sys
from pathlib import Path


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    idx_path = root / "antigem-plugins.json"
    idx = json.loads(idx_path.read_text(encoding="utf-8"))

    bump_ver = sys.argv[1] if len(sys.argv) > 1 else None
    updated = 0

    for p in idx["plugins"]:
        pdir = root / p["path"]
        m_path = pdir / "manifest.json"
        pj_path = pdir / "plugin.json"
        cpj_path = pdir / ".claude-plugin" / "plugin.json"

        manifest = json.loads(m_path.read_text(encoding="utf-8"))
        target_ver = bump_ver or manifest["version"]

        if manifest["version"] != target_ver:
            manifest["version"] = target_ver
            m_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            updated += 1

        if pj_path.exists():
            pj = json.loads(pj_path.read_text(encoding="utf-8"))
            if pj.get("version") != target_ver or pj.get("description") != manifest.get("description"):
                pj["version"] = target_ver
                pj["description"] = manifest.get("description", pj.get("description", ""))
                pj_path.write_text(json.dumps(pj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

        if cpj_path.exists():
            cpj = json.loads(cpj_path.read_text(encoding="utf-8"))
            if cpj.get("version") != target_ver:
                cpj["version"] = target_ver
                cpj_path.write_text(json.dumps(cpj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

        p["version"] = target_ver
        p["name"] = manifest.get("name", p.get("name", p["path"]))
        p["description"] = manifest.get("description", p.get("description", ""))
        p["icon"] = manifest.get("icon", p.get("icon", "icon.svg"))

    idx_path.write_text(json.dumps(idx, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synced {len(idx['plugins'])} plugins (version updates: {updated}).")


if __name__ == "__main__":
    main()
