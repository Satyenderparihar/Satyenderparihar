#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
FONTS_SRC="$SKILL_ROOT/assets/fonts"
FONTS_DST="${DISPLAY_FONTS_DIR:-$HOME/.local/share/fonts/display-fonts}"
OS_NAME="$(uname -s 2>/dev/null || echo Unknown)"
UNAME_O="$(uname -o 2>/dev/null || echo Unknown)"

echo "=== 1. Checking & Installing Core CLI Tools ($OS_NAME / $UNAME_O) ==="
if [ "$UNAME_O" = "Android" ]; then
  for pkg_name in nodejs python git ffmpeg; do
    if ! command -v "${pkg_name%%js}" >/dev/null 2>&1; then
      if command -v pkg >/dev/null 2>&1; then
        pkg install -y "$pkg_name" || true
      fi
    fi
  done
elif [ "$OS_NAME" = "Darwin" ] && command -v brew >/dev/null 2>&1; then
  for formula in node python git ffmpeg; do
    command -v "$formula" >/dev/null 2>&1 || brew install "$formula" || true
  done
elif command -v apt-get >/dev/null 2>&1; then
  MISSING_APT=""
  command -v node >/dev/null 2>&1 || MISSING_APT="$MISSING_APT nodejs npm"
  command -v python3 >/dev/null 2>&1 || MISSING_APT="$MISSING_APT python3 python3-pip"
  command -v git >/dev/null 2>&1 || MISSING_APT="$MISSING_APT git"
  command -v ffmpeg >/dev/null 2>&1 || MISSING_APT="$MISSING_APT ffmpeg"
  if [ -n "$MISSING_APT" ]; then
    if [ "$(id -u)" -eq 0 ]; then
      DEBIAN_FRONTEND=noninteractive apt-get update -y && apt-get install -y $MISSING_APT || true
    elif command -v sudo >/dev/null 2>&1; then
      echo "Missing system packages:$MISSING_APT — run: sudo apt-get update && sudo apt-get install -y$MISSING_APT"
    else
      echo "Missing system packages:$MISSING_APT — install them with your package manager."
    fi
  fi
fi

echo "=== 2. Installing Node Video Tools (HyperFrames, Remotion, GSAP) ==="
export PATH="$HOME/.local/share/pnpm/bin:$PATH"
if command -v pnpm >/dev/null 2>&1; then
  pnpm add -g hyperframes remotion gsap || true
elif command -v npm >/dev/null 2>&1; then
  npm install -g pnpm >/dev/null 2>&1 || true
  npm install -g remotion gsap || true
else
  echo "Node/npm not found — skipping Node tools."
fi

echo "=== 3. Installing Python Video & Audio Tools (yt-dlp, edge-tts, auto-editor) ==="
if command -v python3 >/dev/null 2>&1; then
  python3 -m pip install --upgrade pip >/dev/null 2>&1 || true
  python3 -m pip install --upgrade yt-dlp auto-editor edge-tts || true
  if [ "$UNAME_O" != "Android" ]; then
    echo "=== 4. Installing Faster-Whisper & Piper TTS ==="
    python3 -m pip install --upgrade faster-whisper piper-tts || true
  else
    echo "=== 4. Android/Termux detected: installing SpeechRecognition fallback (skipping ctranslate2/faster-whisper wheel) ==="
    python3 -m pip install --upgrade SpeechRecognition || true
  fi
fi

echo "=== 5. Installing 25 Curated Display Fonts (Hindi, English, Nepali) ==="
if [ -d "$FONTS_SRC" ]; then
  mkdir -p "$FONTS_DST"
  cp -rf "$FONTS_SRC"/. "$FONTS_DST/"
  echo "Installed Display Fonts -> $FONTS_DST"
  if command -v fc-cache >/dev/null 2>&1; then
    fc-cache -f "$FONTS_DST" >/dev/null 2>&1 || true
    echo "Refreshed fontconfig cache."
  fi
else
  echo "Fonts source directory not found at $FONTS_SRC"
fi

echo "=== 6. Verified Tool Versions ==="
for tool in node npm python3 git ffmpeg ffprobe yt-dlp; do
  if command -v "$tool" >/dev/null 2>&1; then
    printf "  %-10s : %s\n" "$tool" "$("$tool" --version 2>/dev/null | head -n 1)"
  else
    printf "  %-10s : MISSING\n" "$tool"
  fi
done
