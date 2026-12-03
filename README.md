# AmiGrow

> **Amigo** (teman) + **Grow** (berkembang)

## Overview
AmiGrow adalah marketplace les privat antar-mahasiswa dengan sistem bayar per sesi, yang menghubungkan mahasiswa yang kesulitan memahami mata kuliah dengan kakak tingkat atau teman sebaya berprestasi di seluruh Indonesia.

## Directories
```
AmiGrow/
├── README.md
├── features/
│   └── feature1.md ... feature8.md
└── persona/
    ├── persona1.md
    ├── persona2.md
    ├── persona3.md
    └── persona-flow.md
```

**Persona**

| File | Isi |
|---|---|
| [persona/persona1.md](persona/persona1.md) | Persona 1: Murid (Satu Kampus) |
| [persona/persona2.md](persona/persona2.md) | Persona 2: Tentor |
| [persona/persona3.md](persona/persona3.md) | Persona 3: Murid Lintas Kampus (Online) |
| [persona/persona-flow.md](persona/persona-flow.md) | Core user flows dan daftar layar per persona |

**Fitur**

| File | Fitur |
|---|---|
| [features/feature1.md](features/feature1.md) | Profil Akademik Tentor |
| [features/feature2.md](features/feature2.md) | Verifikasi Berlapis & Privasi Aman |
| [features/feature3.md](features/feature3.md) | Sistem Escrow (Rekening Bersama) |
| [features/feature4.md](features/feature4.md) | Pembelajaran Hybrid & Keamanan Offline |
| [features/feature5.md](features/feature5.md) | Chat Anti-Bypass |
| [features/feature6.md](features/feature6.md) | Onboarding Tentor Low-Friction |
| [features/feature7.md](features/feature7.md) | Trust Signals pada Kartu Profil |
| [features/feature8.md](features/feature8.md) | Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund) |

## Problem & Solution

| | Deskripsi |
|---|---|
| **Masalah** | Mahasiswa sulit memahami materi kuliah spesifik, sementara bimbel konvensional mahal dan tidak sesuai kurikulum kampus. Di sisi lain, banyak mahasiswa berprestasi (terutama anak kos) butuh penghasilan tambahan yang fleksibel. |
| **Solusi** | Menghubungkan pencari les (murid) dan tentor sesama mahasiswa di seluruh Indonesia, dengan tarif per sesi yang ditentukan sendiri oleh tentor. |
| **Bukti sisi murid** | [belum dicari] Data D1, D2, D3 (lihat [Sumber Data](#sumber-data)) |
| **Bukti sisi tentor** | [belum dicari] Data D4, D5, D6, D7, D8 (lihat [Sumber Data](#sumber-data)) |

Pain point terperinci per persona ada di folder [persona](persona/persona1.md).

## Target Pengguna
- **Cakupan:** seluruh mahasiswa di Indonesia, tidak terbatas pada satu universitas.
- **Jenjang:** D3, S1, dan S2.
- **Rumpun jurusan:** semua jurusan.
- **Sumber data pain point:** survei dan data publik (riset belum dilakukan).
- **Pencocokan berdasarkan jenjang:** [belum ditentukan]

**Aturan pencocokan dan mode kelas**

Murid dan tentor dicocokkan lewat mata kuliah dan jurusan. Tentor dari kampus lain tampil dengan lencana asal universitas.

| Kondisi | Mode kelas yang tersedia | Titik temu |
|---|---|---|
| Murid dan tentor satu kampus | Online atau tatap muka (murid bebas memilih) | Area publik kampus tersebut |
| Murid dan tentor beda kampus | Online saja | Tidak ada |

- Mata kuliah yang namanya berbeda antar kampus disetarakan lewat kategori mata kuliah buatan AmiGrow. Daftar kategori: [belum ditentukan]

**Persona**

Persona dibedakan berdasarkan peran dan kondisi akses (murid atau tentor, satu kampus atau beda kampus). Isi tiap persona dibatasi pada kriteria pembeda, pain point, kebutuhan, dan bukti data. Kekhawatiran (alasan ragu memakai AmiGrow) dicatat terpisah dari pain point.

| Persona | Kriteria pembeda | Pain point utama | Mode kelas |
|---|---|---|---|
| [Persona 1: Murid (Satu Kampus)](persona/persona1.md) | Tentor tersedia di kampus yang sama | Sulit memahami materi tertentu; bimbel dan les privat mahal serta tidak sesuai kurikulum kampus | Online atau tatap muka |
| [Persona 2: Tentor](persona/persona2.md) | Semester 3 ke atas, lulus mata kuliah dengan nilai B+/A | Uang saku terbatas; pekerjaan paruh waktu kaku dan bentrok dengan kuliah; mengajar informal tidak terstruktur | Online atau tatap muka |
| [Persona 3: Murid Lintas Kampus (Online)](persona/persona3.md) | Tentor berasal dari kampus lain | Kampusnya kurang punya akses ke tentor atau kakak tingkat yang pas | Online saja |

## Sumber Data

Daftar data yang perlu dicari untuk membuktikan pain point. Kolom sumber hanyalah kandidat dan belum diverifikasi ketersediaannya. Data yang tidak tersedia secara publik dilengkapi lewat survei kecil.

| ID | Data yang dicari | Membuktikan | Kemungkinan sumber | Prioritas | Ditaruh di |
|---|---|---|---|---|---|
| D1 | Distribusi nilai atau IPK mahasiswa; angka mahasiswa mengulang mata kuliah atau putus kuliah | Murid kesulitan memahami materi | PDDikti, jurnal, data kampus yang terbuka | Pendukung | [Persona 1](persona/persona1.md), pain point 1 |
| D2 | Harga les privat atau bimbel tingkat perguruan tinggi per jam; keberadaan layanan ini | Alternatif yang ada mahal dan tidak sesuai kurikulum | Pencarian marketplace dan media sosial (dikumpulkan manual) | Utama | [Persona 1](persona/persona1.md), pain point 2; Problem & Solution |
| D3 | Sebaran perguruan tinggi dan akreditasi per wilayah; rasio dosen terhadap mahasiswa | Kampus tertentu kurang punya akses ke tentor yang pas | PDDikti, BAN-PT | Utama | [Persona 3](persona/persona3.md), pain point 1; Problem & Solution |
| D4 | Jumlah mahasiswa aktif per jenjang (D3, S1, S2) | Ukuran pasar tentor dan murid | PDDikti, statistik pendidikan tinggi Kemendikbudristek | Utama | [Persona 2](persona/persona2.md), pain point 1; Problem & Solution |
| D5 | Persentase mahasiswa yang kuliah sambil bekerja dan yang hanya kuliah | Mahasiswa butuh penghasilan tambahan | BPS, jurnal, survei publik | Utama | [Persona 2](persona/persona2.md), pain point 1 dan 2 |
| D6 | Persentase mahasiswa yang tinggal jauh dari orang tua (anak kos atau merantau) | Mahasiswa bergantung pada uang kiriman | BPS, jurnal | Utama | [Persona 2](persona/persona2.md), pain point 1 |
| D7 | Rata-rata uang saku atau pengeluaran bulanan mahasiswa | Uang saku terbatas | Survei publik, jurnal | Utama | [Persona 2](persona/persona2.md), pain point 1 |
| D8 | Hasil survei kecil: bentrok jadwal pekerjaan paruh waktu; kesulitan mencari murid, tarif tidak jelas, dan pembayaran tidak aman saat mengajar informal | Pain point tentor 2 dan 3 | Survei sendiri (data publik kemungkinan terbatas) | Utama | [Persona 2](persona/persona2.md), pain point 2 dan 3 |
| D9 | Hasil survei kecil: kekhawatiran murid (bayar di muka, kredibilitas tentor, keamanan tatap muka) dan tentor (data pribadi, proses verifikasi) | Validasi tabel Kekhawatiran | Survei sendiri | Utama | Tabel Kekhawatiran di tiga persona |
| D10 | Akses internet dan kepemilikan HP di kalangan mahasiswa | Kelayakan platform mobile dan kelas online | BPS, APJII | Pendukung | Tech Stack (alasan platform mobile); [Persona 3](persona/persona3.md) |

## Design Goals (UI/UX)
1. **Low friction:** pendaftaran dan pencarian tentor terasa singkat dan ringan.
2. **Trust first:** murid bisa memutuskan cepat karena sinyal kepercayaan terlihat jelas.
3. **Safe by design:** keamanan pembayaran dan pertemuan offline terasa di setiap alur, bukan sekadar disclaimer.
4. **Edge cases ditangani:** alur penolakan, komplain, dan refund punya desain yang jelas.

## Tech Stack (Design Stack)
- **Design & Prototyping:** Figma (high-fidelity + prototype interaktif)
- **Research & Flow:** FigJam / Miro (user flow, user journey, information architecture)
- **Usability Testing:** [Asumsi] Maze atau uji manual ke 5 pengguna (mahasiswa)
- **Design System:** Figma Variables + Components (warna, tipografi, spacing, komponen reusable)
- **Platform target:** Mobile app (Android/iOS), ukuran frame 390 × 844
- **Alasan platform mobile:** mayoritas mahasiswa mengakses lewat HP, dan fitur membutuhkan HP (scan QR, notifikasi, kamera untuk KTM/KHS).

> Catatan: ini adalah spesifikasi desain, bukan kode. Jika dibutuhkan prototype yang bisa dijalankan, tambahkan stack front-end di bagian ini.

## Workflow & Deliverables

| Tahap | Output |
|---|---|
| 1. Research | Problem statement, user persona (3 persona), pain point dan kekhawatiran per persona (dari survei dan data publik, lihat [Sumber Data](#sumber-data)), user journey |
| 2. Define | Information architecture, user flow per persona ([persona-flow.md](persona/persona-flow.md)) |
| 3. Ideate | Low-fi wireframe tiap layar utama |
| 4. Design | High-fi UI + design system (`@DESIGN.md`) |
| 5. Prototype | Prototype interaktif Figma untuk alur utama |
| 6. Test | Usability test + catatan iterasi |
| 7. Dokumentasi | Case study + screenshot prototype + link Figma |

## Hard Constraints
- MUST menahan dana pembayaran (escrow) sampai kelas dikonfirmasi selesai.
- MUST memverifikasi tentor sebelum profilnya tampil sebagai "Terverifikasi".
- MUST memungkinkan tentor menyensor/crop data pribadi (misalnya IPK keseluruhan) pada KHS yang diunggah.
- MUST membuka akses WhatsApp hanya setelah pembayaran lunas.
- MUST menawarkan kelas tatap muka hanya jika murid dan tentor berasal dari kampus yang sama.
- MUST hanya mengizinkan mahasiswa semester 3 ke atas yang lulus mata kuliah terkait dengan nilai B+/A menjadi tentor untuk mata kuliah tersebut.
- MUST menampilkan harga final sesi (tarif per jam sesuai durasi) sebelum murid membayar.
- MUST NOT mengizinkan pertukaran nomor HP/medsos sebelum pembayaran (otomatis disensor di chat).
- MUST NOT memaksa tentor menyelesaikan seluruh verifikasi di langkah awal onboarding (harus bisa dilewati dulu).
- MUST NOT menampilkan data pribadi sensitif tentor ke publik (KTM, IPK keseluruhan, nomor HP).
- MUST NOT menawarkan kelas tatap muka antara murid dan tentor dari kampus berbeda.

## Design Principles
- **Jelas dulu, cantik kemudian:** hierarki visual harus membantu keputusan, bukan hanya estetika.
- **Transparansi status:** pengguna selalu tahu posisi dana, verifikasi, dan pesanan.
- **Microcopy ramah:** terutama untuk sensor, penolakan, dan komplain.
- **Aksesibilitas:** kontras warna memadai, ukuran sentuh minimal 44 px, teks terbaca.
- **Konsisten:** semua komponen berasal dari design system yang sama.

## Success Metrics (UI/UX)
- Tingkat penyelesaian onboarding tentor langkah 1-3. [Asumsi: dinilai lewat usability test]
- Waktu murid menemukan dan memilih tentor (task time).
- Tingkat pemahaman alur escrow (apakah peserta uji bisa menjelaskan posisi dananya).
- Kemampuan peserta uji menyelesaikan alur komplain tanpa bantuan.

## Out of Scope
- Pengembangan backend dan integrasi payment gateway sungguhan (cukup ditunjukkan di prototype).
- Fitur di luar les privat antar-mahasiswa (misalnya forum, jual beli materi).

---

*Item bertanda **[Asumsi]** adalah tambahan untuk melengkapi spesifikasi dan bukan bagian dari diskusi awal. Item bertanda `[belum ditentukan]` sengaja dikosongkan sampai diputuskan. Item bertanda `[belum dicari]` menunggu data dari bagian Sumber Data.*