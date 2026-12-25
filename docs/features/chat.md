# Feature 5: Chat Anti-Bypass

[Kembali ke README](../../README.md)

## Description
Seluruh komunikasi murid dan tentor, yaitu chat dan meeting kelas online, berlangsung di dalam aplikasi, dengan sensor otomatis pada kontak pribadi agar transaksi tidak pindah ke luar platform.

## Capabilities
- MUST: Chat in-app antara murid dan tentor, sebelum pembayaran, sesudah pembayaran, dan setelah kelas selesai, termasuk untuk berkoordinasi sebelum kelas. Tempat tatap muka tidak diubah lewat chat.
- MUST: Sensor otomatis pada nomor HP dan akun medsos di dalam pesan, sebelum dan sesudah pembayaran.
- SHOULD: Menampilkan peringatan ramah saat pesan disensor, menjelaskan alasannya.
- MUST NOT: Menyediakan akses WhatsApp atau kontak pribadi murid dan tentor.
- MUST NOT: Mengirim pesan berisi kontak pribadi secara utuh.

## Acceptance Criteria
- [ ] Pesan berisi nomor HP/medsos tampil tersensor (misalnya `08••••••••`) dan pengirim melihat penjelasan singkat.
- [ ] Chat tetap tersedia setelah pembayaran dan setelah sesi selesai, kecuali diputus karena laporan ancaman atau pelecehan, tanpa tombol ke aplikasi lain.
- [ ] Pengguna memahami alasan sensor tanpa merasa dituduh (copy/microcopy ramah).

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
