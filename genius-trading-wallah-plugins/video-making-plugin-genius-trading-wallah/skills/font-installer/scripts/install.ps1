# Windows One-Click Installer: Display Fonts + FFmpeg + Node + Python + Git + yt-dlp + Faster-Whisper + Remotion
$ErrorActionPreference = "Continue"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$SkillRoot = Split-Path -Parent $ScriptDir
$FontsSrc = Join-Path $SkillRoot "assets\fonts"
$FontsDst = Join-Path $env:USERPROFILE ".local\share\fonts\display-fonts"
$WinUserFonts = Join-Path $env:LOCALAPPDATA "Microsoft\Windows\Fonts"

Write-Host "=== 1. Checking & Installing Core Tools via winget ==="
$WingetPkgs = @(
  @{ Cmd = "node"; Id = "OpenJS.NodeJS.LTS" },
  @{ Cmd = "python"; Id = "Python.Python.3.12" },
  @{ Cmd = "git"; Id = "Git.Git" },
  @{ Cmd = "ffmpeg"; Id = "Gyan.FFmpeg" }
)
foreach ($p in $WingetPkgs) {
  if (-not (Get-Command $p.Cmd -ErrorAction SilentlyContinue)) {
    if (Get-Command winget -ErrorAction SilentlyContinue) {
      Write-Host "Installing $($p.Id)..."
      winget install --id $p.Id -e --silent --accept-package-agreements --accept-source-agreements
    }
  }
}

Write-Host "=== 2. Installing Python Tools (yt-dlp, faster-whisper, edge-tts, auto-editor, piper-tts) ==="
python -m pip install --upgrade pip
python -m pip install --upgrade yt-dlp faster-whisper auto-editor edge-tts piper-tts

Write-Host "=== 3. Installing Node Video Tools (pnpm, hyperframes, remotion, gsap) ==="
if (Get-Command npm -ErrorAction SilentlyContinue) {
  npm install -g pnpm
  pnpm add -g hyperframes remotion gsap
}

Write-Host "=== 4. Installing 25 Curated Display Fonts (English, Hindi, Nepali) ==="
if (Test-Path $FontsSrc) {
  New-Item -ItemType Directory -Force -Path $FontsDst | Out-Null
  Copy-Item -Path "$FontsSrc\*" -Destination $FontsDst -Recurse -Force
  New-Item -ItemType Directory -Force -Path $WinUserFonts | Out-Null
  Get-ChildItem -Path $FontsSrc -Recurse -Include *.ttf,*.otf,*.TTF | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination (Join-Path $WinUserFonts $_.Name) -Force
  }
  Write-Host "Installed Display Fonts -> $FontsDst & $WinUserFonts"
}

Write-Host "=== 5. Verified Versions ==="
foreach ($cmd in @("node", "npm", "python", "git", "ffmpeg", "ffprobe", "yt-dlp")) {
  $found = Get-Command $cmd -ErrorAction SilentlyContinue
  if ($found) { Write-Host "$cmd : OK ($($found.Source))" } else { Write-Host "$cmd : MISSING" }
}
