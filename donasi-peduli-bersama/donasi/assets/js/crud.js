/* ==========================================================
   crud.js - Modul CRUD generik untuk halaman admin (AdminLTE)
   Fitur: daftar, pencarian, filter, paginasi, tambah, ubah, hapus,
   aksi tambahan (verifikasi, setujui, dll) dan modal detail.
   ========================================================== */
const A = {
  toast(msg, ok = true) { $(document).Toasts('create', { class: ok ? 'bg-success' : 'bg-danger', title: ok ? 'Berhasil' : 'Gagal', body: msg, autohide: true, delay: 3000, position: 'bottomRight' }); },
  badge(s) {
    const m = { Aktif: 'success', Dibuka: 'success', Terbit: 'success', Terverifikasi: 'success', Disetujui: 'success', Draft: 'secondary', Selesai: 'secondary', Ditutup: 'secondary', Menunggu: 'warning', Ditolak: 'danger' };
    return `<span class="badge badge-${m[s] || 'light'}">${U.esc(s)}</span>`;
  },
  detail(title, html) { document.getElementById('detail-title').textContent = title; document.getElementById('detail-body').innerHTML = html; $('#modal-detail').modal('show'); },
  /* Pasang sesi admin, tombol keluar, dan nama pengguna. */
  boot() {
    const u = Auth.require('admin', '../login.html'); if (!u) return null;
    document.getElementById('who').textContent = u.nama;
    document.getElementById('logout').onclick = e => { e.preventDefault(); Auth.logout(); location.href = '../login.html'; };
    return u;
  }
};

function Crud(cfg) {
  const $$ = s => document.querySelector(s), PER = cfg.perPage || 8;
  let q = '', flt = '', page = 1, editId = null;
  const canAdd = cfg.canAdd !== false, canEdit = cfg.canEdit !== false, canDelete = cfg.canDelete !== false;
  const acts = cfg.actions || [];

  function rows() {
    let d = DB.all(cfg.name);
    if (q) { const s = q.toLowerCase(); d = d.filter(r => cfg.search.some(k => String(cfg.searchValue ? cfg.searchValue(r, k) : r[k] ?? '').toLowerCase().includes(s))); }
    if (flt && cfg.filter) d = d.filter(r => r[cfg.filter.key] === flt);
    return cfg.sort ? d.sort(cfg.sort) : d.sort((a, b) => b.id - a.id);
  }
  function actionCell(r) {
    const items = [];
    acts.forEach(a => { if (!a.show || a.show(r)) items.push(`<a class="dropdown-item ${a.cls || ''}" href="#" data-act="${a.id}" data-id="${r.id}">${a.label}</a>`); });
    if (canEdit) items.push(`<a class="dropdown-item" href="#" data-act="__edit" data-id="${r.id}">Edit</a>`);
    if (canDelete) items.push(`<div class="dropdown-divider"></div><a class="dropdown-item text-danger" href="#" data-act="__del" data-id="${r.id}">Hapus</a>`);
    return `<div class="dropdown"><button class="btn btn-sm btn-primary dropdown-toggle" data-toggle="dropdown" data-boundary="window">Aksi</button><div class="dropdown-menu dropdown-menu-right">${items.join('')}</div></div>`;
  }
  function render() {
    const d = rows(), pages = Math.max(1, Math.ceil(d.length / PER)); if (page > pages) page = pages;
    $$('#thead').innerHTML = '<tr><th style="width:48px">#</th>' + cfg.columns.map(c => `<th>${c.label}</th>`).join('') + '<th style="width:110px">Aksi</th></tr>';
    $$('#tbody').innerHTML = d.length ? d.slice((page - 1) * PER, page * PER).map((r, i) => `<tr><td>${(page - 1) * PER + i + 1}</td>${cfg.columns.map(c => `<td>${c.render(r)}</td>`).join('')}<td>${actionCell(r)}</td></tr>`).join('') : `<tr><td colspan="${cfg.columns.length + 2}" class="text-center text-muted py-4">Tidak ada data yang cocok.</td></tr>`;
    $$('#count').textContent = d.length + ' data';
    $$('#pager').innerHTML = Array.from({ length: pages }, (_, i) => `<li class="page-item ${i + 1 === page ? 'active' : ''}"><a class="page-link" href="#" data-p="${i + 1}">${i + 1}</a></li>`).join('');
  }
  /* ----- Form tambah/ubah ----- */
  function buildFields(vals) {
    $$('#fields').innerHTML = cfg.fields.map(f => {
      const v = vals[f.key] ?? '', col = f.col || (f.type === 'textarea' ? 12 : 6), id = 'f_' + f.key;
      let input;
      if (f.type === 'select') input = `<select class="form-control" id="${id}">${f.options.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
      else if (f.type === 'textarea') input = `<textarea class="form-control" id="${id}" rows="${f.rows || 4}">${U.esc(v)}</textarea>`;
      else input = `<input class="form-control" id="${id}" type="${f.type || 'text'}" value="${U.esc(v)}" ${f.min !== undefined ? 'min="' + f.min + '"' : ''} ${f.placeholder ? 'placeholder="' + f.placeholder + '"' : ''}>`;
      return `<div class="col-md-${col} form-group"><label for="${id}">${f.label}${f.required ? ' <span class="text-danger">*</span>' : ''}</label>${input}</div>`;
    }).join('');
  }
  function openForm(id) {
    editId = id; const vals = id ? DB.find(cfg.name, id) : (cfg.defaults ? cfg.defaults() : {});
    $$('#modal-title').textContent = (id ? 'Edit ' : 'Tambah ') + cfg.title;
    buildFields(vals); $$('#form-err').classList.add('d-none'); $('#modal').modal('show');
  }
  function collect() {
    const out = {}; let msg = '';
    cfg.fields.forEach(f => {
      const el = $$('#f_' + f.key); let v = el.value.trim();
      if (f.required && !v) msg = msg || `${f.label} wajib diisi.`;
      if (f.type === 'number') { if (v !== '' && (isNaN(+v) || (f.min !== undefined && +v < f.min))) msg = msg || `${f.label} harus berupa angka minimal ${f.min ?? 0}.`; v = v === '' ? 0 : +v; }
      out[f.key] = v;
    });
    if (!msg && cfg.validate) msg = cfg.validate(out) || '';
    return { out, msg };
  }
  $$('#form').addEventListener('submit', e => {
    e.preventDefault();
    const { out, msg } = collect();
    if (msg) { const b = $$('#form-err'); b.textContent = msg; b.classList.remove('d-none'); return; }
    if (editId) DB.update(cfg.name, editId, out); else DB.add(cfg.name, { ...out });
    $('#modal').modal('hide'); A.toast(editId ? 'Data berhasil diperbarui.' : 'Data berhasil ditambahkan.'); render(); if (cfg.onChange) cfg.onChange();
  });
  /* ----- Event ----- */
  $$('#tbody').addEventListener('click', e => {
    const a = e.target.closest('[data-act]'); if (!a) return; e.preventDefault();
    const r = DB.find(cfg.name, a.dataset.id), act = a.dataset.act;
    if (act === '__edit') return openForm(r.id);
    if (act === '__del') {
      if (!confirm('Hapus data ini? Tindakan ini tidak dapat dibatalkan.')) return;
      if (cfg.beforeDelete) cfg.beforeDelete(r);
      DB.remove(cfg.name, r.id); A.toast('Data dihapus.'); render(); if (cfg.onChange) cfg.onChange(); return;
    }
    const def = acts.find(x => x.id === act); if (def) { def.run(r, render); }
  });
  $$('#q').addEventListener('input', e => { q = e.target.value; page = 1; render(); });
  $$('#pager').addEventListener('click', e => { const p = e.target.dataset.p; if (p) { e.preventDefault(); page = +p; render(); } });
  if (cfg.filter) {
    const s = $$('#filter'); s.innerHTML = `<option value="">${cfg.filter.label}</option>` + cfg.filter.options.map(o => `<option>${o}</option>`).join('');
    s.addEventListener('change', e => { flt = e.target.value; page = 1; render(); });
  } else if ($$('#filter')) $$('#filter').remove();
  const add = $$('#btn-add'); if (add) { if (canAdd) add.onclick = () => openForm(null); else add.remove(); }
  render();
  return { render };
}
