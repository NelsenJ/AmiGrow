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
Ringkasan data publik yang dipakai (hasil riset lewat Perplexity), sudah diseleksi. Rincian, rumusan yang boleh ditulis, dan keterbatasan tiap data ada di [data/arsip.md](data/arsip.md), yang juga memuat data yang tidak dipakai. Data yang masih harus dicari ada di [needed-data](data/needed-data.md).

| Data | Angka | Sumber | Link |
|---|---|---|---|
| [Kesulitan memahami materi pada mahasiswa ber-IPK rendah](data/arsip.md#kesulitan-akademik) | Temuan kualitatif, 23 informan (2022, Lokal: FK Universitas Pattimura) | Jurnal JPKI (UGM) | [journal.ugm.ac.id](https://journal.ugm.ac.id/jpki/article/download/80162/36823) |
| [Mahasiswa ber-IPK di bawah 2,50](data/arsip.md#kesulitan-akademik) | 9,6% tahun pertama; 7,6% tahun kedua (2022, Lokal: FK Universitas Pattimura) | Jurnal JPKI (UGM) | [journal.ugm.ac.id](https://journal.ugm.ac.id/jpki/article/download/80162/36823) |
| [Tarif les privat kuliah, nasional](data/arsip.md#tarif-les) | Rp126.000 per 60 menit; Rp159.000 per 90 menit; Rp102.000 per jam (paket bulanan 120 menit) (2026, Contoh pasar) | EduPoint | [edupoint.id](https://edupoint.id/id/program/akademik/kuliah) |
| [Tarif les privat kuliah, Jakarta](data/arsip.md#tarif-les) | Rp239.000 per jam, 60 menit (2026, Contoh pasar) | EduPoint | [edupoint.id](https://edupoint.id/id/les-privat/jakarta/kuliah) |
| [Tarif les privat matematika universitas](data/arsip.md#tarif-les) | Mulai Rp175.000 per 90 menit, sekitar Rp116.667 per jam (2026, Contoh pasar) | Ruangguru | [ruangguru.com](https://www.ruangguru.com/privat/matematika) |
| [Provinsi dengan perguruan tinggi terbanyak](data/arsip.md#sebaran-perguruan-tinggi) | Jawa Barat 367 PT (856.961 mahasiswa); Jawa Timur 344 (947.251); DKI Jakarta 250 (768.603); Jawa Tengah 241 (678.569) (2024, Nasional) | BPS (bersumber PDDikti) | [bps.go.id](https://www.bps.go.id/id/statistics-table/3/Y21kVGRHNXZVMEl3S3pCRlIyMHJRbnB1WkVZemR6MDkjMw==/-i-number-of-universities-sup-1--sup---lecturers--and-students--public-and-private--under-the-ministry-of-research--technology--and-high-education-ministry-of-education-and-culture-by-province--i---2024.html?year=2024) |
| [Provinsi dengan perguruan tinggi paling sedikit](data/arsip.md#sebaran-perguruan-tinggi) | Papua Tengah 11 PT (5.643 mahasiswa); Kalimantan Utara 9 (14.859); Papua Pegunungan 9 (7.193); Papua Selatan 8 (16.391) (2024, Nasional) | BPS (bersumber PDDikti) | [bps.go.id](https://www.bps.go.id/id/statistics-table/3/Y21kVGRHNXZVMEl3S3pCRlIyMHJRbnB1WkVZemR6MDkjMw==/-i-number-of-universities-sup-1--sup---lecturers--and-students--public-and-private--under-the-ministry-of-research--technology--and-high-education-ministry-of-education-and-culture-by-province--i---2024.html?year=2024) |
| [Jumlah mahasiswa dan perguruan tinggi](data/arsip.md#jumlah-mahasiswa) | 8.467.714 mahasiswa terdaftar (semua jenjang) pada 2.937 PT (2024, Nasional) | BPS (bersumber PDDikti) | [bps.go.id](https://www.bps.go.id/id/statistics-table/3/Y21kVGRHNXZVMEl3S3pCRlIyMHJRbnB1WkVZemR6MDkjMw==/-i-number-of-universities-sup-1--sup---lecturers--and-students--public-and-private--under-the-ministry-of-research--technology--and-high-education-ministry-of-education-and-culture-by-province--i---2024.html?year=2024) |
| [Mahasiswa yang kuliah sambil bekerja](data/arsip.md#mahasiswa-kuliah-sambil-bekerja) | Lebih dari 25% mahasiswa Yogyakarta (2024, Lokal) | Survei Biaya Hidup Mahasiswa 2024 (UPN Veteran Yogyakarta dan Bank Indonesia), dikutip Jurnal IKON | [journals.upi-yai.ac.id](https://journals.upi-yai.ac.id/index.php/IKON/article/download/6971/5539/) |
| [Tempat tinggal mahasiswa](data/arsip.md#perantau-dan-kos) | 52,49% tinggal di kos; 30,45% tinggal bersama keluarga (2023, Lokal: DIY, 384 responden) | Survei Project Multatuli dan APATIS | [projectmultatuli.org](https://projectmultatuli.org/mahasiswa-yogyakarta-dicekik-biaya-kuliah-terkuras-mental-dan-fisik-karena-ukt-mahal-tak-tepat-sasaran/) |
| [Rata-rata pengeluaran bulanan mahasiswa](data/arsip.md#pengeluaran-mahasiswa) | Rp2.966.514 per bulan, 2.000 mahasiswa (2024, Lokal: DIY) | Survei Biaya Hidup Mahasiswa 2024 (UPN Veteran Yogyakarta dan BI DIY), dimuat detik.com | [detik.com](https://www.detik.com/edu/edutainment/d-7739682/dilema-yogya-umr-rendah-biaya-hidup-mahasiswa-tinggi-dan-bahagia) |
| [Porsi pengeluaran untuk kos dan makan](data/arsip.md#pengeluaran-mahasiswa) | Kos 22%; makan dan minum 26% (2024, Lokal: DIY) | Survei yang sama, dimuat detik.com | [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7486796/biaya-gaya-hidup-mahasiswa-2024-di-jogja-meningkat-terbanyak-untuk-skincare) |
| [Bentrok jadwal dan kelelahan pada mahasiswa pekerja](data/arsip.md#mahasiswa-pekerja-dan-les-privat) | Temuan kualitatif, 10 mahasiswa (2026, Lokal: Kota Medan) | Jurnal Educator (P4I) | [jurnalp4i.com](https://www.jurnalp4i.com/index.php/educator/article/view/16121) |
| [Pembayaran les tunai atau transfer WhatsApp](data/arsip.md#mahasiswa-pekerja-dan-les-privat) | Rentan salah hitung dan salah catat; temuan kualitatif (tahun tidak disebut, Pendekatan) | Jurnal Methodika | [ejurnal.methodist.ac.id](https://ejurnal.methodist.ac.id/index.php/methodika/article/download/3680/2225) |
| [Tarif les privat beragam](data/arsip.md#mahasiswa-pekerja-dan-les-privat) | Kualitas layanan bervariasi; temuan kualitatif (tahun tidak disebut, Pendekatan) | Jurnal Teknika (Polsri) | [jurnal.polsri.ac.id](https://jurnal.polsri.ac.id/index.php/teknika/article/download/7936/2937) |
| [Honor tutor les privat, Bandung](data/arsip.md#mahasiswa-pekerja-dan-les-privat) | Rp100.000 sampai Rp425.000 per jam (2026, Contoh pasar) | EduPoint | [edupoint.id](https://edupoint.id/id/tutor/bandung) |
| [Honor tutor les privat, Aceh Jaya](data/arsip.md#mahasiswa-pekerja-dan-les-privat) | Rp35.000 sampai Rp130.000 per pertemuan; beberapa kategori Rp35.000 sampai Rp120.000 per jam (2026, Contoh pasar) | EduPoint | [edupoint.id](https://edupoint.id/id/tutor/aceh-jaya) |
| [Akses internet penduduk usia 19 sampai 24 tahun](data/arsip.md#akses-internet) | 97,67%; seluruh penduduk 72,78% sebagai pembanding (2024, Nasional, pendekatan) | BPS, Statistik Telekomunikasi Indonesia 2024 | [bps.go.id](https://www.bps.go.id/id/publication/2025/08/29/beaa2be400eda6ce6c636ef8/statistik-telekomunikasi-indonesia-2024.html) |
| [Pengguna internet yang mengakses lewat smartphone](data/arsip.md#akses-internet) | 83,39%, 8.700 responden di 38 provinsi (2025, Nasional) | APJII | [survei.apjii.or.id](https://survei.apjii.or.id/) |
| [Penetrasi internet provinsi tertinggi](data/arsip.md#akses-internet) | DKI Jakarta 91,35%; DI Yogyakarta 91,18%; Bali 90,59% (2025, Nasional) | APJII, via Databoks | [databoks.katadata.co.id](https://databoks.katadata.co.id/teknologi-telekomunikasi/statistik/68a5b6a1d8cbe/tingkat-penetrasi-internet-di-38-provinsi-indonesia-pada-2025) |
| [Penetrasi internet provinsi terendah](data/arsip.md#akses-internet) | Sulawesi Barat 53,03%; Papua Pegunungan 57,50%; Sulawesi Tengah 63,57%; Kalimantan Selatan 64,67% (2025, Nasional) | APJII, via Databoks | [databoks.katadata.co.id](https://databoks.katadata.co.id/en/technology-telecommunications/statistics/68a5b6a1d8cbe/internet-penetration-rate-in-38-indonesian-provinces-in-2025) |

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
    ├── arsip.md (data yang dipakai, catatannya, dan yang tidak dipakai)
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
