@echo off
setlocal
set "TARGET=%USERPROFILE%\.gemini\config\plugins\all-plugin-genius-trading-wallah"
echo Installing all-plugin-genius-trading-wallah to "%TARGET%"...
if not exist "%TARGET%" mkdir "%TARGET%"
xcopy /E /I /Y "%~dp0*" "%TARGET%\" >nul
echo Done! Plugin installed successfully.
pause
