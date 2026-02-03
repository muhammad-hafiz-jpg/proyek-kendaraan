# 🧪 Testing Guide

## Pre-Testing Checklist

- [ ] Docker Desktop installed dan running
- [ ] Docker Compose terinstall
- [ ] Port 3000, 5000, 27017 kosong
- [ ] File `.env` sudah ada
- [ ] Minimal 2 GB RAM tersedia

---

## 1️⃣ Initial Setup Test

### Langkah 1: Jalankan Aplikasi
```bash
cd "d:\data hafiz\tugas\docker\proyek kendaraan"
docker-compose up -d
```

### Langkah 2: Tunggu Container Siap
```bash
# Check status
docker-compose ps

# Output diharapkan:
# NAME            STATUS
# kendaraan_mongodb     Up (healthy)
# kendaraan_backend     Up (healthy)
# kendaraan_frontend    Up (healthy)
```

### Langkah 3: Check Logs
```bash
# Check backend
docker-compose logs backend | tail -20

# Check frontend
docker-compose logs frontend | tail -20

# Check mongodb
docker-compose logs mongodb | tail -20
```

**Expected:**
- Backend: "Running on http://0.0.0.0:5000"
- Frontend: "Frontend server berjalan di http://localhost:3000"
- MongoDB: "Waiting for connections"

---

## 2️⃣ API Testing

### Test 1: Backend Health Check
```bash
curl http://localhost:5000/
```

**Expected Response:**
```json
{
  "message": "API Informasi Kendaraan",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

### Test 2: Get All Vehicles (Empty)
```bash
curl http://localhost:5000/api/kendaraan
```

**Expected Response:**
```json
{
  "success": true,
  "data": [],
  "count": 0
}
```

### Test 3: Create Vehicle
```bash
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
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Kendaraan berhasil ditambahkan",
  "id": "507f1f77bcf86cd799439011"  // Copy ID ini
}
```

### Test 4: Get Vehicles List
```bash
curl http://localhost:5000/api/kendaraan
```

**Expected Response:**
```json
{
  "success": true,
  "data": [ 
    // Vehicle yang baru ditambah
  ],
  "count": 1
}
```

### Test 5: Get Vehicle by ID
```bash
# Ganti {ID} dengan ID dari Test 3
curl http://localhost:5000/api/kendaraan/{ID}
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "_id": "{ID}",
    "merk": "Toyota",
    "model": "Avanza",
    ...
  }
}
```

### Test 6: Update Vehicle
```bash
# Ganti {ID} dengan ID dari Test 3
curl -X PUT http://localhost:5000/api/kendaraan/{ID} \
  -H "Content-Type: application/json" \
  -d '{
    "warna": "Silver",
    "harga": 260000000
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Kendaraan berhasil diperbarui"
}
```

### Test 7: Delete Vehicle
```bash
# Ganti {ID} dengan ID dari Test 3
curl -X DELETE http://localhost:5000/api/kendaraan/{ID}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Kendaraan berhasil dihapus"
}
```

### Test 8: Search by Type
```bash
# Buat vehicle dengan jenis "Sedan" dulu
curl -X POST http://localhost:5000/api/kendaraan \
  -H "Content-Type: application/json" \
  -d '{
    "merk": "Honda",
    "model": "Civic",
    "tahun": 2023,
    "plat_nomor": "B 5678 ABC",
    "jenis": "Sedan",
    "warna": "Hitam",
    "harga": 350000000
  }'

# Kemudian search
curl http://localhost:5000/api/kendaraan/jenis/Sedan
```

**Expected Response:**
```json
{
  "success": true,
  "data": [ 
    // Vehicles dengan jenis "Sedan"
  ],
  "count": 1
}
```

---

## 3️⃣ Frontend Testing

### Test 1: Access Main Page
```
URL: http://localhost:3000/
Expected: Homepage dengan list kendaraan (kosong jika belum ada data)
```

### Test 2: Add Vehicle via Frontend
```
1. Klik "➕ Tambah Kendaraan"
2. Isi form:
   - Merk: Toyota
   - Model: Avanza
   - Tahun: 2022
   - Plat Nomor: B 1234 XYZ
   - Jenis: Mobil Penumpang
   - Warna: Merah
   - Harga: 250000000
3. Klik "✅ Simpan"
```

**Expected:**
- Redirect ke homepage
- Vehicle tampil di list
- "Operasi berhasil dilakukan!" message

### Test 3: Search Vehicle
```
1. Di homepage, ketik di search box
2. Filter otomatis menampilkan hasil
```

**Expected:**
- Only matching vehicles displayed
- Live search without page reload

### Test 4: Edit Vehicle
```
1. Klik "✏️ Edit" pada vehicle
2. Ubah beberapa field (contoh: warna)
3. Klik "✅ Simpan Perubahan"
```

**Expected:**
- Redirect ke homepage
- Vehicle ter-update dengan nilai baru
- "Operasi berhasil dilakukan!" message

### Test 5: Delete Vehicle
```
1. Di homepage, klik "🗑️ Hapus"
2. Confirm dialog akan muncul
3. Klik OK
```

**Expected:**
- Vehicle dihapus dari list
- "Kendaraan berhasil dihapus!" message
- Redirect ke homepage

---

## 4️⃣ Database Testing

### Connect to MongoDB
```bash
# Dari host machine
mongosh mongodb://admin:password123@localhost:27017/

# Atau dari container
docker exec -it kendaraan_mongodb mongosh -u admin -p password123
```

### Database Commands
```javascript
// Lihat databases
show dbs

// Switch ke kendaraan_db
use kendaraan_db

// Lihat collections
show collections

// Query vehicles
db.vehicles.find()

// Count vehicles
db.vehicles.countDocuments()

// Lihat struktur document
db.vehicles.findOne()

// Search by merk
db.vehicles.find({ merk: "Toyota" })

// Update document
db.vehicles.updateOne(
  { _id: ObjectId("...") },
  { $set: { warna: "Gold" } }
)

// Delete document
db.vehicles.deleteOne({ _id: ObjectId("...") })
```

---

## 5️⃣ Error Testing

### Test 1: Invalid ID Format
```bash
curl http://localhost:5000/api/kendaraan/invalid-id
```

**Expected:**
```json
{
  "success": false,
  "error": "ID tidak valid"
}
```

### Test 2: Missing Required Fields
```bash
curl -X POST http://localhost:5000/api/kendaraan \
  -H "Content-Type: application/json" \
  -d '{
    "merk": "Toyota"
  }'
```

**Expected:**
```json
{
  "success": false,
  "error": "Field 'model' diperlukan"
}
```

### Test 3: Invalid Year
```bash
curl -X POST http://localhost:5000/api/kendaraan \
  -H "Content-Type: application/json" \
  -d '{
    "merk": "Toyota",
    "model": "Avanza",
    "tahun": 5000,
    "plat_nomor": "B 1234 XYZ",
    "jenis": "Mobil Penumpang"
  }'
```

**Expected:**
```json
{
  "success": false,
  "error": "Tahun harus berupa angka antara 1900-2100"
}
```

### Test 4: 404 Endpoint
```bash
curl http://localhost:5000/api/invalid-endpoint
```

**Expected:**
```json
{
  "success": false,
  "error": "Endpoint tidak ditemukan"
}
```

### Test 5: GET 404 Vehicle
```bash
curl http://localhost:5000/api/kendaraan/507f1f77bcf86cd799439999
```

**Expected:**
```json
{
  "success": false,
  "error": "Kendaraan tidak ditemukan"
}
```

---

## 6️⃣ Performance Testing

### Test Load Time
```bash
# Frontend
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:3000/

# Backend
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:5000/api/kendaraan
```

### Create curl-format.txt
```
    time_namelookup:  %{time_namelookup}\n
       time_connect:  %{time_connect}\n
    time_appconnect:  %{time_appconnect}\n
   time_pretransfer:  %{time_pretransfer}\n
      time_redirect:  %{time_redirect}\n
 time_starttransfer:  %{time_starttransfer}\n
                    ----------\n
         time_total:  %{time_total}\n
```

### Create Multiple Vehicles Test
```bash
# Create 10 vehicles
for i in {1..10}; do
  curl -X POST http://localhost:5000/api/kendaraan \
    -H "Content-Type: application/json" \
    -d "{
      \"merk\": \"Brand$i\",
      \"model\": \"Model$i\",
      \"tahun\": $((2020 + i)),
      \"plat_nomor\": \"B $i AAA\",
      \"jenis\": \"Mobil Penumpang\",
      \"warna\": \"Color$i\",
      \"harga\": $((200000000 + i * 10000000))
    }"
  sleep 0.5
done
```

---

## 7️⃣ Container Health Check

### Check Services Status
```bash
# All containers
docker-compose ps

# Container logs
docker-compose logs -f

# Container stats
docker stats
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific
docker-compose restart backend
docker-compose restart frontend
docker-compose restart mongodb
```

### Enter Container
```bash
# Backend container
docker exec -it kendaraan_backend bash

# Frontend container
docker exec -it kendaraan_frontend sh

# MongoDB container
docker exec -it kendaraan_mongodb bash
```

---

## 8️⃣ Network Testing

### Check Container Network
```bash
# Inspect network
docker network inspect kendaraan_kendaraan_network

# Test connectivity dari frontend ke backend
docker exec kendaraan_frontend curl http://backend:5000/

# Test connectivity dari backend ke mongodb
docker exec kendaraan_backend nc -zv mongodb 27017
```

---

## ✅ Testing Checklist

- [ ] Docker containers all running
- [ ] Frontend accessible at localhost:3000
- [ ] Backend accessible at localhost:5000
- [ ] MongoDB accessible at localhost:27017
- [ ] Create vehicle via API works
- [ ] Create vehicle via Frontend works
- [ ] Read/Get all vehicles works
- [ ] Read/Get by ID works
- [ ] Update vehicle works
- [ ] Delete vehicle works
- [ ] Search by type works
- [ ] Validation errors work correctly
- [ ] 404 errors handled properly
- [ ] Real-time search works
- [ ] Mobile responsive works
- [ ] Database persistence works
- [ ] Container health checks pass
- [ ] Logs show no errors

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F

# Or change port in docker-compose.yml
```

### Container Won't Start
```bash
# Check logs
docker-compose logs -f

# Rebuild image
docker-compose build --no-cache

# Restart
docker-compose restart
```

### MongoDB Connection Failed
```bash
# Check MongoDB status
docker-compose logs mongodb

# Verify credentials
docker exec kendaraan_mongodb mongosh -u admin -p password123

# Restart MongoDB
docker-compose restart mongodb
```

### Frontend Can't Connect to API
```bash
# Check API_URL in .env
cat .env

# Test from frontend container
docker exec kendaraan_frontend curl http://backend:5000/

# Check network
docker network inspect kendaraan_kendaraan_network
```

---

**Last Updated:** 2024-01-31
