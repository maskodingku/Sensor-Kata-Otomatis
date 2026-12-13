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

## Cara Pasang di Google Chrome (Gratis via GitHub Releases)

1. Buka halaman **[Releases](https://github.com/maskodingku/Sensor-Kata-Otomatis/releases)** lalu unduh file `.zip` rilis terbaru (misalnya `sensor-kata-otomatis-v1.4.0.zip`).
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
