# Feature 3: Sistem Escrow (Rekening Bersama)

[Kembali ke README](../../README.md)

## Description
Murid mengajukan sesi, dan setelah tentor menerima, murid membayar per sesi di muka. Dana ditahan oleh aplikasi, lalu dicairkan ke saldo tentor setelah murid mengonfirmasi kelas selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain. Ini melindungi kedua belah pihak, termasuk murid yang belajar dengan tentor yang tidak dikenalnya dari kampus lain.

## Capabilities
- MUST: Murid mengajukan permintaan sesi terlebih dahulu; layar pembayaran baru dibuka setelah tentor menerima.
- MUST: Tentor dapat mengaktifkan "Terima otomatis"; permintaan pada jam yang tersedia langsung diterima dan murid dapat segera membayar. Bawaannya tidak aktif. Pengaturannya satu tombol nyala atau mati di menu Jadwal, dan berlaku untuk semua pesanan, termasuk permintaan ikut kelas kelompok.
- MUST: Permintaan sebagai tentor pengganti selalu dijawab tentor sendiri, walaupun "Terima otomatis" aktif.
- MUST: Saat memesan, murid memilih satu atau lebih topik dari tag kelas dan dapat menambahkan catatan singkat (opsional); keduanya tampil di permintaan pesanan tentor.
- MUST: Detail permintaan di HP tentor menampilkan pendapatan setelah biaya layanan dan batas waktu menjawab, sebelum tentor menerima atau menolak.
- MUST: Detail permintaan menampilkan nama, kampus, dan semester murid, tanpa jurusannya, supaya penulis ulasan tidak dapat ditebak.
- MUST: Saat menolak, tentor dapat sekaligus memblokir jam itu.
- MUST: Form pemesanan terdiri dari dua langkah, lalu ringkasan: Langkah 1 topik, bentuk kelas (hanya bila tentor membuka kelas bersama teman), durasi, dan catatan; Langkah 2 mode, tempat, dan jadwal.
- MUST: Setelah permintaan dikirim, animasi singkat tampil, lalu Detail pesanan terbuka otomatis dengan status Menunggu Persetujuan Tentor, atau Menunggu Pembayaran bila tentor memakai "Terima otomatis".
- MUST: Detail pesanan adalah satu halaman untuk semua status, dari menunggu tentor, membayar, sampai dana dicairkan.
- MUST: Batas waktu tentor menjawab dan lama waktu membayar tampil sebelum murid mengajukan permintaan.
- MUST: Ringkasan dan layar pembayaran menampilkan aturan batal yang dihitung dari jam kelas itu, bukan kalimat umum; batas yang sudah lewat tidak ditampilkan.
- MUST: Bila permintaan ditolak, tidak dijawab, atau dibatalkan murid, Detail pesanan menampilkan paling banyak 3 tentor lain untuk kelas dan mode yang sama beserta jam kosong terdekatnya, atau "Coba Online", "Pilih jam lain", dan "Minta tentor" bila tidak ada; topik yang sama, catatan, durasi, dan mode sudah terisi.
- MUST: Aplikasi meminta izin notifikasi saat murid mengirim permintaan pertama atau bergabung lewat tautan teman, dan saat tentor menyimpan jadwal pertama, bukan saat aplikasi pertama dibuka.
- MUST: Saat memesan, murid memilih mode dan tempat sebelum jadwal; jam yang tampil sudah menyesuaikan pilihan itu, termasuk jeda antar kelas.
- MUST: Bila murid mengganti mode atau tempat setelah memilih jam, jam dikosongkan dan murid memilih lagi, dengan penjelasan singkat.
- MUST: Bila hari yang dipilih tidak memiliki jam kosong, layar menunjukkan jam kosong terdekat di hari lain.
- MUST: Bila jam yang dipilih baru saja diambil murid lain, murid melihat pesan yang menjelaskannya dan kembali ke pilihan jam; pilihan lainnya tetap tersimpan.
- MUST: Murid dapat membatalkan permintaan sebelum membayar, tanpa biaya.
- MUST: Layar pembayaran memiliki tombol "Simpan gambar QR", supaya murid dapat membayar dari HP yang sama.
- MUST: Sesi dapat dipesan paling cepat 3 jam sebelum waktu mulai, kecuali tentor pengganti untuk sesi yang dibatalkan tentor (lihat [Feature 8](komplain-refund.md)). Kelas kelompok memakai batasnya sendiri (lihat [Feature 9](kelas-kelompok.md)).
- MUST: Tentor menerima atau menolak permintaan dalam 12 jam atau paling lambat 2 jam sebelum sesi, mana yang lebih dulu, kecuali kelas kelompok (paling lambat 3 jam, lihat [Feature 9](kelas-kelompok.md)) dan tentor pengganti (paling lambat 30 menit, lihat [Feature 8](komplain-refund.md)); permintaan tanpa respons menjadi kedaluwarsa dan murid menerima notifikasi.
- MUST: Sesi berupa kelas privat (1 murid) atau kelas kelompok (jumlah murid diatur tentor, lihat [Feature 9](kelas-kelompok.md)).
- MUST: Pembayaran di muka per sesi lewat QRIS setelah permintaan diterima, paling lama 3 jam setelah diterima atau 1 jam sebelum sesi, mana yang lebih dulu; bila lewat, pesanan kedaluwarsa, jam tentor dilepas, dan murid harus memesan lagi dari awal.
- MUST: Bila permintaan diterima antara pukul 21.00 dan 06.00, murid dapat membayar sampai pukul 09.00, tetap paling lambat 1 jam sebelum sesi.
- MUST: Murid memilih durasi sesi 60, 90, atau 120 menit; harga sesi dihitung dari tarif per jam tentor sesuai durasi.
- MUST NOT: Menyediakan durasi selain 60, 90, dan 120 menit.
- MUST: Menampilkan harga final sebelum murid membayar.
- MUST: Menampilkan status dana yang jelas: Menunggu Persetujuan Tentor → Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan. Kelas Selesai berarti sesi sudah berakhir dan menunggu konfirmasi murid.
- MUST: Pesanan yang Ditolak, Kedaluwarsa, atau Dibatalkan menampilkan pesan dan langkah berikutnya sebagai pengganti urutan status; bila ada uang kembali, statusnya (diproses atau sudah dikirim) ikut tampil.
- MUST: Selama pesanan Ditinjau, urutan status tetap tampil dengan Dana Ditahan aktif.
- MUST: Mengirim notifikasi ke murid setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah", disertai pengingat bahwa dana cair otomatis dalam 24 jam.
- MUST: Mencairkan dana ke saldo tentor setelah murid menekan "Selesai", atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST: Sebelum "Selesai" dikirim, murid melihat peringatan bahwa uang langsung dikirim ke tentor dan tidak bisa dikomplain lagi; garansi sesi pertama dan tombol lapor tetap tersedia.
- MUST: Menahan dana selama komplain ditinjau (lihat [Feature 8](komplain-refund.md)).
- MUST: Tentor dapat menarik saldo yang sudah tersedia kapan saja ke e-wallet atau rekening, minimal Rp50.000 per penarikan, tanpa biaya admin.
- MUST: Halaman Saldo hanya menampilkan saldo yang tersedia untuk ditarik.
- MUST: Detail pesanan tentor menampilkan "Sudah dibayar, cair setelah kelas" selama dana masih ditahan.
- MUST: Penarikan pertama setiap tentor tidak memiliki batas minimal.
- MUST: Penarikan terakhir saat menghapus akun atau saat mode Mengajar ditutup tidak memiliki batas minimal.
- MUST: Penarikan dikirim paling lama 1 hari kerja.
- MUST: Tentor menambahkan rekening atau e-wallet tujuan di halaman Saldo; nama pemiliknya boleh berbeda dari nama tentor (misalnya rekening orang tua).
- MUST: Menambah atau mengganti tujuan penarikan membutuhkan kode OTP dari email, dan tentor menerima email pemberitahuan.
- MUST: Setelah tujuan diganti, penarikan baru dapat dilakukan 24 jam kemudian.
- MUST: Rincian pendapatan tentor menampilkan biaya layanan 5% (contoh: Rp35.000 menjadi Rp33.250); murid membayar sesuai harga yang tertera.
- MUST: Murid mendapat refund penuh bila membatalkan dalam 15 menit setelah membayar (selama sesi belum dimulai, dan tidak berlaku untuk kelas kelompok yang kurang dari 3 jam lagi), atau 24 jam atau lebih sebelum sesi.
- MUST: Murid mendapat refund 50% bila membatalkan 3 jam sampai kurang dari 24 jam sebelum sesi; 50% sisanya menjadi pendapatan tentor. Pembatalan kurang dari 3 jam sebelum sesi tidak mendapat refund.
- MUST: Bila murid membatalkan kurang dari 3 jam sebelum sesi, tentor dibayar penuh; bagian tentor dari pembatalan dipotong biaya layanan 5% dan masuk ke saldo saat pembatalan terjadi.
- MUST: Pembayaran yang masuk setelah batas waktu bayar dikembalikan penuh, paling lama 1 hari kerja.
- MUST: Uang kembali dikirim ke rekening atau e-wallet murid; murid mengisi tujuannya sekali, saat pertama kali ada uang kembali, dan dapat menggantinya di Profil dengan kode OTP dari email.
- MUST: Uang kembali dikirim paling lama 1 hari kerja, dihitung sejak uang kembali disetujui dan tujuannya terisi.
- MUST NOT: Menyediakan halaman saldo untuk murid.
- MUST: Bila tentor membatalkan sesi yang sudah dibayar, murid mendapat refund penuh; pembatalan kurang dari 24 jam sebelum sesi dihitung seperti tidak hadir (lihat [Feature 8](komplain-refund.md)).
- MUST: Murid atau tentor dapat mengajukan jadwal ulang dari detail pesanan minimal 24 jam sebelum sesi; pihak lain menerima atau menolak, dana tetap ditahan, dan bila ditolak atau tidak dijawab dalam 12 jam, jadwal awal tetap berlaku.
- MUST: Pada kelas kelompok, jadwal baru dari tentor hanya berlaku bila semua murid setuju; bila ada yang tidak setuju, jadwal awal tetap berlaku.
- MUST: Layar pembatalan tentor untuk kelas 24 jam atau lebih lagi menawarkan "Ubah jadwal saja".
- MUST NOT: Menyediakan tombol "Ubah jadwal" untuk murid di kelas kelompok, karena mengubah jadwal murid lain.
- MUST: Tombol "Pesan lagi" di riwayat sesi dan setelah ulasan mengisi kelas, topik, durasi, mode, dan tempat (bila tatap muka) yang sama; mode dan tempat dapat diganti, murid tinggal memilih jadwal, dan permintaan tetap membutuhkan persetujuan tentor, kecuali "Terima otomatis" aktif.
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
- [ ] Permintaan yang diterima pukul 22.30 untuk kelas pukul 13.00 besoknya dapat dibayar sampai pukul 09.00; untuk kelas pukul 08.00, sampai pukul 07.00.
- [ ] Setelah murid menekan "Selesai" dan memastikannya, tombol komplain tidak tersedia lagi.
- [ ] Status uang kembali berubah menjadi sudah dikirim paling lama 1 hari kerja setelah disetujui dan tujuannya terisi.
- [ ] Permintaan yang diterima di batas akhir (2 jam sebelum sesi) masih memberi murid waktu 1 jam untuk membayar.
- [ ] Permintaan yang tidak direspons tentor dalam 12 jam berstatus Kedaluwarsa dan murid menerima notifikasi.
- [ ] Murid dapat memilih durasi 60/90/120 menit dan melihat harga berubah sesuai pilihan.
- [ ] Notifikasi konfirmasi muncul setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah".
- [ ] Bila murid tidak menekan tombol dan tidak ada komplain, status dana berubah menjadi Dicairkan 24 jam setelah sesi berakhir.
- [ ] Halaman Saldo menampilkan satu angka, yaitu saldo tersedia, dan tentor dapat menariknya ke e-wallet atau rekening.
- [ ] Dana yang masih ditahan terlihat sebagai status di detail pesanan, bukan sebagai angka di halaman Saldo.
- [ ] Pembayaran yang gagal menampilkan status dan opsi bayar ulang selama batas waktu bayar belum lewat.
- [ ] Pesanan yang lewat batas waktu bayar berstatus Kedaluwarsa tanpa opsi bayar ulang; murid hanya dapat memesan lagi dari awal.
- [ ] Setelah menekan "Ajukan permintaan", murid sampai di Detail pesanan tanpa menekan tombol lain.
- [ ] Murid yang baru mendaftar dari ringkasan melihat bahwa permintaannya belum terkirim sampai ia menekan "Ajukan permintaan".
- [ ] Untuk kelas yang kurang dari 24 jam lagi, aturan batal di ringkasan tidak menjanjikan uang kembali penuh di luar 15 menit setelah membayar.
- [ ] Setelah permintaan ditolak atau tidak dijawab, murid dapat mengajukan permintaan ke tentor lain tanpa mengisi ulang catatan, durasi, dan mode.
- [ ] Mengganti mode atau tempat mengosongkan jam yang sudah dipilih, tetapi tidak mengubah topik, catatan, dan durasi.
- [ ] Hari tanpa jam kosong menampilkan jam kosong terdekat, bukan halaman kosong.
- [ ] Murid yang jamnya baru saja diambil murid lain dapat memilih jam lain tanpa mengisi ulang pilihan lainnya.
- [ ] Tombol "Batalkan permintaan" tersedia selama pesanan belum dibayar.
- [ ] Tombol "Simpan gambar QR" menyimpan kode QRIS sebagai gambar di HP murid.
- [ ] Pilihan jadwal baru terbuka setelah murid memilih mode, dan tempat bila tatap muka.
- [ ] Murid yang belum memiliki tujuan uang kembali diminta mengisi rekening atau e-wallet; pada uang kembali berikutnya tujuan itu sudah terisi.
- [ ] Murid yang membatalkan dalam 15 menit setelah membayar melihat status refund penuh, kecuali pada kelas kelompok yang kurang dari 3 jam lagi.
- [ ] Layar pembatalan menampilkan besar refund (penuh, 50%, atau tidak ada) sesuai sisa waktu sebelum sesi, sebelum murid mengonfirmasi.
- [ ] Penarikan pertama dapat diajukan berapa pun jumlahnya; penarikan berikutnya di bawah Rp50.000 tidak dapat diajukan, dan jumlah yang diterima tentor sama dengan jumlah yang ditarik.
- [ ] Jam yang sedang menunggu respons tentor atau pembayaran tidak dapat dipilih murid lain.
- [ ] Pengajuan jadwal ulang hanya tersedia sampai 24 jam sebelum sesi, dan pihak lain menerima notifikasi untuk menerima atau menolak.
- [ ] Tombol "Pesan lagi" membuka pemesanan dengan kelas, topik, durasi, mode, dan tempat yang sama sudah terisi, dan murid dapat mengganti mode atau tempat sebelum memilih jadwal.
- [ ] Bila tentor membatalkan, murid menerima notifikasi dan status refund penuh, kecuali bila ia memilih tentor pengganti.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
