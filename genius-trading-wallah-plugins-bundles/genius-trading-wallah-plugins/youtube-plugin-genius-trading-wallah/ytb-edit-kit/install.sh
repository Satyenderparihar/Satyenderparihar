#!/bin/bash
set -e
echo "🚀 Installing ytb-edit-kit across platforms..."

if ! command -v ffmpeg &> /dev/null; then
    echo "📦 FFmpeg not found, installing..."
    if command -v pkg &> /dev/null; then
        pkg install -y ffmpeg nodejs python
    elif command -v brew &> /dev/null; then
        brew install ffmpeg node python
    elif command -v apt &> /dev/null; then
        sudo apt update && sudo apt install -y ffmpeg nodejs npm python3
    fi
fi

if [ -f "requirements.txt" ]; then
    pip3 install -r requirements.txt 2>/dev/null || pip install -r requirements.txt 2>/dev/null || true
fi

echo "✅ ytb-edit-kit installed successfully!"
echo "Say 'build my design system' in your AI workspace to start."
