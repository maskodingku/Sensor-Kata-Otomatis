# Pengingat Proyek: Sensor Kata Otomatis

## Informasi Proyek
- **Nama Ekstensi**: Sensor Kata Otomatis (Chrome Extension Manifest V3)
- **Author**: Abdi Syahputra Harahap
- **Repository GitHub**: `https://github.com/maskodingku/Sensor-Kata-Otomatis.git` (branch utama: `main`)

## Alur Update & Rilis Berikutnya
Setiap kali pengguna meminta update fitur dan merilis versi baru:
1. **Perbarui versi** pada `manifest.json` (`"version"`, misalnya `"1.4"` -> `"1.5"`) serta pastikan `README.md`, `CHANGELOG.md` (tambahkan bagian `## v<versi>` berisi daftar perubahan), dan `.github/workflows/release.yml` ikut diperbarui bila ada perubahan UI atau penambahan file.
2. **Validasi kode** sebelum push (`manifest.json` & `teks-sensor/presets.json` valid JSON, sintaks semua file `.js`, kecocokan ID HTML↔JS, serta uji logika terkait).
3. **Pastikan file paket tidak ter-commit**: folder `dist/` dan `*.zip` tetap diabaikan oleh `.gitignore`.
4. **Commit & Push ke `main`**:
   - Pastikan `git` dan `gh` terbaca di PowerShell (jika belum di PATH sesi baru, muat ulang `$env:Path` dari `Machine` + `User`).
   - Jalankan `git add .`, `git commit -m "..."`, dan `git push origin main`.
5. **Buat Tag Rilis Baru** (hanya setelah konfirmasi atau sesuai permintaan rilis pengguna):
   - Jalankan `git tag v<versi>` (contoh `v1.2.0`) dan `git push origin v<versi>`.
   - Push tag `v*` akan otomatis memicu workflow `.github/workflows/release.yml` untuk membangun `.zip` ekstensi dan membuat **GitHub Release**.
6. **Verifikasi Rilis**:
   - Pantau workflow dengan `gh run list` / `gh run watch` dan pastikan aset `.zip` sudah terunggah via `gh release view v<versi>`.
