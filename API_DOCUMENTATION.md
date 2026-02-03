# 📡 API Documentation

## Base URL
```
http://localhost:5000
```

## Authentication
Saat ini tidak ada authentication yang diperlukan. Untuk production, tambahkan JWT tokens.

---

## 1. Home / Status Check

### Request
```http
GET /
```

### Response
```json
{
  "message": "API Informasi Kendaraan",
  "version": "1.0.0",
  "endpoints": {
    "GET": [
      "/api/kendaraan",
      "/api/kendaraan/<id>"
    ],
    "POST": [
      "/api/kendaraan"
    ],
    "PUT": [
      "/api/kendaraan/<id>"
    ],
    "DELETE": [
      "/api/kendaraan/<id>"
    ]
  }
}
```

---

## 2. Get All Vehicles

### Request
```http
GET /api/kendaraan
```

### Response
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
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "merk": "Honda",
      "model": "Civic",
      "tahun": 2023,
      "plat_nomor": "B 5678 ABC",
      "jenis": "Sedan",
      "warna": "Hitam",
      "harga": 350000000,
      "created_at": "2024-01-31T11:00:00",
      "updated_at": "2024-01-31T11:00:00"
    }
  ],
  "count": 2
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

---

## 3. Get Vehicle by ID

### Request
```http
GET /api/kendaraan/507f1f77bcf86cd799439011
```

### Response
```json
{
  "success": true,
  "data": {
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
}
```

### Error Responses

**Invalid ID:**
```json
{
  "success": false,
  "error": "ID tidak valid"
}
```

**Not Found:**
```json
{
  "success": false,
  "error": "Kendaraan tidak ditemukan"
}
```

---

## 4. Create New Vehicle

### Request
```http
POST /api/kendaraan
Content-Type: application/json

{
  "merk": "BMW",
  "model": "X1",
  "tahun": 2023,
  "plat_nomor": "B 9999 XYZ",
  "jenis": "SUV",
  "warna": "Silver",
  "harga": 650000000
}
```

### Response
```json
{
  "success": true,
  "message": "Kendaraan berhasil ditambahkan",
  "id": "507f1f77bcf86cd799439013"
}
```

### Error Responses

**Validation Error:**
```json
{
  "success": false,
  "error": "Field 'merk' diperlukan"
}
```

**Invalid Year:**
```json
{
  "success": false,
  "error": "Tahun harus berupa angka antara 1900-2100"
}
```

### Required Fields
- `merk` (String): Merk kendaraan
- `model` (String): Model kendaraan
- `tahun` (Integer): Tahun 1900-2100
- `plat_nomor` (String): Plat nomor
- `jenis` (String): Jenis kendaraan

### Optional Fields
- `warna` (String): Warna kendaraan
- `harga` (Integer): Harga dalam Rupiah

---

## 5. Update Vehicle

### Request
```http
PUT /api/kendaraan/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "warna": "Blue",
  "harga": 260000000
}
```

### Response
```json
{
  "success": true,
  "message": "Kendaraan berhasil diperbarui"
}
```

### Notes
- Dapat mengupdate partial fields
- Tetap dilakukan validasi pada field yang wajib
- Timestamp `updated_at` otomatis diupdate

### Error Responses

**Invalid ID:**
```json
{
  "success": false,
  "error": "ID tidak valid"
}
```

**Not Found:**
```json
{
  "success": false,
  "error": "Kendaraan tidak ditemukan"
}
```

**Empty Data:**
```json
{
  "success": false,
  "error": "Data tidak boleh kosong"
}
```

---

## 6. Delete Vehicle

### Request
```http
DELETE /api/kendaraan/507f1f77bcf86cd799439011
```

### Response
```json
{
  "success": true,
  "message": "Kendaraan berhasil dihapus"
}
```

### Error Responses

**Invalid ID:**
```json
{
  "success": false,
  "error": "ID tidak valid"
}
```

**Not Found:**
```json
{
  "success": false,
  "error": "Kendaraan tidak ditemukan"
}
```

---

## 7. Search Vehicles by Type (Jenis)

### Request
```http
GET /api/kendaraan/jenis/Sedan
```

### Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "merk": "Honda",
      "model": "Civic",
      "tahun": 2023,
      "plat_nomor": "B 5678 ABC",
      "jenis": "Sedan",
      "warna": "Hitam",
      "harga": 350000000,
      "created_at": "2024-01-31T11:00:00",
      "updated_at": "2024-01-31T11:00:00"
    }
  ],
  "count": 1
}
```

### Valid Jenis Values
- `Mobil Penumpang`
- `SUV`
- `Truk`
- `Bus`
- `Motor`
- `Sedan`
- `Minivan`

---

## 📌 General Error Responses

### Endpoint Not Found
```http
HTTP/1.1 404 Not Found
```
```json
{
  "success": false,
  "error": "Endpoint tidak ditemukan"
}
```

### Server Error
```http
HTTP/1.1 500 Internal Server Error
```
```json
{
  "success": false,
  "error": "Server error"
}
```

---

## 🔍 cURL Examples

### Get All Vehicles
```bash
curl -X GET http://localhost:5000/api/kendaraan
```

### Get Vehicle by ID
```bash
curl -X GET http://localhost:5000/api/kendaraan/507f1f77bcf86cd799439011
```

### Create Vehicle
```bash
curl -X POST http://localhost:5000/api/kendaraan \
  -H "Content-Type: application/json" \
  -d '{
    "merk": "Daihatsu",
    "model": "Xenia",
    "tahun": 2021,
    "plat_nomor": "B 1111 AAA",
    "jenis": "Mobil Penumpang",
    "warna": "Putih",
    "harga": 150000000
  }'
```

### Update Vehicle
```bash
curl -X PUT http://localhost:5000/api/kendaraan/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "warna": "Gold",
    "harga": 265000000
  }'
```

### Delete Vehicle
```bash
curl -X DELETE http://localhost:5000/api/kendaraan/507f1f77bcf86cd799439011
```

### Search by Type
```bash
curl -X GET http://localhost:5000/api/kendaraan/jenis/SUV
```

---

## 🔐 Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request berhasil |
| 201 | Created - Resource berhasil dibuat |
| 400 | Bad Request - Data tidak valid |
| 404 | Not Found - Resource tidak ditemukan |
| 500 | Internal Server Error - Error di server |

---

## 📝 Notes

1. Semua timestamp menggunakan ISO 8601 format
2. MongoDB ObjectId direturn sebagai string di API
3. CORS sudah enabled untuk cross-origin requests
4. Request body harus JSON dengan Content-Type: application/json
5. Semua response dibungkus dengan success flag untuk konsistensi

---

Last Updated: 2024-01-31
