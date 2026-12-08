# Survei

[Kembali ke README](../README.md#data-pendukung)

Pertanyaan singkat untuk mengisi bukti yang tidak ada di data publik. Status: belum dilakukan.

- Responden: mahasiswa D3, S1, S2 dari berbagai kota atau provinsi, sebisanya; target sekitar 100 atau lebih. Kanal sebar dan tenggat: `[belum ditentukan]`.
- MUST NOT meminta nama atau kontak responden. [Asumsi]
- Hasil MUST ditulis dengan jumlah responden dan tanggal survei, dan MUST NOT ditulis sebagai data nasional.
- Baris bertanda ↳ hanya muncul bila jawaban sebelumnya sesuai.

| No | Pertanyaan | Pilihan jawaban | Membuktikan |
|---|---|---|---|
| Profil | Jenjang kuliah? Sekarang semester berapa? Kampusmu di provinsi mana? | D3, S1, S2; semester 1 sampai 2, 3 sampai 4, 5 sampai 6, 7 atau lebih; daftar provinsi | Filter; semester untuk klaim "dua tahun pertama"; provinsi untuk sebaran responden |
| Q1 | Semester ini, ada berapa mata kuliah yang bikin kamu pusing? | 0; 1 sampai 2; 3 sampai 4; 5 atau lebih | Persona 1: sulit memahami materi |
| ↳ Q1b | Mata kuliah apa yang paling bikin pusing? (boleh dilewati) | Ketik singkat | Bahan Daftar kategori mata kuliah |
| Q2 | Kalau lagi bingung, biasanya kamu minta tolong ke siapa? (boleh lebih dari satu) | Teman sekelas; kakak tingkat; dosen atau asisten; les atau bimbel; YouTube atau AI; tidak minta tolong | Alternatif yang ada; akses ke bantuan |
| Q3 | Seberapa susah mencari kakak tingkat di kampusmu yang bisa bantu mata kuliah sulit? | 1 (gampang) sampai 5 (susah) | Persona 3: tentor sekampus sulit ditemukan |
| Q4 | Pernah bayar les atau tutor untuk mata kuliah? | Pernah; belum pernah | Pemakaian les (Persona 1) |
| ↳ Q5 | Materi les-nya nyambung dengan mata kuliah di kampusmu? | 1 (tidak nyambung) sampai 5 (sangat nyambung) | Persona 1: tidak sesuai kurikulum kampus |
| Q6 | Menurutmu, tarif berapa yang pas untuk belajar 1 jam bareng kakak tingkat? | Kurang dari Rp25 ribu; Rp25 sampai 50 ribu; Rp50 sampai 75 ribu; Rp75 sampai 100 ribu; lebih dari Rp100 ribu; tidak mau bayar | Tarif sisi murid (Feature 6) |
| Q7 | Apakah kamu kuliah sambil bekerja? | Tidak bekerja; bekerja, jadwalnya aman; bekerja, pernah bentrok dengan jadwal kuliah | Persona 2: pain point 1 dan 2 |
| Q8 | Pernah mengajar teman atau adik tingkat dengan dibayar? | Pernah; belum, tapi mau; belum dan tidak mau | Persona 2: pengalaman dan minat mengajar |
| ↳ Q8b | Apa kesulitannya? (boleh lebih dari satu) | Sulit cari murid; tarif tidak jelas; pembayaran tidak aman; tidak ada kesulitan | Persona 2: pain point 3 |
| ↳ Q9 | Berapa tarif terendah untuk mengajar 1 jam? | Rentang yang sama dengan Q6 | Tarif sisi tentor (Feature 6) |
| Q10 | Kalau kakak tingkatnya dari kampus lain di kotamu, mau belajar tatap muka? | Ya, di kampusku saja; ya, di kampus mana pun; tidak, lebih suka online | Aturan tatap muka satu kota (Feature 4) |
| Q11 | Jika ada aplikasi yang mempertemukanmu dengan kakak tingkat yang sudah lulus mata kuliah yang sama (berbayar), seberapa mungkin kamu mencobanya? | 1 (tidak mungkin) sampai 5 (sangat mungkin) | Minat memakai; jawaban hipotetis, bukan prediksi pemakaian |
| K1 | Seberapa nyaman bayar di muka ke orang yang belum kamu kenal? | 1 (tidak nyaman) sampai 5 (sangat nyaman) | Kekhawatiran Persona 1 dan 3 |
| K2 | Kalau kamu jadi pengajar, seberapa nyaman mengunggah KTM atau KHS untuk verifikasi? | 1 sampai 5 | Kekhawatiran Persona 2 |
| K3 | Seberapa aman bertemu orang yang belum kamu kenal di area publik kampus? | 1 (tidak aman) sampai 5 (sangat aman) | Kekhawatiran Persona 1 |

Hasil yang lolos masuk ke [data](data.md) dengan label "Survei sendiri (sampel terbatas)". Jawaban Q1b menjadi bahan Daftar kategori mata kuliah di README, dan Q6 serta Q9 menjadi masukan rentang tarif Feature 6; keduanya masih `[belum ditentukan]`.
