# 🚗 Sistem Informasi Kendaraan

Aplikasi web modern untuk mengelola informasi kendaraan dengan arsitektur microservices menggunakan Docker.

## 📋 Fitur

- ✅ Tambah data kendaraan baru
- ✅ Lihat daftar semua kendaraan
- ✅ Edit informasi kendaraan
- ✅ Hapus data kendaraan
- ✅ Cari kendaraan secara real-time
- ✅ Filter kendaraan berdasarkan jenis
- ✅ Responsive design (mobile-friendly)
- ✅ REST API yang lengkap
- ✅ Containerized dengan Docker

## 🏗️ Arsitektur

```
┌─────────────────┐
│   Frontend      │ (Node.js + Express + EJS)
│   Port: 3000    │
└────────┬────────┘
         │ HTTP
         ↓
┌─────────────────┐
│   Backend       │ (Python + Flask)
│   Port: 5000    │
└────────┬────────┘
         │ Connection
         ↓
┌─────────────────┐
│   MongoDB       │
│   Port: 27017   │
└─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **Runtime:** Node.js 18
- **Framework:** Express.js
- **Template Engine:** EJS
- **HTTP Client:** Axios

### Backend
- **Runtime:** Python 3.11
- **Framework:** Flask
- **CORS:** Flask-CORS
- **Database Driver:** PyMongo

### Database
- **MongoDB 7.0** dengan authentication

### DevOps
- **Containerization:** Docker
- **Orchestration:** Docker Compose

## 📦 Struktur Direktori

```
proyek kendaraan/
├── app.py                      # Backend Flask
├── server.js                   # Frontend Express
├── package.json                # Node.js dependencies
├── requirements.txt            # Python dependencies
├── .env                        # Environment configuration
├── .gitignore                  # Git ignore file
├── docker-compose.yml          # Docker Compose config
├── Dockerfile.backend          # Docker image untuk backend
├── Dockerfile.frontend         # Docker image untuk frontend
├── public/
│   └── style.css              # CSS styling
├── views/
│   ├── index.ejs              # Halaman utama
│   ├── tambah.ejs             # Form tambah kendaraan
│   └── edit.ejs               # Form edit kendaraan
└── README.md                   # Dokumentasi
```

## 🚀 Cara Menjalankan

### Prerequisite
- Docker dan Docker Compose sudah terinstall
- Port 3000, 5000, dan 27017 tidak sedang digunakan

### Langkah 1: Clone/Download Project
```bash
cd "d:\data hafiz\tugas\docker\proyek kendaraan"
```

### Langkah 2: Buat file .env (jika belum ada)
```bash
# File sudah disediakan, tapi bisa dikonfigurasi sesuai kebutuhan
```

### Langkah 3: Run dengan Docker Compose
```bash
docker-compose up -d
```

Perintah ini akan:
- Mengunduh image MongoDB
- Build image Backend (Python)
- Build image Frontend (Node.js)
- Menjalankan ketiga service

### Langkah 4: Akses Aplikasi
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **MongoDB:** mongodb://admin:password123@localhost:27017/

### Melihat Logs
```bash
# Semua service
docker-compose logs -f

# Service spesifik
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f mongodb
```

### Stop Aplikasi
```bash
docker-compose down
```

### Stop dan Hapus Volume (Data)
```bash
docker-compose down -v
```

## 🔌 REST API Endpoints

### Backend API (Port 5000)

#### 1. Get Home
```http
GET /
```
Response: Informasi API dan list endpoints

#### 2. Get All Vehicles
```http
GET /api/kendaraan
```
Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "merk": "Toyota",
      "model": "Avanza",
      "tahun": 2022,
      "plat_nomor": "B 1234 XYZ",
      "jenis": "Mobil Penumpang",
      "warna": "Merah",
      "harga": 250000000,
      "created_at": "2024-01-31T10:30:00",
      "updated_at": "2024-01-31T10:30:00"
    }
  ],
  "count": 1
}
```

#### 3. Get Vehicle by ID
```http
GET /api/kendaraan/{id}
```

#### 4. Create New Vehicle
```http
POST /api/kendaraan
Content-Type: application/json

{
  "merk": "Honda",
  "model": "Civic",
  "tahun": 2023,
  "plat_nomor": "B 5678 ABC",
  "jenis": "Sedan",
  "warna": "Hitam",
  "harga": 350000000
}
```

#### 5. Update Vehicle
```http
PUT /api/kendaraan/{id}
Content-Type: application/json

{
  "warna": "Silver",
  "harga": 340000000
}
```

#### 6. Delete Vehicle
```http
DELETE /api/kendaraan/{id}
```

#### 7. Get Vehicles by Jenis
```http
GET /api/kendaraan/jenis/{jenis}
```

## 🗄️ MongoDB Collections

### vehicles Collection
```javascript
{
  "_id": ObjectId,
  "merk": String,              // Brand (required)
  "model": String,             // Model (required)
  "tahun": Integer,            // Year (required)
  "plat_nomor": String,        // License plate (required)
  "jenis": String,             // Type (required)
  "warna": String,             // Color (optional)
  "harga": Integer,            // Price (optional)
  "created_at": ISO Date,      // Created timestamp
  "updated_at": ISO Date       // Updated timestamp
}
```

## 🧪 Test dengan curl

```bash
# Get all vehicles
curl http://localhost:5000/api/kendaraan

# Create vehicle
curl -X POST http://localhost:5000/api/kendaraan \
  -H "Content-Type: application/json" \
  -d '{
    "merk": "Toyota",
    "model": "Avanza",
    "tahun": 2022,
    "plat_nomor": "B 1234 XYZ",
    "jenis": "Mobil Penumpang",
    "warna": "Merah",
    "harga": 250000000
  }'

# Get vehicle by ID
curl http://localhost:5000/api/kendaraan/{id}

# Update vehicle
curl -X PUT http://localhost:5000/api/kendaraan/{id} \
  -H "Content-Type: application/json" \
  -d '{"warna": "Silver"}'

# Delete vehicle
curl -X DELETE http://localhost:5000/api/kendaraan/{id}
```

## 🔧 Environment Variables

### .env Configuration
```env
# Frontend
PORT=3000
API_URL=http://backend:5000

# Backend
FLASK_ENV=development
FLASK_DEBUG=1
MONGODB_URI=mongodb://mongodb:27017/

# MongoDB (di docker-compose)
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password123
MONGO_INITDB_DATABASE=kendaraan_db
```

## 📝 Validasi Data

### Field Requirements
- **merk** (Wajib): Nama brand kendaraan
- **model** (Wajib): Model kendaraan
- **tahun** (Wajib): Tahun antara 1900-2100
- **plat_nomor** (Wajib): Format bebas, otomatis uppercase
- **jenis** (Wajib): Jenis kendaraan (Mobil Penumpang, SUV, Truk, Bus, Motor, Sedan, Minivan)
- **warna** (Opsional): Warna kendaraan
- **harga** (Opsional): Harga dalam Rupiah

## 🐛 Troubleshooting

### Kontainer tidak berjalan
```bash
# Check status
docker-compose ps

# Check logs
docker-compose logs
```

### MongoDB connection error
```bash
# Pastikan MongoDB container berjalan
docker-compose logs mongodb

# Restart MongoDB
docker-compose restart mongodb
```

### Frontend tidak bisa connect ke Backend
```bash
# Pastikan backend container berjalan
docker-compose logs backend

# Check network
docker network ls
docker network inspect kendaraan_kendaraan_network
```

### Port sudah terpakai
```bash
# Ganti port di docker-compose.yml atau gunakan override:
docker-compose -f docker-compose.yml -f docker-compose.override.yml up
```

## 📚 Dokumentasi Tambahan

### Development Mode
Untuk development dengan hot-reload:

```bash
# Frontend akan auto-reload pada perubahan file
# Backend akan auto-restart dengan Flask debug mode
docker-compose up -d
```

### Production Deployment
Untuk production, ubah di docker-compose.yml:
```yaml
backend:
  environment:
    FLASK_ENV: production
    FLASK_DEBUG: 0

frontend:
  environment:
    NODE_ENV: production
```

## 📄 Lisensi

MIT License - Bebas digunakan dan dimodifikasi

## 👤 Author

Hafiz 

---

**Happy Coding! 🚀**
