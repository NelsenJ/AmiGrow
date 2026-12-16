# Feature 4: Pembelajaran Hybrid & Keamanan Offline

[Kembali ke README](../README.md)

## Description
Kelas dapat dilakukan online lewat meeting di dalam aplikasi atau tatap muka di area publik kampus, dengan fitur keamanan agar murid dan tentor merasa aman dan kehadiran sesi dapat dibuktikan. Mode tatap muka tersedia bila murid dan tentor berada di kota kampus yang sama.

## Capabilities
- MUST: Mendukung kelas online lewat meeting di dalam aplikasi, untuk semua pasangan murid-tentor.
- MUST: Mendukung kelas tatap muka dengan rekomendasi titik temu aman di area publik kampus, untuk pasangan murid-tentor yang berada di kota kampus yang sama.
- MUST: Pada pasangan beda kampus satu kota, murid memilih kampus tentor atau kampus murid saat memesan; pilihan ini hanya pilihan awal dan masih dapat didiskusikan dan diubah lewat chat.
- MUST: Murid dan tentor yang dapat bertatap muka tetap bebas memilih online.
- MUST: Mode kelas tersedia sebagai filter pencarian: Online menampilkan semua tentor, Offline hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid.
- MUST: Fitur Share Live Session agar pengguna bisa membagikan info sesi ke teman.
- MUST: Kelas online mencatat otomatis waktu masuk dan keluar murid dan tentor di meeting sebagai bukti kehadiran untuk keperluan sengketa.
- MUST: Untuk kelas tatap muka, tentor wajib mengunggah foto dokumentasi berdua saat sesi dimulai lewat kamera aplikasi (bukan galeri), dengan waktu dan lokasi tercatat otomatis, sebagai bukti kehadiran untuk keperluan sengketa.
- MUST: Foto dokumentasi hanya dapat dilihat murid dan tentor di detail pesanan, dan dibuka tim AmiGrow hanya saat ada komplain; foto dihapus otomatis 30 hari setelah sesi bila tidak ada sengketa.
- SHOULD: Pengingat sebelum kelas dimulai.
- MUST NOT: Merekomendasikan lokasi pertemuan yang tertutup/pribadi.
- MUST NOT: Menampilkan opsi tatap muka untuk murid dan tentor yang berada di kota kampus berbeda.

## Acceptance Criteria
- [ ] Pengguna dapat memilih mode online/offline saat memesan dan pilihannya terlihat jelas di detail pesanan.
- [ ] Filter Offline hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid, sedangkan filter Online menampilkan semua tentor.
- [ ] Murid dan tentor dapat masuk meeting kelas online dari layar kelas tanpa membuka aplikasi lain.
- [ ] Untuk pasangan beda kota kampus, opsi tatap muka tidak muncul dan hanya online yang ditawarkan, dengan penjelasan singkat alasannya.
- [ ] Untuk pasangan beda kampus satu kota, murid dapat memilih kampus tentor atau kampus murid saat memesan, dan lokasi terpilih terlihat di detail pesanan.
- [ ] Untuk kelas offline, daftar titik temu aman tampil dengan nama lokasi dan keterangan singkat.
- [ ] Share Live Session dapat dikirim ke kontak dalam maksimal 2 langkah dari layar kelas.
- [ ] Waktu masuk dan keluar meeting kelas online tersimpan dan dapat dipakai tim AmiGrow saat meninjau komplain.
- [ ] Tentor dapat mengambil foto dokumentasi dari layar kelas tatap muka dengan kamera aplikasi; foto dari galeri tidak dapat dipilih.
- [ ] Unggah foto memberi umpan balik sukses/gagal yang jelas; jika gagal ada opsi coba lagi.
- [ ] Foto tampil di detail pesanan murid dan tentor, lalu terhapus 30 hari setelah sesi bila tidak ada sengketa.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
