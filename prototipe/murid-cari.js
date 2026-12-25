/* Layar murid 1 sampai 7: Beranda, Cari, Hasil, Halaman tentor, Langkah 1 dan 2, Ringkasan */

/* ---------- potongan yang dipakai berulang ---------- */
const cp = (a, h, on, c = '', x = '') => `<button class="cp ${c} ${on ? 'on' : ''}" data-a="${a}" aria-pressed="${!!on}" ${x}>${h}</button>`;
const cat = (ikon, isi, c = '') => `<div class="cat ${c}">${I(ikon)}<div>${isi}</div></div>`;
const bt = (a, ikon, j, x = '', c = '') => `<button class="bt ${c}" data-a="${a}">${ikon.startsWith('<') ? ikon : I(ikon)}<span><b>${j}</b>${x ? `<small>${x}</small>` : ''}</span>${I('kanan')}</button>`;
const ratingT = t => t.ul.length >= 3 || t.r ? `${BTG}<b>${t.r}</b> dari ${t.sesi} sesi` : `Tentor baru, ${t.sesi} sesi selesai`;
const BUKU = [[W_.mrh, W_.mas, '#fff', 96, 68], [W_.bir, W_.krem, '#4a1609', 87, 60], [W_.or, W_.mar, '#4a1609', 100, 72], [W_.mar, W_.or, '#fff', 90, 58], [W_.mas, W_.rst, '#4a1609', 94, 64], [W_.rst, W_.dd, '#fff', 84, 58]];
const tumpukan = (L = KELAS.filter(k => k.smt)) => `<div class="tmp">${L.map((k, i) => { const [a, b, c, w, h] = BUKU[i % 6], j = pengajar(k.id).length; return `<button class="bk0" data-a="matkul:${k.id}" style="--a:${a};--b:${b};--c:${c};width:${w}%;height:${h}px;margin-left:${[2, 8, 0, 6, 3, 10][i % 6]}%"><i></i><b>${k.n}</b><span>${j ? j + ' tentor' : 'belum ada'}</span><i></i></button>`; }).join('')}</div>`;
const kapanKosong = t => { const x = kosongDekat(t); return x ? `Kosong ${relatif(x)}, ${jam(x)}` : 'Jadwal minggu ini penuh'; };
const pita = (t, k, x = {}) => { const c = kelasT(t, k); return `<button class="pt" data-a="${x.a || `tentor:${t.id}:${c.k}`}" style="--w:${t.w}">${t.video && !x.ringkas ? `<span class="vdo">${I('video')}Video</span>` : ''}<span class="tx0"><strong>${t.n}</strong><span>${t.u}${sekampus(t) ? ', sekampus' : ''}</span><span class="kl"><b>${kelas(c.k).n}</b></span><span>${c.tag.join(', ')}</span><span class="nl">${ratingT(t)}</span>${x.ringkas ? '' : `<span class="nl">${VERIF}Nilai terverifikasi, minimal B+</span>${!S.pernahSesi ? `<span class="nl">${I('perisai')}Sesi pertama bergaransi</span>` : ''}`}<span class="hg">${x.harga || `${rp(c.h)} <small>per jam</small>`}</span><span class="ks">${x.kosong || kapanKosong(t)}${t.auto && !x.kosong ? '<br>Langsung diterima' : ''}</span></span><span class="ft"><img src="img/ta-${t.id}.webp" alt=""></span></button>`; };
const tiketBuka = t => { const b = t.buka; return `<button class="ptk" data-a="tentor:${t.id}:${b.k}:buka"><span class="tg"><small>${hari(b.mulai)}</small><b>${tgl(b.mulai)}</b><small>${jam(b.mulai)}</small></span><span><strong>${kelas(b.k).n}, kelas kelompok</strong>${pgl(t)}, ${b.d} menit, ${MODE[b.m].toLowerCase()}<em>${rp(b.h * b.d / 60)} per orang, sisa ${b.maks - b.isi} tempat</em></span></button>`; };

/* ---------- 1. Beranda ---------- */
/* yang paling mendesak tampil sebagai satu kartu pengingat */
const pengingat = () => {
  const L = [];
  for (const o of S.pesanan.filter(o => o.peran == 'm')) {
    const k = judulO(o), t = pgl(T(o.t));
    if (o.st == 'bayar') L.push([1, o.batasBayar, 'jam', `Bayar ${k} sebelum ${jam(o.batasBayar)}`, `${t} sudah menerima permintaanmu`, `detail:${o.id}`, 'merah']);
    if (o.laporan?.dari == 't' && !o.laporan.bantah && o.st != 'batal') L.push([1, o.laporan.batas, 'awas', `Bantah laporan sebelum ${hj(o.laporan.batas)}`, `${t} melaporkan kamu tidak hadir`, `bantah:${o.id}`, 'merah']);
    if (o.sisa1) L.push([1, o.mulai - JAMMS, 'orang', 'Tinggal kamu di kelas ini', `Pilih sebelum ${jam(o.mulai - JAMMS)}`, `tersisa:${o.id}`, 'merah']);
    if (o.usul?.dari == 't' && o.usul.st == 'tunggu') L.push([1, o.usul.batas, 'tanggal', `${t} minta pindah jadwal`, `Jawab sebelum ${hj(o.usul.batas)}`, `ubahjadwal:${o.id}`, 'merah']);
    if (o.st == 'batal' && o.oleh == 't' && !o.lihat) L.push([2, 0, 'tanggal', `${t} membatalkan ${k}`, o.pilihan ? 'Pilih tentor pengganti atau uang kembali' : 'Uangmu kembali penuh', `detail:${o.id}`, 'merah']);
    if (o.st == 'ditahan' && awalHari(o.mulai) == awalHari(S.kini) && !o.usul) L.push([3, o.mulai, o.m == 'o' ? 'video' : 'pin', `${k} hari ini, ${jam(o.mulai)}`, o.m == 'o' ? 'Online di aplikasi' : o.tempat, `detail:${o.id}`, 'kuning']);
    if (['tolak', 'lewat'].includes(o.st) && !o.lihat) L.push([4, 0, 'jam', `Permintaan ${k} ${o.st == 'tolak' ? 'ditolak' : 'kedaluwarsa'}`, 'Lihat tentor lain yang bisa', `detail:${o.id}`, 'kuning']);
  }
  return L.sort((a, b) => a[0] - b[0] || a[1] - b[1])[0];
};
const kartuIngat = () => { const p = pengingat(); return p ? `<button class="ingat ${p[6]}" data-a="ke:${p[5]}">${I(p[2])}<span><b>${p[3]}</b>${p[4]}</span>${I('kanan')}</button>` : ''; };
const kelasBerikut = () => S.pesanan.filter(o => o.peran == 'm' && o.st == 'ditahan' && selesaiO(o) > S.kini).sort((a, b) => a.mulai - b.mulai)[0];
const adaBaru = () => S.notif.some(n => !n.baca && n.mode == S.mode);
L('beranda', {
  akar: 1, tab: 'beranda', tempat: 'kamar', h: 430, x: 196, s: .86, pose: () => pengingat()?.[6] == 'merah' ? 'surat' : 'sapa',
  dunia: () => Dunia.waktu(S.kini),
  atas: () => { const o = kelasBerikut(); return `<h1 class="judul0">${S.akun ? 'Halo, ' + aman(S.aku.nama.split(' ')[0]) : 'Halo'}</h1><div class="kanan0">${S.akun ? `${S.tentor ? `<button class="blt" data-a="gantiMode" aria-label="Pindah ke mode Mengajar">${I('tukar')}</button>` : ''}<button class="blt lnc ${adaBaru() ? 'ada' : ''}" data-a="ke:notifikasi" aria-label="Notifikasi">${I('lonceng')}</button>${S.tentor ? '' : `<button data-a="tab:profil" aria-label="Profil">${foto('nadia')}</button>`}` : `<button class="tb sdg" data-a="ke:masuk">Masuk</button>`}</div>${o ? `<button class="catat" data-a="ke:detail:${o.id}"><small>Kelas berikutnya</small><b>${relatif(o.mulai) == 'besok' ? 'Besok' : relatif(o.mulai) == 'hari ini' ? 'Hari ini' : hari(o.mulai)}, ${jam(o.mulai)}</b><span>${judulO(o)} dengan ${pgl(T(o.t))}, ${MODE[o.m].toLowerCase()}</span></button>` : ''}`; },
  isi: () => {
    const kampusAda = ADATENTOR.includes(S.aku.kampus);
    const ajak = S.tentor || S.ajar.langkah > 3 ? '' : `<button class="ajak" data-a="ke:mulaiajar"><span><b>Nilaimu bagus? Coba mengajar</b>Bantu teman belajar, dapat penghasilan.<br><u>Lihat caranya</u></span><i class="gm" data-g="semangat"></i></button>`;
    if (!kampusAda) return `${kartuIngat()}<h2>Belum ada tentor di kampusmu</h2><p class="s">Sementara ini, kamu bisa belajar online dengan tentor kampus lain.</p>${S.kabari ? cat('cek', `<b>Siap</b>Kami kirim email saat ada tentor di ${aman(S.aku.kampus)}.`) : `<button class="tb pucat" style="margin-top:16px" data-a="kabari">${I('lonceng')}Kabari saat ada di kampusku</button>`}<h2 class="jr">Tentor online</h2><div class="pts">${Object.values(TENTOR).slice(0, 4).map(t => pita(t, t.kls[0].k)).join('')}</div>${ajak}`;
    return `${kartuIngat()}<h2>Mau belajar apa hari ini?</h2><p class="s">Mata kuliah semester ini</p>${tumpukan(KELAS.filter(k => k.smt && pengajar(k.id).length))}${ajak}`;
  },
  masuk(e) { App.an($('.catat', e), [{ transform: 'rotate(-2deg) scale(.5)', opacity: 0 }, { transform: 'rotate(-2deg)', opacity: 1 }], 460, { delay: 420, easing: E.mental }); App.an($('.ingat', e), [{ transform: 'scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], 480, { delay: 460, easing: E.mental }); growieKecil(e); }
});
/* Growie diam di dalam kartu; digambar sekali saja supaya ringan */
const growieKecil = r => $$('[data-g]', r).forEach(x => { if (x.tagName == 'I' && !x.firstChild) new Growie(x, { pose: x.dataset.g, hidup: false }); });
A.kabari = () => { const l = Laci.buka(`<p>Kami kirim email saat ada tentor di <b>${aman(S.aku.kampus)}</b>.</p><label class="kol"><span>Email</span><input class="inp" id="kabEmail" type="email" inputmode="email" value="${S.akun ? aman(S.aku.email) : ''}" placeholder="nama@email.com" autocomplete="email"></label><div class="dua-tb"><button class="tb" data-a="kabariKirim">Kabari aku</button></div>`, { judul: 'Kabari saat ada di kampusku' }); return l; };
A.kabariKirim = b => { const v = $('#kabEmail').value; if (!/.+@.+\..+/.test(v)) return App.alasan(b, 'Tulis emailmu dulu.'); S.kabari = v; Laci.tutup(); App.segar({ diam: 1 }); Dunia.pose('senang', .5); App.kabar('Siap. Kami kirim email saat ada tentor di kampusmu.'); };
/* buku yang dipilih ditarik dari tumpukan ke tangan Growie */
A.matkul = (id, b) => {
  const k = kelas(id), r = App.rect(b), c = b.cloneNode(true); S.riwayatCari = [k.n, ...S.riwayatCari.filter(x => x != k.n)].slice(0, 4);
  Object.assign(c.style, { position: 'absolute', left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', margin: 0, zIndex: 40, transformOrigin: '50% 50%' }); App.vp.append(c); b.style.visibility = 'hidden';
  App.buka('hasil', { q: k.n, k: id, f: {} }, { tunda: 110 }); const dx = 276 - (r.x + r.w / 2), dy = App.th(TINGGIHASIL) - 46 - (r.y + r.h / 2);
  const f = App.an(c, [{ transform: 'none' }, { transform: `translate(${dx * .25}px,-14px) rotate(-3deg)`, offset: .24, easing: E.io }, { transform: `translate(${dx}px,${dy}px) rotate(-8deg) scale(.26)`, opacity: 1, offset: .92 }, { transform: `translate(${dx}px,${dy}px) rotate(-8deg) scale(.2)`, opacity: 0 }], 720, { fill: 'both' }), h = () => c.remove(); f.finished.then(h, h);
  App.urut(App.cur, '.pt', [{ transform: 'translateY(70px)' }, { transform: 'none' }], 520, 70, { delay: 260, easing: E.laci, maks: 3 });
};

/* ---------- 2. Cari ---------- */
const saran = q => { q = q.trim().toLowerCase(); if (!q) return []; const a = KELAS.filter(k => k.n.toLowerCase().includes(q)).map(k => ({ i: 'kamus', n: k.n, x: `Mata kuliah, ${pengajar(k.id).length ? pengajar(k.id).length + ' tentor' : 'belum ada tentor'}`, k: k.id })); const b = []; for (const k of KELAS) for (const g of k.tag) if (g.toLowerCase().includes(q)) { const n = pengajar(k.id).filter(t => kelasT(t, k.id).tag.includes(g)).length; if (n && !b.some(z => z.n == g)) b.push({ i: 'cari', n: g, x: `Topik di ${k.n}`, k: k.id, g }); } return [...a, ...b].slice(0, 7); };
const tebal = (n, q) => { const i = n.toLowerCase().indexOf(q.trim().toLowerCase()); return i < 0 || !q.trim() ? n : `${n.slice(0, i)}<mark>${n.slice(i, i + q.trim().length)}</mark>${n.slice(i + q.trim().length)}`; };
L('cari', {
  akar: 1, tab: 'cari', tempat: 'rak', h: 290, x: 206, s: .7, pose: 'pikir', gelap: 1,
  atas: () => `<div class="papn"><span>Mau belajar apa?</span></div>`,
  isi: p => `<div class="carik">${I('cari')}<input id="cariInput" data-m="q" data-enter="cariKirim" value="${aman(p.f?.q || '')}" placeholder="Cari mata kuliah atau topik" autocomplete="off" enterkeyhint="search" aria-label="Cari mata kuliah atau topik"><button class="hps" data-a="cariHapus" aria-label="Hapus tulisan" ${p.f?.q ? '' : 'hidden'}>${I('silang')}</button></div><div class="srn" aria-live="polite">${isiSaran(p.f?.q || '')}</div>`,
  masuk(e) { App.an($('.papn', e), [{ transform: 'translateY(-190px) rotate(-3deg)' }, { transform: 'rotate(1.6deg)', offset: .6 }, { transform: 'none' }], 760, { delay: 260, easing: E.laci }); },
  ubah(m, v, p, el) { $('.srn', App.cur).innerHTML = isiSaran(v); $('.hps', App.cur).hidden = !v; Dunia.pose(v ? 'kagum' : 'pikir'); },
  a: { cariHapus() { App.atas.par.f.q = ''; const i = $('#cariInput'); i.value = ''; this.ubah('q', ''); i.focus(); } }
});
const isiSaran = q => q.trim() ? `<div style="margin-top:8px">${saran(q).map(s => `<button class="bt" data-a="cariSaran:${s.k}:${s.g || ''}">${I(s.i)}<span><b>${tebal(s.n, q)}</b><small>${s.x}</small></span>${I('kanan')}</button>`).join('') || `<div class="ksg"><h2>"${aman(q)}" belum ada</h2><p>Coba nama mata kuliah lain, atau minta tentornya.</p><button class="tb" data-a="minta:${aman(q)}">Minta tentor</button></div>`}</div>`
  : `${S.riwayatCari.length ? `<h3 class="jr2">Pencarian terakhir</h3><div class="chp">${S.riwayatCari.map(r => `<span><button data-a="cariLagi:${aman(r)}">${I('jam')}${aman(r)}</button><button data-a="cariBuang:${aman(r)}" aria-label="Hapus ${aman(r)}">${I('silang')}</button></span>`).join('')}</div>` : ''}<h2 class="jr2" style="margin-top:28px">Mata kuliah semester ini</h2>${tumpukan()}`;
A.cariSaran = (k, g) => { S.riwayatCari = [g || kelas(k).n, ...S.riwayatCari.filter(x => x != (g || kelas(k).n))].slice(0, 4); App.buka('hasil', { q: g || kelas(k).n, k, f: g ? { tag: g } : {} }); };
A.cariLagi = r => { const s = saran(r)[0]; s ? A.cariSaran(s.k, s.g) : App.buka('hasil', { q: r, k: null, f: {} }); };
A.cariBuang = (r, b) => { S.riwayatCari = S.riwayatCari.filter(x => x != r); const s = b.parentNode, a = App.an(s, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.8)' }], 160, { fill: 'both' }); a.finished.then(() => { $('.srn', App.cur).innerHTML = isiSaran(''); }, () => 0); };
A.cariKirim = () => { const q = App.atas.par.f?.q?.trim(); if (!q) return; const s = saran(q)[0]; s ? A.cariSaran(s.k, s.g) : App.buka('hasil', { q, k: null, f: {} }); };
A.minta = (n, b) => { if (S.minta.includes(n)) return; S.minta.push(n); App.kabar('Permintaanmu sudah dicatat.', 'cek'); b.textContent = 'Sudah diminta'; b.classList.add('pucat'); b.dataset.alasan = 'Permintaanmu sudah dicatat.'; Dunia.pose('senang', .4); };

/* ---------- 3. Hasil pencarian ---------- */
const saring = p => { const f = p.f; let L = p.k ? pengajar(p.k) : []; const c = t => kelasT(t, p.k);
  if (f.m == 't') L = L.filter(t => t.m.includes('t') && sekota(t)); if (f.m == 'o') L = L.filter(t => t.m.includes('o')); if (f.tag) L = L.filter(t => c(t).tag.includes(f.tag)); if (f.jur) L = L.filter(t => t.jur == f.jur); if (f.maks) L = L.filter(t => c(t).h <= f.maks); if (f.bentuk == 'kelompok') L = L.filter(t => c(t).teman || t.buka?.k == p.k);
  const r = t => +(t.r || '0').replace(',', '.'); return L.sort((a, b) => f.urut == 'murah' ? c(a).h - c(b).h : f.urut == 'rating' ? r(b) - r(a) : (sekampus(b) - sekampus(a)) || kosongDekat(a) - kosongDekat(b)); };
const terbuka = p => Object.values(TENTOR).filter(t => t.buka && t.buka.k == p.k && !(p.f.m && p.f.m != t.buka.m) && p.f.bentuk != 'privat' && !p.f.jur && !(p.f.tag && !t.buka.topik.includes(p.f.tag)));
const TINGGIHASIL = { pas: 194 };                          /* kolom cari 54, lalu Growie utuh */
const nFilter = f => ['bentuk', 'jur', 'maks', 'urut'].filter(k => f[k]).length + (f.tag ? 1 : 0);
L('hasil', {
  tab: 'cari', tempat: 'rak', h: TINGGIHASIL, kartu: '.pts>*', x: 222, s: .5, pose: p => saring(p).length ? 'buku' : 'bingung',
  judul: p => aman(p.q), atas: p => `<button class="hslc" data-a="hasilCari"><span>${aman(p.q)}</span><i>${I('cari')}</i></button>`,
  isi: p => { const f = p.f, L = saring(p), B = terbuka(p), n = nFilter(f), ada = p.k && pengajar(p.k).length;
    if (!ada) { const mirip = Object.values(TENTOR).slice(0, 2); return `<div class="ksg"><h2>Belum ada tentor untuk ${aman(p.q)}</h2><p>Minta tentornya, nanti kami carikan.</p><button class="tb ${S.minta.includes(p.q) ? 'pucat' : ''}" data-a="minta:${aman(p.q)}" ${S.minta.includes(p.q) ? 'data-alasan="Permintaanmu sudah dicatat."' : ''}>${S.minta.includes(p.q) ? 'Sudah diminta' : 'Minta tentor'}</button></div><h2 class="jr">Topiknya mirip</h2><div class="pts">${mirip.map(t => pita(t, t.kls.at(-1).k)).join('')}</div>`; }
    return `<div class="brs">${[['', 'Semua'], ['o', 'Online'], ['t', 'Tatap muka']].map(([v, h]) => cp('hasilMode:' + v, h, (f.m || '') == v)).join('')}</div><div class="fl2"><span><span class="jtn">${L.length}</span> tentor</span><button data-a="filter">${I('filter')}Filter dan urutkan${n ? `<i class="n" style="font-style:normal">${n}</i>` : ''}</button></div>
    ${L.length || B.length ? `<div class="pts">${B.length && f.bentuk == 'kelompok' ? B.map(tiketBuka).join('') : ''}${L.slice(0, 1).map(t => pita(t, p.k)).join('')}${B.length && f.bentuk != 'kelompok' ? B.map(tiketBuka).join('') : ''}${L.slice(1).map(t => pita(t, p.k)).join('')}</div>`
      : `<div class="ksg" style="padding-top:26px"><h2>Tidak ada tentor yang cocok dengan filter ini</h2>${f.maks ? `<button class="tb" data-a="hapusTarif">Hapus filter tarif</button>` : ''}${f.m == 't' ? `<button class="tb" data-a="hasilMode:o">Coba Online</button>` : ''}<button class="tx" data-a="hapusFilter">Hapus semua filter</button></div>`}`; },
  a: {
    hasilMode(v) { const f = App.atas.par.f; if ((f.m || '') == v) return; f.m = v; App.segar(); }, hapusTarif() { App.atas.par.f.maks = 0; App.segar(); }, hapusFilter() { App.atas.par.f = {}; App.segar(); }, hasilCari() { App.buka('cari', { f: { q: '' } }, { akar: true, arah: -1 }); setTimeout(() => $('#cariInput')?.focus(), 700); },
    filter() { const p = App.atas.par; this.fs = { ...p.f }; Laci.buka(this.isiFilter(p), { judul: 'Filter dan urutkan', kls: 'fltr' }); this.geserTarif(); },
    fl(k, v, b) { const f = this.fs; f[k] = f[k] == v ? '' : v; $$(`[data-a^="fl:${k}:"]`, Laci.ada).forEach(x => { const on = x.dataset.a == `fl:${k}:${f[k]}`; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); this.hitung(); },
    flTerap() { App.atas.par.f = this.fs; Laci.tutup(); App.segar({ tunda: 150 }); }, flHapus() { this.fs = {}; Laci.isi(this.isiFilter({ ...App.atas.par, f: {} })); this.geserTarif(); }
  },
  /* tanda bahwa hasilnya baru disaring: tombol memantul, jumlah tentor berputar, Growie melihat hasilnya */
  berubah(baru, lama) {
    const p = App.atas.par, j = $('.jtn', baru), v = j?.textContent, v0 = $('.jtn', lama)?.textContent;
    App.an($('.brs .on', baru), [{ transform: 'scale(.9)' }, { transform: 'none' }], 420, { easing: E.lentur }); App.an($('.fl2 .n', baru), [{ transform: 'scale(.4)' }, { transform: 'none' }], 420, { easing: E.lentur });
    if (j && v0 && v0 != v) { j.textContent = v0; gulung(j, v); }
    App.an($('.ksg', baru), [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], 340, { delay: 120 });
    if (!saring(p).length) return; Dunia.pose('kagum'); clearTimeout(this.gt); this.gt = setTimeout(() => { if (App.atas.par == p && !Laci.ada) Dunia.pose('buku'); }, 900);
  },
  hitung() { const n = saring({ ...App.atas.par, f: this.fs }).length; $('.flt', Laci.ada).textContent = n ? `Tampilkan ${n} tentor` : 'Tidak ada yang cocok'; },
  isiFilter: p => { const f = p.f, k = kelas(p.k), J = [...new Set(pengajar(p.k).map(t => t.jur))], g = (n, L) => `<div class="brs">${L.map(([v, h]) => cp(`fl:${n}:${v}`, h, f[n] == v)).join('')}</div>`; return `<h3>Mode</h3>${g('m', [['o', 'Online'], ['t', 'Tatap muka']])}<h3>Topik</h3>${g('tag', k.tag.map(x => [x, x]))}<h3>Bentuk kelas</h3>${g('bentuk', [['privat', 'Privat'], ['kelompok', 'Kelompok']])}<h3>Jurusan tentor</h3>${g('jur', J.map(x => [x, x]))}<h3>Tarif paling tinggi <output class="s" id="trf"></output></h3><input class="gsr" id="gsrTarif" type="range" min="25000" max="50000" step="5000" value="${f.maks || 50000}" aria-label="Tarif paling tinggi per jam"><h3>Urutkan</h3>${g('urut', [['murah', 'Tarif termurah'], ['rating', 'Rating tertinggi']])}<p class="s" style="margin-top:8px">Bawaannya paling relevan: tentor sekampus lebih dulu.</p><div class="dua-tb"><button class="tb flt" data-a="flTerap">Tampilkan ${saring(p).length} tentor</button><button class="tx" data-a="flHapus">Hapus semua</button></div>`; },
  geserTarif() { const r = $('#gsrTarif'), o = $('#trf'), u = () => { const v = +r.value; o.textContent = v >= 50000 ? 'semua' : rp(v) + ' per jam'; r.style.setProperty('--v', (v - 25000) / 250 + '%'); this.fs.maks = v >= 50000 ? 0 : v; this.hitung(); }; r.addEventListener('input', u); u(); }
});

/* ---------- 4. Halaman tentor ---------- */
const LENCANA = { nilai: ['Nilai terverifikasi, minimal B+', 'Tim AmiGrow memeriksa KHS tentor. Nilainya di mata kuliah ini B+ atau lebih.'], aktif: ['Mahasiswa aktif', 'Tentor masih kuliah. Statusnya diperiksa lewat email kampus tiap semester.'], sesi: ['Sesi selesai', 'Jumlah kelas di AmiGrow yang benar-benar selesai diajar tentor ini.'] };
A.lencana = k => Laci.buka(`<p>${LENCANA[k][1]}</p><div class="dua-tb"><button class="tb" data-a="tutup">Mengerti</button></div>`, { judul: LENCANA[k][0] });
const bintang = n => `<span class="bts">${[1, 2, 3, 4, 5].map(i => `<span class="${i > n ? 'ko' : ''}">${BTG}</span>`).join('')}</span>`;
const ulasan = u => `<div class="uls">${bintang(u[0])}<b>${u[1]}</b>${u[4] ? `<p>${u[4]}</p>` : ''}<small>${u[2]}, ${u[3]}</small></div>`;
const isiTentor = (t, k, p = {}) => { const c = kelasT(t, k), b = p.buka && t.buka, K = kelas(c.k), beda = !sekota(t), dekat = kosongDekat(t), sendiri = p.sendiri, ub = (a, x = '') => sendiri ? `<button class="ubh" data-a="${a}">${I('edit')}Ubah${x}</button>` : '';
  const kelasIni = b ? `<h2>${K.n}, kelas kelompok</h2><p>${b.topik.join(', ')}</p><p class="hrg">${rp(b.h * b.d / 60)} <small>per orang</small></p><p class="br1">${I('tanggal')}${htb(b.mulai)}, ${jam(b.mulai)}, ${b.d} menit</p><p class="br1">${I(b.m == 'o' ? 'video' : 'pin')}${b.m == 'o' ? 'Online di aplikasi' : t.u}</p><p class="br1">${I('orang2')}Sisa ${b.maks - b.isi} dari ${b.maks} tempat</p>`
    : p.teman ? `<h2>${K.n}, kelas temanmu</h2><p>Turunan, bersama Tasya</p><p class="hrg">${rp(37500)} <small>per orang</small></p><p class="br1">${I('tanggal')}${htb(p.teman.mulai)}, ${jam(p.teman.mulai)}, 90 menit</p><p class="br1">${I('pin')}${t.u}</p><p class="br1">${I('orang2')}2 dari 4 tempat terisi</p>`
    : `<h2>${K.n}</h2><p>${c.tag.join(', ')}</p><p class="hrg">${rp(c.h)} <small>per jam</small></p><p class="br1">${I('pin')}${beda ? 'Hanya online, karena kampus kalian beda kota' : 'Online atau tatap muka'}</p>${c.teman ? `<p class="br1">${I('orang2')}Bisa bersama teman, sampai ${c.teman.maks} orang. ${rp(c.teman.h)} per orang per jam</p>` : ''}${ub('ubahKelas:' + (p.i ?? 0))}`;
  return `<h1>${aman(t.n)}</h1><p class="s">${t.jen} ${t.jur}, semester ${t.s}<br>${t.u}${sekampus(t) && !sendiri ? ', sekampus denganmu' : ''}</p>${ub('ubahFoto', ' foto')}
  <div class="fk">${t.r ? `<div><b>${t.r}</b><span>rating</span></div>` : `<div><b>Baru</b><span>belum ada rating</span></div>`}<button data-a="lencana:sesi"><b>${t.sesi}</b><span>sesi selesai</span></button><button data-a="lencana:nilai"><b>B+</b><span>${VERIF}nilai minimal</span></button></div>
  <div class="krs" style="--w:${t.w}">${kelasIni}${t.video && !b ? `<button class="vdk" data-a="video:${sendiri ? 'aku' : t.id}"><i>${I('putar')}</i><span>Cara ${pgl(t)} mengajar<small>Video 1 menit</small></span></button>` : ''}</div>
  ${b || p.teman ? '' : `<button class="bt" data-a="${sendiri ? 'tab:jadwal' : 'pesan:jadwal'}" style="margin-top:10px">${I('jam')}<span><b>${dekat ? `Kosong ${relatif(dekat)}, ${jam(dekat)}` : 'Jadwal minggu ini penuh'}</b><small>${t.auto ? 'Langsung diterima setelah kamu memesan' : 'Jadwal terdekat'}</small></span>${I('kanan')}</button>`}
  <div class="lncs"><button data-a="lencana:nilai">${VERIF}Nilai terverifikasi, minimal B+${I('kanan')}</button><button data-a="lencana:aktif">${VERIF}Mahasiswa aktif${I('kanan')}</button></div>
  ${cat('kunci', '<b>Uangmu ditahan AmiGrow sampai kelas selesai.</b>', '')}${!S.pernahSesi ? cat('perisai', 'Kalau sesi pertamamu mengecewakan, kamu dapat satu sesi pengganti gratis dengan tentor lain.', 'biru') : ''}
  <h2 class="jr">Ulasan</h2>${t.ul.length ? `${t.ul.slice(0, 2).map(ulasan).join('')}${t.ul.length > 2 ? `<button class="tx" data-a="ulasanSemua:${t.id}">Lihat semua ulasan</button>` : ''}` : `<p class="s" style="margin-top:8px">${sendiri ? 'Ulasan tampil setelah ada ulasan dari 3 murid berbeda.' : `Tentor baru. Ulasan tampil setelah ada ulasan dari 3 murid berbeda.`}</p>`}
  <h2 class="jr">Tentang ${pgl(t)}</h2><p style="margin-top:8px;font-size:18px">${aman(t.b)}</p>${ub('ubahBio')}
  ${t.kls.length > 1 || t.buka || b ? `<h2 class="jr" id="kelasLain">Kelas lain dari ${pgl(t)}</h2>${t.kls.filter(x => b || p.teman || x.k != c.k).map((x, i) => `<button class="klb" data-a="tentorKelas:${x.k}" style="--b:${BUKU[i][0]}"><i></i><span><b>${kelas(x.k).n}</b><small>${x.tag.join(', ')}. ${rp(x.h)} per jam</small></span>${I('kanan')}</button>`).join('')}${t.buka && !b ? `<button class="klb" data-a="tentorKelas:${t.buka.k}:buka" style="--b:${W_.mar}"><i></i><span><b>${kelas(t.buka.k).n}, kelas kelompok</b><small>${hj(t.buka.mulai)}, sisa ${t.buka.maks - t.buka.isi} tempat</small></span>${I('kanan')}</button>` : ''}` : ''}`; };
L('tentor', {
  tempat: 'ruang', h: 392, x: 6, s: .62, pose: 'tunjuk', judul: p => T(p.t).n,
  dunia: p => { Dunia.waktu(S.kini); Dunia.orang(p.t); Dunia.meja(1); Dunia.papan(kelasT(T(p.t), p.k).tag[0]); Dunia.durasi(0); },
  kanan: p => `<button class="blt" data-a="menuLapor:${p.t}" aria-label="Menu lain">${I('titik')}</button>`,
  isi: p => isiTentor(T(p.t), p.k, p),
  kaki: p => p.buka ? `<button class="tb pucat kcl" data-a="chatTentor:${p.t}">Chat</button><button class="tb" data-a="ikut">Ajukan ikut</button>` : p.teman ? `<button class="tb" data-a="gabung">Gabung</button>` : `<button class="tb pucat kcl" data-a="chatTentor:${p.t}">Chat</button><button class="tb" data-a="pesan">Pesan</button>`,
  a: {
    tentorKelas(k, b) { const p = App.atas.par; Object.assign(p, { k, buka: b == 'buka', teman: null }); App.segar({ atas: 1 }); Dunia.gr.loncat(.3); },
    pesan(j) { const p = App.atas.par, d = S.draf; const f = d && d.t == p.t && d.k == p.k && !d.garansi ? d.f : { bentuk: 'privat', topik: p.tag ? [p.tag] : [], d: 0, cat: '', m: p.m || '', tempat: '', hari: 0, mulai: 0 }; S.draf = { t: p.t, k: p.k, f }; App.buka('pesan1', { t: p.t, k: p.k, f }); },
    ikut() { const p = App.atas.par, b = T(p.t).buka; App.buka('ringkas', { t: p.t, k: b.k, ikut: 1, f: { bentuk: 'terbuka', topik: b.topik, d: b.d, cat: '', m: b.m, tempat: b.m == 'o' ? '' : T(p.t).u, mulai: b.mulai } }); }
  }
});
A.tentor = (t, k, b, el) => { const p = App.atas.id == 'hasil' ? App.atas.par.f : {}, buka = b == 'buka', tag = k && kelasT(T(t), k).tag.includes(p.tag) ? p.tag : '', im = el || b; const g = im?.querySelector?.('.ft img');
  const r = g && App.rect(g); App.buka('tentor', { t, k, buka, m: p.m || '', tag }, { tunda: 90 });
  if (r && !calm.matches) { /* foto tentor terbang dari kartunya ke meja di ruang tentor */ const c = g.cloneNode(), h = App.cur.h - 24 - 286, m = $('.mj .tt', Dunia.pe); Object.assign(c.style, { position: 'absolute', left: 0, top: 0, width: '214px', height: '214px', zIndex: 5, transformOrigin: '0 0' }); Dunia.el.append(c); m.style.visibility = 'hidden'; const f = App.an(c, [{ transform: `translate(${r.x}px,${r.y}px) scale(${r.w / 214})` }, { transform: `translate(115px,${h}px)` }], 660, { easing: E.laci, fill: 'both' }), z = () => { m.style.visibility = ''; c.remove(); }; f.finished.then(z, z); } };
A.ulasanSemua = id => { const t = T(id); Laci.buka(`<div class="ttl" style="justify-content:flex-start"><b>${t.r}</b><span class="s">dari ${t.sesi} sesi</span></div>${t.ul.map(ulasan).join('')}`, { judul: `Ulasan ${pgl(t)}` }); };
A.video = id => { const t = id == 'aku' ? null : T(id); const w = document.createElement('div'); w.className = 'layarvideo'; w.innerHTML = `<div class="gbv" style="background:${t ? t.w : '#95cbe3'}">${t ? `<img src="img/ta-${t.id}.webp" alt="">` : potret(POTRET.nadia)}<p class="sub"></p></div><button class="blt" aria-label="Tutup video">${I('silang')}</button><button class="mainkan" aria-label="Jeda">${I('jeda')}</button><div class="bar"><i></i><span>0.00</span></div>`; App.vp.append(w); App.an(w, [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], 280, { bebas: 1 });
  const teks = ['Halo, aku ' + (t ? pgl(t) : S.aku.nama.split(' ')[0]) + '.', t ? t.b : S.ajar.bio, 'Kita mulai dari contoh yang paling gampang.', 'Kalau belum paham, kita ulang. Santai saja.', 'Sampai ketemu di kelas.']; let d = 0, jalan = true, L = performance.now(); const f = z => { if (!w.isConnected) return; if (jalan) d += (z - L) / 1000 * 3; L = z; if (d >= 60) { d = 60; atur(false); } $('.bar i', w).style.transform = `scaleX(${d / 60})`; $('.bar span', w).textContent = `${Math.floor(d / 60)}.${dua(Math.floor(d % 60))}`; $('.sub', w).textContent = teks[Math.min(4, Math.floor(d / 12))]; requestAnimationFrame(f); }; requestAnimationFrame(f);
  const atur = v => { if (v && d >= 60) d = 0; jalan = v; const b = $('.mainkan', w); b.innerHTML = I(v ? 'jeda' : 'putar'); b.setAttribute('aria-label', v ? 'Jeda' : 'Putar'); w.classList.toggle('jeda', !v); }; $('.mainkan', w).addEventListener('click', e => { e.stopPropagation(); atur(!jalan); }); $('.blt', w).addEventListener('click', e => { e.stopPropagation(); const a = App.an(w, [{ opacity: 1 }, { opacity: 0 }], 180, { fill: 'both', bebas: 1 }); a.finished.then(() => w.remove(), () => 0); }); };

/* ---------- 5. Langkah 1: kebutuhan ---------- */
const orderDraf = p => ({ peran: 'm', t: p.t, k: p.k, h: p.gratis ? 0 : p.f.bentuk == 'privat' ? kelasT(T(p.t), p.k).h : p.f.bentuk == 'terbuka' ? T(p.t).buka.h : kelasT(T(p.t), p.k).teman.h, ...p.f });
const hargaKaki = p => { const o = orderDraf(p); return p.gratis ? `<div class="hg0"><b>Gratis</b><small>sesi pengganti</small></div>` : `<div class="hg0"><b class="hrgk">${rp(p.f.d ? hargaO(o) : o.h)}</b><small class="hrgx">${p.f.d ? p.f.d + ' menit' : 'per jam'}${o.bentuk == 'teman' ? ', per orang' : ''}</small></div>`; };
const tandai = (n, v) => $$(`[data-a^="${n}:"]`, App.cur).forEach(b => { const on = b.dataset.a == `${n}:${v}`; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
/* tombol yang belum aktif tetap bisa ditekan dan menjelaskan alasannya */
const kunciTb = alasan => { const b = $('.kk .tb:last-of-type', App.cur); if (!b) return; const dulu = b.dataset.alasan; alasan ? b.dataset.alasan = alasan : delete b.dataset.alasan; if (dulu && !alasan) App.an(b, [{ transform: 'none' }, { transform: 'scale(1.04)' }, { transform: 'none' }], 320, { bebas: 1 }); };
const kurang1 = f => !f.topik.length ? 'Pilih topiknya dulu.' : !f.d ? 'Pilih durasi dulu.' : '';
const kurang2 = f => !f.m ? 'Pilih online atau tatap muka dulu.' : f.m == 't' && !f.tempat ? 'Pilih tempatnya dulu.' : !f.mulai ? 'Pilih jamnya dulu.' : '';
L('pesan1', {
  gerak: 'geser', tempat: 'ruang', h: 336, x: 246, s: .6, judul: p => kelas(p.k).n, pose: p => p.f.topik.length ? p.f.d ? 'senang' : 'kagum' : 'bingung',
  dunia: p => { Dunia.waktu(S.kini); Dunia.meja(0); Dunia.papan(p.f.topik.at(-1) || ''); Dunia.durasi(p.f.d); },
  isi: p => { const c = kelasT(T(p.t), p.k), f = p.f, h = d => rp((f.bentuk == 'teman' ? c.teman.h : c.h) * d / 60);
    return `<p class="lkh">Langkah 1 dari 2, ${kelas(p.k).n} dengan ${pgl(T(p.t))}</p><h2>Bingung di bagian mana?</h2><p class="s" style="margin:4px 0 12px">Topik, boleh lebih dari satu</p><div class="tpk">${c.tag.map(g => cp('topik:' + g, g, f.topik.includes(g))).join('')}</div>
    ${c.teman && !p.gratis ? `<h3>Bentuk kelas</h3><div class="brs pas">${cp('bentuk:privat', 'Privat', f.bentuk == 'privat')}${cp('bentuk:teman', `Bersama teman, sampai ${c.teman.maks}<small>${rp(c.teman.h)} per orang per jam</small>`, f.bentuk == 'teman', 'lbr')}</div>` : ''}
    <h3>Berapa lama?</h3>${p.gratis ? `<p>${f.d} menit, sama seperti kelas pertamamu.</p>` : `<div class="brs pas dr">${[60, 90, 120].map(d => cp('durasi:' + d, `<b>${d}</b> menit<small class="hd${d}">${h(d)}</small>`, f.d == d)).join('')}</div>`}
    <h3><label for="ctt">Catatan untuk ${pgl(T(p.t))}, boleh kosong</label></h3><input class="inp" id="ctt" data-m="cat" value="${aman(f.cat)}" placeholder="Contoh: aku bingung di aturan rantai" autocomplete="off">`; },
  kaki: p => `${hargaKaki(p)}<button class="tb" data-a="lanjut1" ${kurang1(p.f) ? `data-alasan="${kurang1(p.f)}"` : ''}>Lanjut</button>`,
  a: {
    topik(v, b) { const f = App.atas.par.f, i = f.topik.indexOf(v); i < 0 ? f.topik.push(v) : f.topik.splice(i, 1); b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0); Dunia.papan(f.topik.at(-1) || ''); Dunia.pose(f.topik.length ? f.d ? 'senang' : 'kagum' : 'bingung', i < 0 ? .35 : 0); kunciTb(kurang1(f)); },
    durasi(v) { const p = App.atas.par, f = p.f; if (f.d == v) return; f.d = +v; f.mulai = 0; tandai('durasi', v); Dunia.durasi(v); if (f.topik.length) Dunia.pose('senang', .3); this.harga(p); kunciTb(kurang1(f)); },
    bentuk(v) { const p = App.atas.par, f = p.f; if (f.bentuk == v) return; f.bentuk = v; f.mulai = 0; tandai('bentuk', v); const c = kelasT(T(p.t), p.k); [60, 90, 120].forEach(d => gulung($('.hd' + d, App.cur), rp((v == 'teman' ? c.teman.h : c.h) * d / 60))); this.harga(p); Dunia.pose(v == 'teman' ? 'tepuk' : 'kagum'); },
    lanjut1() { const p = App.atas.par; if (p.ubah) return App.balik(); App.buka('pesan2', { ...p }); }
  },
  harga(p) { const o = orderDraf(p); gulung($('.hrgk', App.cur), rp(p.f.d ? hargaO(o) : o.h)); $('.hrgx', App.cur).textContent = (p.f.d ? p.f.d + ' menit' : 'per jam') + (o.bentuk == 'teman' ? ', per orang' : ''); }
});

/* ---------- 6. Langkah 2: tempat dan jadwal ---------- */
const hariPesan = (t, sela) => Array.from({ length: 8 }, (_, i) => S.kini + i * HARIMS).filter((x, i) => i || jamKosong(t, x, sela).length).slice(0, 7);
const selaP = f => f.bentuk == 'privat' ? 3 : 4;
const jam2 = (t, f) => { const L = jamKosong(t, f.hari, selaP(f)); if (!L.length) { let x = null; for (let i = 0; i < 8 && !x; i++) x = jamKosong(t, S.kini + i * HARIMS, selaP(f))[0]; return `<p class="s">Hari ini penuh. ${x ? `Jam kosong terdekat: <button class="taut" data-a="hariP:${awalHari(x)}">${hj(x)}</button>` : ''}</p>`; } return `<div class="jl">${L.map(x => { const h = D_(x).getUTCHours(); return `<button class="${f.mulai == x ? 'on' : ''}" data-a="jamP:${x}" aria-pressed="${f.mulai == x}"><i class="${h < 11 ? 'pagi' : h < 16 ? '' : h < 18 ? 'sore' : 'malam'}"></i>${jam(x)}</button>`; }).join('')}</div>`; };
const pilihHari = (t, f, sela) => { const H = hariPesan(t, sela); return `<div class="hrs">${H.map(x => { const p = !jamKosong(t, x, sela).length; return `<button class="${awalHari(f.hari) == awalHari(x) ? 'on' : ''} ${p ? 'pnh' : ''}" data-a="hariP:${awalHari(x)}" aria-label="${htb(x)}${p ? ', penuh' : ''}"><small>${hari(x).slice(0, 3)}</small><b>${tgl(x)}</b></button>`; }).join('')}</div>`; };
const jawabP = p => { const t = T(p.t); if (!p.f.mulai) return ''; const o = orderDraf(p); return t.auto ? 'Tentor ini langsung menerima.' : `${pgl(t)} menjawab paling lambat ${hj(batasJawab(o))}.`; };
L('pesan2', {
  gerak: 'geser', tempat: 'kampus', x: 40, s: .6, judul: p => kelas(p.k).n,
  h: p => { const f = p.f; return f.mulai || f.hari ? 268 : f.m ? 300 : 440; }, pose: p => p.f.mulai ? 'semangat' : p.f.m == 'o' ? 'laptop' : p.f.m ? 'tunjuk' : 'netral',
  dunia: p => { const f = p.f; Dunia.waktu(f.mulai || S.kini); Dunia.orang(p.t); Dunia.ruang(f.m == 'o' ? 'o' : f.m == 't' ? f.tempat && f.tempat != T(p.t).u ? 'm' : 't' : 'x'); },
  isi: p => { const t = T(p.t), f = p.f, beda = !sekota(t); if (beda && !f.m) { f.m = 'o'; f.hari = kosongDekat(t, selaP(f)) || S.kini; }
    return `<p class="lkh">Langkah 2 dari 2, ${kelas(p.k).n} dengan ${pgl(t)}</p><h2>Ketemu di mana, kapan?</h2><div class="brs pas" style="margin-top:14px">${cp('modeP:t', 'Tatap muka', f.m == 't', '', beda ? 'data-alasan="Kampus kalian beda kota, jadi hanya bisa online."' : '')}${cp('modeP:o', 'Online', f.m == 'o')}</div>${beda ? '<p class="s" style="margin-top:8px">Kampus kalian beda kota.</p>' : ''}
    <div class="bka tpt ${f.m == 't' ? 'on' : ''}"><div><div class="brs pas" style="margin-top:8px">${sekampus(t) ? cp('tempatP:' + t.u, `${t.u}<small>Kampusmu dan kampus ${pgl(t)} sama</small>`, true) : [[t.u, `Kampus ${pgl(t)}`], [S.aku.kampus, 'Kampusmu']].map(([u, x]) => cp('tempatP:' + u, `${u.replace('Universitas', 'Univ.')}<small>${x}</small>`, f.tempat == u)).join('')}</div>${cat('pin', 'Bertemu di area umum kampus, bukan di rumah, kos, atau tempat tertutup.', 'tipis')}</div></div>
    <div class="bka wkt2 ${LAYAR.pesan2.bukaWaktu(f) ? 'on' : ''}"><div><h3 class="jr2">${bulan(f.hari || S.kini)}</h3><div class="wh">${f.hari ? pilihHari(t, f, selaP(f)) : ''}</div><h3 class="jr2">Jam mulai</h3><div class="wj">${f.hari ? jam2(t, f) : ''}</div><p class="bka jwb ${f.mulai ? 'on' : ''}"><span class="jx">${jawabP(p)}</span></p></div></div>${f.m ? '' : '<p class="s nnt" style="margin-top:14px">Hari dan jam tampil setelah kamu memilih.</p>'}`; },
  bukaWaktu: f => f.m == 'o' || (f.m == 't' && f.tempat),
  kaki: p => `${hargaKaki(p)}<button class="tb" data-a="lanjut2" ${kurang2(p.f) ? `data-alasan="${kurang2(p.f)}"` : ''}>Lanjut</button>`,
  a: {
    modeP(v) { const p = App.atas.par, f = p.f, t = T(p.t); if (f.m == v) return; const adaJam = f.mulai; f.m = v; f.tempat = v == 't' && sekampus(t) ? t.u : ''; f.mulai = 0; tandai('modeP', v); if (v == 'o' || sekampus(t)) this.siapHari(p); $$('[data-a^="tempatP:"]', App.cur).forEach(b => b.classList.toggle('on', b.dataset.a == 'tempatP:' + f.tempat)); $('.tpt', App.cur).classList.toggle('on', v == 't'); this.lanjutkan(p); if (adaJam) App.kabar('Pilih jam lagi, karena mode atau tempatnya berubah.'); },
    tempatP(v) { const p = App.atas.par, f = p.f; if (f.tempat == v) return; const adaJam = f.mulai; f.tempat = v; f.mulai = 0; tandai('tempatP', v); this.siapHari(p); this.lanjutkan(p); if (adaJam) App.kabar('Pilih jam lagi, karena mode atau tempatnya berubah.'); },
    hariP(v) { const p = App.atas.par, f = p.f; f.hari = +v; f.mulai = 0; $$('[data-a^="hariP:"]', $('.hrs', App.cur)).forEach(b => b.classList.toggle('on', b.dataset.a == 'hariP:' + v)); const w = $('.wj', App.cur); w.innerHTML = jam2(T(p.t), f); App.urut(w, '.jl button', [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 240, 35); this.lanjutkan(p); },
    jamP(v) { const p = App.atas.par, f = p.f; f.mulai = +v; tandai('jamP', v); $('.jx', App.cur).textContent = jawabP(p); this.lanjutkan(p); Dunia.gr.loncat(.4); setTimeout(() => { const g = $('.gulir', App.cur); g?.scrollTo({ top: g.scrollHeight, behavior: 'smooth' }); }, 420); },
    lanjut2() { const p = App.atas.par; if (p.ubah) return App.balik(); App.buka('ringkas', { ...p }); }
  },
  siapHari(p) { const f = p.f, t = T(p.t); let x = 0; for (let i = 0; i < 8 && !x; i++) x = jamKosong(t, S.kini + i * HARIMS, selaP(f))[0] || 0; f.hari = awalHari(x || S.kini); $('.wh', App.cur).innerHTML = pilihHari(t, f, selaP(f)); $('.wj', App.cur).innerHTML = jam2(t, f); },
  /* lembar naik sedikit demi sedikit saat pertanyaan berikutnya muncul */
  lanjutkan(p) { const f = p.f; $('.wkt2', App.cur).classList.toggle('on', !!this.bukaWaktu(f)); $('.jwb', App.cur).classList.toggle('on', !!f.mulai); const n = $('.nnt', App.cur); if (n) n.hidden = !!this.bukaWaktu(f); this.dunia(p); ubahTinggi(App.th(this.h(p)), this.pose(p)); kunciTb(kurang2(f)); }
});
const ubahTinggi = (h, pose) => { const e = App.cur, y0 = e.h; if (y0 != h) { e.h = h; $('.rg', e).style.height = h - 10 + 'px'; $('.lb', e).style.minHeight = `calc(100% - ${h - 10}px)`; App.an($('.lb', e), [{ transform: `translateY(${y0 - h}px)` }, { transform: 'none' }], 560, { easing: E.laci }); } const d = LAYAR[App.atas.id], p = App.atas.par; Dunia.ke(nilai(d.tempat, p), { h, pose, x: nilai(d.x, p), s: nilai(d.s, p) }); };

/* ---------- 7. Ringkasan ---------- */
const barisAturan = o => `<div class="atr">${aturanBatal(o).map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>${o.bentuk != 'privat' && o.mulai - S.kini < 3 * JAMMS ? '' : '<p class="s" style="margin-top:8px">Batal dalam 15 menit setelah bayar: uang kembali penuh, selama kelas belum dimulai.</p>'}`;
A.aturan = () => Laci.buka(`<h3>Sebelum membayar</h3><p>Batal kapan saja, tanpa biaya.</p><h3>Setelah membayar</h3><div class="atr"><div><b>Penuh</b><span>Dalam 15 menit setelah bayar, atau 24 jam atau lebih sebelum kelas</span></div><div><b>Separuh</b><span>3 sampai kurang dari 24 jam sebelum kelas</span></div><div><b>Tidak kembali</b><span>Kurang dari 3 jam sebelum kelas</span></div></div><h3>Kalau tentor yang batal atau tidak hadir</h3><p>Uangmu kembali penuh.</p><h3>Kapan uangnya sampai?</h3><p>Paling lama 1 hari kerja, ke rekening atau e-wallet pilihanmu.</p><div class="dua-tb"><button class="tb" data-a="tutup">Mengerti</button></div>`, { judul: 'Aturan batal dan uang kembali', kls: 'atrl' });
L('ringkas', {
  gerak: 'geser', tempat: 'kampus', h: 262, x: 40, s: .6, pose: 'surat', judul: 'Ringkasan',
  dunia: p => { const f = p.f; Dunia.waktu(f.mulai); Dunia.orang(p.t); Dunia.ruang(f.m == 'o' ? 'o' : f.tempat != T(p.t).u ? 'm' : 't'); },
  isi: p => { const t = T(p.t), f = p.f, o = orderDraf(p), n = pgl(t), btn = (a, x) => p.ikut ? '' : `<button data-a="${a}" aria-label="Ubah ${x}">Ubah</button>`;
    return `${p.baru ? cat('cek', '<b>Akunmu siap</b>Permintaanmu belum terkirim.', 'biru') + '<div style="height:16px"></div>' : ''}<p class="lkh">Ringkasan, belum dikirim</p><div class="jdu"><h2>${kelas(p.k).n}, ${f.topik.map((x, i) => i ? x.toLowerCase() : x).join(', ')}</h2>${btn('ubah1', 'topik dan catatan')}</div>
    <dl class="rgk"><div><dt>Tentor</dt><dd>${t.n}</dd></div><div><dt>Kelas</dt><dd>${f.bentuk == 'privat' ? 'Privat' : f.bentuk == 'teman' ? `Bersama teman, sampai ${kelasT(t, p.k).teman.maks} orang` : 'Kelompok'}, ${f.d} menit</dd></div><div><dt>Catatan</dt><dd>${aman(f.cat) || '<span class="s">Kosong</span>'}</dd></div></dl>
    <div class="sek"><div class="jdu"><h3>Waktu dan tempat</h3>${btn('ubah2', 'waktu dan tempat')}</div><dl class="rgk" style="margin-top:0"><div><dt>Waktu</dt><dd>${htb(f.mulai)}<br>${jam(f.mulai)} sampai ${jam(f.mulai + f.d * MNT)}</dd></div><div><dt>Tempat</dt><dd>${f.m == 'o' ? 'Online di aplikasi' : 'Tatap muka di ' + f.tempat}</dd></div></dl></div>
    <div class="sek ttl"><span>${p.gratis ? 'Sesi pengganti' : `${String(f.d / 60).replace('.', ',')} jam x ${rp(o.h)}`}${f.bentuk == 'privat' ? '' : '<br>per orang'}</span><b>${p.gratis ? 'Gratis' : rp(hargaO(o))}</b></div>
    ${p.gratis ? cat('perisai', `<b>Tidak ada yang perlu dibayar</b>${t.auto ? 'Tentor ini langsung menerima.' : `${n} menjawab paling lambat ${hj(batasJawab(o))}.`}`) : cat('jam', `<b>Kamu belum membayar</b>${t.auto ? 'Tentor ini langsung menerima. Setelah ini kamu bisa membayar.' : `${n} menjawab paling lambat ${hj(batasJawab(o))}. Setelah diterima, kamu punya waktu paling lama 3 jam untuk membayar.${bisaMalam(o) ? ' Kalau diterima malam hari, kamu bisa membayar sampai 09.00.' : ''}`}${f.bentuk == 'teman' ? ' Temanmu bisa membayar sampai 2 jam sebelum kelas.' : ''}`)}
    ${p.gratis ? '' : `<h3 class="jr">Kalau kamu batal, uangnya</h3>${barisAturan(o)}<button class="taut" data-a="aturan">Lihat aturan lengkap</button>`}`; },
  kaki: () => `<button class="tb" data-a="ajukan">Ajukan permintaan</button>`,
  a: {
    ubah1() { const p = App.atas.par; App.buka('pesan1', { ...p, ubah: 1 }, { arah: -1 }); }, ubah2() { const p = App.atas.par; App.buka('pesan2', { ...p, ubah: 1 }, { arah: -1 }); },
    ajukan() { const p = App.atas.par; if (!p.f.mulai) return App.kabar('Pilih jamnya dulu.'); if (!S.akun) return App.buka('daftar', { alasan: 'Buat akun untuk mengirim permintaanmu', lalu: 'ringkas' }); kirimPermintaan(p); }
  },
  tiba(e, p) { p.baru = 0; if (kurang2(p.f)) kunciTb(kurang2(p.f)); }
});

/* lembar ringkasan dilipat menjadi pesawat kertas, lalu Detail pesanan terbuka */
L('kirim', { akar: 0, tempat: 'bukit', h: () => 776, x: 74, s: 1.14, pose: 'kagum', utuh: 1, dunia: () => Dunia.waktu(S.kini), isi: p => `<div class="krm" style="height:100%"><h1>Permintaan terkirim</h1><p>${p.auto ? `${p.n} langsung menerima.` : `${p.n} menjawab paling lambat ${p.batas}.`}</p></div>` });
async function kirimPermintaan(p) {
  const t = T(p.t), f = p.f, o = { ...orderDraf(p), id: ++S.no, st: 'tunggu', dikirim: S.kini, gratis: !!p.gratis, teman: f.bentuk == 'teman' ? [] : null }; delete o.hari; o.topik = [...f.topik]; if (f.bentuk == 'terbuka') o.teman = [{ n: 'Tasya', b: 1 }, { n: 'Gilang', b: 1 }, { n: 'Dewi', b: 0 }]; S.pesanan.unshift(o); S.draf = null; if (o.gratis) S.garansiPakai = o.id;
  App.stop(); const q = $('.lb', App.cur), g = $('.gulir', App.cur); g.scrollTop = 0; Dunia.geser(0, true); const s = App.cur, H = App.H; s.inert = true; App.sibuk = 1;
  const ps = $('.psw', Dunia.el); ps.innerHTML = `<svg viewBox="0 0 120 90" width="150" height="112"><path d="M4,40 116,4 78,84 50,58Z" fill="#fff"/><path d="M116,4 50,58 46,86 62,69Z" fill="${W_.dd}"/><path d="M4,40 116,4 50,58Z" fill="#fff"/><path d="M116,4 50,58l28,26Z" fill="${W_.krem}"/></svg>`; ps.firstChild.style.opacity = 0;
  if (!calm.matches) {
    q.style.height = H - s.h + 10 + 'px'; q.style.overflow = 'hidden'; App.an($('.is', q), [{ opacity: 1 }, { opacity: 0 }], 150, { delay: 170, fill: 'both' }); $$('.kk,.bl,.mini', s).forEach(e => App.an(e, [{ opacity: 1 }, { opacity: 0 }], 140, { fill: 'both' }));
    const X = ['0 0,196px 0,0 196px', '98px 98px,196px 0,0 196px', '196px 196px,196px 0,0 196px'], Y = ['197px 0,0 0,197px 196px', '99px 98px,0 0,197px 196px', '0 196px,0 0,197px 196px']; [X, Y].forEach((v, i) => { const e = document.createElement('div'); e.className = 'lipat l' + i; q.append(e); App.an(e, [{ clipPath: `polygon(${v[1]})`, opacity: 0 }, { clipPath: `polygon(${v[1]})`, opacity: 1, offset: .01 }, { clipPath: `polygon(${v[2]})`, opacity: 1 }], 120, { delay: 350, fill: 'both' }); });
    const P = (x, y, z, r) => `polygon(0 196px,${x}px ${y}px,196px 0,${z}px ${r}px,100% 196px,100% 100%,0 100%)`, TR = 'translate(0,-40px) scale(.74)', AK = 'polygon(3% 44%,40% 28.6%,97% 4%,85% 38%,76% 64%,65% 93%,42% 64%)', TA = 'translate(-47px,-65px) rotate(8deg) scale(.4,.22)';
    const a = App.an(q, [{ clipPath: P(0, 0, 393, 0), transform: 'none', opacity: 1, easing: E.io }, { clipPath: P(0, 0, 393, 0), transform: TR, offset: .31 }, { clipPath: P(98, 98, 295, 98), transform: TR, offset: .46 }, { clipPath: P(98, 98, 295, 98), transform: TR, offset: .66, easing: 'cubic-bezier(.5,0,.3,1)' }, { clipPath: AK, transform: TA, opacity: 1, offset: .99 }, { clipPath: AK, transform: TA, opacity: 0 }], 760, { easing: 'linear', fill: 'both' });
    Dunia.waktu(S.kini); Dunia.ke('bukit', { h: Math.min(776, H - 60), pose: 'kagum', x: 74, s: 1.14 }); App.nav({}); await a.finished.catch(() => 0);
  }
  if (!s.isConnected || App.cur != s) { App.sibuk = 0; return; } /* tumpukan layar: setelah terkirim, kembali berarti ke Beranda */
  const dasar = { id: 'beranda', par: {} }, k = { id: 'kirim', par: { n: pgl(t), batas: hj(batasJawab(o)), auto: t.auto } }; const el = App.buat('kirim', k.par); s.after(el); s.remove(); App.tumpuk = [dasar, k]; App.masukkan(k, el); el.h = 0; App.vp.dataset.j = 'kirim'; if (calm.matches) App.adegan(k, 1);
  App.an($('h1', el), [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], 520, { delay: 440 }); App.an($('p', el), [{ opacity: 0 }, { opacity: 1 }], 400, { delay: 700 });
  const y = H / 852; App.an(ps.firstChild, [{ opacity: 1, transform: `translate(74px,${470 * y}px) rotate(8deg)` }, { transform: `translate(30px,${440 * y}px) rotate(14deg)`, offset: .16, easing: 'cubic-bezier(.3,0,.4,1)' }, { transform: `translate(210px,${330 * y}px) rotate(-6deg) scale(.9)`, offset: .42, easing: 'cubic-bezier(.3,.2,.6,.9)' }, { transform: `translate(150px,${230 * y}px) rotate(-150deg) scale(.75)`, offset: .6, easing: 'linear' }, { transform: `translate(60px,${300 * y}px) rotate(-300deg) scale(.68)`, offset: .72, easing: 'cubic-bezier(.3,.1,.7,.9)' }, { opacity: 1, transform: `translate(430px,${60 * y}px) rotate(-372deg) scale(.4)` }], 2000, { easing: 'linear', fill: 'both', bebas: 1 });
  setTimeout(() => App.cur == el && Dunia.pose('senang', 1), 420 * G.lambat); setTimeout(() => App.cur == el && Dunia.pose('tunjuk'), 1300 * G.lambat); App.sibuk = 0;
  await Promise.race([wait(2500 * G.lambat), new Promise(r => el.addEventListener('click', r, { once: true }))]); if (App.cur != el) return; ps.innerHTML = '';
  if (t.auto) { if (o.gratis) { o.st = 'ditahan'; } else { o.st = 'bayar'; o.batasBayar = batasBayar(o, S.kini); } }
  App.tumpuk.pop(); App.tumpuk.push({ id: 'detail', par: { id: o.id, baru: 1 } }); App.pindah(k, App.atas, 1, { gerak: 'muncul' }); mintaIzin();
}
