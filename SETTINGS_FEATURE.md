## 🎨 Fitur Settings Popup Background

### Deskripsi
Fitur settings ini memungkinkan pengguna untuk mengubah background aplikasi dengan dua cara:
1. **Preset Gradien**: 6 pilihan gradien warna yang menarik
2. **Custom RGBA**: Kontrol penuh dengan sistem RGBA (Red, Green, Blue, Alpha)

Pengaturan disimpan di **localStorage** sehingga preferensi pengguna akan tetap terjaga meskipun halaman di-refresh.

---

## ✨ Fitur Utama

### 1. **💾 Menyimpan Preferensi**
- Pengaturan background disimpan secara otomatis di browser (localStorage)
- Preferensi tetap tersimpan setelah refresh halaman atau menutup browser

### 2. **⚙️ Settings Button**
- Tombol lingkaran dengan icon ⚙️ di kanan bawah layar
- Fixed position sehingga selalu terlihat saat scroll
- Efek hover yang menarik dengan animasi scale

### 3. **🎯 Popup Modal**
- Tampilan popup di tengah layar dengan desain elegan
- Dapat ditutup dengan tombol X, tombol Batal, atau ESC
- Overlay semi-transparan saat modal dibuka

### 4. **🎨 Preset Gradien** (6 Pilihan)
- **Gradient 1**: Biru ke Ungu (default)
- **Gradient 2**: Ungu ke Pink
- **Gradient 3**: Pink ke Merah
- **Gradient 4**: Cyan ke Biru
- **Gradient 5**: Hijau ke Teal
- **Gradient 6**: Oranye ke Kuning

### 5. **🎨 Custom RGBA Color System**
Kontrol penuh atas warna dengan 4 parameter:

#### **R (Red)**
- Range: 0-255
- Slider untuk input cepat
- Number input untuk presisi

#### **G (Green)**
- Range: 0-255
- Slider untuk input cepat
- Number input untuk presisi

#### **B (Blue)**
- Range: 0-255
- Slider untuk input cepat
- Number input untuk presisi

#### **A (Alpha/Transparansi)**
- Range: 0-100%
- Slider untuk adjustment transparansi
- Percentage display untuk clarity

#### **Fitur RGBA**
- **Live Preview**: Melihat perubahan warna secara real-time
- **RGBA Display**: Menampilkan format RGBA yang sedang digunakan (misal: `rgba(100, 150, 200, 0.8)`)
- **Color Box**: Preview kotak besar untuk melihat hasil warna
- **Terapkan Button**: Menerapkan warna RGBA ke background

### 6. **Tombol Action**
- **Batal**: Membatalkan perubahan dan menutup modal
- **Reset**: Kembali ke pengaturan default (gradient-1 dengan RGBA biru penuh)
- **Simpan**: Menyimpan pengaturan ke localStorage

---

## 📝 Cara Penggunaan

### Menggunakan Preset Gradien
1. Klik tombol ⚙️ di kanan bawah
2. Pilih salah satu dari 6 gradien preset
3. Background langsung berubah (preview real-time)
4. Klik **Simpan** untuk menyimpan

### Menggunakan Custom RGBA
1. Klik tombol ⚙️ di kanan bawah
2. Pada bagian "Atau Buat Warna Kustom dengan RGBA"
3. Adjust nilai R, G, B dengan slider atau number input
4. Adjust Alpha untuk transparansi
5. Lihat preview di box preview
6. Klik **Terapkan Warna RGBA** untuk menerapkan ke background
7. Klik **Simpan** untuk menyimpan

### Input RGBA
- **Slider**: Geser untuk perubahan cepat
- **Number Input**: Klik dan ketik angka untuk presisi
- **Range Validasi**: Otomatis menyesuaikan jika nilai di luar range

---

## 📁 File yang Ditambahkan/Dimodifikasi

| File | Perubahan |
|------|-----------|
| `public/style.css` | Tambah CSS untuk modal, button, RGBA controls, slider styling |
| `public/settings.js` | Script lengkap untuk modal interaktivitas dan RGBA handling |
| `views/index.ejs` | HTML struktur button dan modal popup |

---

## 🔧 Teknologi yang Digunakan

| Teknologi | Fungsi |
|-----------|--------|
| **HTML5** | Struktur modal dan form RGBA |
| **CSS3** | Styling, gradient, animasi, responsive design |
| **JavaScript ES6+** | Interaktivitas, event handling, localStorage |
| **LocalStorage API** | Penyimpanan preferensi pengguna |
| **CSS Slider Styling** | Custom range input styling |

---

## ⌨️ Keyboard Shortcut
- **ESC**: Tekan untuk menutup modal popup

---

## 📱 Responsive Design
- **Desktop**: Tampilan normal dengan semua kontrol
- **Tablet**: Layout yang disesuaikan dengan ukuran layar
- **Mobile**: Ukuran button dan modal yang lebih kecil, button actions stacked

### Media Query Breakpoints
- Max-width: 600px - Layout mobile

---

## 💾 Data Storage

### LocalStorage Keys
- `selectedBackground`: Menyimpan preset gradient yang dipilih
- `selectedRgba`: Menyimpan custom RGBA color

### Storage Behavior
- Saat gradient dipilih: `selectedBackground` disimpan, `selectedRgba` dihapus
- Saat RGBA diterapkan: `selectedRgba` disimpan, `selectedBackground` diabaikan
- Default: Gradient-1 jika tidak ada penyimpanan sebelumnya

---

## 🎯 Contoh Penggunaan RGBA

### Warna Opaque (Solid)
```
RGB: 255, 0, 0
Alpha: 100%
Hasil: rgba(255, 0, 0, 1) → Merah solid
```

### Warna Semi-Transparent
```
RGB: 100, 150, 200
Alpha: 50%
Hasil: rgba(100, 150, 200, 0.5) → Biru 50% transparent
```

### Warna Sangat Transparent
```
RGB: 0, 0, 0
Alpha: 20%
Hasil: rgba(0, 0, 0, 0.2) → Hitam dengan 80% transparent
```

---

## 🎨 Warna Default RGBA
- **R (Red)**: 0
- **G (Green)**: 47
- **B (Blue)**: 255
- **A (Alpha)**: 100% (opaque)
- **Hasil**: `rgba(0, 47, 255, 1)` - Biru cerah

---

## ✅ Fitur Bonus

### Notifikasi
- Menampilkan pesan sukses saat settings disimpan
- Menampilkan pesan saat RGBA diterapkan
- Notifikasi auto-hide setelah 2 detik

### Validasi Input
- Nilai R, G, B: Auto-clamp ke 0-255
- Nilai Alpha: Auto-clamp ke 0-100
- NaN handling: Konversi otomatis ke nilai default

### Event Handling
- Click outside modal → close
- Modal button click → action sesuai fungsi
- ESC key → close modal
- Slider/number sync otomatis

---

Dibuat: 02 Februari 2026
Fitur: Settings Popup dengan RGBA Color System

