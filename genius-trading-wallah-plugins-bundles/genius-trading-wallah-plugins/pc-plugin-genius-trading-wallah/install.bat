@echo off
setlocal
set "TARGET=%USERPROFILE%\.gemini\config\plugins\duplicate-file-finder-plugin"
echo Installing Genius Trading Wallah - duplicate-file-finder-plugin to "%TARGET%"...
if not exist "%TARGET%" mkdir "%TARGET%"
xcopy /E /I /Y "%~dp0.claude-plugin" "%TARGET%\.claude-plugin" >nul
xcopy /E /I /Y "%~dp0skills" "%TARGET%\skills" >nul
copy /Y "%~dp0README.md" "%TARGET%\README.md" >nul
echo Done! Plugin installed at "%TARGET%".
pause
