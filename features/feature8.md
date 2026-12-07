# Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)

[Kembali ke README](../README.md)

## Description
Alur yang jelas saat terjadi masalah, yaitu dokumen verifikasi ditolak, tentor tidak hadir, atau sesi bermasalah, sehingga pengguna tidak bingung dan tetap percaya pada platform. Komplain melibatkan murid dan tentor, dan hasilnya diputuskan oleh tim AmiGrow.

## Capabilities
- MUST: Layar penolakan dokumen yang menjelaskan alasan dan langkah perbaikan, serta tombol unggah ulang.
- MUST: Fitur komplain jika tentor tidak hadir atau sesi bermasalah, yang dapat dibuka dari layar pesanan atau dari tombol "Ada masalah" pada notifikasi konfirmasi.
- MUST: Tentor yang dikomplain dapat menanggapi sebelum komplain diputuskan.
- MUST: Tim AmiGrow memutuskan hasil komplain berdasarkan data sistem dan tanggapan murid dan tentor.
- MUST: Menahan dana escrow selama komplain ditinjau.
- MUST: Alur refund dana escrow ke murid bila tentor tidak hadir, sesi tidak terlaksana, atau murid membatalkan sesuai kebijakan pembatalan (lihat [Feature 3](feature3.md)).
- MUST: Tentor yang berulang kali tidak hadir menerima peringatan, lalu penangguhan sementara bila berulang.
- MUST NOT: Memberikan refund di luar kondisi tentor tidak hadir, sesi tidak terlaksana, atau pembatalan yang memenuhi kebijakan pembatalan.
- SHOULD: Menampilkan estimasi waktu proses komplain/refund.
- MUST NOT: Menampilkan pesan error generik tanpa langkah lanjut.

## Acceptance Criteria
- [ ] Penolakan dokumen menampilkan alasan spesifik (misalnya foto buram, nama tidak cocok) dan solusinya.
- [ ] Murid dapat mengajukan komplain dari layar pesanan dalam maksimal 3 langkah.
- [ ] Tombol "Ada masalah" pada notifikasi konfirmasi membuka alur komplain.
- [ ] Tentor menerima notifikasi komplain dan dapat menanggapi dari layar pesanan.
- [ ] Status komplain/refund dapat dipantau murid dan tentor (Diajukan, Ditinjau, Selesai).
- [ ] Setelah refund disetujui, status dana berubah jelas dan murid menerima notifikasi.
- [ ] Tentor yang ditangguhkan melihat alasan dan langkah lanjut di aplikasi.

## Belum Ditentukan
- Isi yang wajib diisi murid saat komplain: [alasan saja / alasan + keterangan singkat dengan bukti opsional / alasan + bukti wajib] belum ditentukan
- Batas waktu tentor menanggapi komplain: [belum ditentukan]
- Jumlah pelanggaran sebelum penangguhan dan lama penangguhan tentor: [belum ditentukan]
- Penanganan komplain di luar cakupan refund (misalnya kualitas sesi): [belum ditentukan]

## Persona Terkait
- [Persona 1: Murid (Satu Kampus)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
