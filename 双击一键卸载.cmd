@echo off
chcp 65001 >nul
title Antigravity Gemini-chan Pet v4.0 Uninstaller
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0uninstall.ps1"
echo.
pause
