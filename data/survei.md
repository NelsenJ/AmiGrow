# Survei

[Kembali ke README](../README.md#data-pendukung)

Pertanyaan singkat untuk mengisi bukti yang tidak ada di data publik. Status: belum dilakukan.

## Pelaksanaan
- Responden: mahasiswa D3, S1, S2 dari berbagai kota atau provinsi, sebisanya; target sekitar 100 atau lebih. Kanal sebar dan tenggat: `[belum ditentukan]`.
- MUST NOT meminta nama atau kontak responden. [Asumsi]
- Hasil MUST ditulis dengan jumlah responden dan tanggal survei, dan MUST NOT ditulis sebagai data nasional.
- Semua pertanyaan wajib diisi, kecuali yang bertanda opsional. [Asumsi]
- Baris bertanda ↳ hanya muncul bila jawaban sebelumnya sesuai.
- Skala 1 sampai 5 selalu diberi label di kedua ujung. Rentang rupiah selalu per 1 jam.

## Teks Form
- **Judul:** Survei Cara Belajar Mahasiswa
- **Pembuka:** Halo! Kami sedang meneliti cara mahasiswa mencari bantuan belajar. Jawabanmu anonim, dan tidak ada jawaban yang benar atau salah.
- **Penutup:** Terima kasih sudah mengisi!

## Pertanyaan

### Bagian 1: Tentang kamu
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| P1 | Kamu kuliah di jenjang apa? | D3; S1; S2 | Filter |
| P2 | Sekarang kamu semester berapa? | Semester 1 atau 2; semester 3 atau 4; semester 5 atau 6; semester 7 atau lebih | Klaim kesulitan di dua tahun pertama |
| P3 | Kampusmu ada di provinsi mana? | Daftar provinsi | Sebaran responden |

### Bagian 2: Belajar di kampus
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q1 | Semester ini, berapa mata kuliahmu yang terasa sulit dipahami? | Tidak ada; 1 sampai 2; 3 sampai 4; 5 atau lebih | Persona 1: sulit memahami materi |
| ↳ Q1b | Mata kuliah apa yang paling sulit bagimu? (opsional) | Ketik singkat | Bahan Daftar kategori mata kuliah |
| Q2 | Saat sulit memahami materi, kamu biasanya minta bantuan ke siapa? Pilih semua yang sesuai. | Teman sekelas; kakak tingkat; dosen atau asisten dosen; les atau bimbel; YouTube atau aplikasi AI; tidak minta bantuan siapa pun | Alternatif yang ada; akses ke bantuan |
| Q3 | Seberapa susah menemukan kakak tingkat di kampusmu yang bisa membantu mata kuliah yang sulit? | 1 (sangat mudah) sampai 5 (sangat susah) | Persona 3: tentor sekampus sulit ditemukan |

### Bagian 3: Les dan tarif
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q4 | Pernahkah kamu membayar les atau tutor untuk mata kuliah? | Pernah; belum pernah | Pemakaian les (Persona 1) |
| ↳ Q5 | Seberapa cocok materi les atau tutor itu dengan mata kuliah di kampusmu? | 1 (tidak cocok sama sekali) sampai 5 (sangat cocok) | Persona 1: tidak sesuai kurikulum kampus |
| Q6 | Berapa harga yang menurutmu wajar untuk belajar 1 jam bersama kakak tingkat? | Kurang dari Rp25 ribu; Rp25 sampai 50 ribu; Rp50 sampai 75 ribu; Rp75 sampai 100 ribu; lebih dari Rp100 ribu; saya tidak mau membayar | Tarif sisi murid (Feature 6) |

### Bagian 4: Kuliah, kerja, dan mengajar
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q7 | Apakah kamu bekerja selain kuliah? | Tidak bekerja; bekerja, dan jadwal kerjaku tidak pernah bentrok dengan jadwal kuliah; bekerja, dan jadwal kerjaku pernah bentrok dengan jadwal kuliah | Persona 2: pain point 1 dan 2 |
| Q8 | Pernahkah kamu mengajar teman atau adik tingkat dan dibayar? | Pernah; belum pernah, tapi saya mau; belum pernah dan saya tidak mau | Persona 2: pengalaman dan minat mengajar |
| ↳ Q8b | Kesulitan apa yang kamu alami saat mengajar? Pilih semua yang sesuai. | Sulit mencari murid; tarifnya tidak jelas; pembayarannya tidak aman; tidak ada kesulitan | Persona 2: pain point 3 |
| ↳ Q9 | Berapa tarif terendah per 1 jam yang mau kamu terima untuk mengajar? | Kurang dari Rp25 ribu; Rp25 sampai 50 ribu; Rp50 sampai 75 ribu; Rp75 sampai 100 ribu; lebih dari Rp100 ribu | Tarif sisi tentor (Feature 6) |

### Bagian 5: Belajar dengan kakak tingkat
| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Q10 | Jika kakak tingkatnya dari kampus lain di kotamu, apakah kamu bersedia belajar tatap muka? | Bersedia, di kampusku saja; bersedia, di kampusku atau di kampusnya; tidak, saya lebih suka online | Aturan tatap muka satu kota (Feature 4) |
| Q11 | Bayangkan ada aplikasi yang mempertemukanmu dengan kakak tingkat yang sudah lulus mata kuliah yang sama, untuk belajar bersama dengan bayaran. Seberapa mungkin kamu mencobanya? | 1 (sangat tidak mungkin) sampai 5 (sangat mungkin) | Minat memakai; jawaban hipotetis, bukan prediksi pemakaian |

### Bagian 6: Rasa aman dan nyaman
Pengantar: Untuk tiga pertanyaan terakhir, pilih angka 1 sampai 5.

| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| K1 | Seberapa nyaman kamu membayar di muka untuk belajar dengan orang yang belum kamu kenal? | 1 (sangat tidak nyaman) sampai 5 (sangat nyaman) | Kekhawatiran Persona 1 dan 3 |
| K2 | Bayangkan kamu menjadi pengajar. Seberapa nyaman kamu mengunggah KTM atau KHS untuk verifikasi? | 1 (sangat tidak nyaman) sampai 5 (sangat nyaman) | Kekhawatiran Persona 2 |
| K3 | Seberapa aman kamu merasa bertemu orang yang belum kamu kenal di area publik kampus? | 1 (sangat tidak aman) sampai 5 (sangat aman) | Kekhawatiran Persona 1 |

Hasil yang lolos masuk ke [data](data.md) dengan label "Survei sendiri (sampel terbatas)". Jawaban Q1b menjadi bahan Daftar kategori mata kuliah di README, dan Q6 serta Q9 menjadi masukan rentang tarif Feature 6; keduanya masih `[belum ditentukan]`.