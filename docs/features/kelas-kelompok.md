# Feature 9: Kelas Kelompok

[Kembali ke README](../../README.md)

## Description
Beberapa murid belajar bersama dalam satu kelas, sehingga biaya per orang lebih ringan. Tentor yang mengatur siapa yang boleh ikut, berapa muridnya, dan berapa harganya.

## Capabilities
- MUST: Tentor memilih siapa yang boleh ikut untuk tiap kelas kelompok: Teman lewat tautan, atau Siapa saja.
- MUST: Tentor mengatur jumlah murid paling banyak untuk tiap kelas kelompok, dari 2 sampai 5.
- MUST: Tentor menentukan harga per orang. Saat mengisi, aplikasi menampilkan saran harga.
- MUST: Harga per orang tetap dan tidak berubah saat jumlah murid berubah.
- MUST: Pada Teman lewat tautan, murid yang memesan memilih jadwal lalu membagikan tautan ke temannya.
- MUST: Pada Siapa saja, tentor menentukan jadwal dan bentuknya (online atau tatap muka di kampus tentor); kelas tampil di hasil pencarian dan profil tentor dengan jadwal, tempat, dan sisa tempatnya (misalnya "Sabtu 10.00, sisa 2 tempat").
- MUST: Pada Siapa saja, murid mengajukan ikut, tentor menerima atau menolak, lalu murid membayar, sama seperti kelas privat; langsung diterima bila "Terima otomatis" aktif.
- MUST: Tempat murid yang sedang menunggu jawaban tentor atau pembayaran dikunci sampai batas waktunya habis.
- MUST: Setiap murid membayar bagiannya sendiri lewat QRIS, dengan batas waktu yang sama seperti kelas privat (lihat [Feature 3](pemesanan-pembayaran.md)).
- MUST: Kelas berjalan bila minimal 2 murid sudah membayar.
- MUST: Murid yang membatalkan mendapat refund sesuai aturan kelas privat. Bila hanya 1 murid yang membayar atau tersisa, ia memilih lanjut sebagai kelas privat atau refund penuh.
- MUST: Garansi sesi pengganti mengikuti aturan kelas kelompok di [Feature 8](komplain-refund.md).
- MUST NOT: Mengizinkan murid yang belum membayar mengikuti kelas.

## Acceptance Criteria
- [ ] Saat membuat kelas kelompok, tentor mengisi siapa yang boleh ikut, jumlah murid paling banyak (2 sampai 5), dan harga per orang.
- [ ] Pemesan dapat membagikan tautan ajakan dari detail pesanan.
- [ ] Teman yang membuka tautan melihat mata kuliah, tentor, jadwal, dan harga per orang sebelum diminta membuat akun.
- [ ] Kelas untuk siapa saja menampilkan jadwal, tempat, dan sisa tempat di hasil pencarian.
- [ ] Tentor dapat menolak murid yang mengajukan ikut, dan murid itu melihat status Ditolak tanpa alasan pribadi.
- [ ] Murid yang datang setelah kelas penuh tidak dapat bergabung dan melihat pesan bahwa kelas sudah penuh.
- [ ] Detail pesanan menampilkan siapa yang sudah dan belum membayar.
- [ ] Murid yang belum membayar tidak dapat masuk ke kelas.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
