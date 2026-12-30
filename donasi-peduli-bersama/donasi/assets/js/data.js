/* ==========================================================
   data.js - Data dummy, penyimpanan (localStorage), autentikasi
   Dipakai bersama oleh frontend dan backend (admin).
   ========================================================== */
const SEED = {
  users: [
    { id: 1, nama: 'Admin Peduli', email: 'admin@peduli.id', password: 'admin123', role: 'admin', wa: '081200000000', kota: 'Jakarta' },
    { id: 2, nama: 'Dewi Anggraini', email: 'dewi@email.com', password: 'dewi123', role: 'user', wa: '081200001111', kota: 'Jakarta' },
    { id: 3, nama: 'Dewi A.', email: 'user@peduli.id', password: 'user123', role: 'user', wa: '081200009999', kota: 'Bekasi' }
  ],
  pesan: [
    { id: 1, nama: 'Rizky Pratama', email: 'rizky@email.com', topik: 'Kerja sama', pesan: 'Halo, kami dari komunitas kampus ingin berkolaborasi untuk kegiatan bakti sosial. Bagaimana prosedurnya?', tanggal: '2026-12-26', status: 'Baru' }
  ],
  campaigns: [
    { id: 1, judul: 'Bantuan pendidikan anak yatim', foto: 'kampanye-pendidikan-anak-yatim.png', deskripsi: 'Bantu biaya pendidikan bagi anak yatim agar mereka dapat terus belajar.', target: 10000000, terkumpul: 6500000, kategori: 'Pendidikan', status: 'Aktif' },
    { id: 2, judul: 'Sembako untuk warga terdampak banjir', foto: 'kampanye-bantuan-banjir.png', deskripsi: 'Paket sembako untuk membantu warga yang terdampak banjir.', target: 15000000, terkumpul: 8200000, kategori: 'Bencana alam', status: 'Aktif' },
    { id: 3, judul: 'Renovasi mushola desa', foto: 'kampanye-renovasi-mushola.png', deskripsi: 'Renovasi mushola desa agar menjadi tempat ibadah yang layak.', target: 20000000, terkumpul: 17000000, kategori: 'Rumah ibadah', status: 'Aktif' },
    { id: 4, judul: 'Biaya pengobatan warga kurang mampu', foto: 'kampanye-pengobatan.png', deskripsi: 'Membantu biaya pengobatan warga kurang mampu.', target: 12000000, terkumpul: 5750000, kategori: 'Kesehatan', status: 'Aktif' },
    { id: 5, judul: 'Penanaman 1.000 pohon di bantaran sungai', foto: 'kampanye-penanaman-pohon.png', deskripsi: 'Menanam pohon di bantaran sungai untuk lingkungan yang lebih hijau.', target: 8000000, terkumpul: 4300000, kategori: 'Lingkungan', status: 'Aktif' },
    { id: 6, judul: 'Buku dan perpustakaan taman baca', foto: 'kampanye-taman-baca.png', deskripsi: 'Pengadaan buku dan perpustakaan untuk taman baca anak-anak.', target: 9000000, terkumpul: 5100000, kategori: 'Pendidikan', status: 'Aktif' }
  ],
  activities: [
    { id: 1, nama: 'Bakti sosial dan pembagian sembako', tanggal: '2027-01-04', jam: '08.00', lokasi: 'Balai Warga RW 05', kuota: 30, terisi: 18, status: 'Dibuka', deskripsi: 'Mengemas dan membagikan paket sembako untuk warga terdampak banjir. Relawan akan dibagi ke tim logistik, distribusi, dan dokumentasi.' },
    { id: 2, nama: 'Mengajar anak di taman baca', tanggal: '2027-01-10', jam: '09.00', lokasi: 'Taman Baca Melati', kuota: 20, terisi: 14, status: 'Dibuka', deskripsi: 'Belajar membaca, berhitung, dan mendongeng bersama anak-anak usia SD.' },
    { id: 3, nama: 'Bersih-bersih bantaran sungai', tanggal: '2027-01-17', jam: '07.00', lokasi: 'Kali Baru', kuota: 40, terisi: 25, status: 'Dibuka', deskripsi: 'Memungut sampah dan menyiapkan lahan untuk penanaman pohon.' },
    { id: 4, nama: 'Penyaluran bantuan beasiswa', tanggal: '2027-01-24', jam: '10.00', lokasi: 'Panti Asuhan Harapan', kuota: 10, terisi: 8, status: 'Dibuka', deskripsi: 'Mendampingi penyerahan bantuan beasiswa kepada anak-anak panti.' },
    { id: 5, nama: 'Donor darah bersama', tanggal: '2026-11-28', jam: '09.00', lokasi: 'Aula Kelurahan', kuota: 25, terisi: 22, status: 'Selesai', deskripsi: 'Kegiatan donor darah bekerja sama dengan PMI setempat.' }
  ],
  articles: [
    { id: 1, judul: 'Bakti sosial akhir tahun: 300 paket sembako untuk warga terdampak banjir', kategori: 'Kegiatan', tanggal: '2026-12-12', penulis: 'Admin Peduli', status: 'Terbit', foto: 'berita-bantuan-banjir.png', isi: 'Sebanyak 300 paket sembako disalurkan kepada warga terdampak banjir di tiga RW. Paket berisi beras, minyak goreng, mie instan, dan kebutuhan pokok lainnya.\n\nKegiatan ini melibatkan 40 relawan yang bekerja sejak pagi untuk mengemas dan mendistribusikan bantuan.' },
    { id: 2, judul: 'Laporan penggunaan dana November 2026', kategori: 'Laporan', tanggal: '2026-12-05', penulis: 'Admin Peduli', status: 'Terbit', foto: 'berita-laporan-dana.png', isi: 'Sepanjang November, donasi yang terkumpul disalurkan untuk empat program: pendidikan, bencana alam, rumah ibadah, dan kesehatan.\n\nRincian penerimaan dan pengeluaran tersedia untuk diperiksa oleh seluruh donatur.' },
    { id: 3, judul: 'Satu hari bersama anak-anak taman baca', kategori: 'Cerita relawan', tanggal: '2026-12-01', penulis: 'Dewi Anggraini', status: 'Terbit', foto: 'berita-taman-baca.png', isi: 'Hari Sabtu lalu saya ikut mengajar di Taman Baca Melati. Anak-anak sangat antusias membaca dan bercerita.\n\nPengalaman ini membuat saya ingin kembali lagi bulan depan.' },
    { id: 4, judul: 'Bersih-bersih bantaran sungai libatkan 40 relawan', kategori: 'Kegiatan', tanggal: '2026-11-27', penulis: 'Admin Peduli', status: 'Terbit', foto: 'berita-bersih-sungai.png', isi: 'Empat puluh relawan memungut sampah di sepanjang bantaran Kali Baru. Lahan yang bersih akan ditanami pohon pada kegiatan berikutnya.' },
    { id: 5, judul: 'Donasi renovasi mushola capai 85 persen', kategori: 'Laporan', tanggal: '2026-11-20', penulis: 'Admin Peduli', status: 'Terbit', foto: 'berita-renovasi-mushola.png', isi: 'Donasi untuk renovasi mushola desa telah mencapai 85 persen dari target. Pengerjaan atap dijadwalkan mulai bulan depan.' },
    { id: 6, judul: 'Catatan dari lapangan: bantuan banjir', kategori: 'Cerita relawan', tanggal: '2026-12-20', penulis: 'Admin Peduli', status: 'Draft', foto: 'berita6', isi: '[Draft] Catatan relawan dari posko pengungsian.' }
  ],
  volunteers: [
    { id: 1, nama: 'Dewi Anggraini', email: 'dewi@email.com', wa: '081200001111', kegiatanId: 1, peran: 'Logistik', alasan: 'Ingin berkontribusi untuk warga terdampak banjir.', status: 'Disetujui' },
    { id: 2, nama: 'Budi Santoso', email: 'budi@email.com', wa: '081200002222', kegiatanId: 2, peran: 'Pengajar', alasan: 'Suka mengajar anak-anak.', status: 'Menunggu' },
    { id: 3, nama: 'Rina Puspita', email: 'rina@email.com', wa: '081200003333', kegiatanId: 3, peran: 'Dokumentasi', alasan: 'Hobi fotografi.', status: 'Disetujui' },
    { id: 4, nama: 'Andi Kurniawan', email: 'andi@email.com', wa: '081200004444', kegiatanId: 1, peran: 'Konsumsi', alasan: 'Ingin membantu menyiapkan konsumsi.', status: 'Menunggu' },
    { id: 5, nama: 'Sari Maharani', email: 'sari@email.com', wa: '081200005555', kegiatanId: 4, peran: 'Pendamping', alasan: 'Pernah menjadi relawan panti.', status: 'Ditolak' }
  ],
  donations: [
    { id: 1, donatur: 'Dewi Anggraini', email: 'dewi@email.com', campaignId: 1, nominal: 100000, metode: 'QRIS', tanggal: '2026-12-12', status: 'Menunggu', pesan: 'Semoga bermanfaat.', anonim: false },
    { id: 2, donatur: 'Budi Santoso', email: 'budi@email.com', campaignId: 2, nominal: 250000, metode: 'Transfer bank', tanggal: '2026-12-12', status: 'Menunggu', pesan: '', anonim: false },
    { id: 3, donatur: 'Hamba Allah', email: 'anon@email.com', campaignId: 3, nominal: 500000, metode: 'Transfer bank', tanggal: '2026-12-11', status: 'Terverifikasi', pesan: 'Untuk mushola.', anonim: true },
    { id: 4, donatur: 'Rina Puspita', email: 'rina@email.com', campaignId: 1, nominal: 50000, metode: 'E-wallet', tanggal: '2026-12-10', status: 'Terverifikasi', pesan: '', anonim: false },
    { id: 5, donatur: 'Andi Kurniawan', email: 'andi@email.com', campaignId: 4, nominal: 75000, metode: 'QRIS', tanggal: '2026-12-10', status: 'Ditolak', pesan: '', anonim: false },
    { id: 6, donatur: 'Dewi Anggraini', email: 'dewi@email.com', campaignId: 2, nominal: 150000, metode: 'QRIS', tanggal: '2026-12-02', status: 'Terverifikasi', pesan: 'Semangat!', anonim: false },
    { id: 7, donatur: 'Dewi Anggraini', email: 'dewi@email.com', campaignId: 3, nominal: 50000, metode: 'E-wallet', tanggal: '2026-11-20', status: 'Terverifikasi', pesan: '', anonim: false }
  ]
};

/* ---------- Penyimpanan (localStorage) ---------- */
const DB = {
  P: 'pb_',
  init() {
    Object.keys(SEED).forEach(k => { if (!localStorage.getItem(this.P + k)) localStorage.setItem(this.P + k, JSON.stringify(SEED[k])); });
    const oldPhotos = {
      pendidikan1: 'kampanye-pendidikan-anak-yatim.png',
      banjir2: 'kampanye-bantuan-banjir.png',
      mushola3: 'kampanye-renovasi-mushola.png',
      obat4: 'kampanye-pengobatan.png',
      pohon5: 'kampanye-penanaman-pohon.png',
      buku6: 'kampanye-taman-baca.png'
    };
    const oldCategories = { Bencana: 'Bencana alam', Sosial: 'Rumah ibadah' };
    const campaigns = this.all('campaigns');
    const oldArticlePhotos = {
      berita1: 'berita-bantuan-banjir.png',
      berita2: 'berita-laporan-dana.png',
      berita3: 'berita-taman-baca.png',
      berita4: 'berita-bersih-sungai.png',
      berita5: 'berita-renovasi-mushola.png'
    };
    const articles = this.all('articles');
    let updated = false;
    campaigns.forEach(c => {
      if (oldPhotos[c.foto]) { c.foto = oldPhotos[c.foto]; updated = true; }
      if (oldCategories[c.kategori]) { c.kategori = oldCategories[c.kategori]; updated = true; }
    });
    if (updated) this.save('campaigns', campaigns);
    let articlesUpdated = false;
    articles.forEach(a => {
      if (oldArticlePhotos[a.foto]) {
        a.foto = oldArticlePhotos[a.foto];
        articlesUpdated = true;
      }
    });
    if (articlesUpdated) this.save('articles', articles);
  },
  all(k) { try { return JSON.parse(localStorage.getItem(this.P + k)) || []; } catch (e) { return []; } },
  save(k, d) { localStorage.setItem(this.P + k, JSON.stringify(d)); },
  find(k, id) { return this.all(k).find(x => x.id == id); },
  add(k, item) { const d = this.all(k); item.id = d.reduce((m, x) => Math.max(m, +x.id || 0), 0) + 1; d.push(item); this.save(k, d); return item; },
  update(k, id, patch) { this.save(k, this.all(k).map(x => x.id == id ? { ...x, ...patch } : x)); },
  remove(k, id) { this.save(k, this.all(k).filter(x => x.id != id)); },
  reset() { Object.keys(SEED).forEach(k => localStorage.removeItem(this.P + k)); localStorage.removeItem('pb_session'); this.init(); }
};
DB.init();

/* ---------- Autentikasi sederhana (hanya untuk prototype) ---------- */
const Auth = {
  user() { try { return JSON.parse(localStorage.getItem('pb_session')); } catch (e) { return null; } },
  login(email, password) {
    const u = DB.all('users').find(x => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
    if (!u) return null;
    localStorage.setItem('pb_session', JSON.stringify({ id: u.id, nama: u.nama, email: u.email, role: u.role }));
    return u;
  },
  register(data) {
    if (DB.all('users').some(x => x.email.toLowerCase() === data.email.trim().toLowerCase())) return { error: 'Email sudah terdaftar.' };
    DB.add('users', { nama: data.nama.trim(), email: data.email.trim(), wa: data.wa.trim(), password: data.password, role: 'user', kota: '' });
    return { ok: true };
  },
  logout() { localStorage.removeItem('pb_session'); },
  /* role: 'admin' | 'user' | undefined (cukup login). */
  require(role, loginUrl) {
    const u = this.user();
    if (!u || (role && u.role !== role)) { location.href = loginUrl + '?next=' + encodeURIComponent(location.pathname.split('/').pop()); return null; }
    return u;
  }
};

/* ---------- Utilitas ---------- */
const U = {
  rupiah: n => 'Rp ' + Number(n || 0).toLocaleString('id-ID'),
  tgl: d => { if (!d) return '-'; const t = new Date(d + 'T00:00:00'); return t.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); },
  sisaHari: d => Math.max(0, Math.ceil((new Date(d + 'T23:59:59') - new Date()) / 864e5)),
  persen: (a, b) => b ? Math.min(100, Math.round(a / b * 100)) : 0,
  lokal: id => `assets/img/s${(Number(id) || 0) % 3 + 1}.png`,
  foto: (seed) => `assets/img/esc${seed}.jpg`,
  fotoArtikel: foto => String(foto || '').endsWith('.png') ? `assets/img/${foto}` : U.foto(foto),
  fotoKampanye: c => `assets/img/${c.foto}`,
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  qs: k => new URLSearchParams(location.search).get(k),
  kampanye: id => DB.find('campaigns', id)
};
