/* Data contoh, waktu cerita, dan aturan (batas jawab, batas bayar, uang kembali). */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const wait = t => new Promise(r => setTimeout(r, t));
const aman = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rp = n => 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const kap = s => s[0].toUpperCase() + s.slice(1);

/* ---------- waktu cerita: Selasa, 13 Oktober 2026, 08.52 ---------- */
const MNT = 6e4, JAMMS = 36e5, HARIMS = 864e5;
const WAKTU0 = Date.UTC(2026, 9, 13, 8, 52);
const NAMAHARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const NAMABULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const D_ = t => new Date(t), dua = n => String(n).padStart(2, '0');
const jam = t => dua(D_(t).getUTCHours()) + '.' + dua(D_(t).getUTCMinutes());
const hari = t => NAMAHARI[D_(t).getUTCDay()];
const tgl = t => D_(t).getUTCDate();
const bulan = t => NAMABULAN[D_(t).getUTCMonth()];
const awalHari = t => Math.floor(t / HARIMS) * HARIMS;
const hj = t => `${hari(t)}, ${jam(t)}`;                              /* Selasa, 21.00 */
const htb = t => `${hari(t)}, ${tgl(t)} ${bulan(t)}`;                 /* Kamis, 15 Oktober */
const relatif = t => { const b = Math.round((awalHari(t) - awalHari(S.kini)) / HARIMS); return b == 0 ? 'hari ini' : b == 1 ? 'besok' : hari(t); };
const pukul = s => { const [a, b] = s.split('.'); return +a + (+b || 0) / 60; };
const pada = (h, jm) => awalHari(h) + jm * JAMMS;

/* ---------- mata kuliah dan tentor ---------- */
const KELAS = [
  { id: 'kalkulus', n: 'Kalkulus 1', tag: ['Limit', 'Turunan', 'Integral', 'Fungsi', 'Deret'], smt: 1 },
  { id: 'aljabar', n: 'Aljabar Linear', tag: ['Matriks', 'Vektor', 'Determinan'], smt: 1 },
  { id: 'statistika', n: 'Statistika', tag: ['Peluang', 'Regresi', 'Distribusi'], smt: 1 },
  { id: 'fisika', n: 'Fisika Dasar', tag: ['Gerak', 'Listrik', 'Gelombang'], smt: 1 },
  { id: 'kimia', n: 'Kimia Dasar', tag: ['Stoikiometri', 'Ikatan'], smt: 1 },
  { id: 'daspro', n: 'Dasar Pemrograman', tag: ['Python', 'Java', 'Perulangan', 'Fungsi'] },
  { id: 'kalkulus2', n: 'Kalkulus 2', tag: ['Integral', 'Deret'] }];
const kelas = id => KELAS.find(k => k.id == id) || { id, n: id, tag: [] };
/* jd: jam kosong tiap hari (0 = Minggu). kls: yang diajarkan. m: t = tatap muka, o = online */
const TENTOR = {
  rara: { n: 'Rara Anindya', jur: 'Teknik Elektro', jen: 'S1', s: 5, u: 'Universitas MDP', kota: 'Palembang', w: '#ffb347', r: '4,9', sesi: 23, m: 'to', video: 1,
    kls: [{ k: 'kalkulus', tag: ['Limit', 'Turunan', 'Integral'], h: 35000, teman: { maks: 4, h: 25000 } }, { k: 'fisika', tag: ['Gerak', 'Listrik'], h: 35000 }],
    jd: { 3: [16, 19], 4: [10, 13, 15], 5: [13, 16], 6: [9, 10], 1: [10, 16], 2: [16, 19] },
    b: 'Aku biasa mulai dari soal yang bikin kamu bingung, baru balik ke rumusnya.',
    ul: [[5, 'Penjelasan jelas', 'Mahasiswa Sistem Informasi', 'Kalkulus 1', 'Aturan rantai akhirnya masuk akal.'], [5, 'Sabar', 'Mahasiswa Informatika', 'Kalkulus 1', 'Diulang sampai aku benar-benar bisa.'], [4, 'Penjelasan jelas', 'Mahasiswa Teknik Elektro', 'Fisika Dasar', '']] },
  bagas: { n: 'Bagas Wijaya', jur: 'Informatika', jen: 'S1', s: 5, u: 'Universitas MDP', kota: 'Palembang', w: '#ffe08a', r: '4,7', sesi: 12, m: 'to', auto: 1,
    kls: [{ k: 'kalkulus', tag: ['Limit', 'Fungsi', 'Turunan'], h: 30000 }, { k: 'daspro', tag: ['Java', 'Perulangan'], h: 30000 }],
    jd: { 3: [10, 13], 4: [10, 14, 19], 5: [9, 15], 6: [10], 1: [13], 2: [14, 19] },
    b: 'Kita kerjakan soal kuis tahun lalu bareng, satu per satu.',
    ul: [[5, 'Sabar', 'Mahasiswa Manajemen', 'Kalkulus 1', 'Santai tapi tetap kena materinya.'], [4, 'Penjelasan jelas', 'Mahasiswa Akuntansi', 'Kalkulus 1', '']] },
  laras: { n: 'Laras Putri', jur: 'Matematika', jen: 'S1', s: 7, u: 'Universitas Gadjah Mada', kota: 'Yogyakarta', w: '#e3ab84', r: '5,0', sesi: 40, m: 'to', video: 1,
    kls: [{ k: 'kalkulus', tag: ['Integral', 'Deret', 'Turunan'], h: 45000 }, { k: 'kalkulus2', tag: ['Integral', 'Deret'], h: 50000 }, { k: 'aljabar', tag: ['Matriks', 'Determinan'], h: 40000 }],
    jd: { 2: [19], 3: [15, 19], 4: [10, 16, 19], 5: [19], 0: [9, 13], 1: [15, 19] },
    b: 'Cocok kalau kamu mau paham kenapa rumusnya begitu.',
    ul: [[5, 'Penjelasan jelas', 'Mahasiswa Statistika', 'Kalkulus 1', 'Baru kali ini aku paham deret.'], [5, 'Sabar', 'Mahasiswa Fisika', 'Kalkulus 2', ''], [5, 'Penjelasan jelas', 'Mahasiswa Informatika', 'Aljabar Linear', 'Digambar dulu, jadi kebayang.']] },
  dimas: { n: 'Dimas Prakoso', jur: 'Informatika', jen: 'S1', s: 5, u: 'Universitas MDP', kota: 'Palembang', w: '#8fd3f7', r: '4,8', sesi: 31, m: 'to',
    kls: [{ k: 'daspro', tag: ['Python', 'Java', 'Fungsi'], h: 40000 }, { k: 'statistika', tag: ['Regresi', 'Peluang'], h: 40000 }],
    jd: { 3: [10, 16], 4: [13, 19], 5: [10], 6: [13], 1: [16], 2: [19] },
    b: 'Kita tulis kodenya bareng, jadi kamu tahu salahnya di mana.',
    ul: [[5, 'Penjelasan jelas', 'Mahasiswa Sistem Informasi', 'Dasar Pemrograman', 'Error-ku ketemu dalam 5 menit.'], [5, 'Sabar', 'Mahasiswa Informatika', 'Dasar Pemrograman', '']] },
  sinta: { n: 'Sinta Maharani', jur: 'Matematika', jen: 'S1', s: 7, u: 'Universitas Sriwijaya', kota: 'Palembang', w: '#ffc9b8', r: '', sesi: 4, m: 'to',
    kls: [{ k: 'aljabar', tag: ['Matriks', 'Vektor'], h: 30000 }, { k: 'kalkulus', tag: ['Limit', 'Integral'], h: 30000 }],
    jd: { 3: [13], 4: [10, 13], 5: [15], 6: [13], 1: [9, 13] },
    b: 'Matriks jauh lebih gampang kalau digambar dulu.', ul: [],
    buka: { k: 'aljabar', topik: ['Matriks'], mulai: Date.UTC(2026, 9, 17, 10), d: 90, m: 'o', h: 25000, maks: 5, isi: 3 } },
  yoga: { n: 'Yoga Saputra', jur: 'Manajemen', jen: 'S1', s: 5, u: 'Universitas MDP', kota: 'Palembang', w: '#ff9d86', r: '4,8', sesi: 16, m: 'to',
    kls: [{ k: 'statistika', tag: ['Peluang', 'Regresi'], h: 30000 }],
    jd: { 3: [16], 4: [16], 5: [10, 14], 1: [10], 2: [16] },
    b: 'Aku pakai data asli dari tugas kuliahmu.',
    ul: [[5, 'Sabar', 'Mahasiswa Akuntansi', 'Statistika', ''], [5, 'Penjelasan jelas', 'Mahasiswa Manajemen', 'Statistika', 'Contohnya dekat dengan tugasku.'], [4, 'Penjelasan jelas', 'Mahasiswa Informatika', 'Statistika', '']] }
};
for (const id in TENTOR) TENTOR[id].id = id;
const T = id => id == 'nadia' ? akuT() : TENTOR[id], pgl = t => (t.n || t).split(' ')[0];
const kelasT = (t, k) => t.kls.find(x => x.k == k) || t.kls[0];
const pengajar = k => Object.values(TENTOR).filter(t => t.kls.some(x => x.k == k));
const KAMPUS = [['Universitas MDP', 'Palembang'], ['Universitas Sriwijaya', 'Palembang', ['Bukit Besar', 'Indralaya']], ['Universitas Bina Darma', 'Palembang'], ['Universitas Gadjah Mada', 'Yogyakarta'], ['Universitas Indonesia', 'Depok', ['Depok', 'Salemba']], ['Institut Teknologi Bandung', 'Bandung', ['Ganesha', 'Jatinangor']], ['Universitas Airlangga', 'Surabaya']];
const ADATENTOR = ['Universitas MDP', 'Universitas Sriwijaya', 'Universitas Gadjah Mada'];
const JURUSAN = { S1: ['Informatika', 'Sistem Informasi', 'Teknik Elektro', 'Manajemen', 'Akuntansi', 'Matematika', 'Statistika', 'Fisika'], D3: ['Manajemen Informatika', 'Teknik Komputer', 'Akuntansi'], S2: ['Ilmu Komputer', 'Manajemen', 'Matematika'] };

/* ---------- keadaan aplikasi ---------- */
const awalS = () => ({
  kini: WAKTU0, mode: 'belajar', akun: true, tentor: false, izin: false, pernahSesi: false, garansi: true,
  aku: { nama: 'Nadia Putri', kampus: 'Universitas MDP', lokasi: '', kota: 'Palembang', jenjang: 'S1', jur: 'Informatika', sem: 2, email: 'nadia@mhs.mdp.ac.id' },
  tujuan: null, riwayatCari: ['Kalkulus 1', 'Turunan', 'Python'], minta: [], no: 3,
  pesanan: [
    { id: 1, peran: 'm', t: 'yoga', k: 'statistika', topik: ['Peluang'], cat: 'Bahas soal kuis minggu lalu', bentuk: 'privat', d: 60, m: 'o', tempat: '', mulai: Date.UTC(2026, 9, 14, 13), h: 30000, st: 'ditahan', dikirim: WAKTU0 - 26 * JAMMS, dibayar: WAKTU0 - 22 * JAMMS }],
  notif: [
    { id: 1, w: WAKTU0 - 22 * JAMMS, i: 'cek', j: 'Pembayaran Statistika masuk', x: 'Uangmu ditahan AmiGrow sampai kelas selesai.', ke: 'detail:1', baca: true, mode: 'belajar' },
    { id: 2, w: WAKTU0 - 24 * JAMMS, i: 'orang', j: 'Yoga menerima permintaanmu', x: 'Statistika, Rabu 13.00', ke: 'detail:1', baca: true, mode: 'belajar' }],
  chat: { 'm:yoga': [{ d: 'dia', x: 'Halo Nadia, besok kita mulai dari diagram pohon ya.', w: WAKTU0 - 15 * JAMMS }, { d: 'aku', x: 'Siap, Kak.', w: WAKTU0 - 14.8 * JAMMS }, { d: 'dia', x: 'Kalau ada soal kuisnya, kirim ke sini dulu.', w: WAKTU0 - 14.7 * JAMMS }] },
  belumBaca: { 'm:yoga': 1 },
  /* mode Mengajar */
  ajar: { langkah: 0, bio: '', foto: false, dok: { ktm: 'belum', aktif: 'belum', khs: 'belum' }, kelas: [], kelompok: null, jadwal: null, blokir: [], otomatis: false, jeda: 30, saldo: 0, riwayat: [], tujuan: null, tarikKe: 0, sesi: 0, rating: '', darurat: false, langgar: 0, sembunyi: false, tangguh: 0 }
});
let S = awalS();
const psn = id => S.pesanan.find(o => o.id == id);

/* ---------- aturan ---------- */
const selesaiO = o => o.mulai + o.d * MNT;
const hargaO = o => o.h * o.d / 60;
const batasJawab = o => Math.min((o.dikirim ?? S.kini) + 12 * JAMMS, o.mulai - (o.pengganti ? .5 : o.bentuk == 'privat' ? 2 : 3) * JAMMS);
const malam = t => { const h = D_(t).getUTCHours(); return h >= 21 || h < 6; };
const batasBayar = (o, terima) => {
  let b = terima + 3 * JAMMS;
  if (malam(terima)) b = pada(D_(terima).getUTCHours() >= 21 ? terima + HARIMS : terima, 9);
  return Math.min(b, o.mulai - (o.bentuk == 'privat' ? 1 : 2) * JAMMS);
};
/* kemungkinan diterima malam hari: batas jawabnya menyentuh 21.00 sampai 06.00 */
const bisaMalam = o => { const a = o.dikirim ?? S.kini, b = batasJawab(o); for (let t = a; t < b; t += 30 * MNT) if (malam(t)) return true; return false; };
const uangKembali = o => {
  const s = o.mulai - S.kini, H = hargaO(o);
  if (o.tangguh) return { n: H, kata: 'penuh', x: `Uang kembali penuh: ${rp(H)}.` };
  if (o.dibayar && S.kini - o.dibayar <= 15 * MNT && s > 0 && !(o.bentuk != 'privat' && s < 3 * JAMMS)) return { n: H, kata: 'penuh', x: 'karena belum 15 menit sejak kamu membayar' };
  if (s >= HARIMS) return { n: H, kata: 'penuh', x: 'karena kelas masih 24 jam atau lebih lagi' };
  if (s >= 3 * JAMMS) return { n: H / 2, kata: 'separuh', x: 'karena kelas kurang dari 24 jam lagi' };
  return { n: 0, kata: '', x: 'karena kelas kurang dari 3 jam lagi' };
};
const aturanBatal = o => {
  const s = o.mulai - S.kini, a = [];
  if (s >= HARIMS) a.push(['Penuh', `Batal sampai ${hj(o.mulai - HARIMS)}`], ['Separuh', `Sampai ${hj(o.mulai - 3 * JAMMS)}`], ['Tidak kembali', 'Setelah itu']);
  else if (s >= 3 * JAMMS) a.push(['Separuh', `Batal sampai ${hj(o.mulai - 3 * JAMMS)}`], ['Tidak kembali', 'Setelah itu']);
  else a.push(['Tidak kembali', 'Kalau batal']);
  return a;
};
const MODE = { t: 'Tatap muka', o: 'Online' };
const tempatO = o => o.m == 'o' ? 'Online di aplikasi' : o.tempat;
const judulO = o => kelas(o.k).n;
const lawanO = o => o.peran == 'm' ? T(o.t) : MURID[o.murid] || { n: 'Belum ada murid' };
const STATUS = ['tunggu', 'bayar', 'ditahan', 'selesai', 'cair'];
const NSTATUS = { tunggu: 'Menunggu Persetujuan Tentor', bayar: 'Menunggu Pembayaran', ditahan: 'Dana Ditahan', selesai: 'Kelas Selesai', cair: 'Dana Dicairkan', tolak: 'Ditolak', lewat: 'Kedaluwarsa', batal: 'Dibatalkan', tinjau: 'Ditinjau' };
const berjalan = o => ['tunggu', 'bayar', 'ditahan', 'selesai', 'tinjau'].includes(o.st);
/* jam kosong tentor untuk satu hari; jam yang terlalu dekat atau sudah dipesan tidak ikut */
const jamKosong = (t, h, sela = 3) => {
  const L = t.jd[D_(h).getUTCDay()] || [];
  return L.map(j => pada(h, j)).filter(x => x - S.kini >= sela * JAMMS && !S.pesanan.some(o => o.t == t.id && berjalan(o) && Math.abs(o.mulai - x) < 60 * MNT));
};
const kosongDekat = (t, sela = 3) => { for (let i = 0; i < 8; i++) { const L = jamKosong(t, S.kini + i * HARIMS, sela); if (L.length) return L[0]; } return null; };
const sekampus = t => t.u == S.aku.kampus, sekota = t => t.kota == S.aku.kota;

/* murid contoh untuk mode Mengajar */
const MURID = {
  rendra: { id: 'rendra', n: 'Rendra Akbar', u: 'Universitas MDP', s: 1, w: '#8fd3f7' },
  tasya: { id: 'tasya', n: 'Tasya Amelia', u: 'Universitas MDP', s: 1, w: '#ffc9b8' },
  gilang: { id: 'gilang', n: 'Gilang Ramadhan', u: 'Universitas Sriwijaya', s: 2, w: '#ffe08a' },
  dewi: { id: 'dewi', n: 'Dewi Lestari', u: 'Universitas MDP', s: 1, w: '#ffb347' }
};
