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
- **Pencocokan berdasarkan jenjang:** tidak dipakai; jenjang tentor (D3, S1, S2) hanya tampil di profil.

**Aturan pencocokan dan mode kelas**

Murid dan tentor dicocokkan lewat mata kuliah dan jurusan. Tentor dari kampus lain tampil dengan lencana asal universitas. Mode kelas menjadi filter pencarian:

| Filter mode kelas | Tentor yang muncul | Titik temu |
|---|---|---|
| Online | Semua tentor, dari kampus mana pun | Tidak ada (kelas lewat Google Meet) |
| Offline | Hanya tentor di universitas yang sama atau kota yang sama dengan murid | Area publik kampus; untuk beda kampus satu kota, murid memilih kampus tentor atau kampus murid saat memesan, masih bisa didiskusikan di chat |

Murid yang satu universitas atau satu kota dengan tentor tetap bebas memilih online.

## Persona
Persona dibagi dua berdasarkan peran: murid dan tentor. Perbedaan online atau tatap muka ditangani lewat filter mode kelas, bukan lewat persona terpisah. Isi tiap persona dibatasi pada kriteria pembeda, pain point, kebutuhan, dan bukti data. Kekhawatiran (alasan ragu memakai AmiGrow) dicatat terpisah dari pain point.

| Persona | Kriteria pembeda | Pain point utama | Mode kelas |
|---|---|---|---|
| [Persona 1: Murid](persona/persona1.md) | Mahasiswa D3, S1, atau S2 yang butuh bantuan belajar mata kuliah tertentu | Sulit memahami materi tertentu; bimbel dan les privat mahal serta tidak sesuai kurikulum kampus; tentor sekampus untuk mata kuliah tertentu sulit ditemukan | Online; offline bila tentor satu universitas atau kota |
| [Persona 2: Tentor](persona/persona2.md) | Semester 3 ke atas, lulus mata kuliah dengan nilai B+/A | Uang saku terbatas; pekerjaan paruh waktu kaku dan bentrok dengan kuliah; mengajar informal tidak terstruktur | Online; offline bila satu universitas atau kota dengan murid |

## Mata Kuliah dan Tag
Mata kuliah yang namanya berbeda antar kampus disetarakan lewat kategori mata kuliah buatan AmiGrow. Daftar kategori: [belum ditentukan]

Di dalam kategori, tentor menambahkan tag atau kata kunci seperti keahlian di LinkedIn untuk menjelaskan materi yang dikuasai. Contoh: pada kategori Pemrograman, tentor menambahkan tag Java atau Python. Murid memakai tag untuk menyaring hasil pencarian. Tag bebas atau dari daftar saran: [belum ditentukan]

## Data Pendukung
Ringkasan data publik yang dipakai. Rincian dan sumber ada di [data/data.md](data/data.md).

| No | Topik | Temuan utama | Sumber | Link | Cakupan |
|---|---|---|---|---|---|
| D1 | [Kesulitan akademik](data/data.md#kesulitan-akademik) | Kesulitan memahami mata kuliah tertentu muncul di tiga studi kualitatif lokal (FK Universitas Pattimura, STKIP PGRI Pasuruan, FKIP UNTAN): konsep dasar belum kuat, jadwal padat, transisi sekolah ke kampus, dan takut bertanya kepada dosen | Jurnal JPKI (UGM), CORE | [Jurnal JPKI](https://journal.ugm.ac.id/jpki/article/download/80162/36823), [Pasuruan](https://core.ac.uk/download/480551395.pdf), [UNTAN](https://core.ac.uk/download/289709226.pdf) | Lokal, kualitatif |
| D2 | [Tarif les](data/data.md#tarif-les) | Les privat kuliah Rp102.000 sampai Rp239.000 per jam (2026) | EduPoint, Ruangguru | [EduPoint](https://edupoint.id/id/program/akademik/kuliah) | Contoh pasar |
| D3 | [Jumlah mahasiswa](data/data.md#jumlah-mahasiswa) | 10.754.154 mahasiswa terdaftar (2025); 9.477.649 (88,13%) di jenjang D3, S1, dan S2; mahasiswa baru 2025: 1.897.168 di D3, S1, dan S2 | Kemdiktisaintek | [Dataset Kemdiktisaintek](https://data.kemdiktisaintek.go.id/dataset/data-jumlah-mahasiswa-terdaftar-berdasarkan-jenis-kelamin-dan-jenjang-tahun-2025) | Nasional |
| D4 | [Mahasiswa kuliah sambil bekerja](data/data.md#mahasiswa-kuliah-sambil-bekerja) | Lebih dari 25% mahasiswa Yogyakarta kuliah sambil bekerja, dan 9,30% dari mereka mengajar kursus (2024). Secara nasional, 30,55% peserta didik jenjang perguruan tinggi bekerja (BPS, 2025) | Survei Biaya Hidup Mahasiswa 2024, dikutip detik.com, BPS | [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7488439/mahasiswa-jogja-banyak-yang-kuliah-sambil-kerja-43-persen-jadi-wirausahawan), [BPS](https://www.bps.go.id/id/publication/2025/11/21/d048070f37740b0e04d99350/statistik-pendidikan-2025.html) | Lokal, Nasional |
| D5 | [Pengeluaran mahasiswa](data/data.md#pengeluaran-mahasiswa) | Rata-rata Rp2.966.514 per bulan, sekitar 1,40 kali UMP DIY 2024 (Rp2.125.898); kos 22%, makan dan minum 26%; sumber utama kiriman orang tua (DIY, 2024) | Survei Biaya Hidup Mahasiswa 2024, dikutip Harian Jogja dan detik.com | [Harian Jogja](https://jogjapolitan.harianjogja.com/read/2024/08/09/510/1184215/biaya-hidup-mahasiswa-di-diy-rp296-juta-pemda-masih-wajar), [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7490208/survei-terbaru-mahasiswa-jogja-doyan-nongkrong-di-kafe-segini-per-bulannya) | Lokal |
| D6 | [Mahasiswa pekerja dan les privat](data/data.md#mahasiswa-pekerja-dan-les-privat) | Mahasiswa pekerja mengalami bentrok jadwal, waktu belajar terbatas, dan kelelahan (10 mahasiswa, Medan, 2026); honor tutor Bandung Rp100.000 sampai Rp425.000 per jam | Jurnal Educator (P4I), EduPoint | [Jurnal Educator](https://www.jurnalp4i.com/index.php/educator/article/view/16121) | Lokal, Contoh pasar |
| D7 | [Akses internet](data/data.md#akses-internet) | 77,63% penduduk telah mengakses internet (2025); 84,31% pengguna internet lewat smartphone (2026) | BPS, APJII | [BPS](https://www.bps.go.id/id/publication/2026/08/31/49c6f2edbe4fdc176175d833/statistik-telekomunikasi-indonesia-2025.html), [APJII](https://survei.apjii.or.id/uploads/1790827973204-Survei-Penetrasi-Internet-dan-Perilaku-Penggunaan-Internet-2026.pdf) | Nasional, Pendekatan |
| D8 | [Platform sejenis](data/data.md#platform-sejenis) | EduPoint (15.000 pendidik di 282 kota), Ruangguru Privat (online atau tatap muka, bayar paket dulu), Edufio (11.000 tutor di Yogyakarta); UNITE (proyek mahasiswa) dan BM AI Tutor berskala satu kampus | Antara, Ruangguru, Harian Jogja, UMN, JPNN | [EduPoint](https://www.antaranews.com/berita/5630025/edupoint-perluas-akses-les-privat-berkualitas-lewat-jaringan-15000-pendidik-di-282-kota), [Ruangguru](https://www.ruangguru.com/privat-lite), [Edufio](https://www.harianjogja.com/r-1270815/edufio-kelola-11000-tutor-jaringan-les-privat-terbesar-di-yogyakarta) | Contoh pasar |

Label cakupan: **Nasional**, **Pendekatan** (sekunder atau mengukur hal berdekatan), **Lokal** (satu kampus, kota, atau wilayah), **Contoh pasar** (tarif platform, bukan rata-rata).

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
- **Alasan platform mobile:** mayoritas mahasiswa mengakses lewat HP, dan fitur membutuhkan HP (scan QR, notifikasi, kamera untuk KTM/KHS). Data pendukung: [Akses internet](data/data.md#akses-internet) (data pendekatan, bukan kepemilikan smartphone mahasiswa).

## Hard Constraints
- MUST menahan dana pembayaran (escrow) sampai murid mengonfirmasi kelas selesai, atau 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST meminta persetujuan tentor atas permintaan sesi sebelum murid membayar.
- MUST memverifikasi tentor sebelum profilnya tampil sebagai "Terverifikasi".
- MUST memungkinkan tentor menyensor/crop data pribadi (misalnya IPK keseluruhan) pada KHS yang diunggah.
- MUST membuka akses WhatsApp hanya setelah pembayaran lunas.
- MUST menawarkan kelas tatap muka hanya jika murid dan tentor berada di kota yang sama.
- MUST hanya mengizinkan mahasiswa semester 3 ke atas yang lulus mata kuliah terkait dengan nilai B+/A menjadi tentor untuk mata kuliah tersebut.
- MUST menampilkan harga final sesi (tarif per jam sesuai durasi) sebelum murid membayar.
- MUST NOT mengizinkan pertukaran nomor HP/medsos sebelum pembayaran (otomatis disensor di chat).
- MUST NOT memaksa tentor menyelesaikan seluruh verifikasi di langkah awal onboarding (harus bisa dilewati dulu).
- MUST NOT menampilkan data pribadi sensitif tentor ke publik (KTM, IPK keseluruhan, nomor HP).
- MUST NOT menawarkan kelas tatap muka antara murid dan tentor yang berada di kota berbeda.

## Directories
```
AmiGrow/
├── README.md
├── features/
│   └── feature1.md ... feature8.md
├── persona/
│   ├── persona1.md
│   ├── persona2.md
│   └── persona-flow.md
└── data/
    ├── data.md (data yang dipakai, per topik D1 sampai D8)
    └── survei.md (pertanyaan survei sendiri)
```

**Persona**

| File | Persona |
|---|---|
| [persona/persona1.md](persona/persona1.md) | Persona 1: Murid |
| [persona/persona2.md](persona/persona2.md) | Persona 2: Tentor |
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