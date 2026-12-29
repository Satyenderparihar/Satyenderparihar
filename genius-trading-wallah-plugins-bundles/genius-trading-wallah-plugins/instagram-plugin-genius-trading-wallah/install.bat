@echo off
echo Installing instagram-plugin-genius-trading-wallah...
mkdir "%USERPROFILE%\.gemini\config\plugins\instagram-plugin-genius-trading-wallah" 2>nul
xcopy /E /I /Y "%~dp0*" "%USERPROFILE%\.gemini\config\plugins\instagram-plugin-genius-trading-wallah\" >nul
echo Done!
