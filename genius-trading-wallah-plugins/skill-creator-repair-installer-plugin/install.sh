#!/usr/bin/env bash
set -euo pipefail

PLUGIN_NAME="skill-creator-repair-installer-plugin"
REPO_URL="https://github.com/Satyenderparihar/skill-creator-repair-installer-plugin.git"
TARGET_DIR="${HOME}/.gemini/config/plugins/${PLUGIN_NAME}"

echo "Installing ${PLUGIN_NAME}..."
mkdir -p "${HOME}/.gemini/config/plugins"

if [ -d "${TARGET_DIR}/.git" ]; then
  git -C "${TARGET_DIR}" pull --ff-only
else
  rm -rf "${TARGET_DIR}"
  git clone --depth 1 "${REPO_URL}" "${TARGET_DIR}"
fi

echo "Installed ${PLUGIN_NAME} to ${TARGET_DIR}"
