# Feature 3: Sistem Escrow (Rekening Bersama)

[Kembali ke README](../README.md)

## Description
Murid mengajukan sesi, dan setelah tentor menerima, murid membayar per sesi di muka. Dana ditahan oleh aplikasi, lalu dicairkan ke saldo tentor setelah murid mengonfirmasi kelas selesai, atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain. Ini melindungi kedua belah pihak, termasuk murid yang belajar dengan tentor yang tidak dikenalnya dari kampus lain.

## Capabilities
- MUST: Murid mengajukan permintaan sesi terlebih dahulu; layar pembayaran baru dibuka setelah tentor menerima.
- MUST: Tentor menerima atau menolak permintaan dalam 12 jam; permintaan tanpa respons menjadi kedaluwarsa dan murid menerima notifikasi.
- MUST: Pembayaran di muka per sesi lewat QRIS atau Virtual Account (VA) setelah permintaan diterima.
- MUST: Murid memilih durasi sesi 60, 90, atau 120 menit; harga sesi dihitung dari tarif per jam tentor sesuai durasi.
- MUST: Durasi di luar pilihan tetap dapat disepakati murid dan tentor lewat chat; harga dihitung proporsional dari tarif per jam tentor.
- MUST: Menampilkan harga final sebelum murid membayar.
- MUST: Menampilkan status dana yang jelas: Menunggu Persetujuan Tentor → Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan.
- MUST: Mengirim notifikasi ke murid setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah", disertai pengingat bahwa dana cair otomatis dalam 24 jam.
- MUST: Mencairkan dana ke saldo tentor setelah murid menekan "Selesai", atau otomatis 24 jam setelah sesi berakhir bila tidak ada komplain.
- MUST: Menahan dana selama komplain ditinjau (lihat [Feature 8](feature8.md)).
- MUST: Tentor dapat menarik saldo yang sudah tersedia kapan saja ke e-wallet atau rekening.
- SHOULD: Menampilkan rincian biaya (tarif per jam, durasi, biaya layanan jika ada) sebelum bayar.
- SHOULD: Mengunci jam yang diminta selama menunggu respons tentor dan pembayaran, lalu melepasnya otomatis bila kedaluwarsa. [Asumsi]
- MUST NOT: Mencairkan dana sebelum murid menekan "Selesai" atau batas 24 jam berakhir, kecuali melalui keputusan penyelesaian komplain.

## Acceptance Criteria
- [ ] Murid dapat melihat posisi dananya kapan saja lewat status/tracker yang konsisten di layar pesanan.
- [ ] Layar pembayaran hanya muncul setelah tentor menerima, dan menampilkan total biaya, metode (QRIS/VA), dan batas waktu bayar dengan jelas.
- [ ] Permintaan yang tidak direspons tentor dalam 12 jam berstatus Kedaluwarsa dan murid menerima notifikasi.
- [ ] Murid dapat memilih durasi 60/90/120 menit dan melihat harga berubah sesuai pilihan.
- [ ] Durasi kustom yang disepakati di chat tampil di layar checkout dengan harga final sebelum murid membayar.
- [ ] Notifikasi konfirmasi muncul setelah sesi berakhir dengan tombol "Selesai" dan "Ada masalah".
- [ ] Bila murid tidak menekan tombol dan tidak ada komplain, status dana berubah menjadi Dicairkan 24 jam setelah sesi berakhir.
- [ ] Tentor melihat saldo "Ditahan" dan "Tersedia" secara terpisah, dan dapat menarik saldo "Tersedia" ke e-wallet atau rekening.
- [ ] Pembayaran gagal/kedaluwarsa menampilkan status dan opsi bayar ulang.

## Belum Ditentukan
- Skema biaya layanan platform (siapa yang menanggung): [belum ditentukan]
- Jumlah murid per sesi (privat 1 murid atau boleh lebih): [belum ditentukan]
- Batas waktu murid membayar setelah permintaan diterima: [belum ditentukan]
- Minimal penarikan saldo tentor: [belum ditentukan]
- Kebijakan pembatalan sesi oleh murid: sementara refund penuh bila batal 24 jam atau lebih sebelum sesi dan tidak ada refund di bawah itu; [belum ditentukan secara pasti]

## Persona Terkait
- [Persona 1: Murid (Satu Kampus)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
