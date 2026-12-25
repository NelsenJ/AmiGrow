# Persona 2: Tentor

[Kembali ke README](../../README.md) | [Persona Flow](persona-flow.md)

## Profil
| Atribut | Isi |
|---|---|
| Peran | Tentor |
| Kriteria pembeda | Mahasiswa aktif (mulai semester 2, setelah nilai mata kuliahnya keluar) yang lulus mata kuliah yang diajarkan dengan nilai B+/A |
| Mode kelas | Online; tatap muka bila satu universitas atau kota kampus dengan murid |
| Konteks | Umumnya anak kos atau jauh dari orang tua, uang saku terbatas |

## Pain Point, Kebutuhan, dan Bukti Data
| Pain point | Kebutuhan | Bukti data |
|---|---|---|
| Uang saku terbatas, butuh penghasilan tambahan (terutama anak kos atau yang jauh dari orang tua) | Sumber penghasilan tambahan dengan tarif yang ditentukan sendiri | [Jumlah mahasiswa](../data/data.md#jumlah-mahasiswa): Nasional, jumlah mahasiswa<br>[Mahasiswa kuliah sambil bekerja](../data/data.md#mahasiswa-kuliah-sambil-bekerja), [Pengeluaran mahasiswa](../data/data.md#pengeluaran-mahasiswa): Lokal (DIY) |
| Pekerjaan paruh waktu umum kaku dan bentrok dengan jadwal kuliah | Jadwal mengajar yang fleksibel dan diatur sendiri | [Mahasiswa kuliah sambil bekerja](../data/data.md#mahasiswa-kuliah-sambil-bekerja), [Mahasiswa pekerja dan les privat](../data/data.md#mahasiswa-pekerja-dan-les-privat): Lokal, kualitatif |
| Mengajar teman secara informal tidak terstruktur: sulit cari murid, tarif tidak jelas, pembayaran tidak aman | Wadah untuk menemukan murid, tarif yang jelas, dan pembayaran yang terjamin | [Mahasiswa kuliah sambil bekerja](../data/data.md#mahasiswa-kuliah-sambil-bekerja): Lokal, 9,30% mahasiswa yang bekerja mengajar kursus<br>[Mahasiswa pekerja dan les privat](../data/data.md#mahasiswa-pekerja-dan-les-privat): Contoh pasar, honor tutor<br>[Survei AmiGrow](../data/data.md#survei-amigrow): Survei sendiri, dari 19 orang yang pernah mengajar, 13 selalu gratis, 6 merasa tarif tidak jelas, 3 sulit cari murid, dan 1 pembayarannya tidak pasti |

## Kekhawatiran
Kekhawatiran bukan pain point awal, melainkan alasan tentor ragu bergabung di AmiGrow.

| Kekhawatiran | Fitur penjawab |
|---|---|
| Ragu membuka data pribadi (KTM, KHS, IPK) saat verifikasi | [Feature 2](../features/verifikasi-tentor.md) |
| Proses pendaftaran dan verifikasi terasa panjang dan melelahkan | [Feature 6](../features/daftar-tentor.md) |


## Fitur Terkait
Pemetaan mengikuti tabel Pain Point dan Kekhawatiran di atas.

- [Feature 1: Profil Akademik Tentor](../features/profil-tentor.md)
- [Feature 2: Verifikasi Berlapis & Privasi Aman](../features/verifikasi-tentor.md)
- [Feature 3: Sistem Escrow (Rekening Bersama)](../features/pemesanan-pembayaran.md)
- [Feature 4: Pembelajaran Hybrid & Keamanan Offline](../features/kelas-online-tatap-muka.md)
- [Feature 5: Chat Anti-Bypass](../features/chat.md)
- [Feature 6: Onboarding Tentor Low-Friction](../features/daftar-tentor.md)
- [Feature 7: Trust Signals pada Kartu Profil](../features/ulasan-kepercayaan.md)
- [Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)](../features/komplain-refund.md)
- [Feature 9: Kelas Kelompok](../features/kelas-kelompok.md)

## User Flow
- [Daftar & Masuk](persona-flow.md#daftar--masuk)
- [Tentor: Onboarding](persona-flow.md#tentor-onboarding)
- [Tentor: Verifikasi](persona-flow.md#tentor-verifikasi)
- [Tentor: Kelola Kelas & Tag](persona-flow.md#tentor-kelola-kelas--tag)
- [Tentor: Kelola Jadwal](persona-flow.md#tentor-kelola-jadwal)
- [Tentor: Permintaan Pesanan & Pencairan](persona-flow.md#tentor-permintaan-pesanan--pencairan)
- [Jadwal Ulang](persona-flow.md#jadwal-ulang)
- [Komplain & Refund](persona-flow.md#komplain--refund)
