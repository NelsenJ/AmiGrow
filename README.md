# AmiGrow

> **Amigo** (teman) + **Grow** (berkembang)

## Overview
AmiGrow adalah marketplace les privat antar-mahasiswa dengan sistem bayar per sesi, yang menghubungkan mahasiswa yang kesulitan memahami mata kuliah dengan kakak tingkat atau teman sebaya berprestasi di seluruh Indonesia.

## Problem & Solution
| | Deskripsi |
|---|---|
| **Masalah** | Mahasiswa sulit memahami materi kuliah spesifik, sementara bimbel konvensional mahal dan tidak sesuai kurikulum kampus. Di sisi lain, banyak mahasiswa berprestasi (terutama anak kos) butuh penghasilan tambahan yang fleksibel. |
| **Solusi** | Menghubungkan pencari les (murid) dan tentor sesama mahasiswa di seluruh Indonesia, dengan tarif per sesi yang ditentukan sendiri oleh tentor. |

Bukti data pendukung ada di bagian [Data Pendukung](#data-pendukung). Pain point terperinci per persona ada di folder [persona](persona/persona1.md).

## Target Pengguna
- **Cakupan:** seluruh mahasiswa di Indonesia, tidak terbatas pada satu universitas.
- **Jenjang:** D3, S1, dan S2.
- **Rumpun jurusan:** semua jurusan.
- **Sumber data pain point:** data publik (riset awal sudah dilakukan, lihat [Data Pendukung](#data-pendukung)). Survei sendiri belum dilakukan.
- **Pencocokan berdasarkan jenjang:** [belum ditentukan]

**Aturan pencocokan dan mode kelas**

Murid dan tentor dicocokkan lewat mata kuliah dan jurusan. Tentor dari kampus lain tampil dengan lencana asal universitas.

| Kondisi | Mode kelas yang tersedia | Titik temu |
|---|---|---|
| Murid dan tentor satu kampus | Online atau tatap muka (murid bebas memilih) | Area publik kampus tersebut |
| Murid dan tentor beda kampus | Online saja | Tidak ada |

## Persona
Persona dibedakan berdasarkan peran dan kondisi akses (murid atau tentor, satu kampus atau beda kampus). Isi tiap persona dibatasi pada kriteria pembeda, pain point, kebutuhan, dan bukti data. Kekhawatiran (alasan ragu memakai AmiGrow) dicatat terpisah dari pain point.

| Persona | Kriteria pembeda | Pain point utama | Mode kelas |
|---|---|---|---|
| [Persona 1: Murid (Satu Kampus)](persona/persona1.md) | Tentor tersedia di kampus yang sama | Sulit memahami materi tertentu; bimbel dan les privat mahal serta tidak sesuai kurikulum kampus | Online atau tatap muka |
| [Persona 2: Tentor](persona/persona2.md) | Semester 3 ke atas, lulus mata kuliah dengan nilai B+/A | Uang saku terbatas; pekerjaan paruh waktu kaku dan bentrok dengan kuliah; mengajar informal tidak terstruktur | Online atau tatap muka |
| [Persona 3: Murid Lintas Kampus (Online)](persona/persona3.md) | Tentor berasal dari kampus lain | Kampusnya kurang punya akses ke tentor atau kakak tingkat yang pas | Online saja |

## Mata Kuliah
Mata kuliah yang namanya berbeda antar kampus disetarakan lewat kategori mata kuliah buatan AmiGrow. Daftar kategori: [belum ditentukan]

## Data Pendukung
Ringkasan data publik yang dipakai (hasil riset lewat Perplexity). Tabel lengkap, sumber, rumusan yang boleh ditulis, keterbatasan, dan data yang tidak dipakai ada di [data/arsip.md](data/arsip.md). Data yang masih harus dicari ada di [needed-data](data/needed-data.md).

| No | Topik | Temuan utama | Cakupan |
|---|---|---|---|
| D1 | [Kesulitan akademik](data/arsip.md#kesulitan-akademik) | Mahasiswa ber-IPK rendah kesulitan memahami materi; 9,6% tahun pertama dan 7,6% tahun kedua ber-IPK di bawah 2,50 (2022) | Lokal |
| D2 | [Tarif les](data/arsip.md#tarif-les) | Les privat kuliah Rp102.000 sampai Rp239.000 per jam (2026) | Contoh pasar |
| D3 | [Sebaran perguruan tinggi](data/arsip.md#sebaran-perguruan-tinggi) | Tidak merata antar provinsi: Jawa Barat 367 PT, Papua Selatan 8 PT (2024) | Nasional |
| D4 | [Jumlah mahasiswa](data/arsip.md#jumlah-mahasiswa) | 8.467.714 mahasiswa terdaftar (semua jenjang) di 2.937 PT (2024) | Nasional |
| D5 | [Mahasiswa kuliah sambil bekerja](data/arsip.md#mahasiswa-kuliah-sambil-bekerja) | Lebih dari 25% mahasiswa Yogyakarta kuliah sambil bekerja (2024) | Lokal |
| D6 | [Perantau dan kos](data/arsip.md#perantau-dan-kos) | 52,49% mahasiswa DIY tinggal di kos (2023) | Lokal |
| D7 | [Pengeluaran mahasiswa](data/arsip.md#pengeluaran-mahasiswa) | Rata-rata Rp2.966.514 per bulan; kos 22%, makan dan minum 26% (DIY, 2024) | Lokal |
| D8 | [Mahasiswa pekerja dan les privat](data/arsip.md#mahasiswa-pekerja-dan-les-privat) | Mahasiswa pekerja mengalami bentrok jadwal dan kelelahan; pembayaran les manual rawan salah catat; honor tutor Bandung Rp100.000 sampai Rp425.000 per jam | Lokal, Pendekatan, Contoh pasar |
| D9 | [Akses internet](data/arsip.md#akses-internet) | 97,67% penduduk usia 19 sampai 24 tahun mengakses internet (2024); 83,39% pengguna internet lewat smartphone (2025) | Nasional, Pendekatan |
| D10 | [Keamanan dan kekhawatiran](data/arsip.md#keamanan-dan-kekhawatiran) | Belum ada data yang dipakai; kekhawatiran masih hipotesis | Tidak ada |

Label cakupan: **Nasional** (berlaku untuk seluruh Indonesia), **Pendekatan** (angka dikutip sekunder atau mengukur hal yang berdekatan), **Lokal** (satu kampus, kota, atau wilayah), **Contoh pasar** (tarif platform, bukan rata-rata). Semua angka masih perlu dicek ke sumber aslinya sebelum masuk proposal.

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
- **Alasan platform mobile:** mayoritas mahasiswa mengakses lewat HP, dan fitur membutuhkan HP (scan QR, notifikasi, kamera untuk KTM/KHS). Data pendukung: [Akses internet](data/arsip.md#akses-internet) (data pendekatan, bukan kepemilikan smartphone mahasiswa).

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
    ├── arsip.md (data lengkap per topik D1 sampai D10: tabel dan catatan)
    └── needed-data.md (data yang masih dicari)
```

**Persona**

| File | Persona |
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

---

*Item bertanda **[Asumsi]** adalah tambahan untuk melengkapi spesifikasi dan bukan bagian dari diskusi awal. Item bertanda `[belum ditentukan]` sengaja dikosongkan sampai diputuskan. Label cakupan data dijelaskan di bagian [Data Pendukung](#data-pendukung).*