@echo off
setlocal
set "PLUGIN_NAME=android-plugin-genius-trading-wallah"
set "TARGET_DIR=%USERPROFILE%\.gemini\config\plugins\%PLUGIN_NAME%"
set "SCRIPT_DIR=%~dp0"

echo Installing %PLUGIN_NAME% (Genius Trading Wallah)...
if not exist "%TARGET_DIR%" mkdir "%TARGET_DIR%"

copy /Y "%SCRIPT_DIR%plugin.json" "%TARGET_DIR%\plugin.json" >nul
copy /Y "%SCRIPT_DIR%README.md" "%TARGET_DIR%\README.md" >nul
xcopy /E /I /Y "%SCRIPT_DIR%rules" "%TARGET_DIR%\rules" >nul
xcopy /E /I /Y "%SCRIPT_DIR%skills" "%TARGET_DIR%\skills" >nul

echo Installed to: %TARGET_DIR%
endlocal
