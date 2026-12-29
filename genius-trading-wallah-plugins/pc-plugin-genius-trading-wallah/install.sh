#!/usr/bin/env bash
set -e
TARGET="$HOME/.gemini/config/plugins/pc-plugin-genius-trading-wallah"
mkdir -p "$TARGET"
cp -r "$(dirname "$0")/"* "$TARGET/"
echo "Installed pc-plugin-genius-trading-wallah"
