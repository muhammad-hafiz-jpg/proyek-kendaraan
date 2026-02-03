# ⚡ Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Navigate to project
cd "d:\data hafiz\tugas\docker\proyek kendaraan"

# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose build

# View status
docker-compose ps
```

## 📍 URLs & Ports

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:3000 | 3000 |
| Backend API | http://localhost:5000 | 5000 |
| MongoDB | mongodb://admin:password123@localhost:27017 | 27017 |

## 🔌 Common API Endpoints

### Vehicles CRUD
```bash
# Get all
GET /api/kendaraan

# Get one
GET /api/kendaraan/{id}

# Create
POST /api/kendaraan

# Update
PUT /api/kendaraan/{id}

# Delete
DELETE /api/kendaraan/{id}

# Filter by type
GET /api/kendaraan/jenis/{type}
```

## 📁 Important Files

| File | Purpose |
|------|---------|
| `app.py` | Backend API (Python) |
| `server.js` | Frontend Server (Node.js) |
| `docker-compose.yml` | Container Orchestration |
| `.env` | Environment Variables |
| `README.md` | Documentation |
| `API_DOCUMENTATION.md` | API Reference |

## 🐳 Docker Commands

```bash
# List containers
docker ps -a

# View logs
docker logs container_name

# Enter container
docker exec -it container_name bash

# Stop container
docker stop container_name

# Remove container
docker rm container_name

# Remove volume
docker volume rm volume_name

# Clean unused resources
docker system prune
```

## 🗄️ MongoDB Commands

```bash
# Connect to MongoDB
mongosh mongodb://admin:password123@localhost:27017/

# List databases
show dbs

# Switch database
use kendaraan_db

# List collections
show collections

# Find all documents
db.vehicles.find()

# Find with filter
db.vehicles.find({ merk: "Toyota" })

# Insert document
db.vehicles.insertOne({ ... })

# Update document
db.vehicles.updateOne({ _id: ... }, { $set: { ... } })

# Delete document
db.vehicles.deleteOne({ _id: ... })

# Count documents
db.vehicles.countDocuments()
```

## 🧪 Testing Commands

### Create Test Data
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

### Get All Data
```bash
curl http://localhost:5000/api/kendaraan
```

### Delete Data
```bash
curl -X DELETE http://localhost:5000/api/kendaraan/{ID}
```

## 🔍 Troubleshooting Quick Fixes

### Container Won't Start
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Port Already in Use
```bash
# Find process
netstat -ano | findstr :3000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or change port in docker-compose.yml
```

### Can't Connect to API
```bash
# Check network
docker network ls

# Test connectivity
docker exec kendaraan_frontend curl http://backend:5000/
```

### MongoDB Connection Failed
```bash
# Check MongoDB
docker-compose logs mongodb

# Restart MongoDB
docker-compose restart mongodb
```

### View Logs
```bash
# All logs
docker-compose logs

# Specific service
docker-compose logs backend

# Follow logs
docker-compose logs -f backend

# Last 50 lines
docker-compose logs --tail 50
```

## 📝 Form Fields Reference

### Add/Edit Vehicle Form
- **Merk** (Required): Brand name
- **Model** (Required): Model name
- **Tahun** (Required): Year (1900-2100)
- **Plat Nomor** (Required): License plate (auto uppercase)
- **Jenis** (Required): Vehicle type (dropdown)
- **Warna** (Optional): Color
- **Harga** (Optional): Price in Rupiah

### Jenis Options
- Mobil Penumpang
- SUV
- Truk
- Bus
- Motor
- Sedan
- Minivan

## 🔐 Default Credentials

```
MongoDB:
  Username: admin
  Password: password123

Admin Panel: N/A
API Authentication: None (configure for production)
```

## 📊 Useful Queries

### MongoDB Queries
```javascript
// Find by year
db.vehicles.find({ tahun: 2022 })

// Find by multiple criteria
db.vehicles.find({ jenis: "Sedan", tahun: { $gte: 2020 } })

// Sort by harga descending
db.vehicles.find().sort({ harga: -1 })

// Count by type
db.vehicles.aggregate([
  { $group: { _id: "$jenis", count: { $sum: 1 } } }
])

// Find expensive vehicles
db.vehicles.find({ harga: { $gt: 400000000 } })

// Update multiple
db.vehicles.updateMany({ jenis: "Sedan" }, { $set: { warna: "Silver" } })

// Delete old vehicles
db.vehicles.deleteMany({ tahun: { $lt: 2000 } })
```

## 🔗 Environment Variables

```env
# Frontend
PORT=3000
API_URL=http://backend:5000

# Backend
FLASK_ENV=development
FLASK_DEBUG=1
MONGODB_URI=mongodb://mongodb:27017/

# MongoDB
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password123
MONGO_INITDB_DATABASE=kendaraan_db
```

## 📱 Frontend Routes

| Route | Purpose |
|-------|---------|
| `/` | Homepage - List all vehicles |
| `/tambah` | Add vehicle form |
| `/edit/:id` | Edit vehicle form |
| `/api/jenis/:type` | API - Filter by type |

## ⚙️ Backend Routes

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/` | API info |
| GET | `/api/kendaraan` | Get all |
| GET | `/api/kendaraan/:id` | Get by ID |
| POST | `/api/kendaraan` | Create |
| PUT | `/api/kendaraan/:id` | Update |
| DELETE | `/api/kendaraan/:id` | Delete |
| GET | `/api/kendaraan/jenis/:type` | Filter |

## 🎯 Common Tasks

### Add New Vehicle Type
1. Edit `views/tambah.ejs` and `views/edit.ejs`
2. Add new option to jenis select
3. Test form

### Change Ports
1. Edit `docker-compose.yml`
2. Rebuild: `docker-compose build`
3. Restart: `docker-compose up -d`

### Backup Database
```bash
docker exec kendaraan_mongodb mongodump \
  --username admin \
  --password password123 \
  --out /backup/
```

### Access MongoDB Shell
```bash
docker exec -it kendaraan_mongodb mongosh \
  -u admin \
  -p password123
```

### Check Container Health
```bash
docker-compose ps

# Should show:
# kendaraan_mongodb  Up (healthy)
# kendaraan_backend  Up (healthy)
# kendaraan_frontend Up (healthy)
```

## 📚 Documentation Files

| File | Content |
|------|---------|
| README.md | Main documentation |
| API_DOCUMENTATION.md | API reference |
| STRUCTURE.md | Project structure |
| TESTING.md | Testing guide |
| DEPLOYMENT.md | Production deployment |
| QUICK_REFERENCE.md | This file |

## 🆘 Support Commands

```bash
# Check Docker version
docker --version

# Check Docker Compose version
docker-compose --version

# Check Python version (in backend)
docker exec kendaraan_backend python --version

# Check Node version (in frontend)
docker exec kendaraan_frontend node --version

# Check MongoDB version
docker exec kendaraan_mongodb mongosh --version

# View system resources
docker stats

# Check network connectivity
docker network inspect kendaraan_kendaraan_network
```

## 🚨 Emergency Procedures

### Reset Everything
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

### Force Kill Containers
```bash
docker-compose kill
docker-compose down
```

### Clear All Data
```bash
docker-compose down -v  # -v removes volumes
```

### Clean Docker System
```bash
docker system prune -a  # Remove all unused images
docker volume prune     # Remove unused volumes
```

---

**Last Updated:** 2024-01-31
**Version:** 1.0.0
