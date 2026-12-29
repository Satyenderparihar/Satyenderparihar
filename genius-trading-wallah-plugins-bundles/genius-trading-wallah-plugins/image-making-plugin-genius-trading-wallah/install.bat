@echo off
echo Installing image-making-plugin-genius-trading-wallah...
mkdir "%USERPROFILE%\.gemini\config\plugins\image-making-plugin-genius-trading-wallah" 2>nul
xcopy /E /I /Y "%~dp0*" "%USERPROFILE%\.gemini\config\plugins\image-making-plugin-genius-trading-wallah\" >nul
echo Done!
