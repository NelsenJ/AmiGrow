# Feature 2: Verifikasi Berlapis & Privasi Aman

[Kembali ke README](../README.md)

## Description
Sistem verifikasi bertahap yang memastikan tentor adalah mahasiswa aktif dengan nilai memadai, tanpa memaksa mereka membuka data pribadi berlebih. Verifikasi hanya berlaku untuk mode Mengajar; murid tidak perlu verifikasi.

## Capabilities
- MUST: Verifikasi identitas lewat unggah KTM.
- MUST: Verifikasi email kampus (domain `.ac.id`) secara otomatis lewat kode OTP.
- MUST: Calon tentor yang tidak memiliki email kampus dapat menggantinya dengan bukti aktif kuliah lain (misalnya screenshot portal akademik atau surat aktif kuliah), yang diperiksa manual.
- MUST: Verifikasi nilai lewat unggah KHS dengan syarat nilai minimal B+/A pada setiap mata kuliah yang ingin diajarkan.
- MUST: KTM, KHS, dan bukti aktif kuliah diperiksa tim AmiGrow paling lama 1x24 jam.
- MUST: Hanya mahasiswa aktif semester 3 ke atas yang dapat menjadi tentor; alumni (sudah lulus) tidak dapat menjadi tentor.
- MUST: Kelas baru dapat dibuat setelah tentor terverifikasi; tentor yang belum terverifikasi tidak tampil di pencarian.
- MUST: Tentor memverifikasi ulang status mahasiswa aktif tiap awal semester dengan KTM atau bukti aktif kuliah terbaru; KHS terbaru diunggah bila ingin menambah kelas.
- MUST: Verifikasi ulang dibuka untuk semua tentor tiap 1 Februari dan 1 September, dengan batas waktu 30 hari; pengingat dikirim pada hari ke-1, ke-14, dan ke-25.
- MUST: Kelas tentor yang belum memperbarui verifikasi sampai batas waktu disembunyikan sementara dari pencarian.
- MUST: Menyediakan fitur sensor/crop pada KHS untuk menyembunyikan IPK keseluruhan dan data pribadi lain sebelum diunggah.
- SHOULD: Menampilkan progres verifikasi (misalnya 1 dari 3 selesai).
- MUST NOT: Menampilkan dokumen asli KTM/KHS ke murid.
- MUST NOT: Mewajibkan verifikasi untuk murid.

## Acceptance Criteria
- [ ] Tentor dapat menyensor area tertentu pada KHS dan melihat pratinjau hasil sensor sebelum mengirim.
- [ ] Setiap langkah verifikasi punya status terlihat: Belum, Diproses, Terverifikasi, Ditolak.
- [ ] Status Diproses menampilkan estimasi waktu pemeriksaan paling lama 1x24 jam.
- [ ] Email `.ac.id` terverifikasi setelah tentor memasukkan kode OTP yang benar.
- [ ] Email non-`.ac.id` ditolak dengan pesan yang menjelaskan alasannya dan menawarkan unggah bukti aktif kuliah lain.
- [ ] Calon tentor di bawah semester 3 ditolak dengan pesan yang menjelaskan syaratnya.
- [ ] Mata kuliah dengan nilai di bawah B+ tidak dapat dipilih sebagai kelas yang diajarkan.
- [ ] Tentor menerima pengingat verifikasi ulang di awal semester, dan kelasnya tersembunyi bila batas waktu terlewat, dengan penjelasan cara mengaktifkannya kembali.
- [ ] Penjelasan singkat "kenapa kami butuh data ini" muncul di setiap langkah unggah.

## Persona Terkait
- [Persona 2: Tentor](../persona/persona2.md)
