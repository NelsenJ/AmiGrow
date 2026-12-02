# AmiGrow

> **Amigo** (teman) + **Grow** (berkembang)

## Overview
AmiGrow adalah marketplace les privat antar-mahasiswa (peer-to-peer tutoring) berbasis kampus dengan sistem bayar per sesi, yang menghubungkan mahasiswa yang kesulitan memahami mata kuliah dengan kakak tingkat/teman sebaya berprestasi di kampus atau jurusan yang sama.

## Problem & Solution

| | Deskripsi |
|---|---|
| **Masalah** | Mahasiswa sulit memahami materi kuliah spesifik, sementara bimbel konvensional mahal dan tidak sesuai kurikulum kampus. Di sisi lain, banyak mahasiswa berprestasi (terutama anak kos) butuh penghasilan tambahan yang fleksibel. |
| **Solusi** | Menghubungkan pencari les (murid) dan tentor dari kampus/jurusan yang sama, dengan tarif per sesi yang ditentukan sendiri oleh tentor. |

## Target Users
- **Murid:** mahasiswa yang butuh bantuan memahami mata kuliah tertentu dengan biaya terjangkau.
- **Tentor:** mahasiswa berprestasi (nilai mata kuliah minimal B+/A) yang ingin uang saku fleksibel.

## Design Goals (UI/UX)
1. **Low friction:** pendaftaran dan pencarian tentor terasa singkat dan ringan.
2. **Trust first:** murid bisa memutuskan cepat karena sinyal kepercayaan terlihat jelas.
3. **Safe by design:** keamanan pembayaran dan pertemuan offline terasa di setiap alur, bukan sekadar disclaimer.
4. **Edge cases ditangani:** alur penolakan, komplain, dan refund punya desain yang jelas.

---

## Tech Stack (Design Stack)
- **Design & Prototyping:** Figma (high-fidelity + prototype interaktif)
- **Research & Flow:** FigJam / Miro (user flow, user journey, information architecture)
- **Usability Testing:** [Asumsi] Maze atau uji manual ke 5 pengguna (mahasiswa)
- **Design System:** Figma Variables + Components (warna, tipografi, spacing, komponen reusable)
- **Platform target:** Mobile app (Android/iOS), ukuran frame 390 × 844

> Catatan: ini adalah spesifikasi desain, bukan kode. Kalau lomba mewajibkan prototype yang bisa dijalankan, tambahkan stack front-end di bagian ini.

## Workflow & Deliverables

| Tahap | Output |
|---|---|
| 1. Research | Problem statement, user persona (murid & tentor), user journey |
| 2. Define | Information architecture, user flow per fitur |
| 3. Ideate | Low-fi wireframe tiap layar utama |
| 4. Design | High-fi UI + design system (`@DESIGN.md`) |
| 5. Prototype | Prototype interaktif Figma untuk alur utama |
| 6. Test | Usability test + catatan iterasi |
| 7. Submit | Proposal/case study + link Figma + video demo (sesuai ketentuan lomba) |

## Hard Constraints
- MUST menahan dana pembayaran (escrow) sampai kelas dikonfirmasi selesai.
- MUST memverifikasi tentor sebelum profilnya tampil sebagai "Terverifikasi".
- MUST memungkinkan tentor menyensor/crop data pribadi (misalnya IPK keseluruhan) pada KHS yang diunggah.
- MUST membuka akses WhatsApp hanya setelah pembayaran lunas.
- MUST NOT mengizinkan pertukaran nomor HP/medsos sebelum pembayaran (otomatis disensor di chat).
- MUST NOT memaksa tentor menyelesaikan seluruh verifikasi di langkah awal onboarding (harus bisa dilewati dulu).
- MUST NOT menampilkan data pribadi sensitif tentor ke publik (KTM, IPK keseluruhan, nomor HP).

---

## Detailed Specs

### Feature 1: Profil Akademik Tentor

#### Description
Halaman profil yang menampilkan identitas akademik tentor secara ringkas dan kredibel, agar murid bisa menilai kecocokan tentor dalam hitungan detik.

#### Capabilities
- MUST: Menampilkan asal universitas, jurusan, dan semester.
- MUST: Menampilkan daftar mata kuliah yang dikuasai beserta tarif per sesi yang ditentukan tentor.
- MUST: Menampilkan video micro-teaching berdurasi 1 menit.
- MUST: Menampilkan lencana verifikasi dan ulasan terverifikasi (lihat Feature 7).
- SHOULD: Menampilkan ketersediaan jadwal dan mode kelas (online / tatap muka).
- MUST NOT: Menampilkan IPK keseluruhan, nomor HP, atau akun medsos tentor.

#### Acceptance Criteria
- [ ] Murid dapat menemukan info kunci (jurusan, mata kuliah, tarif, lencana) di layar pertama profil tanpa scroll jauh.
- [ ] Video micro-teaching dapat diputar langsung dari profil dan tidak lebih dari 1 menit.
- [ ] Profil tentor yang belum lengkap tetap tampil dengan status yang jelas (bukan error atau kosong).

---

### Feature 2: Verifikasi Berlapis & Privasi Aman

#### Description
Sistem verifikasi bertahap yang memastikan tentor adalah mahasiswa aktif dengan nilai memadai, tanpa memaksa mereka membuka data pribadi berlebih.

#### Capabilities
- MUST: Verifikasi identitas lewat unggah KTM.
- MUST: Verifikasi email kampus (domain `.ac.id`).
- MUST: Verifikasi nilai lewat unggah KHS dengan syarat nilai mata kuliah minimal B+/A.
- MUST: Menyediakan fitur sensor/crop pada KHS untuk menyembunyikan IPK keseluruhan dan data pribadi lain sebelum diunggah.
- SHOULD: Menampilkan progres verifikasi (misalnya 1 dari 3 selesai).
- MUST NOT: Menampilkan dokumen asli KTM/KHS ke murid.

#### Acceptance Criteria
- [ ] Tentor dapat menyensor area tertentu pada KHS dan melihat pratinjau hasil sensor sebelum mengirim.
- [ ] Setiap langkah verifikasi punya status terlihat: Belum, Diproses, Terverifikasi, Ditolak.
- [ ] Email non-`.ac.id` ditolak dengan pesan yang menjelaskan alasannya dan cara memperbaikinya.
- [ ] Penjelasan singkat "kenapa kami butuh data ini" muncul di setiap langkah unggah.

---

### Feature 3: Sistem Escrow (Rekening Bersama)

#### Description
Murid membayar per sesi di muka, dana ditahan oleh aplikasi, dan baru dicairkan ke saldo tentor setelah kelas selesai dikonfirmasi. Ini melindungi kedua belah pihak.

#### Capabilities
- MUST: Pembayaran di muka per sesi lewat QRIS atau Virtual Account (VA).
- MUST: Menampilkan status dana yang jelas: Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan.
- MUST: Mencairkan dana ke saldo tentor hanya setelah kelas dikonfirmasi selesai.
- SHOULD: Menampilkan rincian biaya (tarif tentor, biaya layanan jika ada) sebelum bayar.
- MUST NOT: Mencairkan dana sebelum konfirmasi selesai, kecuali melalui keputusan penyelesaian komplain.

#### Acceptance Criteria
- [ ] Murid dapat melihat posisi dananya kapan saja lewat status/tracker yang konsisten di layar pesanan.
- [ ] Layar pembayaran menampilkan total biaya, metode (QRIS/VA), dan batas waktu bayar dengan jelas.
- [ ] Tentor melihat saldo "Ditahan" dan "Tersedia" secara terpisah.
- [ ] Pembayaran gagal/kedaluwarsa menampilkan status dan opsi bayar ulang.

---

### Feature 4: Pembelajaran Hybrid & Keamanan Offline

#### Description
Kelas dapat dilakukan online atau tatap muka di area publik kampus, dengan fitur keamanan agar murid dan tentor merasa aman dan penyelesaian kelas terverifikasi.

#### Capabilities
- MUST: Mendukung kelas online dengan tautan Google Meet yang dibuat otomatis.
- MUST: Mendukung kelas tatap muka dengan rekomendasi titik temu aman di area publik kampus.
- MUST: Fitur Share Live Session agar pengguna bisa membagikan info sesi ke teman.
- MUST: Validasi kelas selesai lewat Scan QR atau OTP.
- SHOULD: Pengingat sebelum kelas dimulai.
- MUST NOT: Merekomendasikan lokasi pertemuan yang tertutup/pribadi.

#### Acceptance Criteria
- [ ] Pengguna dapat memilih mode online/offline saat memesan dan pilihannya terlihat jelas di detail pesanan.
- [ ] Untuk kelas offline, daftar titik temu aman tampil dengan nama lokasi dan keterangan singkat.
- [ ] Share Live Session dapat dikirim ke kontak dalam maksimal 2 langkah dari layar kelas.
- [ ] Validasi selesai lewat QR/OTP memberi umpan balik sukses/gagal yang jelas; jika gagal ada opsi coba lagi atau bantuan.

---

### Feature 5: Chat Anti-Bypass

#### Description
Komunikasi sebelum pembayaran hanya bisa dilakukan di dalam aplikasi, dengan sensor otomatis pada kontak pribadi agar transaksi tidak pindah ke luar platform.

#### Capabilities
- MUST: Chat in-app antara murid dan tentor sebelum pembayaran.
- MUST: Sensor otomatis pada nomor HP dan akun medsos di dalam pesan.
- MUST: Membuka akses WhatsApp hanya setelah pembayaran lunas.
- SHOULD: Menampilkan peringatan ramah saat pesan disensor, menjelaskan alasannya.
- MUST NOT: Mengirim pesan berisi kontak pribadi secara utuh sebelum pembayaran.

#### Acceptance Criteria
- [ ] Pesan berisi nomor HP/medsos tampil tersensor (misalnya `08••••••••`) dan pengirim melihat penjelasan singkat.
- [ ] Tombol "Lanjut ke WhatsApp" terkunci sebelum bayar dan terbuka setelah pembayaran lunas, dengan status yang jelas di kedua kondisi.
- [ ] Pengguna memahami alasan sensor tanpa merasa dituduh (copy/microcopy ramah).

---

### Feature 6: Onboarding Tentor Low-Friction

#### Description
Pendaftaran tentor dibagi menjadi 3 langkah singkat dengan prinsip Progressive Disclosure, plus opsi "Lewati Dulu" agar calon tentor tidak menyerah di tengah jalan.

#### Capabilities
- MUST: Alur pendaftaran 3 langkah dengan indikator progres.
- MUST: Opsi "Lewati Dulu" pada langkah yang tidak wajib di awal.
- MUST: Menyimpan progres sehingga tentor bisa melanjutkan nanti.
- SHOULD: Menampilkan pengingat halus untuk melengkapi langkah yang dilewati.
- MUST NOT: Meminta seluruh dokumen verifikasi dalam satu layar.

#### Acceptance Criteria
- [ ] Setiap langkah hanya menampilkan satu kelompok tugas yang fokus.
- [ ] Tentor dapat melewati langkah tertentu dan kembali menyelesaikannya dari beranda/profil.
- [ ] Usability test: minimal 80% peserta uji menyelesaikan langkah pertama tanpa bantuan. [Asumsi target, bisa disesuaikan]

---

### Feature 7: Trust Signals pada Kartu Profil

#### Description
Sinyal kepercayaan ditampilkan menonjol di kartu profil tentor agar murid dapat mengambil keputusan dengan cepat dan yakin.

#### Capabilities
- MUST: Lencana verifikasi nilai KHS.
- MUST: Status mahasiswa aktif.
- MUST: Ulasan terverifikasi (hanya dari murid yang benar-benar menyelesaikan sesi).
- SHOULD: Menampilkan rating dan jumlah sesi selesai.
- MUST NOT: Menampilkan lencana yang belum lolos verifikasi.

#### Acceptance Criteria
- [ ] Lencana terlihat jelas pada kartu di hasil pencarian tanpa harus membuka profil penuh.
- [ ] Tooltip/penjelasan singkat tersedia untuk arti tiap lencana.
- [ ] Ulasan hanya muncul dengan label "Terverifikasi" bila berasal dari sesi yang selesai.

---

### Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)

#### Description
Alur yang jelas saat terjadi masalah, yaitu dokumen verifikasi ditolak atau tentor tidak hadir, sehingga pengguna tidak bingung dan tetap percaya pada platform.

#### Capabilities
- MUST: Layar penolakan dokumen yang menjelaskan alasan dan langkah perbaikan, serta tombol unggah ulang.
- MUST: Fitur komplain jika tentor tidak hadir atau sesi bermasalah.
- MUST: Alur refund dana escrow ke murid bila komplain valid.
- SHOULD: Menampilkan estimasi waktu proses komplain/refund.
- MUST NOT: Menampilkan pesan error generik tanpa langkah lanjut.

#### Acceptance Criteria
- [ ] Penolakan dokumen menampilkan alasan spesifik (misalnya foto buram, nama tidak cocok) dan solusinya.
- [ ] Murid dapat mengajukan komplain dari layar pesanan dalam maksimal 3 langkah.
- [ ] Status komplain/refund dapat dipantau (Diajukan, Ditinjau, Selesai).
- [ ] Setelah refund disetujui, status dana berubah jelas dan murid menerima notifikasi.

---

## Core User Flows

| Flow | Alur |
|---|---|
| **Murid: Cari & Booking** | Beranda → Cari mata kuliah → Daftar tentor → Profil tentor → Chat in-app → Pilih sesi & mode → Bayar (QRIS/VA) → Dana ditahan → Kelas → Validasi QR/OTP → Ulasan |
| **Tentor: Onboarding** | Daftar → Langkah 1 (profil dasar) → Langkah 2 (mata kuliah & tarif) → Langkah 3 (verifikasi) → *Lewati Dulu* / Selesai → Dashboard |
| **Tentor: Verifikasi** | Unggah KTM → Email `.ac.id` → Unggah & sensor KHS → Diproses → Terverifikasi / Ditolak (→ perbaiki & unggah ulang) |
| **Komplain & Refund** | Detail pesanan → Ajukan komplain → Pilih alasan → Tinjau → Refund / Dana dicairkan |

## Screen List (Draft)

**Murid:** Splash & onboarding · Login/Daftar · Beranda & pencarian · Hasil pencarian (kartu tentor) · Profil tentor · Chat · Pilih jadwal & mode · Checkout & pembayaran · Detail pesanan & status escrow · Kelas (online/offline) · Validasi QR/OTP · Ulasan · Komplain & refund

**Tentor:** Onboarding 3 langkah · Verifikasi (KTM, email, KHS + sensor) · Status verifikasi · Kelola profil & tarif · Kelola jadwal · Permintaan pesanan · Kelas & validasi · Saldo & pencairan

## Design Principles
- **Jelas dulu, cantik kemudian:** hierarki visual harus membantu keputusan, bukan hanya estetika.
- **Transparansi status:** pengguna selalu tahu posisi dana, verifikasi, dan pesanan.
- **Microcopy ramah:** terutama untuk sensor, penolakan, dan komplain.
- **Aksesibilitas:** kontras warna memadai, ukuran sentuh minimal 44 px, teks terbaca.
- **Konsisten:** semua komponen berasal dari design system yang sama.

## Success Metrics (UI/UX)
- Tingkat penyelesaian onboarding tentor langkah 1–3. [Asumsi: dinilai lewat usability test]
- Waktu murid menemukan dan memilih tentor (task time).
- Tingkat pemahaman alur escrow (apakah peserta uji bisa menjelaskan posisi dananya).
- Kemampuan peserta uji menyelesaikan alur komplain tanpa bantuan.

## Out of Scope
- Pengembangan backend dan integrasi payment gateway sungguhan (cukup ditunjukkan di prototype).
- Fitur di luar les privat antar-mahasiswa (misalnya forum, jual beli materi).

## Related Files
- Product & Features: `@specs/app-spec.md`
- UI & Design System: `@DESIGN.md`
- User Research & Testing: `@specs/research.md`

---

*Item bertanda **[Asumsi]** adalah tambahan untuk melengkapi spesifikasi dan bukan bagian dari diskusi awal. Silakan sesuaikan.*
