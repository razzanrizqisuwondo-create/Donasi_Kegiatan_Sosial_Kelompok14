# Peduli Bersama - Situs Donasi dan Kegiatan Sosial (Kelompok 14)

Proyek kelompok: Desain UI/UX dan Prototype Web HTML.
Teknologi: HTML5, CSS3, JavaScript. Frontend memakai **Tailwind CSS**, backend (admin) memakai **AdminLTE (Bootstrap)**.

## Cara menjalankan
1. Pastikan terhubung ke internet (Tailwind, AdminLTE, font, dan foto dimuat lewat CDN).
2. Buka `index.html` di browser, atau jalankan server lokal: `python -m http.server 8000` lalu buka `http://localhost:8000`.
3. Tidak perlu server, database, atau instalasi. Data dummy ada di `assets/js/data.js` dan disimpan di localStorage browser.

## Akun demo
| Peran | Email | Kata sandi | Setelah login |
|---|---|---|---|
| Admin | admin@peduli.id | admin123 | Dashboard Admin (`admin/index.html`) |
| User | dewi@email.com | dewi123 | Akun Saya (`akun.html`) |
| User | user@peduli.id | user123 | Akun Saya (`akun.html`) |

Akun baru lewat halaman Daftar otomatis berperan sebagai user. Tombol "Reset data demo" ada di Dashboard Admin.

## Struktur
```
index.html            Landing page (carousel, promosi, video, statistik)
kampanye.html         Daftar kampanye (pencarian, filter, urutkan, paginasi)
detail-kampanye.html  Detail kampanye
donasi.html           Form donasi
kegiatan.html         Daftar kegiatan dan form pendaftaran relawan
berita.html           Daftar dan detail berita
tentang.html          Tentang kami, pengurus, kontak, dan form kirim pesan
login.html            Login user dan admin (beda halaman tujuan)
daftar.html           Pendaftaran akun
akun.html             Akun saya: ringkasan, riwayat donasi, edit profil
admin/                Backend AdminLTE: dashboard, kampanye, donasi, relawan, kegiatan, artikel, pesan masuk
assets/js/data.js     Data dummy, penyimpanan localStorage, autentikasi
assets/js/site.js     Navbar, footer, kartu (frontend)
assets/js/crud.js     Modul CRUD generik (admin)
```

## Kesesuaian dengan ketentuan
- Frontend: landing page (`index.html`), promosi gambar/video/teks, form (donasi, relawan, daftar, edit profil), carousel (`index.html`), login user (`login.html`).
- Backend: modul CRUD Kampanye, Kegiatan, dan Artikel (tambah, ubah, hapus). Halaman list dengan pencarian: Kampanye, Donasi, Relawan, Kegiatan, Artikel.
- Tailwind CSS untuk frontend, AdminLTE untuk backend.

## Aset gambar dan video
- Carousel, poster video, dan halaman Tentang Kami memakai gambar lokal `assets/img/s1.png` sampai `s3.png`. Video profil ada di `assets/video/profil.mp4`.
- Gambar kartu kampanye dan berita diambil dari picsum.photos (acak). Bila gagal dimuat, otomatis diganti gambar lokal `s1` sampai `s3`.
- Untuk memakai foto sendiri: simpan di `assets/img/` lalu ubah fungsi `U.foto` di `assets/js/data.js`.

## Deploy (GitHub Pages)
Unggah semua isi folder ke repository, lalu aktifkan Settings > Pages > Deploy from branch (main, folder root).

## Asal kode
Penggabungan dua versi: struktur, fitur, dan validasi dari versi pertama, serta aset gambar/video, halaman Tentang Kami, dan ide modul CRUD generik dari versi temanku (PeduliBersama_Kelompok14_v2).

## Catatan
- Login dan penyimpanan hanya simulasi untuk prototype: kata sandi disimpan apa adanya di localStorage dan tidak aman untuk produksi.
- Data tersimpan per browser, jadi tiap perangkat memiliki salinan sendiri.
