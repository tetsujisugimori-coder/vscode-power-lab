@echo off
setlocal
if not exist "%~dp0index.html" (
  echo Please extract the entire ZIP before opening this file.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
