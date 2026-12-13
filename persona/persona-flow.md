# Persona Flow

[Kembali ke README](../README.md)

## Core User Flows

### Murid: Daftar & Masuk
- Persona: [Persona 1](persona1.md)
- Daftar: Splash → Pengantar singkat (bisa dilewati) → Pilih peran (Murid atau Tentor) → Daftar dengan email dan kata sandi atau akun Google [Asumsi] → Isi profil: universitas, jurusan, semester, jenjang [Asumsi] → Beranda
- Masuk: Splash → Masuk dengan email dan kata sandi atau akun Google [Asumsi] → Beranda
- Lupa kata sandi: Masuk → Lupa kata sandi → Tautan atur ulang dikirim ke email → Kata sandi baru → Masuk [Asumsi]

### Murid: Cari Tutor
- Persona: [Persona 1](persona1.md)
- Alur: Beranda → Cari lewat kolom pencarian (nama mata kuliah atau tag, misalnya "Python") atau pilih kategori mata kuliah → Hasil pencarian (kartu tentor dengan lencana asal universitas, tag, dan tarif) → Profil tentor
- Filter: Mode kelas (Online: semua tentor; Offline: hanya tentor di universitas atau kota yang sama dengan murid) · Kategori mata kuliah · Tag (misalnya Java, Python) · Tarif [Asumsi]
- Hasil kosong: Tidak ada tentor yang cocok → Saran mengubah filter, misalnya beralih ke Online [Asumsi]

### Murid: Memesan Sesi
- Persona: [Persona 1](persona1.md)
- Alur: Profil tentor → Chat in-app (opsional) → Pilih mata kuliah dan tag → Pilih durasi (60/90/120 menit atau disepakati di chat) → Pilih jadwal dari jam yang tersedia → Pilih mode (online; tatap muka jika tentor satu kota, dan untuk beda kampus murid memilih kampus tentor atau kampus murid, masih bisa didiskusikan di chat) → Ringkasan dan harga final → Ajukan permintaan → Tentor menerima (maksimal 12 jam) → Bayar (QRIS/VA) → Dana ditahan → Detail pesanan
- Jika ditolak atau kedaluwarsa: Notifikasi → Kembali ke hasil pencarian
- Batas waktu bayar setelah permintaan diterima: [belum ditentukan]

### Murid: Kelas & Konfirmasi
- Persona: [Persona 1](persona1.md)
- Alur: Pengingat sebelum kelas → Kelas (online lewat Google Meet; tatap muka di titik temu aman) → Bukti kehadiran: [belum ditentukan] → Notifikasi konfirmasi (Selesai / Ada masalah) → Ulasan
- Pencairan: dana cair setelah murid menekan Selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain

### Tentor: Daftar & Masuk
- Persona: [Persona 2](persona2.md)
- Daftar: Splash → Pengantar singkat (bisa dilewati) → Pilih peran (Tentor) → Daftar dengan email dan kata sandi atau akun Google [Asumsi] → Onboarding
- Masuk: Splash → Masuk dengan email dan kata sandi atau akun Google [Asumsi] → Dashboard
- Lupa kata sandi: Masuk → Lupa kata sandi → Tautan atur ulang dikirim ke email → Kata sandi baru → Masuk [Asumsi]

### Tentor: Onboarding
- Persona: [Persona 2](persona2.md)
- Alur: Daftar → Langkah 1 (profil dasar) → Langkah 2 (mata kuliah, tag & tarif per jam, dengan rentang rekomendasi) → Langkah 3 (verifikasi) → *Lewati Dulu* / Selesai → Dashboard

### Tentor: Verifikasi
- Persona: [Persona 2](persona2.md)
- Alur: Unggah KTM → Email `.ac.id` → Unggah & sensor KHS → Diproses → Terverifikasi / Ditolak (→ perbaiki & unggah ulang)

### Tentor: Kelola Mata Kuliah & Tag
- Persona: [Persona 2](persona2.md)
- Alur: Kelola profil → Tambah mata kuliah → Pilih kategori mata kuliah → Tambah tag atau kata kunci (misalnya Java, Python) → Atur tarif per jam → Simpan

### Tentor: Kelola Jadwal
- Persona: [Persona 2](persona2.md)
- Alur: Kelola jadwal → Atur jam aktif harian → Blok jam atau tanggal yang tidak bisa mengajar → Simpan

### Tentor: Permintaan Pesanan & Pencairan
- Persona: [Persona 2](persona2.md)
- Alur: Permintaan pesanan → Terima / Tolak (maksimal 12 jam) → Murid membayar → Dana ditahan → Kelas → Dana tersedia (setelah murid menekan Selesai, atau otomatis 24 jam bila tidak ada komplain) → Tarik saldo (e-wallet atau rekening)

### Komplain & Refund
- Persona: [Persona 1](persona1.md), [Persona 2](persona2.md) (tanggapan tentor)
- Alur: Detail pesanan atau tombol "Ada masalah" di notifikasi → Ajukan komplain → Isi komplain: [belum ditentukan] → Tentor menanggapi → Tinjau (tim AmiGrow memutuskan) → Refund / Dana dicairkan

## Daftar Layar (Draft)

### Murid (Persona 1)
Splash & pengantar · Pilih peran · Daftar · Masuk · Lupa kata sandi · Beranda & pencarian · Filter pencarian (mode kelas, kategori, tag, tarif) · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Pilih durasi, jadwal & mode · Ajukan permintaan · Checkout & pembayaran · Detail pesanan & status escrow · Kelas (online/offline) · Bukti kehadiran [belum ditentukan] · Konfirmasi selesai (Selesai / Ada masalah) · Ulasan · Komplain & refund

### Tentor (Persona 2)
Splash & pengantar · Pilih peran · Daftar · Masuk · Lupa kata sandi · Onboarding 3 langkah · Verifikasi (KTM, email, KHS + sensor) · Status verifikasi · Kelola profil, mata kuliah, tag & tarif · Kelola jadwal (jam aktif harian dan blok) · Permintaan pesanan (terima atau tolak) · Kelas & bukti kehadiran [belum ditentukan] · Tanggapan komplain · Saldo & pencairan
