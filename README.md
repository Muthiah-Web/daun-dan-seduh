# Daun & Seduh — Website Profil Artisan Matcha & Tea Bar

Website profil UMKM satu halaman (single-page) untuk **Daun & Seduh**, artisan matcha & tea bar di Cipondoh, Kota Tangerang. Dibangun dengan **HTML5, CSS3, dan JavaScript ES6 murni (vanilla)** — tanpa framework, tanpa proses build, tanpa backend — sehingga siap di-deploy sebagai situs statis di Vercel.

Arah visual: *Japanese Botanical Minimalist* — latar washi off-white dan pale moss, garis tepi tipis (hairline), sudut membulat lembut, tipografi Fraunces untuk heading dan Inter untuk isi.

## Struktur File

Tepat 4 file statis di root proyek:

```
.
├── index.html   # Struktur semantic HTML5 lengkap
├── style.css    # CSS variables, Grid/Flexbox, bento grid, transisi, media queries
├── script.js    # Data 10 produk, filter, varian, lightbox, scroll spy, drawer, validasi form
└── README.md    # Dokumentasi proyek
```

## Ringkasan Fitur Utama

- **Navbar sticky** dengan scroll spy otomatis; di layar < 900px berubah menjadi drawer hamburger (`aria-expanded`, tertutup otomatis saat tautan diklik atau tombol Escape ditekan).
- **Hero editorial** center-stacked dengan pill jam buka, dua tombol aksi, dan banner foto lebar.
- **Filosofi & Ritual Seduh**: tiga kartu langkah (Pilih Daun, Atur Suhu Air, Seduh Segar).
- **Katalog menu dinamis** dari array 10 produk di `script.js`:
  - Filter kategori (Semua, Matcha Series, Artisan Tea, Mochi & Dessert, Bundle & Tin).
  - Harga diformat `Intl.NumberFormat('id-ID')` (contoh: Rp32.000).
  - Badge "Favorit" (Hojicha Clay) dan indikator profil rasa 3 dimensi (Manis, Umami, Segar) berupa 5 titik.
  - Pemilih varian kondisional per kartu: chip suhu hanya jika `opsiSuhu.length > 0`, chip gula hanya jika `dukungGula === true`, dan catatan penyajian jika keduanya kosong.
  - Tombol **Pilih Menu** mengisi kolom pesan otomatis, menggulir halus ke formulir, lalu memfokuskan input Nama (jika masih kosong).
- **Galeri bento asimetris** dengan 6 foto, menyesuaikan menjadi 2 kolom/1 kolom di perangkat kecil.
- **Lightbox interaktif**: caption, nomor indeks (mis. 1 / 6), tombol Prev/Next/tutup, klik area gelap, Escape, dan panah keyboard kiri/kanan.
- **Lokasi**: Google Maps tersemat (lazy loading) dan kartu alamat & jadwal seduh.
- **Form draf pesanan** dengan validasi inline (tanpa `alert()`), kotak konfirmasi `.success-box`, serta sanitasi **`escapeHtml()`** untuk semua masukan pengguna sebelum dirender lewat `innerHTML`.
- **Fallback gambar**: setiap `<img>` memiliki handler `onerror` yang mengganti gambar dengan SVG data URI bernuansa pale moss bertuliskan "Daun & Seduh".
- Semua ikon berupa SVG inline; aksesibilitas dasar (skip link, fokus terlihat, ARIA, `prefers-reduced-motion`).

## Menjalankan Secara Lokal

Cukup buka `index.html` di browser, atau jalankan server statis apa pun, misalnya:

```bash
npx serve .
```

## Deploy ke Vercel

1. Unggah keempat file ke repositori Git (atau seret folder proyek ke dasbor Vercel).
2. Impor proyek di Vercel dengan preset **Other** — tanpa build command dan tanpa output directory khusus.
3. Deploy. Situs akan disajikan langsung dari root sebagai situs statis.

## Catatan

- Formulir hanya simulasi pratinjau sisi klien dan tidak mengirim data ke server.
- Data alamat, telepon, Instagram, dan email bersifat simulasi.
- Foto bersumber dari Pexels melalui URL langsung.
