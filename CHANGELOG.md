# Changelog

Semua perubahan penting pada ekstensi **Sensor Kata Otomatis** didokumentasikan di sini.

## v1.5.0
- Menampilkan badge versi ekstensi secara dinamis di pojok kanan atas UI utama (`popup.html`).
- Memperluas daftar kata sensor Bahasa Indonesia (`teks-sensor/list-teks-sensor-ID.txt`) hingga **1.075** entri (variasi leetspeak, slang medsos, kosakata daerah Nusantara, istilah dewasa vulgar, serta kata kunci spam judi online) sambil menjaga kata umum agar tidak salah sensor.
- Menambahkan mekanisme catatan rilis otomatis dari `CHANGELOG.md` pada workflow GitHub Releases.

## v1.4.0
- Menambahkan daftar kata **English (EN)** (`413` kata) dan **Narkotika & Obat Terlarang (Global)** (`105` istilah) di `teks-sensor/`.
- Menyatukan pengaturan lanjutan menjadi jendela **Sensor Teks Advance** bertab (`Sensor Default (teks-sensor)` dan `Sensor Custom`).
- Menambahkan fitur **Sensor Custom** terstruktur (`+ Add List Sensor Teks`, validasi judul duplikat otomatis secara *real-time*, **Add Via URL**, **Add Via File**, Edit, Hapus, dan toggle ON/OFF).
- Menambahkan tombol **Clear Cache** serta sinkronisasi tanpa cache CDN via commit SHA terbaru GitHub, plus memindahkan badge `Repo`/`Lokal` ke pojok kanan atas kartu.
- Memisahkan pengaturan gaya tampilan menjadi jendela khusus **Style Teks** (Bold, Italic, ukuran teks, warna teks, warna background, transparansi, dan padding) dengan ringkasan status di UI utama.

## v1.3.0
- Menambahkan tombol **View** pada tiap daftar file sensor untuk melihat, mencari kata, menyalin (**Copy**), dan mengunduh (**Download `.txt`**).
- Menambahkan tautan repository GitHub di bawah informasi Author pada popup utama serta memperbarui `README.md`.

## v1.2.0
- Menambahkan folder `teks-sensor/` dengan daftar kata bawaan Bahasa Indonesia (`list-teks-sensor-ID.txt`) yang aktif secara default.
- Menambahkan UI khusus pengaturan daftar sensor default dengan toggle ON/OFF per file dan tombol **Cek Update List File Sensor** langsung dari repository GitHub.

## v1.1.0
- Rilis awal **Sensor Kata Otomatis** (Manifest V3) oleh Abdi Syahputra Harahap.
- Fitur sensor kata otomatis dengan 3 pilihan tampilan (`x*****x`, `*******`, `x***x***x`), gaya teks (Bold, Italic, ukuran, warna teks, background + transparansi + padding), tampilkan teks asli saat hover/klik, auto-save & penerapan live ke halaman yang sudah terbuka, serta impor/ekspor `.txt` (file & URL).
