#!/usr/bin/env bash
set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
echo "Running Hybrid Tech Video Editing Plugin - Smart Tools Installer..."
python3 "$SCRIPT_DIR/scripts/install_tools.py" || python "$SCRIPT_DIR/scripts/install_tools.py"
