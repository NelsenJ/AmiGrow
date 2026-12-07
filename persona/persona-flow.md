# Persona Flow

[Kembali ke README](../README.md)

## Core User Flows

### Murid: Cari & Booking
- Persona: [Persona 1](persona1.md)
- Alur: Beranda → Cari mata kuliah → Daftar tentor → Profil tentor → Chat in-app → Pilih durasi (60/90/120 menit atau disepakati di chat), jadwal & mode (tatap muka jika satu kota dengan tentor; kampus tentor atau kampus murid dipilih murid, masih bisa didiskusikan di chat) → Ajukan permintaan → Tentor menerima (maksimal 12 jam) → Bayar (QRIS/VA) → Dana ditahan → Kelas (bukti kehadiran: [belum ditentukan]) → Notifikasi konfirmasi (Selesai / Ada masalah) → Ulasan
- Pencairan: dana cair setelah murid menekan Selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain

### Murid Lintas Kampus: Cari & Booking
- Persona: [Persona 3](persona3.md)
- Alur (draft): Beranda → Cari mata kuliah (tentor dari kampus mana pun) → Daftar tentor (lencana asal universitas) → Profil tentor → Chat in-app → Pilih durasi (60/90/120 menit atau disepakati di chat), jadwal & mode (online; tatap muka bila satu kota dengan tentor) → Ajukan permintaan → Tentor menerima (maksimal 12 jam) → Bayar (QRIS/VA) → Dana ditahan → Kelas (Google Meet bila online; bukti kehadiran: [belum ditentukan]) → Notifikasi konfirmasi (Selesai / Ada masalah) → Ulasan
- Detail per langkah: [belum ditentukan]

### Tentor: Onboarding
- Persona: [Persona 2](persona2.md)
- Alur: Daftar → Langkah 1 (profil dasar) → Langkah 2 (mata kuliah & tarif per jam, dengan rentang rekomendasi) → Langkah 3 (verifikasi) → *Lewati Dulu* / Selesai → Dashboard

### Tentor: Verifikasi
- Persona: [Persona 2](persona2.md)
- Alur: Unggah KTM → Email `.ac.id` → Unggah & sensor KHS → Diproses → Terverifikasi / Ditolak (→ perbaiki & unggah ulang)

### Tentor: Kelola Jadwal
- Persona: [Persona 2](persona2.md)
- Alur: Kelola jadwal → Atur jam aktif harian → Blok jam atau tanggal yang tidak bisa mengajar → Simpan

### Tentor: Permintaan Pesanan & Pencairan
- Persona: [Persona 2](persona2.md)
- Alur: Permintaan pesanan → Terima / Tolak (maksimal 12 jam) → Murid membayar → Dana ditahan → Kelas → Dana tersedia (setelah murid menekan Selesai, atau otomatis 24 jam bila tidak ada komplain) → Tarik saldo (e-wallet atau rekening)

### Komplain & Refund
- Persona: [Persona 1](persona1.md), [Persona 3](persona3.md), [Persona 2](persona2.md) (tanggapan tentor)
- Alur: Detail pesanan atau tombol "Ada masalah" di notifikasi → Ajukan komplain → Isi komplain: [belum ditentukan] → Tentor menanggapi → Tinjau (tim AmiGrow memutuskan) → Refund / Dana dicairkan

## Daftar Layar (Draft)

### Murid (Persona 1 dan Persona 3)
Splash & onboarding · Login/Daftar · Beranda & pencarian · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Pilih durasi, jadwal & mode · Ajukan permintaan · Checkout & pembayaran · Detail pesanan & status escrow · Kelas (online/offline) · Bukti kehadiran [belum ditentukan] · Konfirmasi selesai (Selesai / Ada masalah) · Ulasan · Komplain & refund

### Tentor (Persona 2)
Onboarding 3 langkah · Verifikasi (KTM, email, KHS + sensor) · Status verifikasi · Kelola profil & tarif · Kelola jadwal (jam aktif harian dan blok) · Permintaan pesanan (terima atau tolak) · Kelas & bukti kehadiran [belum ditentukan] · Tanggapan komplain · Saldo & pencairan
