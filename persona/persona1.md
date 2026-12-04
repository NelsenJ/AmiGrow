# Persona 1: Murid (Satu Kampus)

[Kembali ke README](../README.md) | [Persona Flow](persona-flow.md)

## Profil
| Atribut | Isi |
|---|---|
| Peran | Murid |
| Kriteria pembeda | Tentor yang dibutuhkan tersedia di kampus yang sama |
| Mode kelas | Online atau tatap muka (murid bebas memilih) |
| Konteks | Umumnya semester awal, budget terbatas, sering mendesak menjelang UTS/UAS |

## Pain Point, Kebutuhan, dan Bukti Data
| Pain point | Kebutuhan | Bukti data |
|---|---|---|
| Sulit memahami materi mata kuliah tertentu | Bantuan belajar yang spesifik per mata kuliah dari mahasiswa yang sudah lulus mata kuliah itu | [D1](../data/data1.md): Lokal dan Pendekatan; data nasional tidak ditemukan |
| Bimbel dan les privat mahal serta tidak sesuai kurikulum kampus | Tentor sesama mahasiswa dengan tarif terjangkau yang pernah mengambil mata kuliah serupa | [D2](../data/data2.md): Contoh pasar; bagian "tidak sesuai kurikulum kampus" belum ada buktinya |

**Ringkasan bukti**
- Pain point 1: studi lokal di FK Universitas Pattimura (2022) menemukan mahasiswa ber-IPK rendah kesulitan memahami materi. Satu angka pendekatan: 4,3% mahasiswa bidang kesehatan putus studi pada 2019.
- Pain point 2: contoh tarif les privat kuliah di platform Rp102.000 sampai Rp239.000 per jam (2026); tarif sesi tunggal terendah Rp126.000. Hitungan ilustratif: satu jam les sekitar 4% dari rata-rata pengeluaran bulanan mahasiswa DIY ([D7](../data/data7.md)).

## Kekhawatiran (Draf)
Kekhawatiran bukan pain point awal, melainkan alasan murid ragu memakai AmiGrow. Status semua baris: hipotesis. Bukti pendekatan ada di bawah tabel; validasi lewat survei kecil bila diperlukan.

| Kekhawatiran | Fitur penjawab |
|---|---|
| Takut bayar di muka: risiko penipuan atau tentor tidak hadir | [Feature 3](../features/feature3.md), [Feature 8](../features/feature8.md) |
| Ragu dengan kualitas dan kredibilitas tentor | [Feature 7](../features/feature7.md) |
| Khawatir soal keamanan saat bertemu tatap muka | [Feature 4](../features/feature4.md) |

**Bukti pendekatan ([D9](../data/data9.md)):** Indonesia Anti-Scam Centre menerima 608.167 laporan penipuan transaksi keuangan pada 22 November 2024 sampai 30 Juni 2026 (semua modus, bukan khusus les privat). Survei khusus kekhawatiran bayar di muka untuk les privat, dampak escrow, dan keamanan tatap muka tidak ditemukan atau tidak dicari.

## Fitur Terkait
Pemetaan mengikuti tabel Pain Point dan Kekhawatiran di atas.

- [Feature 1: Profil Akademik Tentor](../features/feature1.md)
- [Feature 3: Sistem Escrow (Rekening Bersama)](../features/feature3.md)
- [Feature 4: Pembelajaran Hybrid & Keamanan Offline](../features/feature4.md)
- [Feature 5: Chat Anti-Bypass](../features/feature5.md)
- [Feature 7: Trust Signals pada Kartu Profil](../features/feature7.md)
- [Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)](../features/feature8.md)

## User Flow
- [Murid: Cari & Booking](persona-flow.md#murid-cari--booking)
