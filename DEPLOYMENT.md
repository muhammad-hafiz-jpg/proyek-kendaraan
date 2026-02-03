# 🚀 Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Code reviewed
- [ ] Dependencies updated
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] SSL certificates ready (if using HTTPS)
- [ ] Monitoring setup complete
- [ ] Backup strategy defined

---

## 1️⃣ Environment Setup

### Production .env
```env
# Frontend
PORT=80
API_URL=https://api.example.com

# Backend
FLASK_ENV=production
FLASK_DEBUG=0
MONGODB_URI=mongodb://username:password@mongodb-host:27017/kendaraan_db?authSource=admin

# Security
SECRET_KEY=your-secret-key-here
JWT_SECRET=your-jwt-secret-here
```

### Security Best Practices
```
✓ Use strong passwords
✓ Store secrets in environment variables
✓ Use HTTPS/SSL certificates
✓ Enable MongoDB authentication
✓ Restrict API access with API keys
✓ Implement rate limiting
✓ Use firewall rules
```

---

## 2️⃣ Docker Compose for Production

### Production Configuration
```yaml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    environment:
      NODE_ENV: production
      PORT: 80
      API_URL: https://api.example.com
    ports:
      - "80:80"
    restart: always
    depends_on:
      - backend

  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    environment:
      FLASK_ENV: production
      FLASK_DEBUG: 0
    ports:
      - "5000:5000"
    restart: always
    depends_on:
      - mongodb
    volumes:
      - logs:/app/logs

  mongodb:
    image: mongo:7.0-alpine
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}
    ports:
      - "27017:27017"
    restart: always
    volumes:
      - mongodb_data:/data/db
    healthcheck:
      test: echo 'db.runCommand("ping").ok' | mongosh localhost:27017/test --quiet
      interval: 30s
      timeout: 10s
      retries: 5

volumes:
  mongodb_data:
  logs:
```

---

## 3️⃣ Nginx Reverse Proxy (Optional)

### nginx.conf
```nginx
upstream frontend {
    server frontend:3000;
}

upstream backend {
    server backend:5000;
}

server {
    listen 80;
    server_name example.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name example.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # API Backend
    location /api/ {
        proxy_pass http://backend/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # CORS headers
        add_header 'Access-Control-Allow-Origin' '*' always;
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type' always;
        
        if ($request_method = 'OPTIONS') {
            return 204;
        }
    }

    # Cache static files
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

---

## 4️⃣ Deployment Steps

### Step 1: Prepare Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
sudo apt install docker.io docker-compose -y

# Add user to docker group
sudo usermod -aG docker $USER

# Start Docker
sudo systemctl start docker
sudo systemctl enable docker
```

### Step 2: Clone Project
```bash
# Clone repository
git clone https://github.com/username/proyek-kendaraan.git
cd proyek-kendaraan

# Or download zip and extract
unzip proyek-kendaraan.zip
cd proyek-kendaraan
```

### Step 3: Configure Environment
```bash
# Copy and edit .env
cp .env.example .env
nano .env

# Set production values
FLASK_ENV=production
FLASK_DEBUG=0
NODE_ENV=production
```

### Step 4: Build Images
```bash
# Build production images
docker-compose build

# Or with specific tags
docker-compose build --tag kendaraan:1.0.0
```

### Step 5: Start Services
```bash
# Start in background
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Step 6: Setup SSL Certificate (Optional)
```bash
# Using Let's Encrypt with Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get certificate
sudo certbot certonly --nginx -d example.com

# Certificates stored in /etc/letsencrypt/live/example.com/
```

---

## 5️⃣ Database Management

### Backup MongoDB
```bash
# Create backup
docker exec kendaraan_mongodb mongodump \
  --username admin \
  --password password123 \
  --authenticationDatabase admin \
  --out /backup/

# Copy backup to host
docker cp kendaraan_mongodb:/backup ./backup
```

### Restore MongoDB
```bash
# Copy backup to container
docker cp ./backup kendaraan_mongodb:/backup

# Restore
docker exec kendaraan_mongodb mongorestore \
  --username admin \
  --password password123 \
  --authenticationDatabase admin \
  /backup/
```

### Scheduled Backups
```bash
# Create backup script
cat > /home/user/backup.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/backups/mongo"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
docker exec kendaraan_mongodb mongodump \
  --username admin \
  --password password123 \
  --authenticationDatabase admin \
  --out $BACKUP_DIR/backup_$TIMESTAMP/
EOF

# Make executable
chmod +x /home/user/backup.sh

# Add to crontab (backup setiap hari jam 2 pagi)
0 2 * * * /home/user/backup.sh
```

---

## 6️⃣ Monitoring & Logging

### Health Checks
```bash
# Check frontend
curl -f http://localhost:3000 || exit 1

# Check backend
curl -f http://localhost:5000 || exit 1

# Check MongoDB
docker exec kendaraan_mongodb mongosh -u admin -p password123 --eval "db.adminCommand('ping')"
```

### Log Aggregation
```bash
# View all logs
docker-compose logs

# View specific service
docker-compose logs -f backend

# Save logs to file
docker-compose logs > logs.txt

# Real-time monitoring
watch -n 1 'docker-compose logs --tail 20'
```

### Resource Monitoring
```bash
# Monitor container resources
docker stats

# Memory usage
docker-compose exec backend free -h

# Disk usage
df -h
```

---

## 7️⃣ Scaling & Performance

### Load Balancing
```bash
# Run multiple backend instances
docker-compose up -d --scale backend=3

# Update nginx upstream
upstream backend {
    server backend_1:5000;
    server backend_2:5000;
    server backend_3:5000;
}
```

### Caching with Redis (Optional)
```yaml
redis:
  image: redis:7-alpine
  ports:
    - "6379:6379"
  restart: always
  volumes:
    - redis_data:/data

volumes:
  redis_data:
```

### Database Optimization
```javascript
// Create indexes in MongoDB
db.vehicles.createIndex({ "plat_nomor": 1 })
db.vehicles.createIndex({ "jenis": 1 })
db.vehicles.createIndex({ "merk": 1 })
db.vehicles.createIndex({ "created_at": -1 })
```

---

## 8️⃣ Security Hardening

### Network Security
```bash
# Setup firewall
sudo ufw enable
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS

# Block internal ports
sudo ufw deny 3000
sudo ufw deny 5000
sudo ufw deny 27017
```

### Docker Security
```bash
# Use read-only root filesystem
docker run --read-only ...

# Limit resources
docker run --memory="512m" --cpus="0.5" ...

# Non-root user
docker run --user nobody ...

# No privilege escalation
docker run --security-opt=no-new-privileges ...
```

### Application Security
```python
# Add API authentication
from flask_httpauth import HTTPBearerAuth

auth = HTTPBearerAuth()

@app.route('/api/kendaraan')
@auth.login_required
def get_vehicles():
    # Check API key
    if auth.current_user() != valid_key:
        abort(401)
    # Process request
```

---

## 9️⃣ CI/CD Pipeline (GitHub Actions)

### .github/workflows/deploy.yml
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build Docker images
        run: docker-compose build
      
      - name: Run tests
        run: docker-compose run --rm backend pytest
      
      - name: Push to registry
        run: |
          echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
          docker tag kendaraan:latest ${{ secrets.DOCKER_USERNAME }}/kendaraan:latest
          docker push ${{ secrets.DOCKER_USERNAME }}/kendaraan:latest
      
      - name: Deploy to server
        run: |
          mkdir -p ~/.ssh
          echo "${{ secrets.SSH_PRIVATE_KEY }}" > ~/.ssh/deploy_key
          chmod 600 ~/.ssh/deploy_key
          ssh -i ~/.ssh/deploy_key user@server 'cd ~/kendaraan && docker-compose pull && docker-compose up -d'
```

---

## 🔟 Troubleshooting Production

### Container Restart Loop
```bash
# Check logs
docker-compose logs -f backend

# Rebuild
docker-compose build --no-cache

# Clear dangling images
docker image prune -a
```

### High Memory Usage
```bash
# Monitor
docker stats

# Limit memory
docker-compose up -d --memory 512m

# Clear cache
docker system prune
```

### Database Connection Issues
```bash
# Test connectivity
docker exec kendaraan_backend nc -zv mongodb 27017

# Check MongoDB logs
docker-compose logs mongodb

# Restart MongoDB
docker-compose restart mongodb
```

### API Response Slow
```bash
# Check backend logs
docker-compose logs backend

# Monitor resources
docker stats backend

# Add database indexes
# See Database Optimization section
```

---

## 1️⃣1️⃣ Rollback Procedure

### Version Management
```bash
# Tag releases
git tag -a v1.0.0 -m "Production release v1.0.0"
git push origin v1.0.0

# Build specific version
docker build -t kendaraan:v1.0.0 .
```

### Rollback Steps
```bash
# Stop current version
docker-compose down

# Run previous version
docker-compose -f docker-compose.v1.0.0.yml up -d

# Verify
docker-compose ps
```

---

## 1️⃣2️⃣ Maintenance Tasks

### Regular Maintenance
```bash
# Weekly: Clean up unused containers
docker container prune -f

# Weekly: Update images
docker-compose pull

# Monthly: Update base images
docker pull node:18-alpine
docker pull python:3.11-slim
docker pull mongo:7.0-alpine

# Monthly: Backup database
# See Backup MongoDB section

# Quarterly: Security updates
docker-compose build --no-cache
```

---

## 📊 Performance Targets

| Metric | Target |
|--------|--------|
| API Response Time | < 200ms |
| Page Load Time | < 2s |
| Database Query | < 100ms |
| Server Uptime | 99.9% |
| Memory Usage | < 512MB |
| CPU Usage | < 50% |

---

## 🔗 Useful Links

- [Docker Documentation](https://docs.docker.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Let's Encrypt](https://letsencrypt.org/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [GitHub Actions](https://github.com/features/actions)

---

**Last Updated:** 2024-01-31
**Version:** 1.0.0
