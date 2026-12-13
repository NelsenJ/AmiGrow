# Survei

[Kembali ke README](../README.md#data-pendukung)

Pertanyaan singkat untuk mengisi bukti yang tidak ada di data publik. Disalin dari Google Form "Survei AmiGrow" (6 bagian). Status: belum disebar.

## Pelaksanaan
- Responden: mahasiswa D3, S1, S2 dari berbagai kota atau provinsi, sebisanya; target sekitar 100 atau lebih. Kanal sebar dan tenggat: `[belum ditentukan]`.
- MUST NOT meminta nama atau kontak responden. [Asumsi]
- Hasil MUST ditulis dengan jumlah responden dan tanggal survei, dan MUST NOT ditulis sebagai data nasional.
- Skala 1 sampai 5 diberi label di kedua ujung, dengan angka 5 selalu sisi positif.
- Rentang rupiah selalu per 1 jam.

## Teks Form
- **Judul:** Survei AmiGrow
- **Pembuka:** Haloooo! Kami sedang mengembangkan aplikasi bernama AmiGrow yang mempertemukan mahasiswa dengan kakak tingkat yang sudah lulus mata kuliah yang sama, untuk belajar bersama. Survei ini dapat membantu kami memahami kebutuhan belajarmu. Jawabanmu akan sangat kami apresiasi dan sangat membantu kami. Tidak ada jawaban benar atau salah, dan jawabanmu hanya dipakai untuk pengembangan AmiGrow.
- **Penutup (di bagian 6):** Terima kasih sudah mengisi!

## Pertanyaan

### Bagian 2: Tentang kamu
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| P1 | Kamu kuliah di jenjang apa? | D3/D4; S1; S2/S3; yang lain | Filter |
| P2 | Sekarang kamu semester berapa? | Semester 1 atau 2; 3 atau 4; 5 atau 6; 7 atau 8; semester 9 ke atas | Filter; klaim kesulitan di awal kuliah |
| P3 | Kampusmu ada di provinsi mana? | Daftar 38 provinsi | Sebaran responden |

### Bagian 3: Pengalaman belajarmu
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q1 | Berapa banyak mata kuliah yang kamu ambil semester ini? (isi angka saja) | Isian angka | Pembanding untuk Q2 |
| Q2 | Semester ini, berapa banyak mata kuliahmu yang terasa sulit dipahami? | 0; 1; 2; 3; yang lain | Persona 1: sulit memahami materi |
| Q3 | Mata kuliah apa yang paling sulit bagimu? (opsional) | Ketik singkat | Bahan Daftar kategori mata kuliah |
| Q4 | Saat sulit memahami materi, kamu biasanya mencari bantuan dari mana? Pilih semua yang sesuai. | AI (ChatGPT, Gemini, Claude, dll.); video belajar (YouTube, TikTok, Instagram); teman sekelas; kakak tingkat; dosen; asdos (asisten dosen); les atau bimbel; belajar sendiri (buku, modul, catatan); yang lain | Alternatif yang ada; akses ke bantuan |
| Q5 | Seberapa mudah bagimu menemukan kakak tingkat di kampus yang bisa membantumu memahami materi kuliah? | 1 (sangat sulit) sampai 5 (sangat mudah) | Persona 1: tentor sekampus sulit ditemukan |

### Bagian 4: Pengalaman dengan les atau tutor
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q6 | Pernahkah kamu membayar les atau tutor untuk mata kuliah? | Pernah; belum pernah | Pemakaian les (Persona 1) |
| Q7 | Seberapa sesuai materi yang diajarkan di les atau tutor itu dengan mata kuliah di kampusmu? | 1 (tidak sesuai) sampai 5 (sangat sesuai) | Persona 1: tidak sesuai kurikulum kampus |
| Q8 | Berapa harga yang menurutmu wajar untuk belajar 1 jam bersama kakak tingkat? | Kurang dari Rp25.000; Rp25.000 sampai Rp49.000; Rp50.000 sampai Rp74.000; Rp75.000 sampai Rp99.000; Rp100.000 atau lebih; tidak yakin | Tarif sisi murid (Feature 6) |

### Bagian 5: Kalau kamu jadi pengajar
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q9 | Selain kuliah, apakah kamu bekerja (termasuk freelance atau paruh waktu)? | Ya, dan jadwalnya pernah bentrok dengan kuliah; ya, tapi jadwalnya aman; tidak bekerja; yang lain | Persona 2: pain point 1 dan 2 |
| Q10 | Pernahkah kamu dibayar untuk mengajar teman atau adik tingkat? | Pernah; belum, tapi mau; belum, dan tidak berminat; yang lain | Persona 2: pengalaman dan minat mengajar |
| Q11 | Jika pernah mengajar, kesulitan apa yang kamu alami? Pilih semua yang sesuai. | Sulit cari murid; tarif tidak jelas atau sulit ditentukan; pembayaran tidak pasti atau sering tertunda; jadwal sulit diatur; tidak ada kesulitan; yang lain | Persona 2: pain point 3 |
| Q12 | Berapa tarif minimal per jam yang menurutmu layak untuk mengajar? | Kurang dari Rp25.000; Rp25.000 sampai Rp49.000; Rp50.000 sampai Rp74.000; Rp75.000 sampai Rp99.000; Rp100.000 atau lebih; tidak yakin | Tarif sisi tentor (Feature 6) |

### Bagian 6: Pendapatmu tentang AmiGrow
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q13 | Kalau kakak tingkat yang membantumu berasal dari kampus lain di kotamu, apakah kamu bersedia belajar tatap muka? | Bersedia, tapi hanya di kampusku; bersedia, di kampusku atau di kampusnya; bersedia, di tempat yang disepakati bersama (misalnya kafe); tidak, saya lebih suka online; yang lain | Aturan tatap muka satu kota (Feature 4) |
| Q14 | Bayangkan ada aplikasi yang mempertemukanmu dengan kakak tingkat yang sudah lulus mata kuliah yang sedang kamu ambil, untuk belajar bersama secara berbayar. Seberapa mungkin kamu mencobanya? | 1 (sangat tidak mungkin) sampai 5 (sangat mungkin) | Minat memakai; jawaban hipotetis, bukan prediksi pemakaian |
| Q15 | Kalau memakai aplikasi seperti ini, apa yang paling membuatmu ragu? | Takut bayar di muka ke orang yang belum kukenal; ragu apakah kakak tingkatnya benar-benar paham materinya; khawatir kakak tingkatnya tidak datang atau tidak jadi mengajar; khawatir soal keamanan saat bertemu tatap muka; khawatir data pribadiku disalahgunakan; tidak ada yang kuragukan; yang lain | Kekhawatiran Murid |
| Q16 | Ada hal lain yang ingin kamu sampaikan untuk AmiGrow? (opsional) | Teks panjang | Masukan terbuka |

Hasil yang lolos masuk ke [data](data.md) dengan label "Survei sendiri (sampel terbatas)". Jawaban Q3 menjadi bahan Daftar kategori mata kuliah di README, dan Q8 serta Q12 menjadi masukan rentang tarif Feature 6; keduanya masih `[belum ditentukan]`.
