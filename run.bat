@echo off
setlocal
title Narayani Pizza House ^& Cafe - Dev Server
cd /d "%~dp0"

echo ==================================================
echo   Narayani Pizza House ^& Cafe
echo   Starting fresh local server on port 5174...
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/ and try again.
    echo.
    pause
    exit /b 1
)

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm.cmd was not found in PATH.
    echo Please reinstall Node.js and try again.
    echo.
    pause
    exit /b 1
)

if not exist "node_modules\" (
    echo Installing project dependencies for the first time...
    echo.
    call npm.cmd install
    if errorlevel 1 (
        echo.
        echo [ERROR] npm install failed. Check the messages above.
        echo.
        pause
        exit /b 1
    )
    echo.
)

if exist "node_modules\.vite\" (
    echo Clearing stale Vite cache...
    rmdir /s /q "node_modules\.vite" >nul 2>&1
)

echo Opening http://localhost:5174 in your default browser...
echo Press Ctrl+C in this window to stop the server.
echo.

call npm.cmd run dev -- --port 5174 --force --open
if errorlevel 1 (
    echo.
    echo [ERROR] Development server exited with an error.
    echo.
    pause
    exit /b 1
)

endlocal
