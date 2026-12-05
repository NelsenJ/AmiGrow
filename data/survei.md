# Survei

[Kembali ke README](../README.md#data-pendukung)

Pertanyaan singkat untuk mengisi bukti yang tidak ada di data publik. Status: belum dilakukan.

- Responden: mahasiswa D3, S1, S2. Jumlah, kanal sebar, dan tenggat: `[belum ditentukan]`.
- Profil (filter saja): jenjang, semester, provinsi, jenis kampus (negeri atau swasta). MUST NOT meminta nama atau kontak. [Asumsi]
- Hasil MUST ditulis dengan jumlah responden dan tanggal survei, dan MUST NOT ditulis sebagai data nasional.

| No | Pertanyaan | Jawaban | Membuktikan |
|---|---|---|---|
| Q1 | Mata kuliah apa yang paling sulit bagimu? | Isian singkat | Persona 1; bahan kategori mata kuliah |
| Q2 | Pernah mengulang mata kuliah? | Ya atau tidak | Seberapa umum kesulitan akademik |
| Q3 | Untuk mata kuliah itu, kamu biasanya minta bantuan ke siapa? | Teman sekelas, kakak tingkat, les atau bimbel, YouTube atau AI, tidak ada | Akses ke bantuan (Persona 3); alternatif yang ada |
| Q4 | Pernah membayar les atau tutor untuk mata kuliah? Berapa biayanya per sesi? | Ya atau tidak; rentang | Pemakaian dan biaya (Persona 1) |
| Q5 | Jika ya: seberapa sesuai dengan materi di kampusmu? | Skala 1 sampai 5 | "Tidak sesuai kurikulum kampus" (Persona 1) |
| Q6 | Berapa tarif per 60 menit dengan kakak tingkat yang menurutmu wajar? | Rentang | Tarif sisi murid (Feature 6) |
| Q7 | Berapa uang saku atau pengeluaran bulananmu, dan kamu tinggal di mana? | Rentang; kos, keluarga, asrama | Kemampuan bayar; perantau (Persona 2) |
| Q8 | Apakah kamu bekerja selain kuliah, dan pernah bentrok dengan jadwal kuliah? | Tidak, paruh waktu, freelance, penuh; ya atau tidak | Persona 2, pain point 1 dan 2 |
| Q9 | Pernah mengajar teman atau adik tingkat dengan bayaran? Kesulitan apa yang kamu alami? | Ya atau tidak; sulit cari murid, tarif tidak jelas, pembayaran tidak aman, tidak ada | Persona 2, pain point 3 |
| Q10 | Jika ya atau mau mengajar: tarif minimal per 60 menit yang akan kamu terima? | Rentang | Tarif sisi tentor (Feature 6) |
| Q11 | Apakah koneksi di tempat tinggalmu cukup stabil untuk video call 60 menit? Perangkat utamamu? | Ya, kadang, tidak; HP atau laptop | Platform mobile; Persona 3 |

## Hipotesis Kekhawatiran (Opsional)

Fiturnya sudah menjawab ketiganya, jadi cukup diuji di uji kegunaan 5 mahasiswa yang direncanakan di README. Bila lewat survei, satu pertanyaan per butir, skala 1 sampai 5.

| No | Pertanyaan | Persona |
|---|---|---|
| K1 | Seberapa nyaman membayar di muka ke tutor yang belum dikenal? Apakah dana yang ditahan sampai kelas selesai menambah rasa percaya? | 1 dan 3 |
| K2 | Seberapa nyaman mengunggah KTM atau KHS untuk verifikasi tentor? | 2 |
| K3 | Seberapa aman bertemu tutor sekampus di area publik kampus? | 1 |

Hasil yang lolos masuk ke [data](data.md) dengan label "Survei sendiri (sampel terbatas)". Jawaban Q1 menjadi bahan Daftar kategori mata kuliah di README, dan Q6 dan Q10 menjadi masukan rentang tarif Feature 6, yang keduanya masih `[belum ditentukan]`.
