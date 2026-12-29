@echo off
echo Installing video-making-plugin-genius-trading-wallah...
mkdir "%USERPROFILE%\.gemini\config\plugins\video-making-plugin-genius-trading-wallah" 2>nul
xcopy /E /I /Y "%~dp0*" "%USERPROFILE%\.gemini\config\plugins\video-making-plugin-genius-trading-wallah\" >nul
echo Done!
