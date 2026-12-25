# Persona 1: Murid

[Kembali ke README](../../README.md) | [Persona Flow](persona-flow.md)

## Profil
| Atribut | Isi |
|---|---|
| Peran | Murid |
| Kriteria pembeda | Mahasiswa D3, S1, atau S2 yang butuh bantuan belajar mata kuliah tertentu |
| Mode kelas | Online; tatap muka bila tentor satu universitas atau kota kampus (dipilih lewat filter) |
| Konteks | Umumnya semester awal, budget terbatas, sering mendesak menjelang UTS/UAS; tentor sekampus untuk mata kuliah tertentu bisa sulit ditemukan, sehingga mencari tentor dari kampus lain |

## Pain Point, Kebutuhan, dan Bukti Data
| Pain point | Kebutuhan | Bukti data |
|---|---|---|
| Sulit memahami materi mata kuliah tertentu | Bantuan belajar yang spesifik per mata kuliah dari mahasiswa yang sudah lulus mata kuliah itu | [Kesulitan akademik](../data/data.md#kesulitan-akademik): Lokal, kualitatif<br>[Mahasiswa putus kuliah](../data/data.md#mahasiswa-putus-kuliah): Nasional, dampak kesulitan akademik |
| Les privat di platform yang ada terlalu mahal | Tentor sesama mahasiswa dengan tarif terjangkau yang pernah mengambil mata kuliah serupa | [Tarif les](../data/data.md#tarif-les): Contoh pasar, Rp102.000 sampai Rp239.000 per jam<br>[Survei AmiGrow](../data/data.md#survei-amigrow): Survei sendiri, 27 dari 40 orang yang memilih rentang harga menganggap wajar di bawah Rp50.000 per jam |
| Tentor sekampus untuk mata kuliah tertentu sulit ditemukan | Menemukan tentor dari kampus lain untuk mata kuliah yang setara | [Akses internet](../data/data.md#akses-internet): Nasional, akses internet<br>[Survei AmiGrow](../data/data.md#survei-amigrow): Survei sendiri, 50,9% sulit menemukan kakak tingkat yang bisa membantu |

## Kekhawatiran
Kekhawatiran bukan pain point awal, melainkan alasan murid ragu memakai AmiGrow. Data pendukung: [Survei AmiGrow](../data/data.md#survei-amigrow): Survei sendiri, 63,2% ragu dengan kemampuan kakak tingkat, 42,1% takut bayar di muka, 40,4% khawatir data pribadi, 38,6% khawatir tentor tidak datang, dan 35,1% khawatir soal keamanan tatap muka. Tidak ada sesi perkenalan atau trial, sehingga sinyal kepercayaan bertumpu pada escrow, lencana, ulasan, dan garansi sesi pengganti.

| Kekhawatiran | Fitur penjawab |
|---|---|
| Takut bayar di muka: risiko penipuan atau tentor tidak hadir | [Feature 3](../features/pemesanan-pembayaran.md), [Feature 8](../features/komplain-refund.md) |
| Ragu dengan kualitas dan kredibilitas tentor, terutama dari kampus lain yang tidak dikenal | [Feature 1](../features/profil-tentor.md), [Feature 7](../features/ulasan-kepercayaan.md), [Feature 8](../features/komplain-refund.md) (garansi) |
| Khawatir soal keamanan saat bertemu tatap muka | [Feature 4](../features/kelas-online-tatap-muka.md) |


## Fitur Terkait
Pemetaan mengikuti tabel Pain Point dan Kekhawatiran di atas.

- [Feature 1: Profil Akademik Tentor](../features/profil-tentor.md)
- [Feature 3: Sistem Escrow (Rekening Bersama)](../features/pemesanan-pembayaran.md)
- [Feature 4: Pembelajaran Hybrid & Keamanan Offline](../features/kelas-online-tatap-muka.md)
- [Feature 5: Chat Anti-Bypass](../features/chat.md)
- [Feature 7: Trust Signals pada Kartu Profil](../features/ulasan-kepercayaan.md)
- [Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)](../features/komplain-refund.md)
- [Feature 9: Kelas Kelompok](../features/kelas-kelompok.md)

## User Flow
- [Daftar & Masuk](persona-flow.md#daftar--masuk)
- [Murid: Cari Tutor](persona-flow.md#murid-cari-tutor)
- [Murid: Memesan Sesi](persona-flow.md#murid-memesan-sesi)
- [Murid: Kelas & Konfirmasi](persona-flow.md#murid-kelas--konfirmasi)
- [Murid: Pesan Lagi](persona-flow.md#murid-pesan-lagi)
- [Murid: Kelas Kelompok](persona-flow.md#murid-kelas-kelompok)
- [Jadwal Ulang](persona-flow.md#jadwal-ulang)
- [Komplain & Refund](persona-flow.md#komplain--refund)
