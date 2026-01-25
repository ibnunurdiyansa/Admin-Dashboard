# 📊 Admin Dashboard – Sistem Rekomendasi Menu Favorit

Project ini merupakan **Admin Dashboard berbasis HTML** yang dirancang untuk mengelola dan memvisualisasikan **Sistem Rekomendasi Menu Favorit Pelanggan** menggunakan pendekatan **K-Means Clustering**.

Dashboard ini fokus pada **tampilan UI/UX frontend**, tanpa backend, sebagai latihan dan prototype sistem rekomendasi.

---

## 🎯 Tujuan Project

- Membangun UI Admin Dashboard modern
- Mengimplementasikan Tailwind CSS & DaisyUI
- Menggunakan Alpine.js untuk interaksi ringan
- Menampilkan data statistik dan visualisasi chart
- Mensimulasikan sistem login admin
- Menyajikan struktur dashboard sistem rekomendasi

---

## 🧩 Teknologi yang Digunakan

- HTML5
- Tailwind CSS (Browser CDN)
- DaisyUI
- Alpine.js
- Chart.js
- Lucide Icons
- JavaScript (Vanilla)

---

## 📂 Struktur Project

```
/
├── login.html
├── index.html
├── data-pelanggan.html
└── README.md
```

---

## 🔐 Halaman Login (`login.html`)

Halaman login admin dengan fitur:

- Form email & password
- Validasi input menggunakan Alpine.js
- Tampilan modern dengan Tailwind + DaisyUI
- Simulasi login (tanpa backend)
- Desain clean & responsif

Validasi yang diterapkan:

- Email wajib diisi & format valid
- Password minimal 6 karakter

---

## 📊 Dashboard Utama (`index.html`)

Dashboard admin yang menampilkan ringkasan dan analisis sistem rekomendasi.

### ✨ Fitur Utama

#### 🔹 Navbar

- Toggle sidebar
- Notifikasi
- Dark mode toggle (UI)
- Dropdown profil admin

#### 🔹 Sidebar Menu

- Dashboard
- Master Data:
    - Data Pelanggan
    - Data Menu
    - Data Transaksi
- Analisis Data:
    - Normalisasi Data
    - Proses K-Means
    - Hasil Clustering
- Hasil Rekomendasi
- Laporan
- Pengaturan

#### 🔹 Statistik Cards

- Total Pelanggan
- Total Menu
- Jumlah Cluster
- Rekomendasi Aktif

#### 🔹 Visualisasi Data

- Pie Chart: Distribusi Cluster Pelanggan
- Bar Chart: Transaksi per Bulan  
  (Dibuat menggunakan Chart.js)

---

## 📈 Visualisasi dengan Chart.js

Chart yang digunakan:

- **Pie Chart** → Distribusi cluster pelanggan
- **Bar Chart** → Jumlah transaksi per bulan

Chart bersifat **dummy data** untuk kebutuhan tampilan UI.

---

## 🎨 UI & UX

- Responsive layout (desktop & mobile)
- Clean admin dashboard style
- Gradient background
- Hover animation pada card
- Custom scrollbar
- Konsisten warna dan ikon

---

## ▶️ Cara Menjalankan Project

1. Clone repository:
    ```bash
    git clone https://github.com/username/nama-repository.git
    ```
2. Buka file login.html di browser
3. Setelah login (simulasi), buka index.html

## 📸 Screenshots

### Tampilan halaman login

![login](gambar/login.png)

### Tampilan halaman dashboard

![dashboard](gambar/dashboard.png)

## 👤 Author

### Ibnu Nurdiyansa

Instagram: https://www.instagram.com/ibnu_nurdiyansa
