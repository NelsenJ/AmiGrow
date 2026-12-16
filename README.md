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

Murid menemukan tentor lewat nama kelas dan tag; jurusan tentor dapat dipakai sebagai filter tambahan, tetapi tidak membatasi hasil. Tentor dari kampus lain tampil dengan lencana asal universitas. Kota pengguna diambil dari kota kampus yang dipilih saat daftar; kampus yang memiliki beberapa lokasi memilih lokasi kampusnya. Mode kelas menjadi filter pencarian:

| Filter mode kelas | Tentor yang muncul | Titik temu |
|---|---|---|
| Online | Semua tentor, dari kampus mana pun | Tidak ada (kelas lewat meeting di dalam aplikasi) |
| Offline | Hanya tentor di universitas yang sama atau kota kampus yang sama dengan murid | Area publik kampus; untuk beda kampus satu kota, murid memilih kampus tentor atau kampus murid saat memesan, masih bisa didiskusikan di chat |

Murid yang satu universitas atau satu kota dengan tentor tetap bebas memilih online.

## Persona
Persona dibagi dua berdasarkan peran: murid dan tentor. Satu akun memiliki dua mode, Belajar (murid) dan Mengajar (tentor), yang dapat dipindah kapan saja, sehingga tentor juga bisa mencari kelas. Perbedaan online atau tatap muka ditangani lewat filter mode kelas, bukan lewat persona terpisah. Isi tiap persona dibatasi pada kriteria pembeda, pain point, kebutuhan, dan bukti data. Kekhawatiran (alasan ragu memakai AmiGrow) dicatat terpisah dari pain point.

| Persona | Kriteria pembeda | Pain point utama | Mode kelas |
|---|---|---|---|
| [Persona 1: Murid](persona/persona1.md) | Mahasiswa D3, S1, atau S2 yang butuh bantuan belajar mata kuliah tertentu | Sulit memahami materi tertentu; bimbel dan les privat mahal serta tidak sesuai kurikulum kampus; tentor sekampus untuk mata kuliah tertentu sulit ditemukan | Online; offline bila tentor satu universitas atau kota |
| [Persona 2: Tentor](persona/persona2.md) | Mahasiswa aktif semester 3 ke atas, lulus mata kuliah dengan nilai B+/A | Uang saku terbatas; pekerjaan paruh waktu kaku dan bentrok dengan kuliah; mengajar informal tidak terstruktur | Online; offline bila satu universitas atau kota dengan murid |

## Mata Kuliah dan Tag
AmiGrow tidak memakai daftar kategori mata kuliah yang tetap. Nama kelas diambil dari mata kuliah di KHS tentor yang lulus dengan nilai B+/A, sehingga nama kelas dapat berbeda antar kampus (misalnya "Algoritma dan Pemrograman" dan "Dasar Pemrograman").

Tentor menambahkan tag atau kata kunci pada tiap kelas, seperti keahlian di LinkedIn, untuk menjelaskan materi yang diajarkan. Contoh: kelas Dasar Pemrograman dengan tag Dasar Pemrograman, Java, dan Python. Saat tentor mengetik tag, muncul saran tag yang sudah ada agar tidak dobel (misalnya "Daspro" dan "Dasar Pemrograman"); tentor tetap dapat membuat tag baru.

Pencarian mencocokkan nama kelas dan tag, sehingga murid tetap menemukan kelas yang setara dari kampus lain walaupun nama mata kuliahnya berbeda.

## Data Pendukung
Ringkasan data publik yang dipakai. Rincian dan sumber ada di [data/data.md](data/data.md).

| No | Topik | Temuan utama | Sumber | Link | Cakupan |
|---|---|---|---|---|---|
| D1 | [Kesulitan akademik](data/data.md#kesulitan-akademik) | Kesulitan memahami mata kuliah tertentu muncul di tiga studi kualitatif lokal (FK Universitas Pattimura 2022, STT Dumai 2021, Universitas Sriwijaya 2024): pengetahuan dasar atau prasyarat belum kuat, jadwal padat, transisi sekolah ke kampus, dan motivasi belajar rendah | Jurnal JPKI (UGM), Jurnal Logaritma, Prosiding SENPIKA | [Jurnal JPKI](https://journal.ugm.ac.id/jpki/article/download/80162/36823), [Jurnal Logaritma](https://jurnal.uinsyahada.ac.id/index.php/LGR/article/download/2804/pdf), [Prosiding SENPIKA](https://prosiding.senpika.ulm.ac.id/index.php/senpika/article/download/36/29/164) | Lokal, kualitatif |
| D2 | [Tarif les](data/data.md#tarif-les) | Les privat kuliah Rp102.000 sampai Rp239.000 per jam (2026) | EduPoint, Ruangguru | [EduPoint](https://edupoint.id/id/program/akademik/kuliah) | Contoh pasar |
| D3 | [Jumlah mahasiswa](data/data.md#jumlah-mahasiswa) | 10.754.154 mahasiswa terdaftar (2025); 9.477.649 (88,13%) di jenjang D3, S1, dan S2; mahasiswa baru 2025: 1.897.168 di D3, S1, dan S2 | Kemdiktisaintek | [Dataset Kemdiktisaintek](https://data.kemdiktisaintek.go.id/dataset/data-jumlah-mahasiswa-terdaftar-berdasarkan-jenis-kelamin-dan-jenjang-tahun-2025) | Nasional |
| D4 | [Mahasiswa kuliah sambil bekerja](data/data.md#mahasiswa-kuliah-sambil-bekerja) | Lebih dari 25% mahasiswa Yogyakarta kuliah sambil bekerja, dan 9,30% dari mereka mengajar kursus (2024). Secara nasional, 30,55% peserta didik jenjang perguruan tinggi bekerja (BPS, 2025) | Survei Biaya Hidup Mahasiswa 2024, dikutip detik.com, BPS | [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7488439/mahasiswa-jogja-banyak-yang-kuliah-sambil-kerja-43-persen-jadi-wirausahawan), [BPS](https://www.bps.go.id/id/publication/2025/11/21/d048070f37740b0e04d99350/statistik-pendidikan-2025.html) | Lokal, Nasional |
| D5 | [Pengeluaran mahasiswa](data/data.md#pengeluaran-mahasiswa) | Rata-rata Rp2.966.514 per bulan, sekitar 1,40 kali UMP DIY 2024 (Rp2.125.898); kos 22%, makan dan minum 26%; sumber utama kiriman orang tua (DIY, 2024) | Survei Biaya Hidup Mahasiswa 2024, dikutip Harian Jogja dan detik.com | [Harian Jogja](https://jogjapolitan.harianjogja.com/read/2024/08/09/510/1184215/biaya-hidup-mahasiswa-di-diy-rp296-juta-pemda-masih-wajar), [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7490208/survei-terbaru-mahasiswa-jogja-doyan-nongkrong-di-kafe-segini-per-bulannya) | Lokal |
| D6 | [Mahasiswa pekerja dan les privat](data/data.md#mahasiswa-pekerja-dan-les-privat) | Mahasiswa pekerja mengalami bentrok jadwal, waktu belajar terbatas, dan kelelahan (10 mahasiswa, Medan, 2026); honor tutor Bandung Rp100.000 sampai Rp425.000 per jam | Jurnal Educator (P4I), EduPoint | [Jurnal Educator](https://www.jurnalp4i.com/index.php/educator/article/view/16121) | Lokal, Contoh pasar |
| D7 | [Akses internet](data/data.md#akses-internet) | 77,63% penduduk telah mengakses internet (2025); 84,31% pengguna internet lewat smartphone (2026) | BPS, APJII | [BPS](https://www.bps.go.id/id/publication/2026/08/31/49c6f2edbe4fdc176175d833/statistik-telekomunikasi-indonesia-2025.html), [APJII](https://survei.apjii.or.id/uploads/1790827973204-Survei-Penetrasi-Internet-dan-Perilaku-Penggunaan-Internet-2026.pdf) | Nasional, Pendekatan |
| D8 | [Platform sejenis](data/data.md#platform-sejenis) | EduPoint (15.000 pendidik di 282 kota), Ruangguru Privat (online atau tatap muka, bayar paket dulu), Edufio (11.000 tutor di Yogyakarta); UNITE (proyek mahasiswa) dan BM AI Tutor berskala satu kampus | Antara, Ruangguru, Harian Jogja, UMN, JPNN | [EduPoint](https://www.antaranews.com/berita/5630025/edupoint-perluas-akses-les-privat-berkualitas-lewat-jaringan-15000-pendidik-di-282-kota), [Ruangguru](https://www.ruangguru.com/privat-lite), [Edufio](https://www.harianjogja.com/r-1270815/edufio-kelola-11000-tutor-jaringan-les-privat-terbesar-di-yogyakarta) | Contoh pasar |
| D9 | [Mahasiswa putus kuliah](data/data.md#mahasiswa-putus-kuliah) | 289.670 mahasiswa putus kuliah (2025), naik 2,62% dari 2024; 73,81% dari PTS. DO terjadi lewat evaluasi tahap awal (contoh: UI setelah semester 2, UGM setelah semester 4) atau batas masa studi paling lama 8 tahun; penyebabnya campuran akademik dan ekonomi | Kemdiktisaintek, Hukumonline, Peraturan Rektor UGM, JOM FISIP, Jurnal Psikoislamika | [Statistik Pendidikan Tinggi 2025](https://kemdiktisaintek.go.id/library/book/statistik-pendidikan-tinggi-2025), [Hukumonline](https://www.hukumonline.com/klinik/a/peraturan-drop-out-mahasiswa-yang-melebihi-masa-studi-lt580ebfdbe4538) | Nasional, Lokal |

Label cakupan: **Nasional**, **Pendekatan** (sekunder atau mengukur hal berdekatan), **Lokal** (satu kampus, kota, atau wilayah), **Contoh pasar** (tarif platform, bukan rata-rata).

## Design Goals (UI/UX)
1. **Low friction:** pendaftaran dan pencarian tentor terasa singkat dan ringan.
2. **Trust first:** murid bisa memutuskan cepat karena sinyal kepercayaan terlihat jelas.
3. **Safe by design:** keamanan pembayaran dan pertemuan offline terasa di setiap alur, bukan sekadar disclaimer.
4. **Edge cases ditangani:** alur penolakan, komplain, dan refund punya desain yang jelas.

## Tech Stack (Design Stack)
- **Design & Prototyping:** Figma (high-fidelity + prototype interaktif)
- **Research & Flow:** Figma / FigJam (user flow, user journey, information architecture)
- **Usability Testing:** uji manual prototype Figma ke 5 mahasiswa dari jurusan berbeda; tugas: mencari dan memesan tentor, serta onboarding tentor; target 80% peserta menyelesaikan tugas tanpa bantuan
- **Design System:** Figma Variables + Components (warna, tipografi, spacing, komponen reusable)
- **Platform target:** Mobile app (Android/iOS), desain dibuat di Figma dengan frame iPhone 16 (393 × 852)
- **Alasan platform mobile:** mayoritas mahasiswa mengakses lewat HP, dan fitur membutuhkan HP (kamera untuk KTM/KHS dan foto dokumentasi kelas tatap muka, notifikasi, dan meeting kelas online). Data pendukung: [Akses internet](data/data.md#akses-internet) (data pendekatan, bukan kepemilikan smartphone mahasiswa).

## Hard Constraints
- MUST menahan dana pembayaran (escrow) sampai murid mengonfirmasi kelas selesai, atau 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST meminta persetujuan tentor atas permintaan sesi sebelum murid membayar.
- MUST memverifikasi tentor sebelum profilnya tampil sebagai "Terverifikasi" dan sebelum kelasnya tampil di pencarian.
- MUST memverifikasi ulang status mahasiswa aktif tentor tiap awal semester.
- MUST memungkinkan tentor menyensor/crop data pribadi (misalnya IPK keseluruhan) pada KHS yang diunggah.
- MUST menjalankan chat dan kelas online (meeting) di dalam aplikasi.
- MUST mewajibkan tentor mengunggah foto dokumentasi saat kelas tatap muka dimulai.
- MUST menawarkan kelas tatap muka hanya jika murid dan tentor berada di kota kampus yang sama.
- MUST hanya mengizinkan mahasiswa aktif semester 3 ke atas yang lulus mata kuliah terkait dengan nilai B+/A menjadi tentor untuk mata kuliah tersebut.
- MUST menampilkan harga final sesi (tarif per jam sesuai durasi) sebelum murid membayar.
- MUST NOT mengizinkan pertukaran nomor HP/medsos di chat, baik sebelum maupun sesudah pembayaran (otomatis disensor).
- MUST NOT memaksa tentor menyelesaikan verifikasi saat onboarding (boleh dilewati dulu), tetapi kelas baru dapat dibuat setelah tentor terverifikasi.
- MUST NOT menampilkan data pribadi sensitif tentor ke publik (KTM, IPK keseluruhan, nomor HP).
- MUST NOT menawarkan kelas tatap muka antara murid dan tentor yang berada di kota kampus berbeda.
- MUST NOT mengizinkan alumni (sudah lulus) menjadi tentor.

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
    ├── data.md (data yang dipakai, per topik D1 sampai D9)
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

*Item bertanda `[data dari survei]` akan diisi dari hasil survei AmiGrow. Label cakupan data dijelaskan di bagian [Data Pendukung](#data-pendukung).*