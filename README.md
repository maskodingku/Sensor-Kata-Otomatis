<p align="center">
  <img src="icons/icon128.png" alt="Sensor Kata Otomatis" width="96" height="96">
</p>

<h1 align="center">Sensor Kata Otomatis</h1>

<p align="center">
  Ekstensi Chrome (Manifest V3) untuk menyembunyikan dan memformat kata-kata tertentu di halaman web secara otomatis.
</p>

<p align="center">
  <strong>Author:</strong> Abdi Syahputra Harahap<br>
  <a href="https://github.com/maskodingku/Sensor-Kata-Otomatis">https://github.com/maskodingku/Sensor-Kata-Otomatis</a>
</p>

---

## Fitur Utama

- **Sensor Teks Advance (`Sensor Default` & `Sensor Custom`)**:
  - **Tab Sensor Default (`teks-sensor`)**:
    - Aktif otomatis sejak dipasang dengan daftar kata sensor Bahasa Indonesia (`1075` kata di `teks-sensor/list-teks-sensor-ID.txt`), serta tersedia preset `English (EN)` dan `Narkotika & Obat Terlarang (Global)`.
    - Tombol **Cek Update List File Sensor** (otomatis melewati cache CDN lewat commit SHA terbaru) dan **Clear Cache** untuk memperbarui daftar kata & file baru langsung dari repository GitHub tanpa perlu memasang ulang ekstensi.
    - Tombol **View** di tiap file sensor untuk melihat, mencari kata, menyalin (**Copy**), dan mengunduh (**Download `.txt`**).
  - **Tab Sensor Custom**:
    - Kelola daftar kata terstruktur per judul/kategori (`+ Add List Sensor Teks`), validasi judul duplikat otomatis, **Add Via URL**, **Add Via File**, **Edit**, **Hapus**, dan toggle **ON/OFF**.
- **Daftar Kata Lite**: Versi cepat langsung di popup utama untuk menambahkan kata secara instan (pisahkan dengan baris baru atau koma).
- **Auto-Save & Update Langsung**: Setiap perubahan pengaturan tersimpan otomatis dan langsung diterapkan ke halaman web yang sudah terbuka tanpa perlu reload.
- **3 Pilihan Pola Sensor**:
  - `x*****x` — menampilkan huruf awal & akhir
  - `*******` — sensor penuh
  - `x***x***x` — menampilkan huruf awal, tengah & akhir
- **Style Teks (Jendela Khusus)**:
  - Klik **Setting** pada bagian **Style Teks** untuk mengatur:
    - **Bold** dan **Italic**
    - **Ukuran teks** (`px`)
    - **Warna teks** (color picker maupun input warna manual)
    - **Warna background teks** (color picker, input manual, transparansi `0%–100%`, dan padding `px`)
- **Tampilkan Teks Asli**: Opsi menampilkan kata asli saat kursor diarahkan (*hover*), saat diklik, atau keduanya.
- **Impor & Ekspor `.txt`**:
  - Impor dari file `.txt` (pilih file atau drag & drop) dengan mode **Gabungkan** atau **Ganti semua**
  - Impor langsung dari URL teks mentah (`.txt`)
  - Ekspor daftar kata kustom ke `daftar-kata-sensor-<timestamp>.txt`

---

## Tampilan & Penjelasan UI

### 1. Tampilan Utama Popup Ekstensi
![Tampilan UI Awal Popup](image-screenshoot/01-Tampilan-Ui-Awal.png)

Popup utama muncul saat ikon ekstensi diklik di toolbar Chrome dan berfungsi sebagai pusat kendali cepat:
- **Header & Badge Versi**: Menampilkan judul ekstensi beserta badge versi yang aktif (`v1.4` / `v1.5`).
- **Daftar Kata Sensor (Mode Cepat / Lite)**: Kolom teks untuk langsung mengetik atau menempel kata yang ingin disensor (pisahkan dengan baris baru atau koma).
- **Impor (.txt) & Ekspor (.txt)**: Tombol cepat untuk mengimpor daftar kata ke kolom utama atau mengunduh daftar kata saat ini menjadi file `.txt`.
- **Sensor Teks Advance + Setting**: Menampilkan ringkasan daftar preset bawaan dan daftar kustom yang sedang aktif, disertai tombol **Setting** untuk membuka jendela pengelola lengkap.
- **Tampilan Sensor Kata**: Memilih pola penyensoran (`x*****x`, `*******`, atau `x***x***x`).
- **Style Teks + Setting**: Menampilkan ringkasan ukuran, warna teks, warna background, transparansi, dan padding yang aktif, disertai tombol **Setting** untuk kustomisasi visual.
- **Tampilkan Teks Asli**: Mengatur apakah kata asli boleh dilihat kembali saat kursor diarahkan (*hover*), saat diklik, keduanya, atau tidak ditampilkan.
- **Pratinjau & Simpan Pengaturan**: Menampilkan contoh tampilan hasil sensor secara langsung sebelum/saat pengaturan disimpan.

### 2. Jendela Impor Daftar Kata (`.txt` & URL)
![Tampilan UI Impor TXT](image-screenshoot/02-Tampilan-Ui-Impor-Txt.png)

Terbuka saat menekan tombol **Impor (.txt)** pada popup utama:
- **Mode Impor (`Gabungkan` / `Ganti semua`)**: Memilih apakah kata hasil impor digabungkan ke daftar yang sudah ada atau mengganti seluruh isi daftar sebelumnya.
- **Tarik & Lepaskan / Pilih File `.txt`**: Mendukung *drag & drop* maupun pemilihan file `.txt` dari komputer.
- **Impor dari URL (`.txt`)**: Mengambil daftar kata langsung dari tautan file teks mentah (*raw URL*), misalnya file di GitHub.

### 3. Sensor Teks Advance — Tab `Sensor Default (teks-sensor)`
![Tampilan UI Sensor Teks Advance Tab Sensor Default](image-screenshoot/04-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Default.png)

Tab pertama pada jendela **Sensor Teks Advance** untuk mengelola daftar kata bawaan ekstensi:
- **Cek Update List File Sensor & Clear Cache**: Mengambil pembaruan terbaru daftar kata maupun file preset baru langsung dari repository GitHub (otomatis melewati cache CDN) serta membersihkan cache lokal bila diperlukan, lengkap dengan informasi waktu pembaruan terakhir.
- **Kartu Preset Default**: Menampilkan setiap daftar bawaan (`Bahasa Indonesia (ID)`, `English (EN)`, `Narkotika & Obat Terlarang (Global)`), status sumber (`Repo` atau `Lokal`), jumlah kata, tombol **View**, dan sakelar **ON/OFF** untuk mengaktifkan atau menonaktifkannya secara instan.

### 4. Pratinjau & Unduh Daftar Kata (`View`)
![Tampilan UI Klik View pada Sensor Default](image-screenshoot/06-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Default-Klik-View.png)

Modal yang muncul ketika tombol **View** ditekan pada salah satu preset default:
- **Kolom Pencarian (`Cari kata di daftar ini...`)**: Memudahkan pencarian kata tertentu di dalam daftar sensor yang jumlahnya ratusan hingga ribuan kata.
- **Copy & Download (`.txt`)**: Menyalin seluruh daftar kata ke clipboard atau mengunduhnya dalam format `.txt`.

### 5. Sensor Teks Advance — Tab `Sensor Custom`
![Tampilan UI Sensor Teks Advance Tab Sensor Custom](image-screenshoot/03-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Costom.png)

Tab kedua pada jendela **Sensor Teks Advance** untuk mengelompokkan daftar kata buatan sendiri per judul/kategori:
- **+ Add List Sensor Teks**: Membuka form penambahan kategori/list sensor baru.
- **Kartu List Custom**: Menampilkan judul list, jumlah kata yang tersimpan, tombol **Edit**, tombol **Hapus**, serta sakelar **ON/OFF** agar setiap kategori bisa dinyalakan atau dimatikan terpisah.

### 6. Form Tambah List Sensor Baru (`Add Via URL` & `Add Via File`)
![Tampilan UI Form Tambah List Sensor Baru](image-screenshoot/05-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Costom_Form_Tambah-List-Sensor-Baru.png)

Form yang tampil ketika tombol **+ Add List Sensor Teks** ditekan:
- **Judul**: Nama kategori sensor kustom (dilengkapi deteksi otomatis agar tidak ada judul ganda).
- **Add Via URL & Add Via File**: Memungkinkan pengisian daftar kata langsung dari URL teks mentah (`.txt`) atau file `.txt` lokal tanpa mengetik satu per satu.
- **Daftar Kata Sensor**: Area teks untuk menambah atau mengedit kata (pisahkan dengan baris baru atau koma), lalu simpan dengan tombol **Save** atau batalkan dengan **Batal**.

### 7. Jendela Pengaturan `Style Teks`
![Tampilan UI Setting Style Teks](image-screenshoot/07-Tampilan-Ui-Setting-Style-Teks.png)

Terbuka saat menekan tombol **Setting** pada bagian **Style Teks** (setiap perubahan langsung tersimpan otomatis):
- **Gaya Teks**: Mengaktifkan format **Bold** dan/atau *Italic* pada kata yang disensor.
- **Ukuran Teks Sensor**: Mengatur ukuran font (`px`) khusus untuk teks tersensor (opsional via centang **Aktif**).
- **Warna Teks Sensor**: Memilih warna teks lewat *color picker* atau mengetikkan kode warna heksadesimal secara manual.
- **Warna Background Teks**: Mengatur warna latar belakang label sensor, tingkat **Transparansi** (`0%–100%`), serta **Padding Background** (`px`), lengkap dengan **Pratinjau** di bagian bawah.

### 8. Contoh Hasil Sensor & Styling pada Halaman Web
![Hasil Sensor dan Style Teks pada Konten Web](image-screenshoot/08-Tampilan-Ui-Setting-Style-Teks-Beserta-Hasil-Mark-Pada-Kontent-Web.png)

Cuplikan penerapan langsung di halaman web saat pengguna mengubah pengaturan di jendela **Style Teks**: kata-kata sensitif pada judul maupun deskripsi halaman otomatis disensor sesuai pola (`x*****x`) dan langsung menampilkan gaya **Bold**, *Italic*, warna teks, warna background transparan, serta padding yang dipilih secara *real-time* tanpa perlu memuat ulang halaman.

---

## Cara Pasang di Google Chrome (Gratis via GitHub Releases)

1. Buka halaman **[Releases](https://github.com/maskodingku/Sensor-Kata-Otomatis/releases)** lalu unduh file `.zip` rilis terbaru (misalnya `sensor-kata-otomatis-v1.5.0.zip`).
2. Ekstrak file `.zip` tersebut ke sebuah folder di komputer Anda (jangan hapus folder ini setelah dipasang).
3. Buka Google Chrome, lalu ketik alamat berikut di address bar:
   ```text
   chrome://extensions/
   ```
4. Aktifkan **Developer mode** (pojok kanan atas).
5. Klik tombol **Load unpacked**, lalu pilih folder hasil ekstrak yang berisi `manifest.json`.
6. Ekstensi siap digunakan melalui ikon **Sensor Kata Otomatis** di toolbar Chrome.

---

## Penggunaan Daftar Kata Sensor

- **Pakai Sensor Teks Advance (Sensor Default & Sensor Custom)**:
  - Daftar Bahasa Indonesia ([teks-sensor/list-teks-sensor-ID.txt](teks-sensor/list-teks-sensor-ID.txt)) sudah aktif secara default.
  - Klik **Setting** pada bagian **Sensor Teks Advance** lalu pilih tab **Sensor Default (teks-sensor)** untuk mengaktifkan/menonaktifkan file sensor, melihat/menyalin/mengunduh daftar kata (**View**), atau mengambil pembaruan terbaru dari GitHub (**Cek Update List File Sensor** / **Clear Cache**).
  - Pilih tab **Sensor Custom** untuk membuat, mengedit, menghapus, dan toggle daftar kata terstruktur per judul/kategori (mendukung input manual, **Add Via URL**, dan **Add Via File**).
- **Impor dari URL Raw / Eksternal (Opsional)**:
  - Jika ingin mengimpor daftar kata tambahan ke kolom daftar kata kustom, klik **Impor (.txt)** lalu masukkan URL raw `.txt` pada bagian **Impor dari URL (.txt)**, misalnya:
    ```text
    https://raw.githubusercontent.com/maskodingku/Sensor-Kata-Otomatis/main/teks-sensor/list-teks-sensor-ID.txt
    ```

---

## Struktur Proyek

- `manifest.json` — Konfigurasi ekstensi Chrome (Manifest V3)
- `content.js` — Skrip penyensoran teks halaman web & pemantau perubahan DOM/storage
- `popup.html` & `popup.js` — Antarmuka utama pengaturan ekstensi
- `presets.html`, `presets.js`, `presets-shared.js` & `custom-lists.js` — Jendela **Sensor Teks Advance** (tab *Sensor Default* & *Sensor Custom*, viewer kata, impor URL/file, dan sinkronisasi repo)
- `style-settings.html`, `style-settings.js` & `style-helpers.js` — Jendela pengaturan **Style Teks** (bold, italic, ukuran teks, warna teks, warna background, transparansi, dan padding)
- `import.html` & `import.js` — Jendela impor daftar kata `.txt` (file & URL)
- `icons/` — Ikon ekstensi (`16`, `32`, `48`, `128` px)
- `teks-sensor/` — Kumpulan daftar kata sensor bawaan (`presets.json`, `list-teks-sensor-ID.txt`, `list-teks-sensor-EN.txt`, `list-teks-sensor-Narkotika.txt`)
- `image-screenshoot/` — Dokumentasi tangkapan layar tampilan UI dan hasil sensor pada halaman web
