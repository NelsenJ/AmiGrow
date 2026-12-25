# AmiGrow

> **Amigo** (teman) + **Grow** (berkembang)

## Overview
AmiGrow adalah aplikasi les privat antar-mahasiswa dengan sistem bayar per sesi. Mahasiswa yang kesulitan memahami mata kuliah belajar dari kakak tingkat atau teman sebaya yang nilainya sudah diperiksa.

## Prototype
> **Link:** [nelsenj.github.io/AmiGrow/prototipe](https://nelsenj.github.io/AmiGrow/prototipe/).

## Maskot
<p align="center">
  <img src="assets/logo/logo.png" alt="Logo AmiGrow" width="420">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/maskot/murid-sapa.png" alt="Growie, maskot murid" width="200"></td>
    <td align="center"><img src="assets/maskot/tentor-sapa.png" alt="Migow, maskot tentor" width="244"></td>
  </tr>
  <tr>
    <td align="center"><b>Growie</b><br>Maskot murid</td>
    <td align="center"><b>Migow</b><br>Maskot tentor</td>
  </tr>
</table>

## Problem & Solution
| | Deskripsi |
|---|---|
| **Masalah** | Mahasiswa yang kesulitan di satu mata kuliah sulit menemukan orang yang terbukti bisa membantunya, sementara les privat di platform yang ada terlalu mahal bagi banyak mahasiswa. Di sisi lain, banyak mahasiswa berprestasi (terutama anak kos) butuh penghasilan tambahan yang fleksibel. |
| **Solusi** | Menghubungkan pencari les (murid) dan tentor sesama mahasiswa di seluruh Indonesia, dengan tarif per sesi yang ditentukan sendiri oleh tentor. |
| **Pembeda utama** | Tentor sekampus yang nilainya pada mata kuliah itu sudah dicek (B+/A). |

Bukti data pendukung ada di bagian [Data Pendukung](#data-pendukung). Pain point terperinci per persona ada di folder [persona](docs/persona/persona1.md).

## Target Pengguna
- **Cakupan:** seluruh mahasiswa di Indonesia, tidak terbatas pada satu universitas.
- **Jenjang:** D3, S1, dan S2.
- **Rumpun jurusan:** semua jurusan.
- **Sumber data pain point:** data publik dan survei sendiri (57 responden, 16 sampai 18 Des 2026), lihat [Data Pendukung](#data-pendukung).
- **Pencocokan berdasarkan jenjang:** tidak dipakai; jenjang tentor (D3, S1, S2) hanya tampil di profil.

**Aturan pencocokan dan mode kelas**

Murid menemukan tentor lewat nama kelas dan tag; jurusan tentor dapat dipakai sebagai filter tambahan, tetapi tidak membatasi hasil. Tentor dari kampus lain tampil dengan lencana asal universitas. Kota pengguna diambil dari kota kampus yang dipilih saat pertama membuka AmiGrow; kampus yang memiliki beberapa lokasi memilih lokasi kampusnya. Mode kelas menjadi filter pencarian:

| Filter mode kelas | Tentor yang muncul | Tempat |
|---|---|---|
| Online | Semua tentor, dari kampus mana pun | Tidak ada (kelas lewat meeting di dalam aplikasi) |
| Tatap muka | Hanya tentor di universitas yang sama atau kota kampus yang sama dengan murid | Hanya di kampus tentor atau kampus murid; dipilih saat memesan. Kelas kelompok terbuka selalu di kampus tentor |

Murid yang satu universitas atau satu kota dengan tentor tetap bebas memilih online.

## Persona
Persona dibagi dua berdasarkan peran: murid dan tentor. Satu akun memiliki dua mode, Belajar (murid) dan Mengajar (tentor), yang dapat dipindah kapan saja, sehingga tentor juga bisa mencari kelas. Perbedaan online atau tatap muka ditangani lewat filter mode kelas, bukan lewat persona terpisah. Isi tiap persona dibatasi pada kriteria pembeda, pain point, kebutuhan, dan bukti data. Kekhawatiran (alasan ragu memakai AmiGrow) dicatat terpisah dari pain point.

| Persona | Kriteria pembeda | Pain point utama | Mode kelas |
|---|---|---|---|
| [Persona 1: Murid](docs/persona/persona1.md) | Mahasiswa D3, S1, atau S2 yang butuh bantuan belajar mata kuliah tertentu | Sulit memahami materi tertentu; les privat di platform yang ada terlalu mahal; tentor sekampus untuk mata kuliah tertentu sulit ditemukan | Online; tatap muka bila tentor satu universitas atau kota |
| [Persona 2: Tentor](docs/persona/persona2.md) | Mahasiswa aktif yang lulus mata kuliah dengan nilai B+/A, mulai semester 2, setelah nilai mata kuliahnya keluar | Uang saku terbatas; pekerjaan paruh waktu kaku dan bentrok dengan kuliah; mengajar informal tidak terstruktur | Online; tatap muka bila satu universitas atau kota dengan murid |

## Mata Kuliah dan Tag
AmiGrow tidak memakai daftar kategori mata kuliah yang tetap. Nama kelas diambil dari mata kuliah di KHS tentor yang lulus dengan nilai B+/A, sehingga nama kelas dapat berbeda antar kampus (misalnya "Algoritma dan Pemrograman" dan "Dasar Pemrograman").

Tentor menambahkan tag atau kata kunci pada tiap kelas, seperti keahlian di LinkedIn, untuk menjelaskan materi yang diajarkan. Contoh: kelas Dasar Pemrograman dengan tag Dasar Pemrograman, Java, dan Python. Saat tentor mengetik tag, muncul saran tag yang sudah ada agar tidak dobel (misalnya "Daspro" dan "Dasar Pemrograman"); tentor tetap dapat membuat tag baru.

Pencarian mencocokkan nama kelas dan tag, sehingga murid tetap menemukan kelas yang setara dari kampus lain walaupun nama mata kuliahnya berbeda.

## Data Pendukung
Ringkasan data publik dan survei sendiri yang dipakai. Rincian dan sumber ada di [docs/data/data.md](docs/data/data.md).

| No | Topik | Temuan utama | Sumber | Link | Cakupan |
|---|---|---|---|---|---|
| D1 | [Kesulitan akademik](docs/data/data.md#kesulitan-akademik) | Kesulitan memahami mata kuliah tertentu muncul di tiga studi kualitatif lokal (FK Universitas Pattimura 2022, STT Dumai 2021, Universitas Sriwijaya 2024): pengetahuan dasar atau prasyarat belum kuat, jadwal padat, transisi sekolah ke kampus, dan motivasi belajar rendah | Jurnal JPKI (UGM), Jurnal Logaritma, Prosiding SENPIKA | [Jurnal JPKI](https://journal.ugm.ac.id/jpki/article/download/80162/36823), [Jurnal Logaritma](https://jurnal.uinsyahada.ac.id/index.php/LGR/article/download/2804/pdf), [Prosiding SENPIKA](https://prosiding.senpika.ulm.ac.id/index.php/senpika/article/download/36/29/164) | Lokal, kualitatif |
| D2 | [Tarif les](docs/data/data.md#tarif-les) | Les privat kuliah Rp102.000 sampai Rp239.000 per jam (2026) | EduPoint, Ruangguru | [EduPoint](https://edupoint.id/id/program/akademik/kuliah) | Contoh pasar |
| D3 | [Jumlah mahasiswa](docs/data/data.md#jumlah-mahasiswa) | 10.754.154 mahasiswa terdaftar (2025); 9.477.649 (88,13%) di jenjang D3, S1, dan S2; mahasiswa baru 2025: 1.897.168 di D3, S1, dan S2 | Kemdiktisaintek | [Dataset Kemdiktisaintek](https://data.kemdiktisaintek.go.id/dataset/data-jumlah-mahasiswa-terdaftar-berdasarkan-jenis-kelamin-dan-jenjang-tahun-2025) | Nasional |
| D4 | [Mahasiswa kuliah sambil bekerja](docs/data/data.md#mahasiswa-kuliah-sambil-bekerja) | Lebih dari 25% mahasiswa Yogyakarta kuliah sambil bekerja, dan 9,30% dari mereka mengajar kursus (2024). Secara nasional, 30,55% peserta didik jenjang perguruan tinggi bekerja (BPS, 2025) | Survei Biaya Hidup Mahasiswa 2024, dikutip detik.com, BPS | [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7488439/mahasiswa-jogja-banyak-yang-kuliah-sambil-kerja-43-persen-jadi-wirausahawan), [BPS](https://www.bps.go.id/id/publication/2025/11/21/d048070f37740b0e04d99350/statistik-pendidikan-2025.html) | Lokal, Nasional |
| D5 | [Pengeluaran mahasiswa](docs/data/data.md#pengeluaran-mahasiswa) | Rata-rata Rp2.966.514 per bulan, sekitar 1,40 kali UMP DIY 2024 (Rp2.125.898); kos 22%, makan dan minum 26%; sumber utama kiriman orang tua (DIY, 2024) | Survei Biaya Hidup Mahasiswa 2024, dikutip Harian Jogja dan detik.com | [Harian Jogja](https://jogjapolitan.harianjogja.com/read/2024/08/09/510/1184215/biaya-hidup-mahasiswa-di-diy-rp296-juta-pemda-masih-wajar), [detik.com](https://www.detik.com/edu/perguruan-tinggi/d-7490208/survei-terbaru-mahasiswa-jogja-doyan-nongkrong-di-kafe-segini-per-bulannya) | Lokal |
| D6 | [Mahasiswa pekerja dan les privat](docs/data/data.md#mahasiswa-pekerja-dan-les-privat) | Mahasiswa pekerja mengalami bentrok jadwal, waktu belajar terbatas, dan kelelahan (10 mahasiswa, Medan, 2026); honor tutor Bandung Rp100.000 sampai Rp425.000 per jam | Jurnal Educator (P4I), EduPoint | [Jurnal Educator](https://www.jurnalp4i.com/index.php/educator/article/view/16121) | Lokal, Contoh pasar |
| D7 | [Akses internet](docs/data/data.md#akses-internet) | 77,63% penduduk telah mengakses internet (2025); 84,31% pengguna internet lewat smartphone (2026) | BPS, APJII | [BPS](https://www.bps.go.id/id/publication/2026/08/31/49c6f2edbe4fdc176175d833/statistik-telekomunikasi-indonesia-2025.html), [APJII](https://survei.apjii.or.id/uploads/1790827973204-Survei-Penetrasi-Internet-dan-Perilaku-Penggunaan-Internet-2026.pdf) | Nasional, Pendekatan |
| D8 | [Platform sejenis](docs/data/data.md#platform-sejenis) | EduPoint (15.000 pendidik di 282 kota), Ruangguru Privat (online atau tatap muka, bayar paket dulu), Edufio (11.000 tutor di Yogyakarta); UNITE (proyek mahasiswa) dan BM AI Tutor berskala satu kampus | Antara, Ruangguru, Harian Jogja, UMN, JPNN | [EduPoint](https://www.antaranews.com/berita/5630025/edupoint-perluas-akses-les-privat-berkualitas-lewat-jaringan-15000-pendidik-di-282-kota), [Ruangguru](https://www.ruangguru.com/privat-lite), [Edufio](https://www.harianjogja.com/r-1270815/edufio-kelola-11000-tutor-jaringan-les-privat-terbesar-di-yogyakarta) | Contoh pasar |
| D9 | [Mahasiswa putus kuliah](docs/data/data.md#mahasiswa-putus-kuliah) | 289.670 mahasiswa putus kuliah (2025), naik 2,62% dari 2024; 73,81% dari PTS. DO terjadi lewat evaluasi tahap awal (contoh: UI setelah semester 2, UGM setelah semester 4) atau batas masa studi paling lama 8 tahun; penyebabnya campuran akademik dan ekonomi | Kemdiktisaintek, Hukumonline, Peraturan Rektor UGM, JOM FISIP, Jurnal Psikoislamika | [Statistik Pendidikan Tinggi 2025](https://kemdiktisaintek.go.id/library/book/statistik-pendidikan-tinggi-2025), [Hukumonline](https://www.hukumonline.com/klinik/a/peraturan-drop-out-mahasiswa-yang-melebihi-masa-studi-lt580ebfdbe4538) | Nasional, Lokal |
| D10 | [Survei AmiGrow](docs/data/data.md#survei-amigrow) | 86,0% responden punya minimal 1 mata kuliah yang sulit dipahami; 50,9% sulit menemukan kakak tingkat yang bisa membantu; 86,0% belum pernah membayar les; harga per jam yang paling banyak dianggap wajar Rp25.000 - Rp49.000; 54,4% cenderung mau mencoba AmiGrow | Survei sendiri, 57 responden (2026) | [Rincian](docs/data/data.md#survei-amigrow) | Survei sendiri |

Label cakupan: **Nasional**, **Pendekatan** (sekunder atau mengukur hal berdekatan), **Lokal** (satu kampus, kota, atau wilayah), **Contoh pasar** (tarif platform, bukan rata-rata), **Survei sendiri** (sampel terbatas, bukan data nasional).

## Design Goals (UI/UX)
1. **Low friction:** pendaftaran dan pencarian tentor terasa singkat dan ringan.
2. **Trust first:** murid bisa memutuskan cepat karena sinyal kepercayaan terlihat jelas.
3. **Safe by design:** keamanan pembayaran dan pertemuan offline terasa di setiap alur, bukan sekadar disclaimer.
4. **Edge cases ditangani:** alur penolakan, komplain, dan refund punya desain yang jelas.

## Tech Stack (Design Stack)
- **Design & Prototyping:** desain high-fidelity di Figma, dan prototipe interaktif lengkap versi web di folder `prototipe/` (data contoh)
- **Research & Flow:** Figma / FigJam (user flow, user journey, information architecture)
- **Usability Testing (rencana):** dua kali uji manual prototipe web, masing-masing ke 5 mahasiswa dari jurusan berbeda
  1. **Uji pertama:** peserta mencoba prototipe, lalu mengisi SUS (System Usability Scale, 10 pertanyaan tentang kemudahan pemakaian dengan skor 0 sampai 100)
  2. **Revisi:** desain dan prototipe diperbaiki berdasarkan hasil uji pertama
  3. **Uji kedua:** tugas yang sama diuji lagi dan SUS diukur lagi, lalu skornya dibandingkan dengan uji pertama
  - Tugas: mencari dan memesan tentor, serta onboarding tentor
  - Target: 80% peserta (4 dari 5) menyelesaikan tugas tanpa bantuan
- **Design System:** Figma Variables + Components (warna, tipografi, spacing, komponen reusable)
- **Platform target:** Mobile app; desain di Figma memakai frame iPhone 16 (393 × 852), dan prototipe web menampilkan layar ukuran HP
- **Website:** tidak didesain sekarang. Bila dibuat, website memiliki fitur yang sama dengan aplikasi mobile; keduanya memakai akun dan data yang sama, sehingga pesanan, chat, dan status dana selalu sama di kedua tempat
- **Alasan platform mobile:** mayoritas mahasiswa mengakses lewat HP, dan fitur membutuhkan HP (kamera untuk KTM/KHS, bukti hadir kelas tatap muka, notifikasi, dan meeting kelas online). Data pendukung: [Akses internet](docs/data/data.md#akses-internet) (data pendekatan, bukan kepemilikan smartphone mahasiswa).

## Hard Constraints
- MUST menahan dana pembayaran (escrow) sampai murid mengonfirmasi kelas selesai, atau 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST meminta persetujuan tentor atas permintaan sesi sebelum murid membayar, kecuali tentor mengaktifkan "Terima otomatis".
- MUST memungkinkan pengguna baru melihat tentor dan tarifnya tanpa akun; akun diminta saat memesan, chat, atau mulai mengajar.
- MUST memberi satu sesi pengganti gratis bila sesi pertama murid mengecewakan, sekali per akun.
- MUST menyediakan tombol lapor untuk joki dan menindak laporan yang terbukti.
- MUST memverifikasi tentor sebelum profilnya tampil sebagai "Terverifikasi" dan sebelum kelasnya tampil di pencarian.
- MUST menghapus file KTM, KHS, dan bukti aktif kuliah 30 hari setelah diperiksa.
- MUST memverifikasi ulang status mahasiswa aktif tentor tiap awal semester.
- MUST memungkinkan tentor menyensor/crop data pribadi (misalnya IPK keseluruhan) pada KHS yang diunggah.
- MUST menjalankan chat dan kelas online (meeting) di dalam aplikasi.
- MUST mencatat bukti hadir saat kelas tatap muka dimulai lewat kode 4 angka dari HP tentor yang diketik murid; foto tempat hanya dipakai bila ada masalah.
- MUST mengadakan kelas tatap muka hanya di kampus tentor atau kampus murid, yang dipilih saat memesan; kelas kelompok terbuka selalu di kampus tentor.
- MUST menawarkan kelas tatap muka hanya jika murid dan tentor berada di kota kampus yang sama.
- MUST hanya mengizinkan mahasiswa aktif yang lulus mata kuliah terkait dengan nilai B+/A menjadi tentor untuk mata kuliah tersebut. Tentor boleh mengajar mulai semester 2, setelah nilai mata kuliahnya keluar.
- MUST menampilkan harga final sesi (tarif per jam sesuai durasi) sebelum murid membayar.
- MUST NOT mengizinkan pertukaran nomor HP/medsos di chat, baik sebelum maupun sesudah pembayaran (otomatis disensor).
- MUST NOT memaksa tentor menyelesaikan verifikasi saat onboarding (boleh dilewati dulu), tetapi kelas baru tampil di pencarian setelah tentor terverifikasi.
- MUST NOT menampilkan data pribadi sensitif tentor ke publik (KTM, IPK keseluruhan, nomor HP).
- MUST NOT mengizinkan kelas tatap muka di rumah, kos, atau tempat tertutup lain.
- MUST NOT menawarkan kelas tatap muka antara murid dan tentor yang berada di kota kampus berbeda.
- MUST NOT mengizinkan alumni (sudah lulus) menjadi tentor.
- MUST NOT mengizinkan tentor mengerjakan tugas atau ujian murid (joki).

## Directories
```
AmiGrow/
├── README.md
├── docs/
│   ├── features/ (satu file per fitur)
│   ├── persona/
│   │   ├── persona1.md
│   │   ├── persona2.md
│   │   ├── persona-flow.md
│   │   ├── halaman-murid.md
│   │   └── halaman-tentor.md
│   └── data/
│       ├── data.md (data yang dipakai, per topik D1 sampai D10)
│       └── survei.md (pertanyaan survei sendiri)
├── prototipe/ (prototipe web, buka index.html)
└── assets/
    ├── logo/
    └── maskot/
```

**Persona**

| File | Persona |
|---|---|
| [docs/persona/persona1.md](docs/persona/persona1.md) | Persona 1: Murid |
| [docs/persona/persona2.md](docs/persona/persona2.md) | Persona 2: Tentor |
| [docs/persona/persona-flow.md](docs/persona/persona-flow.md) | Core user flows per persona |
| [docs/persona/halaman-murid.md](docs/persona/halaman-murid.md) | Isi 42 layar murid dan layar umum |
| [docs/persona/halaman-tentor.md](docs/persona/halaman-tentor.md) | Isi 32 layar tentor |

**Fitur**

| Feature | File | Fitur |
|---|---|---|
| 1 | [docs/features/profil-tentor.md](docs/features/profil-tentor.md) | Profil Akademik Tentor |
| 2 | [docs/features/verifikasi-tentor.md](docs/features/verifikasi-tentor.md) | Verifikasi Berlapis & Privasi Aman |
| 3 | [docs/features/pemesanan-pembayaran.md](docs/features/pemesanan-pembayaran.md) | Sistem Escrow (Rekening Bersama) |
| 4 | [docs/features/kelas-online-tatap-muka.md](docs/features/kelas-online-tatap-muka.md) | Pembelajaran Hybrid & Keamanan Offline |
| 5 | [docs/features/chat.md](docs/features/chat.md) | Chat Anti-Bypass |
| 6 | [docs/features/daftar-tentor.md](docs/features/daftar-tentor.md) | Onboarding Tentor Low-Friction |
| 7 | [docs/features/ulasan-kepercayaan.md](docs/features/ulasan-kepercayaan.md) | Trust Signals pada Kartu Profil |
| 8 | [docs/features/komplain-refund.md](docs/features/komplain-refund.md) | Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund) |
| 9 | [docs/features/kelas-kelompok.md](docs/features/kelas-kelompok.md) | Kelas Kelompok |

---

*Label cakupan data dijelaskan di bagian [Data Pendukung](#data-pendukung).*