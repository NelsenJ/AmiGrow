# Persona Flow

[Kembali ke README](../../README.md)

## Akun dan Mode
Satu akun dipakai untuk murid dan tentor. Akun memiliki dua mode: Belajar (murid) dan Mengajar (tentor). Pengguna dapat berpindah mode kapan saja lewat tombol ganti mode, sehingga tentor juga bisa mencari dan memesan kelas. Mode Mengajar dibuka lewat [Onboarding Tentor](#tentor-onboarding).

## Core User Flows

### Daftar & Masuk
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md)
- Pertama kali membuka: Splash → Onboarding (Every Friend Has Something to Teach, Learn from Someone Who Gets You, Share Your Skills. Earn Your Worth.) (bisa dilewati; ada tombol Masuk) → Pilih kampus (dan lokasi kampus bila ada beberapa) → Pilih jenjang (D3, S1, S2) → Pilih jurusan (daftar disaring dari jenjang) → Pilih semester → Beranda (mode Belajar, tanpa akun)
- Satu pertanyaan per layar; jenjang dan semester dipilih dengan satu ketukan, tanpa mengetik.
- Tanpa akun, pengguna dapat mencari, melihat profil tentor dan tarif, serta menyusun pesanan sampai harga final.
- Daftar: Ajukan permintaan, Chat, atau Mulai mengajar → Daftar dengan akun Google atau email dan kata sandi → Kembali ke langkah terakhir; pilihan pesanan tidak hilang dan data awal tidak ditanya lagi
- Semester naik otomatis tiap awal semester dan dapat diperbaiki di profil.
- Kampus belum memiliki tentor: Beranda menampilkan tentor online → Tombol "Kabari saat ada di kampusku" → Isi email
- Masuk: Splash → Masuk dengan email dan kata sandi atau akun Google → Beranda pada mode terakhir yang dipakai
- Lupa kata sandi: Masuk → Lupa kata sandi → Tautan atur ulang dikirim ke email → Kata sandi baru → Masuk
- Hapus akun: Pengaturan → Hapus akun → Konfirmasi; hanya bila tidak ada kelas dan saldo.
- Murid tidak perlu verifikasi; verifikasi hanya untuk mode Mengajar.

### Murid: Cari Tutor
- Persona: [Persona 1](persona1.md)
- Lewat Beranda: Mata kuliah semester ini (dengan jumlah tentor) → Hasil pencarian → Profil tentor
- Lewat pencarian: Beranda → Cari lewat kolom pencarian (nama kelas atau tag, misalnya "Python"; saran tag muncul saat mengetik) → Hasil pencarian (kartu tentor dengan lencana asal universitas, nama kelas, tag, tarif, dan lencana video bila ada) → Profil tentor
- Filter: Mode kelas (Online: semua tentor; Offline: hanya tentor di universitas atau kota kampus yang sama dengan murid) · Tag · Jurusan (opsional) · Rentang tarif
- Urutkan: Relevan (default; tentor sekampus lebih dulu, lalu jadwal kosong terdekat) · Tarif termurah · Rating tertinggi
- Hasil kosong: Tidak ada tentor yang cocok → Saran mengubah filter dengan tombol cepat, misalnya Coba Online atau Hapus filter tarif
- Tentor belum ada: Tentor dengan tag mirip → Tombol "Minta tentor" → Permintaan dicatat

### Murid: Memesan Sesi
- Persona: [Persona 1](persona1.md)
- Alur: Profil tentor → Chat in-app (opsional) → Pilih kelas dan topik (catatan singkat opsional) → Pilih durasi (60/90/120 menit) → Pilih jadwal dari jam yang tersedia (paling cepat 3 jam dari sekarang) → Pilih mode (online; tatap muka jika satu kota kampus) → Pilih tempat bila tatap muka (kampus tentor atau kampus murid) → Ringkasan dan harga final → Ajukan permintaan (pengguna tanpa akun mendaftar dulu, lalu kembali ke pesanannya) → Tentor menerima (maksimal 12 jam, paling lambat 2 jam sebelum sesi; langsung bila "Terima otomatis" aktif) → Bayar (QRIS, maksimal 3 jam setelah diterima, paling lambat 1 jam sebelum sesi) → Dana ditahan → Detail pesanan
- Jika ditolak atau kedaluwarsa: Notifikasi → Kembali ke hasil pencarian
- Batal oleh murid: Detail pesanan → Batalkan → Refund penuh bila dalam 15 menit setelah bayar (selama sesi belum dimulai) atau 24 jam atau lebih sebelum sesi; refund 50% bila 3 sampai kurang dari 24 jam sebelum sesi; tidak ada refund bila kurang dari 3 jam

### Murid: Kelas & Konfirmasi
- Persona: [Persona 1](persona1.md)
- Alur: Pengingat sebelum kelas → Kelas (online lewat meeting di dalam aplikasi, kehadiran tercatat otomatis; tatap muka di kampus yang dipilih saat memesan, dimulai dengan kode 4 angka dari HP tentor yang diketik murid) → Notifikasi konfirmasi (Selesai / Ada masalah) → Ulasan (bintang dan label cepat) → Pesan lagi (opsional)
- Sesi pertama bintang 1 atau 2: Ulasan → Tawaran sesi pengganti gratis → Pilih tentor pengganti
- Murid tidak hadir: Menit ke-10 pengingat → Menit ke-30 tentor menekan "Murid tidak hadir" dan memotret tempat kelas → Murid dapat membantah 24 jam → Tentor dibayar penuh
- Video call mati: Layar gangguan → Pilih Jadwal ulang tanpa biaya atau Uang kembali
- Tentor tidak hadir: Menit ke-15 murid menekan "Tentor tidak hadir" dan memotret tempat kelas → Tentor dapat membantah 24 jam → Refund penuh
- Menunggu di tempat berbeda: Tim AmiGrow memeriksa → Murid memilih Jadwal ulang tanpa biaya atau Uang kembali
- Kedua tombol ditekan: Dana ditahan → Tim AmiGrow memeriksa
- Pencairan: dana cair setelah murid menekan Selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain

### Murid: Pesan Lagi
- Persona: [Persona 1](persona1.md)
- Alur: Riwayat sesi atau layar setelah ulasan → Pesan lagi → Kelas dan durasi terisi sama seperti sesi sebelumnya → Pilih jadwal → Ajukan permintaan → lanjut seperti [Memesan Sesi](#murid-memesan-sesi)

### Murid: Kelas Kelompok
- Persona: [Persona 1](persona1.md)
- Tentor mengatur siapa yang boleh ikut (teman lewat tautan atau siapa saja), jumlah murid paling banyak (2 sampai 5), dan harga per orang. Untuk kelas siapa saja, tentor juga menentukan jadwalnya; kelas tatap mukanya selalu di kampus tentor.
- Kelas untuk siapa saja: Pencarian → Kelas kelompok dengan jadwal, tempat, dan sisa tempat → Ajukan ikut → Tentor menerima → Bayar → Terdaftar
- Kelas untuk teman: Pesan kelas kelompok → Bagikan tautan ke teman (sampai batas dari tentor) → Teman membuka tautan → Tiap murid membayar bagiannya sendiri → Kelas berjalan bila minimal 2 murid membayar
- Murid yang tidak membayar tidak dapat ikut kelas. Rincian: [Feature 9](../features/kelas-kelompok.md)

### Jadwal Ulang
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md)
- Alur: Detail pesanan → Ajukan jadwal baru (minimal 24 jam sebelum sesi) → Pihak lain menerima atau menolak → Diterima: jadwal berubah, dana tetap ditahan; Ditolak: jadwal awal tetap berlaku

### Tentor: Onboarding
- Persona: [Persona 2](persona2.md)
- Alur: Profil → Mulai mengajar (mode Mengajar) → Langkah 1 (foto dan bio) → Langkah 2 (verifikasi) → Langkah 3 (kelas, tag & tarif per jam, dengan rentang rekomendasi) → Dashboard Mengajar
- Lewati Dulu: Langkah 2 boleh dilewati; Langkah 3 terkunci sampai dokumen diunggah
- Selama pemeriksaan: Kelas, tarif, dan jadwal diisi sebagai draf → Terverifikasi → Draf yang lolos langsung tampil di pencarian
- Data universitas, jurusan, semester, dan jenjang diambil dari profil akun, tidak diisi ulang
- Dashboard Mengajar: sedikit berbeda dari Beranda mode Belajar; selama jadwal masih kosong, menampilkan prompt untuk mengatur jadwal

### Tentor: Verifikasi
- Persona: [Persona 2](persona2.md)
- Alur: Unggah KTM → Email `.ac.id` dengan kode OTP (otomatis), atau bukti aktif kuliah lain bila tidak punya email kampus → Unggah & sensor KHS → Diproses (tim AmiGrow, maksimal 1 hari kerja) → Terverifikasi / Ditolak (→ perbaiki & unggah ulang)
- Verifikasi ulang: dibuka tiap 1 Februari dan 1 September, batas 30 hari → Unggah KTM atau bukti aktif kuliah terbaru (dan KHS terbaru bila ingin menambah kelas) → Diproses → Terverifikasi; bila lewat batas waktu, kelas disembunyikan sementara

### Tentor: Kelola Kelas & Tag
- Persona: [Persona 2](persona2.md)
- Alur: Kelola profil → Tambah kelas → Pilih mata kuliah dari KHS (nilai B+/A) → Tambah tag (1 sampai 5; pilih dari saran atau buat baru, misalnya Java, Python) → Atur tarif per jam → Unggah video micro-teaching 1 menit (opsional) → Simpan

### Tentor: Kelola Jadwal
- Persona: [Persona 2](persona2.md)
- Pertama kali: Prompt di Dashboard Mengajar (selama jadwal masih kosong) → Atur jam aktif harian → Blok jam atau tanggal yang tidak bisa mengajar → Simpan
- Mengubah: Menu Jadwal (selalu tersedia) → Atur jam aktif harian → Blok jam atau tanggal → Simpan

### Tentor: Permintaan Pesanan & Pencairan
- Persona: [Persona 2](persona2.md)
- Alur: Permintaan pesanan (dengan topik dan catatan murid) → Terima / Tolak (maksimal 12 jam, paling lambat 2 jam sebelum sesi; dilewati bila "Terima otomatis" aktif) → Murid membayar → Dana ditahan → Kelas → Dana tersedia (setelah murid menekan Selesai, atau otomatis 24 jam bila tidak ada komplain) dan rinciannya menampilkan biaya layanan 5% → Tarik saldo (minimal Rp50.000, kecuali penarikan pertama; tanpa biaya admin, ke e-wallet atau rekening)
- Halaman Saldo hanya menampilkan saldo tersedia. Dana yang ditahan terlihat sebagai status di detail pesanan.
- Tujuan penarikan: Saldo → Tambah atau ganti rekening atau e-wallet → Kode OTP email → Tersimpan
- Tidak menjawab 3 permintaan berturut-turut: Disembunyikan dari pencarian → Notifikasi → Tekan "Saya aktif lagi" → Tampil kembali
- Batal oleh tentor: Detail pesanan → Batalkan → Murid mendapat refund penuh; pembatalan kurang dari 24 jam sebelum sesi dihitung seperti tidak hadir, kecuali batal darurat (sekali per semester)
- Pengganti: Tentor batal kurang dari 24 jam → Refund penuh atau pilih tentor pengganti (bila ada) → Dana dipindahkan, selisih dikembalikan

### Komplain & Refund
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md) (tanggapan tentor)
- Alur: Detail pesanan atau tombol "Ada masalah" di notifikasi → Ajukan komplain (paling lambat 24 jam setelah sesi) → Pilih alasan + keterangan singkat (bukti foto/screenshot opsional) → Tentor menanggapi (maksimal 24 jam) → Tinjau (tim AmiGrow memutuskan paling lambat 3x24 jam, memakai catatan meeting untuk kelas online dan kode mulai serta foto tempat untuk kelas tatap muka) → Refund / Dana dicairkan
- Kualitas sesi: ketidakpuasan atas sesi yang terlaksana disampaikan lewat ulasan dan laporan tentor, tanpa refund
- Garansi: Sesi pertama mengecewakan → Ajukan garansi → Pilih tentor pengganti → Sesi pengganti gratis (sekali per akun)
- Ancaman atau pelecehan: Tombol lapor terpisah → Pilih kejadian dan tulis singkat → Layar konfirmasi (yang langsung dilakukan, nama dirahasiakan, kontak satgas kampus)
- Joki: Tombol lapor → Tim AmiGrow meninjau → Pelanggaran bila terbukti
- Sanksi tentor (per semester): pelanggaran ke-1 peringatan → ke-2 penangguhan 7 hari → ke-3 penangguhan 30 hari → ke-4 mode Mengajar ditutup permanen (dapat banding)
- Sanksi joki: murid yang meminta, peringatan → 7 hari → 30 hari; tentor yang mengerjakan, 30 hari → permanen
- Berbohong soal kehadiran atau komplain: 30 hari → permanen
- Banding: Pesan sanksi → Ajukan banding (sekali, maksimal 7 hari) → Dijawab dalam 3x24 jam; sanksi tetap berjalan
- Sanksi murid tidak hadir (per semester): ke-1 dan ke-2 peringatan → ke-3 akun dibekukan 7 hari

## Daftar Layar (Draft)

### Umum
Splash · Onboarding (3 layar) · Pilih kampus · Pilih jenjang · Pilih jurusan · Pilih semester · Daftar · Masuk · Lupa kata sandi · Kabari saat ada di kampusku · Ganti mode (Belajar / Mengajar) · Pengaturan & hapus akun · Lapor ancaman atau pelecehan · Pesan sanksi & banding

### Murid (Persona 1)
Beranda (mata kuliah semester ini) & pencarian (saran tag) · Minta tentor · Filter & urutkan (mode kelas, tag, jurusan, rentang tarif) · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Pilih kelas, durasi, jadwal, mode & tempat · Ajukan permintaan · Checkout & pembayaran · Detail pesanan & status escrow · Jadwal ulang · Batalkan pesanan · Kelas online (meeting di dalam aplikasi) / tatap muka (masukkan kode 4 angka) · Gangguan video call · Konfirmasi selesai (Selesai / Ada masalah) · Ulasan · Riwayat & pesan lagi · Kelas kelompok (bagikan tautan atau ikut kelas terbuka, bayar bagian) · Komplain & refund · Ajukan garansi · Lapor joki

### Tentor (Persona 2)
Mulai mengajar · Onboarding 3 langkah (foto & bio, verifikasi, kelas) · Verifikasi (KTM, email OTP atau bukti aktif kuliah, KHS + sensor) · Status verifikasi · Verifikasi ulang semester · Dashboard Mengajar (prompt jadwal) · Kelola profil, kelas, tag, tarif & video · Atur kelas kelompok (siapa yang ikut, jumlah murid, harga, jadwal) · Jadwal (jam aktif harian, blok, jeda antar kelas, dan Terima otomatis) · Permintaan pesanan (terima atau tolak) · Jadwal ulang · Batalkan sesi · Kelas, meeting, kode 4 angka & daftar hadir · Tanggapan komplain · Saldo, tujuan penarikan & pencairan
