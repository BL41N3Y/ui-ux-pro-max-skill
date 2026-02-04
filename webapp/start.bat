@echo off
REM UI/UX Pro Max Web App Startup Script for Windows

echo.
echo 🎨 UI/UX Pro Max Web App
echo ========================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
    echo.
)

REM Check Python availability
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Python is required but not installed.
    echo    Please install Python and try again.
    pause
    exit /b 1
)

REM Start the server
set PORT=3000
if not "%1"=="" set PORT=%1

echo 🚀 Starting web app on http://localhost:%PORT%
echo    Press Ctrl+C to stop
echo.

npm start
pause
