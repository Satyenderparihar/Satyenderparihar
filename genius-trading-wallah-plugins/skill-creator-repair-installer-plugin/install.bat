@echo off
setlocal
set "PLUGIN_NAME=skill-creator-repair-installer-plugin"
set "REPO_URL=https://github.com/Satyenderparihar/skill-creator-repair-installer-plugin.git"
set "TARGET_DIR=%USERPROFILE%\.gemini\config\plugins\%PLUGIN_NAME%"

echo Installing %PLUGIN_NAME%...
if not exist "%USERPROFILE%\.gemini\config\plugins" mkdir "%USERPROFILE%\.gemini\config\plugins"

if exist "%TARGET_DIR%\.git" (
    git -C "%TARGET_DIR%" pull --ff-only
) else (
    git clone --depth 1 "%REPO_URL%" "%TARGET_DIR%"
)

echo Installed %PLUGIN_NAME% to %TARGET_DIR%
endlocal
