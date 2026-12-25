# Feature 1: Profil Akademik Tentor

[Kembali ke README](../../README.md)

## Description
Halaman profil yang menampilkan identitas akademik tentor dan kelas yang diajarkannya secara ringkas dan kredibel, agar murid bisa menilai kecocokan tentor dalam hitungan detik.

## Capabilities
- MUST: Menekan tentor di hasil pencarian membuka satu halaman tentor: kelas yang dicari paling atas, lalu profil, ulasan, dan kelas lainnya; tidak ada halaman detail kelas yang terpisah.
- MUST: Menampilkan foto, bio singkat, asal universitas (sebagai lencana yang jelas), jurusan, dan semester.
- MUST: Menampilkan daftar kelas beserta tarif per jam yang ditentukan tentor; nama kelas diambil dari mata kuliah di KHS tentor, dan tarif boleh berbeda untuk tiap kelas.
- MUST: Tentor menambahkan tag atau kata kunci pada tiap kelas untuk menjelaskan materi yang diajarkan (misalnya Dasar Pemrograman, Java, Python); setiap kelas wajib memiliki minimal 1 dan maksimal 5 tag, dan tag tampil di profil dan kartu hasil pencarian.
- MUST: Saat tentor mengetik tag, sistem menampilkan saran tag yang sudah ada; tentor dapat memilih saran atau membuat tag baru. Saran tag awal diambil dari mata kuliah yang paling sering disebut sulit di survei AmiGrow.
- MUST: Pencarian mencocokkan nama kelas dan tag, sehingga murid menemukan kelas yang setara dari kampus lain walaupun nama mata kuliahnya berbeda.
- MUST: Murid dapat menyaring hasil pencarian berdasarkan mode kelas, tag, dan bentuk kelas (Privat atau Kelompok). Filter Online menampilkan semua tentor; filter Tatap muka hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid.
- MUST: Murid dapat menyaring berdasarkan rentang tarif per jam dan mengurutkan hasil: Relevan (default), Tarif termurah, atau Rating tertinggi.
- MUST: Halaman Cari menampilkan pencarian terakhir murid sebelum ia mengetik.
- MUST: Bila pencarian tidak menemukan tentor, menampilkan saran mengubah filter dengan tombol cepat (misalnya Coba Online atau Hapus filter tarif).
- MUST: Kota pengguna diambil dari kota kampus yang dipilih saat pertama membuka AmiGrow; kampus yang memiliki beberapa lokasi memilih lokasi kampusnya.
- MUST: Bila ada pesanan yang menunggu pembayaran, kelas hari ini, laporan tidak hadir yang bisa dibantah, pilihan "tersisa 1 murid", usulan ubah jadwal dari tentor, kelas yang dibatalkan tentor dan belum dibuka, atau permintaan yang ditolak atau kedaluwarsa dan belum dibuka, satu kartu pengingat tampil paling atas di Beranda; bila ada beberapa, urutannya: yang punya batas waktu (paling dekat lebih dulu), kelas yang dibatalkan tentor, kelas hari ini, lalu yang ditolak atau kedaluwarsa. Menekannya membuka detail pesanan.
- MUST: Beranda menampilkan mata kuliah semester ini di bagian teratas, atau tepat di bawah kartu pengingat bila kartu itu tampil, sesuai kampus, jurusan, dan semester pengguna, beserta jumlah tentornya; menekan mata kuliah membuka daftar tentornya.
- MUST: Bila belum ada tentor yang cocok dengan jurusan dan semester pengguna, Beranda menampilkan mata kuliah lain yang sudah ada tentornya dan tombol "Minta tentor".
- MUST: Daftar mata kuliah di Beranda berasal dari KHS tentor terverifikasi di kampus yang sama (nama mata kuliah, jurusan, dan semester), bukan dari daftar kurikulum yang diisi tim.
- MUST: Urutan Relevan menampilkan tentor sekampus lebih dulu, lalu yang jadwal kosongnya paling dekat.
- MUST: Bila tidak ada tentor untuk mata kuliah yang dicari, menampilkan tentor dengan tag yang mirip dan tombol "Minta tentor"; permintaan dicatat dan pengguna melihat konfirmasi.
- MUST: Kartu tentor menampilkan tag sebagai topik yang dikuasai, serta tanda "Sesi pertama bergaransi" bagi pengguna yang belum pernah menyelesaikan sesi (lihat [Feature 8](komplain-refund.md)).
- MUST: Pengguna dari kampus yang belum memiliki tentor tetap dapat masuk dan melihat tentor online, dengan tombol "Kabari saat ada di kampusku" yang cukup meminta email.
- MUST: Halaman tentor menjelaskan dengan kalimat yang langsung terlihat bahwa uang murid ditahan AmiGrow sampai kelas selesai, dan, bagi pengguna yang belum pernah menyelesaikan sesi, apa isi garansi sesi pertama.
- MUST: Menampilkan lencana verifikasi dan ulasan terverifikasi (lihat [Feature 7](ulasan-kepercayaan.md)).
- MUST: Menampilkan jenjang tentor (D3, S1, atau S2) di profil sebagai informasi.
- MUST: Tentor mengatur jadwal dengan menetapkan jam aktif harian dan memblokir jam atau tanggal yang tidak bisa mengajar; jam aktif dikurangi blok menjadi jam yang dapat dipesan.
- MUST: Menu Jadwal memiliki pengaturan jeda antar kelas; bawaannya 30 menit sebelum dan sesudah kelas tatap muka, tanpa jeda untuk kelas online yang berurutan, dan tentor dapat mengubah atau mematikannya.
- MUST: Tentor yang tidak menjawab 3 permintaan berturut-turut disembunyikan dari pencarian dan mendapat notifikasi; tombol "Saya aktif lagi" menampilkannya kembali. Ini tidak dihitung sebagai pelanggaran.
- MUST: Permintaan yang masuk setelah pukul 21.00 dan batas jawabnya habis sebelum pukul 08.00 tidak dihitung dalam 3 permintaan itu.
- MUST: Tentor memilih mode tiap kelas: Online dan tatap muka, atau Online saja.
- MUST: Tentor dapat menyembunyikan kelas dari pencarian dan menampilkannya lagi; kelas yang sudah dipesan tetap berjalan.
- MUST: Perubahan tarif hanya berlaku untuk pesanan baru.
- MUST: Tentor dapat mengisi lebih dari satu rentang jam aktif dalam sehari dan menyalinnya ke hari lain.
- MUST: Jadwal pertama diatur lewat prompt di Dashboard Mengajar selama jadwal masih kosong, dan dapat diubah kapan saja lewat menu Jadwal.
- SHOULD: Menampilkan video micro-teaching berdurasi 1 menit per kelas bila tentor mengunggahnya; kelas yang memiliki video diberi lencana video sebagai nilai tambah, tanpa memengaruhi urutan hasil.
- SHOULD: Murid dapat menyaring hasil pencarian berdasarkan jurusan tentor sebagai filter tambahan.
- SHOULD: Kartu dan halaman tentor menampilkan jam kosong terdekat, mode kelas (online / tatap muka), dan "Langsung diterima" bila tentor memakai "Terima otomatis". Opsi tatap muka hanya aktif bagi murid yang satu kota kampus dengan tentor.
- MUST NOT: Menampilkan IPK keseluruhan, nomor HP, atau akun medsos tentor.
- MUST NOT: Membatasi pencocokan murid dan tentor berdasarkan jenjang.
- MUST NOT: Membatasi hasil pencarian hanya pada jurusan yang sama dengan murid.

## Acceptance Criteria
- [ ] Kelas yang dicari murid tampil paling atas di halaman tentor, dan kelas, tarif, lencana, serta ulasan terlihat tanpa pindah halaman.
- [ ] Murid dapat menemukan info kunci (jurusan, kelas, tarif, lencana) di layar pertama profil tanpa scroll jauh.
- [ ] Video micro-teaching, bila ada, dapat diputar langsung dari profil dan tidak lebih dari 1 menit.
- [ ] Kelas tanpa video tetap tampil di pencarian; kelas dengan video tampil dengan lencana video.
- [ ] Profil tentor yang belum lengkap tetap tampil dengan status yang jelas (bukan error atau kosong).
- [ ] Lencana asal universitas terlihat jelas pada profil dan kartu hasil pencarian, termasuk untuk tentor dari kampus lain.
- [ ] Tarif tampil sebagai tarif per jam untuk setiap kelas.
- [ ] Murid dapat mencari lewat nama kelas atau tag dan menemukan tentor dari berbagai kampus yang mengajar kelas setara.
- [ ] Saat tentor mengetik tag, saran tag yang sudah ada muncul, dan tentor tetap dapat menyimpan tag baru.
- [ ] Jenjang tentor terlihat di profil dan tidak menjadi filter wajib pencarian.
- [ ] Tentor dapat menambah dan menghapus tag per kelas (minimal 1, maksimal 5), dan tag tampil di profil dan kartu hasil pencarian.
- [ ] Murid dapat mengatur rentang tarif dan mengubah urutan hasil; urutan default adalah Relevan.
- [ ] Hasil pencarian kosong menampilkan saran dan tombol cepat untuk mengubah filter.
- [ ] Filter Privat hanya menampilkan kelas privat, dan filter Kelompok hanya menampilkan kelas kelompok.
- [ ] Kartu pengingat tampil di atas mata kuliah hanya bila ada pesanan yang menunggu pembayaran, kelas hari ini, laporan tidak hadir yang bisa dibantah, pilihan "tersisa 1 murid", usulan ubah jadwal dari tentor, kelas yang dibatalkan tentor, atau permintaan yang ditolak atau kedaluwarsa dan belum dibuka.
- [ ] Tanda "Sesi pertama bergaransi" tidak tampil bagi murid yang sudah pernah menyelesaikan sesi.
- [ ] Halaman Cari menampilkan pencarian terakhir sebelum murid mengetik.
- [ ] Murid dapat menyaring lewat tag, dan hasilnya hanya memuat tentor yang memiliki tag tersebut.
- [ ] Filter Online menampilkan semua tentor; filter Tatap muka hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid.
- [ ] Tentor dapat menetapkan jam aktif harian dan memblokir jam atau tanggal tertentu; jam yang diblokir tidak dapat dipesan murid.
- [ ] Beranda tidak pernah kosong: tanpa tentor yang cocok, pengguna melihat mata kuliah lain dan tombol "Minta tentor".
- [ ] Bila ada tentor yang cocok, Beranda menampilkan mata kuliah yang sesuai jurusan dan semester pengguna, dan setiap mata kuliah yang tampil memiliki minimal 1 tentor.
- [ ] Pada urutan Relevan, tentor sekampus tampil sebelum tentor kampus lain, dengan atau tanpa video.
- [ ] Pencarian tanpa tentor menampilkan tombol "Minta tentor", dan pengguna melihat konfirmasi setelah menekannya.
- [ ] Pengguna tanpa akun dapat melihat hasil pencarian, profil tentor, dan tarif.
- [ ] Pengguna dari kampus tanpa tentor melihat tentor online dan tombol "Kabari saat ada di kampusku", bukan halaman kosong.
- [ ] Dengan jeda bawaan, kelas tatap muka yang selesai pukul 14.00 membuat jam berikutnya baru dapat dipesan mulai 14.30.
- [ ] Setelah 3 permintaan berturut-turut tidak dijawab, tentor hilang dari pencarian dan kembali tampil setelah menekan "Saya aktif lagi".
- [ ] Dashboard Mengajar menampilkan prompt mengatur jadwal selama jadwal masih kosong, dan menu Jadwal selalu tersedia.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
