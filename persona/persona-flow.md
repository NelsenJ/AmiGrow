# Persona Flow

[Kembali ke README](../README.md)

## Akun dan Mode
Satu akun dipakai untuk murid dan tentor. Akun memiliki dua mode: Belajar (murid) dan Mengajar (tentor). Pengguna dapat berpindah mode kapan saja lewat tombol ganti mode, sehingga tentor juga bisa mencari dan memesan kelas. Mode Mengajar dibuka lewat [Onboarding Tentor](#tentor-onboarding).

## Core User Flows

### Daftar & Masuk
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md)
- Daftar: Splash → Pengantar singkat (bisa dilewati) → Daftar dengan email dan kata sandi atau akun Google → Isi profil: universitas (dan lokasi kampus bila kampus memiliki beberapa lokasi), jurusan, semester, jenjang → Beranda (mode Belajar)
- Masuk: Splash → Masuk dengan email dan kata sandi atau akun Google → Beranda pada mode terakhir yang dipakai
- Lupa kata sandi: Masuk → Lupa kata sandi → Tautan atur ulang dikirim ke email → Kata sandi baru → Masuk
- Murid tidak perlu verifikasi; verifikasi hanya untuk mode Mengajar.

### Murid: Cari Tutor
- Persona: [Persona 1](persona1.md)
- Alur: Beranda → Cari lewat kolom pencarian (nama kelas atau tag, misalnya "Python"; saran tag muncul saat mengetik) → Hasil pencarian (kartu tentor dengan lencana asal universitas, nama kelas, tag, tarif, dan lencana video bila ada) → Profil tentor
- Filter: Mode kelas (Online: semua tentor; Offline: hanya tentor di universitas atau kota kampus yang sama dengan murid) · Tag · Jurusan (opsional) · Rentang tarif
- Urutkan: Relevan (default; kelas yang memiliki video micro-teaching tampil lebih atas) · Tarif termurah · Rating tertinggi
- Hasil kosong: Tidak ada tentor yang cocok → Saran mengubah filter dengan tombol cepat, misalnya Coba Online atau Hapus filter tarif

### Murid: Memesan Sesi
- Persona: [Persona 1](persona1.md)
- Alur: Profil tentor → Chat in-app (opsional) → Pilih kelas → Pilih durasi (60/90/120 menit atau disepakati di chat) → Pilih jadwal dari jam yang tersedia (paling cepat 3 jam dari sekarang) → Pilih mode (online; tatap muka jika satu kota kampus, dan untuk beda kampus murid memilih kampus tentor atau kampus murid, masih bisa didiskusikan di chat) → Ringkasan dan harga final → Ajukan permintaan → Tentor menerima (maksimal 12 jam, paling lambat 1 jam sebelum sesi) → Bayar (QRIS/VA, maksimal 1 jam setelah diterima dan sebelum sesi dimulai) → Dana ditahan → Detail pesanan
- Jika ditolak atau kedaluwarsa: Notifikasi → Kembali ke hasil pencarian
- Batal oleh murid: Detail pesanan → Batalkan → Refund penuh bila dalam 15 menit setelah bayar (selama sesi belum dimulai) atau 24 jam atau lebih sebelum sesi; refund 50% bila 3 sampai kurang dari 24 jam sebelum sesi; tidak ada refund bila kurang dari 3 jam

### Murid: Kelas & Konfirmasi
- Persona: [Persona 1](persona1.md)
- Alur: Pengingat sebelum kelas → Kelas (online lewat meeting di dalam aplikasi, kehadiran tercatat otomatis; tatap muka di titik temu aman, tentor mengunggah foto dokumentasi saat sesi dimulai) → Notifikasi konfirmasi (Selesai / Ada masalah) → Ulasan → Pesan lagi (opsional)
- Pencairan: dana cair setelah murid menekan Selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain

### Murid: Pesan Lagi
- Persona: [Persona 1](persona1.md)
- Alur: Riwayat sesi atau layar setelah ulasan → Pesan lagi → Kelas dan durasi terisi sama seperti sesi sebelumnya → Pilih jadwal → Ajukan permintaan → lanjut seperti [Memesan Sesi](#murid-memesan-sesi)

### Jadwal Ulang
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md)
- Alur: Detail pesanan → Ajukan jadwal baru (minimal 24 jam sebelum sesi) → Pihak lain menerima atau menolak → Diterima: jadwal berubah, dana tetap ditahan; Ditolak: jadwal awal tetap berlaku

### Tentor: Onboarding
- Persona: [Persona 2](persona2.md)
- Alur: Profil → Mulai mengajar (mode Mengajar) → Langkah 1 (foto dan bio) → Langkah 2 (verifikasi) → Langkah 3 (kelas, tag & tarif per jam, dengan rentang rekomendasi) → Dashboard Mengajar
- Lewati Dulu: Langkah 2 boleh dilewati; Langkah 3 terkunci dan tentor belum tampil di pencarian sampai terverifikasi
- Data universitas, jurusan, semester, dan jenjang diambil dari profil akun, tidak diisi ulang
- Dashboard Mengajar: sedikit berbeda dari Beranda mode Belajar; selama jadwal masih kosong, menampilkan prompt untuk mengatur jadwal

### Tentor: Verifikasi
- Persona: [Persona 2](persona2.md)
- Alur: Unggah KTM → Email `.ac.id` dengan kode OTP (otomatis), atau bukti aktif kuliah lain bila tidak punya email kampus → Unggah & sensor KHS → Diproses (tim AmiGrow, maksimal 1x24 jam) → Terverifikasi / Ditolak (→ perbaiki & unggah ulang)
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
- Alur: Permintaan pesanan → Terima / Tolak (maksimal 12 jam, paling lambat 1 jam sebelum sesi) → Murid membayar → Dana ditahan → Kelas → Dana tersedia (setelah murid menekan Selesai, atau otomatis 24 jam bila tidak ada komplain), dipotong biaya layanan AmiGrow 10% → Tarik saldo (minimal Rp20.000, tanpa biaya admin, ke e-wallet atau rekening)
- Batal oleh tentor: Detail pesanan → Batalkan → Murid mendapat refund penuh; pembatalan kurang dari 24 jam sebelum sesi dihitung seperti tidak hadir

### Komplain & Refund
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md) (tanggapan tentor)
- Alur: Detail pesanan atau tombol "Ada masalah" di notifikasi → Ajukan komplain (paling lambat 24 jam setelah sesi) → Pilih alasan + keterangan singkat (bukti foto/screenshot opsional) → Tentor menanggapi (maksimal 24 jam) → Tinjau (tim AmiGrow memutuskan paling lambat 3x24 jam, memakai catatan meeting untuk kelas online dan foto dokumentasi untuk kelas tatap muka) → Refund / Dana dicairkan
- Kualitas sesi: ketidakpuasan atas sesi yang terlaksana disampaikan lewat ulasan dan laporan tentor, tanpa refund
- Sanksi tentor (per semester): pelanggaran ke-1 peringatan → ke-2 penangguhan 7 hari → ke-3 penangguhan 30 hari → ke-4 mode Mengajar ditutup permanen (dapat banding)

## Daftar Layar (Draft)

### Umum
Splash & pengantar · Daftar · Masuk · Lupa kata sandi · Isi profil (universitas, lokasi kampus, jurusan, semester, jenjang) · Ganti mode (Belajar / Mengajar)

### Murid (Persona 1)
Beranda & pencarian (saran tag) · Filter & urutkan (mode kelas, tag, jurusan, rentang tarif) · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Pilih kelas, durasi, jadwal & mode · Ajukan permintaan · Checkout & pembayaran · Detail pesanan & status escrow · Jadwal ulang · Batalkan pesanan · Kelas online (meeting di dalam aplikasi) / tatap muka · Konfirmasi selesai (Selesai / Ada masalah) · Ulasan · Riwayat & pesan lagi · Komplain & refund

### Tentor (Persona 2)
Mulai mengajar · Onboarding 3 langkah (foto & bio, verifikasi, kelas) · Verifikasi (KTM, email OTP atau bukti aktif kuliah, KHS + sensor) · Status verifikasi · Verifikasi ulang semester · Dashboard Mengajar (prompt jadwal) · Kelola profil, kelas, tag, tarif & video · Jadwal (jam aktif harian dan blok) · Permintaan pesanan (terima atau tolak) · Jadwal ulang · Batalkan sesi · Kelas, meeting & foto dokumentasi · Tanggapan komplain · Saldo & pencairan
