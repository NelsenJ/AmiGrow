# Feature 6: Onboarding Tentor Low-Friction

[Kembali ke README](../../README.md)

## Description
Satu akun memiliki mode Belajar dan Mengajar. Pendaftaran tentor dibuka dari mode Mengajar dan dibagi menjadi 3 langkah singkat (foto dan bio, verifikasi, lalu kelas, tag & tarif) dengan prinsip Progressive Disclosure, plus opsi "Lewati Dulu" agar calon tentor tidak menyerah di tengah jalan.

## Capabilities
- MUST: Satu akun memiliki dua mode, Belajar (murid) dan Mengajar (tentor), dengan tombol ganti mode; tentor dapat berpindah ke mode Belajar untuk mencari dan memesan kelas.
- MUST: Pengguna semester 1 melihat syaratnya saat menekan "Mulai mengajar", sebelum mengunggah dokumen.
- MUST: Tombol ganti mode tampil di Beranda kedua mode bagi pengguna yang sudah menjadi tentor, dan notifikasi permintaan membuka mode Mengajar secara otomatis.
- MUST: Dashboard Mengajar menampilkan satu kartu utama untuk hal yang paling mendesak, saldo, dan kelas berikutnya.
- MUST: Alur pendaftaran tentor 3 langkah dengan indikator progres: Langkah 1 foto dan bio, Langkah 2 verifikasi (lihat [Feature 2](verifikasi-tentor.md)), Langkah 3 kelas, tag & tarif.
- MUST: Data universitas, jurusan, semester, dan jenjang diambil dari profil akun dan tidak diminta ulang.
- MUST: Opsi "Lewati Dulu" pada Langkah 2; Langkah 3 terkunci sampai dokumen diunggah, lalu dapat diisi sebagai draf selama pemeriksaan (lihat [Feature 2](verifikasi-tentor.md)).
- MUST: Menyimpan progres sehingga tentor bisa melanjutkan nanti.
- MUST: Pada Langkah 3, nama kelas mengikuti mata kuliah di KHS dengan nilai B+/A; selama pemeriksaan tentor menulisnya sendiri sebagai draf, lalu tim mencocokkannya dengan KHS.
- MUST: Pada Langkah 3, menampilkan "Banyak dipilih: Rp25.000 sampai Rp49.000 per jam" (sumber: [Survei AmiGrow](../data/data.md#survei-amigrow), dipilih 19 dari 40 murid dan 17 dari 31 calon tentor); tentor tetap bebas menetapkan tarif per jam untuk tiap kelas.
- MUST: Pada Langkah 3, tentor menambahkan 1 sampai 5 tag untuk tiap kelas dengan saran tag yang sudah ada (misalnya Dasar Pemrograman, Java, Python).
- MUST: Pada Langkah 3, tentor dapat mengunggah video micro-teaching 1 menit per kelas secara opsional.
- MUST: Setelah onboarding, Dashboard Mengajar menampilkan prompt mengatur jadwal selama jadwal masih kosong.
- SHOULD: Menampilkan pengingat halus untuk melengkapi langkah yang dilewati.
- MUST NOT: Meminta seluruh dokumen verifikasi dalam satu layar.

## Acceptance Criteria
- [ ] Setiap langkah hanya menampilkan satu kelompok tugas yang fokus.
- [ ] Tentor dapat melewati Langkah 2 dan kembali menyelesaikannya dari Dashboard Mengajar atau profil.
- [ ] Langkah 3 tampil terkunci dengan penjelasan singkat selama dokumen belum diunggah.
- [ ] Selama pemeriksaan, kelas di Langkah 3 berlabel Draf; setelah terverifikasi, hanya mata kuliah dari KHS dengan nilai B+/A yang dapat ditambahkan.
- [ ] Saat mengisi tarif per kelas, tentor melihat rentang rekomendasi dan tetap bisa mengisi nilai di luar rentang.
- [ ] Kelas tidak dapat disimpan tanpa minimal 1 tag, dan tag dibatasi maksimal 5 per kelas.
- [ ] Tentor dapat menyimpan kelas tanpa video micro-teaching.
- [ ] Pengguna dapat berpindah antara mode Belajar dan Mengajar dari satu tombol.
- [ ] Usability test manual ke 5 mahasiswa: minimal 80% (4 dari 5) peserta menyelesaikan langkah pertama tanpa bantuan.

## Persona Terkait
- [Persona 2: Tentor](../persona/persona2.md)
