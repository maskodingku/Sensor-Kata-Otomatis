export const SCREENSHOT_CATEGORIES = [
  { id: 'all', label: 'Semua Tampilan (8)' },
  { id: 'popup', label: 'Popup & Impor' },
  { id: 'advance', label: 'Sensor Teks Advance' },
  { id: 'style', label: 'Style & Hasil Web' }
];

export const SCREENSHOTS = [
  {
    id: 'ui-awal',
    category: 'popup',
    title: '1. Popup Utama Ekstensi',
    file: './assets/screenshots/01-Tampilan-Ui-Awal.png',
    width: 375,
    height: 605,
    caption: 'Pusat kendali cepat pada popup ekstensi',
    description:
      'Menampilkan header dengan badge versi dinamis, kolom Daftar Kata Sensor mode cepat (lite), tombol Impor (.txt) dan Ekspor (.txt), ringkasan Sensor Teks Advance, pilihan pola sensor, ringkasan Style Teks, pengaturan Tampilkan Teks Asli, serta Pratinjau.'
  },
  {
    id: 'impor-txt',
    category: 'popup',
    title: '2. Jendela Impor Daftar Kata (.txt & URL)',
    file: './assets/screenshots/02-Tampilan-Ui-Impor-Txt.png',
    width: 367,
    height: 371,
    caption: 'Impor kata dari file lokal maupun tautan raw',
    description:
      'Mendukung mode Gabungkan atau Ganti semua, area drag & drop file .txt, tombol Pilih File .txt, serta kolom Impor dari URL (.txt) untuk mengambil daftar kata daring.'
  },
  {
    id: 'advance-default',
    category: 'advance',
    title: '3. Tab Sensor Default (teks-sensor)',
    file: './assets/screenshots/04-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Default.png',
    width: 429,
    height: 555,
    caption: 'Pengelola preset bawaan dengan sinkronisasi GitHub',
    description:
      'Menyediakan tombol Cek Update List File Sensor (bypass cache CDN via commit SHA) dan Clear Cache, stempel waktu pembaruan repo, kartu preset dengan badge Repo/Lokal, tombol View, serta sakelar ON/OFF.'
  },
  {
    id: 'advance-view',
    category: 'advance',
    title: '4. Modal View, Cari, Copy & Download',
    file: './assets/screenshots/06-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Default-Klik-View.png',
    width: 429,
    height: 557,
    caption: 'Pemeriksa daftar kata bawaan per file preset',
    description:
      'Terbuka saat tombol View diklik pada kartu preset. Dilengkapi kolom pencarian kata (Cari kata di daftar ini...), daftar entri, tombol Copy ke clipboard, dan Download (.txt).'
  },
  {
    id: 'advance-custom',
    category: 'advance',
    title: '5. Tab Sensor Custom',
    file: './assets/screenshots/03-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Costom.png',
    width: 426,
    height: 555,
    caption: 'Kelola daftar sensor kustom per kategori',
    description:
      'Menampilkan tombol + Add List Sensor Teks serta kartu daftar kustom lengkap dengan judul, jumlah kata, badge Custom, tombol Edit, tombol Hapus, dan toggle ON/OFF terpisah.'
  },
  {
    id: 'advance-custom-form',
    category: 'advance',
    title: '6. Form Tambah List Sensor Baru',
    file: './assets/screenshots/05-Tampilan-Ui_Sensor-Teks-Advance_Tab_Sensor-Costom_Form_Tambah-List-Sensor-Baru.png',
    width: 421,
    height: 553,
    caption: 'Input manual, Add Via URL, atau Add Via File',
    description:
      'Form untuk membuat atau mengubah list custom dengan validasi judul duplikat otomatis, tombol Add Via URL dan Add Via File di samping label input, area kata (enter/koma), serta Save dan Batal.'
  },
  {
    id: 'style-teks',
    category: 'style',
    title: '7. Jendela Pengaturan Style Teks',
    file: './assets/screenshots/07-Tampilan-Ui-Setting-Style-Teks.png',
    width: 350,
    height: 510,
    caption: 'Kustomisasi tipografi dan warna badge sensor',
    description:
      'Mengatur gaya Bold & Italic, Ukuran Teks Sensor (px), Warna Teks Sensor (picker + input manual), Warna Background Teks (picker + input manual), slider Transparansi (0%–100%), Padding Background (px), dan Pratinjau.'
  },
  {
    id: 'hasil-web',
    category: 'style',
    title: '8. Contoh Hasil Sensor di Halaman Web',
    file: './assets/screenshots/08-Tampilan-Ui-Setting-Style-Teks-Beserta-Hasil-Mark-Pada-Kontent-Web.png',
    width: 1337,
    height: 890,
    caption: 'Penerapan live pada judul dan deskripsi halaman',
    description:
      'Memperlihatkan kata yang terdeteksi pada hasil pencarian web langsung tersensor sesuai pola x*****x dengan Bold, Italic, warna teks #ff1100, background #000000 transparansi 38%, dan padding 2px tanpa reload.'
  }
];
