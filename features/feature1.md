# Feature 1: Profil Akademik Tentor

[Kembali ke README](../README.md)

## Description
Halaman profil yang menampilkan identitas akademik tentor secara ringkas dan kredibel, agar murid bisa menilai kecocokan tentor dalam hitungan detik.

## Capabilities
- MUST: Menampilkan asal universitas (sebagai lencana yang jelas), jurusan, dan semester.
- MUST: Menampilkan daftar mata kuliah yang dikuasai beserta tarif per jam yang ditentukan tentor; tarif boleh berbeda untuk tiap mata kuliah.
- MUST: Memetakan setiap mata kuliah tentor ke kategori mata kuliah AmiGrow, sehingga murid bisa menemukan tentor dari kampus lain untuk mata kuliah yang setara.
- MUST: Menampilkan video micro-teaching berdurasi 1 menit.
- MUST: Menampilkan lencana verifikasi dan ulasan terverifikasi (lihat [Feature 7](feature7.md)).
- MUST: Tentor menambahkan tag atau kata kunci pada tiap mata kuliah untuk menjelaskan materi yang dikuasai (misalnya Java atau Python pada kategori Pemrograman); tag tampil di profil dan kartu hasil pencarian.
- MUST: Murid dapat menyaring hasil pencarian berdasarkan mode kelas, kategori mata kuliah, dan tag. Filter Online menampilkan semua tentor; filter Offline hanya menampilkan tentor di universitas atau kota yang sama dengan murid.
- MUST: Menampilkan jenjang tentor (D3, S1, atau S2) di profil sebagai informasi.
- MUST: Tentor mengatur jadwal dengan menetapkan jam aktif harian dan memblokir jam atau tanggal yang tidak bisa mengajar; jam aktif dikurangi blok menjadi jam yang dapat dipesan.
- SHOULD: Menampilkan ketersediaan jadwal dan mode kelas (online / tatap muka). Opsi tatap muka hanya aktif bagi murid yang satu kota dengan tentor.
- MUST NOT: Menampilkan IPK keseluruhan, nomor HP, atau akun medsos tentor.
- MUST NOT: Membatasi pencocokan murid dan tentor berdasarkan jenjang.

## Acceptance Criteria
- [ ] Murid dapat menemukan info kunci (jurusan, mata kuliah, tarif, lencana) di layar pertama profil tanpa scroll jauh.
- [ ] Video micro-teaching dapat diputar langsung dari profil dan tidak lebih dari 1 menit.
- [ ] Profil tentor yang belum lengkap tetap tampil dengan status yang jelas (bukan error atau kosong).
- [ ] Lencana asal universitas terlihat jelas pada profil dan kartu hasil pencarian, termasuk untuk tentor dari kampus lain.
- [ ] Tarif tampil sebagai tarif per jam untuk setiap mata kuliah.
- [ ] Murid dapat mencari lewat kategori mata kuliah dan menemukan tentor dari berbagai kampus yang mengampu mata kuliah setara.
- [ ] Jenjang tentor terlihat di profil dan tidak menjadi filter wajib pencarian.
- [ ] Tentor dapat menambah dan menghapus tag per mata kuliah, dan tag tampil di profil dan kartu hasil pencarian.
- [ ] Murid dapat menyaring lewat tag, dan hasilnya hanya memuat tentor yang memiliki tag tersebut.
- [ ] Filter Online menampilkan semua tentor; filter Offline hanya menampilkan tentor di universitas atau kota yang sama dengan murid.
- [ ] Tentor dapat menetapkan jam aktif harian dan memblokir jam atau tanggal tertentu; jam yang diblokir tidak dapat dipesan murid.

## Belum Ditentukan
- Tag bebas atau dari daftar saran: [belum ditentukan]
- Daftar kategori mata kuliah AmiGrow: [belum ditentukan]

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
