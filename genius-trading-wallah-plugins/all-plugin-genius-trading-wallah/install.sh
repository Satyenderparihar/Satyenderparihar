#!/usr/bin/env bash
set -e
TARGET="$HOME/.gemini/config/plugins/all-plugin-genius-trading-wallah"
echo "Installing all-plugin-genius-trading-wallah to $TARGET..."
mkdir -p "$TARGET"
cp -r "$(cd "$(dirname "$0")" && pwd)/"* "$TARGET/"
echo "Done! Plugin installed successfully."
