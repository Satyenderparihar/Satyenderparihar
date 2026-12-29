#!/usr/bin/env bash
set -euo pipefail

DRY_RUN=0
if [ "${1:-}" = "--dry-run" ]; then
    DRY_RUN=1
fi

echo "==================================================="
echo " Genius Trading Wallah - All 9 Plugins Installer"
echo "==================================================="

DEST="${HOME}/.gemini/config/plugins"
if [ "$DRY_RUN" -eq 0 ]; then
    mkdir -p "$DEST"
fi

for dir in *-plugin*/; do
    dir="${dir%/}"
    if [ -f "${dir}/manifest.json" ]; then
        if [ "$DRY_RUN" -eq 1 ]; then
            echo "[DRY-RUN] Would install ${dir} to ${DEST}/${dir}"
        else
            echo "[Installing] ${dir} ..."
            rm -rf "${DEST:?}/${dir}" 2>/dev/null || true
            cp -r "$dir" "${DEST}/${dir}"
        fi
    fi
done

echo ""
if [ "$DRY_RUN" -eq 1 ]; then
    echo "[DRY-RUN] No files were modified."
else
    echo "[OK] All plugins installed/updated in: ${DEST}"
fi
