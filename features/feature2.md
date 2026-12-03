# Feature 2: Verifikasi Berlapis & Privasi Aman

[Kembali ke README](../README.md)

## Description
Sistem verifikasi bertahap yang memastikan tentor adalah mahasiswa aktif dengan nilai memadai, tanpa memaksa mereka membuka data pribadi berlebih.

## Capabilities
- MUST: Verifikasi identitas lewat unggah KTM.
- MUST: Verifikasi email kampus (domain `.ac.id`).
- MUST: Verifikasi nilai lewat unggah KHS dengan syarat nilai minimal B+/A pada setiap mata kuliah yang ingin diajarkan.
- MUST: Hanya mahasiswa semester 3 ke atas yang dapat menjadi tentor.
- MUST: Menyediakan fitur sensor/crop pada KHS untuk menyembunyikan IPK keseluruhan dan data pribadi lain sebelum diunggah.
- SHOULD: Menampilkan progres verifikasi (misalnya 1 dari 3 selesai).
- MUST NOT: Menampilkan dokumen asli KTM/KHS ke murid.

## Acceptance Criteria
- [ ] Tentor dapat menyensor area tertentu pada KHS dan melihat pratinjau hasil sensor sebelum mengirim.
- [ ] Setiap langkah verifikasi punya status terlihat: Belum, Diproses, Terverifikasi, Ditolak.
- [ ] Email non-`.ac.id` ditolak dengan pesan yang menjelaskan alasannya dan cara memperbaikinya.
- [ ] Calon tentor di bawah semester 3 ditolak dengan pesan yang menjelaskan syaratnya.
- [ ] Mata kuliah dengan nilai di bawah B+ tidak dapat dipilih sebagai mata kuliah yang diajarkan.
- [ ] Penjelasan singkat "kenapa kami butuh data ini" muncul di setiap langkah unggah.

## Persona Terkait
- [Persona 2: Tentor](../persona/persona2.md)
