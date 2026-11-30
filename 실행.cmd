@echo off
setlocal
cd /d "%~dp0passage-lab"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22 or later is required.
  pause
  exit /b 1
)
node build.mjs
if errorlevel 1 (
  pause
  exit /b 1
)
echo Open http://127.0.0.1:5173 in your browser.
node dev.mjs
pause
