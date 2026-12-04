# Arsip Data

[Kembali ke README](../README.md#data-pendukung)

Isi file ini bukan bagian spesifikasi dan tidak dipakai di README maupun persona. Isinya baris data yang dikeluarkan saat seleksi, data yang sebelumnya sudah ditandai "tidak dipakai", daftar cek verifikasi asli, dan daftar sumber lengkap per file. Nomor S sama dengan nomor S di file data masing-masing. Data di file ini aman dihapus bila tidak dibutuhkan lagi; simpan dulu bagian Prioritas Cek Verifikasi bila masih dipakai sebagai daftar tugas.

## Prioritas Cek Verifikasi (tugas, bukan data)
- D5, D6, D7: angka berasal dari berita atau jurnal sekunder. Cari laporan asli Survei Biaya Hidup Mahasiswa 2024 (UPN Veteran Yogyakarta dan Bank Indonesia DIY) dan survei Project Multatuli dan APATIS.
- D2: catat tanggal akses dan screenshot halaman harga EduPoint.
- D9: cek booklet OJK (periode dan angka 608.167) dan PDF APJII 2026 (angka 15,0% dan ukuran sampel).
- D10: buka laporan APJII 2025 dan 2026 langsung, dan cek angka 97,67% di tabel BPS.
- D1, D3, D4, D8: cek angka ke sumber asli; untuk D4, ambil mahasiswa per jenjang dari Buku Statistik Pendidikan Tinggi 2024.
- Daftar cek asli per file ada di bagian masing-masing di bawah.

## D1: Kesulitan Akademik Mahasiswa

### Baris data yang dikeluarkan dari file utama
| Data | Angka | Tahun | Cakupan | Sumber |
|---|---|---|---|---|
| Mahasiswa dengan IPK di bawah 2,50 pada tahun pertama | 9,6% | 2022 | Lokal (FK Universitas Pattimura) | S1 |
| Mahasiswa dengan IPK di bawah 2,50 pada tahun kedua | 7,6% | 2022 | Lokal (FK Universitas Pattimura) | S1 |
| Mahasiswa bidang ilmu kesehatan yang putus studi, nasional | 26.097 mahasiswa (4,3%) | 2019 | Pendekatan (hanya bidang kesehatan; dikutip jurnal dari Statistik Pendidikan Tinggi 2020) | S1 |

### Disimpan, Tidak Dipakai
- Data FTI UKDW (2023, JEPIN, S2): nilai E pada mata kuliah Seminar 21,6% dari 351 mahasiswa; pada Riset Teknologi Informasi 3,0% dari 378 mahasiswa; belum menyelesaikan skripsi semester pertama 39,1% dari 240 mahasiswa; rata-rata mengulang 2 sampai 3 kali. Alasan: Seminar, riset, dan skripsi bukan mata kuliah yang berat di materi, jadi kecocokannya dengan pain point lemah.

### Cek Verifikasi (daftar asli)
- [ ] Buka S1 dan cek angka 26.097 dan 4,3%, lalu cek ke Statistik Pendidikan Tinggi 2020
- [ ] Putuskan apakah perlu mencari studi mata kuliah dasar

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://journal.ugm.ac.id/jpki/article/download/80162/36823
- S2: https://jurnal.untan.ac.id/index.php/jepin/article/download/65425/75676598651

## D2: Tarif Les Privat dan Bimbel Tingkat Perguruan Tinggi

### Baris data yang dikeluarkan dari file utama
| Data | Tarif | Tahun | Cakupan | Sumber |
|---|---|---|---|---|
| Les privat matematika universitas | Mulai Rp175.000 per sesi 90 menit (sekitar Rp116.667 per jam) | 2026 | Contoh pasar (Ruangguru); konversi per jam dihitung sendiri | S5 |
| Les privat mahasiswa Surabaya, 1 orang | Rp160.000 per sesi (durasi tidak disebut) | 2024 | Contoh pasar (LBB Private Surabaya) | S4 |

### Disimpan, Tidak Dipakai
- Les privat kuliah Jakarta, 120 menit atau paket: Rp194.000 per jam (EduPoint, S2).
- Les privat kuliah Makassar dan Solo: mulai Rp102.000 per jam, berasal dari paket 28 sesi per bulan di Solo (EduPoint, S3). Sama dengan batas bawah di atas.
- Les privat mahasiswa Surabaya, kelompok 2 sampai 4 orang: Rp120.000 sampai Rp140.000 per orang per sesi (S4).
- Ruangguru akuntansi: tarif spesifik mahasiswa tidak tampil di halaman (S6).

### Cek Verifikasi (daftar asli)
- [ ] Buka S1 sampai S6 dan catat tanggal akses
- [ ] Screenshot halaman harga sebagai bukti
- [ ] Cari tanggal publikasi tarif EduPoint dan Ruangguru

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://edupoint.id/id/program/akademik/kuliah
- S2: https://edupoint.id/id/les-privat/jakarta/kuliah
- S3: https://edupoint.id/id/les-privat/makassar/kuliah dan https://edupoint.id/id/les-privat/solo/kuliah
- S4: https://www.lbbprivatesurabaya.com/2024/10/biaya-paket-bimbel-atau-les-privat.html
- S5: https://www.ruangguru.com/privat/matematika
- S6: https://www.ruangguru.com/privat/akuntansi

## D3: Sebaran Perguruan Tinggi dan Mahasiswa per Provinsi

### Disimpan, Tidak Dipakai
- Jumlah dosen per provinsi dan rasio dosen terhadap mahasiswa (hitungan turunan, bukan angka resmi). Nasional: 249.375 dosen, rasio 1 : 34,0 (8.467.714 dibagi 249.375 adalah 33,96). Alasan tidak dipakai: dosen tidak otomatis tersedia sebagai tutor les, dan data tidak membedakan bidang keahlian.
- Banten: 102 PT, 8.923 dosen, 1.687.634 mahasiswa, rasio 1 : 189,1. Angka tidak wajar karena mahasiswa PTN di Banten tercatat 1.472.436; penyebabnya belum diketahui.
- Distribusi akreditasi BAN-PT (S2): Unggul 239, Baik Sekali 692, Baik 2.023, tidak terakreditasi 67 dari 3.953 PT; PTS Unggul 124 dan Baik 1.347 dari 2.661 PTS. Alasan tidak dipakai: tidak ada klaim persona yang bergantung pada akreditasi, dan cakupan 3.953 PT berbeda dengan 2.937 PT di BPS. Empat kategori itu berjumlah 3.021, jadi 932 PT berada di kategori lain.

### Cek Verifikasi (daftar asli)
- [ ] Buka S1 dan cek angka provinsi yang dipakai
- [ ] Cek apakah tabel BPS 2025 sudah terbit
- [ ] Cari penyebab angka mahasiswa Banten (hanya bila Banten ingin dipakai)

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.bps.go.id/id/statistics-table/3/Y21kVGRHNXZVMEl3S3pCRlIyMHJRbnB1WkVZemR6MDkjMw==/-i-number-of-universities-sup-1--sup---lecturers--and-students--public-and-private--under-the-ministry-of-research--technology--and-high-education-ministry-of-education-and-culture-by-province--i---2024.html?year=2024
- S2: https://www.banpt.or.id/banpt2024/data-akreditasi/distribusi-peringkat-akreditasi/

## D4: Jumlah Mahasiswa dan Perguruan Tinggi

### Cek Verifikasi (daftar asli)
- [ ] Unduh PDF Buku Statistik Pendidikan Tinggi 2024 dan ambil mahasiswa per jenjang
- [ ] Cek apakah data 2025 sudah terbit
- [ ] Cek penjumlahan PTN + PTS (sudah dihitung ulang dan cocok)

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.bps.go.id/id/statistics-table/3/Y21kVGRHNXZVMEl3S3pCRlIyMHJRbnB1WkVZemR6MDkjMw==/-i-number-of-universities-sup-1--sup---lecturers--and-students--public-and-private--under-the-ministry-of-research--technology--and-high-education-ministry-of-education-and-culture-by-province--i---2024.html?year=2024
- S2: https://data.kemdiktisaintek.go.id/publikasi/buku-statistik-pendidikan-tinggi-2024
- S3: https://romantik.web.bps.go.id/rekomendasi-terbit/VkppbHZ1ZTRCdmpGeWFpcFV0ZjVBdz09

## D5: Mahasiswa yang Kuliah Sambil Bekerja

### Disimpan, Tidak Dipakai
- Mahasiswa Indonesia yang bekerja: 29,12% (2022, dikutip BAB I repository UIN Antasari, S1).
- Mahasiswa aktif yang bekerja: 10,76% (2022, dikutip jurnal Acta Psychologia, S2). Bertentangan dengan 29,12% untuk tahun yang sama.
- Mahasiswa bekerja sambil kuliah: 33,36% (2023, dikutip BAB I repository UM Jember, S3).
- Mahasiswa melakukan aktivitas kerja selama studi: 34,41% (tahun tidak disebut, BAB I repository UNJ, S4).
- Mahasiswa Yogyakarta yang bekerja dan berwirausaha: 43,41% dari yang bekerja (2024, S6). Subkelompok, bukan seluruh mahasiswa.
- Alasan semuanya tidak dipakai: kutipan sekunder dari skripsi atau jurnal tanpa tautan ke publikasi BPS aslinya, definisi "bekerja" tidak seragam, dan angkanya saling bertentangan.

### Cek Verifikasi (daftar asli)
- [ ] Cari publikasi primer BPS untuk persentase mahasiswa bekerja
- [ ] Cari dokumen asli Survei Biaya Hidup Mahasiswa 2024 (UPN Veteran Yogyakarta dan Bank Indonesia)
- [ ] Cek ukuran sampel Sakernas dari dokumen metodologi sebelum menuliskannya

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: http://repo.uinsatu.ac.id/67459/4/BAB%20I.pdf
- S2: https://journal.uny.ac.id/index.php/acta-psychologia/article/download/88511/25260
- S3: https://repository.unmuhjember.ac.id/30212/3/3.%20BAB%20I.pdf
- S4: http://repository.unj.ac.id/72256/2/BAB%20I.pdf
- S5: https://journals.upi-yai.ac.id/index.php/IKON/article/download/6971/5539/
- S6: http://repository.unmerpas.ac.id/807/2/BAB%20I.pdf
- S7: https://www.bps.go.id/id/publication/2024/07/05/0455778ea851bbeda66890a8/booklet-sakernas-februari-2024.html
- S8: https://www.bps.go.id/id/publication/2024/12/09/6f1fd1036968c8a28e4cfe26/keadaan-angkatan-kerja-di-indonesia-agustus-2024.html
- S9: https://web-api.bps.go.id/download.php?f=Z7h9xoRYqMat9szmNdN9hnYySXZiQ1BqL21VaG1MOWJvQmpuSFVrVUw5cXB6YjdPbGZwQ1FQWFoxQ0JLbFRlK0tud0oyK0x3aXZyNGx0SjM0Uk13cERNZ0dIK3VudVZoQWhvL1NaMWhSZS9pK1JvNmpJTUpLdENpSVZucXpQN1g2REh5c1BXenNOS3gwb0FNV3pZMzI0MnVGMnlZT3BIS0hhcG9IUlVYME9qbWhuR1V3TWswWjhtQlBDWUhsRGZmQ1hzRGRmUVE1aHlybHo3bkxCWmNraEt2bnNwNUlnTncvdFIxMG5qOS85LzJHeGdIUnZCMWhQMURYUnVNYzg5TVNRL2tPOEhBbjVyV0I4ZlNkYUFnbHlydnFZYmY1MFpRaUUyWStRPT0=

## D6: Mahasiswa Perantau, Indekos, dan Ketergantungan pada Orang Tua

### Disimpan, Tidak Dipakai
- Mahasiswa perantau di DIY: 78,7% dari populasi mahasiswa DIY (2024, dikutip jurnal Khatulistiwa yang merujuk BPS, S4). Tidak dipakai sampai sumber primer BPS terverifikasi.
- Mahasiswa baru Fakultas Psikologi UNM yang perantau: 61% (224 dari 370 responden, 2023 atau 2024, dokumen Scribd, S5). Satu fakultas dan sumber berbentuk dokumen berbagi.
- Konsumen dua rumah makan di Lampung yang tinggal di kos: 80% dan 77% (2024, S6). Sampel adalah pelanggan rumah makan, bukan seluruh mahasiswa.
- Mahasiswa perantau FP Universitas Lampung yang tinggal di kos: 100% responden (S7). Responden dipilih khusus sebagai perantau, jadi bukan persentase populasi.
- Artikel UM Jember (S8) menyebut "sebagian besar" mahasiswa bergantung pada kiriman orang tua, tanpa angka.

### Cek Verifikasi (daftar asli)
- [ ] Cari dokumen survei asli Project Multatuli dan APATIS
- [ ] Cari sumber primer BPS untuk angka 78,7% perantau DIY (bila ingin dipakai)

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.bps.go.id/id/publication/2025/10/24/377adcf24286b49052c0fd20/profil-migran-hasil-survei-sosial-ekonomi-nasional-2024.html
- S2: https://www.bps.go.id/en/publication/2024/12/13/8264549bd1ccfccb993c3528/population-and-labor-mobility-statistics-2024.html
- S3: https://projectmultatuli.org/mahasiswa-yogyakarta-dicekik-biaya-kuliah-terkuras-mental-dan-fisik-karena-ukt-mahal-tak-tepat-sasaran/
- S4: https://researchhub.id/index.php/Khatulistiwa/article/download/9606/5007
- S5: https://id.scribd.com/document/851483927/122-133
- S6: https://jurnal.fp.unila.ac.id/index.php/JIA/article/download/8418/pdf
- S7: https://jurnal.fp.unila.ac.id/index.php/JIA/article/download/11577/6663/47060
- S8: http://repository.unmuhjember.ac.id/25589/3/3.%20BAB%20I.pdf

## D7: Pengeluaran Bulanan Mahasiswa

### Baris data yang dikeluarkan dari file utama
| Data | Angka | Tahun | Cakupan | Sumber |
|---|---|---|---|---|
| Porsi pengeluaran untuk makan dan minum | 26% | 2024 | Lokal (survei yang sama) | S3 |
| Porsi pengeluaran untuk gaya hidup | 23% | 2024 | Lokal (survei yang sama) | S3 |

### Disimpan, Tidak Dipakai
- Pembulatan Rp2,96 juta dari Harian Jogja (S2); konsisten dengan angka di atas.
- Data BPS umum (Pengeluaran untuk Konsumsi Penduduk Indonesia September 2024, Statistik Penunjang Pendidikan 2024, Susenas Maret 2024 dengan 345.000 rumah tangga): kuat untuk penduduk umum tetapi tidak memisahkan mahasiswa (S5, S6, S7).

### Cek Verifikasi (daftar asli)
- [ ] Cari laporan asli Survei Biaya Hidup Mahasiswa 2024 (UPN Veteran Yogyakarta dan Bank Indonesia DIY)
- [ ] Cek angka sampel 2.000 dan persentase porsi pengeluaran di laporan asli

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.detik.com/edu/edutainment/d-7739682/dilema-yogya-umr-rendah-biaya-hidup-mahasiswa-tinggi-dan-bahagia
- S2: https://jogjapolitan.harianjogja.com/read/2024/08/09/510/1184215/biaya-hidup-mahasiswa-di-diy-rp296-juta-pemda-masih-wajar
- S3: https://www.detik.com/edu/perguruan-tinggi/d-7486796/biaya-gaya-hidup-mahasiswa-2024-di-jogja-meningkat-terbanyak-untuk-skincare
- S4: https://www.detik.com/edu/perguruan-tinggi/d-7486502/survei-2024-rerata-biaya-hidup-mahasiswa-jogja-rp-2-96-juta-bulan-melebihi-umr
- S5: https://www.bps.go.id/en/publication/2025/05/28/1d3b07ea55c4e8d8ce5d5859/education-support-statistics-2024.html
- S6: https://www.bps.go.id/id/publication/2025/05/28/b67b4702334f3123221372ba/pengeluaran-untuk-konsumsi-penduduk-indonesia--september-2024.html
- S7: https://web-api.bps.go.id/download.php?f=Z38wtxeU4r3YzJWa9CAbBUVGUHVpc0RJTTRxb0xxdHVXRExwOWNrMkloVTNsQ1ZLZmlCR3VXcDhlc1hqeXRDZnpaeWFMSHJ2WnFMYWs0WXFzUTJmbGhMSFNYWGpXWmVOQ1cvU0tnY21tRWJzT3N4Ym16d2hXbE5tK3J6aWpVY1VFdzlST210Z3JSdlJXOG5DUFJReG53MXBUY0Q4T3lMQWlnOHpXbEM2VXF1eDQ2VmVGN2o5MlhLSTZhL2VVOUpwOU14WWJJUTZTMHdLMVBjYW9QTk5YMlpndW1wV3RuTGFFVUtQMGhDcVl1cFkwdjl0TzRiL0Jyc2NzN3ZwbUQrbk9yMjQvcU0xQUdRcjdsb2kxb2Q1Mzc1MXhmcWJwb0RjclFjcDlhRGwvZ1VyNTNkRTJtYUJOT0VHY2FjPQ==

## D8: Kerja Paruh Waktu dan Mengajar Les Privat Informal

### Baris data yang dikeluarkan dari file utama
| Data | Angka | Tahun | Cakupan | Sumber |
|---|---|---|---|---|
| Pencarian tutor les masih manual lewat rekomendasi pribadi atau media sosial, tidak terstruktur | Temuan kualitatif | Tidak disebut | Pendekatan (sisi pencari les; ITN Malang) | S8 |
| Kesulitan menemukan guru les yang sesuai tempat, mata pelajaran, dan tingkatan | Temuan kualitatif | Tidak disebut | Pendekatan (sisi pencari les; UMKU Kupang) | S9 |

### Disimpan, Tidak Dipakai
- Mahasiswa bekerja dan tidak bekerja di Fakultas Tarbiyah IAIN Sorong angkatan 2023 tidak berbeda signifikan dalam IPK (p = 0,960, S5). Tidak dipakai sebagai bukti pain point, tetapi dipakai sebagai peringatan: jangan menulis bahwa bekerja menurunkan prestasi.
- Kelelahan kerja berdampak pada kinerja akademik (UIN Sumatera Utara, 2023, S3) dan mahasiswa kelas K3C semester VI yang bekerja cenderung berprestasi lebih rendah (2024, S4). Kualitatif lokal; bertentangan dengan S5.
- Studi 100 mahasiswa pekerja paruh waktu tentang manajemen waktu dan beban kerja (Universitas Panca Budi, tahun tidak disebut, S6) dan 150 mahasiswa Universitas Terbuka dengan pekerjaan paruh waktu (Universitas Syiah Kuala, tahun tidak disebut, S7). Tanpa hasil yang bisa dikutip.

### Cek Verifikasi (daftar asli)
- [ ] Buka semua naskah dan catat tahun publikasi dan ukuran sampel
- [ ] Putuskan nasib bagian "sulit cari murid" di Persona 2, pain point 3

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.jurnalp4i.com/index.php/educator/article/view/16121
- S2: https://jurnalp3k.com/index.php/J-P3K/article/download/710/615
- S3: https://jurnal.penerbitdaarulhuda.my.id/index.php/MAJIM/article/download/437/469
- S4: https://journal.universitaspahlawan.ac.id/index.php/jrpp/article/download/30177/20389
- S5: https://e-jurnal.iainsorong.ac.id/index.php/Misool/article/download/2101/1298/6590
- S6: https://jurnal.unpkediri.ac.id/index.php/JSE/article/download/1445/594
- S7: https://jurnal.usk.ac.id/riwayat/article/download/49205/24238
- S8: https://ejournal.itn.ac.id/jati/article/download/18636/9811/
- S9: https://ejr.umku.ac.id/index.php/jikoma/article/viewFile/2510/1334
- S10: https://journal.uii.ac.id/AUTOMATA/article/download/26272/14751/84359
- S11: https://jurnal.polsri.ac.id/index.php/teknika/article/download/7936/2937
- S12: https://ejurnal.methodist.ac.id/index.php/methodika/article/download/3680/2225
- S13: https://edupoint.id/id/tutor/bandung
- S14: https://edupoint.id/id/tutor/aceh-jaya

## D9: Bayar di Muka, Privasi, dan Verifikasi

### Disimpan, Tidak Dipakai
- Indeks literasi keuangan 15 sampai 79 tahun: 65,43%; indeks inklusi keuangan 75,02% (SNLIK 2024, OJK dan BPS, S2). Alasan: tidak berhubungan langsung dengan kekhawatiran bayar di muka.
- Pengguna internet yang merasa tidak aman memakai Wi-Fi gratis: 8,5% (APJII 2026, S3). Tidak berhubungan dengan verifikasi.
- Pengguna internet yang khawatir tentang informasi benar atau palsu: 15,0% (APJII 2026, S3). Nilainya sama persis dengan angka 15,0% di atas; perlu dicek ke PDF.
- Pengguna internet yang menjawab tidak tahu soal tindakan menjaga keamanan data: 34,47%; belum pernah mengganti kata sandi: 66,82% (APJII 2023, S4). Mengukur kebiasaan keamanan, bukan kekhawatiran verifikasi.

### Cek Verifikasi (daftar asli)
- [ ] Buka booklet OJK dan cek periode serta angka 608.167
- [ ] Buka PDF APJII 2026 dan cek angka 15,0% serta ukuran sampel
- [ ] Putuskan perlu survei kecil sendiri untuk empat bagian yang tidak ditemukan

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.ojk.go.id/id/berita-dan-kegiatan/info-terkini/Documents/Pages/Booklet-Waspada-Penipuan-Scam-OJK/Booklet%20Waspada%20Penipuan%20Mengintai%20Kita,%20Ayo%20Lawan%20dan%20Hindari!.pdf
- S2: https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-dan-BPS-Umumkan-Hasil-Survei-Nasional-Literasi-dan-Inklusi-Keuangan-Tahun-2024.aspx
- S3: https://survei.apjii.or.id/uploads/1790827973204-Survei-Penetrasi-Internet-dan-Perilaku-Penggunaan-Internet-2026.pdf
- S4: https://apjii.or.id/berita/d/survei-apjii-668-persen-warga-ri-ogah-ganti-password-akun

## D10: Kepemilikan Smartphone dan Akses Internet

### Baris data yang dikeluarkan dari file utama
| Data | Angka | Tahun | Cakupan | Sumber |
|---|---|---|---|---|
| Penetrasi internet nasional | 81,72% (sekitar 235,26 juta jiwa) | 2026 | Nasional (APJII, dikutip Kompas) | S4 |

### Disimpan, Tidak Dipakai
- Kepemilikan telepon seluler seluruh penduduk 70,75% (kota 75,74%, desa 63,41%; BPS Susenas 2025, S2). Mencakup semua usia termasuk anak-anak dan bukan smartphone.
- Akses lewat laptop 11,42%, smart TV 2,52%, tablet 1,37%, desktop 1,27% (APJII 2025, S3). Pelengkap, tidak diperlukan.
- Penetrasi internet Generasi Z usia 13 sampai 28 tahun 91,41% (APJII 2025, S3). Rentang usia lebih luas dari mahasiswa.
- Akses internet kota 79,13% dan desa 63,71% (2024, dikutip Antara Sumbar, S7). Sumber sekunder.

### Cek Verifikasi (daftar asli)
- [ ] Buka tabel BPS dan cek 97,67%
- [ ] Buka laporan APJII 2025 dan 2026 langsung, bukan hanya lewat media

### Daftar Sumber (asli, nomor S sama dengan file data)
- S1: https://www.bps.go.id/id/publication/2025/08/29/beaa2be400eda6ce6c636ef8/statistik-telekomunikasi-indonesia-2024.html
- S2: https://www.bps.go.id/id/statistics-table/2/Mzk1IzI=/persentase-penduduk-yang-memiliki-menguasai-telepon-seluler-menurut-provinsi-dan-klasifikasidaerah
- S3: https://survei.apjii.or.id/
- S4: https://tekno.kompas.com/read/2026/06/15/10010087/jumlah-pengguna-internet-indonesia-2026-tembus-235-juta-cuma-naik-6-juta?page=all
- S5: https://databoks.katadata.co.id/teknologi-telekomunikasi/statistik/68a5b6a1d8cbe/tingkat-penetrasi-internet-di-38-provinsi-indonesia-pada-2025
- S6: https://databoks.katadata.co.id/en/technology-telecommunications/statistics/68a5b6a1d8cbe/internet-penetration-rate-in-38-indonesian-provinces-in-2025
- S7: https://sumbar.antaranews.com/berita/788011/ai-dan-big-data-mampukah-teknologi-menghapus-kesenjangan-pendidikan-indonesia
