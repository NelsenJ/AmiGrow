# Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)

[Kembali ke README](../README.md)

## Description
Alur yang jelas saat terjadi masalah, yaitu dokumen verifikasi ditolak, tentor tidak hadir, atau sesi bermasalah, sehingga pengguna tidak bingung dan tetap percaya pada platform. Komplain melibatkan murid dan tentor, dan hasilnya diputuskan oleh tim AmiGrow.

## Capabilities
- MUST: Layar penolakan dokumen yang menjelaskan alasan dan langkah perbaikan, serta tombol unggah ulang.
- MUST: Fitur komplain jika tentor tidak hadir atau sesi bermasalah, yang dapat dibuka dari layar pesanan atau dari tombol "Ada masalah" pada notifikasi konfirmasi, paling lambat 24 jam setelah sesi berakhir.
- MUST: Saat komplain, murid memilih alasan dari daftar (tentor tidak hadir, sesi tidak terlaksana, lainnya), mengisi keterangan singkat, dan dapat melampirkan bukti foto atau screenshot secara opsional.
- MUST: Tentor yang dikomplain dapat menanggapi paling lambat 24 jam; bila lewat, tim AmiGrow memutuskan tanpa tanggapan tentor.
- MUST: Tim AmiGrow memutuskan hasil komplain paling lambat 3x24 jam setelah tanggapan tentor masuk atau batas tanggapan lewat, berdasarkan data sistem (catatan masuk-keluar meeting untuk kelas online, foto dokumentasi untuk kelas tatap muka) dan tanggapan murid dan tentor.
- MUST: Menahan dana escrow selama komplain ditinjau.
- MUST: Alur refund dana escrow ke murid bila tentor tidak hadir, tentor membatalkan, sesi tidak terlaksana, atau murid membatalkan sesuai kebijakan pembatalan (lihat [Feature 3](feature3.md)).
- MUST: Tidak hadir atau membatalkan kurang dari 24 jam sebelum sesi dihitung sebagai pelanggaran tentor, dihitung per semester: pelanggaran ke-1 peringatan, ke-2 penangguhan 7 hari, ke-3 penangguhan 30 hari, ke-4 mode Mengajar ditutup permanen (akun tetap bisa dipakai untuk belajar, dan tentor dapat mengajukan banding).
- MUST: Selama penangguhan, tentor disembunyikan dari pencarian dan tidak dapat menerima pesanan baru; sesi yang sudah dibayar tetap berjalan, dan murid boleh membatalkannya dengan refund penuh.
- MUST: Ketidakpuasan atas kualitas sesi yang terlaksana disampaikan lewat ulasan dan laporan tentor, tanpa refund; laporan berulang ditinjau tim AmiGrow dan dapat berujung peringatan.
- MUST NOT: Memberikan refund di luar kondisi tentor tidak hadir, tentor membatalkan, sesi tidak terlaksana, atau pembatalan murid yang memenuhi kebijakan pembatalan.
- SHOULD: Menampilkan estimasi waktu proses komplain/refund (tanggapan tentor 24 jam, keputusan tim 3x24 jam).
- MUST NOT: Menampilkan pesan error generik tanpa langkah lanjut.

## Acceptance Criteria
- [ ] Penolakan dokumen menampilkan alasan spesifik (misalnya foto buram, nama tidak cocok) dan solusinya.
- [ ] Murid dapat mengajukan komplain dari layar pesanan dalam maksimal 3 langkah.
- [ ] Tombol "Ada masalah" pada notifikasi konfirmasi membuka alur komplain.
- [ ] Tentor menerima notifikasi komplain dan dapat menanggapi dari layar pesanan.
- [ ] Status komplain/refund dapat dipantau murid dan tentor (Diajukan, Ditinjau, Selesai).
- [ ] Setelah refund disetujui, status dana berubah jelas dan murid menerima notifikasi.
- [ ] Tentor yang ditangguhkan melihat alasan, lama penangguhan, dan jumlah pelanggaran semester ini di aplikasi.
- [ ] Murid yang sesinya dengan tentor tertangguh dapat membatalkan sesi itu dengan refund penuh.
- [ ] Form komplain hanya mewajibkan alasan dan keterangan singkat; lampiran bukti dapat dilewati.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
