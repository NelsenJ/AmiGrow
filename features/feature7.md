# Feature 7: Trust Signals pada Kartu Profil

[Kembali ke README](../README.md)

## Description
Sinyal kepercayaan ditampilkan menonjol di kartu profil tentor agar murid dapat mengambil keputusan dengan cepat dan yakin.

## Capabilities
- MUST: Lencana verifikasi nilai KHS.
- MUST: Status mahasiswa aktif.
- MUST: Ulasan terverifikasi (hanya dari murid yang benar-benar menyelesaikan sesi).
- SHOULD: Menampilkan rating dan jumlah sesi selesai.
- MUST NOT: Menampilkan lencana yang belum lolos verifikasi.

## Acceptance Criteria
- [ ] Lencana terlihat jelas pada kartu di hasil pencarian tanpa harus membuka profil penuh.
- [ ] Tooltip/penjelasan singkat tersedia untuk arti tiap lencana.
- [ ] Ulasan hanya muncul dengan label "Terverifikasi" bila berasal dari sesi yang selesai.

## Persona Terkait
- [Persona 1: Murid (Semester Awal)](../persona/persona1.md)
- [Persona 3: Murid Lintas Kampus (Online)](../persona/persona3.md)
