# Persona Flow

[Kembali ke README](../README.md)

## Core User Flows

### Murid: Cari & Booking
- Persona: [Persona 1](persona1.md)
- Alur: Beranda → Cari mata kuliah → Daftar tentor → Profil tentor → Chat in-app → Pilih durasi (60/90/120 menit atau disepakati di chat) & mode (tatap muka hanya jika satu kampus dengan tentor) → Bayar (QRIS/VA) → Dana ditahan → Kelas → Validasi QR/OTP → Ulasan

### Murid Lintas Kampus: Cari & Booking
- Persona: [Persona 3](persona3.md)
- Alur (draft): Beranda → Cari mata kuliah (tentor dari kampus mana pun) → Daftar tentor (lencana asal universitas) → Profil tentor → Chat in-app → Pilih durasi (60/90/120 menit atau disepakati di chat, hanya online) → Bayar (QRIS/VA) → Dana ditahan → Kelas online (Google Meet) → Validasi OTP → Ulasan
- Detail per langkah: [belum ditentukan]

### Tentor: Onboarding
- Persona: [Persona 2](persona2.md)
- Alur: Daftar → Langkah 1 (profil dasar) → Langkah 2 (mata kuliah & tarif per jam, dengan rentang rekomendasi) → Langkah 3 (verifikasi) → *Lewati Dulu* / Selesai → Dashboard

### Tentor: Verifikasi
- Persona: [Persona 2](persona2.md)
- Alur: Unggah KTM → Email `.ac.id` → Unggah & sensor KHS → Diproses → Terverifikasi / Ditolak (→ perbaiki & unggah ulang)

### Komplain & Refund
- Persona: [Persona 1](persona1.md), [Persona 3](persona3.md)
- Alur: Detail pesanan → Ajukan komplain → Pilih alasan → Tinjau → Refund / Dana dicairkan

## Daftar Layar (Draft)

### Murid (Persona 1 dan Persona 3)
Splash & onboarding · Login/Daftar · Beranda & pencarian · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Pilih durasi, jadwal & mode · Checkout & pembayaran · Detail pesanan & status escrow · Kelas (online/offline) · Validasi QR/OTP · Ulasan · Komplain & refund

### Tentor (Persona 2)
Onboarding 3 langkah · Verifikasi (KTM, email, KHS + sensor) · Status verifikasi · Kelola profil & tarif · Kelola jadwal · Permintaan pesanan · Kelas & validasi · Saldo & pencairan
