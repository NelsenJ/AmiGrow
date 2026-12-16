# Feature 3: Sistem Escrow (Rekening Bersama)

[Kembali ke README](../README.md)

## Description
Murid mengajukan sesi, dan setelah tentor menerima, murid membayar per sesi di muka. Dana ditahan oleh aplikasi, lalu dicairkan ke saldo tentor setelah murid mengonfirmasi kelas selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain. Ini melindungi kedua belah pihak, termasuk murid yang belajar dengan tentor yang tidak dikenalnya dari kampus lain.

## Capabilities
- MUST: Murid mengajukan permintaan sesi terlebih dahulu; layar pembayaran baru dibuka setelah tentor menerima.
- MUST: Sesi dapat dipesan paling cepat 3 jam sebelum waktu mulai.
- MUST: Tentor menerima atau menolak permintaan dalam 12 jam atau paling lambat 1 jam sebelum sesi, mana yang lebih dulu; permintaan tanpa respons menjadi kedaluwarsa dan murid menerima notifikasi.
- MUST: Satu sesi untuk satu murid (privat).
- MUST: Pembayaran di muka per sesi lewat QRIS atau Virtual Account (VA) setelah permintaan diterima, paling lama 1 jam setelah diterima dan sebelum sesi dimulai; bila lewat, pesanan kedaluwarsa dan jam tentor dilepas.
- MUST: Murid memilih durasi sesi 60, 90, atau 120 menit; harga sesi dihitung dari tarif per jam tentor sesuai durasi.
- MUST: Durasi di luar pilihan tetap dapat disepakati murid dan tentor lewat chat; harga dihitung proporsional dari tarif per jam tentor.
- MUST: Menampilkan harga final sebelum murid membayar.
- MUST: Menampilkan status dana yang jelas: Menunggu Persetujuan Tentor → Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan.
- MUST: Mengirim notifikasi ke murid setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah", disertai pengingat bahwa dana cair otomatis dalam 24 jam.
- MUST: Mencairkan dana ke saldo tentor setelah murid menekan "Selesai", atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST: Menahan dana selama komplain ditinjau (lihat [Feature 8](feature8.md)).
- MUST: Tentor dapat menarik saldo yang sudah tersedia kapan saja ke e-wallet atau rekening, minimal Rp20.000 per penarikan; biaya admin transfer ditanggung AmiGrow.
- MUST: AmiGrow memotong 10% dari pendapatan tentor sebagai biaya layanan; murid membayar sesuai harga yang tertera.
- MUST: Murid mendapat refund penuh bila membatalkan dalam 15 menit setelah membayar (selama sesi belum dimulai), atau 24 jam atau lebih sebelum sesi.
- MUST: Murid mendapat refund 50% bila membatalkan 3 jam sampai kurang dari 24 jam sebelum sesi; 50% sisanya menjadi pendapatan tentor. Pembatalan kurang dari 3 jam sebelum sesi tidak mendapat refund.
- MUST: Bila tentor membatalkan sesi yang sudah dibayar, murid mendapat refund penuh; pembatalan kurang dari 24 jam sebelum sesi dihitung seperti tidak hadir (lihat [Feature 8](feature8.md)).
- MUST: Murid atau tentor dapat mengajukan jadwal ulang dari detail pesanan minimal 24 jam sebelum sesi; pihak lain menerima atau menolak, dana tetap ditahan, dan bila ditolak jadwal awal tetap berlaku.
- MUST: Tombol "Pesan lagi" di riwayat sesi dan setelah ulasan mengisi kelas dan durasi yang sama; murid tinggal memilih jadwal, dan permintaan tetap membutuhkan persetujuan tentor.
- SHOULD: Menampilkan rincian biaya (tarif per jam dan durasi) ke murid sebelum bayar, dan rincian potongan biaya layanan ke tentor.
- MUST: Mengunci jam yang diminta selama menunggu respons tentor dan pembayaran, lalu melepasnya otomatis bila ditolak atau kedaluwarsa, sehingga dua murid tidak dapat memesan jam yang sama.
- MUST NOT: Mencairkan dana sebelum murid menekan "Selesai" atau batas 24 jam berakhir, kecuali melalui keputusan penyelesaian komplain.

## Acceptance Criteria
- [ ] Murid dapat melihat posisi dananya kapan saja lewat status/tracker yang konsisten di layar pesanan.
- [ ] Jadwal yang kurang dari 3 jam dari sekarang tidak dapat dipilih.
- [ ] Layar pembayaran hanya muncul setelah tentor menerima, dan menampilkan total biaya, metode (QRIS/VA), dan batas waktu bayar 1 jam dengan jelas.
- [ ] Permintaan yang tidak direspons tentor dalam 12 jam berstatus Kedaluwarsa dan murid menerima notifikasi.
- [ ] Murid dapat memilih durasi 60/90/120 menit dan melihat harga berubah sesuai pilihan.
- [ ] Durasi kustom yang disepakati di chat tampil di layar checkout dengan harga final sebelum murid membayar.
- [ ] Notifikasi konfirmasi muncul setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah".
- [ ] Bila murid tidak menekan tombol dan tidak ada komplain, status dana berubah menjadi Dicairkan 24 jam setelah sesi berakhir.
- [ ] Tentor melihat saldo "Ditahan" dan "Tersedia" secara terpisah, dan dapat menarik saldo "Tersedia" ke e-wallet atau rekening.
- [ ] Pembayaran gagal/kedaluwarsa menampilkan status dan opsi bayar ulang.
- [ ] Murid yang membatalkan dalam 15 menit setelah membayar melihat status refund penuh.
- [ ] Layar pembatalan menampilkan besar refund (penuh, 50%, atau tidak ada) sesuai sisa waktu sebelum sesi, sebelum murid mengonfirmasi.
- [ ] Penarikan saldo di bawah Rp20.000 tidak dapat diajukan, dan jumlah yang diterima tentor sama dengan jumlah yang ditarik.
- [ ] Jam yang sedang menunggu respons tentor atau pembayaran tidak dapat dipilih murid lain.
- [ ] Pengajuan jadwal ulang hanya tersedia sampai 24 jam sebelum sesi, dan pihak lain menerima notifikasi untuk menerima atau menolak.
- [ ] Tombol "Pesan lagi" membuka pemesanan dengan kelas dan durasi yang sama sudah terisi.
- [ ] Bila tentor membatalkan, murid menerima notifikasi dan status refund penuh.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
