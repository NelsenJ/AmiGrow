/* Inti: bingkai HP, dunia Growie, perpindahan layar, laci bawah, dan alat animasi.
   Layar didaftarkan dengan L(id, {...}); tombol memakai data-a="nama:nilai:nilai" dan dijawab oleh A[nama]. */
const pegas = (z, w) => { const o = []; for (let i = 0; i <= 48; i++) { const t = i / 48, d = w * Math.sqrt(1 - z * z); o.push((i == 48 ? 1 : 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t))).toFixed(4)); } const s = `linear(${o})`; return CSS.supports('transition-timing-function', s) ? s : 'cubic-bezier(.2,.9,.2,1)'; };
const E = { out: 'cubic-bezier(.23,1,.32,1)', io: 'cubic-bezier(.77,0,.175,1)', laci: 'cubic-bezier(.32,.72,0,1)', jatuh: 'cubic-bezier(.5,0,.9,.5)', lentur: pegas(.78, 9.5), mental: pegas(.58, 11) };
const G = { lambat: 1 };
const LAYAR = {}, A = {}, L = (id, d) => { LAYAR[id] = d; };
const nilai = (f, ...a) => typeof f == 'function' ? f(...a) : f;
const gunting = (c = '#fff') => `<svg class="tepi" viewBox="0 0 393 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0,9Q48,2 104,7T206,6T310,10T393,5V22H0Z" fill="${c}"/></svg>`;

const App = {
  vp: $('.vp'), hp: $('.hp'), tumpuk: [], anims: new Set, H: 852, hpAsli: false,
  /* ---------- ukuran: di HP memenuhi layar, di laptop memakai bingkai HP ---------- */
  ukur() {
    const w = document.documentElement.clientWidth, t = innerHeight, kecil = w < 760, r = document.documentElement;
    r.classList.toggle('di-hp', kecil); r.classList.add('siap'); this.hpAsli = kecil;
    let k, H;
    if (kecil) { k = w / 393; H = t / k; if (H > 920) H = Math.max(920, H); } else { H = 852; k = Math.min(1.06, (t - 28) / 876); }
    this.k = k; this.H = H;
    this.vp.style.height = H + 'px'; this.hp.style.transform = `scale(${k})`;
    const p = $('.pentas'); p.style.width = (kecil ? 393 : 417) * k + 'px'; p.style.height = (kecil ? H : 876) * k + 'px';
    this.sa = kecil ? 10 : 54; this.vp.style.setProperty('--sa', this.sa + 'px');
  },
  /* tinggi panggung menyesuaikan HP yang pendek */
  /* tepi atas panel putih di onboarding; data awal memakai tinggi yang sama supaya panelnya tidak bergeser */
  get panel() { return Math.round(this.H - Math.max(262, Math.min(332, this.H * .38))); },
  /* { pas: n } berarti tinggi tetap di bawah bar status, untuk layar yang Growie-nya harus selalu terlihat utuh */
  th(h) { return h.pas ? h.pas + this.sa : h < 210 ? h - (54 - this.sa) * .8 : Math.round(Math.max(h * .7, h - (852 - Math.min(860, this.H)) * .46 * Math.min(1.1, h / 400) - (54 - this.sa) * .5)); },
  /* ---------- animasi ---------- */
  an(e, k, d, x = {}) {
    if (!e) return null; const c = calm.matches;
    const a = e.animate(c ? [{ opacity: 0 }, { opacity: 1 }] : k, { duration: (c ? 1 : d) * G.lambat, easing: E.out, fill: 'backwards', ...x, delay: c ? 0 : (x.delay || 0) * G.lambat });
    if (!x.bebas) { this.anims.add(a); const h = () => this.anims.delete(a); a.finished.then(h, h); } return a;
  },
  urut(r, s, k, d, g, x = {}) { $$(s, r).slice(0, x.maks || 9).forEach((e, i) => this.an(e, nilai(k, i), d, { ...x, delay: (x.delay || 0) + i * g })); },
  stop() { [...this.anims].forEach(a => { try { a.finish(); } catch { a.cancel(); } }); this.anims.clear(); },
  rect(e) { const r = e.getBoundingClientRect(), b = this.vp.getBoundingClientRect(), k = b.width / 393; return { x: (r.left - b.left) / k, y: (r.top - b.top) / k, w: r.width / k, h: r.height / k }; },
  usai(L, f) { const akhir = a => a.effect.getComputedTiming().endTime, l = L.filter(Boolean).reduce((a, b) => !a || akhir(b) > akhir(a) ? b : a, null); l ? l.finished.then(f, f) : f(); },

  /* ---------- layar ---------- */
  get atas() { return this.tumpuk.at(-1); },
  buat(id, par) {
    const d = LAYAR[id], e = document.createElement('div'); e.className = `ly l-${id} ${d.tempat ? '' : 'polos'} ${nilai(d.kls, par) || ''}`; e.dataset.id = id;
    const isi = d.isi(par), kaki = nilai(d.kaki, par) || '', judul = nilai(d.judul, par) || '', kanan = nilai(d.kanan, par) || '';
    const bal = d.akar ? '' : `<button class="bl" data-a="balik" aria-label="${d.silang ? 'Tutup' : 'Kembali'}">${I(d.silang ? 'silang' : 'kiri')}</button>`;
    if (d.utuh) e.innerHTML = isi;
    else if (d.tempat) {
      const h = this.th(nilai(d.h, par)); e.h = h;
      e.innerHTML = `<div class="gulir"><div class="rg" style="height:${h - 10}px">${nilai(d.atas, par) || ''}</div><div class="lb" style="min-height:calc(100% - ${h - 10}px)">${gunting()}<div class="is">${isi}</div></div></div>${d.akar ? '' : `<div class="mini">${judul}</div>`}${bal}${kanan ? `<div class="knn">${kanan}</div>` : ''}${kaki ? `<div class="kk">${kaki}</div>` : ''}`;
    } else e.innerHTML = `<header class="kpl">${bal}<h1>${judul}</h1>${kanan ? `<div class="knn">${kanan}</div>` : ''}</header><div class="gulir"><div class="is">${isi}</div></div>${kaki ? `<div class="kk">${kaki}</div>` : ''}`;
    if (kaki) e.classList.add('adakaki'); if (d.tab != null) e.classList.add('adanav');
    return e;
  },
  /* panggung mengikuti layar yang sedang dibuka */
  adegan(t, arah, langsung) {
    const d = LAYAR[t.id], p = nilai(d.tempat, t.par); this.nav(d);
    if (!p) { Dunia.diamkan(true); this.sbWarna(!!nilai(d.gelap, t.par)); return; }
    Dunia.diamkan(false); Dunia.el.dataset.kosong = ''; d.dunia?.(t.par);
    Dunia.ke(p, { h: this.th(nilai(d.h, t.par)), pose: nilai(d.pose, t.par) || 'netral', x: nilai(d.x, t.par) ?? 206, s: nilai(d.s, t.par) ?? .7, z: nilai(d.z, t.par), arah, langsung });
  },
  sbWarna(terang) { this.terang = terang; $('.sb').classList.toggle('terang', terang); },
  masukkan(t, baru) { this.cur = baru; t.el = baru; LAYAR[t.id].masuk?.(baru, t.par); baru.addEventListener('scroll', e => { if (e.target.classList.contains('gulir')) this.digulir(e.target, baru); }, true); Demo.segar(); this.vp.dataset.l = t.id; },
  digulir(g, ly) {
    if (ly != this.cur || this.gt) return; this.gt = requestAnimationFrame(() => { this.gt = 0; const s = g.scrollTop, h = ly.h; Demo.el.classList.toggle('kecil', s > 60); if (h) { Dunia.geser(-s * .45); const lewat = s > h - 46; $('.sb').classList.toggle('alas', lewat); $('.sb').classList.toggle('terang', !!this.terang && !lewat); $('.mini', ly)?.classList.toggle('on', s > h - 40); Dunia.terlihat(s < h - 20); } else $('.kpl', ly)?.classList.toggle('garis', s > 6); });
  },
  /* jenis perpindahan dipilih dari tempat asal dan tujuan */
  jenis(a, b) { const pa = a && nilai(LAYAR[a.id].tempat, a.par), pb = nilai(LAYAR[b.id].tempat, b.par); if (!a) return 'pudar'; if (LAYAR[b.id].gerak) return LAYAR[b.id].gerak; if (!pb && !pa) return 'dorong'; if (!pb) return 'naikpenuh'; if (!pa) return 'turunpenuh'; return pa == pb ? 'geser' : 'naik'; },
  buka(id, par = {}, x = {}) {
    if (!LAYAR[id]) { console.error('layar tidak ada', id); this.kabar('Layar ini sedang disiapkan.'); return; }
    const lama = this.atas; if (lama) lama.gulir = $('.gulir', lama.el)?.scrollTop || 0;
    const t = { id, par }; if (x.akar) this.tumpuk = [t]; else if (x.ganti) { this.tumpuk.pop(); this.tumpuk.push(t); } else this.tumpuk.push(t);
    this.pindah(lama, t, x.arah ?? 1, x);
  },
  balik(x = {}) {
    if (Laci.ada) return Laci.tutup(); if (this.tumpuk.length < 2) { if (LAYAR[this.atas.id].akar) return false; return this.tab(S.mode == 'belajar' ? 'beranda' : 'dasbor'), true; }
    const f = LAYAR[this.atas.id]; if (!x.paksa && f.balik && f.balik(this.atas.par) === false) return true;
    const lama = this.tumpuk.pop(); this.pindah(lama, this.atas, -1, x); return true;
  },
  /* kembali sampai layar tertentu di bawahnya; kalau tidak ada, dibuka */
  balikKe(id, par, x = {}) { const i = this.tumpuk.findLastIndex(t => t.id == id && (!par || Object.keys(par).every(k => t.par[k] == par[k]))); if (i < 0) return this.buka(id, par, { ...x, ganti: true, arah: -1 }); const lama = this.atas; this.tumpuk.length = i + 1; this.pindah(lama, this.atas, -1, x); },
  tab(id, par = {}) { if (!LAYAR[id]) return this.kabar('Layar ini sedang disiapkan.'); if (this.atas?.id == id && this.tumpuk.length == 1) { $('.gulir', this.cur)?.scrollTo({ top: 0, behavior: 'smooth' }); return; } const u = NAVI[S.mode].map(n => n[0]); const a = u.indexOf(LAYAR[this.tumpuk[0]?.id]?.tab), b = u.indexOf(LAYAR[id].tab); this.buka(id, par, { akar: true, arah: b < a ? -1 : 1 }); },
  segar(x = {}) { /* gambar ulang layar yang sama setelah datanya berubah */
    const t = this.atas, lama = this.cur; if (!t) return; const g = $('.gulir', lama)?.scrollTop || 0, y0 = lama.h, baru = this.buat(t.id, t.par), kartu = LAYAR[t.id].kartu;
    this.stop(); const dulu = kartu && new Map($$(kartu, lama).map(e => [e.dataset.a || e.textContent, { e, ...this.rect(e) }])); lama.after(baru); lama.remove(); this.masukkan(t, baru); if (!x.atas) { const q = $('.gulir', baru); if (q) q.scrollTop = g; } else Dunia.geser(0, true);
    this.adegan(t, 1); if (x.diam) return;
    const lb = $('.lb', baru); if (lb && y0 && y0 != baru.h) this.an(lb, [{ transform: `translateY(${y0 - baru.h}px)` }, { transform: 'none' }], 560, { easing: E.laci });
    if (dulu) { this.kocok(dulu, $$(kartu, baru), kartu, x.tunda); LAYAR[t.id].berubah?.(baru, lama); return; }
    this.an($('.is', baru), [{ opacity: .1, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], 300); this.an($('.kk', baru), [{ opacity: 0 }, { opacity: 1 }], 220);
  },
  /* daftar yang disaring ulang: kartu yang tetap merenggang lalu merapat ke tempat barunya, kartu baru masuk dari kanan, kartu yang tidak cocok keluar ke kiri */
  kocok(dulu, L, kartu, tunda = 0) {
    const K = L.map(e => ({ e, k: e.dataset.a || e.textContent, y: this.rect(e).y })), ada = new Set(K.map(o => o.k)), wadah = $(kartu.split('>')[0], this.cur);
    let n = 0; const y0 = wadah ? this.rect(wadah).y : 0;
    K.forEach(({ e, k, y }) => {
      const d = dulu.get(k); if (y > this.H && !(d && d.y < this.H)) return; const i = n++, D = d ? Math.max(-280, Math.min(280, d.y - y)) : 0;
      if (!d) this.an(e, [{ transform: 'translateX(100%)' }, { transform: 'none' }], 460, { delay: tunda + 60 + i * 40, easing: E.laci });
      else if (Math.abs(D) > 40) this.an(e, [{ transform: `translateY(${D}px)` }, { transform: 'none' }], 560, { delay: tunda + i * 30, easing: E.laci });
      else this.an(e, [{ transform: `translateY(${D}px)`, easing: E.out }, { transform: `translateY(${D * .5 + 28 * (i + 1)}px)`, offset: .3, easing: E.laci }, { transform: 'none' }], 640, { delay: tunda + i * 20, easing: 'linear' });
    });
    if (wadah) dulu.forEach((d, k) => {
      if (ada.has(k) || d.y > this.H || d.y + d.h < 0) return; const e = d.e; e.classList.add('pergi'); e.style.top = d.y - y0 + 'px'; e.inert = true; wadah.append(e);
      const h = () => e.remove(); this.an(e, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(-60%)', opacity: 0 }], 260, { delay: tunda, fill: 'both', easing: E.jatuh }).finished.then(h, h);
    });
  },
  pindah(lama, t, arah, x = {}) {
    this.stop(); Laci.tutup(true); document.activeElement?.blur?.();
    const el0 = this.cur, baru = this.buat(t.id, t.par), j = x.gerak || (el0?.pmb && LAYAR[t.id].tempat && !x.akar || t.id == 'sambut' && arah < 0 && el0?.h ? 'sambung' : this.jenis(lama, t)), g0 = el0 ? $('.gulir', el0)?.scrollTop || 0 : 0;
    $('.sb').classList.remove('alas'); Demo.el.classList.remove('kecil'); this.vp.dataset.j = j;
    const bawah = j == 'turunpenuh' || (j == 'dorong' && arah < 0) || (j == 'sambung' && t.id == 'sambut'); if (el0) el0[bawah ? 'before' : 'after'](baru); else $('.layar').append(baru);
    this.masukkan(t, baru); if (arah < 0 && t.gulir) { const g = $('.gulir', baru); if (g) { g.scrollTop = t.gulir; } }
    Dunia.geser(arah < 0 && t.gulir && baru.h ? -t.gulir * .45 : 0, true); this.adegan(t, arah, !el0 || j == 'sambung');
    if (!el0) return; el0.inert = true; const an = this.an.bind(this), L = [], q = (s, r) => $(s, r), kaki = ['.kk', '.bl', '.knn', '.rg>*', '.mini'];
    const hilang = (d = 130) => kaki.forEach(s => $$(s, el0).forEach(e => L.push(an(e, [{ opacity: 1 }, { opacity: 0 }], d, { fill: 'both' })))), muncul = (d = 260) => { $$('.bl,.knn', baru).forEach(e => an(e, [{ opacity: 0 }, { opacity: 1 }], 220, { delay: d })); an(q('.kk', baru), [{ transform: 'translateY(110%)' }, { transform: 'none' }], 460, { delay: d - 40, easing: E.laci }); };
    if (j == 'sambung') L.push(...sambungan(el0, baru)); else if (j == 'naik') { L.push(an(q('.lb', el0) || el0, [{ transform: 'none' }, { transform: `translateY(${this.H - (el0.h || 300) + g0 + 30}px)` }], 300, { easing: E.jatuh, fill: 'both' })); hilang(); an(q('.lb', baru), [{ transform: `translateY(${this.H - (baru.h || 300) + 30}px)` }, { transform: 'none' }], 600, { delay: x.tunda ?? 50, easing: E.laci }); muncul(300); }
    else if (j == 'geser') { const y0 = el0.h - g0, y1 = baru.h - (arah < 0 ? t.gulir || 0 : 0), i0 = q('.is', el0), i1 = q('.is', baru), w = 393 * arah; q('.lb', baru).classList.add('bening'); hilang(); L.push(an(q('.lb', el0), [{ transform: 'none' }, { transform: `translateY(${y1 - y0}px)` }], 560, { easing: E.laci, fill: 'both' }), an(i0, [{ transform: 'none', opacity: 1 }, { transform: `translateX(${-90 * arah}px)`, opacity: 0 }], 200, { fill: 'both' })); an(q('.lb', baru), [{ transform: `translateY(${y0 - y1}px)` }, { transform: 'none' }], 560, { easing: E.laci }); an(i1, [{ transform: `translateX(${w}px)` }, { transform: 'none' }], 520, { easing: E.laci }); muncul(160); }
    else if (j == 'naikpenuh') { an(baru, [{ transform: 'translateY(100%)' }, { transform: 'none' }], 480, { easing: E.laci }); L.push(an(el0, [{ opacity: 1 }, { opacity: 1 }], 480, { fill: 'both' })); }
    else if (j == 'turunpenuh') L.push(an(el0, [{ transform: 'none' }, { transform: 'translateY(100%)' }], 340, { easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'both' }));
    else if (j == 'dorong') { const b = arah > 0 ? baru : el0, a = arah > 0 ? el0 : baru, X = [{ transform: 'translateX(100%)' }, { transform: 'none' }], Y = [{ transform: 'none' }, { transform: 'translateX(-28%)' }]; if (arah < 0) { X.reverse(); Y.reverse(); } const o = { easing: E.laci, fill: 'both' }; const p = an(b, X, 440, o), r = an(a, Y, 440, o); L.push(arah > 0 ? r : p); [arah > 0 ? p : r].forEach(z => z?.finished.then(() => z.cancel(), () => 0)); }
    else if (j == 'muncul') { L.push(an(el0, [{ opacity: 1 }, { opacity: 0 }], 180, { fill: 'both' })); an(q('.lb', baru), [{ transform: `translateY(${this.H - baru.h + 30}px)` }, { transform: 'none' }], 620, { easing: E.laci }); muncul(300); }
    else { L.push(an(el0, [{ opacity: 1 }, { opacity: 0 }], 220, { fill: 'both' })); an(baru, [{ opacity: 0 }, { opacity: 1 }], 260); }
    this.usai(L, () => { el0.remove(); $('.lb.bening', baru)?.classList.remove('bening'); }); LAYAR[t.id].tiba?.(baru, t.par, lama, arah);
  },
  /* ---------- menu bawah ---------- */
  nav(d) {
    const n = $('.nv'); if (n.dataset.m != S.mode) { n.dataset.m = S.mode; n.innerHTML = NAVI[S.mode].map(([i, t, l]) => `<button data-a="tab:${l}" data-t="${i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${NAVIK[i == 'jadwal' ? 'kalender' : i]}</svg><i class="bdg"></i><span>${t}</span></button>`).join(''); }
    const off = d.tab == null; n.classList.toggle('off', off); n.inert = off;
    $$('button', n).forEach(b => { const on = b.dataset.t == d.tab; if (on && !b.classList.contains('on')) this.main1(b); if (!off) { b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); } });
    this.lencana();
  },
  lencana() { const c = Object.entries(S.belumBaca).filter(([k, v]) => v && k[0] == (S.mode == 'belajar' ? 'm' : 't')).length; $('.nv [data-t=chat]')?.classList.toggle('ada', !!c); $('.nv [data-t=pesanan]')?.classList.toggle('ada', S.pesanan.some(o => o.peran == 't' && o.st == 'tunggu')); },
  main1(b) { b.classList.remove('gerak'); void b.offsetWidth; b.classList.add('gerak'); },
  /* ---------- pesan singkat di bawah, kabar di atas ---------- */
  kabar(t, ikon) { $('.kabar')?.remove(); const k = document.createElement('div'); k.className = 'kabar'; k.setAttribute('role', 'status'); k.innerHTML = (ikon ? I(ikon) : '') + `<span>${t}</span>`; this.vp.append(k); const kk = $('.kk,.klk', this.cur), n = !$('.nv').classList.contains('off'); k.style.bottom = (Laci.ada ? 28 : kk ? kk.offsetHeight + 12 : n ? 100 : 32) + 'px'; this.an(k, [{ opacity: 0, transform: 'translateY(16px) scale(.96)' }, { opacity: 1, transform: 'none' }], 320, { easing: E.lentur, bebas: 1 }); clearTimeout(this.kt); this.kt = setTimeout(() => { const a = this.an(k, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(8px)' }], 200, { fill: 'both', bebas: 1 }); a.finished.then(() => k.remove(), () => 0); }, Math.max(2200, t.length * 55)); },
  alasan(b, t) { this.kabar(t); this.an(b, [{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], 300, { bebas: 1 }); },
  surat(n) { /* notifikasi masuk */
    S.notif.unshift({ id: Date.now() + Math.random(), w: S.kini, baca: false, mode: S.mode, ...n }); $('.surat')?.remove();
    const e = document.createElement('button'); e.className = 'surat'; e.setAttribute('role', 'status'); e.innerHTML = `<span class="si">${I(n.i || 'lonceng')}</span><span><b>${n.j}</b><small>${n.x || ''}</small></span>`;
    this.vp.append(e); const tutup = () => { if (e.t) return; e.t = 1; const a = this.an(e, [{ transform: 'none' }, { transform: 'translateY(-160%)' }], 260, { easing: 'cubic-bezier(.4,0,1,1)', fill: 'both', bebas: 1 }); a.finished.then(() => e.remove(), () => 0); };
    this.an(e, [{ transform: 'translateY(-160%)' }, { transform: 'none' }], 620, { easing: E.lentur, bebas: 1 }); setTimeout(tutup, 5200);
    let y0 = null; e.addEventListener('pointerdown', v => { y0 = v.clientY; }); e.addEventListener('pointermove', v => { if (y0 != null && v.clientY < y0 - 14) { e.geser = 1; tutup(); } });
    e.addEventListener('click', () => { if (e.geser) return; const x = S.notif[0]; x.baca = true; tutup(); if (n.ke) bukaKe(n.ke, n.mode); });
    if (this.atas?.id == 'beranda' || this.atas?.id == 'dasbor') $('.lnc', this.cur)?.classList.add('ada');
  }
};
const NAVI = { belajar: [['beranda', 'Beranda', 'beranda'], ['cari', 'Cari', 'cari'], ['kalender', 'Kalender', 'kalender'], ['chat', 'Chat', 'chat'], ['profil', 'Profil', 'profil']], mengajar: [['beranda', 'Beranda', 'dasbor'], ['pesanan', 'Pesanan', 'pesanan'], ['jadwal', 'Jadwal', 'jadwal'], ['chat', 'Chat', 'chat'], ['profil', 'Profil', 'profil']] };

/* ---------- Dunia Growie: hanya tempat yang sedang terlihat yang digambar ---------- */
const Dunia = {
  slot: 0, gx: 0,
  siap() {
    const d = $('.dunia'); this.el = d; d.innerHTML = '<div class="dg"><div class="dy"><div class="dx"></div></div></div><div class="gw"><div class="gs"><div class="gy"></div></div></div><div class="psw"></div>';
    this.dg = $('.dg', d); this.dy = $('.dy', d); this.dx = $('.dx', d); this.gw = $('.gw', d); this.gs = $('.gs', d); this.gr = new Growie($('.gy', d), { pose: 'netral' }); this.sms = {};
  },
  tempat(p) { let e = $(`.pl[data-p=${p}]`, this.dx); if (!e) { e = document.createElement('div'); e.className = 'pl'; e.dataset.p = p; e.innerHTML = PETA[p](1); this.dx.append(e); if (p == 'ruang') { this.gbrPapan(e, ''); } if (p == 'ruang' || p == 'kampus') this.orang(this.ot || 'rara'); if (p == 'celengan') this.koin(this.nk || 0); if (p == 'kalender') this.angka(); } return e; },
  ke(p, { h, pose, x, s, z = 1, arah = 1, langsung }) {
    const el = this.tempat(p), ganti = p != this.p, y = h - 24; langsung = langsung || !this.p;
    if (ganti) { const lama = this.pe; this.slot += langsung ? 0 : arah; el.style.left = this.slot * 560 + 'px'; el.style.display = ''; void el.offsetWidth;
      if (lama && !langsung) { const b = Math.max(this.slot, this.slot - arah), i = Math.abs(this.slot) % SAMBUNG.length; let m = $('.smb', this.dx); if (!m) { m = document.createElement('div'); m.className = 'smb'; this.dx.append(m); } m.innerHTML = svg(SAMBUNG[i]); m.style.left = b * 560 + 'px'; m.style.display = ''; clearTimeout(this.tb); this.tb = setTimeout(() => { $$('.pl', this.dx).forEach(e => { if (e != this.pe) e.style.display = 'none'; }); m.style.display = 'none'; }, 900 * G.lambat); } else if (lama) lama.style.display = 'none';
      if (lama) lama.classList.remove('hd'); this.pe = el; this.p = p; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('hd'))); this.el.dataset.p = p; }
    this.el.classList.toggle('diam', !!langsung);
    this.dx.style.transform = `translate3d(${-(this.slot * 560 + 83.5)}px,0,0)`; this.dy.style.transform = `translate3d(0,${y}px,0) scale(${z})`; this.h = h;
    const gerak = (ganti ? arah * 393 : 0) + x - this.gx; this.gx = x; this.gw.style.transform = `translate3d(${x}px,${y + 18 - 252}px,0)`; this.gs.style.transform = `scale(${s})`; if (langsung) { void this.el.offsetWidth; this.el.classList.remove('diam'); }
    this.warna(); clearTimeout(this.tj); this.nm = pose; this.gw.style.visibility = pose == 'tiada' ? 'hidden' : '';
    if (pose == 'tiada') return; if (Math.abs(gerak) > 60 && !langsung && !calm.matches) { const a = gerak < 0 ? -1 : 1, l = Math.abs(gerak) > 240; this.gr.pose(l ? 'lari' : 'jalan', false, { toleh: (l ? .6 : .55) * a, miring: (l ? 9 : 3) * a, ht: (l ? 3 : 2) * a }); this.gr.lj = l ? 2 : 1; this.tj = setTimeout(() => { this.gr.lj = 0; this.gr.pose(this.nm); }, 600 * G.lambat); } else { this.gr.lj = 0; this.gr.pose(pose, !!langsung); }
  },
  pose(n, loncat) { this.nm = n; if (this.gr.lj) return; this.gr.pose(n); if (loncat) this.gr.loncat(loncat); },
  geser(y, langsung) { const f = `translate3d(0,${y}px,0)`; this.dg.style.transform = f; this.gw.parentNode.style.setProperty('--x', 0); this.gw.style.translate = `0 ${y}px`; if (langsung) this.terlihat(true); },
  terlihat(v) { this.gr.tampak = v && !this.mati; },
  diamkan(v) { this.mati = v; this.el.classList.toggle('tidur', v); this.gr.tampak = !v; },
  /* langit mengikuti jam */
  waktu(t) { const h = D_(t).getUTCHours(), w = h < 5 || h >= 18 ? 'malam' : h < 11 ? 'pagi' : h < 16 ? 'siang' : 'sore'; if (this.w == w) return; this.el.classList.remove('w-' + this.w); this.el.classList.add('w-' + w); this.w = w; this.warna(); },
  warna() { App.sbWarna(this.p == 'rak' || (this.p == 'kampus' && this.w == 'malam' && this.v != 'o')); },
  ruang(v) { this.v = v; this.el.dataset.v = v; this.warna(); },
  /* jam dinding turun sampai tepat di bawah tombol kanan atas, di HP pendek maupun tinggi */
  meja(v) { this.el.dataset.meja = v ? 1 : 0; if (v) this.el.style.setProperty('--jy', Math.max(10, App.sa + 419 - App.th(392)) + 'px'); },
  orang(id) { this.ot = id; $$('.tt,.tl', this.dx).forEach(i => { const s = TENTOR[id] ? `img/ta-${id}.webp` : POTRET[id] ? 'data:image/svg+xml,' + encodeURIComponent(potret(POTRET[id]).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')) : ''; if (s) { if (i.getAttribute('src') != s) i.src = s; } }); },
  gbrPapan(r, g) { const e = $('.papan', r); if (!e) return; const k = PAPAN[g] != null ? g : ''; if (e.dataset.k == k) return; const L = e.innerHTML; e.dataset.k = k; e.innerHTML = PAPAN[k]; if (L) $$('.kp', e).forEach((x, i) => App.an(x, [{ strokeDashoffset: 1, strokeOpacity: 0 }, { strokeOpacity: 1, offset: .02 }, { strokeDashoffset: 0, strokeOpacity: 1 }], 520, { delay: i * 70, easing: E.io, bebas: 1 })); },
  papan(g) { this.gbrPapan(this.tempat('ruang'), g); },
  durasi(d) {
    const r = this.tempat('ruang'), a = (+d || 0) / 60 * 360, dari = this.sd || 0, mul = performance.now(), me = this.ds = {}; this.sd = a;
    const gb = (v, v0) => { const e = $(v0 ? '.juring2' : '.juring', r), k = Math.min(v, 359.9), q = k * Math.PI / 180, x = 432 + 29 * Math.sin(q), y = -296 - 29 * Math.cos(q); e.setAttribute('d', v > 0 ? `M432,-296V-325A29,29 0 ${k > 180 ? 1 : 0} 1 ${x.toFixed(1)},${y.toFixed(1)}Z` : ''); if (v0) return; $('.juring2', r).setAttribute('d', ''); if (v > 361) gb(v - 360, 1); $('.jrm', r).setAttribute('transform', `rotate(${v} 432 -296)`); };
    if (calm.matches || dari == a) return gb(a); const lk = t => { if (this.ds != me) return; const q = Math.min(1, (t - mul) / (520 * G.lambat)), z = 1 - (1 - q) ** 3; gb(dari + (a - dari) * z); if (q < 1) requestAnimationFrame(lk); }; requestAnimationFrame(lk);
  },
  angka() { const e = $('.pl[data-p=kalender]', this.dx); if (!e) return; let a = $('.angka', e); if (!a) { a = document.createElement('div'); a.className = 'angka'; e.append(a); } const x = tgl(S.kini); if (a.dataset.v == x) return; const ada = a.dataset.v; a.dataset.v = x; a.innerHTML = `<small>${hari(S.kini)}</small><b>${x}</b>`; if (ada) App.an($('b', a), [{ transform: 'rotateX(-90deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 420, { bebas: 1, easing: E.lentur }); },
  koin(n) { this.nk = n; const e = $('.pl[data-p=celengan] .koin', this.dx); if (!e) return; const j = n <= 0 ? 0 : Math.min(26, Math.max(3, Math.round(n / 9000))), ada = e.childElementCount; e.innerHTML = Array.from({ length: j }, (_, i) => { const b = Math.floor(i / 6), k = i % 6, x = 172 + k * 23.5 + (b % 2 ? 6 : 0) + ((i * 37) % 5), y = -72 - b * 13 - ((i * 13) % 4); return `<g transform="translate(${x} ${y})"><g class="kn"><ellipse rx="14" ry="9" fill="#c98a1c"/><ellipse cy="-3" rx="14" ry="9" fill="${W_.mas}"/><ellipse cy="-3" rx="8" ry="5" fill="#f7dc8c"/></g></g>`; }).join(''); if (j > ada) $$('.kn', e).slice(ada).forEach((x, i) => App.an(x, [{ transform: 'translateY(-190px)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'none', opacity: 1 }], 620, { delay: 350 + i * 45, easing: 'cubic-bezier(.4,0,.7,1.2)', bebas: 1 })); }
};

/* ---------- laci bawah: ditutup dengan silang, area gelap, atau digeser ke bawah ---------- */
const Laci = {
  ada: null,
  buka(html, { judul = '', kls = '', tutup } = {}) {
    if (this.ada) this.tutup(true); const w = document.createElement('div'); w.className = 'tirai'; w.innerHTML = `<div class="gelap"></div><section class="laci ${kls}" role="dialog" aria-modal="true" aria-label="${aman(judul.replace(/<[^>]*>/g, '')) || 'Pilihan'}"><div class="ujung"><i></i>${judul ? `<h2>${judul}</h2>` : ''}<button class="slg" aria-label="Tutup">${I('silang')}</button></div><div class="isilaci">${html}</div></section>`;
    $$('.kabar').forEach(e => e.remove()); App.vp.append(w); this.ada = w; w.saatTutup = tutup; const l = $('.laci', w), g = $('.gelap', w); App.cur.inert = true; Demo.el.classList.add('sembunyi'); l.tabIndex = -1; l.focus({ preventScroll: true });
    App.an(g, [{ opacity: 0 }, { opacity: 1 }], 240, { bebas: 1 }); App.an(l, [{ transform: 'translateY(100%)' }, { transform: 'none' }], 460, { easing: E.laci, bebas: 1 });
    g.addEventListener('click', () => this.tutup()); $('.slg', w).addEventListener('click', () => this.tutup());
    const u = $('.ujung', w); let y0 = null, y = 0, t0 = 0; u.addEventListener('pointerdown', e => { if (e.target.closest('.slg')) return; y0 = e.clientY; t0 = e.timeStamp; u.setPointerCapture(e.pointerId); }); u.addEventListener('pointermove', e => { if (y0 == null) return; y = Math.max(-14, (e.clientY - y0) / App.k); l.style.transform = `translateY(${y}px)`; g.style.opacity = Math.max(0, 1 - y / 500); });
    const lepas = e => { if (y0 == null) return; y0 = null; const cepat = y / Math.max(1, e.timeStamp - t0); if (y > 120 || (y > 30 && cepat > .5)) return this.tutup(false, y); l.style.transform = ''; g.style.opacity = ''; App.an(l, [{ transform: `translateY(${y}px)` }, { transform: 'none' }], 380, { easing: E.lentur, bebas: 1 }); y = 0; }; u.addEventListener('pointerup', lepas); u.addEventListener('pointercancel', lepas);
    return l;
  },
  tutup(cepat, y = 0) { const w = this.ada; if (!w) return; this.ada = null; Demo.el.classList.remove('sembunyi'); w.inert = true; if (App.cur) App.cur.inert = false; w.saatTutup?.(); if (cepat === true) return w.remove(); const l = $('.laci', w); l.style.transform = ''; const a = App.an(l, [{ transform: `translateY(${y}px)` }, { transform: 'translateY(105%)' }], 260, { easing: 'cubic-bezier(.4,0,.9,.6)', fill: 'both', bebas: 1 }); App.an($('.gelap', w), [{ opacity: 1 }, { opacity: 0 }], 240, { fill: 'both', bebas: 1 }); const h = () => w.remove(); a.finished.then(h, h); },
  isi(html, arah = 1) { const l = this.ada && $('.isilaci', this.ada); if (!l) return; const k = $('.laci', this.ada), h0 = k.offsetHeight; l.innerHTML = html; const h1 = k.offsetHeight; App.an(k, [{ transform: `translateY(${h1 - h0}px)` }, { transform: 'none' }], 380, { easing: E.laci, bebas: 1 }); App.an(l, [{ opacity: 0, transform: `translateX(${36 * arah}px)` }, { opacity: 1, transform: 'none' }], 300, { bebas: 1 }); }
};
/* pertanyaan dengan dua tombol */
const tanya = ({ judul, isi = '', ya, tidak = 'Tidak jadi', kls = '' }) => new Promise(r => { let jwb = false; const l = Laci.buka(`${isi ? `<p>${isi}</p>` : ''}<div class="dua-tb"><button class="tb" data-j="1">${ya}</button><button class="tb pucat" data-j="0">${tidak}</button></div>`, { judul, kls: 'tny ' + kls, tutup: () => r(jwb) }); l.addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) { jwb = b.dataset.j == '1'; Laci.tutup(); } }); });

/* angka yang berputar per digit */
const gulung = (el, teks) => { if (!el) return; const lama = el.dataset.v ?? el.textContent; if (lama == teks) return; el.dataset.v = teks; const naik = (+teks.replace(/\D/g, '') || 0) >= (+lama.replace(/\D/g, '') || 0) ? 1 : -1, N = teks.length; el.setAttribute('aria-label', teks); el.innerHTML = [...teks].map((c, i) => { const o = lama[lama.length - N + i]; return `<span class="dgt" data-l="${o && o != c ? o : ''}"><i>${c}</i></span>`; }).join(''); $$('.dgt', el).forEach((d, i) => { if (!d.dataset.l) return; const g = document.createElement('i'); g.className = 'lm'; g.textContent = d.dataset.l; d.append(g); App.an(d.firstChild, [{ transform: `translateY(${100 * naik}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 340, { delay: i * 18, bebas: 1 }); const a = App.an(g, [{ transform: 'none', opacity: 1 }, { transform: `translateY(${-100 * naik}%)`, opacity: 0 }], 340, { delay: i * 18, fill: 'both', bebas: 1 }); a.finished.then(() => g.remove(), () => g.remove()); }); };

/* ---------- waktu cerita berjalan maju ---------- */
async function majuKe(t) {
  if (t <= S.kini) return; const dari = S.kini, jauh = t - dari; S.kini = t; const j = $('.sb .jm'); const besar = jauh > 40 * MNT;
  if (!besar || calm.matches) { j.textContent = jam(t); Dunia.angka(); return; }
  const w = document.createElement('div'); w.className = 'lompat'; const n = Math.round(jauh / HARIMS), teks = relatifMaju(jauh);
  w.innerHTML = `<div class="lgt2"></div><div class="busur"><i class="mth"></i><i class="bln"></i></div><p><b>${teks}</b><span>${hari(dari)}, ${jam(dari)}</span></p>`; App.vp.append(w); const sp = $('span', w);
  App.an(w, [{ opacity: 0 }, { opacity: 1 }], 240, { bebas: 1 }); const mal = Math.min(2, Math.max(.5, jauh / HARIMS)), lama = 1100 + Math.min(500, n * 150); const br = $('.busur', w);
  App.an(br, [{ transform: 'rotate(-40deg)' }, { transform: `rotate(${360 * Math.ceil(mal) - 40 + (malam(t) ? 180 : 0)}deg)` }], lama, { easing: E.io, fill: 'both', bebas: 1 });
  App.an($('.lgt2', w), Array.from({ length: Math.ceil(mal) * 2 + 1 }, (_, i) => ({ opacity: i % 2 ? 1 : 0 })), lama, { easing: 'linear', fill: 'both', bebas: 1 });
  const m0 = performance.now(); await new Promise(r => { const f = z => { const q = Math.min(1, (z - m0) / lama), e = q < .5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2, x = dari + jauh * e; sp.textContent = `${hari(x)}, ${jam(Math.round(x / 6e5) * 6e5)}`; q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
  sp.textContent = `${hari(t)}, ${jam(t)}`; j.textContent = jam(t); Dunia.angka(); await wait(260); const a = App.an(w, [{ opacity: 1 }, { opacity: 0 }], 260, { fill: 'both', bebas: 1 }); a.finished.then(() => w.remove(), () => w.remove());
}
const relatifMaju = d => d >= HARIMS * 1.5 ? `${Math.round(d / HARIMS)} hari kemudian` : d >= 20 * JAMMS ? 'Besoknya' : d >= JAMMS ? `${Math.round(d / JAMMS)} jam kemudian` : `${Math.round(d / MNT)} menit kemudian`;

/* ---------- ketukan ---------- */
const jalankan = (teks, el) => { const [n, ...v] = teks.split(':'); const d = LAYAR[App.atas?.id]; const f = (d?.a && d.a[n]) || A[n]; if (!f) { console.error('tombol tanpa tujuan', teks); return App.kabar('Bagian ini sedang disiapkan.'); } return f.call(d, ...v, el); };
App.vp.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.alasan) return App.alasan(b, b.dataset.alasan); jalankan(b.dataset.a, b); });
App.vp.addEventListener('input', e => { const m = e.target.dataset?.m; if (!m) return; const t = App.atas; (t.par.f ??= {})[m] = e.target.value; LAYAR[t.id].ubah?.(m, e.target.value, t.par, e.target); });
App.vp.addEventListener('keydown', e => { if (e.key == 'Escape' && Laci.ada) Laci.tutup(); if (e.key == 'Enter' && e.target.dataset?.enter) { e.preventDefault(); e.target.blur(); jalankan(e.target.dataset.enter, e.target); } });
A.balik = () => App.balik(); A.tab = id => App.tab(id); A.ke = (id, ...v) => bukaKe([id, ...v].join(':'));
A.tutup = () => Laci.tutup(); A.kabar = t => App.kabar(t);
/* tujuan berbentuk teks, misalnya "detail:3" */
const bukaKe = (s, mode) => { const [id, v] = s.split(':'); const par = v != null ? { id: isNaN(v) ? v : +v } : {}; if (mode && mode != S.mode) { S.mode = mode; App.tumpuk = [{ id: mode == 'belajar' ? 'beranda' : 'dasbor', par: {} }]; } if (LAYAR[id]?.akar) return App.tab(id); if (App.atas?.id == id && App.atas.par.id === par.id) return App.segar({ atas: 1 }); App.buka(id, par); };
