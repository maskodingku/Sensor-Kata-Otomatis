export const CHANGELOG_ITEMS = [
  {
    version: 'v1.5.0',
    latest: true,
    changes: [
      'Menampilkan badge versi ekstensi secara dinamis di pojok kanan atas UI utama (popup.html).',
      'Memperluas daftar kata sensor Bahasa Indonesia (teks-sensor/list-teks-sensor-ID.txt) hingga 1.075 entri (leetspeak, slang medsos, kosakata daerah Nusantara, istilah dewasa vulgar, dan spam judi online) sambil menjaga kata umum agar tidak salah sensor.',
      'Menambahkan mekanisme catatan rilis otomatis dari CHANGELOG.md pada workflow GitHub Releases.'
    ]
  },
  {
    version: 'v1.4.0',
    latest: false,
    changes: [
      'Menambahkan daftar kata English (EN) (413 kata) dan Narkotika & Obat Terlarang (Global) (105 istilah) di teks-sensor/.',
      'Menyatukan pengaturan lanjutan menjadi jendela Sensor Teks Advance bertab (Sensor Default (teks-sensor) dan Sensor Custom).',
      'Menambahkan fitur Sensor Custom terstruktur (+ Add List Sensor Teks, validasi judul duplikat real-time, Add Via URL, Add Via File, Edit, Hapus, dan toggle ON/OFF).',
      'Menambahkan tombol Clear Cache serta sinkronisasi tanpa cache CDN via commit SHA terbaru GitHub, plus badge Repo/Lokal di pojok kanan atas kartu.',
      'Memisahkan pengaturan gaya tampilan menjadi jendela khusus Style Teks dengan ringkasan status di UI utama.'
    ]
  },
  {
    version: 'v1.3.0',
    latest: false,
    changes: [
      'Menambahkan tombol View pada tiap daftar file sensor untuk melihat, mencari kata, menyalin (Copy), dan mengunduh (Download .txt).',
      'Menambahkan tautan repository GitHub di bawah informasi Author pada popup utama serta memperbarui README.md.'
    ]
  },
  {
    version: 'v1.2.0',
    latest: false,
    changes: [
      'Menambahkan folder teks-sensor/ dengan daftar kata bawaan Bahasa Indonesia (list-teks-sensor-ID.txt) yang aktif secara default.',
      'Menambahkan UI khusus pengaturan daftar sensor default dengan toggle ON/OFF per file dan tombol Cek Update List File Sensor langsung dari repository GitHub.'
    ]
  },
  {
    version: 'v1.1.0',
    latest: false,
    changes: [
      'Rilis awal Sensor Kata Otomatis (Manifest V3) oleh Abdi Syahputra Harahap.',
      'Fitur sensor kata otomatis dengan 3 pilihan tampilan (x*****x, *******, x***x***x), gaya teks (Bold, Italic, ukuran, warna teks, background + transparansi + padding), tampilkan teks asli saat hover/klik, auto-save & penerapan live, serta impor/ekspor .txt.'
    ]
  }
];
