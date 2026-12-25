# Feature 4: Pembelajaran Hybrid & Keamanan Offline

[Kembali ke README](../../README.md)

## Description
Kelas dapat dilakukan online lewat meeting di dalam aplikasi atau tatap muka di kampus tentor atau kampus murid, dengan fitur keamanan agar murid dan tentor merasa aman dan kehadiran sesi dapat dibuktikan. Mode tatap muka tersedia bila murid dan tentor berada di kota kampus yang sama.

## Capabilities
- MUST: Mendukung kelas online lewat meeting di dalam aplikasi, untuk semua pasangan murid-tentor.
- MUST: Mendukung kelas tatap muka di area publik kampus tentor atau kampus murid, untuk pasangan murid-tentor yang berada di kota kampus yang sama.
- MUST: Murid memilih kampus tentor atau kampus murid saat memesan; tempat ini sudah pasti sejak pesanan diajukan dan tidak diubah lewat chat.
- MUST: Murid dan tentor yang dapat bertatap muka tetap bebas memilih online.
- MUST: Mode kelas tersedia sebagai filter pencarian: Online menampilkan semua tentor, Tatap muka hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid.
- MUST: Fitur Share Live Session (tombol "Bagikan info kelas") agar pengguna bisa membagikan info sesi ke teman.
- MUST: Tombol "Masuk kelas" aktif 10 menit sebelum jadwal mulai.
- MUST: Meeting memiliki tombol mikrofon, kamera, chat, keluar, dan papan tulis bersama.
- MUST: Kelas online mencatat otomatis waktu masuk dan keluar murid dan tentor di meeting sebagai bukti kehadiran untuk keperluan sengketa.
- MUST: Kelas tatap muka, privat maupun kelompok, dimulai dengan kode 4 angka: kode tampil di HP tentor, lalu murid mengetiknya di HP masing-masing; waktu hadir tercatat otomatis.
- MUST: Pada kelas kelompok, semua murid memakai kode yang sama; kelas mulai saat murid pertama memasukkan kode, dan HP tentor menampilkan siapa yang sudah hadir.
- MUST: Bila kode belum dimasukkan 15 menit setelah jadwal mulai, aplikasi bertanya ke tentor dan murid siapa yang belum datang, dengan pilihan "Tentor tidak hadir" (di HP murid) atau "Murid tidak hadir" (di HP tentor), "Aku masih di jalan", dan "Semua sudah datang".
- MUST: Bila kode tidak bisa dipakai (misalnya HP atau internet mati) atau ada yang tidak datang, pihak yang hadir memotret tempat kelas lewat kamera aplikasi; wajah tidak perlu terlihat.
- MUST NOT: Meminta foto bersama murid dan tentor.
- MUST: Foto tempat hanya dapat dilihat murid dan tentor di detail pesanan, dan dibuka tim AmiGrow hanya saat ada komplain; foto dihapus otomatis 30 hari setelah sesi bila tidak ada sengketa.
- MUST: Bila murid belum hadir 10 menit setelah jadwal mulai, sistem mengirim pengingat bahwa tentornya sudah menunggu.
- MUST: Bila murid belum hadir 30 menit setelah jadwal mulai, tentor dapat menekan "Murid tidak hadir" (lihat [Feature 8](komplain-refund.md)).
- MUST: Bila tentor belum hadir 15 menit setelah jadwal mulai, murid dapat menekan "Tentor tidak hadir" (lihat [Feature 8](komplain-refund.md)).
- MUST: Untuk kelas tatap muka, pengguna yang menekan salah satu tombol itu memotret tempat kelas lewat kamera aplikasi (bukan galeri); waktu tercatat otomatis, dan wajah tidak perlu terlihat.
- MUST: Untuk kelas online, catatan masuk dan keluar meeting menjadi bukti, tanpa foto.
- MUST NOT: Mencatat atau memantau lokasi pengguna.
- MUST: Kelas tetap berakhir sesuai jadwal walaupun murid terlambat; tentor boleh menambah waktu, tetapi tidak wajib.
- MUST: Pada kelas online, tombol "Akhiri kelas" di HP tentor baru muncul pada jam selesai; kelas tetap terbuka sampai tombol itu ditekan atau berakhir otomatis.
- MUST: Kelas online berakhir otomatis bila tentor tidak sedang di dalam kelas dan jam selesai sudah lewat; kelas tatap muka berakhir pada jam selesai terjadwal. Batas 24 jam untuk pencairan dan komplain dihitung dari saat kelas berakhir.
- MUST: Pada hari kelas, tombol utama di Detail pesanan adalah "Masuk kelas" (online), atau "Masukkan kode" di HP murid dan "Lihat kode" di HP tentor (tatap muka); selama kelas bersama teman baru dibayar 1 murid, tombol utama murid adalah "Bagikan tautan" sampai 2 jam sebelum kelas.
- MUST: Bila video call kelas privat mati karena gangguan dan tidak dapat dibuka lagi, murid memilih "Jadwal ulang" tanpa biaya atau "Uang kembali"; tidak ada yang mendapat pelanggaran.
- MUST: Pada kelas kelompok, gangguan video call dan beda tempat menunggu hanya mendapat refund penuh, tanpa jadwal ulang dan tanpa pelanggaran.
- SHOULD: Pengingat sebelum kelas dimulai.
- MUST NOT: Mengizinkan pertemuan di luar kampus tentor atau kampus murid, termasuk rumah, kos, dan kafe.
- MUST NOT: Menampilkan opsi tatap muka untuk murid dan tentor yang berada di kota kampus berbeda.

## Acceptance Criteria
- [ ] Pengguna dapat memilih mode Online atau Tatap muka saat memesan dan pilihannya terlihat jelas di detail pesanan.
- [ ] Filter Tatap muka hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid, sedangkan filter Online menampilkan semua tentor.
- [ ] Murid dan tentor dapat masuk meeting kelas online dari layar kelas tanpa membuka aplikasi lain.
- [ ] Untuk pasangan beda kota kampus, opsi tatap muka tidak muncul dan hanya online yang ditawarkan, dengan penjelasan singkat alasannya.
- [ ] Pilihan tempat saat memesan hanya berisi kampus tentor dan kampus murid (satu pilihan bila kampusnya sama), dan pilihan itu terlihat di detail pesanan.
- [ ] Pemilihan tempat menampilkan pengingat untuk tidak bertemu di rumah, kos, atau tempat tertutup lain sebelum permintaan diajukan.
- [ ] Share Live Session dapat dikirim ke kontak dalam maksimal 2 langkah dari detail pesanan atau layar kelas.
- [ ] Waktu masuk dan keluar meeting kelas online tersimpan dan dapat dipakai tim AmiGrow saat meninjau komplain.
- [ ] Pada kelas kelompok, HP tentor menampilkan daftar murid dengan status Hadir atau Belum.
- [ ] Kode yang benar mengubah label kelas menjadi Berlangsung (status dana tetap Dana Ditahan); kode yang salah menampilkan pesan dan dapat dicoba lagi.
- [ ] Foto tempat hanya dapat diambil dengan kamera aplikasi; foto dari galeri tidak dapat dipilih.
- [ ] Layar gangguan video call menampilkan dua tombol: "Jadwal ulang" dan "Uang kembali"; pada kelas kelompok hanya "Uang kembali".
- [ ] Unggah foto memberi umpan balik sukses/gagal yang jelas; jika gagal ada opsi coba lagi.
- [ ] Foto tampil di detail pesanan murid dan tentor, lalu terhapus 30 hari setelah sesi bila tidak ada sengketa.
- [ ] Tombol "Murid tidak hadir" baru aktif 30 menit setelah jadwal mulai, dan tombol "Tentor tidak hadir" baru aktif setelah 15 menit.
- [ ] Untuk kelas tatap muka, tombol tidak dapat dikirim tanpa foto tempat dari kamera aplikasi.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
