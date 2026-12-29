import argparse
import os
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(r"D:\Antigravity\🎬 Downloaded Videos")


def detect_platform_folder(url: str) -> str:
    host = urlparse(url).netloc.lower()
    if "youtube.com" in host or "youtu.be" in host:
        return "📺 YouTube"
    if "instagram.com" in host:
        return "📸 Instagram"
    if "facebook.com" in host or "fb.watch" in host:
        return "📘 Facebook"
    if "twitter.com" in host or "x.com" in host:
        return "🐦 X-Twitter"
    if "tiktok.com" in host:
        return "🎵 TikTok"
    if "drive.google.com" in host:
        return "☁️ Google Drive"
    if "t.me" in host or "telegram.me" in host:
        return "✈️ Telegram"
    return "🌐 Other Videos"


def sanitize_name(name: str) -> str:
    cleaned = re.sub(r'[<>:"/\\|?*]+', "", name).strip()
    return cleaned[:80] if cleaned else "Untitled Video"


def main():
    parser = argparse.ArgumentParser(description="Download any video URL into organized emoji folders.")
    parser.add_argument("url", help="Video URL to download")
    parser.add_argument("--folder", help="Optional custom subfolder name", default=None)
    args = parser.parse_args()

    platform_folder = detect_platform_folder(args.url)
    target_dir = BASE_DIR / platform_folder
    if args.folder:
        target_dir = target_dir / sanitize_name(args.folder)

    target_dir.mkdir(parents=True, exist_ok=True)

    output_template = str(target_dir / "%(title).80s [%(id)s].%(ext)s")
    cmd = [
        "yt-dlp",
        "-f", "bv*+ba/b",
        "--merge-output-format", "mp4",
        "-o", output_template,
        args.url,
    ]

    print(f"Target Folder: {target_dir}")
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.stdout:
        print(result.stdout)
    if result.stderr:
        print(result.stderr, file=sys.stderr)

    # Fallback for public Telegram posts when yt-dlp returns nothing
    if ("t.me" in args.url or "telegram.me" in args.url) and "returned nothing" in (result.stderr or ""):
        import urllib.request
        embed_url = args.url.split("?")[0].rstrip("/") + "?embed=1&single=1"
        req = urllib.request.Request(embed_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            html = resp.read().decode("utf-8", errors="ignore")
        match = re.search(r'<video[^>]+src="([^"]+)"', html) or re.search(r'<source[^>]+src="([^"]+)"', html)
        if match:
            media_url = match.group(1).replace("&amp;", "&")
            post_id = args.url.rstrip("/").split("/")[-1]
            out_file = target_dir / f"Telegram_Video_{post_id}.mp4"
            urllib.request.urlretrieve(media_url, out_file)
            print(f"Downloaded via Telegram embed fallback: {out_file}")
            return
        print("No public video stream found on this Telegram post.", file=sys.stderr)
        sys.exit(1)

    if result.returncode != 0:
        print("Download failed. Ensure yt-dlp and ffmpeg are installed and the URL is accessible.", file=sys.stderr)
        sys.exit(result.returncode)
    print("Download completed successfully!")


if __name__ == "__main__":
    main()
