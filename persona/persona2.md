# Persona 2: Tentor

[Kembali ke README](../README.md) | [Persona Flow](persona-flow.md)

## Profil
| Atribut | Isi |
|---|---|
| Peran | Tentor |
| Kriteria pembeda | Mahasiswa semester 3 ke atas yang lulus mata kuliah yang diajarkan dengan nilai B+/A |
| Mode kelas | Online atau tatap muka (tatap muka bila satu kampus dengan murid) |
| Konteks | Umumnya anak kos atau jauh dari orang tua, uang saku terbatas |

## Pain Point, Kebutuhan, dan Bukti Data
| Pain point | Kebutuhan | Bukti data |
|---|---|---|
| Uang saku terbatas, butuh penghasilan tambahan (terutama anak kos atau yang jauh dari orang tua) | Sumber penghasilan tambahan dengan tarif yang ditentukan sendiri | [D4](../data/data4.md) (Nasional, ukuran pasar), [D5](../data/data5.md), [D6](../data/data6.md), [D7](../data/data7.md) (Lokal DIY/Yogyakarta); data nasional tidak ditemukan |
| Pekerjaan paruh waktu umum kaku dan bentrok dengan jadwal kuliah | Jadwal mengajar yang fleksibel dan diatur sendiri | [D5](../data/data5.md), [D8](../data/data8.md): Lokal, kualitatif |
| Mengajar teman secara informal tidak terstruktur: sulit cari murid, tarif tidak jelas, pembayaran tidak aman | Wadah untuk menemukan murid, tarif yang jelas, dan pembayaran yang terjamin | [D8](../data/data8.md): Lokal dan Contoh pasar; bagian "sulit cari murid" belum ada buktinya |

**Ringkasan bukti**
- Pain point 1: Indonesia punya 8.467.714 mahasiswa terdaftar pada 2.937 perguruan tinggi (2024). Survei lokal DIY dan Yogyakarta: lebih dari 25% kuliah sambil bekerja, 52,49% tinggal di kos, rata-rata pengeluaran Rp2.966.514 per bulan dengan kos sekitar 22%, dan kiriman orang tua sebagai sumber utama.
- Pain point 2: studi kualitatif lokal di Medan dan Karawang menemukan bentrok jadwal, kelelahan, dan kecenderungan burnout pada mahasiswa pekerja. Peringatan: studi lain di IAIN Sorong tidak menemukan perbedaan IPK signifikan, jadi jangan menulis bahwa bekerja menurunkan prestasi.
- Pain point 3: studi lokal menunjukkan pembayaran les manual rawan salah catat dan tarif les beragam; honor tutor di platform berkisar Rp100.000 sampai Rp425.000 per jam (Bandung) dan mulai Rp35.000 per jam (Aceh Jaya). Studi yang ada menyoroti kesulitan pencari les menemukan tutor, bukan kesulitan tentor menemukan murid.

## Kekhawatiran (Draf)
Kekhawatiran bukan pain point awal, melainkan alasan tentor ragu bergabung di AmiGrow. Status semua baris: hipotesis. Bukti pendekatan ada di bawah tabel; validasi lewat survei kecil bila diperlukan.

| Kekhawatiran | Fitur penjawab |
|---|---|
| Ragu membuka data pribadi (KTM, KHS, IPK) saat verifikasi | [Feature 2](../features/feature2.md) |
| Proses pendaftaran dan verifikasi terasa panjang dan melelahkan | [Feature 6](../features/feature6.md) |

**Bukti pendekatan ([D9](../data/data9.md)):** survei APJII menunjukkan 20,69% pengguna internet waspada ketika aplikasi meminta data pribadi (2023) dan 15,0% khawatir data diretas atau disalahgunakan (2026, angka perlu dicek ke PDF). Keduanya mengukur pengguna internet umum, bukan dokumen identitas. Kekhawatiran membagikan KTM atau transkrip dan tingkat menyerah saat verifikasi panjang tidak ditemukan.

## Fitur Terkait
Pemetaan mengikuti tabel Pain Point dan Kekhawatiran di atas.

- [Feature 1: Profil Akademik Tentor](../features/feature1.md)
- [Feature 2: Verifikasi Berlapis & Privasi Aman](../features/feature2.md)
- [Feature 3: Sistem Escrow (Rekening Bersama)](../features/feature3.md)
- [Feature 4: Pembelajaran Hybrid & Keamanan Offline](../features/feature4.md)
- [Feature 5: Chat Anti-Bypass](../features/feature5.md)
- [Feature 6: Onboarding Tentor Low-Friction](../features/feature6.md)
- [Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)](../features/feature8.md)

## User Flow
- [Tentor: Onboarding](persona-flow.md#tentor-onboarding)
- [Tentor: Verifikasi](persona-flow.md#tentor-verifikasi)
