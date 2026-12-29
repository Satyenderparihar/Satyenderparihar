#!/usr/bin/env bash
set -e
PLUGIN_DIR="$HOME/.gemini/config/plugins/youtube-plugin-genius-trading-wallah"
mkdir -p "$PLUGIN_DIR"
cp -r "$(dirname "$0")/skills" "$PLUGIN_DIR/"
cp -r "$(dirname "$0")/rules" "$PLUGIN_DIR/"
cp "$(dirname "$0")/plugin.json" "$PLUGIN_DIR/plugin.json"
echo "Installed youtube-plugin-genius-trading-wallah to $PLUGIN_DIR"
