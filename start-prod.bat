@echo off
title Lernz Academy Production Server
cd /d "%~dp0"

echo ===================================================
echo        LERNZ ACADEMY PRODUCTION SERVER
echo ===================================================
echo.
echo [1/3] Menyiapkan production build...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build gagal.
    pause
    exit /b %errorlevel%
)

echo [2/3] Membuka peramban ke http://localhost:3030...
start "" http://localhost:3030

echo [3/3] Menjalankan Next.js start pada port 3030...
echo Tekan Ctrl+C untuk menghentikan server.
echo.
call npx next start -p 3030

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Server terhenti dengan kode error %errorlevel%.
    pause
)
