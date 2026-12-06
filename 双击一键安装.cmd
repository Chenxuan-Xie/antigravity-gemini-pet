@echo off
chcp 65001 >nul
title Antigravity Gemini-chan Pet v4.0 Installer
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1"
echo.
pause
