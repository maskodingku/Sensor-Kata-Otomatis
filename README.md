<p align="center">
  <img src="icons/icon128.png" alt="Sensor Kata Otomatis" width="96" height="96">
</p>

<h1 align="center">Sensor Kata Otomatis</h1>

<p align="center">
  Ekstensi Chrome (Manifest V3) untuk menyembunyikan dan memformat kata-kata tertentu di halaman web secara otomatis.
</p>

<p align="center">
  <strong>Author:</strong> Abdi Syahputra Harahap
</p>

---

## Fitur Utama

- **Daftar Kata Fleksibel**: Masukkan kata atau frasa yang ingin disensor (pisahkan dengan baris baru atau koma).
- **Auto-Save & Update Langsung**: Setiap perubahan pengaturan tersimpan otomatis dan langsung diterapkan ke halaman web yang sudah terbuka tanpa perlu reload.
- **3 Pilihan Pola Sensor**:
  - `x*****x` — menampilkan huruf awal & akhir
  - `*******` — sensor penuh
  - `x***x***x` — menampilkan huruf awal, tengah & akhir
- **Kustomisasi Tampilan Teks**:
  - **Bold** dan **Italic**
  - **Ukuran teks** (`px`)
  - **Warna teks** (color picker maupun input warna manual)
  - **Warna background teks** (color picker, input manual, transparansi `0%–100%`, dan padding `px`)
- **Tampilkan Teks Asli**: Opsi menampilkan kata asli saat kursor diarahkan (*hover*), saat diklik, atau keduanya.
- **Impor & Ekspor `.txt`**:
  - Impor dari file `.txt` (pilih file atau drag & drop) dengan mode **Gabungkan** atau **Ganti semua**
  - Impor langsung dari URL teks mentah (`.txt`)
  - Ekspor daftar kata ke `daftar-kata-sensor-<timestamp>.txt`

---

## Cara Pasang di Google Chrome (Gratis via GitHub Releases)

1. Buka halaman **[Releases](https://github.com/maskodingku/Sensor-Kata-Otomatis/releases)** lalu unduh file `.zip` rilis terbaru (misalnya `sensor-kata-otomatis-v1.1.zip`).
2. Ekstrak file `.zip` tersebut ke sebuah folder di komputer Anda (jangan hapus folder ini setelah dipasang).
3. Buka Google Chrome, lalu ketik alamat berikut di address bar:
   ```text
   chrome://extensions/
   ```
4. Aktifkan **Developer mode** (pojok kanan atas).
5. Klik tombol **Load unpacked**, lalu pilih folder hasil ekstrak yang berisi `manifest.json`.
6. Ekstensi siap digunakan melalui ikon **Sensor Kata Otomatis** di toolbar Chrome.

---

## Daftar Kata Siap Pakai (Impor via URL Raw GitHub)

Tersedia daftar kata sensor Bahasa Indonesia di [teks-sensor/list-teks-sensor-ID.txt](teks-sensor/list-teks-sensor-ID.txt) yang dapat langsung diimpor ke ekstensi:

1. Buka popup **Sensor Kata Otomatis** di toolbar Chrome.
2. Klik tombol **Impor (.txt)**, lalu pilih mode **Gabungkan** atau **Ganti semua**.
3. Pada bagian **Impor dari URL (.txt)**, masukkan URL raw berikut lalu klik **Impor URL**:
   ```text
   https://raw.githubusercontent.com/maskodingku/Sensor-Kata-Otomatis/main/teks-sensor/list-teks-sensor-ID.txt
   ```

---

## Struktur Proyek

- `manifest.json` — Konfigurasi ekstensi Chrome (Manifest V3)
- `content.js` — Skrip penyensoran teks halaman web & pemantau perubahan DOM/storage
- `popup.html` & `popup.js` — Antarmuka pengaturan ekstensi
- `import.html` & `import.js` — Jendela impor daftar kata `.txt` (file & URL)
- `icons/` — Ikon ekstensi (`16`, `32`, `48`, `128` px)
- `teks-sensor/` — Kumpulan daftar kata sensor siap pakai (`list-teks-sensor-ID.txt`)
