@echo off
setlocal enabledelayedexpansion
set "DRY_RUN=0"
if /i "%~1"=="--dry-run" set "DRY_RUN=1"

echo ===================================================
echo  Genius Trading Wallah - All 9 Plugins Installer
echo ===================================================
set "DEST=%USERPROFILE%\.gemini\config\plugins"
if "%DRY_RUN%"=="0" (
    if not exist "%DEST%" mkdir "%DEST%"
)

for /d %%D in (*-plugin*) do (
    if exist "%%D\manifest.json" (
        if "%DRY_RUN%"=="1" (
            echo [DRY-RUN] Would install %%D to %DEST%\%%D
        ) else (
            echo [Installing] %%D ...
            xcopy /E /I /Y /Q "%%D" "%DEST%\%%D\" >nul
        )
    )
)

echo.
if "%DRY_RUN%"=="1" (
    echo [DRY-RUN] No files were modified.
) else (
    echo [OK] All plugins installed/updated in: %DEST%
)
pause
