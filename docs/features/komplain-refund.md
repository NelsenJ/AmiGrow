# Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)

[Kembali ke README](../../README.md)

## Description
Alur yang jelas saat terjadi masalah, yaitu dokumen verifikasi ditolak, tentor tidak hadir, atau sesi bermasalah, sehingga pengguna tidak bingung dan tetap percaya pada platform. Komplain melibatkan murid dan tentor, dan hasilnya diputuskan oleh tim AmiGrow.

## Capabilities
- MUST: Layar penolakan dokumen yang menjelaskan alasan dan langkah perbaikan, serta tombol unggah ulang.
- MUST: Fitur komplain jika tentor tidak hadir atau sesi bermasalah, yang dapat dibuka dari layar pesanan atau dari tombol "Ada masalah" pada notifikasi konfirmasi, paling lambat 24 jam setelah sesi berakhir dan selama murid belum menekan "Selesai".
- MUST: Saat komplain, murid memilih alasan dari daftar (tentor tidak hadir, sesi tidak terlaksana, lainnya), mengisi keterangan singkat, dan dapat melampirkan bukti foto atau screenshot secara opsional.
- MUST: Tentor yang dikomplain dapat menanggapi paling lambat 24 jam; bila lewat, tim AmiGrow memutuskan tanpa tanggapan tentor.
- MUST: Tim AmiGrow memutuskan hasil komplain paling lambat 3x24 jam setelah tanggapan tentor masuk atau batas tanggapan lewat, berdasarkan data sistem (catatan masuk-keluar meeting untuk kelas online, kode mulai dan foto tempat untuk kelas tatap muka) dan tanggapan murid dan tentor.
- MUST: Murid memiliki tombol "Tentor tidak hadir" dan tentor memiliki tombol "Murid tidak hadir"; syarat waktu dan buktinya ada di [Feature 4](kelas-online-tatap-muka.md).
- MUST: Pihak lain mendapat notifikasi dan dapat membantah dalam 24 jam; bila tidak dibantah, dana mengikuti tombol yang ditekan (tentor tidak hadir: refund penuh ke murid; murid tidak hadir: tentor dibayar penuh).
- MUST: Bila kedua tombol ditekan, dana tetap ditahan dan tim AmiGrow memeriksa foto tempat, chat, dan catatan meeting.
- MUST: Bila keduanya terbukti datang tetapi menunggu di tempat berbeda, murid memilih "Jadwal ulang" tanpa biaya atau "Uang kembali" (kelas kelompok hanya "Uang kembali"), dan tidak ada yang mendapat pelanggaran.
- MUST: Murid yang tidak hadir mendapat sanksi per semester: ke-1 dan ke-2 peringatan, ke-3 akun dibekukan 7 hari.
- MUST: Murid atau tentor yang terbukti berbohong soal kehadiran atau komplain ditangguhkan 30 hari, dan kedua kalinya ditutup permanen. Bila tidak jelas siapa yang benar, tidak ada yang mendapat sanksi.
- MUST: Layar hasil komplain menampilkan keputusan tim AmiGrow, jumlah uang yang kembali, dan alasan singkatnya.
- MUST: Tim meninjau tentor yang dikomplain oleh beberapa murid berbeda.
- MUST: Bila tentor membatalkan kelas privat kurang dari 24 jam sebelum sesi, murid mendapat refund penuh dan aplikasi menampilkan tentor pengganti dengan mata kuliah, jam, dan mode yang cocok, bila ada.
- MUST: Bila murid belum memilih tentor pengganti atau uang kembali sampai 30 menit sebelum sesi, murid otomatis mendapat refund penuh.
- MUST: Tentor pengganti menjawab paling lambat 30 menit sebelum sesi; bila ditolak atau lewat, murid mendapat refund penuh. Selama menunggu, dana tetap ditahan dan murid tetap dapat memilih refund penuh.
- MUST: Murid dapat memindahkan dananya ke tentor pengganti tanpa membayar ulang bila harganya sama atau lebih murah; selisihnya dikembalikan.
- MUST: Tentor yang membatalkan sebelum murid membayar tidak mendapat pelanggaran.
- MUST: Tentor yang mengajar sesi pengganti garansi dibayar AmiGrow sesuai tarifnya.
- MUST: Setelah tentor mengirim laporan "Murid tidak hadir" untuk kelas privat, kelas dianggap selesai dan tentor boleh pergi. Pada kelas kelompok, laporan dibuat per murid dan kelas tetap berjalan untuk murid yang hadir.
- MUST: Setelah murid mengirim laporan "Tentor tidak hadir" untuk kelas privat, kelas ditutup dan murid boleh pergi; tentor melihat laporannya dan dapat membantah.
- MUST: Sebelum laporan tidak hadir, bantahan, atau komplain dikirim, layar memberi tahu bahwa keterangan yang terbukti bohong berakibat penangguhan 30 hari.
- MUST: Tentor dapat membatalkan karena darurat satu kali per semester tanpa pelanggaran dan tanpa surat bukti, asalkan sebelum sesi dimulai.
- MUST: Anggota tim yang dekat dengan salah satu pihak (teman dekat, pasangan, keluarga, atau teman sekelompok) mundur dari komplain atau laporan itu, dan anggota lain yang menanganinya.
- MUST: Halaman komplain dan laporan memberi tahu bahwa chat terkait akan dibaca tim AmiGrow; tim hanya membaca chat pesanan yang dikomplain atau percakapan yang dilaporkan, selama kasusnya terbuka.
- MUST: Tombol lapor ancaman atau pelecehan terpisah dari komplain biasa, tersedia di detail pesanan, chat, dan profil.
- MUST: Setelah laporan ancaman atau pelecehan masuk, akun terlapor dibekukan sampai pemeriksaan selesai, semua kelas mereka berdua dibatalkan dengan refund penuh, dan chat ke pelapor diputus.
- MUST: Layar setelah melapor menyebutkan apa yang langsung dilakukan, bahwa nama pelapor dirahasiakan, dan cara menghubungi satgas kampus (Satgas PPKPT); bila kontaknya belum ada, layar memberi tahu cara mencarinya.
- MUST NOT: Memberi pelaku ancaman atau pelecehan waktu tanggapan 24 jam seperti komplain biasa sebelum akunnya dibekukan.
- MUST NOT: Memberi tahu terlapor siapa yang melaporkan ancaman atau pelecehan.
- MUST: Kelas yang dibatalkan karena laporan itu tampil di HP terlapor sebagai "Kelas ini dibatalkan", tanpa sebab.
- MUST: Menahan dana escrow selama komplain ditinjau.
- MUST: Alur refund dana escrow ke murid bila tentor tidak hadir, tentor membatalkan, sesi tidak terlaksana, atau murid membatalkan sesuai kebijakan pembatalan (lihat [Feature 3](pemesanan-pembayaran.md)).
- MUST: Tidak hadir atau membatalkan kurang dari 24 jam sebelum sesi dihitung sebagai pelanggaran tentor, dihitung per semester: pelanggaran ke-1 peringatan, ke-2 penangguhan 7 hari, ke-3 penangguhan 30 hari, ke-4 mode Mengajar ditutup permanen (akun tetap bisa dipakai untuk belajar, dan tentor dapat mengajukan banding).
- MUST: Selama penangguhan, tentor disembunyikan dari pencarian dan tidak dapat menerima pesanan baru; sesi yang sudah dibayar tetap berjalan, dan murid boleh membatalkannya dengan refund penuh.
- MUST: Bila mode Mengajar atau akun ditutup permanen, kelas yang belum berjalan dibatalkan dengan refund penuh ke murid; saldo dan uang kembali tetap dapat diambil.
- MUST: Ketidakpuasan atas kualitas sesi yang terlaksana disampaikan lewat ulasan dan laporan tentor, tanpa refund; laporan berulang ditinjau tim AmiGrow dan dapat berujung peringatan.
- MUST: Bila sesi pertama murid mengecewakan, murid mendapat satu sesi pengganti gratis dengan tentor lain; berlaku sekali per akun dan hanya untuk sesi pertama.
- MUST: Bila sesi pertama mendapat bintang 1 atau 2, aplikasi langsung menawarkan sesi pengganti setelah ulasan dikirim.
- MUST: Murid tidak membayar lagi untuk sesi pengganti.
- MUST: Garansi diajukan paling lambat 24 jam setelah sesi berakhir dengan alasan singkat.
- MUST: Selama batas itu, tombol "Ajukan garansi" tersedia di Detail pesanan sesi pertama, walaupun murid belum memberi ulasan.
- MUST: Sesi pengganti memakai mata kuliah dan durasi yang sama, dengan tentor yang tarifnya tidak lebih tinggi.
- MUST: Tentor sesi pertama tetap dibayar, dan laporannya dicatat.
- MUST: Pada kelas kelompok, garansi berlaku bila minimal separuh murid yang membayar melapor; penggantinya satu sesi kelompok dengan tentor lain. Murid pertama yang melapor memilih tentor dan jamnya, dan murid lain boleh ikut.
- MUST: Bila belum ada tentor pengganti yang cocok untuk garansi, jatah garansinya tersimpan dan murid dikabari saat ada.
- MUST: Jatah garansi baru terpakai setelah sesi pengganti selesai; bila tentor pengganti menolak, tidak menjawab, atau membatalkan, murid memilih tentor lain.
- MUST: Akun murid yang dibekukan tidak dapat memesan, tetapi kelas yang sudah dibayar tetap berjalan. Pengecualiannya laporan ancaman atau pelecehan, yang membatalkan kelas dengan pelapor.
- MUST: Tentor boleh menjelaskan materi dan contoh soal, tetapi dilarang mengerjakan tugas atau ujian murid (joki); aturan ini berlaku untuk murid dan tentor.
- MUST: Murid dan tentor dapat melaporkan joki lewat tombol lapor; tim AmiGrow bertindak berdasarkan laporan, dan sistem tidak memindai chat untuk mencari joki.
- MUST: Murid yang terbukti meminta joki mendapat sanksi per semester: ke-1 peringatan, ke-2 akun dibekukan 7 hari, ke-3 dibekukan 30 hari.
- MUST: Tentor yang terbukti mengerjakan joki ditangguhkan 30 hari, dan kedua kalinya mode Mengajar ditutup permanen.
- MUST: Pengguna yang mendapat sanksi dapat mengajukan banding satu kali untuk tiap sanksi, paling lambat 7 hari; banding dijawab dalam 3x24 jam, dan sanksi tetap berjalan selama diperiksa.
- MUST NOT: Memberikan refund di luar kondisi tentor tidak hadir, tentor membatalkan, sesi tidak terlaksana, gangguan video call, beda tempat menunggu, pembatalan murid yang memenuhi kebijakan pembatalan, tentor ditangguhkan, laporan ancaman atau pelecehan, kelas kelompok tersisa 1 murid, pembayaran yang masuk setelah batas waktu, selisih harga tentor pengganti, atau keputusan tim AmiGrow atas komplain.
- MUST: Pesan lewat "Hubungi tim AmiGrow" di Bantuan dijawab lewat email paling lama 1 hari kerja.
- SHOULD: Menampilkan estimasi waktu proses komplain/refund (tanggapan tentor 24 jam, keputusan tim 3x24 jam, uang kembali 1 hari kerja).
- MUST NOT: Menampilkan pesan error generik tanpa langkah lanjut.

## Acceptance Criteria
- [ ] Penolakan dokumen menampilkan alasan spesifik (misalnya foto buram, nama tidak cocok) dan solusinya.
- [ ] Murid dapat mengajukan komplain dari layar pesanan dalam maksimal 3 langkah.
- [ ] Tombol "Ada masalah" pada notifikasi konfirmasi membuka alur komplain.
- [ ] Tentor menerima notifikasi komplain dan dapat menanggapi dari layar pesanan.
- [ ] Status komplain/refund dapat dipantau murid dan tentor (Diajukan, Ditinjau, Diputuskan).
- [ ] Setelah refund disetujui, status dana berubah jelas dan murid menerima notifikasi.
- [ ] Pengguna yang mendapat sanksi melihat alasan, lama penangguhan, jumlah pelanggaran semester ini, dan tombol "Ajukan banding" dengan batas waktunya.
- [ ] Tombol "Ajukan banding" tidak tersedia setelah 7 hari atau setelah sekali dipakai untuk sanksi itu.
- [ ] Murid yang sesinya dengan tentor tertangguh dapat membatalkan sesi itu dengan refund penuh.
- [ ] Murid yang memenuhi syarat garansi dapat memilih tentor pengganti dan memesan tanpa layar pembayaran.
- [ ] Tawaran sesi pengganti muncul setelah bintang 1 atau 2 pada sesi pertama, dan tidak muncul pada sesi berikutnya.
- [ ] Akun yang sudah menyelesaikan sesi pengganti garansi tidak dapat mengajukannya lagi.
- [ ] Laporan ancaman atau pelecehan dapat dikirim dalam maksimal 3 langkah, tanpa wajib melampirkan bukti.
- [ ] Tombol lapor joki tersedia, dan pelapor melihat status laporannya.
- [ ] Setelah satu tombol tidak hadir ditekan, pihak lain menerima notifikasi berisi batas waktu membantah.
- [ ] Setelah kedua tombol ditekan, status dana tetap Ditahan dan pesanan berstatus Ditinjau.
- [ ] Murid yang sesinya dibatalkan mendadak melihat status refund, dan daftar tentor pengganti hanya bila ada yang cocok.
- [ ] Pilihan tentor pengganti tidak tampil bila sesi mulai 30 menit lagi atau kurang.
- [ ] Jatah batal darurat yang sudah dipakai tidak dapat dipilih lagi sampai semester berikutnya.
- [ ] Form komplain hanya mewajibkan alasan dan keterangan singkat; lampiran bukti dapat dilewati.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
