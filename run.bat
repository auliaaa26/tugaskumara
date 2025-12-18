@echo off
echo ========================================
echo    TINY THINKER - AUTO LAUNCHER
echo ========================================
echo.
echo Starting HTTP Server...
echo.

:: Jalankan server di background
start /B python -m http.server 8000

echo Waiting for server to start...
timeout /t 2 /nobreak >nul

echo Opening browser...
start http://localhost:8000

echo.
echo ✅ Server is running on http://localhost:8000
echo 📝 Press Ctrl+C in this window to stop the server
echo.

:: Tampilkan pesan dan tunggu
echo 🚀 Tiny Thinker is ready! Check your browser.
echo.
pause