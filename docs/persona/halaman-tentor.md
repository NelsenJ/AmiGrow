# Isi Halaman Tentor

[Kembali ke README](../../README.md) | [Persona Flow](persona-flow.md) | [Isi Halaman Murid](halaman-murid.md)

Isi 32 layar mode Mengajar, ditulis urut dari atas ke bawah. Layar yang sama untuk murid dan tentor, seperti masuk, percakapan, lapor, banding, dan akun, ada di [Isi Halaman Murid](halaman-murid.md). Aturan lengkapnya ada di [features](../features/daftar-tentor.md). Nama, harga, dan jam hanya contoh.

Menu bawah mode Mengajar: Beranda, Pesanan, Jadwal, Chat, Profil. Saldo dibuka dari Beranda dan Profil.

## Mulai Mengajar

### 1. Mulai mengajar
**Tujuan:** calon tentor tahu untungnya dan apa yang harus disiapkan sebelum mulai.

1. "Bantu teman belajar, dapat penghasilan"
2. Tiga alasan: tarif ditentukan sendiri, jadwal diatur sendiri, dan pembayaran ditahan AmiGrow sebelum kelas dimulai
3. Tiga langkah: foto dan bio, verifikasi, lalu kelas dan tarif
4. **Yang disiapkan:** KTM, email kampus, dan KHS. "NIM dan IPK bisa kamu tutup sebelum dikirim."

**Tombol:** "Mulai mengajar". Layar ini dibuka dari Profil atau ajakan di Beranda mode Belajar.

| Keadaan | Yang tampil |
|---|---|
| Belum punya akun | Daftar dulu, lalu kembali ke layar ini |
| Masih semester 1 | "Kamu bisa mulai mengajar di semester 2, setelah nilaimu keluar." Tanpa tombol "Mulai mengajar", supaya tidak mengunggah dokumen sia-sia |
| Pernah berhenti di tengah | "Lanjutkan dari Langkah 2" |

### 2. Langkah 1: foto dan bio
**Tujuan:** murid mengenal wajah dan gaya tentor.

1. Penanda "Langkah 1 dari 3"
2. Foto wajah. "Pakai foto wajahmu yang jelas, karena dicocokkan dengan KTM."
3. Bio singkat, dengan contoh: "Semester 5 Informatika. Aku suka menjelaskan dengan contoh soal."
4. Kampus, jurusan, jenjang, dan semester dari profil, hanya untuk dilihat

**Tombol:** "Lanjut".

### 3. Langkah 2: verifikasi
**Tujuan:** calon tentor tahu ada tiga hal yang diperiksa dan berapa lama. Setelah semua terkirim, layar ini menjadi layar 8.

1. Penanda "Langkah 2 dari 3"
2. Tiga baris dengan statusnya (Belum, Diproses, Terverifikasi, Ditolak): KTM, status mahasiswa aktif, dan KHS
3. "Diperiksa paling lama 1 hari kerja. File dihapus 30 hari setelah diperiksa. Murid tidak pernah melihat dokumenmu."

**Tombol:** "Mulai verifikasi" dan "Lewati Dulu".

| Keadaan | Yang tampil |
|---|---|
| Dilewati | Dashboard Mengajar terbuka. "Selesaikan verifikasi supaya kelasmu bisa dipesan." |

### 4. Unggah KTM
**Tujuan:** foto KTM terbaca sejak pertama kali.

1. "Untuk memastikan kamu mahasiswa di kampus ini."
2. Area foto: dari kamera atau galeri
3. Contoh foto yang benar: seluruh kartu terlihat, tidak buram, tidak silau

**Tombol:** "Pakai foto ini" dan "Ulangi".

| Keadaan | Yang tampil |
|---|---|
| Gagal diunggah | "Foto belum terkirim." Tombol "Coba lagi" |

### 5. Status mahasiswa aktif
**Tujuan:** status aktif diperiksa dengan cara paling cepat.

1. "Untuk memastikan kamu masih kuliah."
2. Email kampus yang berakhiran `.ac.id`, lalu enam kotak kode OTP
3. Tautan "Tidak punya email kampus"

**Tombol:** "Kirim kode", lalu "Verifikasi". "Kirim ulang" tersedia setelah hitung mundur.

| Keadaan | Yang tampil |
|---|---|
| Email bukan `.ac.id` | "Ini bukan email kampus. Pakai email .ac.id, atau unggah bukti lain." |
| Kode salah | "Kode belum cocok. Coba lagi." |
| Tidak punya email kampus | Unggah tangkapan layar portal akademik atau surat aktif kuliah |

### 6. Unggah KHS dan sensor
**Tujuan:** nilai mata kuliah terperiksa tanpa membuka data lain.

1. "Untuk memeriksa nilai mata kuliah yang ingin kamu ajarkan. Minimal B+."
2. Pilih file atau foto KHS dari semester saat mata kuliah itu diambil. Boleh lebih dari satu
3. Alat sensor: kotak hitam yang bisa digeser dan diubah ukurannya, serta potong gambar. "Tutup NIM dan IPK. Biarkan namamu, mata kuliah, nilai, dan semester terlihat, supaya kami tahu ini KHS-mu."
4. Pratinjau hasil akhirnya

**Tombol:** "Kirim". Setelah itu Langkah 3 terbuka.

### 7. Langkah 3: kelas, tag, dan tarif
**Tujuan:** kelas pertama siap sambil menunggu pemeriksaan.

1. Penanda "Langkah 3 dari 3"
2. **Mata kuliah:** ditulis sendiri sebagai draf selama diperiksa, atau dipilih dari KHS bila sudah terverifikasi. Tautan "Mata kuliahku tidak ada" membuka layar 6 untuk menambah KHS
3. **Tag:** 1 sampai 5, dengan saran saat mengetik
4. **Tarif per jam:** "Banyak dipilih: Rp25.000 sampai Rp49.000 per jam." Di bawahnya: "Kamu terima Rp33.250 dari Rp35.000, setelah biaya layanan 5%."
5. **Mode:** "Online dan tatap muka" atau "Online saja"
6. **Video 1 menit:** tidak wajib

**Tombol:** "Simpan". Bila jadwal masih kosong, layar 11 terbuka dengan pilihan "Nanti saja".

| Keadaan | Yang tampil |
|---|---|
| Dokumen belum diunggah | Langkah ini terkunci. "Unggah dokumen di Langkah 2 dulu." |
| Masih diperiksa | Label "Draf". "Kelasmu tampil otomatis setelah kamu terverifikasi." |
| Tarif di luar rentang | Tetap bisa disimpan |
| Nilai di bawah B+ | Mata kuliahnya terlihat, tetapi tidak bisa dipilih. "Nilai minimal B+." |

### 8. Status verifikasi
**Tujuan:** tentor tahu hasilnya dan langkah berikutnya. Ini layar 3 setelah semua dokumen terkirim.

1. Status KTM, mahasiswa aktif, dan tiap mata kuliah
2. Selama diproses: "Diperiksa paling lama 1 hari kerja. Kami kabari lewat notifikasi." Tombol "Siapkan jadwal"

| Keadaan | Yang tampil |
|---|---|
| Terverifikasi | "Kamu sudah terverifikasi." Kelas yang tampil di pencarian. Bila jadwal masih kosong: "Atur jadwal supaya murid bisa memesan." Tombol "Atur jadwal", atau "Ke Dashboard" bila jadwal sudah ada |
| Ditolak | Alasan yang jelas, misalnya "Foto KHS buram", cara memperbaikinya, dan tombol "Unggah ulang" untuk dokumen itu saja |
| Sebagian mata kuliah ditolak | "Kalkulus 1 sudah tampil. Fisika Dasar belum bisa, karena nilainya di bawah B+." |

## Beranda dan Jadwal

### 9. Dashboard Mengajar
**Tujuan:** tentor melihat satu hal yang harus dikerjakan sekarang.

1. Sapaan, foto, tombol ganti mode, dan ikon lonceng. Bila ditangguhkan, satu baris di bawah sapaan: "Kamu ditangguhkan sampai 5 Januari", membuka layar sanksi
2. **Satu kartu utama,** yang pertama cocok dari urutan ini:
    1. Yang punya batas waktu, paling dekat lebih dulu: permintaan, usulan ubah jadwal, laporan atau komplain, verifikasi ulang, dan kelas hari ini (memakai jam mulainya)
    2. Kelas yang disembunyikan
    3. Verifikasi, kelas, atau jadwal yang belum selesai
3. **Saldo:** satu angka yang bisa ditarik, membuka layar 26
4. **Kelas berikutnya:** paling banyak 3
5. Jumlah sesi selesai dan rating. Rating tampil setelah ada ulasan dari 3 murid berbeda

| Keadaan | Yang tampil di kartu utama |
|---|---|
| Kelas mulai sebentar lagi | "Kalkulus 1, 16.00". Tombol "Masuk kelas" atau "Lihat kode" |
| Verifikasi dilewati | "Selesaikan verifikasi" |
| Jadwal masih kosong | "Atur jadwal supaya murid bisa memesan" |
| Semua siap, belum ada permintaan | "Kelasmu sudah tampil di pencarian." Tombol "Lihat halamanmu" |
| Tidak menjawab 3 permintaan berturut-turut | "Kelasmu disembunyikan sementara, karena 3 permintaan belum dijawab. Ini bukan pelanggaran." Tombol "Saya aktif lagi" |

Bila permintaan masuk saat tentor memakai mode Belajar, notifikasinya langsung membuka permintaan itu di mode Mengajar.

### 10. Jadwal
**Tujuan:** tentor melihat kelas dan jam kosongnya dalam satu minggu.

1. Tanggal minggu ini, dengan tanda di hari yang ada kelasnya
2. Hari yang dipilih: kelas terjadwal, permintaan yang menunggu, jam kosong, dan jam yang diblokir
3. Baris "Terima otomatis: mati"

**Tombol:** "Atur jam aktif" (layar 11), "Blokir waktu" (layar 12), dan pengaturan (layar 13). Kelas membuka Detail pesanan.

### 11. Atur jam aktif
**Tujuan:** jadwal pertama selesai dalam satu layar.

1. Tujuh hari, masing-masing dengan tombol nyala atau mati dan jam mulai sampai selesai
2. "Tambah jam lain" di hari yang sama, misalnya 10.00 sampai 12.00 dan 16.00 sampai 20.00
3. "Salin ke hari lain"

**Tombol:** "Simpan". "Jam ini berulang tiap minggu." Setelah jadwal pertama tersimpan, aplikasi meminta izin notifikasi: "Supaya kamu tahu saat ada permintaan."

| Keadaan | Yang tampil |
|---|---|
| Ada kelas terjadwal di luar jam baru | "Kelas yang sudah dipesan tetap berjalan." |

### 12. Blokir waktu
**Tujuan:** tentor menutup jam saat ujian atau berhalangan.

1. Kalender untuk memilih satu atau beberapa tanggal
2. Pilihan "Seharian" atau jam tertentu
3. Daftar waktu yang sudah diblokir, dengan tombol hapus

**Tombol:** "Simpan".

| Keadaan | Yang tampil |
|---|---|
| Ada kelas di waktu itu | "Ada 1 kelas di jam ini. Memblokir tidak membatalkannya." Tombol ke Detail pesanan |

### 13. Pengaturan jadwal
**Tujuan:** aturan jadwal cukup diatur sekali.

1. **Terima otomatis:** nyala atau mati, bawaannya mati. "Permintaan di jam kosongmu langsung diterima, termasuk kelas kelompok." Sebelum dinyalakan: "Murid bisa memesan paling cepat 3 jam sebelum kelas. Batal kurang dari 24 jam sebelum kelas dihitung pelanggaran." Permintaan sebagai tentor pengganti tetap dijawab sendiri
2. **Jeda antar kelas:** bawaannya 30 menit sebelum dan sesudah kelas tatap muka, dan tanpa jeda untuk kelas online

## Kelas

### 14. Kelas saya
**Tujuan:** tentor mengatur semua kelasnya di satu tempat.

1. Kartu kelas: nama, tag, tarif, status, dan lencana video bila ada
2. Kartu kelas kelompok: siapa yang boleh ikut, jumlah murid, dan harga per orang per jam

**Tombol:** "Tambah kelas" (sama seperti layar 7) dan "Buat kelas kelompok" (layar 15). Menekan kartu membuka ubah kelas. Dibuka dari Profil.

| Keadaan | Yang tampil |
|---|---|
| Status kelas | Tampil, Draf, Disembunyikan, atau Tidak lolos beserta alasannya |
| Menyembunyikan kelas | "Murid tidak bisa menemukannya sampai kamu tampilkan lagi. Kelas yang sudah dipesan tetap berjalan." |
| Tarif diubah | "Berlaku untuk pesanan baru." |

### 15. Buat kelas kelompok
**Tujuan:** tentor membuka kelas kelompok tanpa menghitung sendiri.

1. Pilih kelas yang sudah ada
2. **Siapa yang boleh ikut:** "Teman lewat tautan" atau "Siapa saja"
3. **Paling banyak:** 2 sampai 5 murid
4. **Harga per orang per jam,** dengan saran harga
5. **Perkiraan pendapatan setelah biaya layanan 5%:** "2 murid: Rp71.250. 4 murid: Rp142.500." Contoh ini untuk Rp25.000 per jam dan durasi 90 menit
6. **Bila "Siapa saja":** topik, hari, jam, durasi 60, 90, atau 120 menit, dan Online atau di kampusmu. Satu jadwal untuk satu kelas, tidak berulang. "Jam ini langsung dikunci di jadwalmu."

**Tombol:** "Simpan". "Kelas berjalan kalau minimal 2 murid sudah membayar. Kalau hanya 1, kelas bisa batal sampai 1 jam sebelum mulai, dan kamu tidak dibayar."

### 16. Halamanmu
**Tujuan:** tentor melihat halamannya seperti murid melihatnya.

Sama dengan halaman tentor di layar 4 murid, dengan tombol "Ubah" di foto, bio, dan tiap kelas. "Ulasan tampil setelah ada ulasan dari 3 murid berbeda."

## Permintaan dan Pesanan

### 17. Pesanan
**Tujuan:** tentor tahu mana yang harus dijawab lebih dulu.

1. Tiga tab: **Permintaan**, **Terjadwal**, dan **Riwayat**
2. Permintaan: pesanan baru dan usulan ubah jadwal, batas waktu terdekat paling atas. Kartunya berisi kelas, murid, hari, jam, mode, dan sisa waktu menjawab
3. Terjadwal: yang menunggu pembayaran dan yang sudah dibayar
4. Riwayat: selesai, dibatalkan, ditolak, dan kedaluwarsa

| Keadaan | Yang tampil |
|---|---|
| Belum ada permintaan | "Belum ada permintaan." Tombol "Lihat halamanmu" |

### 18. Detail permintaan
**Tujuan:** tentor memutuskan dalam satu layar.

1. Batas menjawab: "Jawab sebelum Selasa, 21.00"
2. Kelas, topik, dan catatan murid
3. Hari, jam, durasi, mode, dan tempat. Kelas sebelum dan sesudahnya di hari itu
4. Murid: nama, kampus, dan semester. Jurusan tidak tampil, supaya penulis ulasan tidak bisa ditebak
5. **Yang kamu terima:** "Rp49.875 dari Rp52.500, setelah biaya layanan 5%"
6. "Setelah kamu terima, murid punya waktu paling lama 3 jam untuk membayar, dan jam ini dikunci." Bila diterima antara 21.00 dan 06.00: "Murid bisa membayar sampai 09.00."
7. Bila kelasnya kurang dari 24 jam lagi: "Kalau kamu batal setelah murid membayar, dihitung pelanggaran."

**Tombol:** "Terima", "Tolak", dan "Chat". Tombol lapor ada di menu titik tiga.

| Keadaan | Yang tampil |
|---|---|
| Menekan "Terima" | Detail pesanan terbuka: "Menunggu murid membayar, paling lambat Selasa, 18.00." |
| Menekan "Tolak" | "Tolak permintaan ini? Murid langsung ditawari tentor lain." Pilihan "Blokir jam ini juga". Murid tidak melihat alasannya |
| Batas waktu lewat | "Permintaan kedaluwarsa." Setelah 2 kali berturut-turut: "Kalau 1 permintaan lagi tidak dijawab, kelasmu disembunyikan sementara." Permintaan yang masuk setelah 21.00 dan batasnya habis sebelum 08.00 tidak dihitung |
| Kelas kelompok | Tempat yang terisi, misalnya "2 dari 5", batas menjawab 3 jam sebelum kelas, dan "Yang kamu terima" per murid. Menerima permintaan pemesan berlaku untuk semua temannya |
| Permintaan sebagai tentor pengganti | "Tentor sebelumnya membatalkan. Murid sudah membayar." Batas menjawab 30 menit sebelum kelas |
| Murid menarik permintaannya, atau memilih uang kembali saat menunggu pengganti | "Murid membatalkan permintaan ini. Jam ini kosong lagi." |
| Sesi pengganti garansi | "Sesi ini gratis untuk murid. AmiGrow tetap membayarmu sesuai tarifmu." |

### 19. Detail pesanan
**Tujuan:** tentor tahu kapan mengajar dan kapan dibayar.

1. Status dana dan pesannya
2. Hari, jam, durasi, dan tempat atau "Online di aplikasi"
3. Murid, topik, dan catatan. Kelas kelompok: daftar murid yang sudah dan belum membayar
4. Pendapatan setelah biaya layanan
5. Foto tempat, bila ada

**Tombol utama pada hari kelas:** "Masuk kelas" (online, membuka layar 22) atau "Lihat kode" (tatap muka, membuka layar 23).

**Tombol:** "Chat murid", "Bagikan info kelas", "Ubah jadwal", "Batalkan kelas", dan lapor. "Ubah jadwal" dan "Bagikan info kelas" baru tampil setelah murid membayar.

| Status | Yang tampil |
|---|---|
| Menunggu Pembayaran | "Menunggu murid membayar, paling lambat Selasa, 18.00. Jam ini dikunci untukmu." |
| Pembayaran lewat batas | "Murid tidak membayar. Jam ini kosong lagi." |
| Dana Ditahan | "Sudah dibayar, cair setelah kelas." |
| Pesanan bersama teman, belum ada yang membayar sampai batas waktu | "Belum ada yang membayar. Jam ini kosong lagi." |
| Kelas kelompok, belum ada yang ikut | "Belum ada murid yang ikut." |
| Kelas kelompok, baru 1 murid membayar | "Baru 1 murid membayar. Kepastiannya paling lambat 09.00, 1 jam sebelum kelas." |
| Murid yang tersisa lanjut privat | "Menjadi kelas privat. Kamu terima Rp49.875." |
| Kelas kelompok batal karena muridnya kurang | "Kelas batal, karena muridnya kurang dari 2. Jam ini kosong lagi." |
| Kelas Selesai | "Menunggu murid memastikan. Dana cair otomatis paling lambat Jumat, 11.30." |
| Dana Dicairkan | "Rp49.875 masuk ke saldomu." Tombol "Lihat saldo" |
| Ditinjau | "Tim AmiGrow memeriksa. Dana tetap ditahan." |
| Video call mati, atau menunggu di tempat berbeda | "Murid sedang memilih jadwal ulang atau uang kembali. Ini bukan pelanggaran." Kelas kelompok: "Uang murid kembali penuh. Ini bukan pelanggaran." |
| Dibatalkan karena laporan ancaman atau pelecehan, di HP terlapor | "Kelas ini dibatalkan." Tanpa sebab dan tanpa menyebut siapa yang membatalkan |
| Murid melaporkan tentor tidak hadir | "Murid melaporkan kamu tidak hadir." Tombol "Tanggapi" membuka layar 29. Kelas privat sudah ditutup; kelas kelompok tetap berjalan |
| Murid membatalkan | "Murid membatalkan kelas." Bila uangnya hanya kembali separuh: "Kamu tetap menerima separuhnya, setelah biaya layanan 5%." Bila batal kurang dari 3 jam sebelum kelas: "Kamu tetap dibayar penuh, setelah biaya layanan 5%." |

### 20. Ubah jadwal
**Tujuan:** jadwal berubah hanya bila dua pihak setuju.

Sama dengan layar 18 murid. Tentor mengajukan jadwal baru dari jam kosongnya, atau menjawab usulan murid dengan "Setuju" atau "Tidak bisa" dalam 12 jam. Tersedia sampai 24 jam sebelum kelas.

| Keadaan | Yang tampil |
|---|---|
| Kelas kelompok | "Semua murid perlu setuju. Kalau ada yang tidak bisa, jadwal lama tetap berlaku." |

### 21. Batalkan kelas
**Tujuan:** tentor tahu akibatnya sebelum membatalkan.

1. Ringkasan kelas
2. Akibatnya:
    - Murid belum membayar: "Murid belum membayar, jadi tidak ada pelanggaran."
    - 24 jam atau lebih sebelum kelas: "Murid mendapat uang kembali penuh. Tidak ada pelanggaran."
    - Kurang dari 24 jam: "Murid mendapat uang kembali penuh. Ini pelanggaran ke-2 semester ini, jadi kamu ditangguhkan 7 hari. Selama itu, murid lain yang sudah membayar boleh batal dengan uang kembali penuh."
3. Kurang dari 24 jam: pilihan "Ini darurat". "Sekali per semester, tanpa pelanggaran dan tanpa surat."

**Tombol:** "Batalkan kelas" dan "Tidak jadi". Untuk kelas 24 jam atau lebih, ada juga "Ubah jadwal saja".

| Keadaan | Yang tampil |
|---|---|
| Jatah darurat sudah dipakai | Pilihan tidak aktif. "Sudah dipakai semester ini." |

## Saat Kelas

### 22. Kelas online
**Tujuan:** tentor mengajar tanpa keluar dari aplikasi.

Sama dengan layar 24 murid, dengan tambahan:

1. Daftar murid yang sudah masuk, untuk kelas kelompok
2. Tombol "Akhiri kelas" baru muncul pada jam selesai, supaya kelas tidak dipotong. Kelas tetap terbuka sampai tombol itu ditekan, sehingga tentor boleh menambah waktu. Bila tentor tidak sedang di dalam kelas dan jam selesai sudah lewat, kelas berakhir otomatis
3. Sebelum jam selesai hanya ada "Keluar". "Kelas belum selesai. Kamu bisa masuk lagi."

| Keadaan | Yang tampil |
|---|---|
| Murid belum masuk 30 menit setelah jadwal | Tombol "Murid tidak hadir" muncul, langsung ke konfirmasi di layar 24 |

### 23. Kelas tatap muka
**Tujuan:** murid bisa mencatat kehadiran dengan cepat.

1. Tempat, jam mulai, dan jam selesai
2. **Kode 4 angka** dalam ukuran besar. "Tunjukkan ke murid setelah bertemu."
3. Daftar murid: Hadir atau Belum. Kelas kelompok: mulai 30 menit setelah jadwal, tombol "Tidak hadir" tampil di samping murid yang Belum
4. Tombol "Chat murid", untuk mencari titik temu di area umum kampus
5. Tautan "Kode tidak bisa dipakai"

| Keadaan | Yang tampil |
|---|---|
| Kode dimasukkan murid pertama | Label "Berlangsung" dan jam mulainya |
| Belum ada kode 15 menit setelah jadwal | Layar 24 |
| Murid memilih "Aku masih di jalan" | "Muridmu masih di jalan. Kelas tetap selesai sesuai jadwal." |
| Kode tidak bisa dipakai | Potret tempat kelas lewat kamera aplikasi. "Wajah tidak perlu terlihat." |

### 24. Siapa yang belum datang
**Tujuan:** tentor yang sudah menunggu tetap dibayar.

1. Hanya untuk tatap muka: "Siapa yang belum datang?" Pilihan: "Murid tidak hadir", "Aku masih di jalan", dan "Semua sudah datang"
2. **"Murid tidak hadir"** baru aktif 30 menit setelah jadwal: "Tunggu sampai 10.30."
3. Tatap muka: potret tempat kelas lewat kamera aplikasi. Online: tanpa foto
4. "Murid punya waktu 24 jam untuk membantah. Kalau tidak dibantah, kamu dibayar penuh."
5. "Keterangan yang terbukti bohong membuat akunmu ditangguhkan 30 hari."

**Tombol:** "Kirim".

| Keadaan | Yang tampil |
|---|---|
| Memilih "Aku masih di jalan" | "Muridmu kami beri tahu. Murid bisa melaporkan kamu tidak hadir mulai 15 menit setelah jadwal." |
| Memilih "Semua sudah datang" | Kembali ke kode di layar 23 |
| 30 menit setelah jadwal | Notifikasi "Murid belum datang? Laporkan sebelum pergi, supaya kamu tetap dibayar." |
| Laporan terkirim | "Kelas dianggap selesai, jadi kamu boleh pergi. Kalau tidak dibantah, kamu dibayar paling lambat Jumat, 10.30." |
| Kelas kelompok | Laporan hanya untuk murid yang belum hadir. Kelas tetap berjalan untuk yang lain |
| Murid membantah, atau sudah lebih dulu melaporkan tentor tidak hadir | Status Ditinjau |

### 25. Kelas berakhir
**Tujuan:** tentor tahu kapan uangnya cair. Ini Detail pesanan dengan status Kelas Selesai.

1. "Kelas selesai."
2. Pendapatan: "Rp52.500, dikurangi biaya layanan 5% Rp2.625, menjadi Rp49.875"
3. "Cair setelah murid menekan Selesai, atau otomatis paling lambat Jumat, 11.30."

**Tombol:** "Ke Beranda". Tidak ada catatan untuk murid atau bonus, karena tidak ada di aturan.

## Uang

### 26. Saldo
**Tujuan:** tentor melihat uang yang benar-benar bisa ditarik.

1. **Saldo tersedia:** satu angka
2. Tombol "Tarik saldo"
3. Riwayat: pendapatan tiap kelas dan penarikan, dengan status Diproses atau Terkirim

| Keadaan | Yang tampil |
|---|---|
| Saldo Rp0 | "Belum ada saldo. Uang masuk ke sini setelah kelas selesai." |
| Kurang dari Rp50.000, bukan penarikan pertama | "Rp125 lagi untuk bisa ditarik." |
| Menekan satu pendapatan | Harga kelas, biaya layanan 5%, dan jumlah yang diterima |

### 27. Tarik saldo
**Tujuan:** jumlah yang ditarik sama dengan jumlah yang diterima.

1. Jumlah, dengan tombol "Tarik semua"
2. "Minimal Rp50.000. Tanpa biaya admin." Pada penarikan pertama: "Penarikan pertama bebas jumlahnya. Berikutnya minimal Rp50.000."
3. Rekening atau e-wallet tujuan, dengan tombol "Ganti"

**Tombol:** "Tarik Rp50.000". Setelah itu: "Uangmu sedang dikirim, paling lama 1 hari kerja."

| Keadaan | Yang tampil |
|---|---|
| Belum ada tujuan | Layar 28 terbuka dulu |
| Kurang dari Rp50.000 | "Minimal Rp50.000 untuk penarikan ini." |
| Menghapus akun, atau mode Mengajar ditutup | Seluruh saldo bisa ditarik tanpa batas minimal |
| Tujuan baru diganti | "Penarikan bisa dilakukan lagi mulai Rabu, 14.00, supaya saldomu aman." |

### 28. Tujuan penarikan
**Tujuan:** saldo tidak bisa dipindahkan orang lain.

1. Pilihan bank atau e-wallet
2. Nomor dan nama pemilik. "Boleh atas nama orang lain, misalnya orang tua."
3. Kode OTP dari email
4. Saat mengganti tujuan: "Setelah diganti, penarikan baru bisa dilakukan 24 jam lagi."

**Tombol:** "Simpan". Setelah itu, email pemberitahuan dikirim.

## Bila Ada Masalah

### 29. Tanggapi laporan atau komplain
**Tujuan:** tentor bisa menjelaskan sebelum diputuskan.

1. Isi laporannya: "Murid melaporkan kamu tidak hadir" atau alasan komplain
2. Batas menanggapi: hari dan jam, 24 jam
3. Keterangan singkat dan foto, tidak wajib
4. Akibatnya bila tidak ditanggapi: laporan tidak hadir mengembalikan uang murid penuh dan dihitung sebagai pelanggaran; komplain diputuskan tanpa tanggapanmu
5. "Chat pesanan ini akan dibaca tim AmiGrow selama kasusnya terbuka."
6. "Keterangan yang terbukti bohong membuat akunmu ditangguhkan 30 hari."

**Tombol:** "Kirim tanggapan". Hasilnya tampil di Detail pesanan: keputusan, uangnya, dan alasan singkat.

Laporan ancaman atau pelecehan tidak memakai layar ini. Akun langsung dibekukan dan yang tampil layar 37 murid.

### 30. Verifikasi ulang
**Tujuan:** kelas tetap tampil di semester baru.

1. "Perbarui status mahasiswamu sebelum 3 Maret."
2. KTM atau bukti aktif kuliah terbaru
3. KHS terbaru, hanya bila ingin menambah kelas

**Tombol:** "Kirim". Dibuka dari kartu di Dashboard Mengajar tiap 1 Februari dan 1 September.

| Keadaan | Yang tampil |
|---|---|
| Lewat 30 hari | "Kelasmu disembunyikan sampai verifikasi selesai." Kelas yang sudah dibayar tetap berjalan |
| Diproses | "Diperiksa paling lama 1 hari kerja." |

## Akun

Percakapan, lapor, sanksi, ubah profil, pengaturan, dan bantuan sama dengan layar 21, 22, 35 sampai 37, 39, 40, dan 42 murid, dengan perbedaan ini:

- **Daftar chat:** berisi murid, bukan tentor.
- **Lapor:** pilihannya "Ancaman atau pelecehan" dan "Joki", tanpa "Cara mengajar".
- **Sanksi:** "Kamu tidak bisa menerima pesanan baru sampai 5 Januari. Kelas yang sudah dibayar tetap berjalan, tetapi muridnya boleh batal dengan uang kembali penuh." Pelanggaran ke-4: "Mode Mengajar ditutup. Kamu tetap bisa belajar." Keduanya dengan tombol "Ajukan banding". Bila mode ditutup, ada juga tombol "Tarik saldo", dan kelas yang belum berjalan dibatalkan dengan uang murid kembali penuh.

### 31. Profil mode Mengajar
**Tujuan:** semua pengaturan mengajar ada di satu tempat.

1. Foto, nama, kampus, dan status verifikasi, dengan tombol "Ubah profil" dan ganti mode
2. Halamanmu (layar 16)
3. Kelas saya (layar 14)
4. Saldo (layar 26)
5. Verifikasi (layar 8)
6. Pengaturan, Bantuan, dan Keluar

### 32. Notifikasi mode Mengajar
**Tujuan:** tentor tidak melewatkan permintaan dan batas waktu.

Sama dengan layar 41 murid, dengan isi: permintaan baru; batas menjawab hampir habis; murid sudah membayar atau tidak membayar; murid membatalkan; usulan ubah jadwal; pengingat kelas; laporan tidak hadir atau komplain dengan batas menanggapi; dana cair; penarikan terkirim; kelas kelompok menjadi privat atau batal karena muridnya kurang; hasil laporan atau komplain; hasil verifikasi; pengingat verifikasi ulang; kelas disembunyikan; sanksi.

## Tujuan Tombol
Bagian ini melengkapi tombol yang tujuannya belum tertulis di layar 1 sampai 32. Tombol kembali, foto, bagikan, kirim ulang, dan lapor sama dengan [Tujuan Tombol di Isi Halaman Murid](halaman-murid.md#tujuan-tombol).

| Tombol | Yang terjadi |
|---|---|
| 1. "Mulai mengajar" | Layar 2, atau langkah terakhir yang belum selesai |
| 2. "Lanjut" | Layar 3 |
| 3. "Mulai verifikasi" | Layar 4, lalu 5, lalu 6. Menekan satu baris membuka dokumen itu saja |
| 4. "Pakai foto ini" | Layar 5 |
| 5. "Verifikasi" | "Email kampusmu terverifikasi." Lalu layar 6 |
| 5. "Tidak punya email kampus" | Pilih file atau foto, pratinjau, lalu "Kirim". Setelah itu layar 6 |
| 7. Video 1 menit | Lembar "Rekam video" dan "Pilih dari galeri", lalu pratinjau dengan "Pakai video ini" dan "Ulangi". Lebih dari 1 menit: "Video paling lama 1 menit. Pilih video lain." |
| 7, 11. "Nanti saja" (setelah kelas pertama tersimpan) | Layar 9 |
| 8. "Siapkan jadwal" atau "Atur jadwal" | Layar 11 |
| 8. "Unggah ulang" | Layar 4, 5, atau 6, sesuai dokumen yang ditolak |
| 8. "Ke Dashboard" | Layar 9 |
| 9. Foto profil dan lonceng | Layar 31 dan layar 32 |
| 9. Ganti mode (juga layar 31) | Animasi singkat, lalu Beranda murid |
| 9. Kartu utama | Layar yang menyelesaikan hal itu: permintaan ke 18, ubah jadwal ke 20, laporan ke 29, verifikasi ke 3 atau 30, jadwal ke 11, kelas ke 22 atau 23 |
| 9. "Saya aktif lagi" | "Kelasmu tampil lagi di pencarian." |
| 9. "Lihat halamanmu" (juga layar 17) | Layar 16 |
| 10. Permintaan, jam kosong, dan jam yang diblokir | Permintaan membuka layar 18. Jam kosong membuka layar 12 dengan jam itu terisi. Jam yang diblokir membuka daftarnya di layar 12 |
| 10. "Terima otomatis" | Layar 13 |
| 11. "Salin ke hari lain" | Lembar pilih hari, lalu "Salin" |
| 11, 12. "Simpan" | "Jadwalmu tersimpan." Lalu layar 10, atau layar 9 bila ini jadwal pertama |
| 12. Hapus blokir | "Jam ini dibuka lagi." |
| 13. Terima otomatis dan jeda | Tersimpan langsung. Menyalakan "Terima otomatis" meminta kepastian: "Nyalakan" dan "Batal" |
| 14. Kartu kelas | Isian yang sama dengan layar 7, ditambah "Sembunyikan kelas" atau "Tampilkan lagi". Kartu kelas kelompok membuka layar 15 |
| 14, 15. "Simpan" | "Kelasmu tersimpan." Lalu layar 14. Kelas "Siapa saja" juga tampil di layar 10 |
| 16. "Ubah" | Di foto dan bio membuka lembar ubah. Di kelas membuka isian layar 7 |
| 17. Kartu | Permintaan membuka layar 18, usulan ubah jadwal membuka layar 20, dan yang lain membuka layar 19 |
| 18. "Tolak" setelah dipastikan | "Permintaan ditolak." Lalu layar 17. "Tidak jadi" kembali ke layar 18 |
| 18, 19, 23. "Chat" atau "Chat murid" | Percakapan dengan murid itu |
| 19. "Ubah jadwal" dan "Batalkan kelas" | Layar 20 dan layar 21 |
| 20. "Setuju", "Tidak bisa", dan "Ajukan jadwal baru" | Detail pesanan dengan hasilnya, seperti di layar 18 murid |
| 19. "Lihat saldo" | Layar 26 |
| 21. "Batalkan kelas" | Detail pesanan: "Kelas dibatalkan. Murid mendapat uang kembali penuh." |
| 21. "Ubah jadwal saja" | Layar 20 |
| 22. "Akhiri kelas" | "Akhiri kelas untuk semua?" Tombol "Akhiri" ke layar 25, dan "Belum" |
| 23. "Kode tidak bisa dipakai" | Kamera aplikasi untuk memotret tempat kelas |
| 23. "Tidak hadir" | Layar 24, langsung ke konfirmasi untuk murid itu |
| 24. "Kirim" | Detail pesanan dengan keadaan "Laporan terkirim" |
| 25. "Ke Beranda" | Layar 9 |
| 26. "Tarik saldo" | Layar 27. Bila belum bisa ditarik, alasannya tampil |
| 27. "Ganti" | Layar 28 |
| 27. "Tarik semua" | Jumlah terisi seluruh saldo |
| 27. "Tarik Rp50.000" | "Uangmu sedang dikirim, paling lama 1 hari kerja." Tombol "Selesai" ke layar 26 |
| 28. "Simpan" | "Tujuan penarikan tersimpan." Lalu kembali ke layar 27 atau 26 |
| 29. "Kirim tanggapan" | Detail pesanan berstatus Ditinjau |
| 30. "Kirim" | Keadaan "Diproses" di layar yang sama |
| 31. "Ubah profil" | Layar 39 murid. Untuk tentor terverifikasi, nama dan kampus tidak bisa diubah sendiri: "Hubungi tim AmiGrow untuk mengubahnya." Foto baru diperiksa paling lama 1 hari kerja, dan foto lama tetap tampil sampai lolos |
| 31. "Pengaturan", "Bantuan", dan "Keluar" | Sama dengan layar 38 murid |
| 32. Satu notifikasi | Layar yang menyelesaikan hal itu, seperti kartu utama di layar 9 |
