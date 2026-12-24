# Feature 3: Sistem Escrow (Rekening Bersama)

[Kembali ke README](../../README.md)

## Description
Murid mengajukan sesi, dan setelah tentor menerima, murid membayar per sesi di muka. Dana ditahan oleh aplikasi, lalu dicairkan ke saldo tentor setelah murid mengonfirmasi kelas selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain. Ini melindungi kedua belah pihak, termasuk murid yang belajar dengan tentor yang tidak dikenalnya dari kampus lain.

## Capabilities
- MUST: Murid mengajukan permintaan sesi terlebih dahulu; layar pembayaran baru dibuka setelah tentor menerima.
- MUST: Tentor dapat mengaktifkan "Terima otomatis"; permintaan pada jam yang tersedia langsung diterima dan murid dapat segera membayar. Bawaannya tidak aktif. Pengaturannya satu tombol nyala atau mati di menu Jadwal, dan berlaku untuk semua pesanan, termasuk permintaan ikut kelas kelompok.
- MUST: Saat memesan, murid memilih topik dari tag kelas dan dapat menambahkan catatan singkat (opsional); keduanya tampil di permintaan pesanan tentor.
- MUST: Sesi dapat dipesan paling cepat 3 jam sebelum waktu mulai, kecuali tentor pengganti untuk sesi yang dibatalkan tentor (lihat [Feature 8](komplain-refund.md)).
- MUST: Tentor menerima atau menolak permintaan dalam 12 jam atau paling lambat 2 jam sebelum sesi, mana yang lebih dulu; permintaan tanpa respons menjadi kedaluwarsa dan murid menerima notifikasi.
- MUST: Sesi berupa kelas privat (1 murid) atau kelas kelompok (jumlah murid diatur tentor, lihat [Feature 9](kelas-kelompok.md)).
- MUST: Pembayaran di muka per sesi lewat QRIS setelah permintaan diterima, paling lama 3 jam setelah diterima atau 1 jam sebelum sesi, mana yang lebih dulu; bila lewat, pesanan kedaluwarsa dan jam tentor dilepas.
- MUST: Murid memilih durasi sesi 60, 90, atau 120 menit; harga sesi dihitung dari tarif per jam tentor sesuai durasi.
- MUST NOT: Menyediakan durasi selain 60, 90, dan 120 menit.
- MUST: Menampilkan harga final sebelum murid membayar.
- MUST: Menampilkan status dana yang jelas: Menunggu Persetujuan Tentor → Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan.
- MUST: Mengirim notifikasi ke murid setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah", disertai pengingat bahwa dana cair otomatis dalam 24 jam.
- MUST: Mencairkan dana ke saldo tentor setelah murid menekan "Selesai", atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST: Menahan dana selama komplain ditinjau (lihat [Feature 8](komplain-refund.md)).
- MUST: Tentor dapat menarik saldo yang sudah tersedia kapan saja ke e-wallet atau rekening, minimal Rp50.000 per penarikan, tanpa biaya admin.
- MUST: Halaman Saldo hanya menampilkan saldo yang tersedia untuk ditarik.
- MUST: Detail pesanan tentor menampilkan "Sudah dibayar, cair setelah kelas" selama dana masih ditahan.
- MUST: Penarikan pertama setiap tentor tidak memiliki batas minimal.
- MUST: Tentor menambahkan rekening atau e-wallet tujuan di halaman Saldo; nama pemiliknya boleh berbeda dari nama tentor (misalnya rekening orang tua).
- MUST: Menambah atau mengganti tujuan penarikan membutuhkan kode OTP dari email, dan tentor menerima email pemberitahuan.
- MUST: Setelah tujuan diganti, penarikan baru dapat dilakukan 24 jam kemudian.
- MUST: Rincian pendapatan tentor menampilkan biaya layanan 5% (contoh: Rp35.000 menjadi Rp33.250); murid membayar sesuai harga yang tertera.
- MUST: Murid mendapat refund penuh bila membatalkan dalam 15 menit setelah membayar (selama sesi belum dimulai), atau 24 jam atau lebih sebelum sesi.
- MUST: Murid mendapat refund 50% bila membatalkan 3 jam sampai kurang dari 24 jam sebelum sesi; 50% sisanya menjadi pendapatan tentor. Pembatalan kurang dari 3 jam sebelum sesi tidak mendapat refund.
- MUST: Bila tentor membatalkan sesi yang sudah dibayar, murid mendapat refund penuh; pembatalan kurang dari 24 jam sebelum sesi dihitung seperti tidak hadir (lihat [Feature 8](komplain-refund.md)).
- MUST: Murid atau tentor dapat mengajukan jadwal ulang dari detail pesanan minimal 24 jam sebelum sesi; pihak lain menerima atau menolak, dana tetap ditahan, dan bila ditolak jadwal awal tetap berlaku.
- MUST: Tombol "Pesan lagi" di riwayat sesi dan setelah ulasan mengisi kelas dan durasi yang sama; murid tinggal memilih jadwal, dan permintaan tetap membutuhkan persetujuan tentor, kecuali "Terima otomatis" aktif.
- SHOULD: Menampilkan rincian biaya (tarif per jam dan durasi) ke murid sebelum bayar, dan rincian potongan biaya layanan ke tentor.
- MUST: Mengunci jam yang diminta selama menunggu respons tentor dan pembayaran, lalu melepasnya otomatis bila ditolak atau kedaluwarsa, sehingga dua murid tidak dapat memesan jam yang sama.
- MUST NOT: Mencairkan dana sebelum murid menekan "Selesai" atau batas 24 jam berakhir, kecuali melalui keputusan penyelesaian komplain.

## Acceptance Criteria
- [ ] Murid dapat melihat posisi dananya kapan saja lewat status/tracker yang konsisten di layar pesanan.
- [ ] Tentor melihat topik dan catatan murid sebelum menerima atau menolak permintaan.
- [ ] Tujuan penarikan tidak tersimpan tanpa kode OTP yang benar.
- [ ] Jadwal yang kurang dari 3 jam dari sekarang tidak dapat dipilih.
- [ ] Layar pembayaran hanya muncul setelah tentor menerima, dan menampilkan total biaya, kode QRIS, dan batas waktu bayar (tanggal dan jam) dengan jelas.
- [ ] Permintaan ke tentor dengan "Terima otomatis" langsung berstatus Menunggu Pembayaran.
- [ ] Permintaan yang diterima di batas akhir (2 jam sebelum sesi) masih memberi murid waktu 1 jam untuk membayar.
- [ ] Permintaan yang tidak direspons tentor dalam 12 jam berstatus Kedaluwarsa dan murid menerima notifikasi.
- [ ] Murid dapat memilih durasi 60/90/120 menit dan melihat harga berubah sesuai pilihan.
- [ ] Notifikasi konfirmasi muncul setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah".
- [ ] Bila murid tidak menekan tombol dan tidak ada komplain, status dana berubah menjadi Dicairkan 24 jam setelah sesi berakhir.
- [ ] Halaman Saldo menampilkan satu angka, yaitu saldo tersedia, dan tentor dapat menariknya ke e-wallet atau rekening.
- [ ] Dana yang masih ditahan terlihat sebagai status di detail pesanan, bukan sebagai angka di halaman Saldo.
- [ ] Pembayaran gagal/kedaluwarsa menampilkan status dan opsi bayar ulang.
- [ ] Murid yang membatalkan dalam 15 menit setelah membayar melihat status refund penuh.
- [ ] Layar pembatalan menampilkan besar refund (penuh, 50%, atau tidak ada) sesuai sisa waktu sebelum sesi, sebelum murid mengonfirmasi.
- [ ] Penarikan pertama dapat diajukan berapa pun jumlahnya; penarikan berikutnya di bawah Rp50.000 tidak dapat diajukan, dan jumlah yang diterima tentor sama dengan jumlah yang ditarik.
- [ ] Jam yang sedang menunggu respons tentor atau pembayaran tidak dapat dipilih murid lain.
- [ ] Pengajuan jadwal ulang hanya tersedia sampai 24 jam sebelum sesi, dan pihak lain menerima notifikasi untuk menerima atau menolak.
- [ ] Tombol "Pesan lagi" membuka pemesanan dengan kelas dan durasi yang sama sudah terisi.
- [ ] Bila tentor membatalkan, murid menerima notifikasi dan status refund penuh.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
