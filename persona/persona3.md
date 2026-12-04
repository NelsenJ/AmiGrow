# Persona 3: Murid Lintas Kampus (Online)

[Kembali ke README](../README.md) | [Persona Flow](persona-flow.md)

## Profil
| Atribut | Isi |
|---|---|
| Peran | Murid |
| Kriteria pembeda | Tentor yang dibutuhkan berasal dari kampus lain |
| Mode kelas | Online saja |
| Konteks | Kampusnya kurang punya akses ke tentor atau kakak tingkat yang pas, sehingga belajar lewat kelas online |

## Pain Point, Kebutuhan, dan Bukti Data
| Pain point | Kebutuhan | Bukti data |
|---|---|---|
| Kampusnya kurang punya akses ke tentor atau kakak tingkat yang pas untuk mata kuliah tertentu | Menemukan tentor dari kampus lain untuk mata kuliah yang setara | [D3](../data/data3.md) (sebaran kampus, Nasional), [D8](../data/data8.md), [D10](../data/data10.md): tidak langsung membuktikan akses tentor |

**Ringkasan bukti**
- Sebaran perguruan tinggi tidak merata (2024): Jawa Barat 367 PT, Jawa Timur 344, DKI Jakarta 250, Jawa Tengah 241, sedangkan Kalimantan Utara 9 PT, Papua Selatan 8, Papua Tengah 11, dan Papua Pegunungan 9.
- Sebuah studi (UII) menyebut kesulitan menemukan tutor les privat yang sesuai di beberapa daerah, tetapi tidak khusus mahasiswa.
- Penetrasi internet 2025 terendah di Sulawesi Barat (53,03%) dan Papua Pegunungan (57,50%), sedangkan DKI Jakarta 91,35%. Wilayah berkoneksi lemah menghadapi hambatan tambahan untuk kelas online.
- Tidak ditemukan: jumlah tentor atau kakak tingkat per kampus atau provinsi. Rumusan aman: sebaran kampus dan mahasiswa tidak merata, sementara data ketersediaan tentor lintas kampus tidak tersedia.

## Kekhawatiran (Draf)
Kekhawatiran bukan pain point awal, melainkan alasan murid ragu belajar dengan tentor yang tidak dikenal. Status semua baris: hipotesis. Bukti pendekatan ada di bawah tabel; validasi lewat survei kecil bila diperlukan. Tidak ada sesi perkenalan atau trial, sehingga sinyal kepercayaan bertumpu pada escrow, lencana, dan ulasan.

| Kekhawatiran | Fitur penjawab |
|---|---|
| Sulit menilai kredibilitas tentor dari kampus lain yang tidak dikenal | [Feature 1](../features/feature1.md), [Feature 7](../features/feature7.md) |
| Takut bayar di muka ke orang asing: risiko penipuan atau tentor tidak hadir | [Feature 3](../features/feature3.md), [Feature 8](../features/feature8.md) |

**Bukti pendekatan ([D9](../data/data9.md)):** Indonesia Anti-Scam Centre menerima 608.167 laporan penipuan transaksi keuangan pada 22 November 2024 sampai 30 Juni 2026 (semua modus, bukan khusus les privat). Survei kekhawatiran bayar di muka untuk les privat, dampak escrow, dan kredibilitas tutor tidak dikenal tidak ditemukan.

## Fitur Terkait
Pemetaan mengikuti tabel Pain Point dan Kekhawatiran di atas.

- [Feature 1: Profil Akademik Tentor](../features/feature1.md)
- [Feature 3: Sistem Escrow (Rekening Bersama)](../features/feature3.md)
- [Feature 4: Pembelajaran Hybrid & Keamanan Offline](../features/feature4.md)
- [Feature 5: Chat Anti-Bypass](../features/feature5.md)
- [Feature 7: Trust Signals pada Kartu Profil](../features/feature7.md)
- [Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)](../features/feature8.md)

## User Flow
- [Murid Lintas Kampus: Cari & Booking](persona-flow.md#murid-lintas-kampus-cari--booking)
