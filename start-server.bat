@echo off
title Lernz Academy Development Server
cd /d "%~dp0"

echo ===================================================
echo             LERNZ ACADEMY SERVER
echo ===================================================
echo.
echo [1/3] Memeriksa dependensi...

if not exist "node_modules\" (
    echo Dependensi belum terpasang. Menjalankan npm install...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Gagal menginstal dependensi.
        pause
        exit /b %errorlevel%
    )
)

echo [2/3] Membuka peramban ke http://localhost:3030...
start "" http://localhost:3030

echo [3/3] Menjalankan server Next.js pada port 3030...
echo Tekan Ctrl+C untuk menghentikan server kapan saja.
echo.
call npx next dev -p 3030

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Server terhenti dengan kode error %errorlevel%.
    pause
)
