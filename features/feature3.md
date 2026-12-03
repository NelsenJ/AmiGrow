# Feature 3: Sistem Escrow (Rekening Bersama)

[Kembali ke README](../README.md)

## Description
Murid membayar per sesi di muka, dana ditahan oleh aplikasi, dan baru dicairkan ke saldo tentor setelah kelas selesai dikonfirmasi. Ini melindungi kedua belah pihak, termasuk murid yang belajar dengan tentor yang tidak dikenalnya dari kampus lain.

## Capabilities
- MUST: Pembayaran di muka per sesi lewat QRIS atau Virtual Account (VA).
- MUST: Murid memilih durasi sesi 60, 90, atau 120 menit; harga sesi dihitung dari tarif per jam tentor sesuai durasi.
- MUST: Durasi di luar pilihan tetap dapat disepakati murid dan tentor lewat chat; harga dihitung proporsional dari tarif per jam tentor.
- MUST: Menampilkan harga final sebelum murid membayar.
- MUST: Menampilkan status dana yang jelas: Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan.
- MUST: Mencairkan dana ke saldo tentor hanya setelah kelas dikonfirmasi selesai.
- SHOULD: Menampilkan rincian biaya (tarif per jam, durasi, biaya layanan jika ada) sebelum bayar.
- MUST NOT: Mencairkan dana sebelum konfirmasi selesai, kecuali melalui keputusan penyelesaian komplain.

## Acceptance Criteria
- [ ] Murid dapat melihat posisi dananya kapan saja lewat status/tracker yang konsisten di layar pesanan.
- [ ] Layar pembayaran menampilkan total biaya, metode (QRIS/VA), dan batas waktu bayar dengan jelas.
- [ ] Murid dapat memilih durasi 60/90/120 menit dan melihat harga berubah sesuai pilihan.
- [ ] Durasi kustom yang disepakati di chat tampil di layar checkout dengan harga final sebelum murid membayar.
- [ ] Tentor melihat saldo "Ditahan" dan "Tersedia" secara terpisah.
- [ ] Pembayaran gagal/kedaluwarsa menampilkan status dan opsi bayar ulang.

## Belum Ditentukan
- Skema biaya layanan platform (siapa yang menanggung): [belum ditentukan]
- Jumlah murid per sesi (privat 1 murid atau boleh lebih): [belum ditentukan]
- Kebijakan pembatalan sesi oleh murid: [belum ditentukan]

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
