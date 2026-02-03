@echo off
REM Quick Start Script untuk Sistem Informasi Kendaraan

echo.
echo ========================================
echo   Sistem Informasi Kendaraan
echo   Docker Quick Start
echo ========================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker tidak terinstall!
    echo Silahkan download dari: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker Compose tidak terinstall!
    pause
    exit /b 1
)

echo [OK] Docker dan Docker Compose terdeteksi
echo.

REM Menu
:menu
echo Pilih opsi:
echo 1. Start (Jalankan aplikasi)
echo 2. Stop (Hentikan aplikasi)
echo 3. Restart (Restart aplikasi)
echo 4. Logs (Lihat log)
echo 5. Status (Lihat status container)
echo 6. Clean (Hapus semua container dan volume)
echo 7. Exit (Keluar)
echo.

set /p choice="Masukkan pilihan (1-7): "

if "%choice%"=="1" goto start
if "%choice%"=="2" goto stop
if "%choice%"=="3" goto restart
if "%choice%"=="4" goto logs
if "%choice%"=="5" goto status
if "%choice%"=="6" goto clean
if "%choice%"=="7" goto exit_script
goto invalid

:start
echo.
echo [INFO] Menjalankan aplikasi...
docker-compose up -d
if %errorlevel% neq 0 (
    echo [ERROR] Gagal menjalankan aplikasi
    pause
    exit /b 1
)
echo [OK] Aplikasi berhasil dijalankan!
echo.
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:5000
echo MongoDB: mongodb://admin:password123@localhost:27017/
echo.
pause
goto menu

:stop
echo.
echo [INFO] Menghentikan aplikasi...
docker-compose stop
echo [OK] Aplikasi berhasil dihentikan!
pause
goto menu

:restart
echo.
echo [INFO] Merestart aplikasi...
docker-compose restart
echo [OK] Aplikasi berhasil direstart!
pause
goto menu

:logs
echo.
echo [INFO] Menampilkan logs (tekan CTRL+C untuk keluar)...
echo.
docker-compose logs -f
goto menu

:status
echo.
docker-compose ps
echo.
pause
goto menu

:clean
echo.
echo [WARNING] Ini akan menghapus semua container dan data!
set /p confirm="Yakin ingin lanjut? (y/n): "
if "%confirm%"=="y" (
    docker-compose down -v
    echo [OK] Semua container dan volume berhasil dihapus!
) else (
    echo [CANCEL] Operasi dibatalkan
)
pause
goto menu

:invalid
echo [ERROR] Pilihan tidak valid!
pause
goto menu

:exit_script
echo Terima kasih!
exit /b 0
