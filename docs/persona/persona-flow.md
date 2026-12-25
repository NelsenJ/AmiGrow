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
- Daftar: Ajukan permintaan, Chat, atau Mulai mengajar → Daftar dengan akun Google, atau nama, email, dan kata sandi → Kembali ke langkah terakhir; pilihan pesanan tidak hilang dan data awal tidak ditanya lagi
- Kampus tidak ada di daftar: Pilih kampus → "Kampusku tidak ada" → Tulis nama dan kota kampus → lanjut, dengan tentor online
- Semester naik otomatis tiap awal semester dan dapat diperbaiki di profil.
- Kampus belum memiliki tentor: Beranda menampilkan tentor online → Tombol "Kabari saat ada di kampusku" → Isi email
- Masuk: Splash → Masuk dengan email dan kata sandi atau akun Google → Beranda pada mode terakhir yang dipakai
- Lupa kata sandi: Masuk → Lupa kata sandi → Tautan atur ulang dikirim ke email → Kata sandi baru → Masuk
- Hapus akun: Pengaturan → Hapus akun → Konfirmasi; hanya bila tidak ada kelas dan saldo.
- Murid tidak perlu verifikasi; verifikasi hanya untuk mode Mengajar.

### Murid: Cari Tutor
- Persona: [Persona 1](persona1.md)
- Kartu pengingat di Beranda (hanya bila ada yang harus dibayar, kelas hari ini, laporan tidak hadir yang bisa dibantah, pilihan "tersisa 1 murid", usulan ubah jadwal dari tentor, kelas yang dibatalkan tentor, atau permintaan yang ditolak atau kedaluwarsa) → Detail pesanan
- Lewat Beranda: Mata kuliah semester ini (dengan jumlah tentor) → Hasil pencarian → Profil tentor
- Lewat pencarian: Menu Cari → Kolom pencarian (nama kelas atau tag, misalnya "Python"; saran tag muncul saat mengetik) → Hasil pencarian (kartu tentor dengan lencana asal universitas, nama kelas, tag, tarif, jam kosong terdekat, dan lencana video bila ada) → Profil tentor
- Filter: Mode kelas (Online: semua tentor; Tatap muka: hanya tentor di universitas atau kota kampus yang sama dengan murid) · Tag · Bentuk kelas (Privat atau Kelompok) · Jurusan (opsional) · Rentang tarif
- Urutkan: Relevan (default; tentor sekampus lebih dulu, lalu jadwal kosong terdekat) · Tarif termurah · Rating tertinggi
- Hasil kosong: Tidak ada tentor yang cocok → Saran mengubah filter dengan tombol cepat, misalnya Coba Online atau Hapus filter tarif
- Mata kuliahnya belum ada tentor: Tentor dengan tag mirip → Tombol "Minta tentor" → Permintaan dicatat

### Murid: Memesan Sesi
- Persona: [Persona 1](persona1.md)
- Alur: Profil tentor → Chat in-app (opsional) → Pesan → Langkah 1: pilih bentuk kelas (privat atau bersama teman, bila tentor membukanya), topik (catatan singkat opsional), dan durasi (60/90/120 menit) → Langkah 2: pilih mode (online; tatap muka jika satu kota kampus; sudah terisi dari filter) → Pilih tempat bila tatap muka (kampus tentor atau kampus murid) → Pilih jadwal dari jam yang tersedia (paling cepat 3 jam dari sekarang) → Ringkasan (harga final, batas tentor menjawab, waktu membayar, dan aturan batal untuk jam itu) → Ajukan permintaan (pengguna tanpa akun mendaftar dulu, lalu kembali ke ringkasan dan mengirimnya) → Animasi singkat → Detail pesanan (Menunggu Persetujuan Tentor; permintaan pertama: izin notifikasi) → Tentor menerima (maksimal 12 jam, paling lambat 2 jam sebelum sesi; langsung bila "Terima otomatis" aktif) → Detail pesanan (Menunggu Pembayaran): bayar dengan QRIS, maksimal 3 jam setelah diterima (diterima antara 21.00 dan 06.00: sampai 09.00), paling lambat 1 jam sebelum sesi → Detail pesanan (Dana Ditahan)
- Ditolak atau tidak dijawab: Notifikasi atau kartu pengingat → Detail pesanan dengan paling banyak 3 tentor lain untuk kelas dan mode yang sama → Pilih tentor (catatan, durasi, mode, dan topik yang sama sudah terisi) → Pilih topik bila belum ada yang cocok → Pilih tempat bila tatap muka → Pilih jam → Ringkasan → Ajukan permintaan
- Batal sebelum membayar: Detail pesanan → Batalkan permintaan → Tanpa biaya → Tentor lain untuk kelas yang sama
- Lewat batas waktu bayar: Pesanan kedaluwarsa dan jam tentor dilepas → Murid memesan lagi dari awal
- Uang kembali (semua sebab): Detail pesanan → Isi rekening atau e-wallet (hanya saat pertama kali ada uang kembali) → Uang dikirim ke tujuan itu, paling lama 1 hari kerja
- Batal oleh murid: Detail pesanan → Batalkan pesanan → Besar uang kembali tampil → Konfirmasi. Refund penuh bila dalam 15 menit setelah bayar (selama sesi belum dimulai; tidak berlaku untuk kelas kelompok yang kurang dari 3 jam lagi) atau 24 jam atau lebih sebelum sesi; refund 50% bila 3 sampai kurang dari 24 jam sebelum sesi; tidak ada refund bila kurang dari 3 jam
- Tentor membatalkan kelas kelompok: Notifikasi → Detail pesanan → Uang kembali penuh, tanpa tentor pengganti
- Tentor membatalkan kelas privat kurang dari 24 jam sebelum sesi: Notifikasi → Detail pesanan → Pilih uang kembali penuh atau tentor pengganti (hanya bila ada yang cocok; tanpa membayar ulang) → Bila memilih pengganti: tunggu jawabannya, paling lambat 30 menit sebelum sesi; ditolak atau lewat batas: uang kembali penuh. Belum memilih sampai 30 menit sebelum sesi: uang kembali penuh otomatis

### Murid: Kelas & Konfirmasi
- Persona: [Persona 1](persona1.md)
- Alur: Pengingat sebelum kelas → Kelas (online lewat meeting di dalam aplikasi, kehadiran tercatat otomatis; tatap muka di kampus yang dipilih saat memesan, dimulai dengan kode 4 angka dari HP tentor yang diketik murid) → Notifikasi konfirmasi (Selesai / Ada masalah) → Ulasan (bintang dan label cepat) → Pesan lagi (opsional)
- Sesi pertama bintang 1 atau 2: Ulasan → Tawaran sesi pengganti gratis → Alasan singkat (paling lambat 24 jam setelah sesi) → Pilih tentor pengganti → Pilih mode, tempat, dan jam → Ajukan permintaan, tanpa layar pembayaran
- Kode belum dimasukkan sampai menit ke-15 (tatap muka): Aplikasi bertanya "Siapa yang belum datang?" → Murid memilih "Tentor tidak hadir" → lanjut seperti Tentor tidak hadir di bawah
- Kode tidak bisa dipakai (HP atau internet mati): Potret tempat kelas lewat kamera aplikasi → Kelas tetap berjalan
- Murid tidak hadir: Menit ke-10 pengingat → Menit ke-30 tentor menekan "Murid tidak hadir" (tatap muka: memotret tempat kelas; online: tanpa foto) → Murid dapat membantah 24 jam → Tentor dibayar penuh
- Video call mati: Layar gangguan → Pilih Jadwal ulang tanpa biaya atau Uang kembali (kelas kelompok: hanya Uang kembali)
- Tentor tidak hadir: Menit ke-15 murid menekan "Tentor tidak hadir" (tatap muka: memotret tempat kelas; online: tanpa foto) → Kelas privat ditutup dan murid boleh pergi → Tentor dapat membantah 24 jam → Refund penuh
- Menunggu di tempat berbeda: Tim AmiGrow memeriksa → Murid memilih Jadwal ulang tanpa biaya atau Uang kembali (kelas kelompok: hanya Uang kembali)
- Kedua tombol ditekan: Dana ditahan → Tim AmiGrow memeriksa
- Pencairan: dana cair setelah murid menekan Selesai dan memastikannya (komplain uang ditutup), atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain

### Murid: Pesan Lagi
- Persona: [Persona 1](persona1.md)
- Alur: Riwayat sesi atau layar setelah ulasan → Pesan lagi → Kelas, topik, durasi, mode, dan tempat terisi sama seperti sesi sebelumnya (mode dan tempat bisa diganti) → Pilih jadwal → Ajukan permintaan → lanjut seperti [Memesan Sesi](#murid-memesan-sesi)

### Murid: Kelas Kelompok
- Persona: [Persona 1](persona1.md)
- Tentor mengatur siapa yang boleh ikut (teman lewat tautan atau siapa saja), jumlah murid paling banyak (2 sampai 5), dan harga per orang per jam. Untuk kelas siapa saja, tentor juga menentukan jadwal dan durasinya; kelas tatap mukanya selalu di kampus tentor.
- Kelas untuk siapa saja: Pencarian → Kartu kelas kelompok → Halaman tentor dengan kelas itu paling atas (jadwal, tempat, sisa tempat) → Ajukan ikut → Ringkasan → Ajukan permintaan → Tentor menerima → Bayar → Terdaftar
- Kelas untuk teman: Langkah 1 pilih "Bersama teman" → Ajukan permintaan → Bagikan tautan ke teman dari Detail pesanan (sampai batas dari tentor; bisa sejak permintaan dikirim) → Tentor menerima → Tiap murid membayar bagiannya sendiri → Kelas berjalan bila minimal 2 murid membayar
- Teman membuka tautan: Halaman tentor dengan kelas itu paling atas (tanpa onboarding dan akun) → Gabung → Pengguna baru: data awal, lalu daftar (kelas tatap muka di kota lain: tidak bisa ikut, dengan alasannya) → Detail pesanan (izin notifikasi) → Bayar setelah tentor menerima
- Batas waktu: diajukan paling lambat 4 jam sebelum kelas, dijawab tentor paling lambat 3 jam sebelum kelas, dan semua murid membayar paling lambat 2 jam sebelum kelas
- Tersisa 1 murid (dihitung 2 jam sebelum kelas): Pilih lanjut privat (bayar selisih ke harga privat, paling lambat 1 jam sebelum kelas) atau refund penuh; lewat batas: refund penuh. Bila murid lain batal kurang dari 3 jam sebelum kelas, kelas tetap berjalan tanpa selisih
- Murid yang tidak membayar tidak dapat ikut kelas. Rincian: [Feature 9](../features/kelas-kelompok.md)

### Jadwal Ulang
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md)
- Alur: Detail pesanan → Ubah jadwal (minimal 24 jam sebelum sesi) → Pihak lain menerima atau menolak → Diterima: jadwal berubah, dana tetap ditahan; Ditolak atau tidak dijawab dalam 12 jam: jadwal awal tetap berlaku

### Tentor: Onboarding
- Persona: [Persona 2](persona2.md)
- Alur: Profil → Mulai mengajar (pengguna tanpa akun mendaftar dulu, lalu kembali) → Langkah 1 (foto dan bio) → Langkah 2 (verifikasi) → Langkah 3 (kelas, tag & tarif per jam, dengan rentang rekomendasi) → Atur jam aktif (boleh nanti; izin notifikasi) → Dashboard Mengajar
- Masih semester 1: Mulai mengajar → Penjelasan syarat, sebelum mengunggah dokumen apa pun
- Lewati Dulu: Langkah 2 boleh dilewati; Langkah 3 terkunci sampai dokumen diunggah
- Selama pemeriksaan: Kelas, tarif, dan jadwal diisi sebagai draf → Terverifikasi → Draf yang lolos langsung tampil di pencarian
- Data universitas, jurusan, semester, dan jenjang diambil dari profil akun, tidak diisi ulang
- Dashboard Mengajar: satu kartu utama untuk hal yang paling mendesak (batas waktu paling dekat lebih dulu, lalu kelas yang disembunyikan, lalu persiapan yang belum selesai), saldo, dan kelas berikutnya; selama jadwal masih kosong, menampilkan prompt untuk mengatur jadwal
- Permintaan masuk saat mode Belajar: Notifikasi → Detail permintaan di mode Mengajar

### Tentor: Verifikasi
- Persona: [Persona 2](persona2.md)
- Alur: Unggah KTM → Email `.ac.id` dengan kode OTP (otomatis), atau bukti aktif kuliah lain bila tidak punya email kampus → Unggah & sensor KHS → Diproses (tim AmiGrow, maksimal 1 hari kerja) → Terverifikasi / Ditolak (→ alasan → unggah ulang dokumen yang ditolak saja)
- Mata kuliah tidak ada di KHS yang sudah diunggah: Tambah kelas → "Mata kuliahku tidak ada" → Unggah KHS lain → Diproses
- Verifikasi ulang: dibuka tiap 1 Februari dan 1 September, batas 30 hari → Unggah KTM atau bukti aktif kuliah terbaru (dan KHS terbaru bila ingin menambah kelas) → Diproses → Terverifikasi; bila lewat batas waktu, kelas disembunyikan sementara

### Tentor: Kelola Kelas & Tag
- Persona: [Persona 2](persona2.md)
- Alur: Profil → Kelas saya → Tambah kelas → Pilih mata kuliah dari KHS (nilai B+/A) → Tambah tag (1 sampai 5; pilih dari saran atau buat baru, misalnya Java, Python) → Atur tarif per jam → Unggah video micro-teaching 1 menit (opsional) → Simpan
- Kelas kelompok: Kelas saya → Buat kelas kelompok → Pilih kelas → Siapa yang boleh ikut, jumlah murid, dan harga per orang per jam → Kelas siapa saja: hari, jam, durasi, dan tempat → Simpan

### Tentor: Kelola Jadwal
- Persona: [Persona 2](persona2.md)
- Pertama kali: Prompt di Dashboard Mengajar (selama jadwal masih kosong) → Atur jam aktif harian → Blok jam atau tanggal yang tidak bisa mengajar → Simpan
- Mengubah: Menu Jadwal (selalu tersedia) → Atur jam aktif harian → Blok jam atau tanggal → Simpan
- Pengaturan: Menu Jadwal → Terima otomatis dan jeda antar kelas

### Tentor: Permintaan Pesanan & Pencairan
- Persona: [Persona 2](persona2.md)
- Alur: Notifikasi, kartu di Dashboard Mengajar, atau menu Pesanan → Detail permintaan (topik, catatan, pendapatan setelah biaya layanan, dan batas menjawab) → Terima / Tolak (maksimal 12 jam, paling lambat 2 jam sebelum sesi atau 3 jam untuk kelas kelompok; dilewati bila "Terima otomatis" aktif) → Detail pesanan (menunggu murid membayar) → Dana ditahan → Kelas → Dana tersedia (setelah murid menekan Selesai, atau otomatis 24 jam bila tidak ada komplain) dan rinciannya menampilkan biaya layanan 5% → Tarik saldo (minimal Rp50.000, kecuali penarikan pertama; tanpa biaya admin, ke e-wallet atau rekening)
- Murid batal kurang dari 3 jam sebelum sesi: Notifikasi → Tentor tetap dibayar penuh, setelah biaya layanan 5%
- Murid tidak membayar: Detail pesanan → "Murid tidak membayar" → Jam kosong lagi
- Halaman Saldo hanya menampilkan saldo tersedia. Dana yang ditahan terlihat sebagai status di detail pesanan.
- Tujuan penarikan: Saldo → Tambah atau ganti rekening atau e-wallet → Kode OTP email → Tersimpan
- Tidak menjawab 3 permintaan berturut-turut: Disembunyikan dari pencarian → Notifikasi → Tekan "Saya aktif lagi" → Tampil kembali
- Batal oleh tentor: Detail pesanan → Batalkan kelas → Akibatnya tampil (dan pilihan darurat) → Konfirmasi. Murid mendapat refund penuh, atau memilih tentor pengganti (hanya kelas privat); pembatalan kurang dari 24 jam sebelum sesi dihitung seperti tidak hadir, kecuali batal darurat (sekali per semester)
- Diminta menjadi pengganti: Notifikasi → Detail permintaan (murid sudah membayar) → Terima / Tolak, paling lambat 30 menit sebelum sesi → Dana dipindahkan, selisih dikembalikan ke murid

### Tentor: Mengajar
- Persona: [Persona 2](persona2.md)
- Online: Pengingat → Masuk kelas → Akhiri kelas (atau berakhir otomatis bila jam selesai lewat dan tentor tidak di dalam kelas) → Pendapatan dan kapan cairnya
- Tatap muka: Pengingat → Tunjukkan kode 4 angka → Murid mengetiknya → Daftar hadir → Kelas berakhir
- Murid belum datang: Menit ke-15 aplikasi bertanya → Menit ke-30 "Murid tidak hadir" (tatap muka: potret tempat kelas) → Kelas dianggap selesai dan tentor boleh pergi (kelas kelompok: laporan per murid, kelas tetap berjalan) → Murid dapat membantah 24 jam → Tentor dibayar penuh
- Dilaporkan tidak hadir atau dikomplain: Notifikasi → Tanggapi (maksimal 24 jam) → Ditinjau → Hasil

### Komplain & Refund
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md) (tanggapan tentor)
- Alur: Detail pesanan atau tombol "Ada masalah" di notifikasi → Ajukan komplain (paling lambat 24 jam setelah sesi, dan sebelum menekan Selesai) → Pilih alasan + keterangan singkat (bukti foto/screenshot opsional) → Tentor menanggapi (maksimal 24 jam) → Tinjau (tim AmiGrow memutuskan paling lambat 3x24 jam, memakai catatan meeting untuk kelas online dan kode mulai serta foto tempat untuk kelas tatap muka) → Refund (paling lama 1 hari kerja) / Dana dicairkan
- Kualitas sesi: ketidakpuasan atas sesi yang terlaksana disampaikan lewat ulasan dan laporan tentor, tanpa refund
- Garansi (tentor pengganti dibayar AmiGrow sesuai tarifnya): Sesi pertama mengecewakan → Ajukan garansi dengan alasan singkat (paling lambat 24 jam setelah sesi) → Pilih tentor pengganti dan jam → Sesi pengganti gratis (sekali per akun; jatahnya terpakai setelah sesi itu selesai). Kelas kelompok: murid pertama yang melapor memilih, dan yang lain boleh ikut
- Ancaman atau pelecehan: Tombol lapor terpisah → Pilih kejadian dan tulis singkat → Layar konfirmasi (yang langsung dilakukan, nama dirahasiakan, kontak satgas kampus)
- Joki atau cara mengajar: Tombol lapor → Formulir singkat → Tim AmiGrow meninjau → Pelanggaran bila terbukti
- Sanksi tentor (per semester): pelanggaran ke-1 peringatan → ke-2 penangguhan 7 hari → ke-3 penangguhan 30 hari → ke-4 mode Mengajar ditutup permanen (dapat banding; kelas yang belum berjalan dibatalkan dengan refund penuh, saldo tetap bisa ditarik)
- Sanksi joki: murid yang meminta, peringatan → 7 hari → 30 hari; tentor yang mengerjakan, 30 hari → permanen
- Berbohong soal kehadiran atau komplain: 30 hari → permanen
- Banding: Pesan sanksi → Ajukan banding (sekali, maksimal 7 hari) → Dijawab dalam 3x24 jam; sanksi tetap berjalan
- Sanksi murid tidak hadir (per semester): ke-1 dan ke-2 peringatan → ke-3 akun dibekukan 7 hari

## Daftar Layar (Draft)

### Umum
Splash · Onboarding (3 layar) · Pilih kampus · Pilih jenjang · Pilih jurusan · Pilih semester · Daftar · Masuk · Lupa kata sandi · Kabari saat ada di kampusku · Ganti mode (Belajar / Mengajar) · Pengaturan & hapus akun · Lapor ancaman atau pelecehan · Pesan sanksi & banding

### Murid (Persona 1)
Isi 42 layar murid, termasuk layar umum, ada di [Isi Halaman Murid](halaman-murid.md).

Menu bawah: Beranda · Cari · Kalender (pesanan dan jadwal) · Chat · Profil

Beranda (mata kuliah semester ini) · Notifikasi · Cari (saran tag) · Minta tentor · Filter & urutkan (mode kelas, tag, bentuk kelas, jurusan, rentang tarif) · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Langkah 1 (topik & durasi) · Langkah 2 (mode, tempat & jadwal) · Ringkasan · Detail pesanan (menunggu tentor, bayar QRIS, dana ditahan, selesai, ditolak, kedaluwarsa, dibatalkan, ditinjau) · Ubah jadwal · Batalkan pesanan · Pilih tentor pengganti · Tujuan uang kembali (rekening atau e-wallet) · Bagikan info kelas · Kelas online (meeting di dalam aplikasi) / tatap muka (masukkan kode 4 angka) · Siapa yang belum datang · Tentor tidak hadir & foto tempat (juga bila kode tidak bisa dipakai) · Bantah laporan tidak hadir · Gangguan video call · Konfirmasi selesai (Selesai / Ada masalah) · Ulasan · Riwayat & pesan lagi · Kelas kelompok (halaman tentor versi kelas kelompok, bagikan tautan, tersisa 1 murid) · Ajukan komplain · Hasil komplain · Ajukan garansi · Lapor joki

### Tentor (Persona 2)
Isi 32 layar tentor ada di [Isi Halaman Tentor](halaman-tentor.md).

Menu bawah: Beranda (Dashboard Mengajar) · Pesanan · Jadwal · Chat · Profil

Mulai mengajar · Onboarding 3 langkah (foto & bio, verifikasi, kelas) · Verifikasi (KTM, email OTP atau bukti aktif kuliah, KHS + sensor) · Status verifikasi · Verifikasi ulang semester · Dashboard Mengajar (prompt jadwal) · Kelas saya (tag, tarif & video) · Halamanmu · Atur kelas kelompok (siapa yang ikut, jumlah murid, harga, jadwal) · Jadwal (jam aktif harian, blok, jeda antar kelas, dan Terima otomatis) · Pesanan (permintaan, terjadwal, riwayat) · Detail permintaan (terima atau tolak) · Detail pesanan · Ubah jadwal · Batalkan kelas · Kelas, meeting, kode 4 angka & daftar hadir · Siapa yang belum datang · Kelas berakhir · Tanggapi laporan atau komplain · Saldo, tujuan penarikan & pencairan
