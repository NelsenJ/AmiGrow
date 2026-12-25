# Feature 9: Kelas Kelompok

[Kembali ke README](../../README.md)

## Description
Beberapa murid belajar bersama dalam satu kelas, sehingga biaya per orang lebih ringan. Tentor yang mengatur siapa yang boleh ikut, berapa muridnya, dan berapa harganya.

## Capabilities
- MUST: Tentor memilih siapa yang boleh ikut untuk tiap kelas kelompok: Teman lewat tautan, atau Siapa saja.
- MUST: Tentor mengatur jumlah murid paling banyak untuk tiap kelas kelompok, dari 2 sampai 5.
- MUST: Tentor menentukan harga per orang per jam; murid membayar harga itu dikali durasi kelas. Saat mengisi, aplikasi menampilkan saran harga.
- MUST: Harga per orang tetap dan tidak berubah saat jumlah murid berubah.
- MUST: Pada Teman lewat tautan, murid yang memesan memilih jadwal lalu membagikan tautan ke temannya. Tautan dapat dibagikan sejak permintaan dikirim, dan semua murid membayar setelah tentor menerima.
- MUST: Tautan ajakan membuka kelas itu di halaman tentor, tanpa onboarding; pengguna baru mengisi data awal dan mendaftar setelah menekan "Gabung", lalu detail pesanan langsung terbuka.
- MUST: Tautan berhenti berlaku bila pesanan ditolak, kedaluwarsa, atau dibatalkan, bila kelas penuh, atau bila batas bayar sudah lewat; teman yang membukanya melihat alasannya.
- MUST: Teman yang bergabung tidak menunggu persetujuan tentor lagi; persetujuan tentor atas permintaan pemesan berlaku untuk semua teman sampai batas jumlah murid.
- MUST NOT: Mengizinkan teman dari kota kampus lain bergabung ke kelas tatap muka; ia melihat alasannya.
- MUST: Pada Siapa saja, tentor menentukan topik, jadwal, durasi (60, 90, atau 120 menit), dan bentuknya (online atau tatap muka di kampus tentor); kelas tampil di hasil pencarian dan profil tentor dengan jadwal, tempat, dan sisa tempatnya (misalnya "Sabtu 10.00, sisa 2 tempat").
- MUST: Jam kelas Siapa saja dikunci sejak kelas dibuat, sehingga tidak dapat dipesan untuk kelas privat.
- MUST: Pada Siapa saja, murid mengajukan ikut, tentor menerima atau menolak, lalu murid membayar, sama seperti kelas privat; langsung diterima bila "Terima otomatis" aktif.
- MUST: Tempat murid yang sedang menunggu jawaban tentor atau pembayaran dikunci sampai batas waktunya habis.
- MUST: Kelas kelompok diajukan paling lambat 4 jam sebelum kelas, dan tentor menjawab dalam 12 jam atau paling lambat 3 jam sebelum kelas, mana yang lebih dulu.
- MUST: Setiap murid membayar bagiannya sendiri lewat QRIS. Murid yang memesan atau mengajukan ikut memakai batas waktu kelas privat (lihat [Feature 3](pemesanan-pembayaran.md)), tetapi paling lambat 2 jam sebelum kelas.
- MUST: Teman yang bergabung lewat tautan dapat membayar sampai 2 jam sebelum kelas.
- MUST: Jumlah murid yang sudah membayar dihitung 2 jam sebelum kelas; bila hanya 1, murid itu memilih saat itu juga, kecuali bila murid lain sudah membayar lalu batal kurang dari 3 jam sebelum kelas.
- MUST: Pesanan bersama teman tetap berlaku bila minimal 1 murid membayar dalam batas waktu kelas privat; bila belum ada yang membayar, pesanan kedaluwarsa dan jamnya dilepas.
- MUST: Membatalkan pesanan hanya berlaku untuk murid itu sendiri, termasuk bila ia yang memesan.
- MUST NOT: Memberi uang kembali penuh dalam 15 menit setelah membayar bila kelas kelompok kurang dari 3 jam lagi.
- MUST: Kelas berjalan bila minimal 2 murid sudah membayar.
- MUST: Murid yang membatalkan mendapat refund sesuai aturan kelas privat. Bila hanya 1 murid yang membayar atau tersisa, ia memilih lanjut sebagai kelas privat atau refund penuh.
- MUST: Murid yang lanjut sebagai kelas privat membayar selisih antara harga per orang dan harga privat tentor untuk kelas dan durasi yang sama; jumlahnya tampil sebelum ia memilih, dan tentor dibayar sesuai harga privat.
- MUST: Selama pilihan ini terbuka, "Batalkan pesanan" membuka pilihan yang sama, sehingga murid tidak kehilangan uangnya karena salah tombol.
- MUST: Selisih dibayar paling lambat 1 jam sebelum kelas; bila lewat, kelas batal dan murid mendapat refund penuh.
- MUST: Bila murid lain batal kurang dari 3 jam sebelum kelas sehingga tersisa 1 murid, kelas tetap berjalan dan murid itu tidak membayar selisih, karena uang murid yang batal tidak kembali.
- MUST: Garansi sesi pengganti mengikuti aturan kelas kelompok di [Feature 8](komplain-refund.md).
- MUST: Bila tentor membatalkan kelas kelompok, semua murid mendapat refund penuh, tanpa tentor pengganti.
- MUST: Detail pesanan tentor menampilkan jumlah murid yang sudah membayar, dan memberi tahu bila kelas menjadi privat atau batal karena muridnya kurang.
- MUST NOT: Mengizinkan murid yang belum membayar mengikuti kelas.

## Acceptance Criteria
- [ ] Saat membuat kelas kelompok, tentor mengisi siapa yang boleh ikut, jumlah murid paling banyak (2 sampai 5), dan harga per orang per jam; untuk kelas Siapa saja, juga jadwal dan durasinya.
- [ ] Pemesan dapat membagikan tautan ajakan dari detail pesanan sejak permintaan dikirim, sebelum tentor menerima, selama masih ada tempat dan batas bayar belum lewat.
- [ ] Bila tersisa 1 murid, layar pilihannya menampilkan jumlah selisih yang harus dibayar untuk lanjut privat, jumlah uang kembali bila tidak lanjut, dan batas waktunya (1 jam sebelum kelas).
- [ ] Teman yang membuka tautan sehari setelah tentor menerima masih dapat membayar, selama kelasnya lebih dari 2 jam lagi dan masih ada tempat.
- [ ] Murid yang tersisa sendiri punya waktu 1 jam untuk memilih, dari 2 jam sampai 1 jam sebelum kelas.
- [ ] Bila murid lain batal kurang dari 3 jam sebelum kelas, kelas tetap berjalan tanpa layar pembayaran selisih.
- [ ] Teman yang membuka tautan melihat mata kuliah, tentor, jadwal, durasi, dan total harga per orang sebelum diminta membuat akun.
- [ ] Kelas untuk siapa saja menampilkan jadwal, tempat, dan sisa tempat di hasil pencarian.
- [ ] Tentor dapat menolak murid yang mengajukan ikut, dan murid itu melihat status Ditolak tanpa alasan pribadi.
- [ ] Murid yang datang setelah kelas penuh tidak dapat bergabung dan melihat pesan bahwa kelas sudah penuh.
- [ ] Detail pesanan menampilkan siapa yang sudah bergabung, dan setelah tentor menerima, siapa yang sudah dan belum membayar.
- [ ] Selama baru 1 murid yang membayar, detail pesanannya menjelaskan bahwa kelas berjalan bila minimal 1 murid lagi membayar.
- [ ] Murid yang belum membayar tidak dapat masuk ke kelas.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
