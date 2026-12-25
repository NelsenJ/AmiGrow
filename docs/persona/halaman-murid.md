# Isi Halaman Murid

[Kembali ke README](../../README.md) | [Persona Flow](persona-flow.md) | [Isi Halaman Tentor](halaman-tentor.md)

Isi 42 layar murid, ditulis urut dari atas ke bawah. Layar 1 sampai 10 adalah jalur utama, dari mencari tentor sampai pesanannya siap. Aturan lengkapnya ada di [features](../features/pemesanan-pembayaran.md). Nama, harga, dan jam hanya contoh. Contoh jam di layar 6 sampai 10 memakai satu cerita: permintaan dikirim Selasa 09.00, diterima Selasa 15.00, dan kelasnya Kamis 10.00.

## Cari
Menu bawah tampil di layar 1 sampai 3, 17, 21, dan 38: Beranda, Cari, Kalender, Chat, Profil.

### 1. Beranda
**Tujuan:** murid langsung melihat mata kuliahnya dan siapa yang bisa membantu.

1. Sapaan, foto profil, dan ikon lonceng untuk notifikasi. Bila murid juga tentor, tombol ganti mode tampil di sini
2. **Kartu pengingat:** hanya tampil bila ada yang harus dibayar, kelas hari ini, laporan tidak hadir yang bisa dibantah, pilihan "tersisa 1 murid", usulan ubah jadwal dari tentor, kelas yang dibatalkan tentor dan belum dibuka murid, atau permintaan yang ditolak atau kedaluwarsa dan belum dibuka murid, misalnya "Bayar Kalkulus 1 sebelum 18.00". Bila ada beberapa, urutannya: yang punya batas waktu (paling dekat lebih dulu), kelas yang dibatalkan tentor, kelas hari ini, lalu yang ditolak atau kedaluwarsa
3. **Mata kuliah semester ini:** nama mata kuliah dan jumlah tentornya, misalnya "Kalkulus 1, 6 tentor"
4. **Kelas berikutnya:** nama kelas, tentor, hari, dan jam. Hanya tampil bila ada pesanan
5. Ajakan menjadi tentor, bagi yang belum menjadi tentor

**Tombol:** mata kuliah membuka hasil pencarian. Kartu pengingat dan kelas berikutnya membuka detail pesanan.

| Keadaan | Yang tampil |
|---|---|
| Belum punya akun | Sapaan tanpa nama dan tombol "Masuk" |
| Belum ada tentor untuk jurusan dan semesternya | "Belum ada tentor untuk semestermu. Ini mata kuliah lain yang sudah ada tentornya." Tombol "Minta tentor" |
| Kampusnya belum punya tentor | Daftar tentor online dan tombol "Kabari saat ada di kampusku" |

### 2. Cari
**Tujuan:** murid menemukan mata kuliahnya walaupun namanya berbeda di kampus lain.

1. Kolom "Cari mata kuliah atau topik"
2. Sebelum mengetik: pencarian terakhir, lalu "Mata kuliah semester ini"
3. Saat mengetik: saran nama kelas dan tag, misalnya "Kalkulus 1" dan "Turunan"

**Tombol:** saran atau tombol cari di keyboard membuka hasil pencarian.

### 3. Hasil pencarian
**Tujuan:** murid bisa membandingkan tentor tanpa membuka satu per satu.

1. Kolom pencarian yang masih terisi
2. Pilihan cepat: Semua, Online, Tatap muka
3. Tombol "Filter dan urutkan"
4. Kartu tentor, dengan tentor sekampus paling atas:
    - Foto, nama, dan lencana kampus
    - Nama kelas, tag, dan tarif per jam
    - Lencana "Nilai terverifikasi, minimal B+"
    - Rating dan jumlah sesi. Sebelum ada ulasan dari 3 murid berbeda: "Tentor baru, 4 sesi selesai"
    - Jam kosong terdekat, misalnya "Kosong besok, 16.00", dan "Langsung diterima" bila tentor memakai "Terima otomatis"
    - Lencana video, bila ada
    - "Sesi pertama bergaransi", untuk murid yang belum pernah menyelesaikan sesi
5. Kartu kelas kelompok terbuka: jadwal, durasi, tempat, total harga per orang, dan sisa tempat, misalnya "Sabtu 10.00, sisa 2 tempat"

**Tombol:** kartu tentor membuka layar 4. Kartu kelas kelompok membuka layar 4 dengan kelas itu paling atas.

**Isi filter:** mode, tag, bentuk kelas (Privat atau Kelompok), jurusan, dan tarif paling tinggi. **Urutan:** Relevan, Tarif termurah, Rating tertinggi.

| Keadaan | Yang tampil |
|---|---|
| Filter terlalu sempit | "Tidak ada tentor yang cocok dengan filter ini." Tombol "Coba Online" atau "Hapus filter tarif" |
| Mata kuliahnya belum ada tentor | "Belum ada tentor untuk Kalkulus 3." Tentor dengan tag mirip dan tombol "Minta tentor" |
| Setelah menekan "Minta tentor" | "Permintaanmu sudah dicatat." |

### 4. Halaman tentor
**Tujuan:** murid memutuskan apakah tentor ini bisa dipercaya dan cocok.

1. Foto, nama, lencana kampus, jurusan, jenjang, dan semester
2. **Kelas yang dicari:** nama kelas, tag, tarif per jam, pilihan Online atau Tatap muka, dan video bila ada. Bila bisa bersama teman: "Bisa bersama teman, sampai 4 orang" dan harga per orang per jam
3. **Alasan percaya:** "Nilai terverifikasi, minimal B+", "Mahasiswa aktif", dan jumlah sesi selesai. Tiap lencana bisa ditekan untuk melihat artinya. Dua kalimat ini selalu terlihat tanpa ditekan:
    - "Uangmu ditahan AmiGrow sampai kelas selesai."
    - "Kalau sesi pertamamu mengecewakan, kamu dapat satu sesi pengganti gratis dengan tentor lain." Hanya untuk murid yang belum pernah menyelesaikan sesi
4. Jadwal kosong terdekat, dan "Langsung diterima" bila tentor memakai "Terima otomatis"
5. **Ulasan:** bintang dan label, misalnya "Penjelasan jelas". Pengulas tampil sebagai "Mahasiswa Sistem Informasi"
6. Bio singkat
7. Kelas lain dari tentor ini, termasuk kelas kelompok terbuka dengan jadwal dan sisa tempatnya

**Tombol yang selalu terlihat di bawah:** "Chat" dan "Pesan". Tombol lapor ada di menu titik tiga.

| Keadaan | Yang tampil |
|---|---|
| Belum ada ulasan dari 3 murid berbeda | "Tentor baru" sebagai pengganti rating dan ulasan. Jumlah sesi selesai tetap tampil |
| Dibuka dari kartu kelas kelompok | Bagian 2 berisi kelas itu: jadwal, durasi, tempat, total harga per orang, dan sisa tempat. Tombol bawah menjadi "Ajukan ikut", yang membuka layar 7 |
| Dibuka dari tautan teman | Kelas teman tampil paling atas, tanpa onboarding dan tanpa akun. Tombol bawah menjadi "Gabung"; pengguna baru mengisi data awal dan mendaftar setelah menekannya. Setelah itu Detail pesanan terbuka, tanpa menekan "Gabung" lagi |
| Tautan teman sudah tidak berlaku (pesanan ditolak, kedaluwarsa, dibatalkan, atau batas bayarnya lewat) | "Ajakan ini sudah tidak berlaku." Tombol "Lihat tentor ini" |
| Kelas kelompok terbuka mulai kurang dari 4 jam lagi | "Pendaftaran kelas ini sudah ditutup." Tombol "Lihat kelas lain dari tentor ini" |
| Kelas kelompok sudah penuh | "Kelas ini sudah penuh." Tombol "Lihat kelas lain dari tentor ini" |
| Kelas kelompok tatap muka di kota lain, diperiksa setelah kampus diketahui dan sebelum mendaftar | "Kelas ini tatap muka di kota lain, jadi kamu belum bisa ikut." Tombol "Lihat kelas lain dari tentor ini" |
| Beda kota kampus | "Hanya online, karena kampus kalian beda kota" |
| Belum punya akun lalu menekan "Chat" | Daftar atau masuk, lalu kembali ke chat tentor ini |

## Pesan
Nama kelas dan tentor tampil di atas layar 5 dan 6. Harga tampil di bawah, di samping tombol "Lanjut".

### 5. Langkah 1: kebutuhan
**Tujuan:** tentor tahu apa yang harus disiapkan, dan murid tahu harganya.

1. Penanda "Langkah 1 dari 2"
2. **Topik:** diambil dari tag kelas, misalnya Turunan, Integral, Limit. Boleh lebih dari satu
3. **Bentuk kelas:** Privat atau Bersama teman. Hanya tampil bila tentor membuka kelas kelompok lewat tautan. "Bersama teman" menampilkan harga per orang per jam dan batas jumlah murid
4. **Durasi:** 60, 90, atau 120 menit, masing-masing dengan harganya
5. **Catatan (opsional):** "Contoh: aku bingung di aturan rantai"

**Tombol:** "Lanjut", aktif setelah topik dan durasi dipilih.

### 6. Langkah 2: tempat dan jadwal
**Tujuan:** murid hanya melihat jam yang benar-benar bisa dipesan.

1. Penanda "Langkah 2 dari 2"
2. **Mode:** Online atau Tatap muka. Sudah terisi bila murid memilihnya di layar 3, dan tetap bisa diganti
3. **Tempat, bila tatap muka:** kampus tentor atau kampus murid. Bila kampusnya sama, hanya ada satu pilihan
4. Pengingat, bila tatap muka: "Bertemu di area umum kampus, bukan di rumah, kos, atau tempat tertutup."
5. **Hari dan jam:** baru terbuka setelah mode dan tempat dipilih. Terbuka di hari pertama yang ada jam kosongnya. Jam yang kurang dari 3 jam lagi, atau 4 jam untuk kelas bersama teman, tidak bisa dipilih
6. **Setelah jam dipilih:** "Tentor menjawab paling lambat Selasa, 21.00." Tidak tampil bila tentor memakai "Terima otomatis"

**Tombol:** "Lanjut", aktif setelah jam dipilih.

| Keadaan | Yang tampil |
|---|---|
| Beda kota kampus | Hanya Online, dengan alasan "Kampus kalian beda kota" |
| Mode atau tempat diganti setelah memilih jam | Jam dikosongkan: "Pilih jam lagi, karena mode atau tempatnya berubah." |
| Tidak ada jam di hari itu | "Hari ini penuh. Jam kosong terdekat: Senin, 10.00." |

### 7. Ringkasan dan harga
**Tujuan:** murid yakin pesanannya benar dan tahu bahwa ia belum membayar.

1. Tentor, kelas, topik, dan catatan
2. Mode, tempat, hari, jam, dan durasi. Topik dan jadwal masing-masing punya tombol "Ubah"
3. **Harga:** "1,5 jam x Rp35.000 = Rp52.500"
4. "Kamu belum membayar. Tentor menjawab paling lambat Selasa, 21.00. Setelah diterima, kamu punya waktu paling lama 3 jam untuk membayar." Bila tentor bisa menjawab di antara 21.00 dan 06.00, ditambah: "Kalau diterima malam hari, kamu bisa membayar sampai 09.00."
5. **Aturan batal, dihitung dari jam kelas ini**, dan tautan "Lihat aturan lengkap":
    - Kelas masih 24 jam atau lebih: "Batal sampai Rabu, 10.00: uang kembali penuh. Sampai Kamis, 07.00: separuh. Setelah itu tidak kembali."
    - Kelas kurang dari 24 jam lagi: "Sampai Kamis, 07.00: separuh. Setelah itu tidak kembali."
    - Kelas kurang dari 3 jam lagi: "Uang tidak kembali kalau batal."
    - Di semua keadaan: "Batal dalam 15 menit setelah bayar: uang kembali penuh, selama kelas belum dimulai." Tidak tampil untuk kelas kelompok yang kurang dari 3 jam lagi

**Tombol:** "Ajukan permintaan". Setelah ditekan, animasi singkat tampil, lalu layar 8 terbuka.

| Keadaan | Yang tampil |
|---|---|
| Belum punya akun | Daftar dengan Google atau email, lalu kembali ke ringkasan dengan pesan "Akunmu siap. Permintaanmu belum terkirim." Pilihan tidak hilang |
| Kelas bersama teman | Harga per orang: "1,5 jam x Rp25.000 = Rp37.500 per orang". "Temanmu bisa membayar sampai 2 jam sebelum kelas." |
| Tentor memakai "Terima otomatis" | "Tentor ini langsung menerima. Setelah ini kamu bisa membayar." |
| Jam baru saja diambil murid lain | "Jam ini baru saja dipesan. Pilih jam lain, pilihanmu yang lain tetap tersimpan." |

## Tunggu dan Bayar
Layar 8, 9, dan 10 adalah halaman yang sama, yaitu Detail pesanan. Yang berubah hanya status, pesan, dan tombolnya, sehingga murid selalu kembali ke satu tempat dari notifikasi, Beranda, atau Kalender.

- **Urutan status:** Menunggu Persetujuan Tentor, Menunggu Pembayaran, Dana Ditahan, Kelas Selesai, Dana Dicairkan.
- **Detail pesanan juga dipakai** untuk layar 29 (kelas selesai) dan layar 34 (komplain), dan menampilkan foto tempat bila ada.
- **Status di luar urutan:** Ditolak, Kedaluwarsa, dan Dibatalkan. Urutan status diganti satu pesan dan langkah berikutnya. Bila ada uang kembali, baris "Uang kembali: diproses" atau "Uang kembali: sudah dikirim" ikut tampil. Bila murid belum punya tujuan uang kembali: "Isi dulu tujuan uang kembalimu" dengan tombol ke layar 20. Ini berlaku untuk semua sebab uang kembali.
- **Ditinjau:** urutan status tetap tampil dengan "Dana Ditahan" aktif, ditambah pesan "Sedang ditinjau tim AmiGrow", supaya murid tetap tahu di mana uangnya.
- **Kelas Selesai** berarti kelas sudah berakhir dan menunggu konfirmasi murid.
- **Kelas bersama teman:** tombol "Bagikan tautan" tampil di ketiga layar selama masih ada tempat dan batas bayar belum lewat.

### 8. Menunggu tentor
**Tujuan:** murid tahu apa yang ditunggu dan sampai kapan.

1. Urutan status, dengan "Menunggu Persetujuan Tentor" sedang aktif
2. **Batas jawab:** "Dijawab paling lambat Selasa, 21.00. Setelah diterima, kamu punya waktu paling lama 3 jam untuk membayar." Kalimat malam hari sama seperti di layar 7
3. "Kamu akan dapat notifikasi. Belum ada uang yang dibayar." Pada permintaan pertama, atau saat teman baru bergabung lewat tautan, aplikasi meminta izin notifikasi di sini, atau di layar 9 bila layar ini dilewati
4. Ringkasan pesanan
5. **Bila bersama teman:** tautan ajakan dan daftar siapa yang sudah bergabung

**Tombol:** "Chat tentor", "Bagikan tautan" untuk kelas bersama teman, dan "Batalkan permintaan". Tombol lapor ada di menu titik tiga.

| Keadaan | Yang tampil |
|---|---|
| Tentor memakai "Terima otomatis" | Status ini dilewati, murid langsung ke layar 9 |
| Izin notifikasi tidak diberikan | "Nyalakan notifikasi supaya kamu tidak telat membayar." Tombol "Nyalakan" |
| Ditolak | "Tentor tidak bisa menerima permintaan ini." Lalu tentor lain untuk kelas yang sama |
| Tidak dijawab sampai batas waktu | "Permintaan kedaluwarsa karena belum dijawab." Lalu tentor lain untuk kelas yang sama |
| Murid membatalkan permintaan | "Permintaan dibatalkan. Tidak ada biaya." Lalu tentor lain untuk kelas yang sama |

**Tentor lain untuk kelas yang sama:** paling banyak 3 kartu, masing-masing dengan jam kosong terdekat, dan tombol "Lihat semua". Hanya tentor yang bisa dengan mode yang sama. Topik yang juga ada di tentor baru, catatan, durasi, dan mode sudah terisi. Menekan kartu membuka layar 6, atau layar 5 bila tidak ada topik yang sama. Untuk kelas bersama teman, pesanan barunya memakai tautan baru.

Bila tidak ada tentor lain: "Belum ada tentor lain untuk kelas ini." Tombol "Coba Online" (bila tadi tatap muka), "Pilih jam lain" (tentor yang sama), dan "Minta tentor".

### 9. Bayar QRIS
**Tujuan:** murid membayar tepat waktu dan tidak takut uangnya hilang.

1. Total yang dibayar: "Rp52.500"
2. **Batas waktu:** tanggal, jam, dan hitung mundur. Bila diterima antara 21.00 dan 06.00, batasnya 09.00, tetap paling lambat 1 jam sebelum kelas, atau 2 jam untuk kelas kelompok
3. Kode QRIS dan tombol "Simpan gambar QR"
4. "Uangmu ditahan AmiGrow sampai kelas selesai."
5. Rincian harga, ringkasan kelas, dan aturan batal seperti di layar 7, dihitung ulang saat layar dibuka. Batas yang sudah lewat tidak ditampilkan
6. **Bila bersama teman:** daftar siapa yang sudah dan belum membayar

**Tombol lain:** "Chat tentor" dan "Batalkan permintaan". Tombol lapor ada di menu titik tiga. Setelah pembayaran masuk, status berubah menjadi layar 10.

| Keadaan | Yang tampil |
|---|---|
| Teman yang bergabung lewat tautan | Batas waktunya 2 jam sebelum kelas |
| Pembayaran masuk setelah batas waktu | "Pembayaranmu masuk setelah batas waktu. Uangmu kembali penuh, paling lama 1 hari kerja." |
| Pembayaran gagal | "Pembayaran belum berhasil. Kamu masih bisa membayar sampai Selasa, 18.00." Tombol "Bayar ulang" |
| Lewat batas waktu | "Pesanan kedaluwarsa dan jamnya sudah dilepas." Tombol "Pesan dari awal" |
| Pemesan bersama teman lewat batas waktu, tetapi sudah ada teman yang membayar | "Batas bayarmu sudah lewat, tetapi kelas temanmu tetap berjalan." Tombol "Pesan dari awal" |

### 10. Pesanan siap
**Tujuan:** murid tahu kapan dan di mana kelasnya, serta di mana uangnya.

1. Status "Dana Ditahan": "Uangmu aman. Tentor dibayar setelah kelas selesai."
2. Hari, jam, durasi, dan tempat atau "Online di aplikasi"
3. Tentor, topik, dan catatan
4. Rincian pembayaran
5. Untuk kelas tatap muka: "Saat bertemu, minta kode 4 angka dari tentor."
6. **Bila bersama teman:** daftar siapa yang sudah dan belum membayar

**Tombol utama:** "Bagikan info kelas" dan "Chat tentor". Pada hari kelas, tombol utamanya "Masuk kelas" (online, membuka layar 24) atau "Masukkan kode" (tatap muka, membuka layar 25), kecuali selama kelas bersama teman masih menunggu murid kedua membayar. **Tombol lain:** "Ubah jadwal", "Batalkan pesanan", dan lapor. Pesanan ini juga tampil di Kalender.

| Keadaan | Yang tampil |
|---|---|
| Kelas kelompok, baru kamu yang membayar | "Pembayaranmu masuk. Kelas berjalan kalau minimal 1 murid lagi membayar." Tombol utama menjadi "Bagikan tautan" sampai 2 jam sebelum kelas, bila kelasnya bersama teman |
| Kurang dari 24 jam sebelum kelas | "Ubah jadwal" tidak tersedia, dengan alasannya |
| Menekan "Batalkan pesanan" | Besar uang kembali (penuh, separuh, atau tidak ada) tampil sebelum murid memastikan. Saat pertama kali ada uang kembali, murid mengisi rekening atau e-wallet tujuannya; tujuan itu bisa diganti di Profil |
| Tentor membatalkan 24 jam atau lebih sebelum kelas | "Tentor membatalkan kelas ini. Uangmu kembali penuh, paling lama 1 hari kerja." |
| Tentor membatalkan kurang dari 24 jam sebelum kelas | "Tentor membatalkan kelas ini." Pilihan: tentor pengganti dengan jam yang sama tanpa membayar ulang (hanya bila ada yang cocok dan kelasnya lebih dari 30 menit lagi), atau uang kembali penuh. Kelas kelompok: hanya uang kembali penuh. Bila belum memilih sampai 30 menit sebelum kelas, uang kembali penuh otomatis |
| Tentor membatalkan sebelum murid membayar | "Tentor membatalkan. Kamu belum membayar." Lalu tentor lain untuk kelas yang sama |
| Dibatalkan karena laporan ancaman atau pelecehan, di HP terlapor | "Kelas ini dibatalkan. Uangmu kembali penuh." Tanpa sebab dan tanpa menyebut siapa yang membatalkan |
| Tentor sedang ditangguhkan | "Tentormu sedang tidak bisa menerima pesanan baru. Kelasmu tetap berjalan, tetapi kamu boleh batal dengan uang kembali penuh." |

## Masuk dan Daftar

### 11. Splash dan onboarding
**Tujuan:** pengguna baru paham AmiGrow dalam beberapa detik, lalu langsung masuk.

1. Splash: wajah Growie, lalu logo AmiGrow
2. Tiga layar geser, masing-masing satu gambar dan satu kalimat:
    - "Every Friend Has Something to Teach"
    - "Learn from Someone Who Gets You"
    - "Share Your Skills. Earn Your Worth."
3. Penanda layar ke berapa

**Tombol:** "Lanjut", "Lewati", dan "Masuk" untuk yang sudah punya akun. Pengguna yang masih masuk melewati onboarding dan langsung ke Beranda.

### 12. Data awal
**Tujuan:** Beranda langsung berisi mata kuliah yang cocok, tanpa membuat akun.

Satu pertanyaan per layar, dengan penanda "1 dari 4":

1. **Kampus:** kolom cari dan daftar kampus. Bila kampusnya punya beberapa lokasi, lokasinya ditanya di layar yang sama
2. **Jenjang:** D3, S1, S2. Satu ketukan langsung lanjut
3. **Jurusan:** kolom cari dan daftar yang disaring dari jenjang
4. **Semester:** pilihan angka. Satu ketukan langsung lanjut

**Tombol:** "Kembali". Setelah semester dipilih, Beranda terbuka, atau layar 13 bila murid datang dari tautan teman.

| Keadaan | Yang tampil |
|---|---|
| Kampus tidak ada di daftar | "Kampusku tidak ada". Murid menulis nama dan kota kampusnya, lalu tetap bisa melihat tentor online |
| Kampusnya belum punya tentor | Lanjut seperti biasa. Beranda menampilkan tentor online dan tombol "Kabari saat ada di kampusku" |

### 13. Daftar
**Tujuan:** membuat akun tanpa kehilangan apa yang sedang dilakukan.

1. Alasan sesuai asalnya: "Buat akun untuk mengirim permintaanmu", "Buat akun untuk mulai chat", "Buat akun untuk ikut kelas temanmu", atau "Buat akun untuk mulai mengajar"
2. Tombol "Lanjut dengan Google"
3. Atau: nama, email, dan kata sandi, dengan tombol untuk melihat kata sandi
4. Tautan "Sudah punya akun? Masuk"

**Tombol:** "Daftar". Setelah berhasil, murid kembali ke langkah terakhirnya. Kampus, jenjang, jurusan, dan semester tidak ditanya lagi.

| Keadaan | Yang tampil |
|---|---|
| Email sudah terdaftar | "Email ini sudah punya akun." Tombol "Masuk" |
| Kata sandi terlalu lemah | "Pakai minimal 8 karakter, berisi huruf dan angka." |

### 14. Masuk
**Tujuan:** murid kembali ke akunnya.

1. Tombol "Lanjut dengan Google"
2. Email dan kata sandi
3. Tautan "Lupa kata sandi" dan "Belum punya akun? Daftar"

**Tombol:** "Masuk". Setelah itu Beranda terbuka pada mode terakhir yang dipakai, atau langkah terakhir bila murid datang dari pesanan atau chat.

| Keadaan | Yang tampil |
|---|---|
| Email atau kata sandi salah | "Email atau kata sandi belum cocok. Coba lagi atau atur ulang kata sandi." |

### 15. Lupa kata sandi
**Tujuan:** murid bisa masuk lagi tanpa bantuan tim.

1. Isi email, lalu "Kirim tautan"
2. "Cek emailmu": alamat yang dituju, "Kirim ulang", dan "Ganti email"
3. Dari tautan di email: kata sandi baru
4. "Kata sandi sudah diganti." Tombol "Masuk"

| Keadaan | Yang tampil |
|---|---|
| Tautan sudah tidak berlaku, 30 menit setelah dikirim | "Tautan ini sudah tidak berlaku." Tombol "Kirim tautan baru" |

### 16. Kabari saat ada di kampusku
**Tujuan:** murid tahu bahwa kampusnya dicatat.

Lembar kecil di atas Beranda: nama kampus, kolom email (sudah terisi bila punya akun), dan tombol "Kabari aku". Setelah ditekan: "Siap. Kami kirim email saat ada tentor di kampusmu."

## Pesanan dan Chat

### 17. Kalender
**Tujuan:** murid melihat semua pesanan dan jadwalnya di satu tempat.

1. Dua tab: **Berjalan** dan **Riwayat**
2. Berjalan: tanggal minggu ini dengan tanda di hari yang ada kelasnya, lalu daftar pesanan. Yang harus dibayar paling atas
3. Kartu pesanan: kelas, tentor, hari, jam, mode atau tempat, dan status
4. Riwayat: kelas yang selesai, dibatalkan, ditolak, atau kedaluwarsa

**Tombol:** kartu membuka Detail pesanan. Kartu kelas yang selesai punya tombol "Pesan lagi", yang membuka layar 6 dengan kelas, topik, durasi, mode, dan tempat yang sudah terisi, dan "Beri ulasan" bila belum diulas.

| Keadaan | Yang tampil |
|---|---|
| Belum ada pesanan | "Belum ada kelas." Tombol "Cari tentor" |
| Belum punya akun | "Masuk untuk melihat kelasmu." Tombol "Masuk" |

### 18. Ubah jadwal
**Tujuan:** jadwal berubah hanya bila dua pihak setuju.

1. Jadwal sekarang
2. Pilihan hari dan jam kosong tentor
3. "Tentor perlu menyetujui jadwal baru. Selama menunggu, jadwal lama tetap berlaku."

**Tombol:** "Ajukan jadwal baru".

| Keadaan | Yang tampil |
|---|---|
| Menunggu jawaban | Detail pesanan menampilkan "Menunggu tentor menyetujui Jumat, 13.00" |
| Diterima | "Jadwal pindah ke Jumat, 13.00. Uangmu tetap ditahan AmiGrow." |
| Ditolak | "Tentor belum bisa. Jadwal lama tetap berlaku." |
| Tidak dijawab dalam 12 jam | Sama seperti ditolak |
| Tentor yang mengajukan | Jadwal lama dan baru, tombol "Setuju" dan "Tidak bisa" |
| Kelas kelompok | "Ubah jadwal" tidak tersedia untuk murid, karena mengubah jadwal murid lain |

### 19. Batalkan pesanan
**Tujuan:** murid tahu uang yang kembali sebelum memutuskan.

1. Ringkasan kelas
2. **Uang yang kembali:** "Rp26.250, separuh, karena kelas kurang dari 24 jam lagi"
3. Tujuan uang kembali, atau layar 20 bila belum diisi. Tidak tampil bila tidak ada uang yang kembali

**Tombol:** "Batalkan pesanan" dan "Tidak jadi".

| Keadaan | Yang tampil |
|---|---|
| Kelas kurang dari 3 jam lagi | "Uang tidak kembali, karena kelas kurang dari 3 jam lagi." |
| Dalam 15 menit setelah membayar | "Uang kembali penuh: Rp52.500." Tidak berlaku untuk kelas kelompok yang kurang dari 3 jam lagi |
| Kelas kelompok | "Hanya pesananmu yang dibatalkan. Teman lain tetap ikut." |
| Kelas kelompok, baru kamu yang membayar | "Baru kamu yang membayar. Kalau sampai 08.00 tetap begitu, kamu bisa memilih uang kembali penuh." |
| Pilihan "tersisa 1 murid" sedang terbuka | Layar ini diganti layar 23, supaya uang tetap kembali penuh |
| Tentor sedang ditangguhkan | "Uang kembali penuh: Rp52.500.", berapa pun sisa waktunya |
| Setelah dibatalkan | Detail pesanan berstatus Dibatalkan, dengan "Uang kembali: diproses, paling lama 1 hari kerja" |

### 20. Tujuan uang kembali
**Tujuan:** uang kembali sampai ke murid tanpa halaman saldo.

Lembar kecil yang terbuka di atas Detail pesanan, layar 19, atau Profil.

1. "Uangmu dikirim ke mana?"
2. Pilihan bank atau e-wallet
3. Nomor rekening atau nomor e-wallet, dan nama pemiliknya
4. "Cukup diisi sekali. Kamu bisa menggantinya di Profil."

**Tombol:** "Simpan". Mengganti tujuan membutuhkan kode dari email.

### 21. Daftar chat
**Tujuan:** murid menemukan percakapannya.

Kartu percakapan: foto dan nama tentor, kelas, pesan terakhir, waktu, dan tanda belum dibaca.

| Keadaan | Yang tampil |
|---|---|
| Belum ada chat | "Belum ada chat. Buka halaman tentor untuk mulai bertanya." Tombol "Cari tentor" |

### 22. Percakapan
**Tujuan:** murid bertanya dan berkoordinasi tanpa keluar dari aplikasi.

1. Nama tentor dan menu titik tiga berisi lapor
2. Kartu pesanan yang sedang berjalan, membuka Detail pesanan. Bila belum ada pesanan: tombol "Pesan"
3. Pesan
4. Kolom tulis

| Keadaan | Yang tampil |
|---|---|
| Pesan berisi nomor HP atau akun medsos | Tersensor, misalnya "08••••••••". "Kontak pribadi disembunyikan supaya kelas dan uangmu tetap terlindungi di AmiGrow." |
| Kelas sudah selesai | Chat tetap bisa dipakai |
| Percakapan diputus karena laporan | Kolom tulis hilang: "Percakapan ini sudah ditutup." |

### 23. Tersisa 1 murid
**Tujuan:** murid kelas kelompok yang tersisa sendiri memilih tanpa kebingungan.

Muncul 2 jam sebelum kelas, bila baru 1 murid yang membayar. Tidak muncul bila murid lain sudah membayar lalu batal kurang dari 3 jam sebelum kelas.

1. "Tinggal kamu di kelas ini."
2. **Lanjut privat:** "Tambah Rp15.000", kelas berjalan seperti jadwal
3. **Uang kembali:** jumlah yang kembali penuh
4. Batas memilih: 1 jam sebelum kelas

**Tombol:** "Lanjut privat" membuka pembayaran QRIS. "Uang kembali" membatalkan pesanan.

| Keadaan | Yang tampil |
|---|---|
| Lewat batas memilih | "Kelas dibatalkan karena tidak ada pilihan sampai 09.00. Uangmu kembali penuh." |
| Murid lain batal kurang dari 3 jam sebelum kelas | Layar ini tidak muncul. "Kelas tetap berjalan, tanpa biaya tambahan." |

## Saat Kelas

### 24. Kelas online
**Tujuan:** murid masuk kelas dengan satu ketukan.

1. Dari Detail pesanan atau pengingat: tombol "Masuk kelas", aktif 10 menit sebelum jadwal
2. Di dalam kelas: video tentor dan murid, jam selesai, dan nama kelas
3. Tombol mikrofon, kamera, papan tulis bersama, chat, dan keluar

| Keadaan | Yang tampil |
|---|---|
| Tentor belum masuk | "Menunggu tentor." Setelah 15 menit tombol "Tentor tidak hadir" muncul, langsung ke konfirmasi di layar 26 |
| Murid belum masuk 10 menit setelah jadwal | Notifikasi "Tentormu sudah menunggu di kelas." Tombol "Masuk kelas" |
| Tentor sudah melaporkan murid tidak hadir | "Tentor menunggu sampai 10.30, lalu melaporkan kamu tidak hadir. Kelas ini sudah ditutup." Tombol "Lihat laporan" membuka layar 27, dan "Tentor tidak hadir" tidak tampil lagi. Kelas kelompok: laporannya sama, tetapi murid tetap bisa masuk |
| Murid keluar sebelum waktunya | "Kelas belum selesai. Kamu bisa masuk lagi." |
| Internet murid terputus | "Menyambungkan lagi", lalu tombol "Masuk lagi" |
| Video call mati dan tidak bisa dibuka lagi | Layar 28 |

### 25. Kelas tatap muka
**Tujuan:** kehadiran tercatat tanpa foto bersama.

1. Tempat, jam mulai, dan jam selesai. "Kelas tetap selesai sesuai jadwal walaupun ada yang terlambat."
2. "Minta kode 4 angka dari tentor, lalu ketik di sini."
3. Empat kotak angka
4. Tautan "Kode tidak bisa dipakai"
5. Tombol "Chat tentor", untuk mencari titik temu di area umum kampus itu

**Tombol:** kode yang benar langsung memulai kelas. Label kelas menjadi "Berlangsung" dan jam mulainya tampil.

| Keadaan | Yang tampil |
|---|---|
| Kode salah | "Kode belum cocok. Coba lagi." |
| Tentor memilih "Aku masih di jalan" | "Tentormu masih di jalan. Kamu bisa melaporkan tidak hadir mulai 10.15." |
| Murid belum hadir 10 menit setelah jadwal | Notifikasi "Tentormu sudah menunggu di kampus." |
| Kode belum dimasukkan 15 menit setelah jadwal | Layar 26 |
| Tentor sudah melaporkan murid tidak hadir | Sama dengan layar 24. Kotak kode tidak tampil lagi, kecuali di kelas kelompok |
| Kode tidak bisa dipakai | Potret tempat kelas lewat kamera aplikasi. "Wajah tidak perlu terlihat." Setelah foto terkirim, label kelas menjadi "Berlangsung" |

**Bagikan info kelas:** tersedia di Detail pesanan dan layar ini. Isinya nama kelas, tentor, tempat, dan jam, dikirim ke teman lewat aplikasi pilihan murid.

### 26. Siapa yang belum datang
**Tujuan:** masalah kehadiran selesai lewat satu pertanyaan.

1. Hanya untuk tatap muka: "Siapa yang belum datang?" Pilihan: "Tentor tidak hadir", "Aku masih di jalan", dan "Semua sudah datang"
2. **"Tentor tidak hadir"** langsung membuka kamera aplikasi untuk memotret tempat kelas. Kelas online langsung ke nomor 3, tanpa pertanyaan dan tanpa foto
3. Konfirmasi: kelas, jam, dan foto bila ada
4. "Tentor punya waktu 24 jam untuk membantah. Kalau tidak dibantah, uangmu kembali penuh."
5. "Keterangan yang terbukti bohong membuat akunmu ditangguhkan 30 hari."

**Tombol:** "Kirim". Setelah itu Detail pesanan menampilkan batas waktu bantahan. Kelas privat: "Kelas ini ditutup, jadi kamu boleh pergi."

| Keadaan | Yang tampil |
|---|---|
| Memilih "Aku masih di jalan" | "Kami beri tahu tentormu. Kelas tetap selesai pukul 11.30." |
| Memilih "Semua sudah datang" | Kembali ke kotak kode di layar 25 |
| Foto gagal dikirim | "Foto belum terkirim." Tombol "Coba lagi" |
| Tentor membantah, atau juga menekan "Murid tidak hadir" | Status Ditinjau. "Tim AmiGrow memeriksa. Uangmu tetap ditahan." |

### 27. Bantah laporan tidak hadir
**Tujuan:** murid yang sebenarnya datang bisa membela diri.

1. "Tentor melaporkan kamu tidak hadir."
2. Batas membantah: hari dan jam, 24 jam setelah laporan
3. Keterangan singkat, dan foto tempat yang sudah diambil bila ada
4. Akibatnya bila tidak dibantah: "Uangmu tidak kembali. Ini ketidakhadiran ke-2 semester ini. Yang ke-3 membekukan akunmu 7 hari."
5. "Keterangan yang terbukti bohong membuat akunmu ditangguhkan 30 hari."

**Tombol:** "Aku hadir" untuk membantah, dan "Benar, aku tidak hadir", yang menampilkan akibatnya sekali lagi sebelum dikirim.

### 28. Jadwal ulang atau uang kembali
**Tujuan:** murid tidak dirugikan oleh gangguan.

1. Penyebabnya: "Video call terputus dan tidak bisa dibuka lagi" atau "Kalian menunggu di tempat berbeda"
2. "Tidak ada yang mendapat pelanggaran."

**Tombol:** "Jadwal ulang" tanpa biaya membuka pilihan jam, lalu menunggu persetujuan tentor seperti di layar 18. "Uang kembali" mengembalikan uang penuh.

| Keadaan | Yang tampil |
|---|---|
| Kelas kelompok | Hanya "Uang kembali", karena jadwalnya milik semua murid |
| Tentor tidak bisa di jam baru | "Tentor belum bisa di jam itu." Tombol "Pilih jam lain" dan "Uang kembali" |

## Setelah Kelas

### 29. Kelas selesai
**Tujuan:** murid memastikan kelasnya berjalan, supaya tentor dibayar.

1. "Bagaimana kelasmu?" dengan nama kelas dan tentor
2. "Kalau tidak ada masalah, uang dikirim ke tentor otomatis dalam 24 jam."

**Tombol:** "Selesai" membuka layar 30. "Ada masalah" membuka layar 33. Ini Detail pesanan dengan status Kelas Selesai. Terbuka dari notifikasi atau Kalender, dan otomatis saat kelas online berakhir.

| Keadaan | Yang tampil |
|---|---|
| Menekan "Selesai" | "Uang langsung dikirim ke tentor dan tidak bisa dikomplain lagi." Tombol "Ya, selesai" dan "Belum" |
| Dana Dicairkan | "Tentor sudah dibayar. Terima kasih." Tombol "Beri ulasan" bila belum, dan "Pesan lagi" |
| Sesi pertama, sampai 24 jam setelah kelas | Tombol "Ajukan garansi" di bawah tombol utama |

### 30. Ulasan
**Tujuan:** murid memberi ulasan dengan dua ketukan.

1. Bintang 1 sampai 5
2. Label cepat sesuai bintangnya: bintang 4 dan 5 "Penjelasan jelas", "Sabar"; bintang 1 sampai 3 "Terlalu cepat", "Sulit dipahami"
3. Tulisan, tidak wajib
4. "Namamu tidak ditampilkan. Tentor hanya melihat jurusanmu."

**Tombol:** "Kirim" dan "Nanti saja". Setelah terkirim: "Terima kasih." dan tombol "Pesan lagi". Pada sesi pertama, di dekat "Nanti saja": "Garansi sesi pertama berlaku sampai Jumat, 11.30."

| Keadaan | Yang tampil |
|---|---|
| Sesi pertama, bintang 1 atau 2 | Setelah terkirim, layar 31 terbuka |

### 31. Garansi sesi pertama
**Tujuan:** murid yang kecewa mendapat kesempatan kedua tanpa membayar.

1. "Maaf kelas pertamamu mengecewakan. Kamu dapat satu sesi pengganti gratis dengan tentor lain."
2. Alasan singkat
3. Yang sama: mata kuliah dan durasinya
4. Batas mengajukan: 24 jam setelah kelas

**Tombol:** "Pilih tentor pengganti" membuka layar 32. "Tidak perlu".

| Keadaan | Yang tampil |
|---|---|
| Kelas kelompok | "Laporanmu tercatat. Sesi pengganti dibuka kalau minimal separuh murid yang membayar ikut melapor." Setelah dibuka, murid pertama yang melapor memilih tentor dan jamnya, dan yang lain mendapat tombol "Ikut" |
| Belum ada tentor yang cocok | "Belum ada tentor yang cocok. Jatahmu tersimpan, dan kami kabari saat ada." |
| Lewat 24 jam atau sudah pernah dipakai | Tawaran tidak muncul. Ulasan tetap bisa dikirim |

### 32. Pilih tentor pengganti
**Tujuan:** murid mendapat tentor baru tanpa membayar ulang.

Dipakai untuk garansi dan saat tentor membatalkan kurang dari 24 jam sebelum kelas.

1. Alasan layar ini terbuka, misalnya "Tentormu membatalkan kelas Kamis, 10.00"
2. Kartu tentor yang cocok, seperti di layar 3
3. **Tentor membatalkan:** hanya tentor dengan jam dan mode yang sama, dan harga yang sama atau lebih murah. Bila lebih murah: "Rp10.000 dikembalikan"
4. **Garansi:** hanya tentor yang tarifnya tidak lebih tinggi

**Tombol:** "Pilih tentor ini", tanpa layar pembayaran.

- **Garansi:** membuka layar 6, lalu layar 7 dengan harga "Gratis, sesi pengganti", lalu Detail pesanan. Bila ditolak, tidak dijawab, atau dibatalkan tentor: "Jatah gratismu masih ada." Tombol "Pilih tentor lain" kembali ke layar ini
- **Tentor membatalkan:** langsung ke Detail pesanan. "Menunggu tentor pengganti menjawab. Uangmu tetap ditahan." Tombol "Uang kembali penuh" tetap ada. Pengganti menjawab paling lambat 30 menit sebelum kelas; bila ditolak atau lewat, "Tentor pengganti tidak bisa. Uangmu kembali penuh."
- **Garansi kelas kelompok:** murid pertama yang melapor memilih tentor dan jamnya. Murid lain melihat pilihannya dan menekan "Ikut" atau "Tidak ikut".

## Bila Ada Masalah

### 33. Ajukan komplain
**Tujuan:** komplain terkirim dalam paling banyak 3 langkah.

1. Alasan: "Tentor tidak hadir", "Kelas tidak terlaksana", "Lainnya". Di bawahnya ada tautan "Kelas berjalan, tapi mengecewakan"
2. Keterangan singkat
3. Foto atau tangkapan layar, tidak wajib
4. "Chat pesanan ini akan dibaca tim AmiGrow selama kasusnya terbuka."
5. "Keterangan yang terbukti bohong membuat akunmu ditangguhkan 30 hari."
6. Tautan "Ini soal ancaman atau pelecehan" ke layar 35, yang mengirim laporan lewat jalur terpisah

**Tombol:** "Kirim komplain".

| Keadaan | Yang tampil |
|---|---|
| Sudah menekan "Selesai" | "Uangnya sudah dikirim ke tentor, jadi tidak bisa dikomplain lagi." Tombol lapor tetap ada, dan garansi untuk sesi pertama |
| Lebih dari 24 jam setelah kelas | "Batas komplain sudah lewat." Tombol lapor tetap ada |
| Menekan "Kelas berjalan, tapi mengecewakan" | "Untuk kualitas mengajar, tulis di ulasan." Tombol "Beri ulasan". Untuk sesi pertama, tawaran garansi |

### 34. Status dan hasil komplain
**Tujuan:** murid tahu prosesnya dan di mana uangnya. Ini Detail pesanan dengan status Ditinjau.

1. Urutan: Diajukan, Ditinjau, Diputuskan
2. "Uangmu tetap ditahan AmiGrow."
3. Perkiraan waktu: tanggapan tentor paling lama 24 jam, lalu keputusan paling lama 3x24 jam
4. Setelah diputuskan: keputusan, jumlah uang yang kembali (dikirim paling lama 1 hari kerja), dan alasan singkatnya

### 35. Lapor ancaman atau pelecehan
**Tujuan:** murid melapor dengan aman dalam paling banyak 3 langkah.

**Dibuka dari** tombol lapor di menu titik tiga pada Detail pesanan, chat, dan halaman tentor. Tombol itu membuka lembar "Laporkan" dengan tiga pilihan: "Ancaman atau pelecehan" (layar ini), "Joki", dan "Cara mengajar" (layar 36).

1. Pilih kejadian
2. Tulis singkat. Bukti tidak wajib
3. "Namamu dirahasiakan. Percakapan yang dilaporkan akan dibaca tim AmiGrow."

**Tombol:** "Kirim laporan".

**Setelah terkirim:**

1. "Laporanmu sudah kami terima. Namamu dirahasiakan."
2. Yang langsung dilakukan: akun terlapor dibekukan, kelas kalian dibatalkan dengan uang kembali penuh, dan chat diputus
3. Cara menghubungi satgas kampus, dengan tombol "Hubungi satgas kampus"
4. Tombol "Selesai"

Layar ini tidak memakai maskot atau animasi.

### 36. Lapor joki atau cara mengajar
**Tujuan:** murid melaporkan tentor lewat satu formulir singkat.

1. Untuk joki: "Joki berarti mengerjakan tugas atau ujian orang lain. Menjelaskan materi dan contoh soal boleh."
2. Tulis singkat. Bukti tidak wajib
3. "Chat dengan tentor ini akan dibaca tim AmiGrow selama kasusnya terbuka."
4. Untuk cara mengajar: "Laporan ini tidak mengembalikan uang, tetapi tim AmiGrow meninjau tentor yang berulang kali dilaporkan."

**Tombol:** "Kirim laporan". Status laporan bisa dilihat di Notifikasi.

### 37. Sanksi dan banding
**Tujuan:** murid paham kenapa akunnya dibatasi dan apa yang bisa dilakukan.

1. Alasan sanksi
2. Lama sanksi, dan pelanggaran ke berapa di semester ini
3. Batas mengajukan banding: 7 hari

**Tombol:** "Ajukan banding", lalu tulisan singkat dan "Kirim".

| Keadaan | Yang tampil |
|---|---|
| Peringatan | "Akunmu tetap bisa dipakai." |
| Akun dibekukan | Murid bisa membuka layar ini, tetapi tidak bisa memesan. Kelas yang sudah dibayar tetap berjalan |
| Dibekukan karena laporan ancaman atau pelecehan | "Akunmu dibekukan selama pemeriksaan." Tanpa rincian kejadian, tanggal, atau petunjuk siapa yang melapor |
| Ditutup permanen | "Akunmu ditutup." Alasannya, dan tombol "Ajukan banding" dengan batas waktunya. Kelas yang belum berjalan dibatalkan dengan uang murid kembali penuh; uang kembali dan saldo mengajar tetap bisa diambil dari layar ini |
| Banding terkirim | "Dijawab paling lama 3x24 jam. Sanksi tetap berjalan." |
| Lewat 7 hari atau sudah pernah banding | Tombol "Ajukan banding" tidak tersedia |

## Akun

### 38. Profil
**Tujuan:** murid mengatur akunnya dan bisa berpindah menjadi tentor.

1. Foto, nama, kampus, jurusan, jenjang, dan semester, dengan tombol "Ubah profil"
2. **Mode Mengajar:** "Mulai mengajar" bagi yang belum pernah, atau tombol ganti mode
3. Tujuan uang kembali
4. Pengaturan
5. Bantuan
6. Keluar

Bila mode Mengajar ditutup dan saldonya masih ada, baris "Saldo mengajar" tetap tampil dan membuka layar 26 tentor.

Tidak ada pengikut, nomor HP, tanggal lahir, gender, unggah KTM, atau sertifikat di profil murid.

| Keadaan | Yang tampil |
|---|---|
| Belum punya akun | Kampus, jurusan, jenjang, dan semester, serta tombol "Daftar" dan "Masuk" |

### 39. Ubah profil
**Tujuan:** data murid tetap benar.

Foto, nama, kampus dan lokasinya, jenjang, jurusan, dan semester. "Semester naik otomatis tiap awal semester."

**Tombol:** "Simpan", aktif bila ada yang berubah.

### 40. Pengaturan dan hapus akun
**Tujuan:** hal yang jarang dibuka tersimpan di satu tempat.

1. Notifikasi: nyala atau mati
2. Ganti kata sandi, untuk akun email
3. Hapus akun

**Hapus akun:** "Akunmu dihapus dan tidak bisa dikembalikan." Tombol "Hapus akun" dan "Batal".

| Keadaan | Yang tampil |
|---|---|
| Masih ada kelas atau saldo | "Akun belum bisa dihapus, karena masih ada kelas yang berjalan atau saldo mengajar." Tombol ke pesanan atau saldo itu |

### 41. Notifikasi
**Tujuan:** murid tidak melewatkan hal yang ada batas waktunya.

Daftar dari yang terbaru, dengan tanda belum dibaca. Menekannya membuka layar terkait. Isinya: permintaan diterima, ditolak, atau kedaluwarsa; batas bayar; pengingat kelas; ubah jadwal; tentor membatalkan; jawaban tentor pengganti; tentor garansi yang cocok sudah ada; tersisa 1 murid; laporan tidak hadir dengan batas membantahnya; konfirmasi selesai; uang kembali; komplain dan laporan; sanksi.

| Keadaan | Yang tampil |
|---|---|
| Belum ada notifikasi | "Belum ada kabar baru." |

### 42. Bantuan
**Tujuan:** murid menemukan jawaban sendiri.

1. Pertanyaan umum: cara memesan, kapan uang kembali, garansi sesi pertama, aturan tatap muka, dan joki
2. Tombol "Hubungi tim AmiGrow"

## Tujuan Tombol
Bagian ini melengkapi tombol yang tujuannya belum tertulis di layar 1 sampai 42. Setiap tombol membuka layar, membuka lembar kecil, atau langsung menampilkan hasilnya.

### Berlaku di semua layar

| Tombol | Yang terjadi |
|---|---|
| Panah kembali | Layar sebelumnya. Pilihan yang sudah diisi di layar 5 sampai 7 tetap tersimpan |
| Menu bawah | Layar utama menu itu. Menekan menu yang sedang aktif kembali ke bagian paling atas |
| Lembar kecil | Ditutup dengan tombol silang, mengetuk area gelap, atau menggeser ke bawah |
| Tombol yang belum aktif | Tetap bisa ditekan dan menampilkan alasannya, misalnya "Pilih durasi dulu" |
| "Ganti foto" atau "Tambah foto" | Lembar "Ambil foto" dan "Pilih dari galeri". Setelah itu pratinjau dengan "Pakai foto ini" dan "Ulangi". Foto bukti yang sudah dipilih tampil kecil dengan tombol hapus |
| Kamera untuk foto tempat | Hanya kamera aplikasi, tanpa galeri. Setelah memotret: "Pakai foto ini" dan "Ulangi" |
| Izin kamera, mikrofon, atau notifikasi ditolak | "Izinkan dulu di pengaturan HP." Tombol "Buka pengaturan" |
| "Bagikan tautan" dan "Bagikan info kelas" | Lembar berisi pratinjau pesannya, "Salin", dan "Kirim lewat aplikasi lain", yang membuka daftar aplikasi di HP. "Salin" menampilkan "Tersalin." |
| "Kirim ulang" kode atau email | "Sudah dikirim lagi." Tombolnya aktif lagi setelah 60 detik, dengan hitung mundur |
| "Minta tentor" | "Permintaanmu sudah dicatat." Tombolnya berubah menjadi "Sudah diminta" |
| Tombol lapor | Lembar "Laporkan" di layar 35 |
| "Coba lagi" setelah gagal | Mengirim ulang di layar yang sama. Isian tidak hilang |

### Per layar

| Tombol | Yang terjadi |
|---|---|
| 1. Foto profil dan lonceng | Layar 38 dan layar 41 |
| 1. Ganti mode | Animasi singkat, lalu Dashboard Mengajar (layar 9 tentor) |
| 1. Ajakan menjadi tentor | Layar 1 tentor |
| 1. Kartu pengingat | Laporan tidak hadir membuka layar 27, "tersisa 1 murid" membuka layar 23, usulan ubah jadwal membuka layar 18, dan yang lain membuka Detail pesanan |
| 1. "Kabari saat ada di kampusku" | Layar 16 |
| 2. Pencarian terakhir | Hasil pencarian yang sama. Tombol silang menghapusnya dari daftar |
| 3. "Filter dan urutkan" | Lembar isi filter dengan "Terapkan" dan "Hapus semua" |
| 3. "Hapus filter tarif" | Hasil langsung diperbarui di layar yang sama |
| 4. Lencana | Lembar kecil berisi artinya dan tombol "Mengerti" |
| 4. Video | Video layar penuh, dengan tombol putar, jeda, dan tutup |
| 4. "Lihat semua ulasan" | Daftar semua ulasan |
| 4. Kelas lain | Kelas itu pindah ke bagian "Kelas yang dicari" di halaman yang sama |
| 4. "Lihat kelas lain dari tentor ini" dan "Lihat tentor ini" | Halaman tentor yang sama tanpa kelas teman itu, langsung di bagian kelas |
| 4. "Chat" dan "Pesan" | Layar 22 dan layar 5 |
| 7. "Ubah" | Di samping topik dan catatan membuka layar 5. Di samping mode, tempat, dan jadwal membuka layar 6. Setelah "Lanjut", kembali ke layar 7 |
| 7, 9. "Lihat aturan lengkap" | Lembar berisi semua aturan batal dan uang kembali, dengan tombol "Mengerti" |
| 8. "Nyalakan" | Izin notifikasi dari HP |
| 8, 9. "Batalkan permintaan" | "Batalkan permintaan ini? Tidak ada biaya." Tombol "Ya, batalkan" dan "Tidak jadi" |
| 8. "Lihat semua" dan "Coba Online" | Layar 3 untuk kelas yang sama. "Coba Online" memakai filter Online |
| 8. "Pilih jam lain" | Layar 6 tentor yang sama, dengan pilihan lain tetap terisi |
| 9. "Simpan gambar QR" | "Gambar QR tersimpan di galeri. Buka aplikasi bank atau e-wallet, lalu bayar dari gambar ini." |
| 9. "Bayar ulang" | Kode QR baru di layar yang sama |
| 9. "Pesan dari awal" | Layar 5 tentor yang sama |
| 10. "Masuk kelas" sebelum waktunya | "Kelas dibuka 10 menit sebelum mulai, pukul 09.50." |
| 10. "Ubah jadwal" kurang dari 24 jam sebelum kelas | "Jadwal hanya bisa diubah sampai 24 jam sebelum kelas." |
| 10. Foto tempat | Foto layar penuh |
| 11. "Lanjut" di layar geser terakhir, dan "Lewati" | Layar 12 |
| 12. "Kampusku tidak ada" | Kolom nama kampus dan kota, dengan tombol "Lanjut" |
| 13, 14. "Lanjut dengan Google" | Lembar pilih akun Google dari HP, lalu kembali ke langkah terakhir |
| 15. "Ganti email" | Kembali ke isi email |
| 17. Tanggal | Daftar pesanan pindah ke hari itu |
| 17. "Cari tentor" (juga layar 21) | Layar 2 |
| 18. "Ajukan jadwal baru" | Detail pesanan dengan keadaan "Menunggu jawaban" |
| 18. "Setuju" dan "Tidak bisa" | Detail pesanan: "Jadwal pindah ke Jumat, 13.00." atau "Jadwal lama tetap berlaku." |
| 19. "Batalkan pesanan" | Detail pesanan berstatus Dibatalkan. "Tidak jadi" kembali tanpa perubahan |
| 20. "Simpan" | "Tujuan uang kembali tersimpan." Saat mengganti: enam kotak kode dari email lebih dulu |
| 22. Nama tentor | Layar 4 |
| 23. "Uang kembali" | "Batalkan kelas ini? Rp37.500 kembali penuh." Setelah dipastikan, Detail pesanan berstatus Dibatalkan |
| 24. Mikrofon dan kamera | Nyala atau mati, dengan ikon yang berubah |
| 24. Papan tulis dan chat | Papan tulis menggantikan video, dan video mengecil di pojok. Chat terbuka sebagai panel |
| 24. "Masuk lagi" | Kembali ke kelas yang sama |
| 24. Keluar | "Kelas belum selesai. Kamu bisa masuk lagi." Tombol "Keluar" ke Detail pesanan, dan "Tetap di kelas" |
| 26. "Kirim" | Detail pesanan dengan batas waktu bantahan |
| 27. "Aku hadir" | Kolom keterangan dan foto, lalu "Kirim bantahan". Detail pesanan menjadi Ditinjau |
| 27. "Benar, aku tidak hadir" | Akibatnya tampil sekali lagi, dengan "Kirim" dan "Kembali" |
| 28. "Uang kembali" | Detail pesanan berstatus Dibatalkan, dengan status uang kembali |
| 29. "Ya, selesai" dan "Belum" | Layar 30, atau kembali ke layar 29 |
| 29. "Ajukan garansi" | Tampil di Detail pesanan untuk sesi pertama sampai 24 jam setelah kelas, walaupun ulasan dilewati. Membuka layar 31 |
| 30, 31. "Nanti saja" dan "Tidak perlu" | Detail pesanan |
| 33. "Kirim komplain" | Layar 34 |
| 34. Isi tujuan uang kembali | Layar 20, bila ada uang kembali dan tujuannya belum diisi |
| 35. "Hubungi satgas kampus" | Lembar "Satgas PPKPT" kampus murid: nomor telepon dan email, dengan "Telepon", "Kirim email", dan "Salin". Bila kontaknya belum ada: "Kontak satgas kampusmu belum ada di AmiGrow. Cari Satgas PPKPT di situs kampusmu." |
| 35. "Selesai" setelah laporan terkirim | Beranda |
| 36. "Kirim laporan" | "Laporanmu sudah kami terima. Kami kabari hasilnya lewat notifikasi." Tombol "Selesai" ke layar sebelum melapor |
| 37. "Kirim" banding | Keadaan "Banding terkirim" di layar yang sama |
| 38. "Ubah profil", "Tujuan uang kembali", "Pengaturan", "Bantuan" | Layar 39, 20, 40, dan 42 |
| 38. "Keluar" | "Keluar dari akun ini?" Tombol "Keluar" ke layar 14, dan "Batal" |
| 39. "Simpan" | "Profilmu tersimpan." Kembali ke layar 38 |
| 40. "Ganti kata sandi" | Kata sandi lama dan baru, lalu "Simpan". "Kata sandi sudah diganti." |
| 40. "Hapus akun" setelah dipastikan | "Akunmu sudah dihapus." Lalu layar 11 |
| 41. Kabar laporan | Status laporan: Diterima, Ditinjau, atau Selesai beserta hasilnya |
| 42. Pertanyaan | Jawabannya terbuka di bawah pertanyaan itu |
| 42. "Hubungi tim AmiGrow" | Formulir: topik (Pesanan, Uang, Akun, atau Lainnya) dan tulisan singkat. Bila belum punya akun, ditambah kolom email. Setelah "Kirim": "Pesanmu terkirim. Kami jawab lewat email, paling lama 1 hari kerja." |
