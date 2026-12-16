# Feature 1: Profil Akademik Tentor

[Kembali ke README](../README.md)

## Description
Halaman profil yang menampilkan identitas akademik tentor dan kelas yang diajarkannya secara ringkas dan kredibel, agar murid bisa menilai kecocokan tentor dalam hitungan detik.

## Capabilities
- MUST: Menampilkan foto, bio singkat, asal universitas (sebagai lencana yang jelas), jurusan, dan semester.
- MUST: Menampilkan daftar kelas beserta tarif per jam yang ditentukan tentor; nama kelas diambil dari mata kuliah di KHS tentor, dan tarif boleh berbeda untuk tiap kelas.
- MUST: Tentor menambahkan tag atau kata kunci pada tiap kelas untuk menjelaskan materi yang diajarkan (misalnya Dasar Pemrograman, Java, Python); setiap kelas wajib memiliki minimal 1 dan maksimal 5 tag, dan tag tampil di profil dan kartu hasil pencarian.
- MUST: Saat tentor mengetik tag, sistem menampilkan saran tag yang sudah ada; tentor dapat memilih saran atau membuat tag baru. Saran tag awal diambil dari mata kuliah yang paling sering disebut sulit di survei AmiGrow.
- MUST: Pencarian mencocokkan nama kelas dan tag, sehingga murid menemukan kelas yang setara dari kampus lain walaupun nama mata kuliahnya berbeda.
- MUST: Murid dapat menyaring hasil pencarian berdasarkan mode kelas dan tag. Filter Online menampilkan semua tentor; filter Offline hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid.
- MUST: Murid dapat menyaring berdasarkan rentang tarif per jam dan mengurutkan hasil: Relevan (default), Tarif termurah, atau Rating tertinggi.
- MUST: Bila pencarian tidak menemukan tentor, menampilkan saran mengubah filter dengan tombol cepat (misalnya Coba Online atau Hapus filter tarif).
- MUST: Kota pengguna diambil dari kota kampus yang dipilih saat daftar; kampus yang memiliki beberapa lokasi memilih lokasi kampusnya.
- MUST: Menampilkan lencana verifikasi dan ulasan terverifikasi (lihat [Feature 7](feature7.md)).
- MUST: Menampilkan jenjang tentor (D3, S1, atau S2) di profil sebagai informasi.
- MUST: Tentor mengatur jadwal dengan menetapkan jam aktif harian dan memblokir jam atau tanggal yang tidak bisa mengajar; jam aktif dikurangi blok menjadi jam yang dapat dipesan.
- MUST: Jadwal pertama diatur lewat prompt di Dashboard Mengajar selama jadwal masih kosong, dan dapat diubah kapan saja lewat menu Jadwal.
- SHOULD: Menampilkan video micro-teaching berdurasi 1 menit per kelas bila tentor mengunggahnya; kelas yang memiliki video diberi lencana video dan diurutkan lebih atas di hasil pencarian.
- SHOULD: Murid dapat menyaring hasil pencarian berdasarkan jurusan tentor sebagai filter tambahan.
- SHOULD: Menampilkan ketersediaan jadwal dan mode kelas (online / tatap muka). Opsi tatap muka hanya aktif bagi murid yang satu kota kampus dengan tentor.
- MUST NOT: Menampilkan IPK keseluruhan, nomor HP, atau akun medsos tentor.
- MUST NOT: Membatasi pencocokan murid dan tentor berdasarkan jenjang.
- MUST NOT: Membatasi hasil pencarian hanya pada jurusan yang sama dengan murid.

## Acceptance Criteria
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
- [ ] Murid dapat menyaring lewat tag, dan hasilnya hanya memuat tentor yang memiliki tag tersebut.
- [ ] Filter Online menampilkan semua tentor; filter Offline hanya menampilkan tentor di universitas atau kota kampus yang sama dengan murid.
- [ ] Tentor dapat menetapkan jam aktif harian dan memblokir jam atau tanggal tertentu; jam yang diblokir tidak dapat dipesan murid.
- [ ] Dashboard Mengajar menampilkan prompt mengatur jadwal selama jadwal masih kosong, dan menu Jadwal selalu tersedia.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
