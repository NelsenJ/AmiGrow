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
├── persona/
│   ├── persona1.md
│   ├── persona2.md
│   ├── persona3.md
│   └── persona-flow.md
└── data/
    └── data1.md ... data10.md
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

**Data**

| File | Isi |
|---|---|
| [data/data1.md](data/data1.md) | D1: Kesulitan akademik mahasiswa |
| [data/data2.md](data/data2.md) | D2: Tarif les privat dan bimbel tingkat perguruan tinggi |
| [data/data3.md](data/data3.md) | D3: Sebaran perguruan tinggi dan mahasiswa per provinsi |
| [data/data4.md](data/data4.md) | D4: Jumlah mahasiswa dan perguruan tinggi |
| [data/data5.md](data/data5.md) | D5: Mahasiswa yang kuliah sambil bekerja |
| [data/data6.md](data/data6.md) | D6: Mahasiswa perantau, indekos, dan ketergantungan pada orang tua |
| [data/data7.md](data/data7.md) | D7: Pengeluaran bulanan mahasiswa |
| [data/data8.md](data/data8.md) | D8: Kerja paruh waktu dan mengajar les privat informal |
| [data/data9.md](data/data9.md) | D9: Bayar di muka, privasi, dan verifikasi |
| [data/data10.md](data/data10.md) | D10: Kepemilikan smartphone dan akses internet |

## Problem & Solution

| | Deskripsi |
|---|---|
| **Masalah** | Mahasiswa sulit memahami materi kuliah spesifik, sementara bimbel konvensional mahal dan tidak sesuai kurikulum kampus. Di sisi lain, banyak mahasiswa berprestasi (terutama anak kos) butuh penghasilan tambahan yang fleksibel. |
| **Solusi** | Menghubungkan pencari les (murid) dan tentor sesama mahasiswa di seluruh Indonesia, dengan tarif per sesi yang ditentukan sendiri oleh tentor. |
| **Bukti sisi murid** | Contoh tarif les privat kuliah di platform berada pada kisaran Rp102.000 sampai Rp239.000 per jam ([D2](data/data2.md), 2026). Sebaran perguruan tinggi tidak merata: Jawa Barat memiliki 367 PT, sedangkan Kalimantan Utara dan Papua Selatan masing-masing 9 dan 8 PT ([D3](data/data3.md), BPS/PDDikti 2024). Bukti kesulitan akademik hanya berupa studi lokal; data nasional tidak ditemukan ([D1](data/data1.md)). |
| **Bukti sisi tentor** | Indonesia memiliki 8.467.714 mahasiswa terdaftar pada 2.937 perguruan tinggi ([D4](data/data4.md), BPS/PDDikti 2024). Survei lokal DIY mencatat rata-rata pengeluaran mahasiswa Rp2.966.514 per bulan ([D7](data/data7.md), 2024) dan 52,49% mahasiswa tinggal di kos ([D6](data/data6.md), 2023). Data nasional untuk mahasiswa yang bekerja, merantau, dan uang saku tidak ditemukan ([D5](data/data5.md), [D6](data/data6.md), [D7](data/data7.md)). |

Pain point terperinci per persona ada di folder [persona](persona/persona1.md).

## Target Pengguna
- **Cakupan:** seluruh mahasiswa di Indonesia, tidak terbatas pada satu universitas.
- **Jenjang:** D3, S1, dan S2.
- **Rumpun jurusan:** semua jurusan.
- **Sumber data pain point:** data publik (riset awal sudah dilakukan, lihat [Sumber Data](#sumber-data)). Survei sendiri belum dilakukan.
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

Hasil riset data publik (dikumpulkan lewat Perplexity). Rincian angka, sumber, data yang tidak dipakai, dan daftar verifikasi ada di folder [data](data/data1.md). Label cakupan: **Nasional** (berlaku untuk seluruh Indonesia), **Pendekatan** (angka dikutip sekunder atau mengukur hal yang berdekatan), **Lokal** (satu kampus, kota, atau wilayah), **Contoh pasar** (tarif platform, bukan rata-rata), dan **Tidak ditemukan**. Semua angka masih perlu dicek ke sumber aslinya sebelum masuk proposal.

| Data | Hasil utama | Cakupan | Dipakai di |
|---|---|---|---|
| [D1](data/data1.md) | Studi lokal kesulitan memahami materi; satu angka putus studi bidang kesehatan 2019. Nasional tidak ditemukan. | Pendekatan, Lokal | [Persona 1](persona/persona1.md), pain point 1 |
| [D2](data/data2.md) | Tarif les privat kuliah Rp102.000 sampai Rp239.000 per jam (2026). | Contoh pasar | [Persona 1](persona/persona1.md), pain point 2 |
| [D3](data/data3.md) | Sebaran PT dan mahasiswa per provinsi (2024). | Nasional | [Persona 3](persona/persona3.md), pain point 1 |
| [D4](data/data4.md) | 8.467.714 mahasiswa pada 2.937 PT (2024). Rincian jenjang belum ada. | Nasional (total) | [Persona 2](persona/persona2.md), pain point 1 |
| [D5](data/data5.md) | Lebih dari 25% mahasiswa Yogyakarta kuliah sambil bekerja (2024). Nasional tidak ditemukan. | Lokal | [Persona 2](persona/persona2.md), pain point 1 dan 2 |
| [D6](data/data6.md) | 52,49% mahasiswa DIY tinggal di kos (2023). Nasional tidak ditemukan. | Lokal | [Persona 2](persona/persona2.md), pain point 1 |
| [D7](data/data7.md) | Pengeluaran mahasiswa DIY Rp2.966.514 per bulan (2024). Nasional tidak ditemukan. | Lokal | [Persona 2](persona/persona2.md), pain point 1 |
| [D8](data/data8.md) | Studi lokal kualitatif tentang bentrok jadwal, tarif beragam, pembayaran manual; contoh honor tutor platform. | Lokal, Contoh pasar | [Persona 2](persona/persona2.md), pain point 2 dan 3 |
| [D9](data/data9.md) | 608.167 laporan penipuan transaksi keuangan ke IASC (2024 sampai 2026); proxy privasi APJII. | Nasional (proxy) | Tabel Kekhawatiran di tiga persona |
| [D10](data/data10.md) | 97,67% usia 19 sampai 24 tahun mengakses internet (2024); 83,39% pengguna internet lewat smartphone (2025). | Nasional (pendekatan) | Tech Stack; [Persona 3](persona/persona3.md) |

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
- **Alasan platform mobile:** mayoritas mahasiswa mengakses lewat HP, dan fitur membutuhkan HP (scan QR, notifikasi, kamera untuk KTM/KHS). Pendukung: 97,67% penduduk usia 19 sampai 24 tahun mengakses internet (BPS, 2024) dan 83,39% pengguna internet mengakses lewat smartphone (APJII, 2025). Angka ini data pendekatan, bukan kepemilikan smartphone mahasiswa ([D10](data/data10.md)).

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

*Item bertanda **[Asumsi]** adalah tambahan untuk melengkapi spesifikasi dan bukan bagian dari diskusi awal. Item bertanda `[belum ditentukan]` sengaja dikosongkan sampai diputuskan. Label bukti (Nasional, Pendekatan, Lokal, Contoh pasar, Tidak ditemukan) dijelaskan di bagian Sumber Data.*
