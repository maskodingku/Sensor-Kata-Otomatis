export const CORE_FEATURES = [
  {
    id: 'dom-observer',
    badge: 'Real-Time Engine',
    title: 'Sensor Otomatis & Pantau DOM',
    description:
      'Menyensor kata yang cocok pada text node halaman web menggunakan TreeWalker dan MutationObserver, termasuk konten yang dimuat dinamis.'
  },
  {
    id: 'live-storage',
    badge: 'Auto-Save',
    title: 'Sinkronisasi Storage Seketika',
    description:
      'Setiap perubahan daftar kata atau tampilan langsung tersimpan di chrome.storage dan memulihkan serta menyensor ulang halaman aktif tanpa reload.'
  },
  {
    id: 'sensor-default',
    badge: 'teks-sensor/',
    title: 'Sensor Default & Update Repo',
    description:
      'Tiga daftar bawaan siap pakai lengkap dengan tombol Cek Update List File Sensor (bypass cache CDN via commit SHA) dan Clear Cache.'
  },
  {
    id: 'sensor-custom',
    badge: 'Terstruktur',
    title: 'Sensor Custom per Kategori',
    description:
      'Kelompokkan daftar kata kustom berdasarkan judul dengan deteksi duplikasi nama, sakelar ON/OFF mandiri, Edit, dan Hapus.'
  },
  {
    id: 'word-viewer',
    badge: 'View Modal',
    title: 'Pratinjau, Cari, Salin & Unduh',
    description:
      'Tombol View pada file sensor membuka modal pencarian cepat untuk memeriksa isi kata, menyalin seluruh daftar (Copy), atau Download (.txt).'
  },
  {
    id: 'txt-url-import',
    badge: 'Impor & Ekspor',
    title: 'Impor File .txt & Raw URL',
    description:
      'Tambahkan daftar kata melalui pilih file, drag & drop .txt, Add Via URL, atau ekspor daftar kata kustom ke file lokal ber-timestamp.'
  },
  {
    id: 'style-customization',
    badge: 'Style Teks',
    title: 'Kustomisasi Visual Fleksibel',
    description:
      'Atur gaya Bold, Italic, ukuran font (px), warna teks, warna background, tingkat transparansi (0%–100%), dan padding (px) dengan pratinjau langsung.'
  },
  {
    id: 'reveal-patterns',
    badge: 'Interaktif',
    title: '3 Pola Sensor & Teks Asli',
    description:
      'Pilih pola x*****x, *******, atau x***x***x, serta kendalikan kapan kata asli boleh diintip (saat hover, saat diklik, atau keduanya).'
  }
];

export const CENSOR_PATTERNS = [
  {
    id: 'first_last',
    label: 'x*****x (Awal & akhir)',
    example: 's*****r',
    detail: 'Menampilkan huruf pertama dan terakhir token kata.'
  },
  {
    id: 'full',
    label: '******* (Sensor penuh)',
    example: '*******',
    detail: 'Menutupi seluruh karakter kata dengan tanda bintang.'
  },
  {
    id: 'first_mid_last',
    label: 'x***x***x (Awal, tengah & akhir)',
    example: 's**i**r',
    detail: 'Menampilkan huruf awal, tengah, dan akhir agar konteks tetap terbaca tipis.'
  }
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Popup Utama & Daftar Kata Lite',
    summary:
      'Klik ikon ekstensi di toolbar untuk menambah kata cepat (pisahkan dengan enter atau koma), memilih pola sensor, mode tampilkan teks asli, dan mengimpor/mengekspor .txt.'
  },
  {
    step: '02',
    title: 'Sensor Teks Advance (2 Tab)',
    summary:
      'Klik Setting pada bagian Sensor Teks Advance untuk membuka tab Sensor Default (teks-sensor) dan tab Sensor Custom dalam satu jendela terpadu.'
  },
  {
    step: '03',
    title: 'Atur Style Teks di Jendela Khusus',
    summary:
      'Klik Setting pada Style Teks untuk menyesuaikan Bold, Italic, ukuran px, warna teks, warna background, transparansi 0%–100%, serta padding dengan efek real-time.'
  },
  {
    step: '04',
    title: 'Otomatis Aktif di Halaman Web',
    summary:
      'Pengaturan tersimpan otomatis dan langsung diterapkan ke tab yang terbuka, sementara ringkasan status tetap tampil rapi pada popup utama.'
  }
];
