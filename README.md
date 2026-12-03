# CODECRAFT - Galeri & Developer Showcase Indonesia

**CODECRAFT** adalah platform Multi-Page Application (MPA) modern yang dirancang khusus sebagai wadah showcase portofolio proyek software, aplikasi web, tools open-source, dan karya teknologi buatan developer Indonesia. 

Aplikasi ini dibangun menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript (ES6+)** dengan tema visual *Dark Mode / IDE Aesthetic*.

---

## 🚀 Fitur Utama

- **Theme IDE Modern & Dark Mode**: Tampilan estetik ala *code editor* dengan skema warna dark mode (`#0d1117`), aksen Neon Cyan, dan font *monospace* (Fira Code).
- **Pencarian & Filter Instan (Real-time)**: Melakukan pencarian proyek berdasarkan judul, nama pengembang, atau *tech stack*, serta filter instan berdasarkan kategori (*Web App*, *Mobile App*, *CLI / Tools*).
- **Detail Proyek Dinamis (URL Routing)**: Menggunakan parameter query URL (`detail.html?id=X`) untuk menampilkan screenshot, deskripsi teknis, serta repositori kode.
- **Unggah Proyek dengan Pratinjau Drag & Drop**: Fitur unggah proyek baru yang mendukung fitur pratinjau gambar instan menggunakan `FileReader` API.
- **Manajemen Sesi & Sinkronisasi Data**: Seluruh data proyek baru dan sesi autentikasi pengguna tersimpan secara otomatis menggunakan `localStorage`.
- **Spotlight Developer**: Direktori untuk menampilkan profil pengembang software dan karya-karyanya.

---

## 📁 Struktur Folder Proyek

```text
codecraft-multipage/
├── css/
│   └── style.css       # Style kustom (IDE Aesthetic & Dark Mode)
├── js/
│   └── main.js         # Handler localStorage, state, dan logika autentikasi
├── index.html          # 1. Beranda (Hero section & Trending Projects)
├── galeri.html         # 2. Galeri Proyek (Pencarian & Filter)
├── detail.html         # 3. Detail Proyek Dinamis (Query URL Router)
├── kreator.html        # 4. Spotlight Developer Directory
├── unggah.html         # 5. Form Unggah Proyek Baru (Drag & Drop Screenshot)
├── masuk.html          # 6. Halaman Autentikasi / Login Sederhana
└── README.md           # Dokumentasi Proyek