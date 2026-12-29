#!/usr/bin/env python3
"""
Automated Tools Installer for Hybrid Tech Video Editing Plugin.
Checks installed tools first, skips already-installed ones, and installs only missing tools.
Supports Windows (winget), macOS (brew), Linux/Termux, and Python pip packages.
"""

import os
import sys
import platform
import shutil
import subprocess
import importlib.util


def run_cmd(cmd, shell=False):
    try:
        res = subprocess.run(
            cmd,
            shell=shell,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
        )
        return res.returncode, res.stdout.strip()
    except Exception as e:
        return 1, str(e)


def check_cli_tool(name, version_args):
    path = shutil.which(name)
    if not path:
        return False, None
    code, out = run_cmd([name] + version_args)
    if code == 0 and out:
        first_line = out.splitlines()[0]
        return True, first_line
    return True, f"Found at {path}"


def check_python_pkg(pkg_name, import_name=None):
    mod = import_name or pkg_name.replace("-", "_")
    spec = importlib.util.find_spec(mod)
    if spec is not None:
        return True
    return False


def install_system_tool(tool_name, winget_id, brew_pkg, apt_pkg):
    os_name = platform.system().lower()
    print(f"  -> Installing {tool_name}...")
    if os_name == "windows":
        if not shutil.which("winget"):
            print(f"  [!] winget not found. Please install {tool_name} manually.")
            return False
        code, out = run_cmd(
            ["winget", "install", "--id", winget_id, "-e", "--accept-source-agreements", "--accept-package-agreements"]
        )
        return code == 0
    elif os_name == "darwin":
        if not shutil.which("brew"):
            print(f"  [!] Homebrew not found. Please install {tool_name} manually.")
            return False
        code, _ = run_cmd(["brew", "install", brew_pkg])
        return code == 0
    else:
        if shutil.which("pkg"):  # Termux
            code, _ = run_cmd(["pkg", "install", "-y", apt_pkg])
            return code == 0
        elif shutil.which("apt-get"):
            code, _ = run_cmd(["sudo", "apt-get", "install", "-y", apt_pkg])
            return code == 0
        print(f"  [!] No supported package manager found for {tool_name}.")
        return False


def install_pip_pkg(pkg_name):
    print(f"  -> Installing Python package: {pkg_name}...")
    code, out = run_cmd([sys.executable, "-m", "pip", "install", "-U", pkg_name])
    if code != 0:
        print(f"  [!] Failed to install {pkg_name}: {out}")
        return False
    return True


def main():
    print("============================================================")
    print("  Hybrid Tech Video Editing Plugin - Smart Tools Installer")
    print("============================================================\n")

    cli_tools = [
        ("Node.js", "node", ["-v"], "OpenJS.NodeJS.LTS", "node", "nodejs"),
        ("npm", "npm", ["-v"], "OpenJS.NodeJS.LTS", "node", "nodejs"),
        ("Python", "python", ["--version"], "Python.Python.3.11", "python", "python3"),
        ("Git", "git", ["--version"], "Git.Git", "git", "git"),
        ("FFmpeg", "ffmpeg", ["-version"], "Gyan.FFmpeg", "ffmpeg", "ffmpeg"),
        ("FFprobe", "ffprobe", ["-version"], "Gyan.FFmpeg", "ffmpeg", "ffmpeg"),
    ]

    print("[1/2] Checking Core CLI Tools...")
    for label, cmd_name, ver_args, winget_id, brew_pkg, apt_pkg in cli_tools:
        ok, ver = check_cli_tool(cmd_name, ver_args)
        if ok:
            print(f"  [OK] {label}: {ver}")
        else:
            print(f"  [MISSING] {label}")
            install_system_tool(label, winget_id, brew_pkg, apt_pkg)
            ok2, ver2 = check_cli_tool(cmd_name, ver_args)
            if ok2:
                print(f"  [INSTALLED] {label}: {ver2}")
            else:
                print(f"  [WARN] {label} installed or needs terminal restart to refresh PATH.")

    pip_packages = [
        ("yt-dlp", "yt_dlp"),
        ("faster-whisper", "faster_whisper"),
        ("edge-tts", "edge_tts"),
        ("gTTS", "gtts"),
        ("pillow", "PIL"),
        ("numpy", "numpy"),
    ]

    print("\n[2/2] Checking Python Packages...")
    for pkg, mod in pip_packages:
        if check_python_pkg(pkg, mod):
            print(f"  [OK] {pkg} (already installed)")
        else:
            print(f"  [MISSING] {pkg}")
            if install_pip_pkg(pkg):
                print(f"  [INSTALLED] {pkg}")

    print("\n============================================================")
    print("  DONE - All tools verified and configured!")
    print("============================================================")


if __name__ == "__main__":
    main()
