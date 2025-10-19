# Platform TOEFL - Dashboard Admin

## Deskripsi

Platform TOEFL adalah **Sistem Manajemen Tes TOEFL** yang digunakan oleh pengelola untuk memantau aktivitas tes, mengelola pengguna, mengatur jadwal tes, dan mengelola hasil tes secara efisien. Dashboard admin ini memudahkan pengelola dalam memantau semua aktivitas dan status pengguna yang mengikuti tes TOEFL.

## Fitur

-   **Manajemen Pengguna**: Mengelola pengguna yang terdaftar (admin, instruktur, peserta).
-   **Laporan Tes**: Melihat laporan tes berdasarkan aktivitas peserta.
-   **Status Tes**: Memantau status tes seperti "Lulus", "Sedang Berlangsung", atau "Banned".
-   **Navigasi Sidebar**: Menu sidebar yang dapat diakses pada perangkat desktop dan mobile dengan menggunakan tombol hamburger untuk tampilan yang lebih bersih pada perangkat kecil.
-   **Responsive**: Desain responsif dengan tampilan yang baik di berbagai perangkat.
-   **CRUD untuk Pengguna**: Kemudahan menambah, mengedit, dan menghapus data pengguna.

## Teknologi yang Digunakan

-   **HTML5**: Struktur dasar web.
-   **CSS3**: Styling dengan **Flexbox** dan **Grid** untuk layout.
-   **Bootstrap 5**: Framework CSS untuk tampilan yang responsif dan elemen UI modern.
-   **jQuery**: Digunakan untuk interaksi dinamis dan manipulasi DOM.
-   **JavaScript**: Untuk logika interaktif seperti membuka dan menutup sidebar.
-   **Bootstrap Icons**: Ikon untuk navigasi dan elemen UI lainnya.
-   **DataTables**: Plugin untuk menampilkan tabel data dengan paging dan sorting.

## Instalasi

### Prasyarat

Pastikan sudah menginstal:

-   **Web Browser** (Chrome, Firefox, dll.)
-   **Text Editor** (VSCode, Sublime, Atom, dll.)

### Langkah-langkah

1. **Clone repositori ini ke lokal kamu**:

    ```bash
    git clone https://github.com/username/platform-toefl-dashboard.git
    ```

2. **Akses folder proyek:**:

    ```bash
    cd platform-toefl-dashboard
    ```

3. **Buka file index.html atau file lainnya di browser untuk melihat tampilan dashboard.**

    Jika menggunakan server lokal (untuk PHP atau backend lainnya):

    - **Jalankan server lokal seperti Live Server pada VSCode atau http-server untuk menampilkan file.**

## Struktur Folder

    /project-root
    ├── index.html       <- Halaman utama Dashboard Admin
    ├── login.html       <- Halaman login
    ├── register.html    <- Halaman register
    ├── users.html       <- Halaman Dashboard untuk mengelola users/pengguna
    ├── laporan_tes.html <- Halaman Dashboard untuk mengelola laporan hasil tes
    └── style.css       <- Custom CSS untuk styling
    └── script.js       <- Custom JavaScript untuk interaksi
    └── README.md       <- File ini

## 🚀 Cara Penggunaan

### 1. **Dashboard Admin**

Di bagian atas halaman, Anda akan menemukan navigasi utama yang mencakup menu-menu penting seperti:

-   **Dashboard**: Untuk melihat ringkasan dan laporan utama.
-   **Kelola Pengguna**: Untuk manajemen akun pengguna.
-   **Sesi Tes**: Untuk mengelola sesi dan jadwal tes.
-   **Soal Tes**: Untuk manajemen bank soal tes.
-   _dan menu-menu lainnya._

Pilih menu yang relevan untuk melihat berbagai laporan atau melakukan tugas manajemen yang diperlukan.

### 2. **Manajemen Pengguna**

| Aksi                | Deskripsi                                                                                |
| :------------------ | :--------------------------------------------------------------------------------------- |
| **Tambah Pengguna** | Klik tombol **Tambah** di kanan atas untuk menambahkan akun pengguna baru.               |
| **Edit Pengguna**   | Klik tombol **Edit** pada baris pengguna tertentu untuk memodifikasi informasi pengguna. |
| **Hapus Pengguna**  | Klik tombol **Delete** pada baris pengguna untuk menghapus akun secara permanen.         |

### 3. **Sidebar Responsif**

Desain antarmuka pengguna (UI) dirancang agar responsif:

-   **Layar Kecil (di bawah 768px)**: Sidebar secara _default_ disembunyikan. Akses sidebar dengan mengeklik **tombol hamburger** (☰) di kiri atas layar.
-   **Layar Besar**: Sidebar akan **selalu terlihat** untuk navigasi yang cepat.

---

## 📸 Screenshots

### Tampilan Dashboard Admin:

![Tampilan Dashboard](gambar/image.png)

### Tampilan Sidebar Responsif:

![Tampilan Sidebar](gambar/image2.png)

### Tampilan Halaman Kelola Pengguna:

![Tampilan Kelola Pengguna](gambar/image3.png)

### Tampilan Modal Tambah Pengguna:

![Modal Tambah Pengguna](gambar/image4.png)

### Tampilan Modal Detail Pengguna:

![Modal Detail Pengguna](gambar/image5.png)

---

## 📜 Lisensi

Proyek ini dilisensikan di bawah **MIT License**. Lihat file [LICENSE](LICENSE) untuk detail informasi selengkapnya.

---

## 📬 Kontak

Jika Anda memiliki pertanyaan, masukan, atau ingin memberikan umpan balik, jangan ragu untuk menghubungi saya melalui:

-   **Email**: [ibunu.nurdiyansa28@gmail.com](mailto:ibunu.nurdiyansa28@gmail.com)
-   **LinkedIn**: [https://www.linkedin.com/in/ibnu-nurdiyansa-906455203/](https://www.linkedin.com/in/ibnu-nurdiyansa-906455203/)

---
