# Feature 2: Verifikasi Berlapis & Privasi Aman

[Kembali ke README](../../README.md)

## Description
Sistem verifikasi bertahap yang memastikan tentor adalah mahasiswa aktif dengan nilai memadai, tanpa memaksa mereka membuka data pribadi berlebih. Verifikasi hanya berlaku untuk mode Mengajar; murid tidak perlu verifikasi.

## Capabilities
- MUST: Verifikasi identitas lewat unggah KTM; tim mencocokkan foto di KTM dengan foto profil tentor.
- MUST: Verifikasi email kampus (domain `.ac.id`) secara otomatis lewat kode OTP.
- MUST: Calon tentor yang tidak memiliki email kampus dapat menggantinya dengan bukti aktif kuliah lain (misalnya screenshot portal akademik atau surat aktif kuliah), yang diperiksa manual.
- MUST: Verifikasi nilai lewat unggah KHS dengan syarat nilai minimal B+/A pada setiap mata kuliah yang ingin diajarkan.
- MUST: Saat memeriksa KHS, tim mencatat nama mata kuliah, jurusan, dan semesternya untuk daftar mata kuliah di Beranda (lihat [Feature 1](profil-tentor.md)).
- MUST: KTM, KHS, dan bukti aktif kuliah diperiksa tim AmiGrow paling lama 1 hari kerja.
- MUST: File KTM, KHS, dan bukti aktif kuliah dihapus otomatis 30 hari setelah diperiksa; yang disimpan hanya hasil pemeriksaan, tanggal, dan daftar mata kuliah yang lolos. File yang dipakai dalam banding atau komplain disimpan sampai kasusnya selesai.
- MUST: Dokumen hanya dapat dibuka anggota tim yang ditunjuk, dan setiap pembukaan dicatat (siapa dan kapan).
- MUST: Identitas dinilai sekali, sedangkan mata kuliah dinilai satu per satu; tentor lolos dengan mata kuliah yang memenuhi syarat walaupun ada mata kuliah lain yang ditolak.
- MUST: Hanya mahasiswa aktif yang dapat menjadi tentor, mulai semester 2, setelah nilai mata kuliahnya keluar; alumni (sudah lulus) tidak dapat menjadi tentor.
- MUST: Setelah mengunggah dokumen, calon tentor dapat menyiapkan kelas, tarif, dan jadwal sebagai draf; draf baru tampil di pencarian setelah tentor terverifikasi.
- MUST: Draf kelas yang mata kuliahnya tidak ada di KHS atau nilainya di bawah B+ tidak ditampilkan, dan tentor diberi tahu alasannya.
- MUST: Tentor memverifikasi ulang status mahasiswa aktif tiap awal semester dengan KTM atau bukti aktif kuliah terbaru; KHS terbaru diunggah bila ingin menambah kelas.
- MUST: Verifikasi ulang dibuka untuk semua tentor tiap 1 Februari dan 1 September, dengan batas waktu 30 hari; pengingat dikirim pada hari ke-1, ke-14, dan ke-25.
- MUST: Kelas tentor yang belum memperbarui verifikasi sampai batas waktu disembunyikan sementara dari pencarian; kelas yang sudah dibayar tetap berjalan.
- MUST: Tentor dapat mengunggah lebih dari satu KHS, dan menambah KHS lain kapan saja saat menambah kelas.
- MUST: Nama pemilik KHS tetap terlihat, supaya dapat dicocokkan dengan KTM.
- MUST: Menyediakan fitur sensor/crop pada KHS untuk menyembunyikan IPK keseluruhan dan data pribadi lain sebelum diunggah.
- MUST NOT: Meminta langkah tambahan untuk membuktikan KHS tidak diedit, misalnya rekaman layar.
- SHOULD: Menampilkan progres verifikasi (misalnya 1 dari 3 selesai).
- MUST: Tentor terverifikasi tidak dapat mengubah nama dan kampusnya sendiri; perubahan lewat tim AmiGrow.
- MUST: Foto profil baru dari tentor terverifikasi diperiksa tim paling lama 1 hari kerja; foto lama tetap tampil sampai foto baru lolos.
- MUST NOT: Menampilkan dokumen asli KTM/KHS ke murid.
- MUST NOT: Mewajibkan verifikasi untuk murid.

## Acceptance Criteria
- [ ] Tentor dapat menyensor area tertentu pada KHS dan melihat pratinjau hasil sensor sebelum mengirim.
- [ ] Setiap langkah verifikasi punya status terlihat: Belum, Diproses, Terverifikasi, Ditolak.
- [ ] Status Diproses menampilkan "Diperiksa paling lama 1 hari kerja".
- [ ] Email `.ac.id` terverifikasi setelah tentor memasukkan kode OTP yang benar.
- [ ] Email non-`.ac.id` ditolak dengan pesan yang menjelaskan alasannya dan menawarkan unggah bukti aktif kuliah lain.
- [ ] Calon tentor semester 1 ditolak dengan pesan yang menjelaskan syaratnya.
- [ ] Mata kuliah dengan nilai di bawah B+ tidak dapat dipilih sebagai kelas yang diajarkan.
- [ ] Tentor menerima pengingat verifikasi ulang di awal semester, dan kelasnya tersembunyi bila batas waktu terlewat, dengan penjelasan cara mengaktifkannya kembali.
- [ ] Setelah 30 hari, file dokumen tidak dapat dibuka lagi oleh siapa pun, sedangkan status verifikasi tetap ada.
- [ ] Draf kelas yang lolos tampil di pencarian segera setelah verifikasi, tanpa langkah tambahan dari tentor.
- [ ] Penjelasan singkat "kenapa kami butuh data ini" muncul di setiap langkah unggah.

## Persona Terkait
- [Persona 2: Tentor](../persona/persona2.md)
