@echo off
setlocal
echo Running Hybrid Tech Video Editing Plugin - Smart Tools Installer...
python "%~dp0scripts\install_tools.py"
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Python not found or installer failed. Please ensure Python 3.10+ is installed.
    pause
    exit /b 1
)
pause
