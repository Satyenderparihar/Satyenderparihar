@echo off
echo Installing token-saved-plugin-genius-trading-wallah...
mkdir "%USERPROFILE%\.gemini\config\plugins\token-saved-plugin-genius-trading-wallah" 2>nul
xcopy /E /I /Y "%~dp0*" "%USERPROFILE%\.gemini\config\plugins\token-saved-plugin-genius-trading-wallah\" >nul
echo Done!
