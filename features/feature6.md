# Feature 6: Onboarding Tentor Low-Friction

[Kembali ke README](../README.md)

## Description
Pendaftaran tentor dibagi menjadi 3 langkah singkat dengan prinsip Progressive Disclosure, plus opsi "Lewati Dulu" agar calon tentor tidak menyerah di tengah jalan.

## Capabilities
- MUST: Alur pendaftaran 3 langkah dengan indikator progres.
- MUST: Opsi "Lewati Dulu" pada langkah yang tidak wajib di awal.
- MUST: Menyimpan progres sehingga tentor bisa melanjutkan nanti.
- MUST: Pada langkah mata kuliah & tarif, menampilkan rentang tarif rekomendasi berdasarkan durasi kelas; tentor tetap bebas menetapkan tarif per jam untuk tiap mata kuliah.
- MUST: Pada langkah mata kuliah & tarif, tentor dapat menambahkan tag atau kata kunci untuk tiap mata kuliah (misalnya Java atau Python pada kategori Pemrograman).
- SHOULD: Menampilkan pengingat halus untuk melengkapi langkah yang dilewati.
- MUST NOT: Meminta seluruh dokumen verifikasi dalam satu layar.

## Acceptance Criteria
- [ ] Setiap langkah hanya menampilkan satu kelompok tugas yang fokus.
- [ ] Tentor dapat melewati langkah tertentu dan kembali menyelesaikannya dari beranda/profil.
- [ ] Saat mengisi tarif per mata kuliah, tentor melihat rentang rekomendasi dan tetap bisa mengisi nilai di luar rentang.
- [ ] Saat mengisi mata kuliah, tentor dapat menambahkan tag dan melanjutkan tanpa tag bila belum ingin mengisinya. [Asumsi]
- [ ] Usability test: minimal 80% peserta uji menyelesaikan langkah pertama tanpa bantuan. [Asumsi target, bisa disesuaikan]

## Belum Ditentukan
- Nilai rentang tarif rekomendasi untuk tiap durasi: [belum ditentukan]

## Persona Terkait
- [Persona 2: Tentor](../persona/persona2.md)
