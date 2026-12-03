# Feature 4: Pembelajaran Hybrid & Keamanan Offline

[Kembali ke README](../README.md)

## Description
Kelas dapat dilakukan online atau tatap muka di area publik kampus, dengan fitur keamanan agar murid dan tentor merasa aman dan penyelesaian kelas terverifikasi. Mode tatap muka hanya tersedia bila murid dan tentor satu kampus.

## Capabilities
- MUST: Mendukung kelas online dengan tautan Google Meet yang dibuat otomatis, untuk semua pasangan murid-tentor (satu kampus maupun beda kampus).
- MUST: Mendukung kelas tatap muka dengan rekomendasi titik temu aman di area publik kampus, hanya untuk pasangan murid-tentor yang satu kampus.
- MUST: Murid dan tentor yang satu kampus tetap bebas memilih online meskipun tatap muka tersedia.
- MUST: Fitur Share Live Session agar pengguna bisa membagikan info sesi ke teman.
- MUST: Validasi kelas selesai lewat Scan QR atau OTP.
- SHOULD: Pengingat sebelum kelas dimulai.
- MUST NOT: Merekomendasikan lokasi pertemuan yang tertutup/pribadi.
- MUST NOT: Menampilkan opsi tatap muka untuk murid dan tentor dari kampus berbeda.

## Acceptance Criteria
- [ ] Pengguna dapat memilih mode online/offline saat memesan dan pilihannya terlihat jelas di detail pesanan.
- [ ] Untuk pasangan beda kampus, opsi tatap muka tidak muncul dan hanya online yang ditawarkan, dengan penjelasan singkat alasannya.
- [ ] Untuk kelas offline, daftar titik temu aman tampil dengan nama lokasi dan keterangan singkat.
- [ ] Share Live Session dapat dikirim ke kontak dalam maksimal 2 langkah dari layar kelas.
- [ ] Validasi selesai lewat QR/OTP memberi umpan balik sukses/gagal yang jelas; jika gagal ada opsi coba lagi atau bantuan.

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
