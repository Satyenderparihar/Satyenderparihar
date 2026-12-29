#!/usr/bin/env bash
set -e
TARGET_DIR="$HOME/.gemini/config/skills"
REPO_DIR="$HOME/projects/gravitas-security-skills"
mkdir -p "$TARGET_DIR" "$HOME/projects"
if [ -d "$REPO_DIR/.git" ]; then
  git -C "$REPO_DIR" pull --ff-only
else
  git clone --depth 1 https://github.com/Satyenderparihar/gravitas-security-skills.git "$REPO_DIR"
fi
cp -r "$REPO_DIR/skills/"* "$TARGET_DIR/"
echo "✅ All Gravitas & Security Skills installed!"
