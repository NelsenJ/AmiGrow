# Feature 5: Chat Anti-Bypass

[Kembali ke README](../README.md)

## Description
Komunikasi sebelum pembayaran hanya bisa dilakukan di dalam aplikasi, dengan sensor otomatis pada kontak pribadi agar transaksi tidak pindah ke luar platform.

## Capabilities
- MUST: Chat in-app antara murid dan tentor sebelum pembayaran.
- MUST: Sensor otomatis pada nomor HP dan akun medsos di dalam pesan.
- MUST: Membuka akses WhatsApp hanya setelah pembayaran lunas.
- SHOULD: Menampilkan peringatan ramah saat pesan disensor, menjelaskan alasannya.
- MUST NOT: Mengirim pesan berisi kontak pribadi secara utuh sebelum pembayaran.

## Acceptance Criteria
- [ ] Pesan berisi nomor HP/medsos tampil tersensor (misalnya `08••••••••`) dan pengirim melihat penjelasan singkat.
- [ ] Tombol "Lanjut ke WhatsApp" terkunci sebelum bayar dan terbuka setelah pembayaran lunas, dengan status yang jelas di kedua kondisi.
- [ ] Pengguna memahami alasan sensor tanpa merasa dituduh (copy/microcopy ramah).

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
