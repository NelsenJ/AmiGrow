# Feature 8: Penanganan Edge Case (Penolakan Dokumen, Komplain & Refund)

[Kembali ke README](../README.md)

## Description
Alur yang jelas saat terjadi masalah, yaitu dokumen verifikasi ditolak atau tentor tidak hadir, sehingga pengguna tidak bingung dan tetap percaya pada platform.

## Capabilities
- MUST: Layar penolakan dokumen yang menjelaskan alasan dan langkah perbaikan, serta tombol unggah ulang.
- MUST: Fitur komplain jika tentor tidak hadir atau sesi bermasalah.
- MUST: Alur refund dana escrow ke murid bila komplain valid.
- SHOULD: Menampilkan estimasi waktu proses komplain/refund.
- MUST NOT: Menampilkan pesan error generik tanpa langkah lanjut.

## Acceptance Criteria
- [ ] Penolakan dokumen menampilkan alasan spesifik (misalnya foto buram, nama tidak cocok) dan solusinya.
- [ ] Murid dapat mengajukan komplain dari layar pesanan dalam maksimal 3 langkah.
- [ ] Status komplain/refund dapat dipantau (Diajukan, Ditinjau, Selesai).
- [ ] Setelah refund disetujui, status dana berubah jelas dan murid menerima notifikasi.

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
