# Survei

[Kembali ke README](../README.md#data-pendukung)

Pertanyaan singkat untuk mengisi bukti yang tidak ada di data publik. Disalin dari Google Form "Survei AmiGrow" (11 bagian). Status: belum disebar.

## Pelaksanaan
- Responden: mahasiswa D3, S1, S2 dari berbagai kota atau provinsi, sebisanya; minimal 50, target sekitar 100.
- Kanal sebar: grup WhatsApp/Line angkatan dan UKM, serta teman di kampus lain.
- Tenggat: survei ditutup Sen, 21 Des 2026; data untuk tarif rekomendasi dan bukti persona dipotong Sab, 19 Des 2026, dan respons setelahnya hanya menambah jumlah responden di versi akhir.
- MUST NOT meminta nama atau kontak responden.
- Hasil MUST ditulis dengan jumlah responden dan tanggal survei, dan MUST NOT ditulis sebagai data nasional.
- Skala 1 sampai 5 diberi label di kedua ujung, dengan angka 5 selalu sisi positif.
- Rentang rupiah selalu per 1 jam.

## Teks Form
- **Judul:** Survei AmiGrow
- **Pembuka (bagian 1):**

> Haii temann temann!
> Kenalin kami, [nama anggota tim], mahasiswa semester 1 yang lagi mengembangkan AmiGrow, aplikasi marketplace les privat antar mahasiswa dengan sistem tarif per jam. Jadi buat kamu yang sering struggle di mata kuliah tertentu dan kesulitan buat cari tentor, disini kamu bisa cari kating yang sudah lulus mata kuliah itu, atur jadwal, terus belajar bareng.
>
> Melalui AmiGrow juga, kamu bisa menjadi tentor untuk mata kuliah yang sudah kamu pahami. Dengan sistem tarif per jam, kamu bisa mendapatkan uang jajan tambahan dengan waktu kerja yang kamu tentukan sendiri.
>
> Oleh karena itu, kami butuh banget bantuan kalian untuk riset pengembangan aplikasi kami, karena disini yang paling tahu tentang kebutuhan mahasiswa yaa kamu
>
> Kami sangat berterima kasih bangettt kalau kamu mau luangin sekitar 5 menit buat isi survei ini, respon kalian sangat membantu pengembangan aplikasi AmiGrow kedepannya

- **Penutup (bagian 11), "Thank You So Muchhhh!!":**

> Terima kasih sudah meluangkan waktu untuk mengisi survei AmiGrow.
> Jawaban darimu sangat berarti bagi kami dan akan kami baca satu per satu.
>
> Sampai Ketemu di AmiGrow!!
> Semangat Menjalani Semester nyaa!

## Alur Bagian
| Setelah | Jawaban | Lanjut ke |
|---|---|---|
| Bagian 2 (mahasiswa?) | Ya | Bagian 3 |
| Bagian 2 (mahasiswa?) | Tidak | Bagian 11 |
| Bagian 5 (pernah bayar les?) | Pernah | Bagian 6 |
| Bagian 5 (pernah bayar les?) | Belum Pernah | Bagian 7 |
| Bagian 6 | Semua | Bagian 7 |
| Bagian 7 (pernah mengajar?) | Pernah | Bagian 8 |
| Bagian 7 (pernah mengajar?) | Belum, tapi mau | Bagian 9 |
| Bagian 7 (pernah mengajar?) | Belum, dan tidak berminat | Bagian 10 |

## Pertanyaan

### Bagian 2: Sebelum Mulai
Pengantar: "Satu pertanyaan dulu, yaa!"

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| P0 | Apakah kamu saat ini adalah mahasiswa? | Ya; Tidak | Ya | Filter |

### Bagian 3: Tentang Kamu
Pengantar: "Kenalan dulu, Yuk!!! Tiga Pertanyaan Singkat"

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| P1 | Kamu kuliah di jenjang apa? | D3/D4; S1; S2/S3; yang lain | Ya | Filter |
| P2 | Sekarang kamu semester berapa? | Semester 1 atau 2; 3 atau 4; 5 atau 6; 7 atau 8; semester 9 ke atas | Ya | Filter; klaim kesulitan di awal kuliah |
| P3 | Kampusmu ada di provinsi mana? | Daftar 38 provinsi | Ya | Sebaran responden |

### Bagian 4: Pengalaman Belajarmu
Pengantar: "Ceritakan bagaimana kuliahmu semester ini. Jawab sesuai yang kamu rasakan saja."

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q1 | Berapa banyak mata kuliah yang kamu ambil semester ini? (Isi angka saja) | Isian angka | Ya | Pembanding untuk Q2 |
| Q2 | Semester ini, berapa banyak mata kuliahmu yang terasa sulit dipahami? | 0; 1; 2; 3; yang lain | Ya | Persona 1: sulit memahami materi |
| Q3 | Mata kuliah apa yang paling sulit bagimu? (opsional) | Teks singkat | Tidak | Mata kuliah yang sering dianggap sulit; bahan saran tag awal |
| Q4 | Kalau harus belajar dengan orang lain, siapa yang akan kamu pilih? | Teman sekelas; kakak tingkat; asdos (asisten dosen); dosen; tutor les atau bimbel | Ya | Minat belajar bersama kakak tingkat |
| Q5 | Seberapa mudah bagimu menemukan kakak tingkat di kampus yang bisa membantumu memahami mata kuliah sulit? | 1 (sangat sulit) sampai 5 (sangat mudah) | Ya | Persona 1: tentor sekampus sulit ditemukan |
| Q6 | Berapa harga yang menurutmu wajar untuk belajar 1 jam bersama kakak tingkat? | Kurang dari Rp25.000; Rp25.000 - Rp49.000; Rp50.000 - Rp74.000; Rp75.000 - Rp99.000; Rp100.000 atau lebih; tidak yakin | Ya | Tarif sisi murid (Feature 6) |

### Bagian 5: Pengalaman dengan Les atau Tutor
Pengantar: "Sekarang soal belajar dengan bantuan berbayar, seperti les, bimbel, atau tutor privat."

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q7 | Pernahkah kamu membayar les atau tutor untuk mata kuliah? | Pernah; belum pernah | Ya | Pemakaian les (Persona 1) |

### Bagian 6: Ceritain Les-mu, Yuk!
Pengantar: "Satu pertanyaan soal les atau tutor yang pernah kamu ikuti."

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q8 | Seberapa sesuai materi yang diajarkan di les atau tutor itu dengan mata kuliah di kampusmu? | 1 (tidak sesuai) sampai 5 (sangat sesuai) | Ya | Persona 1: tidak sesuai kurikulum kampus |

### Bagian 7: Kalau Kamu Jadi Pengajar
Pengantar: "Bagian ini untuk mengetahui pengalaman dan minatmu mengajar teman atau adik tingkat."

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q9 | Selain kuliah, apakah kamu bekerja (termasuk freelance atau paruh waktu)? | Ya, dan jadwalnya pernah bentrok dengan kuliah; ya, tapi jadwalnya aman; tidak bekerja; yang lain | Ya | Persona 2: pain point 1 dan 2 |
| Q10 | Pernahkah kamu mengajar teman atau adik tingkat? | Pernah; belum, tapi mau; belum, dan tidak berminat | Ya | Persona 2: pengalaman dan minat mengajar |

### Bagian 8: Pengalaman Mengajarmu
Pengantar: "Wah, keren sudah pernah mengajar! Ceritain pengalamanmu, yaa."

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q11 | Saat mengajar, kesulitan apa yang kamu alami? Pilih semua yang sesuai. | Sulit cari murid; tarif tidak jelas atau sulit ditentukan; pembayaran tidak pasti atau sering tertunda; jadwal sulit diatur; tidak ada kesulitan; yang lain | Tidak | Persona 2: pain point 3 |
| Q12 | Saat mengajar, pernahkah kamu dibayar? | Pernah, biasanya dibayar; pernah, tapi lebih sering gratis; belum pernah, selalu gratis | Ya | Persona 2: pengalaman mengajar berbayar |

### Bagian 9: Soal Tarif, Nih!
Pengantar: "Satu pertanyaan soal tarif kalau kamu mengajar."

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q13 | Berapa tarif minimal per jam yang menurutmu layak untuk mengajar? | Kurang dari Rp25.000; Rp25.000 - Rp49.000; Rp50.000 - Rp74.000; Rp75.000 - Rp99.000; Rp100.000 atau lebih; tidak yakin | Ya | Tarif sisi tentor (Feature 6) |

### Bagian 10: Pendapatmu tentang AmiGrow
Pengantar: "Sekarang, coba bayangkan sebentar, yaa! Ada aplikasi yang mempertemukanmu dengan kakak tingkat yang sudah lulus mata kuliah yang sedang kamu ambil. Kamu bisa pilih kakak tingkatnya, atur jadwal, lalu belajar bareng secara online atau tatap muka, dan bayar per sesi. Sudah kebayang? Yuk, kasih tahu pendapatmu!"

| No | Pertanyaan | Pilihan jawaban | Wajib | Membuktikan |
|---|---|---|---|---|
| Q14 | Seberapa mungkin kamu mencoba aplikasi seperti ini? | 1 (sangat tidak mungkin) sampai 5 (sangat mungkin) | Ya | Minat memakai; jawaban hipotetis, bukan prediksi pemakaian |
| Q15 | Kalau kakak tingkat yang membantumu berasal dari kampus lain di kotamu, apakah kamu bersedia belajar tatap muka? | Bersedia, tapi hanya di kampusku; bersedia, di kampusku atau di kampusnya; bersedia, di tempat yang disepakati bersama (misalnya kafe); tidak, saya lebih suka online; yang lain | Ya | Aturan tatap muka satu kota (Feature 4) |
| Q16 | Kalau memakai aplikasi seperti ini, apa yang paling membuatmu ragu? (bisa pilih lebih dari satu) | Takut bayar di muka ke orang yang belum kukenal; ragu apakah kakak tingkatnya benar-benar paham materinya; khawatir kakak tingkatnya tidak datang atau tidak jadi mengajar; khawatir soal keamanan saat bertemu tatap muka; khawatir data pribadiku disalahgunakan; tidak ada yang kuragukan; yang lain | Ya | Kekhawatiran Murid |
| Q17 | Ada hal lain yang ingin kamu sampaikan untuk AmiGrow? (Opsional) | Teks panjang | Tidak | Masukan terbuka |

Hasil yang lolos masuk ke [data](data.md) dengan label "Survei sendiri (sampel terbatas)". Jawaban Q3 menjadi bahan saran tag awal, dan Q6 serta Q13 menjadi masukan rentang tarif rekomendasi Feature 6 yang masih `[data dari survei]`.
