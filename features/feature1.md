# Feature 1: Profil Akademik Tentor

[Kembali ke README](../README.md)

## Description
Halaman profil yang menampilkan identitas akademik tentor secara ringkas dan kredibel, agar murid bisa menilai kecocokan tentor dalam hitungan detik.

## Capabilities
- MUST: Menampilkan asal universitas (sebagai lencana yang jelas), jurusan, dan semester.
- MUST: Menampilkan daftar mata kuliah yang dikuasai beserta tarif per sesi yang ditentukan tentor.
- MUST: Menampilkan video micro-teaching berdurasi 1 menit.
- MUST: Menampilkan lencana verifikasi dan ulasan terverifikasi (lihat [Feature 7](feature7.md)).
- SHOULD: Menampilkan ketersediaan jadwal dan mode kelas (online / tatap muka). Opsi tatap muka hanya aktif bagi murid yang satu kampus dengan tentor.
- MUST NOT: Menampilkan IPK keseluruhan, nomor HP, atau akun medsos tentor.

## Acceptance Criteria
- [ ] Murid dapat menemukan info kunci (jurusan, mata kuliah, tarif, lencana) di layar pertama profil tanpa scroll jauh.
- [ ] Video micro-teaching dapat diputar langsung dari profil dan tidak lebih dari 1 menit.
- [ ] Profil tentor yang belum lengkap tetap tampil dengan status yang jelas (bukan error atau kosong).
- [ ] Lencana asal universitas terlihat jelas pada profil dan kartu hasil pencarian, termasuk untuk tentor dari kampus lain.

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
