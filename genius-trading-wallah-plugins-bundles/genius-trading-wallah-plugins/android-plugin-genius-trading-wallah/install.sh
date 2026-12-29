#!/usr/bin/env bash
set -euo pipefail

PLUGIN_NAME="android-plugin-genius-trading-wallah"
TARGET_DIR="${HOME}/.gemini/config/plugins/${PLUGIN_NAME}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "⚡ Installing ${PLUGIN_NAME} (Genius Trading Wallah)..."
mkdir -p "${TARGET_DIR}"
cp -r "${SCRIPT_DIR}/plugin.json" "${TARGET_DIR}/"
cp -r "${SCRIPT_DIR}/README.md" "${TARGET_DIR}/"
cp -r "${SCRIPT_DIR}/rules" "${TARGET_DIR}/"
cp -r "${SCRIPT_DIR}/skills" "${TARGET_DIR}/"

echo "✅ Installed to: ${TARGET_DIR}"
