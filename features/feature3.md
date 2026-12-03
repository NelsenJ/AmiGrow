# Feature 3: Sistem Escrow (Rekening Bersama)

[Kembali ke README](../README.md)

## Description
Murid membayar per sesi di muka, dana ditahan oleh aplikasi, dan baru dicairkan ke saldo tentor setelah kelas selesai dikonfirmasi. Ini melindungi kedua belah pihak, termasuk murid yang belajar dengan tentor yang tidak dikenalnya dari kampus lain.

## Capabilities
- MUST: Pembayaran di muka per sesi lewat QRIS atau Virtual Account (VA).
- MUST: Menampilkan status dana yang jelas: Menunggu Pembayaran → Dana Ditahan → Kelas Selesai → Dana Dicairkan.
- MUST: Mencairkan dana ke saldo tentor hanya setelah kelas dikonfirmasi selesai.
- SHOULD: Menampilkan rincian biaya (tarif tentor, biaya layanan jika ada) sebelum bayar.
- MUST NOT: Mencairkan dana sebelum konfirmasi selesai, kecuali melalui keputusan penyelesaian komplain.

## Acceptance Criteria
- [ ] Murid dapat melihat posisi dananya kapan saja lewat status/tracker yang konsisten di layar pesanan.
- [ ] Layar pembayaran menampilkan total biaya, metode (QRIS/VA), dan batas waktu bayar dengan jelas.
- [ ] Tentor melihat saldo "Ditahan" dan "Tersedia" secara terpisah.
- [ ] Pembayaran gagal/kedaluwarsa menampilkan status dan opsi bayar ulang.

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
