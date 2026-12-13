export const PRESET_FILES = [
  {
    label: 'Bahasa Indonesia (ID)',
    file: 'teks-sensor/list-teks-sensor-ID.txt',
    count: 1075,
    defaultEnabled: true,
    note: 'Aktif bawaan sejak dipasang. Mencakup kata kasar, slang media sosial, variasi leetspeak, kosakata daerah, istilah vulgar, serta spam judi online tanpa menyensor kata umum.'
  },
  {
    label: 'English (EN)',
    file: 'teks-sensor/list-teks-sensor-EN.txt',
    count: 413,
    defaultEnabled: false,
    note: 'Daftar kata kasar dan istilah tidak pantas berbahasa Inggris yang siap diaktifkan lewat toggle pada tab Sensor Default.'
  },
  {
    label: 'Narkotika & Obat Terlarang (Global)',
    file: 'teks-sensor/list-teks-sensor-Narkotika.txt',
    count: 105,
    defaultEnabled: false,
    note: 'Istilah narkotika, psikotropika, dan zat terlarang internasional maupun Indonesia (referensi edukatif/regulasi UNODC, DEA, WHO, dan BNN).'
  }
];

export const PRIVACY_POINTS = [
  {
    title: 'Pemrosesan 100% Lokal di Browser',
    description:
      'Content script (content.js) memindai dan menyensor teks langsung di tab browser Anda tanpa mengirim isi halaman web atau riwayat browsing ke server mana pun.'
  },
  {
    title: 'Penyimpanan Lokal via chrome.storage',
    description:
      'Daftar kata lite, daftar Sensor Custom, status preset aktif, serta gaya Style Teks disimpan secara lokal menggunakan Storage API Chrome pada perangkat Anda.'
  },
  {
    title: 'Akses Jaringan Hanya Saat Diminta Pengguna',
    description:
      'Ekstensi hanya melakukan fetch ke GitHub atau URL .txt pilihan Anda ketika Anda menekan tombol Cek Update List File Sensor, Add Via URL, atau Impor URL.'
  },
  {
    title: 'Zero Analytics & Zero Telemetry',
    description:
      'Tidak ada skrip pelacak, iklan, maupun pengiriman data penggunaan tersembunyi. Seluruh kode sumber ekstensi bersifat terbuka di repository GitHub.'
  }
];

export const INSTALL_STEPS = [
  {
    step: '1',
    title: 'Unduh & Ekstrak Paket Rilis (.zip)',
    detail:
      'Buka halaman GitHub Releases, unduh arsip terbaru (misalnya sensor-kata-otomatis-v1.5.0.zip), lalu ekstrak ke folder permanen di komputer Anda.'
  },
  {
    step: '2',
    title: 'Buka Halaman Ekstensi Browser',
    detail:
      'Di Google Chrome ketik chrome://extensions/ pada address bar, atau di Microsoft Edge ketik edge://extensions/.'
  },
  {
    step: '3',
    title: 'Aktifkan Developer Mode',
    detail:
      'Nyalakan sakelar Developer mode (Chrome di pojok kanan atas, Edge di panel kiri/atas halaman ekstensi).'
  },
  {
    step: '4',
    title: 'Klik Load Unpacked & Pilih Folder',
    detail:
      'Pilih folder hasil ekstrak yang berisi manifest.json. Ikon Sensor Kata Otomatis siap disematkan di toolbar.'
  }
];

export const REPO_ARCHITECTURE = [
  { name: 'manifest.json', desc: 'Konfigurasi Manifest V3, izin storage, host_permissions, dan web_accessible_resources.' },
  { name: 'content.js', desc: 'Mesin penyensor DOM via TreeWalker, MutationObserver, dan WeakMap pemulihan teks asli.' },
  { name: 'popup.html & popup.js', desc: 'Popup utama ekstensi, badge versi dinamis, daftar kata lite, ringkasan status, dan auto-save.' },
  { name: 'presets.html, presets.js, presets-shared.js & custom-lists.js', desc: 'Jendela Sensor Teks Advance (tab Sensor Default & Sensor Custom), modal View, impor file/URL, dan sync repo.' },
  { name: 'style-settings.html, style-settings.js & style-helpers.js', desc: 'Jendela khusus Style Teks untuk tipografi, warna, transparansi background, padding, dan pratinjau.' },
  { name: 'import.html & import.js', desc: 'Jendela impor daftar kata .txt melalui file lokal (drag & drop) maupun URL raw.' },
  { name: 'teks-sensor/', desc: 'Katalog presets.json beserta dataset teks bawaan (ID, EN, dan Narkotika).' },
  { name: 'docs-src/ -> docs/', desc: 'Sumber halaman dokumentasi React + Tailwind CSS yang dikompilasi menjadi situs statis GitHub Pages.' }
];
