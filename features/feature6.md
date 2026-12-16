# Feature 6: Onboarding Tentor Low-Friction

[Kembali ke README](../README.md)

## Description
Satu akun memiliki mode Belajar dan Mengajar. Pendaftaran tentor dibuka dari mode Mengajar dan dibagi menjadi 3 langkah singkat (foto dan bio, verifikasi, lalu kelas, tag & tarif) dengan prinsip Progressive Disclosure, plus opsi "Lewati Dulu" agar calon tentor tidak menyerah di tengah jalan.

## Capabilities
- MUST: Satu akun memiliki dua mode, Belajar (murid) dan Mengajar (tentor), dengan tombol ganti mode; tentor dapat berpindah ke mode Belajar untuk mencari dan memesan kelas.
- MUST: Alur pendaftaran tentor 3 langkah dengan indikator progres: Langkah 1 foto dan bio, Langkah 2 verifikasi (lihat [Feature 2](feature2.md)), Langkah 3 kelas, tag & tarif.
- MUST: Data universitas, jurusan, semester, dan jenjang diambil dari profil akun dan tidak diminta ulang.
- MUST: Opsi "Lewati Dulu" pada Langkah 2; Langkah 3 terkunci sampai tentor terverifikasi.
- MUST: Menyimpan progres sehingga tentor bisa melanjutkan nanti.
- MUST: Pada Langkah 3, nama kelas dipilih dari mata kuliah di KHS dengan nilai B+/A.
- MUST: Pada Langkah 3, menampilkan rentang tarif rekomendasi berdasarkan durasi kelas; tentor tetap bebas menetapkan tarif per jam untuk tiap kelas.
- MUST: Pada Langkah 3, tentor dapat menambahkan tag untuk tiap kelas dengan saran tag yang sudah ada (misalnya Dasar Pemrograman, Java, Python).
- MUST: Pada Langkah 3, tentor dapat mengunggah video micro-teaching 1 menit per kelas secara opsional.
- MUST: Setelah onboarding, Dashboard Mengajar menampilkan prompt mengatur jadwal selama jadwal masih kosong.
- SHOULD: Menampilkan pengingat halus untuk melengkapi langkah yang dilewati.
- MUST NOT: Meminta seluruh dokumen verifikasi dalam satu layar.

## Acceptance Criteria
- [ ] Setiap langkah hanya menampilkan satu kelompok tugas yang fokus.
- [ ] Tentor dapat melewati Langkah 2 dan kembali menyelesaikannya dari Dashboard Mengajar atau profil.
- [ ] Langkah 3 tampil terkunci dengan penjelasan singkat selama tentor belum terverifikasi.
- [ ] Langkah 3 hanya menawarkan mata kuliah dari KHS dengan nilai B+/A.
- [ ] Saat mengisi tarif per kelas, tentor melihat rentang rekomendasi dan tetap bisa mengisi nilai di luar rentang.
- [ ] Saat mengisi kelas, tentor dapat menambahkan tag dan melanjutkan tanpa tag bila belum ingin mengisinya. [Asumsi]
- [ ] Tentor dapat menyimpan kelas tanpa video micro-teaching.
- [ ] Pengguna dapat berpindah antara mode Belajar dan Mengajar dari satu tombol.
- [ ] Usability test: minimal 80% peserta uji menyelesaikan langkah pertama tanpa bantuan. [Asumsi target, bisa disesuaikan]

## Belum Ditentukan
- Nilai rentang tarif rekomendasi untuk tiap durasi: [belum ditentukan]

## Persona Terkait
- [Persona 2: Tentor](../persona/persona2.md)
