const express = require('express');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = process.env.API_URL || 'http://localhost:5000';

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Helper function untuk API calls
async function apiCall(method, endpoint, data = null) {
    try {
        const config = {
            method,
            url: `${API_URL}${endpoint}`,
            headers: { 'Content-Type': 'application/json' }
        };
        
        if (data) {
            config.data = data;
        }
        
        const response = await axios(config);
        return response.data;
    } catch (error) {
        console.error(`API Error: ${error.message}`);
        throw error;
    }
}

// Routes
app.get('/', async (req, res) => {
    try {
        const response = await apiCall('GET', '/api/kendaraan');
        res.render('index', { 
            vehicles: response.data || [],
            message: null,
            error: null 
        });
    } catch (error) {
        res.render('index', { 
            vehicles: [], 
            message: null,
            error: 'Gagal mengambil data kendaraan' 
        });
    }
});

app.get('/tambah', (req, res) => {
    res.render('tambah', { error: null });
});

app.post('/tambah', async (req, res) => {
    try {
        const { merk, model, tahun, plat_nomor, jenis, warna, harga } = req.body;
        
        // Validasi
        if (!merk || !model || !tahun || !plat_nomor || !jenis) {
            return res.render('tambah', { 
                error: 'Semua field wajib diisi!' 
            });
        }
        
        const vehicleData = {
            merk,
            model,
            tahun: parseInt(tahun),
            plat_nomor: plat_nomor.toUpperCase(),
            jenis,
            warna: warna || '-',
            harga: harga ? parseInt(harga) : 0
        };
        
        await apiCall('POST', '/api/kendaraan', vehicleData);
        res.redirect('/?success=true');
    } catch (error) {
        res.render('tambah', { 
            error: 'Gagal menambahkan kendaraan' 
        });
    }
});

app.get('/edit/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const response = await apiCall('GET', `/api/kendaraan/${id}`);
        res.render('edit', { 
            vehicle: response.data,
            error: null 
        });
    } catch (error) {
        res.redirect('/?error=true');
    }
});

app.post('/edit/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { merk, model, tahun, plat_nomor, jenis, warna, harga } = req.body;
        
        // Validasi
        if (!merk || !model || !tahun || !plat_nomor || !jenis) {
            const response = await apiCall('GET', `/api/kendaraan/${id}`);
            return res.render('edit', { 
                vehicle: response.data,
                error: 'Semua field wajib diisi!' 
            });
        }
        
        const vehicleData = {
            merk,
            model,
            tahun: parseInt(tahun),
            plat_nomor: plat_nomor.toUpperCase(),
            jenis,
            warna: warna || '-',
            harga: harga ? parseInt(harga) : 0
        };
        
        await apiCall('PUT', `/api/kendaraan/${id}`, vehicleData);
        res.redirect('/?success=true');
    } catch (error) {
        res.redirect('/?error=true');
    }
});

app.post('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await apiCall('DELETE', `/api/kendaraan/${id}`);
        res.redirect('/?deleted=true');
    } catch (error) {
        res.redirect('/?error=true');
    }
});

app.get('/api/jenis/:jenis', async (req, res) => {
    try {
        const { jenis } = req.params;
        const response = await apiCall('GET', `/api/kendaraan/jenis/${jenis}`);
        res.json(response);
    } catch (error) {
        res.status(500).json({ success: false, error: 'Gagal mengambil data' });
    }
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { error: 'Terjadi kesalahan server' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', { error: 'Halaman tidak ditemukan' });
});

// Start server
app.listen(PORT, () => {
    console.log(`✓ Frontend server berjalan di http://localhost:${PORT}`);
    console.log(`✓ Terhubung ke API: ${API_URL}`);
});
