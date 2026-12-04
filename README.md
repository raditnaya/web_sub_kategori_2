# 📝 Changelog & Riwayat Perubahan - CODECRAFT

Dokumen ini mencatat seluruh pembaruan, perbaikan fitur, dan penyesuaian antarmuka (*UI/UX*) yang telah diterapkan pada platform **CODECRAFT - Galeri & Developer Showcase Indonesia**.

---

## 🚀 Pembaruan Terbaru (Latest Updates)

### 1. 🔔 Sistem Notifikasi Interaktif
- **Pembaruan**: Ditambahkan komponen toast notifikasi otomatis setiap kali pengguna berhasil melakukan **Masuk/Login** sesi maupun setelah **Mengunggah Proyek Baru**.

### 2. 🖼️ Pratinjau Gambar Dinamis (Dropzone)
- **Pembaruan**: Kotak area unggah (*dropzone*) dengan teks *"Klik atau tarik file gambar ke sini"* akan otomatis hilang/sembunyi begitu gambar pratinjau berhasil dimuat.
- **Fitur Tambahan**: Tombol **"Ganti Gambar"** disematkan di bawah pratinjau untuk memudahkan penggantian file sebelum formulir disubmit.

### 3. ⚖️ Keseimbangan Tata Letak Form Unggah
- **Pembaruan**: Baris elemen **Kategori Proyek** dan **Teknologi / Framework Utama** disesuaikan menggunakan penyejajar vertikal grid Bootstrap (`align-items-end`) agar tampil seimbang dan proporsional pada layar desktop maupun mobile.

### 4. 🎛️ Perbaikan Posisi & Tampilan Tombol Detail
- **Pembaruan**: Tombol **"Detail"** pada card proyek di halaman Galeri kini diposisikan secara rapi di pojok kanan bawah card, lengkap dengan ikon navigasi panah (`<i class="bi bi-chevron-right"></i>`).

### 5. 🔗 Pengelolaan Tautan Repositori & Penghapusan Live Demo
- **Pembaruan**: 
  - Tombol **Live Demo** pada halaman detail proyek telah dihapus untuk menghindari tautan mati.
  - Ditambahkan kolom input **Link Repository GitHub / GitLab** pada halaman `unggah.html`.
  - Jika link repositori dikosongkan saat unggah, sistem otomatis mengarahkan tautan ke halaman pencarian repositori GitHub berdasarkan judul proyek.

### 6. 👥 Interaksi Tombol "Ikuti" Kreator
- **Pembaruan**: Tombol **"Ikuti"** pada halaman `kreator.html` kini bersifat interaktif (*toggle*). Ketika diklik, teks dan ikon berubah menjadi **"Sudah Mengikuti"** dengan perubahan warna tombol secara instan serta memunculkan notifikasi sukses.

---

## 📅 Riwayat Versi (*Version History*)

| Versi | Tanggal | Ringkasan Perubahan |
| :--- | :--- | :--- |
| **v1.2.0** | Maret 2026 | Penambahan toggle status ikuti kreator, perbaikan tata letak form unggah, dan integrasi notifikasi toast. |
| **v1.1.0** | Februari 2026 | Pembaruan sistem input repositori GitHub, perbaikan dropzone gambar pratinjau, dan pembersihan tautan demo. |
| **v1.0.0** | Januari 2026 | Rilis perdana platform CODECRAFT dengan arsitektur Multi-Page Application (MPA) & *LocalStorage* state. |