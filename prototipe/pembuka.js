/* Layar 11, pembuka: splash wajah Growie, lalu onboarding tiga tempat.
   Growie (murid, kacamata di atas kepala) ditemani Migow (tentor, kacamata di mata) dari kampus, ke ruang kelas, ke celengan. */
const { splash, sambungan } = (() => {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lr = (a, b, t) => a + (b - a) * t, bag = (t, a, b) => cl((t - a) / (b - a));
  const out = t => 1 - (1 - t) ** 3, inn = t => t * t * t, io = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, balik = t => 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2, halus = t => t * t * (3 - 2 * t), pegasan = t => t >= 1 ? 1 : 1 - Math.exp(-6.2 * t) * Math.cos(11 * t);
  const bikin = (c, h = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; return e; };
  const px = v => v.toFixed(1) + 'px';
  /* satu gerakan pada satu waktu untuk tiap pemilik; berhenti sendiri kalau elemennya sudah dilepas */
  const jalankan = (o, k, L, f, usai) => { const id = o['_' + k] = {}; let t0 = 0; const g = w => { if (o['_' + k] != id || !o.e.isConnected) return; if (!t0) t0 = w; const t = cl((w - t0) / L / G.lambat); f(t); if (t < 1) requestAnimationFrame(g); else { o['_' + k] = 0; usai?.(); } }; requestAnimationFrame(g); };

  /* ---------- logo per huruf ---------- */
  const TITIK = { A: 167, m: 414, i: 542, G: 692, r: 860, o: 1010, w: 1228 };
  const buatLogo = lebar => { const e = bikin('plogo'), k = lebar / 1400, L = {}; e.setAttribute('role', 'img'); e.setAttribute('aria-label', 'AmiGrow'); for (const h in HURUF) { const s = L[h] = bikin('phrf', `<svg viewBox="0 0 1400 404" width="${lebar}" height="${404 * k}" aria-hidden="true"><path d="${HURUF[h]}" fill="#fff" fill-rule="evenodd"/></svg>`); s.style.transformOrigin = `${TITIK[h] * k}px ${372 * k}px`; e.append(s); } return { e, L }; };

  /* ---------- gambar tiga tempat, lebar masing-masing 560 ---------- */
  const daunan = (x, y, s, r, f) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0,0C14,-20 44,-22 62,0C44,20 14,20 0,0Z" fill="${f}"/>`;
  const jdl = (x, y, w = 22, h = 34) => bb(x - 4, y - 4, w + 8, h + 8, W_.krem, 4, .8) + bb(x, y, w, h, W_.bir2, 3, .6) + gr(`M${x + w / 2},${y + 2}V${y + h - 2}`, W_.krem, 3);
  const kampus = () => svg(`<rect x="-4" y="-800" width="568" height="810" fill="#c5e6ee"/><path d="M-4,-120Q90,-190 210,-140T420,-160T564,-130V4H-4Z" fill="#a8cf9c"/><path d="M-4,-52Q110,-104 240,-66T564,-88V4H-4Z" fill="#8db47a"/>` +
    bb(168, -286, 244, 288, '#f6d3a6', 4) + bb(168, -286, 244, 16, W_.dd2, 0, 0) + pp([[146, -282], [290, -366], [434, -282]], W_.mrh, 9) + pp([[290, -366], [434, -282], [352, -282]], W_.mrh2, 7) +
    bb(254, -404, 72, 126, W_.dd, 4) + pp([[240, -400], [290, -462], [340, -400]], W_.mrh, 7) + pp([[290, -462], [340, -400], [310, -400]], W_.mrh2, 5) + el(290, -352, 24, 24, W_.krem) + el(290, -352, 18, 18, '#fff') + gr('M290,-352V-364M290,-352L299,-347', W_.mar, 3.4) +
    [188, 232, 326, 370].map(x => jdl(x, -250)).join('') + [188, 370].map(x => jdl(x, -180)).join('') + bb(248, -112, 84, 114, W_.rst, 8) + bb(288, -110, 4, 110, W_.mar, 0, 0) + gr('M290,-458V-486', W_.ky, 4) +
    pohon(74, 2, 2, W_.hj, W_.hj2) + pohon(500, 2, 1.7, W_.hj2, '#4f7848') + lantai(W_.dd2, W_.or2)) +
    `<svg class="pbd" viewBox="0 0 34 24" width="34" height="24" style="left:290px;top:-487px"><path d="M1,2Q10,-2 18,3T33,3L27,11 33,20Q25,24 17,20T1,20Z" fill="${W_.or}"/></svg>`;
  const kusut = 'M-62,4C-70,-46 -14,-62 -2,-22S-52,34 -56,-6S20,-58 38,-24S-6,44 -26,16S34,-44 58,-8S30,50 6,26S44,-20 64,14';
  const kelas = () => svg(bb(-4, -800, 568, 810, W_.bir, 0, 0) + `<path d="M-4,-70Q200,-75 564,-71V4H-4Z" fill="${W_.bir2}"/>` + lantai(W_.or2, W_.rst) +
    gr('M40,-520Q290,-430 560,-520', W_.krem, 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const t = .1 + i * .1, x = lr(lr(40, 290, t), lr(290, 560, t), t), y = lr(lr(-520, -430, t), lr(-430, -520, t), t); return `<path d="M${x - 17},${y - 2}h34l-17,36Z" fill="${[W_.mrh, W_.mas, W_.krem, W_.or][i % 4]}"/>`; }).join('') +
    bb(100, -396, 262, 218, W_.ky, 9) + bb(111, -385, 240, 196, '#2f5f52', 5) + bb(116, -186, 230, 10, W_.ky2, 3) + bb(262, -193, 28, 8, W_.krem, 3) + bb(296, -192, 16, 7, W_.mas, 3) +
    `<g transform="translate(3 6)">${el(420, -366, 35, 35, W_.krem) + el(420, -366, 28, 28, '#fff') + gr('M420,-366V-385', W_.mar, 4) + gr('M420,-366H433', W_.mar, 4) + el(420, -366, 3.5, 3.5, W_.mar)}</g>` + pot(512, 0, 1.1)) +
    `<svg class="pbp" viewBox="-120 -98 240 196" width="240" height="196" style="left:111px;top:-385px" fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="ksu" transform="translate(-2 6) scale(1.3)"><path pathLength="1" d="${kusut}" stroke="${W_.krem}" stroke-width="5"/></g><g class="lmp" transform="translate(0 4) scale(1.12)"><path pathLength="1" d="M-17,38V27C-38,14 -44,0 -44,-18A44,44 0 0 1 44,-18C44,0 38,14 17,27V38Z" stroke="#ffe08a" stroke-width="6"/><path pathLength="1" d="M-15,50H15M-9,61H9" stroke="${W_.krem}" stroke-width="6"/><path pathLength="1" d="M-7,36V6Q-22,2 -14,-8Q-4,-12 0,4Q4,-12 14,-8Q22,2 7,6V36" stroke="#ffe08a" stroke-width="4"/></g><g class="sin" transform="translate(0 4) scale(1.08)"><path pathLength="1" d="M-58,-30L-76,-38M-62,2H-82M58,-30L76,-38M62,2H82M-40,-66L-52,-82M40,-66L52,-82" stroke="${W_.or}" stroke-width="6"/></g></svg>`;
  const bkTumpuk = [[330, 26, 140, W_.mrh, W_.mas], [342, 24, 122, W_.bir2, W_.krem], [334, 26, 132, W_.hj, W_.dd], [346, 24, 112, W_.mas, W_.rst]];
  const toples = 'M182,-262H294Q292,-248 300,-240Q328,-226 328,-190V-34Q328,-2 296,-2H180Q148,-2 148,-34V-190Q148,-226 176,-240Q184,-248 182,-262Z';
  const celengan = () => svg(bb(-4, -800, 568, 810, W_.dd, 0, 0) + `<path d="M-4,-78Q200,-84 564,-79V4H-4Z" fill="${W_.dd2}"/>` + lantai(W_.rst, W_.mar) + jendela(112, -424, 92, 96) + bb(326, -362, 170, 12, W_.ky, 4) + deret(334, -362, 152, 50) + el(290, 16, 236, 15, W_.mrh) + el(290, 15, 200, 10, W_.or) +
    (() => { let y = 0; return bkTumpuk.map(([x, h, w, f, g]) => { y -= h; return bb(x, y, w, h, f, 5) + bb(x + 10, y + 3, 7, h - 6, g, 1, .3) + bb(x + w - 17, y + 3, 7, h - 6, g, 1, .3); }).join(''); })() + `<path d="${toples}" fill="#fff" opacity=".42"/>`);
  const tplDepan = () => svg(`<path d="${toples}" fill="#fff" opacity=".16"/>` + gr('M168,-186V-96M168,-72V-64', '#fff', 8, 'opacity=".85"') + bb(174, -274, 128, 17, W_.or, 8) + bb(182, -270, 112, 4, '#ffb566', 2, .3));
  const mejaDepan = () => svg(bb(98, -64, 152, 13, W_.rst, 6) + bb(108, -52, 132, 78, W_.ky, 5) + bb(120, -40, 108, 54, W_.ky2, 5) + bb(134, -72, 54, 8, W_.krem, 2, .6) + gr('M200,-67L222,-80', W_.mas, 5));
  const PILAR = [0, 1].map(i => `<g transform="translate(280 0)">${bb(-42, -800, 84, 1560, [W_.ky, W_.krem][i], 0, 0) + bb(-42, -800, 15, 1560, [W_.ky2, W_.dd][i], 0, 0) + bb(28, -800, 14, 1560, [W_.ky2, W_.dd][i], 0, 0) + bb(-50, -30, 100, 70, [W_.mar, W_.mrh][i], 6) + bb(-48, -420, 96, 20, [W_.mar, W_.mrh][i], 6)}</g>`), pilar = i => bikin('psb', svg(PILAR[i]));
  const koinG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -13 32 26" width="44" height="36"><ellipse cy="2" rx="14" ry="9" fill="#c98a1c"/><ellipse cy="-1" rx="14" ry="9" fill="${W_.mas}"/><ellipse cy="-1" rx="8" ry="5" fill="#f7dc8c"/></svg>`;
  const tmpKoin = i => { const b = Math.floor(i / 5), k = i % 5; return [174 + k * 30 + (b % 2 ? 8 : 0) + (i * 37) % 5, -21 - b * 20 - (i * 13) % 5]; };

  /* ---------- onboarding ---------- */
  const TEKS = [['Every Friend Has', 'Something to Teach'], ['Learn from Someone', 'Who Gets You'], ['Share Your Skills.', 'Earn Your Worth.']];
  /* tempat berdiri: x, y, ukuran, arah hadap saat diam */
  const PG = [[202, 0, 1, 1], [734, 0, .8, 1], [1255, 6, .69, 1]], PM = [[372, 0, 1, 1], [960, 0, 1.08, 1], [1520, -99, .88, 1]];
  const KOIN = 25, tmpAda = Array.from({ length: KOIN }, (_, i) => tmpKoin(i));
  class Pembuka {
    constructor(e, par) {
      this.e = e; this.par = par; this.p = par.s || 0; this.mIn = par.splash ? 1 : 0; this.lom = 0; this.kam = null; this.tunda = []; this.nk = 0;
      const H = App.H, yP = this.yP = App.panel; this.y0 = yP - 26; this.k = cl(this.y0 / 520, .78, 1.08);
      e.innerHTML = `<div class="pdn"><div class="pw"></div><div class="phn1"></div></div><div class="ppk" style="height:${H - yP}px">${gunting()}<div class="pjd">${TEKS.map((b, i) => `<h1 class="slo">${b.map(l => `<span class="pbr">${l.split(' ').map(w => `<span>${w}</span>`).join(' ')}</span>`).join('')}</h1>`).join('')}</div><div class="ttk3" role="img"><i></i><i></i><i></i></div></div><div class="kk"><button class="tb pucat" data-a="ke:masuk" style="flex:.7">Masuk</button><button class="tb" data-a="lanjutS">Lanjut</button></div><button class="lwt" data-a="lewati">Lewati</button>`;
      const w = this.w = $('.pw', e); this.tp = [kampus, kelas, celengan].map((f, i) => { const d = bikin('ptp', f()); d.style.left = i * 560 + 'px'; w.append(d); return d; });
      const sela = (c, i, h = '') => { const d = bikin(c, h); d.style.left = i * 560 + 'px'; w.append(d); return d; };
      /* langit kampus: matahari, awan, dan pesawat kertas */
      const sun = bikin('psn', `<svg viewBox="-100 -100 200 200" width="200" height="200">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M-6,-62L0,-88 6,-62Z" fill="#ffcf6b"/>`).join('')}<circle r="48" fill="#ffc04f"/></svg>`); const hl = $('svg', this.tp[0]); hl.after(sun);
      this.aw = [[96, -312, .6], [374, -386, .85], [330, -470, .5]].map(([x, y, s], i) => { const d = bikin('paw paw' + i % 2, `<svg viewBox="-30 -70 130 75" width="${130 * s}" height="${75 * s}">${awan(0, 0, 1)}</svg>`); d.style.cssText = `left:${x}px;top:${y - 70 * s}px`; this.tp[0].append(d); return d; });
      this.psw = bikin('pps', `<svg viewBox="0 0 60 44" width="54" height="40"><path d="M2,18L58,2 38,40 25,26Z" fill="#fff"/><path d="M58,2L25,26 26,40 33,31Z" fill="#f3c999"/><path d="M58,2L33,31 38,40Z" fill="#fde2ca"/></svg>`); this.tp[0].append(this.psw);
      const orang = (siapa, z) => { const o = bikin('por', '<i></i><div class="prg"></div>'); o.style.zIndex = z; w.append(o); const g = new Growie($('.prg', o), { pose: 'netral', siapa }); return { o, g, r: $('.prg', o), b: $('i', o) }; };
      this.M = orang('migow', 1); this.kn = sela('pkn', 2); sela('ptp pdp', 2, tplDepan()).style.zIndex = 3; this.Gr = orang('', 4); this.mj = sela('ptp pdp', 1, mejaDepan()); this.mj.style.zIndex = 5;
      this.tos = sela('pbt', 0, `<svg viewBox="-60 -60 120 120" width="120" height="120">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="rotate(${a})" d="M0,-26V-44" stroke="${a % 90 ? '#fff' : '#ffd21f'}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')}</svg>`); this.tos.style.zIndex = 5;
      this.pl = [0, 1].map(i => { const d = pilar(i); d.style.left = i * 560 + 280 + 'px'; w.append(d); return d; });
      $('.phn1', e).innerHTML = `<svg viewBox="0 0 220 190" width="220" height="190">${gr('M-10,20Q70,26 150,74M50,28Q70,60 76,104M96,46Q130,40 168,30', W_.ky, 9)}${[[150, 74, 1, 30], [130, 62, .9, 96], [112, 52, .85, -30], [76, 104, 1, 80], [70, 80, .85, 150], [74, 86, .8, 10], [168, 30, .8, -14], [140, 36, .8, 60], [40, 26, .9, 110], [16, 20, 1, 70], [22, 18, .9, 20], [92, 46, .8, 130], [58, 40, .7, 20]].map(([x, y, s, r], i) => daunan(x, y, s, r, i % 2 ? W_.hj2 : W_.hj)).join('')}</svg>`; this.rt = $('.phn1', e);
      this.jd = $$('.slo', e).map(h => $$('.pbr>span', h)); this.hs = $$('.slo', e); this.tt = $$('.ttk3 i', e);
      this.isiKoin(this.p > 1.5 ? 6 : 0); this.geseran(); this.arah = 1; this.set(this.p); if (!par.splash) this.tiba(this.p);
    }
    nanti(ms, f) { this.tunda.push(setTimeout(() => { if (this.e.isConnected && !this.lepas) f(); }, ms * G.lambat)); }
    bersih() { this.tunda.forEach(clearTimeout); this.tunda = []; }
    pose(o, n, t) { if (o.nm != n) { o.nm = n; o.g.pose(n, false, t); } }
    taruh(o, x, y, s, f) { o.o.style.transform = `translate3d(${px(x)},${px(y)},0) scale(${s.toFixed(4)})`; if (o.f != f) { o.f = f; o.r.style.transform = f < 0 ? 'scaleX(-1)' : ''; } }
    /* p: 0 sampai 2. Kamera, orang, dan judul semuanya dihitung dari p, jadi ikut jari saat digeser */
    set(p) {
      const P = cl(p, 0, 2), i = Math.min(1, Math.floor(P)), z = P - i, cam = 280 + 560 * p, d = p - this.p, n = Math.round(P); if (Math.abs(d) > .0005) this.arah = d > 0 ? 1 : -1; this.p = p;
      const zm = [1, 1.02, 1], ks = this.k * lr(zm[i], zm[i + 1], io(z)) * (1 - .07 * Math.sin(z * Math.PI));
      const K = this.kam, kd = K ? `translate3d(${px(K.x)},${px(K.y)},0) scale(${K.r.toFixed(4)}) translate3d(${px(-K.tx)},${px(-K.ty)},0) ` : ''; this.w.style.transform = kd + `translate3d(196.5px,${this.y0}px,0) scale(${ks.toFixed(4)}) translate3d(${px(-cam)},0,0)`; this.rt.style.transform = K ? `translate3d(${px(-170 * K.w)},${px(-150 * K.w)},0) scale(${(1 + K.w * .7).toFixed(4)})` : `translate3d(${px(-p * 620)},0,0)`; this.rt.style.display = p > .6 ? 'none' : '';
      this.tp.forEach((t, j) => { const v = Math.abs(P - j) > 1.001 ? 'hidden' : ''; if (t.style.visibility != v) t.style.visibility = v; });
      if (P < 1 && z) this.aw.forEach((a, j) => { a.style.translate = px(P * [150, 90, 210][j]); });
      const lari = z > .015 && z < .985, A = (T, t) => { const q = T[i], r = T[i + 1]; return [lr(q[0], r[0], t), t, lr(q[2], r[2], t)]; };
      { const [x, t, s] = A(PG, z ** 1.12); this.taruh(this.Gr, x, lr(PG[i][1], PG[i + 1][1], t), s, 1); this.jalan(this.Gr, lari); }
      { const [x, t, s] = A(PM, 1 - (1 - z) ** 1.4), y0 = PM[i][1], y1 = PM[i + 1][1], q = bag(z, .66, .97), y = lr(y0, y1, halus(q)) - (y1 != y0 ? Math.sin(q * Math.PI) * 58 : 0) - this.lom; this.taruh(this.M, x + this.mIn * 250, y, s, 1); this.M.b.style.opacity = y < -4 ? 0 : ''; this.jalan(this.M, lari); }
      this.jd.forEach((K, j) => { const e = p - j, on = Math.abs(e) < .62; this.hs[j].style.visibility = on ? '' : 'hidden'; if (on) K.forEach((k, m) => { const t = cl(Math.abs(e) * 2.6 - (e < 0 ? .32 : 0) - (e < 0 ? m : K.length - m) * .05); k.style.transform = `translate3d(0,${(t * 115 * (e < 0 ? 1 : -1)).toFixed(1)}%,0)`; }); });
      if (n != this.n) { this.n = n; this.tt.forEach((t, j) => t.classList.toggle('on', j == n)); this.tt[0].parentNode.setAttribute('aria-label', `Layar ${n + 1} dari 3`); this.hs.forEach((h, j) => h.setAttribute('aria-hidden', j != n)); this.par.s = n; }
    }
    jalan(o, ya) { if (calm.matches) ya = 0; if (this.dtg && o == this.M) return; o.g.lj = ya ? this.jari ? 1 : 2 : 0; if (ya) this.pose(o, (this.jari ? 'jalan' : 'lari') + (this.arah < 0 ? 'k' : '')); }
    ke(n) { const a = this.p, d = Math.abs(n - a); this.bersih(); this.tuju = n; if (d < .002 || calm.matches) { this._p = 0; this.set(n); return this.tiba(n); } this.arah = n > a ? 1 : -1; this.berhenti(); this.tos.classList.remove('on'); if (n == 2 && a < 1.5) this.isiKoin(0); if (n == 1 && Math.abs(a - 1) > .5) this.papan(0); const e = d > .9 ? t => lr(halus(t), io(t), .25) : out; jalankan(this, 'p', 1100 * (.35 + .65 * Math.min(1, d)), t => this.set(lr(a, n, e(t))), () => { this.set(n); this.tiba(n); }); }
    berhenti() { this._m = 0; this.mIn = this.lom = this.dtg = 0; }
    /* Migow datang dari kanan: berlari, lalu melompat kecil tepat ke tos */
    datang() {
      this.dtg = 1; const m = this.M, g = this.Gr; m.g.jeda = 0; m.nm = 'larik'; m.g.pose('larik', true); m.g.lj = 2; let l = 0;
      jalankan(this, 'm', 700, t => { this.mIn = (1 - t) ** 1.7; const q = bag(t, .52, 1); this.lom = Math.sin(q * Math.PI) * 26; if (q > 0 && !l) { l = 1; m.g.lj = 0; this.pose(m, 'tosk'); this.pose(g, 'tos'); } this.set(this.p); }, () => { this.berhenti(); this.set(this.p); this.tepuk(); });
    }
    tepuk() { this.tos.classList.remove('on'); void this.tos.offsetWidth; this.tos.classList.add('on'); this.Gr.g.loncat(.45); this.M.g.loncat(.45); this.nanti(1100, () => { this.pose(this.Gr, 'sapa'); this.pose(this.M, 'sapak'); }); this.nanti(5000, () => { this.pose(this.Gr, 'tos'); this.pose(this.M, 'tosk'); this.nanti(300, () => this.tepuk()); }); }
    papan(v) { $('.pbp', this.e).dataset.v = v; }
    /* yang terjadi setelah sampai: tiap tempat punya cerita kecil yang berulang pelan */
    tiba(n) {
      this.bersih(); this.tuju = n; const g = this.Gr, m = this.M; g.g.lj = 0; if (!this.dtg) m.g.lj = 0; if (calm.matches) { this.mIn = 0; this.set(n); this.pose(g, ['sapa', 'kagum', 'tepuk'][n]); this.pose(m, ['sapak', 'ajar', 'senangk'][n]); this.papan(2); if (n == 2) this.isiKoin(KOIN); return; }
      if (n == 0) {
        if (!this.dtg) { if (this.mIn) this.datang(); else { this.pose(g, 'tos'); this.pose(m, 'tosk'); this.nanti(300, () => this.tepuk()); } }
        const terbang = () => { this.psw.classList.remove('on'); void this.psw.offsetWidth; this.psw.classList.add('on'); this.nanti(7400, terbang); }; this.nanti(900, terbang);
      }
      if (n == 1) {
        const putar = () => { this.papan(1); this.pose(g, 'bingung'); this.pose(m, 'pikir'); this.nanti(750, () => this.pose(m, 'ajar')); this.nanti(1100, () => { this.pose(m, 'ketuk'); this.papan(2); }); this.nanti(1550, () => this.pose(m, 'ajar')); this.nanti(1800, () => { this.pose(g, 'kagum'); g.g.loncat(.7); }); this.nanti(2500, () => this.pose(m, 'sapa')); this.nanti(4600, () => this.pose(g, 'senang')); this.nanti(8600, putar); }; putar();
      }
      if (n == 2) {
        this.pose(g, 'kagum'); this.pose(m, 'senangk'); const lempar = () => { if (this.nk >= KOIN) { this.pose(m, 'senangk'); m.g.loncat(.6); this.pose(g, 'tepuk'); return this.nanti(5200, () => { this.pose(m, 'sapak'); this.nanti(3000, () => { this.pose(m, 'senangk'); m.g.loncat(.5); }); }); } this.pose(m, 'lempark'); this.nanti(70, () => { for (let i = 0; i < 5; i++) this.koin(i); }); this.nanti(430, () => this.pose(m, 'senangk')); if (this.nk > 9) this.pose(g, 'tepuk'); this.nanti(820, lempar); }; this.nanti(120, lempar);
      }
    }
    isiKoin(n) { this.nk = 0; const b = `url("data:image/svg+xml,${encodeURIComponent(koinG)}")`; this.kn.replaceChildren(...tmpAda.map(([x, y]) => { const k = bikin('pko'); k.style.backgroundImage = b; k.style.transform = `translate(${x - 22}px,${y - 18}px)`; return k; })); while (this.nk < n) this.koin(0, 1); }
    koin(i, langsung) { if (this.nk >= KOIN) return; const k = this.kn.children[this.nk], [x, y] = tmpAda[this.nk++]; k.style.visibility = 'visible'; if (langsung) return; const X = 318, Y = -222, T = (a, b, r) => `translate(${a - 22}px,${b - 18}px) rotate(${r}deg)`, m = 238 + (i - 2) * 11; App.an(k, [{ transform: T(X, Y, 0), easing: 'cubic-bezier(.2,.6,.5,1)' }, { transform: T((X + m) / 2, -346, 160), offset: .34, easing: 'cubic-bezier(.5,0,.8,.6)' }, { transform: T(m, -262, 300), offset: .6, easing: 'cubic-bezier(.4,.3,.9,.7)' }, { transform: T(x, y, 360), offset: .86, easing: 'ease-out' }, { transform: T(x, y - 9, 360), offset: .93, easing: 'ease-in' }, { transform: T(x, y, 360) }], 700, { easing: 'linear', bebas: 1, delay: i * 65, fill: 'backwards' }); }
    /* digeser dengan jari; ketukan pada maskot dibalas dengan loncatan */
    geseran() {
      const e = $('.pdn', this.e), pk = $('.ppk', this.e); let x0 = null, p0 = 0, xa = 0, ta = 0, va = 0, jauh = 0;
      const turun = v => { x0 = xa = v.clientX; ta = v.timeStamp; va = jauh = 0; p0 = this.p; v.currentTarget.setPointerCapture(v.pointerId); };
      const gerak = v => { if (x0 == null) return; const d = (v.clientX - x0) / App.k; if (!jauh && Math.abs(d) < 8) return; if (!jauh) { jauh = 1; this._p = 0; this.berhenti(); this.jari = 1; this.bersih(); this.tos.classList.remove('on'); if (p0 < 1.5 && !this._p) this.p > 1.5 || this.isiKoin(0); } va = lr(va, (v.clientX - xa) / App.k / Math.max(1, v.timeStamp - ta), .6); xa = v.clientX; ta = v.timeStamp; let p = p0 - d / 330; if (p < 0) p *= .25; if (p > 2) p = 2 + (p - 2) * .25; this.set(p); };
      const lepas = v => { if (x0 == null) return; x0 = null; this.jari = 0; if (!jauh) { if (v.type == 'pointerup') this.ketuk(v); return; } const a = Math.round(p0), d = this.p - p0, n = va < -.35 || d > .3 ? Math.floor(this.p + 1) : va > .35 || d < -.3 ? Math.ceil(this.p - 1) : Math.round(this.p); if (this.p > 2.1 && a == 2) return LAYAR.sambut.a.lewati(); this.ke(cl(n, 0, 2)); };
      for (const z of [e, pk]) { z.addEventListener('pointerdown', turun); z.addEventListener('pointermove', gerak); z.addEventListener('pointerup', lepas); z.addEventListener('pointercancel', lepas); }
    }
    ketuk(v) { for (const o of [this.Gr, this.M]) { const r = o.r.getBoundingClientRect(); if (v.clientX > r.left + r.width * .1 && v.clientX < r.right - r.width * .2 && v.clientY > r.top && v.clientY < r.bottom) return o.g.loncat(.8); } }
  }

  L('sambut', {
    kls: 'smbt', gerak: 'pudar', akar: 1, tab: null, utuh: 1, isi: () => '',
    a: { lewati() { ingatKunjungan(1); App.buka('dataawal', { f: {}, s: 0 }); }, lanjutS() { const q = App.cur.pmb, n = q.tuju ?? Math.round(q.p); n >= 2 ? LAYAR.sambut.a.lewati() : q.ke(n + 1); } },
    masuk(e, par) { e.pmb = new Pembuka(e, par); if (par.splash) e.classList.add('tunggu'); }
  });

  /* ---------- splash: layar oranye ternyata wajah Growie ---------- */
  const MZ = 1960, AZ = 3280, CPT = 1.18, u = 250 / 1290, S0 = 330 / 684 / u;
  /* bintang kedipan: dari titik, ke titik (satuan gambar Growie, dihitung dari tengah wajah), ukuran, putaran, jeda, bentuk bintang */
  const BTG = [[250, -6, 338, -204, 62, -170, 0, 1], [262, 4, 372, -62, 24, 60, 80, 0], [262, -90, 256, -312, 28, -60, 130, 0]];
  /* Growie yang asli di layar tujuan; Growie splash mendarat tepat di sana lalu bertukar tempat */
  const letak = g => { const r = App.rect(g.svg), k = Math.min(r.w / 1290, r.h / 1530); return { g, x: r.x + (r.w - 1290 * k) / 2 + 520 * k, y: r.y + (r.h - 1530 * k) / 2 + 1510 * k, s: k / u }; };
  const tujuan = () => { const g = App.cur?.pmb?.Gr.g || (Dunia.mati ? null : Dunia.gr); return g?.svg.isConnected ? letak(g) : null; };

  /* ---------- onboarding menyambung ke layar berikutnya (dan sebaliknya) ----------
     Kamera bergeser ke tempat sebelah, panel putih yang sama naik, dan Growie yang sama berlari ke tempat barunya. */
  const sambungan = (el0, baru) => {
    const maju = !!el0.pmb, sm = maju ? el0 : baru, ly = maju ? baru : el0, q = sm.pmb, y1 = ly.h - 24, dy = y1 - q.y0, D = 640, ea = 'cubic-bezier(.5,.02,.16,1)', L = [];
    if (calm.matches) return [];
    q.bersih(); Dunia.diamkan(false); if (maju) { Dunia.el.classList.add('diam'); Dunia.pe.classList.add('hd'); void Dunia.el.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => Dunia.el.classList.remove('diam'))); }
    const A = letak(q.Gr.g), B = letak(Dunia.gr), asal = maju ? A.g : B.g, akhir = maju ? B.g : A.g, gw = bikin('pgw'), tg = bikin('psb psj', svg(PILAR[0])); $('.pdn', sm).after(tg, gw); tg.style.top = q.y0 + 'px'; const mj = bikin('pdm'); if (Math.round(q.p) == 1) { const w = q.w.cloneNode(false); w.append(q.mj.cloneNode(true)); mj.append(w); gw.after(mj); }
    const g = new Growie(gw, { pose: 'netral' }); g.salin(asal); A.g.svg.style.visibility = B.g.svg.style.visibility = 'hidden'; A.g.jeda = B.g.jeda = 1; g.pose(maju ? 'lari' : 'larik'); g.lj = 2; if (maju) q.pose(q.M, 'sapak');
    const gr = (e, a, b, x = {}) => { if (e) L.push(App.an(e, maju ? [a, b] : [b, a], D, { easing: ea, fill: 'both', ...x })); }, tetap = { transform: 'none' }, T = (x, y) => ({ transform: `translate3d(${px(x)},${px(y)},0)` }), J = o => ({ transform: `translate3d(${px(o.x - 100.8)},${px(o.y - 292)},0) scale(${o.s.toFixed(4)})` });
    sm.classList.add('lewat'); $('.lb', ly).classList.add('bening', 'depan');
    gr($('.pdn', sm), tetap, T(-393, dy)); gr(mj, tetap, T(-393, dy)); gr(tg, T(445, 0), T(-52, dy)); gr(Dunia.dg, T(393, -dy), tetap); gr(gw, J(A), J(B));
    const ry = ly.h - 11 - q.yP; gr($('.ppk', sm), tetap, T(0, ry)); gr($('.lb', ly), T(0, -ry), tetap);
    for (const e of [$('.pjd', sm), $('.ttk3', sm)]) gr(e, tetap, T(-393, 0)); gr($('.is', ly), T(393, 0), tetap);
    gr($('.kk', sm), tetap, { transform: 'translateY(115%)' }, { easing: E.laci }); gr($('.lwt', sm), { opacity: 1 }, { opacity: 0 }); gr($('.kk', ly), { transform: 'translateY(115%)' }, tetap); for (const e of $$('.bl,.knn', ly)) gr(e, { opacity: 0 }, { opacity: 1 });
    const h = () => {
      if (!maju && App.cur == sm) Dunia.diamkan(true); A.g.svg.style.visibility = B.g.svg.style.visibility = ''; A.g.jeda = B.g.jeda = 0; const nm = akhir.nm; akhir.salin(g); akhir.lj = 0; akhir.pose(nm); L.forEach(n => n.cancel()); for (const x of [gw, tg, mj]) x.remove(); sm.classList.remove('lewat'); $('.lb', ly)?.classList.remove('depan'); if (!maju && App.cur == sm) { q.Gr.nm = nm; q.tiba(Math.round(q.p)); }
    };
    L[0].finished.then(h, h); return L;
  };
  const splash = lalu => {
    /* satu gerakan yang mengalir: Growie mengintip dari bawah, melihat logo, lalu kamera mundur sampai ia berdiri di tempatnya.
       Warna oranye layar sama dengan bulunya, jadi pemandangan cukup dimunculkan perlahan di belakangnya. */
    const ganti = !!App.cur, H = App.H; $$('.spl').forEach(e => e.remove()); const e = bikin('spl', '<div class="prt"></div><div class="pgw"></div>'), o = { e }, rt = $('.prt', e), gw = $('.pgw', e); e.setAttribute('role', 'img'); e.setAttribute('aria-label', 'AmiGrow');
    const us = u * S0, y1 = H + 8 + 744 * us; gw.style.transform = `translate3d(0,${px(H + 400)},0)`; App.vp.append(e);
    const mulai = () => {
      if (!e.isConnected) return; const g = new Growie(gw), lg = buatLogo(286); lg.e.style.left = '53px'; lg.e.style.top = H * .36 - 41 + 'px'; e.append(lg.e);
      /* pose berganti tanpa sentakan */
      let ps = ''; const gaya = (n, t) => { if (ps != n) { ps = n; const a = g.s.hy, b = g.s.sk; g.pose(n, false, t); g.s.hy = a; g.s.sk = b; } };
      lalu(); let T = tujuan(); const q = App.cur?.pmb, diam = v => { for (const x of q ? [q.Gr.g, q.M.g] : T ? [T.g] : []) x.jeda = v; }; if (T) T.g.svg.style.visibility = 'hidden';
      const usai = () => { if (o.tutup) return; o.tutup = 1; diam(0); const N = tujuan(); if (T) T.g.svg.style.visibility = ''; if (N) { N.g.svg.style.visibility = ''; const nm = o.nm || N.g.nm; if (g.jn[0] == 'alami') { g.jn[0] = 'tutup'; g.jn[1] = 'buka'; } N.g.salin(g); if (!q) N.g.pose(nm); else { q.Gr.nm = 'sapa'; N.g.nm = 'sapa'; } } e.remove(); if (q && App.cur?.pmb == q) { q.par.splash = 0; q.kam = null; q.set(q.p); q.e.classList.remove('tunggu', 'henti'); q.tiba(0); } };
      if (calm.matches || !T) { if (T) return usai(); return setTimeout(usai, 900); }
      diam(1); if (q) q.e.classList.add('henti'); const telinga = ['tdk', 'tdn', 'sel1', 'sel2'].map(k => g.e[k][0]); telinga.forEach(x => x.setAttribute('opacity', 0));
      const btg = BTG.map(b => { const n = bikin('btg', `<svg viewBox="-50 -50 100 100"><path d="${b[7] ? 'M0,-42L12,-15 41,-12 19,8 26,37 0,22 -26,37 -19,8 -41,-12 -12,-15Z' : 'M0,-44Q7,-7 44,0Q7,7 0,44Q-7,7 -44,0Q-7,-7 0,-44Z'}"/></svg>`); n.style.cssText = `width:${b[4]}px;height:${b[4]}px;margin:${-b[4] / 2}px;opacity:0`; e.append(n); return n; });
      const hrf = Object.keys(HURUF).map(h => lg.L[h].style);
      const maju = t => {
        if (t > MZ - 60 && !o.t2) { o.t2 = 1; if (q) { q.kam = null; q.set(q.p); } T = tujuan() || T; T.g.svg.style.visibility = 'hidden'; }
        /* wajah: mata bulat sejak awal dan mengikuti huruf logo, menatap ke depan, lalu mata kanan mengedip. Kedua mata baru tersenyum saat kamera mundur */
        const h = (a, b) => halus(bag(t, a, b)), W = { j: ['alami', 'alami', 't', 't'] }, nt = T.g.nm == 'netral' ? 'sapa' : T.g.nm, pj = POSE_GROWIE[nt]?.j || [], kdp = h(1330, 1450) * (1 - h(1830, 2010)), snyum = 1 - h(2250, 2470), dpn = 1 - h(1080, 1270);
        g.al = { ki: snyum, ka: snyum * (1 - kdp), mu: h(1360, 1540), bk: 1 + .13 * kdp, a1: -16 * kdp, a2: 16 * kdp }; g.tatap(lr(-.9, .9, h(380, 1000)) * dpn, -.9 * dpn);
        if (t < 1310) gaya('melihat', { ...W, alis: 2, aly: 8, tkr: -3, tkn: -3, km: -8, ht: -2, angguk: -.35 }); else if (t < 2200) gaya('kedipan', { ...W, alis: 1.7, aly: 6, tkr: -4, tkn: 16, ht: 9, hx: 6, hy: 14, km: -20, pipi: 1 }); else gaya(nt, pj[0] == 'tutup' && pj[1] == 'buka' ? { j: ['alami', 'alami', ...pj.slice(2)] } : undefined);
        /* kamera: sejak awal mundur pelan sekali, lalu makin cepat dan berhenti halus, tanpa jeda di antaranya */
        const L = AZ - MZ, a = bag(t, MZ, AZ), p0 = .035, z = t < MZ ? p0 * t / MZ : (2 * a ** 3 - 3 * a * a + 1) * p0 + (a ** 3 - 2 * a * a + a) * p0 * L / MZ + 3 * a * a - 2 * a ** 3;
        const s = S0 * (T.s / S0) ** z, w = (s - T.s) / (S0 - T.s), naik = (1 - bag(t, 0, 1000)) ** 4, x = lr(T.x, 196.5, w), y = lr(T.y, y1, w) + naik * 290;
        gw.style.transform = `translate3d(${px(x - 100.8)},${px(y - 292)},0) scale(${s.toFixed(4)})`;
        const us = u * s; BTG.forEach(([X0, Y0, X1, Y1, , r, d], i) => { const n = bag(t, 1390 + d, 1960 + d), k = 1 - (1 - n) ** 3, kx = 1 - (1 - n) ** 5, z = t < 1390 + d ? 0 : balik(bag(t, 1390 + d, 1800 + d)) * (1 - h(1990 + d, 2240 + d)), f = btg[i].style; f.opacity = z ? cl(z * 4) : 0; if (z) f.transform = `translate3d(${px(x + lr(X0, X1, kx) * us)},${px(y + (lr(Y0, Y1, k) - 24 * Math.sin(n * Math.PI) - 1034) * us)},0) rotate(${(r * (1 - k)).toFixed(1)}deg) scale(${(z * us / .4825).toFixed(3)})`; });
        const b = 1 - halus(bag(t, MZ + 60, MZ + 760)); rt.style.opacity = b.toFixed(3); if (o.b != b) { o.b = b; telinga.forEach(x => x.setAttribute('opacity', cl(1.6 - b * 1.6).toFixed(2))); }
        if (o.t2 && q) { q.kam = { r: s / T.s, w, x, y, tx: T.x, ty: T.y }; q.set(q.p); }
        /* logo ikut naik bersama wajah, lalu memudar saat kamera mundur */
        const k = halus(bag(t, MZ - 60, MZ + 380)), lt = k < 1; lg.e.style.display = lt ? '' : 'none'; if (lt) { lg.e.style.opacity = (1 - k).toFixed(3); lg.e.style.transform = `translate3d(0,${px(-46 * k)},0) scale(${(1 - .06 * k).toFixed(4)})`; if (!o.lg) { hrf.forEach((f, i) => { const v = bag(t, 220 + i * 55, 1020 + i * 55), m = (1 - v) ** 4; f.transform = `translate3d(0,${px(84 * m)},0)`; f.opacity = cl(v * 3).toFixed(2); }); if (t > 1020 + 7 * 55) o.lg = 1; } }
        if (!q && t > AZ - 160) { o.nm ||= T.g.nm; T.g.salin(g); T.g.svg.style.visibility = ''; e.style.opacity = cl((AZ - t) / 160); }
        if (t > AZ - 700 && !o.t3) { o.t3 = 1; App.cur?.classList.remove('tunggu'); } if (t > AZ - 60 && !o.t4 && q) { o.t4 = 1; q.e.classList.remove('henti'); q.datang(); }
      };
      /* jam splash baru berjalan setelah layar selesai disiapkan, dan tidak melompat kalau ada bingkai yang telat */
      let t = 0, l = 0, w0 = 0, tenang = 0, laju = 1; const jam = w => { if (o.tutup || !e.isConnected) return; w0 ||= w; const d = l ? w - l : 0; l = w; if (tenang < 4) tenang = w - w0 > 700 ? 4 : d && d < 26 ? tenang + 1 : 0; else t += Math.min(d, 34) * CPT * (t < MZ ? laju : 1) / G.lambat; if (t >= AZ) { maju(AZ); return usai(); } maju(t); requestAnimationFrame(jam); };
      maju(0); requestAnimationFrame(jam); e.addEventListener('pointerdown', v => { v.preventDefault(); laju = 5; tenang = 4; });
    };
    /* dari layar lain, warna oranye menutup perlahan dulu */
    if (ganti && !calm.matches) App.an(e, [{ opacity: 0 }, { opacity: 1 }], 200, { easing: 'ease-in-out', bebas: 1 }).finished.then(mulai, mulai); else mulai();
  };
  return { splash, sambungan };
})();
