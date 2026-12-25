# Feature 7: Trust Signals pada Kartu Profil

[Kembali ke README](../../README.md)

## Description
Sinyal kepercayaan ditampilkan menonjol di kartu profil tentor agar murid dapat mengambil keputusan dengan cepat dan yakin.

## Capabilities
- MUST: Lencana verifikasi nilai KHS dengan teks "Nilai terverifikasi, minimal B+".
- MUST: Status mahasiswa aktif, diperbarui lewat verifikasi ulang tiap awal semester (lihat [Feature 2](verifikasi-tentor.md)).
- MUST: Ulasan terverifikasi (hanya dari murid yang benar-benar menyelesaikan sesi).
- MUST: Ulasan berisi bintang 1 sampai 5 dan pilihan label cepat (misalnya Penjelasan jelas, Sabar, Terlalu cepat); tulisan tidak wajib. Label yang tampil menyesuaikan bintangnya.
- MUST: Nama pengulas disamarkan dan hanya ditampilkan sebagai jurusannya (misalnya "Mahasiswa Sistem Informasi").
- MUST: Ulasan dan rating baru ditampilkan, ke publik maupun ke tentor, setelah tentor memiliki ulasan dari minimal 3 murid berbeda; sebelum itu profil menampilkan "Tentor baru" dan jumlah sesi selesai.
- MUST: Menampilkan rating dan jumlah sesi selesai sebagai riwayat mengajar resmi; hanya sesi yang dipesan dan selesai di AmiGrow yang dihitung.
- MUST NOT: Menyediakan sertifikat mengajar; riwayat dan rating di profil sudah cukup.
- MUST NOT: Menampilkan nilai huruf asli tentor (misalnya A atau B+) ke murid.
- MUST NOT: Menampilkan lencana yang belum lolos verifikasi.

## Acceptance Criteria
- [ ] Lencana terlihat jelas pada kartu di hasil pencarian tanpa harus membuka profil penuh.
- [ ] Tooltip/penjelasan singkat tersedia untuk arti tiap lencana.
- [ ] Ulasan hanya muncul dengan label "Terverifikasi" bila berasal dari sesi yang selesai.
- [ ] Murid dapat mengirim ulasan dengan 2 ketukan (bintang dan satu label) tanpa mengetik.
- [ ] Nama pengulas tidak terlihat di profil tentor maupun oleh tentornya.
- [ ] Jumlah sesi di profil tentor bertambah hanya setelah sesi di AmiGrow berstatus selesai.

## Persona Terkait
- [Persona 1: Murid](../persona/persona1.md)
- [Persona 2: Tentor](../persona/persona2.md)
