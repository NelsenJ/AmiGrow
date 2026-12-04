# D3: Sebaran Perguruan Tinggi dan Mahasiswa per Provinsi

[Kembali ke README](../README.md)

| | |
|---|---|
| Membuktikan | Sebaran kampus dan mahasiswa tidak merata, sehingga mahasiswa di wilayah dengan sedikit kampus punya pilihan tentor sekampus yang terbatas |
| Dipakai di | [Persona 3](../persona/persona3.md), pain point 1; Problem & Solution (sisi murid) |
| Cakupan | Nasional (BPS/PDDikti, 2024); tidak membuktikan kekurangan tentor |
| Status verifikasi | Belum diverifikasi manual |

## Data yang Dipakai
| Wilayah | Perguruan tinggi | Mahasiswa | Tahun | Sumber |
|---|---|---|---|---|
| Jawa Barat | 367 | 856.961 | 2024 | S1 |
| Jawa Timur | 344 | 947.251 | 2024 | S1 |
| DKI Jakarta | 250 | 768.603 | 2024 | S1 |
| Jawa Tengah | 241 | 678.569 | 2024 | S1 |
| Papua Tengah | 11 | 5.643 | 2024 | S1 |
| Kalimantan Utara | 9 | 14.859 | 2024 | S1 |
| Papua Pegunungan | 9 | 7.193 | 2024 | S1 |
| Papua Selatan | 8 | 16.391 | 2024 | S1 |

## Rumusan yang Boleh Ditulis
> Sebaran perguruan tinggi dan mahasiswa tidak merata antar provinsi, sementara data ketersediaan tentor lintas kampus tidak tersedia. (Jangan menulis bahwa wilayah tertentu pasti kekurangan tentor.)

## Disimpan, Tidak Dipakai
Data ini tidak hilang, hanya tidak dipakai di README dan persona.
- Jumlah dosen per provinsi dan rasio dosen terhadap mahasiswa (hitungan turunan, bukan angka resmi). Nasional: 249.375 dosen, rasio 1 : 34,0 (8.467.714 dibagi 249.375 adalah 33,96). Alasan tidak dipakai: dosen tidak otomatis tersedia sebagai tutor les, dan data tidak membedakan bidang keahlian.
- Banten: 102 PT, 8.923 dosen, 1.687.634 mahasiswa, rasio 1 : 189,1. Angka tidak wajar karena mahasiswa PTN di Banten tercatat 1.472.436; penyebabnya belum diketahui.
- Distribusi akreditasi BAN-PT (S2): Unggul 239, Baik Sekali 692, Baik 2.023, tidak terakreditasi 67 dari 3.953 PT; PTS Unggul 124 dan Baik 1.347 dari 2.661 PTS. Alasan tidak dipakai: tidak ada klaim persona yang bergantung pada akreditasi, dan cakupan 3.953 PT berbeda dengan 2.937 PT di BPS. Empat kategori itu berjumlah 3.021, jadi 932 PT berada di kategori lain.

## Tidak Ditemukan
- Rasio dosen terhadap mahasiswa per provinsi yang dipublikasikan resmi
- Distribusi akreditasi PT per provinsi (BAN-PT memakai wilayah LLDIKTI)
- Jumlah tentor atau kakak tingkat per kampus atau per provinsi

## Catatan Keterbatasan
- Jumlah PT besar tidak otomatis berarti banyak tentor, dan jumlah PT kecil tidak otomatis berarti kekurangan tentor.
- Jangan mencampur angka BPS (2.937 PT) dan BAN-PT (3.953 PT) dalam satu klaim.
- Data 2024 sudah berusia dua tahun.

## Cek Verifikasi
- [ ] Buka S1 dan cek angka provinsi yang dipakai
- [ ] Cek apakah tabel BPS 2025 sudah terbit
- [ ] Cari penyebab angka mahasiswa Banten (hanya bila Banten ingin dipakai)

## Daftar Sumber
- S1: https://www.bps.go.id/id/statistics-table/3/Y21kVGRHNXZVMEl3S3pCRlIyMHJRbnB1WkVZemR6MDkjMw==/-i-number-of-universities-sup-1--sup---lecturers--and-students--public-and-private--under-the-ministry-of-research--technology--and-high-education-ministry-of-education-and-culture-by-province--i---2024.html?year=2024
- S2: https://www.banpt.or.id/banpt2024/data-akreditasi/distribusi-peringkat-akreditasi/
