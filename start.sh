#!/bin/bash

# Quick Start Script untuk Sistem Informasi Kendaraan

echo ""
echo "========================================"
echo "  Sistem Informasi Kendaraan"
echo "  Docker Quick Start"
echo "========================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "[ERROR] Docker tidak terinstall!"
    echo "Silahkan download dari: https://www.docker.com/products/docker-desktop"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "[ERROR] Docker Compose tidak terinstall!"
    exit 1
fi

echo "[OK] Docker dan Docker Compose terdeteksi"
echo ""

# Menu
show_menu() {
    echo "Pilih opsi:"
    echo "1. Start (Jalankan aplikasi)"
    echo "2. Stop (Hentikan aplikasi)"
    echo "3. Restart (Restart aplikasi)"
    echo "4. Logs (Lihat log)"
    echo "5. Status (Lihat status container)"
    echo "6. Clean (Hapus semua container dan volume)"
    echo "7. Exit (Keluar)"
    echo ""
}

# Start
start_app() {
    echo ""
    echo "[INFO] Menjalankan aplikasi..."
    docker-compose up -d
    if [ $? -ne 0 ]; then
        echo "[ERROR] Gagal menjalankan aplikasi"
        exit 1
    fi
    echo "[OK] Aplikasi berhasil dijalankan!"
    echo ""
    echo "Frontend: http://localhost:3000"
    echo "Backend API: http://localhost:5000"
    echo "MongoDB: mongodb://admin:password123@localhost:27017/"
    echo ""
}

# Stop
stop_app() {
    echo ""
    echo "[INFO] Menghentikan aplikasi..."
    docker-compose stop
    echo "[OK] Aplikasi berhasil dihentikan!"
}

# Restart
restart_app() {
    echo ""
    echo "[INFO] Merestart aplikasi..."
    docker-compose restart
    echo "[OK] Aplikasi berhasil direstart!"
}

# Logs
show_logs() {
    echo ""
    echo "[INFO] Menampilkan logs (tekan CTRL+C untuk keluar)..."
    echo ""
    docker-compose logs -f
}

# Status
show_status() {
    echo ""
    docker-compose ps
    echo ""
}

# Clean
clean_app() {
    echo ""
    echo "[WARNING] Ini akan menghapus semua container dan data!"
    read -p "Yakin ingin lanjut? (y/n): " confirm
    if [ "$confirm" = "y" ]; then
        docker-compose down -v
        echo "[OK] Semua container dan volume berhasil dihapus!"
    else
        echo "[CANCEL] Operasi dibatalkan"
    fi
}

# Main loop
while true; do
    show_menu
    read -p "Masukkan pilihan (1-7): " choice
    
    case $choice in
        1) start_app ;;
        2) stop_app ;;
        3) restart_app ;;
        4) show_logs ;;
        5) show_status ;;
        6) clean_app ;;
        7) echo "Terima kasih!"; exit 0 ;;
        *) echo "[ERROR] Pilihan tidak valid!" ;;
    esac
done
