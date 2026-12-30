/* ==========================================================
   site.js - Komponen bersama frontend (navbar, footer, kartu)
   ========================================================== */
const Site = {
  init(active) {
    document.getElementById('nav').innerHTML = this.nav(active);
    document.getElementById('footer').innerHTML = this.footer();
    const btn = document.getElementById('menu-btn'), menu = document.getElementById('menu-mobile');
    if (btn) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
    const out = document.querySelectorAll('[data-logout]');
    out.forEach(b => b.addEventListener('click', () => { Auth.logout(); location.href = 'index.html'; }));
  },
  nav(active) {
    const u = Auth.user();
    const items = [['index.html', 'Beranda', 'beranda'], ['kampanye.html', 'Kampanye', 'kampanye'], ['kegiatan.html', 'Kegiatan', 'kegiatan'], ['berita.html', 'Berita', 'berita'], ['tentang.html', 'Kontak', 'tentang'], ['akun.html', 'Akun Saya', 'akun']];
    const link = (h, t, k, cls = '') => `<a href="${h}" class="${cls} ${k === active ? 'text-brand font-bold' : 'text-slate-700 font-medium hover:text-brand'}">${t}</a>`;
    const desktop = items.map(i => link(...i)).join('');
    const mobile = items.map(i => link(i[0], i[1], i[2], 'block py-2')).join('');
    const auth = u
      ? `${u.role === 'admin' ? '<a href="admin/index.html" class="text-sm font-bold text-brand hover:underline">Dashboard Admin</a>' : ''}<button data-logout class="text-sm font-bold text-slate-500 hover:text-brand">Keluar</button>`
      : `<a href="login.html" class="rounded-lg border border-brand px-4 py-2 text-sm font-bold text-brand hover:bg-brand-soft">Masuk</a>`;
    return `<div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <a href="index.html" class="text-xl font-extrabold text-brand">Peduli Bersama</a>
      <nav class="hidden items-center gap-6 text-[15px] md:flex">${desktop}</nav>
      <div class="hidden items-center gap-3 md:flex">${auth}<a href="donasi.html" class="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-slate-900 hover:brightness-95">Donasi Sekarang</a></div>
      <button id="menu-btn" class="md:hidden rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" aria-label="Buka menu">Menu</button>
    </div>
    <div id="menu-mobile" class="hidden border-t border-slate-200 px-4 pb-4 md:hidden">${mobile}
      <div class="mt-2 flex items-center gap-3">${auth}<a href="donasi.html" class="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-slate-900">Donasi Sekarang</a></div></div>`;
  },
  footer() {
    return `<div class="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-slate-200 md:grid-cols-4">
      <div><div class="text-lg font-extrabold text-white">Peduli Bersama</div><p class="mt-2 text-slate-300">Platform donasi dan kegiatan sosial yang transparan.<br>Jl. Abdul Muis No. 1, Jakarta<br>info@peduli.id</p></div>
      <div><div class="font-bold text-white">Tautan cepat</div><ul class="mt-2 space-y-1"><li><a class="hover:underline" href="kampanye.html">Kampanye</a></li><li><a class="hover:underline" href="kegiatan.html">Kegiatan</a></li><li><a class="hover:underline" href="berita.html">Berita</a></li><li><a class="hover:underline" href="tentang.html">Tentang dan kontak</a></li></ul></div>
      <div><div class="font-bold text-white">Rekening resmi</div><p class="mt-2 text-slate-300">Bank Contoh xxx-xxx-xxxxx<br>a.n. Yayasan Peduli Bersama</p></div>
      <div><div class="font-bold text-white">Akun</div><ul class="mt-2 space-y-1"><li><a class="hover:underline" href="login.html">Masuk</a></li><li><a class="hover:underline" href="daftar.html">Daftar</a></li></ul></div>
    </div><div class="border-t border-white/10 py-4 text-center text-xs text-slate-400">&copy; 2026 Peduli Bersama. Prototype tugas proyek UI/UX.</div>`;
  },
  cardKampanye(c) {
    const p = U.persen(c.terkumpul, c.target), sisa = U.sisaHari(c.deadline);
    return `<article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <a href="detail-kampanye.html?id=${c.id}" class="relative block"><img src="${U.fotoKampanye(c)}" onerror="this.onerror=null;this.src='${U.lokal(c.id)}'" alt="${U.esc(c.judul)}" loading="lazy" class="h-44 w-full bg-brand-soft object-cover">
        <span class="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand">${U.esc(c.kategori)}</span></a>
      <div class="flex flex-1 flex-col gap-3 p-5">
        <a href="detail-kampanye.html?id=${c.id}" class="text-lg font-bold leading-snug hover:text-brand">${U.esc(c.judul)}</a>
        <div class="h-2 overflow-hidden rounded-full bg-slate-200"><div class="h-2 rounded-full bg-brand" style="width:${p}%"></div></div>
        <div class="flex justify-between text-sm text-slate-600"><span>Terkumpul <b>${U.rupiah(c.terkumpul)}</b></span><span>${c.status === 'Selesai' ? 'Selesai' : 'Sisa ' + sisa + ' hari'}</span></div>
        ${c.status === 'Selesai' ? '<span class="mt-auto rounded-lg bg-slate-100 py-2 text-center text-sm font-bold text-slate-500">Kampanye selesai</span>' : `<a href="donasi.html?id=${c.id}" class="mt-auto rounded-lg bg-accent py-2.5 text-center text-sm font-bold text-slate-900 hover:brightness-95">Donasi</a>`}
      </div></article>`;
  },
  cardKegiatan(a) {
    const d = new Date(a.tanggal + 'T00:00:00'), p = U.persen(a.terisi, a.kuota), penuh = a.terisi >= a.kuota;
    const tombol = a.status !== 'Dibuka' ? `<span class="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-500">${a.status}</span>` : penuh ? '<span class="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-500">Kuota penuh</span>' : `<a href="kegiatan.html?daftar=${a.id}#form-relawan" class="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-dark">Daftar</a>`;
    return `<article class="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div class="w-[72px] shrink-0 rounded-xl bg-brand-soft p-2 text-center text-brand"><div class="text-2xl font-extrabold leading-none">${d.getDate()}</div><div class="text-xs font-semibold uppercase">${d.toLocaleDateString('id-ID', { month: 'short' })}</div></div>
      <div class="min-w-[220px] flex-1"><h3 class="font-bold text-lg leading-snug">${U.esc(a.nama)}</h3><p class="text-sm text-slate-600">${U.esc(a.lokasi)} &middot; ${U.esc(a.jam)} WIB</p>
        <div class="mt-2 flex items-center gap-3"><div class="h-2 w-40 overflow-hidden rounded-full bg-slate-200"><div class="h-2 rounded-full bg-brand" style="width:${p}%"></div></div><span class="text-xs text-slate-600">${a.terisi} dari ${a.kuota} relawan</span></div></div>
      ${tombol}</article>`;
  },
  toast(msg, type = 'ok') {
    const t = document.createElement('div');
    t.setAttribute('role', 'status');
    t.className = 'fixed bottom-5 right-5 z-50 max-w-sm rounded-xl px-5 py-3 text-sm font-semibold shadow-lg ' + (type === 'ok' ? 'bg-brand text-white' : 'bg-red-600 text-white');
    t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3500);
  },
  err(id, msg) { const el = document.getElementById(id); if (el) { el.textContent = msg; el.classList.toggle('hidden', !msg); } }
};
