# Persona 1: Murid

[Kembali ke README](../README.md) | [Persona Flow](persona-flow.md)

## Profil
| Atribut | Isi |
|---|---|
| Peran | Murid |
| Kriteria pembeda | Mahasiswa D3, S1, atau S2 yang butuh bantuan belajar mata kuliah tertentu |
| Mode kelas | Online; offline bila tentor satu universitas atau kota kampus (dipilih lewat filter) |
| Konteks | Umumnya semester awal, budget terbatas, sering mendesak menjelang UTS/UAS; tentor sekampus untuk mata kuliah tertentu bisa sulit ditemukan, sehingga mencari tentor dari kampus lain |

## Pain Point, Kebutuhan, dan Bukti Data
| Pain point | Kebutuhan | Bukti data |
|---|---|---|
| Sulit memahami materi mata kuliah tertentu | Bantuan belajar yang spesifik per mata kuliah dari mahasiswa yang sudah lulus mata kuliah itu | [Kesulitan akademik](../data/data.md#kesulitan-akademik): Lokal, kualitatif<br>[Mahasiswa putus kuliah](../data/data.md#mahasiswa-putus-kuliah): Nasional, dampak kesulitan akademik<br>Data Nasional: [belum ditemukan] |
| Bimbel dan les privat mahal serta tidak sesuai kurikulum kampus | Tentor sesama mahasiswa dengan tarif terjangkau yang pernah mengambil mata kuliah serupa | [Tarif les](../data/data.md#tarif-les): Contoh pasar<br>Bukti ketidaksesuaian kurikulum kampus: [belum ditemukan] |
| Tentor sekampus untuk mata kuliah tertentu sulit ditemukan | Menemukan tentor dari kampus lain untuk mata kuliah yang setara | [Akses internet](../data/data.md#akses-internet): Nasional, akses internet<br>Akses tentor: [belum ditemukan] |

## Kekhawatiran
Kekhawatiran bukan pain point awal, melainkan alasan murid ragu memakai AmiGrow. Data pendukung: [belum ditemukan]. Tidak ada sesi perkenalan atau trial, sehingga sinyal kepercayaan bertumpu pada escrow, lencana, dan ulasan.

| Kekhawatiran | Fitur penjawab |
|---|---|
| Takut bayar di muka: risiko penipuan atau tentor tidak hadir | [Feature 3](../features/feature3.md), [Feature 8](../features/feature8.md) |
| Ragu dengan kualitas dan kredibilitas tentor, terutama dari kampus lain yang tidak dikenal | [Feature 1](../features/feature1.md), [Feature 7](../features/feature7.md) |
| Khawatir soal keamanan saat bertemu tatap muka | [Feature 4](../features/feature4.md) |


## Fitur Terkait
Pemetaan mengikuti tabel Pain Point dan Kekhawatiran di atas.

- [Feature 1: Profil Akademik Tentor](../features/feature1.md)
- [Feature 3: Sistem Escrow (Rekening Bersama)](../features/feature3.md)
- [Feature 4: Pembelajaran Hybrid & Keamanan Offline](../features/feature4.md)
- [Feature 5: Chat Anti-Bypass](../features/feature5.md)
- [Feature 7: Trust Signals pada Kartu Profil](../features/feature7.md)
- [Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)](../features/feature8.md)

## User Flow
- [Daftar & Masuk](persona-flow.md#daftar--masuk)
- [Murid: Cari Tutor](persona-flow.md#murid-cari-tutor)
- [Murid: Memesan Sesi](persona-flow.md#murid-memesan-sesi)
- [Murid: Kelas & Konfirmasi](persona-flow.md#murid-kelas--konfirmasi)
- [Murid: Pesan Lagi](persona-flow.md#murid-pesan-lagi)
- [Jadwal Ulang](persona-flow.md#jadwal-ulang)
- [Komplain & Refund](persona-flow.md#komplain--refund)
