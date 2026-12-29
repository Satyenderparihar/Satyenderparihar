@echo off
echo Installing canva-plugin-genius-trading-wallah...
mkdir "%USERPROFILE%\.gemini\config\plugins\canva-plugin-genius-trading-wallah" 2>nul
xcopy /E /I /Y "%~dp0*" "%USERPROFILE%\.gemini\config\plugins\canva-plugin-genius-trading-wallah\" >nul
echo Done!
